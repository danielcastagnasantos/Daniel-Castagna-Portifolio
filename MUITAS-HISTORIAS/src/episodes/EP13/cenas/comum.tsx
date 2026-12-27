import React from 'react';
import { eco, osc } from '../../../animations/anim';
import { P } from '../../../characters/ElencoFidelia';
import { Personagem } from '../../../characters/Personagem';
import { ATENDENTE, Def, ENFERMEIRA, IVO, IVO_CASACO, MAE_IVO } from '../../../config/personagens';
import { COR } from '../../../config/tema';
import { Antena, CrachaAjuda, Headset, Lenco, ManchaOleo, TagGola } from '../../../props/Garantia';
import { b, fala, pulso } from '../voz';
export type C = React.FC<{ T: number }>;
export const S = { stroke: COR.linha, strokeWidth: 7, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const };
/** Instante em que a mecha vira antena ("ROBÔ?!"). Daí em diante ela não volta mais. */
export const VIROU = b(25.45);
type ExtraIvo = { voz?: 'd' | 'g' | 'dg' | 'nada'; casaco?: boolean; mancha?: number; antena?: number; luz?: number; corLuz?: string; semAntena?: boolean; ang?: number };
/** O Ivo. A boca segue a voz dele ou a da fábrica; a antena balança com atraso. */
export const Ivo: React.FC<P & ExtraIvo> = ({ T, voz = 'd', casaco, mancha = 0, antena, luz, corLuz, semAntena, ang = 0, chapeu, vista, ...q }) => { const metal = antena ?? (T >= VIROU ? 1 : 0), pisca = luz ?? ((T * 1.6) % 1 < 0.5 ? 1 : 0.1), f = voz === 'nada' ? 0 : (voz.includes('d') ? fala(T, 'd') : 0) + (voz.includes('g') ? fala(T, 'g') : 0); return <Personagem d={casaco ? IVO_CASACO : IVO} t={T} fala={f * 1.15} vista={vista} chapeu={<>{!semAntena && <Antena metal={metal} luz={pisca} corLuz={corLuz} ang={ang + osc(T, 1.3, 4) + eco(T, VIROU, 5, 3) * 24} />}{mancha > 0 && vista !== 'costas' && <ManchaOleo k={mancha} t={T} />}{chapeu}</>} {...q} />; };
export const Mae: React.FC<P & { lenco?: number; ponta?: boolean }> = ({ T, lenco = 0, ponta = true, peito, vista, ...q }) => <Personagem d={MAE_IVO} t={T} fala={fala(T, 'm') * 1.2} vista={vista} peito={<>{peito}{lenco < 1 && vista !== 'costas' && <Lenco solta={lenco} bal={osc(T, 0.6, 3)} ponta={ponta} />}</>} {...q} />;
export const Atendente: React.FC<P & { cracha?: [string, string]; canta?: number }> = ({ T, cracha, canta = 0, chapeu, peito, vista, ...q }) => <Personagem d={ATENDENTE} t={T} vista={vista} fala={Math.max(fala(T, 'a') * 1.15, canta)} chapeu={vista === 'costas' ? <>{chapeu}</> : <><Headset luz={(T * 1.4) % 1 < 0.6 ? 1 : 0} />{chapeu}</>} peito={vista === 'costas' ? undefined : <><TagGola /><CrachaAjuda x={-52} y={10} s={0.84} l={cracha} />{peito}</>} {...q} />;
export const Enfermeira: React.FC<P> = ({ T, ...q }) => <Personagem d={ENFERMEIRA} t={T} {...q} />;
/** Colo, canelas e pés de quem está sentado de frente. (0,0) = chão; assento a 190. Desenhe depois do corpo. */
const Colo: React.FC<{ d: Def; bal?: number }> = ({ d, bal = 0 }) => <g>{[-1, 1].map((l) => <g key={l}><path d={`M${l * 62} -150 L${l * (68 + bal * l * 0.2)} -36`} stroke={COR.linha} strokeWidth={d.saia ? 58 : 76} strokeLinecap="round" /><path d={`M${l * 62} -150 L${l * (68 + bal * l * 0.2)} -36`} stroke={d.saia ? d.pele : d.calca} strokeWidth={d.saia ? 44 : 62} strokeLinecap="round" /><path d="M-52 0 C-58 -34 -30 -54 0 -54 C30 -54 58 -34 52 0 Z" transform={`translate(${l * 70} 0)`} fill={d.sapato} {...S} /></g>)}{d.saia ? <path d={`M${-d.larg * 0.5} -250 H${d.larg * 0.5} Q${d.larg * 0.62} -170 ${d.larg * 0.52} -128 Q0 -96 ${-d.larg * 0.52} -128 Q${-d.larg * 0.62} -170 ${-d.larg * 0.5} -250 Z`} fill={d.calca} {...S} /> : [-1, 1].map((l) => <ellipse key={l} cx={l * 64} cy={-178} rx={66} ry={56} fill={d.calca} {...S} />)}</g>;
const senta = (d: Def): Def => ({ ...d, pernas: 40, saia: false });
const MAE_S = senta(MAE_IVO), IVO_S = senta(IVO), IVOC_S = senta(IVO_CASACO);
/** Mãe sentada. (x,y) = chão. O corpo do rig fica com pernas curtas, escondidas pelo colo. */
export const MaeSentada: React.FC<P & { lenco?: number; ponta?: boolean }> = ({ T, x = 0, y = 0, s = 1, lenco = 0, ponta = true, peito, ...q }) => <g transform={`translate(${x} ${y}) scale(${s})`}><Personagem d={MAE_S} t={T} y={-190} sombra={false} fala={fala(T, 'm') * 1.2} peito={<>{peito}{lenco < 1 && <Lenco solta={lenco} bal={osc(T, 0.6, 3)} ponta={ponta} />}</>} {...q} /><Colo d={MAE_IVO} bal={osc(T, 0.5, 6)} /></g>;
export const IvoSentado: React.FC<P & ExtraIvo> = ({ T, x = 0, y = 0, s = 1, casaco, luz, corLuz, chapeu, ...q }) => <g transform={`translate(${x} ${y}) scale(${s})`}><Personagem d={casaco ? IVOC_S : IVO_S} t={T} y={-190} sombra={false} fala={fala(T, 'd') * 1.15} chapeu={<><Antena metal={1} luz={luz ?? ((T * 1.6) % 1 < 0.5 ? 1 : 0.1)} corLuz={corLuz} ang={osc(T, 1.1, 4)} />{chapeu}</>} {...q} /><Colo d={IVO} bal={osc(T, 0.5, 6, 0.3)} /></g>;
export const danca = (T: number, k = 0, amp = 1) => ({ sq: 1 - pulso(T) * 0.035 * amp, quadril: pulso(T) * 12 * amp, cabRot: osc(T, 0.979, 3.2 * amp, k) });
