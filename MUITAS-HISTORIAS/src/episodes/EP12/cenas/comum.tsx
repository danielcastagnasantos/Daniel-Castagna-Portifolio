import React from 'react';
import { osc } from '../../../animations/anim';
import { P } from '../../../characters/ElencoFidelia';
import { Orelha, PropsOrelha } from '../../../characters/Orelha';
import { Personagem } from '../../../characters/Personagem';
import { BETO, CAMERAMAN, CONTRARREGRA, DIRETOR, DUDA } from '../../../config/personagens';
import { COR } from '../../../config/tema';
import { Avental, Bilhete, Fone } from '../../../props/Bilhetes';
import { Txt } from '../../../props/Festa';
import { fala, pulso } from '../voz';
export type C = React.FC<{ T: number }>;
export const S = { stroke: COR.linha, strokeWidth: 7, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const };
export const Duda: React.FC<P & { voz?: 'd' | 'v' | 'nv'; testa?: string[]; solta?: number }> = ({ T, voz = 'd', testa, solta = 0, ...q }) => <Personagem d={DUDA} t={T} fala={(voz === 'nv' ? fala(T, 'n') : fala(T, voz)) * 1.15} chapeu={testa ? <Bilhete x={0} y={-78} s={0.62} rot={-5} l={testa} solta={solta} tam={56} /> : undefined} {...q} />;
export const Beto: React.FC<P> = ({ T, ...q }) => <Personagem d={BETO} t={T} fala={fala(T, 'k') * 1.15} peito={<Avental />} {...q} />;
export const Diretor: React.FC<P> = ({ T, ...q }) => <Personagem d={DIRETOR} t={T} fala={fala(T, 'g') * 1.15} chapeu={<Fone />} {...q} />;
export const Contrarregra: React.FC<P> = ({ T, ...q }) => <Personagem d={CONTRARREGRA} t={T} {...q} />;
export const Cameraman: React.FC<P> = ({ T, ...q }) => <Personagem d={CAMERAMAN} t={T} {...q} />;
/** Crachá do elenco do Orelha (pista 2). Prende na coleira. */
export const CrachaElenco: React.FC<{ s?: number }> = ({ s = 1 }) => <g transform={`translate(0 64) scale(${s})`}><path d="M-44 -76 L-14 -34 M44 -76 L14 -34" {...S} strokeWidth={13} /><path d="M-44 -76 L-14 -34 M44 -76 L14 -34" stroke="#7A3FF2" strokeWidth={6} /><rect x={-92} y={-40} width={184} height={92} rx={13} fill="#fff" {...S} /><rect x={-88} y={-36} width={176} height={24} rx={8} fill="#F0483E" /><Txt y={34} tam={42}>ELENCO</Txt></g>;
export const OrelhaAtor: React.FC<Omit<PropsOrelha, 't'> & { T: number }> = ({ T, ...q }) => <Orelha t={T} pescoco={<CrachaElenco />} {...q} />;
export const danca = (T: number, k = 0, amp = 1) => ({ sq: 1 - pulso(T) * 0.035 * amp, quadril: pulso(T) * 12 * amp, cabRot: osc(T, 0.979, 3.2 * amp, k) });
/** Caneca do Beto. */
export const Papelada: { x: number; y: number; s: number; r: number; c: number; l: string[]; t?: number }[] = [
  { x: 150, y: 330, s: 0.9, r: -8, c: 0, l: ['LEIA', 'TUDO'] }, { x: 370, y: 250, s: 0.8, r: 5, c: 1, l: ['CALMA'] }, { x: 925, y: 330, s: 0.92, r: 7, c: 2, l: ['NÃO', 'CONFIA', 'NELE'], t: 40 }, { x: 740, y: 210, s: 0.74, r: -4, c: 3, l: ['DE NOVO?'], t: 34 },
  { x: 95, y: 640, s: 0.86, r: 6, c: 3, l: ['É ISSO', 'MESMO'], t: 40 }, { x: 985, y: 620, s: 0.86, r: -7, c: 4, l: ['RESPIRA'], t: 38 }, { x: 70, y: 980, s: 0.9, r: -5, c: 2, l: ['CAFÉ', 'NÃO!'] }, { x: 1010, y: 960, s: 0.92, r: 5, c: 0, l: ['OLHA', 'EMBAIXO'], t: 34 },
  { x: 90, y: 1300, s: 0.9, r: 8, c: 1, l: ['HOJE É', 'HOJE'], t: 44 }, { x: 1000, y: 1290, s: 0.9, r: -6, c: 3, l: ['OUTRO', 'DIA'] }, { x: 100, y: 1640, s: 0.95, r: -6, c: 4, l: ['EU SOU', 'VOCÊ'], t: 42 }, { x: 980, y: 1640, s: 0.95, r: 8, c: 2, l: ['NÃO', 'RI'] },
];
