// Fabrica boletos de mentira para os testes: números com dígitos verificadores corretos + uma "foto" (PNG) desenhada
// no navegador. Escrito de forma independente do código do app (que é quem precisa ler isso).
import type { Page } from "@playwright/test";

const DIA = 86_400_000;
/** Fator de vencimento FEBRABAN (dias desde 07/10/1997; desde 22/02/2025 volta para 1000). */
export const fatorDe = (iso: string) => Math.round((Date.parse(`${iso}T00:00:00Z`) - Date.UTC(1997, 9, 7)) / DIA) - 9000;

const mod10 = (s: string) => { let t = 0, p = 2; for (let i = s.length - 1; i >= 0; i--) { const x = Number(s[i]) * p; t += x > 9 ? x - 9 : x; p = p === 2 ? 1 : 2; } return (10 - (t % 10)) % 10; };
const mod11 = (s: string) => { let t = 0, p = 2; for (let i = s.length - 1; i >= 0; i--) { t += Number(s[i]) * p; p = p === 9 ? 2 : p + 1; } const d = 11 - (t % 11); return d === 0 || d === 10 || d === 11 ? 1 : d; };

export interface Boleto { barras: string; linha: string; linhaFormatada: string; vencimento: string; valorCentavos: number }

/** Boleto bancário válido. `seed` muda o campo livre (para ter boletos diferentes). */
export function criarBoleto(vencimento: string, valorCentavos: number, seed = 1, banco = "341"): Boleto {
  const livre = String(seed).padStart(25, "0").replace(/^0{4}/, "1234");
  const sem = `${banco}9${String(fatorDe(vencimento)).padStart(4, "0")}${String(valorCentavos).padStart(10, "0")}${livre}`;
  const barras = sem.slice(0, 4) + mod11(sem) + sem.slice(4);
  const c1 = barras.slice(0, 4) + barras.slice(19, 24), c2 = barras.slice(24, 34), c3 = barras.slice(34, 44);
  const linha = c1 + mod10(c1) + c2 + mod10(c2) + c3 + mod10(c3) + barras[4] + barras.slice(5, 19);
  const f = `${linha.slice(0, 5)}.${linha.slice(5, 10)} ${linha.slice(10, 15)}.${linha.slice(15, 21)} ${linha.slice(21, 26)}.${linha.slice(26, 32)} ${linha[32]} ${linha.slice(33)}`;
  return { barras, linha, linhaFormatada: f, vencimento, valorCentavos };
}

export interface OpcoesFoto {
  barras?: boolean;            // desenha o código de barras (padrão: sim)
  texto?: boolean;             // imprime a linha digitável e o vencimento (padrão: sim)
  largura?: number;            // largura da imagem
  girar?: number;              // graus
  borrar?: number;             // px de desfoque
  ruido?: number;              // 0..1
  escala?: number;             // tamanho do desenho dentro da imagem (0..1) — "foto de longe"
  vazio?: boolean;             // imagem sem nada (não é um boleto)
}

/** Desenha o "boleto" e devolve o PNG. Roda dentro do navegador (canvas). */
export async function fotoDoBoleto(page: Page, b: Boleto, o: OpcoesFoto = {}): Promise<Buffer> {
  const data = await page.evaluate(({ b, o }) => {
    const W = o.largura ?? 1400, H = Math.round(W * 0.62);
    const c = document.createElement("canvas"); c.width = W; c.height = H;
    const g = c.getContext("2d")!;
    g.fillStyle = "#cfcfcf"; g.fillRect(0, 0, W, H);                     // "mesa"
    if (o.vazio) { g.fillStyle = "#eee"; g.fillRect(0, 0, W, H); return c.toDataURL("image/png"); }
    const k = o.escala ?? 0.94, pw = W * k, ph = H * k;
    g.save(); g.translate(W / 2, H / 2); g.rotate(((o.girar ?? 0) * Math.PI) / 180); g.translate(-pw / 2, -ph / 2);
    if (o.borrar) g.filter = `blur(${o.borrar}px)`;
    g.fillStyle = "#fff"; g.fillRect(0, 0, pw, ph);                      // folha
    g.fillStyle = "#111";
    if (o.texto !== false) {
      g.font = `bold ${pw * 0.028}px sans-serif`; g.fillText("DISTRIBUIDORA EXEMPLO LTDA", pw * 0.04, ph * 0.1);
      g.font = `${pw * 0.022}px sans-serif`; g.fillText("Pagável em qualquer banco até o vencimento", pw * 0.04, ph * 0.17);
      const [y, m, d] = b.vencimento.split("-"); g.fillText(`Vencimento   ${d}/${m}/${y}`, pw * 0.04, ph * 0.26);
      g.font = `bold ${pw * 0.026}px monospace`; g.fillText(b.linhaFormatada, pw * 0.04, ph * 0.42);
    }
    if (o.barras !== false) {
      // ITF (Intercalado 2 de 5): cada par de dígitos = 5 barras (1º dígito) intercaladas com 5 espaços (2º dígito)
      const P = ["nnwwn", "wnnnw", "nwnnw", "wwnnn", "nnwnw", "wnwnn", "nwwnn", "nnnww", "wnnwn", "nwnwn"];
      const larg: Array<[number, boolean]> = []; // [módulos, é barra?]
      "nnnn".split("").forEach((x, i) => larg.push([x === "n" ? 1 : 3, i % 2 === 0]));
      for (let i = 0; i < b.barras.length; i += 2) {
        const a = P[Number(b.barras[i])], s = P[Number(b.barras[i + 1])];
        for (let j = 0; j < 5; j++) { larg.push([a[j] === "n" ? 1 : 3, true]); larg.push([s[j] === "n" ? 1 : 3, false]); }
      }
      "wnn".split("").forEach((x, i) => larg.push([x === "n" ? 1 : 3, i % 2 === 0]));
      const total = larg.reduce((t, [m]) => t + m, 0);
      const mod = Math.max(1, Math.floor((pw * 0.9) / total)), x0 = Math.round((pw - mod * total) / 2), y0 = ph * 0.58, alt = ph * 0.3; // barras com largura inteira de pixels, como numa impressão
      let x = x0;
      for (const [m, barra] of larg) { if (barra) g.fillRect(x, y0, m * mod, alt); x += m * mod; }
    }
    g.restore();
    g.filter = "none";
    if (o.ruido) {
      const im = g.getImageData(0, 0, W, H);
      for (let i = 0; i < im.data.length; i += 4) { const n = (Math.random() - 0.5) * 255 * o.ruido; im.data[i] += n; im.data[i + 1] += n; im.data[i + 2] += n; }
      g.putImageData(im, 0, 0);
    }
    return c.toDataURL("image/png");
  }, { b, o });
  return Buffer.from(data.split(",")[1], "base64");
}
