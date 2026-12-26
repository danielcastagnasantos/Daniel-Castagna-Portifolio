import React from 'react';
import { osc } from '../../../animations/anim';
import { Orelha, PropsOrelha } from '../../../characters/Orelha';
import { Personagem, PropsPers } from '../../../characters/Personagem';
import { BRUNO, CLAUDIO, Def, JOAQUIM, LIA, TEO } from '../../../config/personagens';
import { COR } from '../../../config/tema';
import { Balde, FoneNaOrelha } from '../../../props/Ipe';
import { fala, pulso } from '../voz';
export type C = React.FC<{ T: number }>;
export const S = { stroke: COR.linha, strokeWidth: 7, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const };
export type P = Omit<PropsPers, 'd' | 't'> & { T: number; d?: Def };
export const Teo: React.FC<P> = ({ T, ...q }) => <Personagem d={TEO} t={T} fala={fala(T, 't') * 1.2} {...q} />;
/** Lia com um fone só, do lado direito da tela (`fone={false}` tira). */
export const Lia: React.FC<P & { fone?: boolean }> = ({ T, fone = true, ...q }) => <Personagem d={LIA} t={T} fala={fala(T, 'l') * 1.2} chapeu={fone && q.vista !== 'costas' ? <FoneNaOrelha /> : undefined} {...q} />;
export const Claudio: React.FC<P> = ({ T, ...q }) => <Personagem d={CLAUDIO} t={T} fala={fala(T, 'c') * 1.2} {...q} />;
export const Bruno: React.FC<P> = ({ T, ...q }) => <Personagem d={BRUNO} t={T} fala={fala(T, 'r') * 1.2} {...q} />;
export const Joaquim: React.FC<P & { balde?: number }> = ({ T, balde, ...q }) => <Personagem d={JOAQUIM} t={T} fala={fala(T, 'j') * 1.2} itemD={balde !== undefined ? <Balde cheio={balde} s={0.9} /> : undefined} {...q} />;
export const Cao: React.FC<Omit<PropsOrelha, 't'> & { T: number }> = ({ T, ...q }) => <Orelha t={T} fala={fala(T, 'o') * 1.2} {...q} />;
/** Vizinhos encostados no fundo da cabine: Cláudio, seu Joaquim e Bruno. */
type Q = Partial<Omit<P, 'T'>>;
export const Fundo: React.FC<{ T: number; c?: Q; j?: Q & { balde?: number }; r?: Q }> = ({ T, c, j, r }) => <><Bruno T={T} x={925} y={1455} s={0.84} vira={-0.3} olhar={[-0.6, 0.2]} {...r} /><Claudio T={T} x={135} y={1445} s={0.82} vira={0.3} olhar={[0.7, 0.2]} {...c} /><Joaquim T={T} x={535} y={1430} s={0.8} {...j} /></>;
export const danca = (T: number, k = 0, amp = 1) => ({ sq: 1 - pulso(T) * 0.035 * amp, quadril: pulso(T) * 12 * amp, cabRot: osc(T, 0.979, 3.2 * amp, k) });
/** mãos tapando os ouvidos */
export const TAPA = { maoE: [-172, -150] as [number, number], maoD: [172, -150] as [number, number], cotE: -0.9, cotD: -0.9, naFrente: true, rotE: -80, rotD: -100 };
