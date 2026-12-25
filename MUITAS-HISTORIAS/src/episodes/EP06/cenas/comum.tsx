import React from 'react';
import { osc, ramp, rand } from '../../../animations/anim';
import { Personagem, PropsPers } from '../../../characters/Personagem';
import { COR } from '../../../config/tema';
import { Def, MORTE, VOCIDA, ZECA } from '../../../config/personagens';
import { Capuz, CapuzCostas, CrachaMorte, Foice, MesaVo, Partida, Xicara } from '../../../props/Zeca';
import { fala, pulso } from '../voz';
export type C = React.FC<{ T: number }>;
export const S = { stroke: COR.linha, strokeWidth: 7, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const };
type P = Omit<PropsPers, 'd' | 't'> & { T: number; d?: Def };
export const Zeca: React.FC<P> = ({ T, ...q }) => <Personagem d={ZECA} t={T} fala={fala(T, 'z') * 1.2} {...q} />;
/** A Morte já de capuz e crachá. `foice`: texto do visor da maquininha ('' = apagado). */
export const Morte: React.FC<P & { foice?: string; ok?: boolean; cabo?: number }> = ({ T, foice, ok, cabo = 0, ...q }) => <Personagem d={MORTE} t={T} fala={fala(T, 'm') * 1.2} chapeu={q.vista === 'costas' ? <CapuzCostas /> : <Capuz />} peito={q.vista === 'costas' ? undefined : <CrachaMorte y={34} s={0.8} rot={osc(T, 0.5, 3)} />} {...q} itemE={q.itemE ?? (foice !== undefined ? <Foice tela={foice || undefined} ok={ok} rot={cabo} /> : undefined)} p={{ ...(foice !== undefined ? { maoE: [-300, 80] as [number, number], cotE: 0.5 } : {}), ...q.p }} />;
export const Vo: React.FC<P> = ({ T, ...q }) => <Personagem d={VOCIDA} t={T} fala={fala(T, 'v') * 1.2} {...q} />;
export const danca = (T: number, k = 0, amp = 1) => ({ sq: 1 - pulso(T) * 0.035 * amp, quadril: pulso(T) * 12 * amp, cabRot: osc(T, 0.979, 3.2 * amp, k) });
export const Riscos: React.FC<{ T: number; t0: number; x: number; y: number; r?: number; cor?: string; n?: number }> = ({ T, t0, x, y, r = 340, cor = '#fff', n = 16 }) => { const p = ramp(T, t0, t0 + 0.42, 'out'); if (T < t0 || p >= 1) return null; return <g transform={`translate(${x} ${y})`} opacity={1 - p * p}>{Array.from({ length: n }, (_, i) => <path key={i} d={`M${r + p * 90 + rand(i) * 40} 0 h${(90 + rand(i + 3) * 120) * (1 - p * 0.5)}`} transform={`rotate(${(i * 360) / n + rand(i + 7) * 10})`} stroke={cor} strokeWidth={15} strokeLinecap="round" />)}</g>; };
/** Mesa da vó com a partida e os cafés. Tampo em y=1340. */
export const MesaPosta: React.FC<{ T: number; n?: number; frio?: boolean; pulo?: number; cafe?: boolean }> = ({ T, n = 6, frio, pulo = 0, cafe = true }) => <g transform={`translate(0 ${-pulo * 16})`}><MesaVo x={540} y={1350} s={1.14} /><Partida x={520} y={1352 - pulo * 40} s={0.86} n={n} />{cafe && <><Xicara x={210} y={1360 - pulo * 34} s={0.8} t={T} frio={frio} /><Xicara x={880} y={1360 - pulo * 34} s={0.8} t={T} frio={frio} /></>}</g>;
