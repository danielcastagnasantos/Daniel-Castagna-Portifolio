import React from 'react';
import { mix, osc, ramp, rand, ruido } from '../../../animations/anim';
import { Personagem, PropsPers } from '../../../characters/Personagem';
import { COR } from '../../../config/tema';
import { MAMAE, MARINA, NANDO, PADEIRO, PREFEITO } from '../../../config/personagens';
import { Bobes, ChapeuPadeiro, CrachaMarina, MedalhaOuro } from '../../../props/Fidelia';
import { fala, pulso } from '../voz';
export type C = React.FC<{ T: number }>;
export const S = { stroke: COR.linha, strokeWidth: 7, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const };
/** Câmera na mão, bem leve. */
export const naMao = (T: number, a = 1) => ({ dx: (osc(T, 0.63, 5) + osc(T, 1.7, 2.4, 0.3)) * a, dy: (osc(T, 0.51, 6, 0.2) + osc(T, 1.9, 2, 0.7)) * a });
type P = Omit<PropsPers, 'd' | 't'> & { T: number };
/** Elenco já vestido e com a boca ligada à própria voz. */
export const Nando: React.FC<P & { medalha?: number; bal?: number; conta?: boolean }> = ({ T, medalha, bal = 0, conta, ...q }) => <Personagem d={NANDO} t={T} fala={fala(T, 'd') * 1.15 + (conta ? fala(T, 'n') : 0)} peito={medalha ? <MedalhaOuro y={-10} s={0.95 * medalha} bal={bal} /> : undefined} {...q} />;
export const Marina: React.FC<P & { cracha?: number }> = ({ T, cracha = 0, ...q }) => <Personagem d={MARINA} t={T} fala={fala(T, 'p') * 1.1} peito={<CrachaMarina s={0.66} y={20} vira={cracha} />} {...q} />;
export const Mae: React.FC<P> = ({ T, ...q }) => <Personagem d={MAMAE} t={T} fala={fala(T, 'q') * 1.25} chapeu={<Bobes />} {...q} />;
export const Padeiro: React.FC<P> = ({ T, ...q }) => <Personagem d={PADEIRO} t={T} chapeu={<ChapeuPadeiro />} {...q} />;
export const Prefeito: React.FC<P> = ({ T, ...q }) => <Personagem d={PREFEITO} t={T} fala={fala(T, 'a') * 1.15} faixa="PREFEITO" {...q} />;
/** Balanço de quem sente a música: agacha na batida. */
export const danca = (T: number, k = 0, amp = 1) => ({ sq: 1 - pulso(T) * 0.035 * amp, quadril: pulso(T) * 12 * amp, cabRot: osc(T, 0.979, 3.2 * amp, k) });
export const Riscos: React.FC<{ T: number; t0: number; x: number; y: number; r?: number; cor?: string; n?: number }> = ({ T, t0, x, y, r = 340, cor = '#fff', n = 16 }) => { const p = ramp(T, t0, t0 + 0.42, 'out'); if (T < t0 || p >= 1) return null; return <g transform={`translate(${x} ${y})`} opacity={1 - p * p}>{Array.from({ length: n }, (_, i) => <path key={i} d={`M${r + p * 90 + rand(i) * 40} 0 h${(90 + rand(i + 3) * 120) * (1 - p * 0.5)}`} transform={`rotate(${(i * 360) / n + rand(i + 7) * 10})`} stroke={cor} strokeWidth={15} strokeLinecap="round" />)}</g>; };
/** Confete que pode congelar no ar (`para`) e depois despencar (`solta`). */
export const ConfeteFesta: React.FC<{ T: number; t0: number; para?: number; solta?: number; n?: number }> = ({ T, t0, para, solta, n = 60 }) => { if (T < t0) return null; const cs = ['#FFC933', '#F0483E', '#7A3FF2', '#3FC1C9', '#4FBF67', '#FF5FA2']; const u = (para && T > para ? para : T) - t0, q = solta && T > solta ? T - solta : 0; return <g>{Array.from({ length: n }, (_, i) => { const v = 420 + rand(i + 1) * 380, y = ((-160 - rand(i + 3) * 900 + u * v) % 2300) + q * q * 1900; return <rect key={i} x={-12} y={-19} width={24} height={38} rx={5} fill={cs[i % 6]} transform={`translate(${rand(i) * 1240 - 80 + ruido(u, i) * 50} ${y}) rotate(${u * 220 * (rand(i + 2) - 0.4) + i * 40}) scale(1 ${mix(0.3, 1, Math.abs(osc(u, 1.3, 1, rand(i))))})`} />; })}</g>; };
