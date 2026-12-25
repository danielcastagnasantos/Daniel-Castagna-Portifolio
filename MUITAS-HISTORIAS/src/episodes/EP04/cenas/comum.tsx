import React from 'react';
import { COR } from '../../../config/tema';
import { clamp, E, kf, osc, P2, ramp } from '../../../animations/anim';
import { Foco, Tinta } from '../../../effects/Efeitos';
import { Txt } from '../../../props/Festa';
export type C = React.FC<{ T: number }>;
export const S = { stroke: COR.linha, strokeWidth: 7, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const };
export const naMao = (T: number, a = 1) => ({ dx: (osc(T, 0.63, 5) + osc(T, 1.7, 2.4, 0.3)) * a, dy: (osc(T, 0.51, 6, 0.2) + osc(T, 1.9, 2, 0.7)) * a });
/** Noite: tudo azul menos o que a tela ilumina. */
export const Noite: React.FC<{ o?: number; x?: number; y?: number; r?: number; brilho?: number; cor?: string }> = ({ o = 0.62, x = 740, y = 800, r = 900, brilho = 0.5, cor = '#9FC4FF' }) => <g><Tinta cor="#232C77" o={o} modo="multiply" /><g style={{ mixBlendMode: 'screen' }}><Foco x={x} y={y} r={r} cor={cor} o={brilho} /></g></g>;
export const Aviso: React.FC<{ T: number; a: number; b: number; y?: number }> = ({ T, a, b, y = 0 }) => { const o = ramp(T, a, a + 0.25) * (1 - ramp(T, b - 0.3, b)); return o <= 0 ? null : <g opacity={o * 0.95} transform={`translate(0 ${y})`}><rect x={318} y={276} width={444} height={50} rx={25} fill="#120E28" opacity={0.72} /><Txt x={540} y={311} tam={29} cor="#fff" peso={600}>Paródia • História fictícia</Txt></g>; };
/** objeto que balança enquanto cai */
export const queda = (T: number, t0: number, g = 2600, v = 0) => { const u = Math.max(0, T - t0); return v * u + 0.5 * g * u * u; };
export const reta = (a: P2, b: P2, u: number): P2 => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u];
export const pulso = (T: number, t0: number, d = 0.2) => (T < t0 || T > t0 + d ? 0 : Math.sin(((T - t0) / d) * Math.PI));
export { clamp, E, kf };
/** Pires para servir prints. */
export const Prato: React.FC<{ x?: number; y?: number; s?: number; rot?: number; sx?: number; children?: React.ReactNode }> = ({ x = 0, y = 0, s = 1, rot = 0, sx = 1, children }) => <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s * sx} ${s})`}><ellipse cy={10} rx={170} ry={36} fill="#C9D3EA" {...S} /><ellipse rx={170} ry={34} fill="#fff" {...S} strokeWidth={8} /><ellipse cy={2} rx={112} ry={19} fill="#E7ECF8" stroke={COR.linha} strokeOpacity={0.35} strokeWidth={5} />{children}</g>;
export const Garfo: React.FC<{ rot?: number; children?: React.ReactNode }> = ({ rot = 0, children }) => <g transform={`rotate(${rot})`}>{children && <g transform="translate(0 -196)">{children}</g>}<path d="M0 90 V-90 M-30 -170 V-120 Q-30 -90 0 -90 Q30 -90 30 -120 V-170 M0 -90 V-170" fill="none" stroke={COR.linha} strokeWidth={25} strokeLinecap="round" strokeLinejoin="round" /><path d="M0 90 V-90 M-30 -170 V-120 Q-30 -90 0 -90 Q30 -90 30 -120 V-170 M0 -90 V-170" fill="none" stroke="#DDE6F5" strokeWidth={12} strokeLinecap="round" strokeLinejoin="round" /></g>;
export const Faca: React.FC<{ rot?: number }> = ({ rot = 0 }) => <g transform={`rotate(${rot})`}><path d="M-12 90 V-60 H12 V90 Z" fill="#7A4A2A" {...S} /><path d="M-14 -60 V-190 C16 -180 26 -130 22 -60 Z" fill="#DDE6F5" {...S} /></g>;
/** Lixeira do sistema: vira guardanapo. */
export const Lixeira: React.FC<{ x?: number; y?: number; s?: number; rot?: number }> = ({ x = 0, y = 0, s = 1, rot = 0 }) => <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}><path d="M-74 -70 H74 L58 90 Q56 104 42 104 H-42 Q-56 104 -58 90 Z" fill="#CFE4FF" {...S} strokeWidth={8} /><path d="M-34 -44 L-26 78 M0 -44 V78 M34 -44 L26 78" {...S} strokeOpacity={0.6} /><rect x={-88} y={-94} width={176} height={30} rx={13} fill="#8FB8F0" {...S} strokeWidth={8} /><path d="M-26 -96 V-114 H26 V-96" fill="none" {...S} strokeWidth={9} /><Txt y={142} tam={34} cor="#fff" borda={COR.linha} peso={800}>Lixeira</Txt></g>;
