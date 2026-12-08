/**
 * Lê uma foto de boleto no próprio celular/computador (nada da foto é enviado para sites de terceiros).
 *  1) procura o desenho do código de barras (ITF) — é o mais confiável;
 *  2) se não achar, lê os NÚMEROS impressos (OCR) e procura a linha digitável;
 *  3) só devolve um código quando os dígitos verificadores fecham.
 */
import { extrairCodigoDeTexto, interpretarCodigo, vencimentoDoTexto, type BoletoLido } from "./boleto";
import { lerITFDaImagem, transpor } from "./itf";
import { todayISO } from "./dates";

export type Metodo = "barras" | "texto";
export interface ResultadoScan {
  boleto: BoletoLido | null;
  metodo: Metodo | null;
  /** Data "Vencimento dd/mm/aaaa" lida do texto da foto (ajuda quando o código não traz a data). */
  vencimentoDoTexto: string | null;
}

const MAX_LADO = 2400;

/** Carrega a foto respeitando a rotação do celular e reduz se for gigante. */
export async function fotoParaCanvas(arquivo: Blob, maxLado = MAX_LADO): Promise<HTMLCanvasElement> {
  let w = 0, h = 0;
  let fonte: CanvasImageSource;
  try {
    const bmp = await createImageBitmap(arquivo, { imageOrientation: "from-image" });
    fonte = bmp; w = bmp.width; h = bmp.height;
  } catch {
    const url = URL.createObjectURL(arquivo);
    try {
      const img = new Image();
      img.src = url;
      await img.decode();
      fonte = img; w = img.naturalWidth; h = img.naturalHeight;
    } catch { throw new Error("Não consegui abrir essa foto. Tente outra imagem (JPG ou PNG)."); }
    finally { URL.revokeObjectURL(url); }
  }
  const k = Math.min(1, maxLado / Math.max(w, h));
  const c = document.createElement("canvas");
  c.width = Math.max(1, Math.round(w * k)); c.height = Math.max(1, Math.round(h * k));
  const ctx = c.getContext("2d", { willReadFrequently: true });
  if (!ctx) throw new Error("Este aparelho não conseguiu preparar a foto.");
  ctx.fillStyle = "#fff"; ctx.fillRect(0, 0, c.width, c.height);
  ctx.drawImage(fonte, 0, 0, c.width, c.height);
  return c;
}

/** Foto reduzida em JPEG (≈ 200–500 KB) para guardar junto do boleto. */
export async function comprimirFoto(arquivo: Blob): Promise<Blob> {
  const c = await fotoParaCanvas(arquivo, 1600);
  return new Promise((ok, falha) => c.toBlob((b) => (b ? ok(b) : falha(new Error("Não consegui preparar a foto."))), "image/jpeg", 0.82));
}

// ---------- 1) código de barras ----------

function recortar(src: HTMLCanvasElement, x: number, y: number, w: number, h: number, giro: 0 | 90 | 180 | 270 = 0, k = 1, inclinar = 0): HTMLCanvasElement {
  const escala = k * Math.min(2, 2000 / Math.max(w, h)); // amplia faixas pequenas, reduz imagens grandes
  const lw = Math.max(1, Math.round(w * escala)), lh = Math.max(1, Math.round(h * escala));
  const c = document.createElement("canvas");
  const vertical = giro === 90 || giro === 270;
  c.width = vertical ? lh : lw; c.height = vertical ? lw : lh;
  const ctx = c.getContext("2d", { willReadFrequently: true })!;
  ctx.imageSmoothingQuality = "high";
  ctx.fillStyle = "#fff"; ctx.fillRect(0, 0, c.width, c.height);
  ctx.translate(c.width / 2, c.height / 2); ctx.rotate(((giro + inclinar) * Math.PI) / 180);
  ctx.drawImage(src, x, y, w, h, -lw / 2, -lh / 2, lw, lh);
  return c;
}

function luminancia(c: HTMLCanvasElement, contraste: boolean): Uint8ClampedArray {
  const { data } = c.getContext("2d", { willReadFrequently: true })!.getImageData(0, 0, c.width, c.height);
  const lum = new Uint8ClampedArray(c.width * c.height);
  let min = 255, max = 0;
  for (let i = 0, p = 0; i < data.length; i += 4, p++) {
    const v = (data[i] * 299 + data[i + 1] * 587 + data[i + 2] * 114) / 1000;
    lum[p] = v; if (v < min) min = v; if (v > max) max = v;
  }
  if (contraste && max - min > 20) { const k = 255 / (max - min); for (let p = 0; p < lum.length; p++) lum[p] = (lum[p] - min) * k; }
  return lum;
}

type Zxing = typeof import("@zxing/library");
async function decodificarBarras(zx: Zxing, c: HTMLCanvasElement, hoje: string): Promise<BoletoLido | null> {
  const hints = new Map<number, unknown>([[zx.DecodeHintType.POSSIBLE_FORMATS, [zx.BarcodeFormat.ITF]], [zx.DecodeHintType.TRY_HARDER, true]]);
  const leitor = new zx.MultiFormatReader();
  leitor.setHints(hints as never);
  for (const contraste of [false, true]) {
    const fonte = new zx.RGBLuminanceSource(luminancia(c, contraste), c.width, c.height);
    for (const Binarizador of [zx.HybridBinarizer, zx.GlobalHistogramBinarizer]) {
      try {
        const texto = leitor.decode(new zx.BinaryBitmap(new Binarizador(fonte))).getText();
        const r = interpretarCodigo(texto, hoje);
        if (r) return r;
      } catch { /* não achou nesta tentativa */ }
    }
  }
  return null;
}

async function barrasNativo(c: HTMLCanvasElement, hoje: string): Promise<BoletoLido | null> {
  const Detector = (globalThis as unknown as { BarcodeDetector?: new (o: { formats: string[] }) => { detect(i: CanvasImageSource): Promise<Array<{ rawValue: string }>> } }).BarcodeDetector;
  if (!Detector) return null;
  try {
    for (const b of await new Detector({ formats: ["itf"] }).detect(c)) { const r = interpretarCodigo(b.rawValue, hoje); if (r) return r; }
  } catch { /* navegador sem suporte a esse formato */ }
  return null;
}

/** Tentativas, da mais provável para a menos: foto inteira em vários tamanhos, faixas, e girada. */
function* tentativas(foto: HTMLCanvasElement): Generator<HTMLCanvasElement> {
  const W = foto.width, H = foto.height;
  // o leitor de barras é sensível ao tamanho das barras na imagem: tenta alguns tamanhos
  for (const k of [1, 0.7, 0.5, 0.35]) yield recortar(foto, 0, 0, W, H, 0, k);
  // faixas horizontais (o código costuma ocupar uma faixa fina da folha), com sobreposição
  const n = H > W * 0.6 ? 6 : 3;
  const alt = Math.min(H, (H / n) * 1.6);
  for (const k of [1, 0.7]) for (let i = 0; i < n; i++) yield recortar(foto, 0, i * (H - alt) / Math.max(1, n - 1), W, alt, 0, k);
  for (const giro of [90, 270, 180] as const) for (const k of [1, 0.7, 0.5, 0.35]) yield recortar(foto, 0, 0, W, H, giro, k);
}

/** Procura o código de barras na foto inteira, em faixas, em vários tamanhos e de lado/de cabeça para baixo. */
export async function lerCodigoDeBarras(foto: HTMLCanvasElement, hoje: string = todayISO(), limiteMs = 25_000): Promise<BoletoLido | null> {
  const nativo = await barrasNativo(foto, hoje);
  if (nativo) return nativo;
  // 1º leitor próprio (tolerante a tamanho/borrão/sombra); 2º leitor da biblioteca zxing
  for (const k of [1, 0.5]) {
    for (const inclinar of [0, 5, -5, 10, -10]) { // foto levemente torta
      const c = recortar(foto, 0, 0, foto.width, foto.height, 0, k, inclinar);
      const lum = luminancia(c, false);
      const r = lerITFDaImagem(lum, c.width, c.height, hoje) ?? (inclinar === 0 ? lerITFDaImagem(transpor(lum, c.width, c.height), c.height, c.width, hoje) : null);
      if (r) return r;
    }
    await new Promise((x) => setTimeout(x));
  }
  const zx = await import("@zxing/library");
  const fim = Date.now() + limiteMs;
  for (const t of tentativas(foto)) {
    const r = await decodificarBarras(zx, t, hoje);
    if (r) return r;
    if (Date.now() > fim) break;
    await new Promise((x) => setTimeout(x)); // deixa a tela respirar
  }
  return null;
}

// ---------- 2) texto (OCR) ----------

type Etapa = (mensagem: string) => void;
let trabalhador: Promise<import("tesseract.js").Worker> | null = null;

async function ocr(c: HTMLCanvasElement, etapa?: Etapa): Promise<string> {
  const { createWorker } = await import("tesseract.js");
  const origem = window.location.origin;
  trabalhador ??= createWorker("por", 1, {
    workerPath: `${origem}/ocr/worker.min.js`, corePath: `${origem}/ocr`, langPath: `${origem}/ocr/lang`, gzip: true,
    logger: (m: { status?: string; progress?: number }) => { if (m.status === "recognizing text" && m.progress != null) etapa?.(`Lendo os números… ${Math.round(m.progress * 100)}%`); },
  });
  try {
    const w = await trabalhador;
    const { data } = await w.recognize(c);
    return data.text ?? "";
  } catch (e) { trabalhador = null; throw e; }
}

function realcar(c: HTMLCanvasElement): HTMLCanvasElement {
  const o = document.createElement("canvas"); o.width = c.width; o.height = c.height;
  const ctx = o.getContext("2d", { willReadFrequently: true })!;
  const img = ctx.createImageData(c.width, c.height);
  const lum = luminancia(c, true);
  for (let p = 0, i = 0; p < lum.length; p++, i += 4) { const v = lum[p] > 150 ? 255 : lum[p] < 90 ? 0 : lum[p]; img.data[i] = img.data[i + 1] = img.data[i + 2] = v; img.data[i + 3] = 255; }
  ctx.putImageData(img, 0, 0);
  return o;
}

export async function lerTextoDoBoleto(foto: HTMLCanvasElement, hoje: string = todayISO(), etapa?: Etapa): Promise<{ boleto: BoletoLido | null; venc: string | null }> {
  let venc: string | null = null;
  for (const imagem of [foto, realcar(foto)]) {
    const texto = await ocr(imagem, etapa);
    venc ??= vencimentoDoTexto(texto);
    const boleto = extrairCodigoDeTexto(texto, hoje);
    if (boleto) return { boleto, venc };
  }
  return { boleto: null, venc };
}

// ---------- tudo junto ----------

/** Lê a foto do boleto: barras primeiro, depois os números impressos. Nunca devolve um código que não fecha a conta. */
export async function escanearBoleto(arquivo: Blob, etapa?: Etapa, hoje: string = todayISO()): Promise<ResultadoScan> {
  etapa?.("Abrindo a foto…");
  const foto = await fotoParaCanvas(arquivo);
  etapa?.("Procurando o código de barras…");
  const barras = await lerCodigoDeBarras(foto, hoje);
  if (barras) return { boleto: barras, metodo: "barras", vencimentoDoTexto: null };
  etapa?.("Lendo os números do boleto… (pode levar alguns segundos)");
  try {
    const t = await lerTextoDoBoleto(foto, hoje, etapa);
    return { boleto: t.boleto, metodo: t.boleto ? "texto" : null, vencimentoDoTexto: t.venc };
  } catch {
    return { boleto: null, metodo: null, vencimentoDoTexto: null };
  }
}
