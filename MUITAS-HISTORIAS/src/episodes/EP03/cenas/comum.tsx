import React from 'react';
import { COR } from '../../../config/tema';
import { osc, ramp } from '../../../animations/anim';
import { Orelha, PropsOrelha } from '../../../characters/Orelha';
import { Gravata } from '../../../props/Festa';
import { Tinta } from '../../../effects/Efeitos';
export type C = React.FC<{ T: number }>;
export const S = { stroke: COR.linha, strokeWidth: 7, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const };
/** O corpo some, a roupa não: vulto a 20 %. */
export const VULTO = 0.2;
/** Orelha de gravata, o figurino do episódio. */
export const Social: React.FC<PropsOrelha & { bal?: number }> = ({ bal, ...q }) => <Orelha {...q} pescoco={<Gravata bal={bal ?? osc(q.t, 0.7, 3)} />} />;
/** Entrevista de documentário: tremidinha de câmera na mão. */
export const naMao = (T: number, a = 1) => ({ dx: (osc(T, 0.63, 5) + osc(T, 1.7, 2.4, 0.3)) * a, dy: (osc(T, 0.51, 6, 0.2) + osc(T, 1.9, 2, 0.7)) * a });
export const Clarao: React.FC<{ T: number; t0: number; o?: number }> = ({ T, t0, o = 0.9 }) => T < t0 ? null : <Tinta cor="#ffffff" o={o * (1 - ramp(T, t0, t0 + 0.24, 'out'))} />;
/** Folha branca de papel com sombra. */
export const Papel: React.FC<{ w: number; h: number; cor?: string; children?: React.ReactNode }> = ({ w, h, cor = '#FFFDF2', children }) => <g><rect x={-w / 2 + 12} y={-h / 2 + 16} width={w} height={h} fill={COR.linha} opacity={0.28} /><rect x={-w / 2} y={-h / 2} width={w} height={h} rx={10} fill={cor} {...S} strokeWidth={9} />{children}</g>;
/** Linha de emoção do quadro: riscos que apontam para o centro. */
export const Riscos: React.FC<{ T: number; t0: number; x: number; y: number; r?: number; cor?: string; n?: number }> = ({ T, t0, x, y, r = 340, cor = '#fff', n = 14 }) => { const p = ramp(T, t0, t0 + 0.3, 'out'); if (T < t0 || p >= 1) return null; return <g transform={`translate(${x} ${y})`} stroke={cor} strokeWidth={15} strokeLinecap="round" opacity={1 - p}>{Array.from({ length: n }, (_, i) => <path key={i} d={`M0 ${-r - p * 120} V${-r - 70 - p * 220}`} transform={`rotate(${(360 / n) * i})`} />)}</g>; };
/** Patinha estampada. */
export const Pegada: React.FC<{ x: number; y: number; s?: number; rot?: number; o?: number; cor?: string }> = ({ x, y, s = 1, rot = 0, o = 1, cor = '#5B2A1E' }) => <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} fill={cor} opacity={o}><path d="M-18 14 C-22 -4 -8 -10 0 -10 C8 -10 22 -4 18 14 C10 24 -10 24 -18 14 Z" /><circle cx={-22} cy={-14} r={8} /><circle cx={-8} cy={-26} r={8.5} /><circle cx={9} cy={-26} r={8.5} /><circle cx={23} cy={-14} r={8} /></g>;
