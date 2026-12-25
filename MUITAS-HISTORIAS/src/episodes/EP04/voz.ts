import env from './envelope.json';
import palavras from './palavras.json';
/** Quem fala cada linha, na ordem do roteiro. A boca de cada personagem só abre nas próprias linhas. */
const QUEM = 'gnnknkngknngknnkgknknkknknnkgknnn';
const LIN = [...QUEM].map((q, l) => { const p = palavras.filter((w) => w.l === l); return { q, a: p[0].a - 0.03, b: p[p.length - 1].b + 0.1 }; });
export type Voz = 'g' | 'n' | 'k';
export const fala = (T: number, q: Voz): number => (LIN.some((x) => x.q === q && T >= x.a && T <= x.b) ? (env as number[])[Math.round(T * 60)] ?? 0 : 0);
