import React from 'react';
import { Foco } from '../../../effects/Efeitos';
import { clamp, kf, KF, osc } from '../../../animations/anim';
import { P } from '../../../characters/ElencoFidelia';
import { Nilson } from '../../../characters/ElencoFiado';
import { Personagem, Pose, PropsPers } from '../../../characters/Personagem';
import { CRIANCA16, Def, DELEGADO16, GUARDA15, GUARDA16A, GUARDA16B, LELECO16, MOTOBOY16, PADEIRO16, PILOTO16, VELHINHA16, VIZINHO16 } from '../../../config/personagens';
import { COR } from '../../../config/tema';
import { Megafone } from '../../../props/Bilhetes';
import { Distintivo, EstampaPeixe, Gorro, Quepe } from '../../../props/Fiado';
import { ChapeuPadeiro } from '../../../props/Fidelia';
import { Capacete, FoneHeli, PaoQueijo } from '../../../props/Procurado';
import { fala, passo, pulsoM } from '../voz';
export type C = React.FC<{ T: number }>;
export const S = { stroke: COR.linha, strokeWidth: 7, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const };
type M = { mudo?: boolean };
/** Leleco. `mudo` fecha a boca durante a própria fala; `conta` mexe a boca também na narração. */
export const Leleco: React.FC<P & M & { conta?: boolean }> = ({ T, mudo, conta, chapeu, peito, ...q }) => <Personagem d={LELECO16} t={T} fala={mudo ? 0 : fala(T, 'd') * 1.2 + (conta ? fala(T, 'n') * 1.05 : 0)} chapeu={<><Gorro />{chapeu}</>} peito={<>{q.vista !== 'costas' && <EstampaPeixe />}{peito}</>} {...q} />;
/** Policial do megafone. `mega` põe o aparelho na boca; sem ele as mãos ficam livres. */
export const Guarda: React.FC<P & M & { mega?: boolean; quepe?: number; d?: Def }> = ({ T, mudo, mega, quepe = 0, d = GUARDA15, chapeu, p, ...q }) => <Personagem d={d} t={T} fala={mudo ? 0 : fala(T, 'h') * 1.2} chapeu={<>{<g transform={`rotate(${quepe} 0 -100)`}><Quepe /></g>}{chapeu}</>} peito={q.vista !== 'costas' ? <Distintivo /> : undefined} p={mega ? { maoD: [64, -66], cotD: 0.9, formaD: 'segura', naFrente: true, maoE: [-150, 30], cotE: -0.4, formaE: 'aponta', ...p } : p} itemD={mega ? <Megafone x={34} y={-22} s={0.86 + fala(T, 'h') * 0.06} rot={-4} /> : undefined} {...q} />;
export const Padeiro: React.FC<P & M> = ({ T, mudo, chapeu, ...q }) => <Personagem d={PADEIRO16} t={T} fala={mudo ? 0 : fala(T, 'b') * 1.25} chapeu={<><ChapeuPadeiro />{chapeu}</>} {...q} />;
export const Velhinha: React.FC<P & M> = ({ T, mudo, ...q }) => <Personagem d={VELHINHA16} t={T} fala={mudo ? 0 : fala(T, 'v') * 1.25} {...q} />;
export const Motoboy: React.FC<P & M> = ({ T, mudo, chapeu, ...q }) => <Personagem d={MOTOBOY16} t={T} fala={mudo ? 0 : fala(T, 'm') * 1.3} chapeu={<><Capacete />{chapeu}</>} {...q} />;
export const Crianca: React.FC<P & M> = ({ T, mudo, ...q }) => <Personagem d={CRIANCA16} t={T} fala={mudo ? 0 : fala(T, 'c') * 1.3} {...q} />;
export const Delegado: React.FC<P & M> = ({ T, mudo, ...q }) => <Personagem d={DELEGADO16} t={T} fala={mudo ? 0 : fala(T, 'l') * 1.5} {...q} />;
export const Vizinho: React.FC<P> = ({ T, ...q }) => <Personagem d={VIZINHO16} t={T} {...q} />;
export const Nil: React.FC<Omit<React.ComponentProps<typeof Nilson>, 't'> & { T: number }> = ({ T, ...q }) => <Nilson t={T} {...q} />;
export const Piloto: React.FC<P> = ({ T, chapeu, ...q }) => <Personagem d={PILOTO16} t={T} chapeu={<><FoneHeli />{chapeu}</>} sombra={false} {...q} />;
/** Mão com o pão de queijo que ninguém sabe de onde veio. */
export const Queijo: React.FC<{ s?: number; brilha?: number }> = ({ s = 0.8, brilha = 0 }) => <PaoQueijo x={4} y={-30} s={s} brilha={brilha} />;

/* ———— Macarena ————
   16 passos, um por batida. 0 braço E · 1 braço D · 2 palma E · 3 palma D · 4 mão E no ombro D · 5 mão D no ombro E · 6 mão E na cabeça · 7 mão D na cabeça
   8 mão E no quadril D · 9 mão D no quadril E · 10 mão E atrás · 11 mão D atrás · 12-14 rebolada · 15 pulo ("¡Ay!") */
type V = [number, number];
const trilho = (k: number, ini: V, pts: [number, V][], e: 0 | 1) => kf(k, [[-1, ini[e]], ...pts.flatMap(([n, v], i): KF[] => [[n - 0.3, (i ? pts[i - 1][1] : ini)[e]], [n + 0.08, v[e], 'back']])]);
/** Quanto o quadril sai do lugar na rebolada; os pés ficam plantados. */
const requebra = (k: number) => osc(k, 1, 50, 0.25) * clamp((k - 11.7) / 0.3);
/** Pose da coreografia no passo contínuo `k`. W = meia largura dos ombros; H = tronco. */
export const macarena = (k: number, d: Def, costas = false): Pose => {
  const w = d.larg * 0.46, H = d.tronco, ini: V = [w + 6, H * 0.82];
  const pts: [number, V][] = [[0, [w + 128, -6]], [2, [w + 132, -34]], [4, [-w * 0.72, 26]], [6, [w * 1.34, -H * 0.84]], [8, [-w * 0.62, H * 0.72]], [10, costas ? [w * 0.5, H * 0.96] : [w * 1.12, H * 0.84]], [15, [w + 74, -H * 0.56]]];
  const D = pts.map(([n, v]): [number, V] => [n === 15 ? 15 : n + 1, v]), q = Math.floor(k + 0.24), de = (n: number): Pose['formaE'] => (n < 4 ? 'aberta' : n === 15 ? 'aberta' : 'relax');
  const E: V = [-trilho(k, ini, pts, 0), trilho(k, ini, pts, 1)], Dd: V = [trilho(k, ini, D, 0), trilho(k, ini, D, 1)];
  const reb = k > 11.7 && k < 15 ? 1 : 0, sh = reb ? requebra(k) : 0, pulo = k >= 15 ? Math.sin(clamp((k - 15) / 0.72) * Math.PI) : 0, bate = Math.exp(-4.2 * (((k % 1) + 1) % 1));
  return {
    maoE: E, maoD: Dd, cotE: q >= 10 && q < 15 ? 1.1 : q >= 4 && q < 6 ? 0.8 : 0.5, cotD: q >= 11 && q < 15 ? 1.1 : q >= 5 && q < 7 ? 0.8 : 0.5, formaE: de(q), formaD: q < 1 ? 'relax' : de(q),
    rotE: q >= 2 && q < 4 ? 172 : q < 2 ? 184 : undefined, rotD: q >= 3 && q < 4 ? 8 : q < 3 && q >= 1 ? -4 : undefined,
    naFrente: q >= 6 && q < 8, inclina: reb ? -sh * 0.27 : osc(k, 0.5, 3.4, 0.25), quadril: pulo ? -pulo * 10 : bate * 12, sq: 1 - bate * 0.035 + pulo * 0.06 - (reb ? 0.05 + 0.03 * Math.cos(k * Math.PI * 4) : 0), cabRot: reb ? sh * 0.2 : osc(k, 0.5, 5, 0.25),
    peE: reb ? [-w * 0.52 - sh, -Math.max(0, sh) * 0.4, 0] : pulo ? [-22 * pulo, -6 * pulo, -14 * pulo] : undefined, peD: reb ? [w * 0.52 - sh, -Math.max(0, -sh) * 0.4, 0] : pulo ? [22 * pulo, -6 * pulo, 14 * pulo] : undefined,
  };
};
/** Quem dança: sobe no pulo e escorrega o quadril na rebolada. A cara é de trabalho, não de festa: aí está a piada. */
export const Danca: React.FC<Omit<PropsPers, 't' | 'p'> & { T: number; atraso?: number }> = ({ T, d, x = 0, y = 0, s = 1, atraso = 0, ...q }) => { const k = passo(T) - atraso, pulo = k >= 15 ? Math.sin(clamp((k - 15) / 0.72) * Math.PI) : 0, reb = k > 11.7 && k < 15 ? requebra(k) * s : 0; return <Personagem d={d} t={T} x={x + reb} y={y - pulo * 130 * s} s={s} p={macarena(k, d, q.vista === 'costas')} semPisca {...q} />; };
/** Elenco já vestido, para pôr em formação. */
export const DANCARINOS: Record<'leleco' | 'guarda' | 'guardaA' | 'guardaB' | 'padeiro' | 'velhinha' | 'motoboy', Pick<PropsPers, 'd' | 'chapeu' | 'peito'>> = {
  leleco: { d: LELECO16, chapeu: <Gorro />, peito: <EstampaPeixe /> }, guarda: { d: GUARDA15, chapeu: <Quepe />, peito: <Distintivo /> }, guardaA: { d: GUARDA16A, chapeu: <Quepe />, peito: <Distintivo /> }, guardaB: { d: GUARDA16B, chapeu: <Quepe />, peito: <Distintivo /> },
  padeiro: { d: PADEIRO16, chapeu: <ChapeuPadeiro /> }, velhinha: { d: VELHINHA16 }, motoboy: { d: MOTOBOY16, chapeu: <Capacete /> },
};
export const pisca = (T: number, hz = 2.4) => (Math.sin(T * hz * Math.PI * 2) > 0 ? 1 : 0);
export const piscaM = (T: number) => (Math.floor(passo(T)) % 2 ? 1 : 0);
export { pulsoM };
/** Luz que vem por cima do personagem: clareia e dá cor sem virar neblina no rosto. */
export const Luz: React.FC<{ x: number; y: number; r: number; cor?: string; o?: number }> = ({ o = 0.5, ...q }) => <g style={{ mixBlendMode: 'soft-light' }}><Foco {...q} cor="#FFFFFF" o={Math.min(1, o * 1.15)} /></g>;
