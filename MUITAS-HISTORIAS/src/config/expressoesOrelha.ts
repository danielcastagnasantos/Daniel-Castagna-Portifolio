/** Expressões do Orelha. Sobrancelha: [altura, ângulo] de cada lado (ângulo + = brava). Orelha em pé: 1 = em pé, 0 = caída. */
export type BocaO = 'w' | 'sorriso' | 'aberta' | 'sapeca' | 'triste' | 'dentes' | 'cheia' | 'o';
export interface ExprO { abre: number; abreD?: number; pup: number; sE: [number, number]; sD: [number, number]; boca: BocaO; lingua?: number; orelhaE: number; orelhaD: number; rubor?: number; brilho?: number; baba?: number; palp?: number }
const x = (o: Partial<ExprO>): ExprO => ({ abre: 1, pup: 1, sE: [0, 0], sD: [0, 0], boca: 'w', orelhaE: 1, orelhaD: 0, brilho: 1, ...o });
export const EXPR_O = {
  neutro: x({}),
  inocente: x({ abre: 1.18, pup: 1.36, sE: [16, -16], sD: [16, -16], boca: 'w', rubor: 1, brilho: 1.5 }),
  linguinha: x({ abre: 1.18, pup: 1.36, sE: [16, -14], sD: [16, -14], boca: 'w', lingua: 0.75, rubor: 1, brilho: 1.5 }),
  feliz: x({ abre: 1, pup: 1.1, sE: [10, -6], sD: [10, -6], boca: 'sorriso', lingua: 1, rubor: 0.6 }),
  heroi: x({ abre: 0.78, pup: 0.95, sE: [-8, 15], sD: [-8, 15], boca: 'sapeca', orelhaE: 1.1 }),
  panico: x({ abre: 1.42, pup: 0.42, sE: [30, -20], sD: [30, -20], boca: 'aberta', orelhaE: 1.15, orelhaD: 0.45, brilho: 0.6 }),
  sapeca: x({ abre: 0.66, pup: 0.95, sE: [-12, 20], sD: [6, 12], boca: 'dentes', orelhaE: 1.08, orelhaD: 0.12 }),
  hipnotizado: x({ abre: 1.4, pup: 1.5, sE: [28, -8], sD: [28, -8], boca: 'aberta', lingua: 1, baba: 1, orelhaE: 1.15, orelhaD: 0.4, brilho: 1.4 }),
  triste: x({ abre: 1.06, pup: 1.4, sE: [8, -26], sD: [8, -26], boca: 'triste', orelhaE: 0.12, orelhaD: -0.12, brilho: 1.8, palp: 0.16 }),
  satisfeito: x({ abre: 0, pup: 1, sE: [6, -10], sD: [6, -10], boca: 'sorriso', lingua: 0.8, rubor: 1, orelhaE: 0.7 }),
  guloso: x({ abre: 0.9, pup: 1.2, sE: [-4, 12], sD: [-4, 12], boca: 'cheia', orelhaE: 1.05, orelhaD: 0.1 }),
  desconfiado: x({ abre: 0.52, pup: 0.9, sE: [-8, 6], sD: [14, -4], boca: 'w', orelhaE: 1 }),
  piscadela: x({ abre: 0.72, abreD: 0, pup: 1, sE: [4, 4], sD: [-6, 12], boca: 'sapeca', orelhaE: 1.05 }),
  foco: x({ abre: 0.72, pup: 0.86, sE: [-10, 17], sD: [-10, 17], boca: 'w', lingua: 0.3, orelhaE: 1.05 }),
} satisfies Record<string, ExprO>;
export type NomeExprO = keyof typeof EXPR_O;
export type LinhaExprO = [number, NomeExprO][];
