import env from './envelope.json';
import palavras from './palavras.json';
/** n Leleco contando · d Leleco em cena · b padeiro · h policial do megafone · v velhinha · m motoboy · c criança · l delegado */
const QUEM = 'nnndndbdndndhddhhhnnnvmcdnnndndnnndnnndlld';
const LIN = [...QUEM].map((q, l) => { const p = palavras.filter((w) => w.l === l); return { q, a: p[0].a - 0.03, b: p[p.length - 1].b + 0.1 }; });
export type Voz = 'n' | 'd' | 'b' | 'h' | 'v' | 'm' | 'c' | 'l';
/** Início da palavra `i` da linha `l`; `fim` é o fim da linha. */
export const pal = (l: number, i = 0): number => palavras.filter((w) => w.l === l)[i].a;
export const fim = (l: number): number => LIN[l].b - 0.1;
export const fala = (T: number, q: Voz): number => (LIN.some((x) => x.q === q && T >= x.a && T <= x.b) ? (env as number[])[Math.round(T * 60)] ?? 0 : 0);
/** Uma batida da música-assinatura a 1,25x. Os cortes caem em múltiplos (ou meios) de BAT. */
export const BAT = 0.6385 / 1.25;
export const pulso = (T: number, passo = 1) => Math.exp((-7 * (((T / (BAT * passo)) % 1) + 1) % 1) * BAT * passo);
export const b = (n: number) => n * BAT;
/** Macarena: uma batida (103,2 BPM), entrada da música e primeiro passo. Na cena da dança os cortes seguem esta grade. */
export const MAC = 0.5814;
export const M0 = fim(15) + 0.05 + 0.14;
export const M1 = M0 + 4 * MAC;
/** tempo, em segundos do episódio, do passo `n` (0 a 16) */
export const m = (n: number) => M1 + n * MAC;
/** fase contínua da dança, em passos */
export const passo = (T: number) => (T - M1) / MAC;
export const pulsoM = (T: number) => Math.exp(-4.2 * (((passo(T) % 1) + 1) % 1));
