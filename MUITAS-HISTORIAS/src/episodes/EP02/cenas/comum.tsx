import React from 'react';
import { COR } from '../../../config/tema';
import { clamp, E, kf, mix, mola, osc, ramp, rand } from '../../../animations/anim';
import { Orelha, PropsOrelha } from '../../../characters/Orelha';
import { Def } from '../../../config/personagens';
import { Cliente, Mesa } from '../../../props/Policia';
import { Costela } from '../../../props/Comida';
export type C = React.FC<{ T: number }>;
export const S = { stroke: COR.linha, strokeWidth: 7, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const };
/** Fantasma: o público enxerga um vulto; os personagens, não. Coleira e comida continuam sólidas. */
export const VULTO = 0.2;
export const Pegada: React.FC<{ x: number; y: number; s?: number; rot?: number; o?: number; cor?: string }> = ({ x, y, s = 1, rot = 0, o = 1, cor = '#5B2A1E' }) => <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s} ${s * 0.62})`} fill={cor} opacity={o}><path d="M-18 14 C-22 -4 -8 -10 0 -10 C8 -10 22 -4 18 14 C10 24 -10 24 -18 14 Z" /><circle cx={-22} cy={-14} r={8} /><circle cx={-8} cy={-26} r={8.5} /><circle cx={9} cy={-26} r={8.5} /><circle cx={23} cy={-14} r={8} /></g>;
/** Rastro de patinhas entre dois pontos, uma por passada. */
export const Rastro: React.FC<{ a: [number, number]; b: [number, number]; n: number; p: number; s?: number; cor?: string }> = ({ a, b, n, p, s = 1, cor }) => <>{Array.from({ length: n }, (_, i) => { const q = i / (n - 1); const v = clamp((p * n - i) * 2); if (v <= 0) return null; const ang = (Math.atan2(b[1] - a[1], b[0] - a[0]) * 180) / Math.PI + 90; return <Pegada key={i} x={mix(a[0], b[0], q) + (i % 2 ? 16 : -16) * s} y={mix(a[1], b[1], q) + (i % 2 ? 9 : -9) * s} rot={ang} s={s * E.back(v)} o={0.85} cor={cor} />; })}</>;
/** Placar de comida roubada, com número que rola. */
export const Placar: React.FC<{ nome: string; valor: string; x: number; y: number; t: number; t0: number; fim?: number; icone: React.ReactNode; bate?: number; s?: number }> = ({ nome, valor, x, y, t, t0, fim = 1e9, icone, bate = 0, s = 1 }) => {
  if (t < t0 || t > fim + 0.2) return null; const e = mola(t, t0, 2.8, 8) * (1 - ramp(t, fim, fim + 0.18, 'in'));
  return <g transform={`translate(${x} ${y}) scale(${Math.max(0, e) * s * (1 + bate * 0.14)}) rotate(${-2 + bate * 3})`}><rect x={-330} y={-92} width={660} height={184} rx={40} fill={COR.linha} transform="translate(10 14)" opacity={0.35} /><rect x={-330} y={-92} width={660} height={184} rx={40} fill="#FFFDF2" {...S} strokeWidth={10} /><circle cx={-232} r={74} fill={COR.amarelo} {...S} /><g transform="translate(-232 0) scale(.78)">{icone}</g><text x={-140} y={-24} fontFamily="Poppins" fontWeight={800} fontSize={42} fill={COR.linha}>{nome}</text><text x={-140} y={60} fontFamily="Poppins" fontWeight={900} fontSize={84} fill={COR.vermelho}>{valor}</text></g>;
};
export const MesaCom: React.FC<{ x: number; y?: number; s?: number; d: Def; t: number; expr: any; sobe?: number; pulo?: number; giro?: number; olhar?: [number, number]; vira?: number; bracos?: boolean; comida?: any; toalha?: string; garfo?: React.ReactNode }> = ({ x, y = 1560, s = 0.8, d, t, expr, sobe, pulo, giro, olhar, vira, bracos, comida, toalha, garfo }) => <g><Cliente d={d} t={t} x={x} y={y - 10} s={s * 0.94} expr={expr} sobe={sobe} olhar={olhar} vira={vira} bracos={bracos} garfo={garfo} /><Mesa x={x} y={y} s={s} pulo={pulo} giro={giro} comida={comida} toalha={toalha} /></g>;
/** Orelha correndo com a costela gigante. A costela atrasa em relação ao corpo. */
export const Ladrao: React.FC<Partial<PropsOrelha> & { t: number; x: number; y: number; costela?: number }> = ({ t, costela = 1.12, fase = 0, ...q }) => <Orelha t={t} vista="lado" galope={1} corpo={VULTO} expr="foco" fase={fase} s={0.7} item={<g transform={`rotate(${Math.sin(fase * Math.PI * 2 - 1.1) * 9})`}><Costela s={costela} rot={180} /></g>} {...q} />;
export const Mancha: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => <g transform={`translate(${x} ${y}) scale(${s} ${s * 0.4})`}><path d="M-90 0 C-80 -50 -30 -40 0 -56 C40 -60 90 -40 96 0 C90 44 30 40 0 52 C-40 50 -90 40 -90 0 Z" fill="#E8523C" opacity={0.9} /><rect x={-30} y={-14} width={20} height={26} fill="#5FBF5A" /><rect x={24} y={6} width={20} height={26} fill="#FFF6E6" /></g>;
export const Suor: React.FC<{ x: number; y: number; t: number; o: number; s?: number }> = ({ x, y, t, o, s = 1 }) => <>{[0, 1, 2, 3, 4].map((i) => { const p = (t * 1.3 + i / 5) % 1; const l = i % 2 ? 1 : -1; return <path key={i} d="M0 -20 C14 0 16 18 0 20 C-16 18 -14 0 0 -20 Z" transform={`translate(${x + l * (110 + p * 90 + rand(i) * 20) * s} ${y - 60 * s + (i * 12 - 90 * Math.sin(p * 3) + p * 120) * s}) rotate(${-l * 40}) scale(${s})`} fill="#9BE0FF" {...S} strokeWidth={5} opacity={o * (1 - p)} />; })}</>;
void kf; void osc;
