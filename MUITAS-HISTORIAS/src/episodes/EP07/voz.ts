import env from './envelope.json';
import palavras from './palavras.json';
/** n narração (pensamento do Téo) · t Téo · l Lia · b barbeiro · d dentista · h chefe · c Cláudio · r Bruno · j Joaquim · o Orelha · p pensamento (boca fechada) · x todos. */
const QUEM = 'nnnbpdphpppppnnnnnntnnntlllncotjrttllptllnx';
const LIN = [...QUEM].map((q, l) => { const p = palavras.filter((w) => w.l === l); return { q, a: p[0].a - 0.03, b: p[p.length - 1].b + 0.1 }; });
export type Voz = 'n' | 't' | 'l' | 'b' | 'd' | 'h' | 'c' | 'r' | 'j' | 'o' | 'p' | 'x';
/** Início da palavra `i` da linha `l`; `fim` é o fim da linha. */
export const pal = (l: number, i = 0): number => palavras.filter((w) => w.l === l)[i].a;
export const fim = (l: number): number => LIN[l].b - 0.1;
export const fala = (T: number, q: Voz): number => (LIN.some((x) => (x.q === q || (x.q === 'x' && q !== 'n' && q !== 'p' && q !== 't')) && T >= x.a && T <= x.b) ? (env as number[])[Math.round(T * 60)] ?? 0 : 0);
/** Uma batida da música-assinatura a 1,25x. Os cortes caem em múltiplos (ou meios) de BAT. */
export const BAT = 0.6385 / 1.25;
/** 1 no ataque da batida, decai até a próxima. */
export const pulso = (T: number, passo = 1) => Math.exp((-7 * (((T / (BAT * passo)) % 1) + 1) % 1) * BAT * passo);
/** n-ésima batida, em segundos. */
export const b = (n: number) => n * BAT;
