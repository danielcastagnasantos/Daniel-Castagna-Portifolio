import React from 'react';
import { clamp, E, mix, osc } from '../../../animations/anim';
import { P } from '../../../characters/ElencoFidelia';
import { Personagem } from '../../../characters/Personagem';
import { Def, GIL, GIL_AMANHA, GIL_NOIVO, GIL_PAI, GIL_VELHO, NINA14, NINA_VELHA } from '../../../config/personagens';
import { COR } from '../../../config/tema';
import { Cadeirinha } from '../../../environments/Portas';
import { BolsosNoivo, Canguru, Curativo, Gesso, OlheiraG, Tipoia } from '../../../props/MicroOndas';
import { fala, pulso } from '../voz';
export type C = React.FC<{ T: number }>;
export const S = { stroke: COR.linha, strokeWidth: 7, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const };
/** Braço engessado: a mão pousa na barriga e o gesso vai até o cotovelo. */
const BRACO = { maoD: [2, 118] as [number, number], cotD: 0.62, formaD: 'segura' as const };
export const Gil: React.FC<P & { gesso?: number; nome?: number; mudo?: boolean }> = ({ T, gesso = 0, nome = 0, mudo, p, itemD, peito, ...q }) => <Personagem d={GIL} t={T} fala={mudo ? 0 : fala(T, 'd') * 1.15} p={gesso ? { ...p, ...BRACO } : p} itemD={gesso ? <Gesso nome={nome} lado={q.flip ? -1 : 1} /> : itemD} peito={<>{gesso > 0 && <Tipoia />}{peito}</>} {...q} />;
/** Gil de amanhã. `gesso` 0 = braço livre; `racha` 0..1; `nome` apaga a assinatura. */
export const Amanha: React.FC<P & { gesso?: number; racha?: number; nome?: number; nada?: boolean; cura?: boolean }> = ({ T, cura, gesso = 1, racha = 0, nome = 1, nada, p, chapeu, peito, itemD, ...q }) => <Personagem d={GIL_AMANHA} t={T} fala={nada ? 0 : fala(T, 'x') * 1.2} p={gesso ? { ...p, ...BRACO } : p} itemD={gesso ? <Gesso nome={nome} racha={racha} lado={q.flip ? -1 : 1} /> : itemD} peito={<>{gesso > 0 && <Tipoia />}{peito}</>} chapeu={<>{(gesso > 0 || cura) && q.vista !== 'costas' && <Curativo x={62} y={-62} s={0.9} rot={-24} />}{chapeu}</>} {...q} />;
export const Noivo: React.FC<P & { conv?: number; fora?: number }> = ({ T, conv = 1, fora = 1, peito, ...q }) => <Personagem d={GIL_NOIVO} t={T} fala={fala(T, 'y') * 1.2} peito={<><BolsosNoivo conv={conv} fora={fora} />{peito}</>} {...q} />;
export const Pai: React.FC<P & { cheio?: number; canguru?: boolean }> = ({ T, cheio = 1, canguru = true, chapeu, peito, ...q }) => <Personagem d={GIL_PAI} t={T} fala={fala(T, 'z') * 1.2} peito={<>{canguru && <Canguru cheio={cheio} t={T} bal={osc(T, 0.5, 3)} />}{peito}</>} chapeu={<><OlheiraG />{chapeu}</>} {...q} />;
export const Velho: React.FC<P> = ({ T, ...q }) => <Personagem d={GIL_VELHO} t={T} fala={fala(T, 'v') * 1.1} {...q} />;
export const Nina: React.FC<P> = ({ T, ...q }) => <Personagem d={NINA14} t={T} fala={fala(T, 'c') * 1.15} {...q} />;
export const NinaVelha: React.FC<P> = ({ T, ...q }) => <Personagem d={NINA_VELHA} t={T} fala={fala(T, 'w') * 1.15} {...q} />;
/** Colo, canelas e pés de quem está sentado de frente. (0,0) = chão; assento a 190. Desenhe depois do corpo. */
const Colo: React.FC<{ d: Def; bal?: number }> = ({ d, bal = 0 }) => <g><rect x={-60} y={-232} width={120} height={82} fill={d.calca} />{[-1, 1].map((l) => <g key={l}><path d={`M${l * 62} -150 L${l * (68 + bal * l * 0.2)} -36`} stroke={COR.linha} strokeWidth={76} strokeLinecap="round" /><path d={`M${l * 62} -150 L${l * (68 + bal * l * 0.2)} -36`} stroke={d.calca} strokeWidth={62} strokeLinecap="round" /><path d="M-52 0 C-58 -34 -30 -54 0 -54 C30 -54 58 -34 52 0 Z" transform={`translate(${l * 70} 0)`} fill={d.sapato} {...S} /></g>)}{[-1, 1].map((l) => <ellipse key={l} cx={l * 64} cy={-178} rx={66} ry={56} fill={d.calca} {...S} />)}</g>;
const senta = (d: Def): Def => ({ ...d, pernas: 40, saia: false });
const VELHO_S = senta(GIL_VELHO), GIL_S = senta(GIL), VELHO_COSTAS = senta(GIL_VELHO);
/** `cad` desenha a cadeira dentro do mesmo grupo: assim, translúcido, nada aparece através dele. */
export const VelhoSentado: React.FC<P & { op?: number; cad?: number }> = ({ T, x = 0, y = 0, s = 1, op = 1, cad = 0, ...q }) => <g transform={`translate(${x} ${y}) scale(${s})`} opacity={op}>{cad > 0 && <Cadeirinha s={cad} />}<Personagem d={VELHO_S} t={T} y={-190} sombra={false} fala={fala(T, 'v') * 1.1} {...q} />{q.vista !== 'costas' && <Colo d={GIL_VELHO} bal={osc(T, 0.4, 5)} />}</g>;
export const VelhoCostas: React.FC<P> = ({ T, x = 0, y = 0, s = 1, ...q }) => <g transform={`translate(${x} ${y}) scale(${s})`}><Personagem d={VELHO_COSTAS} t={T} y={-190} sombra={false} vista="costas" {...q} /></g>;
export const GilSentado: React.FC<P> = ({ T, x = 0, y = 0, s = 1, ...q }) => <g transform={`translate(${x} ${y}) scale(${s})`}><Personagem d={GIL_S} t={T} y={-190} sombra={false} fala={fala(T, 'd') * 1.15} {...q} /><Colo d={GIL} bal={osc(T, 0.5, 6, 0.3)} /></g>;
/** Sai da boca do micro-ondas `m` e cai em `c`, em `dur` s: espremido, em arco, e quica ao chegar. */
export const sai = (T: number, t0: number, m: [number, number], c: [number, number], s: number, dur = 0.5, gira = 360) => { const u = clamp((T - t0) / dur), e = E.out(u), k = T < t0 + dur ? 0 : Math.exp(-(T - t0 - dur) * 7) * Math.sin((T - t0 - dur) * 24); const sc = s * mix(0.14, 1, e), rot = u < 1 ? (1 - e) * -gira : 0, r = (rot * Math.PI) / 180, h = 400 * sc; return { x: mix(m[0], c[0], e) - Math.sin(r) * h, y: mix(m[1], c[1], u * u) - Math.sin(u * Math.PI) * 200 - h + Math.cos(r) * h, s: sc, rot, esp: 1 - k * 0.13, op: T < t0 ? 0 : 1 }; };
/** Some devagar, tremeluzindo: 1 inteiro, 0 sumiu. */
export const some = (T: number, a: number, z: number) => { const u = clamp((T - a) / (z - a)); return u <= 0 ? 1 : u >= 1 ? 0 : (1 - u) * (0.72 + 0.28 * Math.sin(T * 34)); };
export const danca = (T: number, k = 0, amp = 1) => ({ sq: 1 - pulso(T) * 0.035 * amp, quadril: pulso(T) * 12 * amp, cabRot: osc(T, 0.979, 3.2 * amp, k) });
