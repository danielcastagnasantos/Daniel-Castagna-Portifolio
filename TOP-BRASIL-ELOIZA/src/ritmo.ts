import dados from "./falas.json";
/** Tudo que é tempo mora aqui, em quadros a 60 por segundo. */
export const FPS = 60;
export const seg = (s: number) => s * FPS;

/** curva de Bézier cúbica resolvida por Newton, para as curvas próprias do filme */
export const curva = (x1: number, y1: number, x2: number, y2: number) => (x: number) => {
  if (x <= 0) return 0; if (x >= 1) return 1; let t = x;
  for (let i = 0; i < 7; i++) { const u = 1 - t, e = 3 * u * u * t * x1 + 3 * u * t * t * x2 + t ** 3 - x, d = 3 * u * u * x1 + 6 * u * t * (x2 - x1) + 3 * t * t * (1 - x2); if (Math.abs(d) < 1e-6) break; t -= e / d; }
  const u = 1 - t; return 3 * u * u * t * y1 + 3 * u * t * t * y2 + t ** 3;
};
export const pousa = curva(0.16, 1, 0.3, 1), passa = curva(0.76, 0, 0.18, 1), vai = curva(0.5, 0, 0.2, 1), sai = curva(0.6, 0, 0.9, 0.4);
export const entre = (f: number, a: number, b: number, c: (x: number) => number = (x) => x) => c(Math.min(1, Math.max(0, (f - a) / (b - a))));
export const mix = (a: number, b: number, k: number) => a + (b - a) * k;

/** O filme inteiro usa os mesmos pontos do som: audio/comercial.py grava src/falas.json, com os cortes na batida da música (120 por minuto). */
type Marca = "porta" | "batida" | "partida" | "frontal" | "c2" | "moto" | "bike" | "cam" | "c3" | "i1" | "i2" | "i3" | "i4" | "c4" | "at" | "c5" | "fim";
export const COMERCIAL = Math.round(dados.duracao * FPS);
export const M = Object.fromEntries(Object.entries(dados.marcas).filter(([, v]) => typeof v === "number").map(([k, v]) => [k, Math.round((v as number) * FPS)])) as Record<Marca, number>;
export const TICS = dados.marcas.tics.map((t) => Math.round(t * FPS));
export const PALAVRAS = (dados.palavras as [string, number][]).map(([p, t]) => ({ p, t: t * FPS }));
/** pulso curto a cada batida, para a imagem respirar junto com a música */
export const pulso = (f: number) => Math.exp(-(f % 30) / 6);
