/**
 * Leitor de código de barras ITF (Intercalado 2 de 5 — o código dos boletos), feito para FOTOS:
 * tolera barras de largura "quebrada" (foto reduzida), borrão, ruído, sombra e imagem de cabeça para baixo.
 *
 * Como é seguro: o resultado só é aceito se os dígitos verificadores do boleto fecharem (veja boleto.ts) e,
 * quando a leitura de alguma barra for duvidosa, só depois de 2 linhas diferentes da imagem darem o MESMO número.
 */
import { interpretarCodigo, type BoletoLido } from "./boleto";

// posições das 2 barras largas (entre 5) de cada dígito 0..9
const LARGAS = ["23", "04", "14", "01", "24", "02", "12", "34", "03", "13"];
const DIGITO_POR_LARGAS = new Map(LARGAS.map((p, d) => [p, d]));

/** Largura (em pixels) de cada faixa consecutiva da linha. A 1ª faixa é CLARA (a margem), então as barras escuras ficam nas posições ímpares. */
export function faixas(linha: ArrayLike<number>): number[] {
  const n = linha.length;
  // limiar local: média numa janela larga, para aguentar sombra e iluminação desigual
  const janela = Math.max(31, Math.min(301, Math.round(n / 10) | 1));
  const soma = new Float64Array(n + 1);
  for (let i = 0; i < n; i++) soma[i + 1] = soma[i] + linha[i];
  const out: number[] = [];
  let escuro = false, atual = 0;
  for (let i = 0; i < n; i++) {
    const a = Math.max(0, i - (janela >> 1)), b = Math.min(n, i + (janela >> 1) + 1);
    const e = linha[i] < (soma[b] - soma[a]) / (b - a) - 14; // precisa ser claramente mais escuro que a vizinhança
    if (e === escuro) atual++; else { out.push(atual); escuro = e; atual = 1; }
  }
  out.push(atual);
  return out;
}

interface Leitura { digitos: string; seguro: boolean }

/** Lê 44 dígitos a partir da faixa `s` (uma barra escura), se ali começar um ITF. */
function lerDe(f: number[], s: number): Leitura | null {
  if (s < 1 || s + 4 + 220 > f.length) return null;
  const inicio = [f[s], f[s + 1], f[s + 2], f[s + 3]];
  const n = (inicio[0] + inicio[1] + inicio[2] + inicio[3]) / 4;
  if (n < 1.2 || inicio.some((x) => x < 0.45 * n || x > 1.8 * n)) return null;
  if (f[s - 1] < 3 * n) return null; // faltou a margem em branco antes do código
  let digitos = "", seguro = true;
  for (let g = 0; g < 22; g++) {
    const base = s + 4 + g * 10;
    const par: number[] = [];
    for (const off of [0, 1]) { // 0 = barras (1º dígito), 1 = espaços (2º dígito)
      const el = [0, 1, 2, 3, 4].map((k) => ({ k, w: f[base + off + 2 * k] })).sort((a, b) => b.w - a.w);
      const largas = [el[0].k, el[1].k].sort().join("");
      const d = DIGITO_POR_LARGAS.get(largas);
      if (d === undefined) return null;
      if (el[1].w < 1.25 * el[2].w) seguro = false; // 2ª maior e 3ª maior muito parecidas: leitura duvidosa
      par.push(d);
    }
    digitos += `${par[0]}${par[1]}`;
  }
  // fim do código: barra larga, espaço estreito, barra estreita
  const fim = s + 4 + 220;
  if (fim + 2 < f.length && !(f[fim] > 1.5 * n && f[fim + 1] < 1.8 * n && f[fim + 2] < 1.8 * n)) seguro = false;
  return { digitos, seguro };
}

/** Procura um boleto numa linha da imagem (da esquerda para a direita e também invertida). */
function lerLinha(linha: ArrayLike<number>, achados: Map<string, number>, hoje: string): BoletoLido | null {
  const direta = Array.from(linha);
  for (const l of [direta, direta.slice().reverse()]) {
    const f = faixas(l);
    for (let s = 1; s + 4 + 220 <= f.length; s += 2) { // as barras escuras estão nas posições ímpares (a 1ª faixa é a margem clara)
      const r = lerDe(f, s);
      if (!r) continue;
      const b = interpretarCodigo(r.digitos, hoje);
      if (!b) continue;
      const vezes = (achados.get(r.digitos) ?? 0) + 1;
      achados.set(r.digitos, vezes);
      if (r.seguro || vezes >= 2) return b;
    }
  }
  return null;
}

/**
 * Procura o código de barras de um boleto numa imagem em tons de cinza (0..255), testando várias linhas.
 * Para foto de lado, gire a imagem antes (ou chame de novo com a imagem transposta).
 */
export function lerITFDaImagem(lum: ArrayLike<number>, largura: number, altura: number, hoje: string, maxLinhas = 400): BoletoLido | null {
  const passo = Math.max(1, Math.floor(altura / maxLinhas));
  const achados = new Map<string, number>();
  const ordem: number[] = [];
  // do meio para as bordas: o código quase nunca está colado na borda da foto
  for (let k = 0; k * passo < altura; k++) { const y = Math.floor(altura / 2) + (k % 2 ? 1 : -1) * Math.ceil(k / 2) * passo; if (y >= 0 && y < altura) ordem.push(y); }
  for (const y of ordem) {
    const linha = (lum as Uint8ClampedArray).subarray ? (lum as Uint8ClampedArray).subarray(y * largura, (y + 1) * largura) : Array.prototype.slice.call(lum, y * largura, (y + 1) * largura);
    const r = lerLinha(linha, achados, hoje);
    if (r) return r;
  }
  return null;
}

/** Imagem transposta (gira 90°), para ler código de barras na vertical. */
export function transpor(lum: ArrayLike<number>, largura: number, altura: number): Uint8ClampedArray {
  const out = new Uint8ClampedArray(largura * altura);
  for (let y = 0; y < altura; y++) for (let x = 0; x < largura; x++) out[x * altura + y] = lum[y * largura + x];
  return out;
}
