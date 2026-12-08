import { describe, expect, it } from "vitest";
import { barrasParaLinha, mod11Banco } from "./boleto";
import { faixas, lerITFDaImagem, transpor } from "./itf";

const HOJE = "2026-12-08";
function barras(seed: number): string {
  const livre = String(seed).padStart(25, "0").replace(/^0{4}/, "1234");
  const sem = `3419${"1234"}${String(98765).padStart(10, "0")}${livre}`;
  expect(sem).toHaveLength(43);
  return sem.slice(0, 4) + mod11Banco(sem) + sem.slice(4);
}

const P = ["nnwwn", "wnnnw", "nwnnw", "wwnnn", "nnwnw", "wnwnn", "nwwnn", "nnnww", "wnnwn", "nwnwn"];
/** Módulos (largura, é barra) do ITF: início, pares intercalados, fim. */
function modulos(d: string): Array<[number, boolean]> {
  const m: Array<[number, boolean]> = [];
  [1, 1, 1, 1].forEach((w, i) => m.push([w, i % 2 === 0]));
  for (let i = 0; i < d.length; i += 2) for (let j = 0; j < 5; j++) { m.push([P[Number(d[i])][j] === "n" ? 1 : 3, true]); m.push([P[Number(d[i + 1])][j] === "n" ? 1 : 3, false]); }
  [3, 1, 1].forEach((w, i) => m.push([w, i % 2 === 0]));
  return m;
}
/** Uma linha de pixels, com largura de módulo FRACIONÁRIA (cobertura de área, como numa foto reduzida), borrão e ruído. */
function linha(d: string, mod: number, o: { desloc?: number; borrao?: number; ruido?: number; margem?: number; fundo?: number; escuro?: number } = {}): Float64Array {
  const ms = modulos(d), margem = o.margem ?? 12 * mod;
  const total = margem * 2 + ms.reduce((t, [w]) => t + w * mod, 0);
  const n = Math.ceil(total + 40);
  const cob = new Float64Array(n); // fração escura de cada pixel
  let x = margem + (o.desloc ?? 0);
  for (const [w, barra] of ms) {
    const a = x, b = x + w * mod; x = b;
    if (!barra) continue;
    for (let px = Math.floor(a); px < Math.ceil(b); px++) cob[px] += Math.max(0, Math.min(px + 1, b) - Math.max(px, a));
  }
  let v = Array.from(cob, (c) => (o.fundo ?? 235) * (1 - c) + (o.escuro ?? 25) * c);
  const r = Math.round(o.borrao ?? 0);
  if (r > 0) v = v.map((_, i) => { let s = 0, k = 0; for (let j = i - r; j <= i + r; j++) if (j >= 0 && j < n) { s += v[j]; k++; } return s / k; });
  let seed = 12345; const rnd = () => ((seed = (seed * 1664525 + 1013904223) >>> 0) / 2 ** 32 - 0.5) * 2;
  return Float64Array.from(v, (c) => Math.max(0, Math.min(255, c + (o.ruido ?? 0) * rnd())));
}
/** Imagem: o código nas linhas do meio, resto em branco; ruído independente em cada pixel (como num sensor de câmera). */
function imagem(d: string, mod: number, o: Parameters<typeof linha>[2] & { giro180?: boolean; altura?: number } = {}) {
  const L = linha(d, mod, { ...o, ruido: 0 }); const w = L.length, h = o.altura ?? 200;
  let seed = 99; const rnd = () => ((seed = (seed * 1664525 + 1013904223) >>> 0) / 2 ** 32 - 0.5) * 2;
  const lum = new Uint8ClampedArray(w * h);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) lum[y * w + x] = (y > h * 0.3 && y < h * 0.8 ? L[x] : (o.fundo ?? 235)) + (o.ruido ?? 0) * rnd();
  if (o.giro180) lum.reverse();
  return { lum, w, h };
}

describe("leitor de código de barras ITF (fotos)", () => {
  const b = barras(7);
  const esperado = barrasParaLinha(b);

  it("o gerador de teste produz um boleto válido", () => {
    const { lum, w, h } = imagem(b, 4);
    expect(lerITFDaImagem(lum, w, h, HOJE)?.codigoBarras).toBe(b);
    expect(lerITFDaImagem(lum, w, h, HOJE)?.linhaDigitavel).toBe(esperado);
  });

  it("lê com qualquer largura de barra, inclusive fracionária (foto reduzida)", () => {
    for (const mod of [1.4, 1.7, 1.9, 2.15, 2.5, 2.9, 3.3, 4.7, 6.1, 8.8]) {
      for (const desloc of [0, 0.3, 0.7]) {
        const { lum, w, h } = imagem(b, mod, { desloc });
        expect(lerITFDaImagem(lum, w, h, HOJE)?.codigoBarras, `mod=${mod} desloc=${desloc}`).toBe(b);
      }
    }
  });
  it("aguenta borrão e ruído", () => {
    for (const [mod, borrao, ruido] of [[3, 1, 20], [4, 1, 35], [5.3, 2, 30], [2.6, 1, 15]] as const) {
      const { lum, w, h } = imagem(b, mod, { borrao, ruido });
      expect(lerITFDaImagem(lum, w, h, HOJE)?.codigoBarras, `mod=${mod} borrao=${borrao} ruido=${ruido}`).toBe(b);
    }
  });
  it("aguenta pouco contraste e fundo escuro de mesa", () => {
    const { lum, w, h } = imagem(b, 3.4, { fundo: 170, escuro: 90, ruido: 8 });
    expect(lerITFDaImagem(lum, w, h, HOJE)?.codigoBarras).toBe(b);
  });
  it("lê de cabeça para baixo", () => {
    const { lum, w, h } = imagem(b, 3.1, { giro180: true });
    expect(lerITFDaImagem(lum, w, h, HOJE)?.codigoBarras).toBe(b);
  });
  it("lê na vertical (imagem transposta)", () => {
    const { lum, w, h } = imagem(b, 3.1);
    const t = transpor(lum, w, h); // agora o código está em colunas; transpor de novo devolve linhas
    expect(lerITFDaImagem(transpor(t, h, w), w, h, HOJE)?.codigoBarras).toBe(b);
  });
  it("não inventa: dígito trocado no desenho (não fecha a conta) => null", () => {
    const ruim = b.slice(0, 20) + String((Number(b[20]) + 1) % 10) + b.slice(21);
    const { lum, w, h } = imagem(ruim, 3.5);
    expect(lerITFDaImagem(lum, w, h, HOJE)).toBeNull();
  });
  it("não inventa: imagem em branco, ruído puro e padrão qualquer => null", () => {
    const w = 900, h = 300; let seed = 7; const rnd = () => (seed = (seed * 1664525 + 1013904223) >>> 0) / 2 ** 32;
    expect(lerITFDaImagem(new Uint8ClampedArray(w * h).fill(240), w, h, HOJE)).toBeNull();
    expect(lerITFDaImagem(Uint8ClampedArray.from({ length: w * h }, () => rnd() * 255), w, h, HOJE)).toBeNull();
    expect(lerITFDaImagem(Uint8ClampedArray.from({ length: w * h }, (_, i) => ((i % w) >> 2) % 2 ? 20 : 230), w, h, HOJE)).toBeNull();
  });
  it("faixas() ignora variação suave de iluminação", () => {
    const f = faixas(Array.from({ length: 400 }, (_, i) => 150 + i * 0.2 - ((i >> 3) % 2 ? 60 : 0)));
    expect(f.length).toBeGreaterThan(20);
  });
});
