// O que os planos do EP03 dividem: marcas da fala, plaquinha de quem é quem e luzes da noite no pátio.
import React from 'react';
import T from './tempos.json';
import {AtorP, ancora} from '../../mundo';
import {PERTO, ator, fazEnv} from '../../plano';
import {Pose, V, clamp, ease, lerp, n2, respira} from '../../rig/base';
import type {Luz} from '../../rig/Boneco';
import {COND} from '../../ui/fontes';
export {Algema, Corrente, NaCabeca, Portao} from '../ep02/PlanosDado';
export {Cascalho, Impacto, NOCHAO, Raios, Tonto, Vento, abala, palma, palmaL} from '../ep02/base';
/** marcas da fala, em segundos do vídeo */
export const E = T.ev;
export const env = fazEnv(T.env);
export const NOITE: Luz = {amb: [1.0, .86, .80], rim: '#ffb43a', sombra: .46, forca: 1.05};
/** luz de quem está com a alma do rei: violeta por trás */
export const ROXA: Luz = {amb: [.94, .82, 1.0], rim: '#c79bff', sombra: .48, forca: 1.25};
export const BRASA: Luz = {amb: [1.10, .86, .68], rim: '#ffb43a', sombra: .42, forca: 1.2};
export const SUJO = {fuligem: 1, torta: 14};
/** o rei no corpo do Nilo, de perto */
export const vilao = (t: number, p: Pose, x = 0, z = 1.8, y = -.08, o: Partial<AtorP> = {}): AtorP => ator('niloRei', t, respira(p, t, 1), [x, y, z], '', {cam: PERTO, luz: ROXA, ...o});
/** o Nilo no corpo do rei, de perto */
export const eu = (t: number, p: Pose, x = 0, z = 1.9, y = -.24, o: Partial<AtorP> = {}): AtorP => ator('reiNilo', t, respira(p, t, 1.2), [x, y, z], '', {cam: PERTO, luz: NOITE, extra: SUJO, espelha: true, ...o});
/** plaquinha com seta: diz quem está dentro de cada corpo */
export const Quem: React.FC<{em: V; quem: 'eu' | 'rei'; t: number; u?: number; k?: number}> = ({em, quem, t, u = 1, k = 1}) => { if (u <= 0) return null; const e = ease.back(clamp(u)), s = quem === 'eu', w = s ? 150 : 206; return <g transform={`translate(${n2(em[0])} ${n2(em[1] + 6 * Math.sin(t * 5))}) scale(${n2(k * lerp(.4, 1, e))})`} opacity={clamp(u * 2.4)}><path d={`M${-w / 2 + 20} -112H${w / 2 - 20}Q${w / 2} -112 ${w / 2} -92V-44Q${w / 2} -24 ${w / 2 - 20} -24H26L0 6L-26 -24H${-w / 2 + 20}Q${-w / 2} -24 ${-w / 2} -44V-92Q${-w / 2} -112 ${-w / 2 + 20} -112Z`} fill={s ? '#ffc93c' : '#7b2bd8'} stroke="#0f0a14" strokeWidth={9} strokeLinejoin="round" style={{paintOrder: 'stroke'}} /><text y={-42} textAnchor="middle" fontFamily={COND} fontWeight={800} fontSize={78} fill={s ? '#1b1012' : '#fff'} letterSpacing={2}>{s ? 'EU' : 'O REI'}</text></g>; };
/** ponto logo acima da cabeça, contando a coroa */
export const acima = (a: AtorP, folga = 0): V => { const q = ancora(a); return [q.topo[0], q.topo[1] - (a.id === 'reiNilo' ? 62 * q.k : 0) - folga]; };
/** balão de fala; a ponta sai na direção de `boca` */
export const Balao: React.FC<{x: number; y: number; linhas: string[]; u: number; boca: V; f?: number; cor?: string; grito?: boolean; t: number}> = ({x, y, linhas, u, boca, f = 74, cor = '#fff', grito, t}) => { if (u <= 0) return null; const e = ease.back(clamp(u)), w = Math.max(...linhas.map(l => l.length)) * f * .47 + 90, h = linhas.length * f * 1.04 + 56; const g = Math.atan2(boca[1] - y, boca[0] - x), px = Math.cos(g), py = Math.sin(g); const treme = grito ? Math.sin(t * 60) * 3 : 0;
  return <g transform={`translate(${n2(x + treme)} ${n2(y)}) scale(${n2(e)})`} opacity={clamp(u * 3)}><path d={`M${n2(-py * 34)} ${n2(px * 34)}L${n2(boca[0] - x)} ${n2(boca[1] - y)}L${n2(py * 34)} ${n2(-px * 34)}Z`} fill={cor} stroke="#120a10" strokeWidth={14} strokeLinejoin="round" /><rect x={-w / 2} y={-h / 2} width={w} height={h} rx={grito ? 16 : 44} fill={cor} stroke="#120a10" strokeWidth={7} /><path d={`M${n2(-py * 30)} ${n2(px * 30)}L${n2((boca[0] - x) * .92)} ${n2((boca[1] - y) * .92)}L${n2(py * 30)} ${n2(-px * 30)}Z`} fill={cor} />{linhas.map((l, i) => <text key={i} y={n2(-h / 2 + 28 + f * (.82 + i * 1.04))} textAnchor="middle" fontFamily={COND} fontWeight={800} fontSize={f} fill="#1b1012">{l}</text>)}</g>; };
