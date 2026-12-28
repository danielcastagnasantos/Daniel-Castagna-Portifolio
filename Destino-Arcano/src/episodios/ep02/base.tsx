// O que os planos do EP02 dividem: marcas da fala, relógio, poses recorrentes e pequenos efeitos de comédia.
import React from 'react';
import T from './tempos.json';
import {AtorP, ancora} from '../../mundo';
import {fazEnv} from '../../plano';
import {Pose, TINTA, V, add, clamp, lerp, n2, passo, semente} from '../../rig/base';
import {dir} from '../../rig/Boneco';
import type {Luz} from '../../rig/Boneco';
import {Relogio} from '../../ui/Ui';
import {COND} from '../../ui/fontes';
/** marcas da fala, em segundos do vídeo */
export const E = T.ev;
export const env = fazEnv(T.env);
/** segundos que faltam para a execução: 60 no primeiro quadro, 0 quando o rei fala "acende" */
export const resta = (t: number) => 60 * (1 - clamp((t - .1) / (E.acende - .1)));
export const Rel: React.FC<{t: number; u?: number; k?: number; y?: number}> = ({t, u = 1, k = .84, y = 250}) => <Relogio s={resta(t)} t={t} u={u} k={k} y={y} />;
/** luz quente que vem da porta aberta do salão */
export const CONTRALUZ: Luz = {amb: [.92, .74, .66], rim: '#ffb650', lado: 1, sombra: .55, forca: 1};
/** câmera baixa para planos de corpo inteiro fora de um cenário medido */
export const BAIXA = {cam: [0, .62, 0], alvo: [0, 1.0, 5], fov: 46};
export const palma = (a: AtorP, d = 24): V => { const q = ancora(a); return q.px(add(q.e.mN, dir(q.e.aN, d))); };
export const palmaL = (a: AtorP, d = 24): V => { const q = ancora(a); return q.px(add(q.e.mL, dir(q.e.aL, d))); };
export const JOELHO: Partial<Pose> = {hx: -46, hy: 136, lean: 13, pN: [-150, 0, 32], pL: [40, 0, 0]};
/** caído no chão com a túnica recolhida (usar com extra.saia ~ .56) */
export const NOCHAO: Partial<Pose> = {hy: 282, lean: 8, pN: [-150, 0, 0], pL: [172, 0, 0]};
export const DEJOELHOS: Partial<Pose> = {hx: -6, hy: 212, pN: [-150, 0, 74], pL: [-112, 0, 74]};
export const AMARRADA: Partial<Pose> = {trasN: true, bN: [-9, -26], bL: [-12, -64], mN: 'nada', mL: 'nada', pN: [-34, 0, 0], pL: [28, -2, 0]};
/** raios de luz girando atrás de um objeto sagrado (ou de uma pedrinha) */
export const Raios: React.FC<{x: number; y: number; R: number; t: number; op: number; cor?: string; n?: number}> = ({x, y, R, t, op, cor = '#ffd76a', n = 14}) => op <= 0 ? null : <g transform={`translate(${n2(x)} ${n2(y)})`} opacity={op} style={{mixBlendMode: 'screen'}}><circle r={R * .9} fill="url(#brilhoOuro)" />{Array.from({length: n}, (_, i) => { const w = 5 + 4 * semente(i + 3), l = R * (.75 + .4 * semente(i + 8)); return <path key={i} transform={`rotate(${n2(i / n * 360 + t * 16)})`} d={`M0 0L${n2(-l * Math.sin(w * Math.PI / 180))} ${n2(-l)}L${n2(l * Math.sin(w * Math.PI / 180))} ${n2(-l)}Z`} fill={cor} opacity={.34} />; })}</g>;
/** estrelas de quem levou pancada na cabeça */
export const Tonto: React.FC<{x: number; y: number; k: number; t: number; op?: number}> = ({x, y, k, t, op = 1}) => op <= 0 ? null : <g opacity={op}>{[0, 1, 2, 3, 4].map(i => { const a = t * 5 + i * Math.PI * 2 / 5; const z = Math.sin(a); return <path key={i} transform={`translate(${n2(x + Math.cos(a) * 150 * k)} ${n2(y + z * 38 * k)}) scale(${n2(k * (.8 + .3 * z))}) rotate(${n2(t * 200 + i * 40)})`} d="M0 -26L7 -8L26 -7L11 5L17 24L0 13L-17 24L-11 5L-26 -7L-7 -8Z" fill="#ffd84a" stroke={TINTA} strokeWidth={5} strokeLinejoin="round" />; })}</g>;
/** linhas de velocidade: ang = direção do movimento em graus (0 = para a direita) */
export const Vento: React.FC<{t: number; op?: number; ang?: number; cor?: string; n?: number; vel?: number}> = ({t, op = 1, ang = 0, cor = '#cfe4ff', n = 26, vel = 2.6}) => op <= 0 ? null : <g transform={`rotate(${ang} 540 960)`} opacity={op} style={{mixBlendMode: 'screen'}}>{Array.from({length: n}, (_, i) => { const u = (semente(i + 2) + t * vel * (.7 + .6 * semente(i + 31))) % 1; const x = lerp(1900, -1100, u), y = semente(i + 60) * 2100 - 90, l = 240 + 420 * semente(i + 17); return <path key={i} d={`M${n2(x)} ${n2(y)}H${n2(x + l)}`} stroke={cor} strokeWidth={2 + 7 * semente(i + 44)} strokeLinecap="round" opacity={.25 + .5 * semente(i + 51)} />; })}</g>;
/** palavra de impacto desenhada na cena */
export const Impacto: React.FC<{x: number; y: number; t: number; t0: number; texto: string; f?: number; cor?: string; giro?: number; dura?: number}> = ({x, y, t, t0, texto, f = 170, cor = '#ffd23c', giro = -7, dura = .8}) => { const d = t - t0; if (d < 0 || d > dura) return null; const s = d < .08 ? lerp(.4, 1.25, d / .08) : lerp(1.25, 1, passo(d, .08, .2)); return <text transform={`translate(${n2(x)} ${n2(y)}) rotate(${giro}) scale(${n2(s)})`} textAnchor="middle" fontFamily={COND} fontWeight={800} fontSize={f} fill={cor} stroke="#1b0a10" strokeWidth={f * .14} strokeLinejoin="round" opacity={1 - passo(d, dura - .18, dura)} style={{paintOrder: 'stroke', filter: 'drop-shadow(0 8px 0 rgba(20,4,8,.8))'}}>{texto}</text>; };
/** pedaços de pedra que caem do teto depois de uma pancada em t0 */
export const Cascalho: React.FC<{x: number; y: number; t: number; t0: number; n?: number; larg?: number}> = ({x, y, t, t0, n = 12, larg = 420}) => { const d = t - t0; if (d < 0 || d > 1.2) return null; return <g>{Array.from({length: n}, (_, i) => { const a = semente(i + 3) * .25, q = d - a; if (q < 0) return null; return <path key={i} transform={`translate(${n2(x + (semente(i) - .5) * larg)} ${n2(y + 1500 * q * q)}) rotate(${n2(q * 420 * (semente(i + 9) - .5))})`} d="M-9 -6L5 -9L11 4L-4 9Z" fill="#6b7592" stroke={TINTA} strokeWidth={3.5} opacity={1 - passo(d, .9, 1.2)} />; })}</g>; };
/** treme que morre: amplitude em px logo depois de t0 */
export const abala = (t: number, t0: number, amp: number, dura = .35) => t < t0 || t > t0 + dura ? 0 : amp * (1 - (t - t0) / dura);
