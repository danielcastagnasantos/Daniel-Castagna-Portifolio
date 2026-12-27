import env from './envelope.json';
import palavras from './palavras.json';
/** n narração (Nando) · d Nando em cena · m Marina · q mãe · a prefeito · p padeiro · f florista · e médico · t todos. */
const QUEM = 'npfeannpdadaddnnndmdnnmmmdmdtmqdqqq';
const LIN = [...QUEM].map((q, l) => { const p = palavras.filter((w) => w.l === l); return { q, a: p[0].a - 0.03, b: p[p.length - 1].b + 0.1 }; });
export type Voz = 'n' | 'd' | 'm' | 'q' | 'a' | 'p' | 'f' | 'e' | 't';
/** Início da palavra `i` da linha `l`; `fim` é o fim da linha. */
export const pal = (l: number, i = 0): number => palavras.filter((w) => w.l === l)[i].a;
export const fim = (l: number): number => LIN[l].b - 0.1;
export const fala = (T: number, q: Voz): number => (LIN.some((x) => x.q === q && T >= x.a && T <= x.b) ? (env as number[])[Math.round(T * 60)] ?? 0 : 0);
/** Uma batida da música-assinatura a 1,25x. Os cortes caem em múltiplos (ou meios) de BAT. */
export const BAT = 0.6385 / 1.25;
/** 1 no ataque da batida, decai até a próxima. */
export const pulso = (T: number, passo = 1) => Math.exp((-7 * (((T / (BAT * passo)) % 1) + 1) % 1) * BAT * passo);
/** n-ésima batida, em segundos. */
export const b = (n: number) => n * BAT;
/** Os 12 toques do sino, um por mentira (segundos). A primeira mentira é a própria frase de abertura. */
export const TOQUES = [0, 8, 10, 12, 18, 22, 23, 24, 30, 32, 33, 34].map((l) => fim(l) + 0.13);
/** Segundos desde o toque `i` (1 a 12). */
export const desde = (T: number, i: number) => T - TOQUES[i - 1];
/** Ângulo do sino em qualquer instante, somando só o último toque. */
export const sino = (T: number) => { const t = [...TOQUES].reverse().find((x) => T >= x); return t === undefined ? 0 : Math.cos((T - t) * 9) * 30 * Math.exp(-(T - t) * 1.25); };
