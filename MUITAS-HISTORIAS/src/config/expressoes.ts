/** Biblioteca de expressões. Todos os valores são numéricos, então qualquer expressão interpola em outra. */
export interface Expr {
  olho: number; // abertura: 0 fechado, 1 normal, 1.25 arregalado
  pup: number; // tamanho da íris
  palp: number; // pálpebra superior caída (0..1)
  palpB: number; // pálpebra inferior subindo (sorriso com os olhos)
  sob: number; // altura da sobrancelha (+ sobe)
  sobRot: number; // + = pontas internas para cima (triste/medo), - = bravo
  sobAss: number; // assimetria (desconfiança)
  bw: number; // boca: largura
  bt: number; // boca: controle superior
  bb: number; // boca: controle inferior
  onda: number; // boca trêmula
  dentes: number; // dentes superiores
  bx: number; // deslocamento lateral da boca
  corar: number;
  suor: number;
  vesgo: number; // 0..1: as pupilas correm para o nariz
}
const N: Expr = { olho: 1, pup: 1, palp: 0, palpB: 0, sob: 0, sobRot: 0, sobAss: 0, bw: 60, bt: 12, bb: 12, onda: 0, dentes: 0, bx: 0, corar: 0.55, suor: 0, vesgo: 0 };
const x = (o: Partial<Expr>): Expr => ({ ...N, ...o });
export const EXPR = {
  neutro: x({}),
  feliz: x({ palpB: 0.05, sob: 8, bw: 92, bt: 6, bb: 58, dentes: 1, corar: 0.8 }),
  radiante: x({ olho: 0, sob: 16, bw: 108, bt: 4, bb: 74, dentes: 1, corar: 1 }),
  orgulho: x({ palp: 0.3, palpB: 0.05, sob: 12, sobRot: -4, bw: 92, bt: 22, bb: 30, corar: 0.9, bx: 6 }),
  surpresa: x({ olho: 1.16, pup: 0.86, sob: 26, bw: 44, bt: -30, bb: 36 }),
  susto: x({ olho: 1.24, pup: 0.66, sob: 34, sobRot: 9, bw: 54, bt: -38, bb: 52, suor: 1 }),
  medo: x({ olho: 1.18, pup: 0.6, sob: 24, sobRot: 20, bw: 78, bt: -4, bb: 4, onda: 1, suor: 1, corar: 0.25 }),
  desespero: x({ olho: 1.24, pup: 0.5, sob: 30, sobRot: 24, bw: 100, bt: -34, bb: 74, dentes: 1, suor: 1, corar: 0.2 }),
  triste: x({ palp: 0.22, pup: 1.12, sob: 6, sobRot: 20, bw: 58, bt: -16, bb: -16, corar: 0.4 }),
  raiva: x({ olho: 0.92, pup: 0.86, palp: 0.16, sob: -14, sobRot: -22, bw: 72, bt: -14, bb: -12, corar: 0.8 }),
  furia: x({ olho: 1.05, pup: 0.76, palp: 0.1, sob: -14, sobRot: -26, bw: 112, bt: -26, bb: 60, dentes: 1, corar: 0.9 }),
  maldade: x({ olho: 0.98, palp: 0.24, pup: 0.86, sob: -8, sobRot: -22, sobAss: 5, bw: 108, bt: 16, bb: 50, dentes: 1 }),
  vergonha: x({ olho: 0.95, pup: 0.9, sob: 14, sobRot: 14, bw: 74, bt: 2, bb: 2, onda: 0.55, corar: 1.6, suor: 0.8 }),
  confusao: x({ olho: 1.04, pup: 0.86, sob: 8, sobAss: 20, sobRot: 5, bw: 52, bt: -4, bb: -4, onda: 0.6, bx: 9 }),
  desconfianca: x({ olho: 0.94, palp: 0.36, palpB: 0.14, sob: -4, sobAss: 16, sobRot: -6, bw: 54, bt: -6, bb: -6, bx: 11 }),
  decepcao: x({ olho: 0.96, palp: 0.46, pup: 0.9, sob: -4, sobRot: 3, bw: 66, bt: -5, bb: -5 }),
  dormindo: x({ olho: 0, bw: 34, bt: 6, bb: 6 }),
  foco: x({ olho: 0.96, palp: 0.12, pup: 0.95, sob: -6, sobRot: -12, bw: 54, bt: -5, bb: -5 }),
  esforco: x({ olho: 0.8, palp: 0.2, palpB: 0.25, pup: 0.72, sob: -10, sobRot: -18, bw: 92, bt: -14, bb: 22, dentes: 1, suor: 1, corar: 1.2 }),
  /** Olhos em pânico, boca de atendente: a voz não é dele (EP13). */
  telefone: x({ olho: 1.26, pup: 0.54, sob: 32, sobRot: 24, bw: 112, bt: 2, bb: 50, dentes: 1, suor: 1, corar: 0.9 }),
  vesgo: x({ olho: 1.2, pup: 0.7, sob: 20, sobAss: 14, bw: 40, bt: -10, bb: -8, onda: 0.5, vesgo: 0.8, suor: 0.6 }),
  /** Mãe que já viu de tudo. */
  calma: x({ palp: 0.24, palpB: 0.06, sob: 6, bw: 58, bt: 16, bb: 18, corar: 0.9 }),
  /** Sorriso de crachá: não muda nunca. */
  vendedora: x({ olho: 1.06, pup: 0.92, sob: 14, bw: 116, bt: 4, bb: 46, dentes: 1, corar: 0.9 }),
  comovida: x({ olho: 1.06, pup: 1.18, palpB: 0.05, sob: 14, sobRot: 16, bw: 64, bt: 10, bb: 12, onda: 0.25, corar: 1.1 }),
} satisfies Record<string, Expr>;
export type NomeExpr = keyof typeof EXPR;
export type LinhaExpr = [number, NomeExpr][];
export const misturaExpr = (a: Expr, b: Expr, u: number): Expr => {
  const o = {} as Expr;
  (Object.keys(a) as (keyof Expr)[]).forEach((k) => (o[k] = a[k] + (b[k] - a[k]) * u));
  return o;
};
