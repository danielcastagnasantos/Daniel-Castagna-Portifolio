import React from 'react';
import { clamp, osc } from '../../../animations/anim';
import { P } from '../../../characters/ElencoFidelia';
import { Coxinha, Doutora, Nilson, Peixe, PerucaJuiz } from '../../../characters/ElencoFiado';
import { Personagem } from '../../../characters/Personagem';
import { GUARDA15, LELECO, LELECO_JUIZ } from '../../../config/personagens';
import { COR } from '../../../config/tema';
import { Bloquinho, Distintivo, EstampaPeixe, Gorro, Jabo, Quepe } from '../../../props/Fiado';
import { fala, pulso } from '../voz';
export type C = React.FC<{ T: number }>;
export const S = { stroke: COR.linha, strokeWidth: 7, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const };
/** Leleco. `mudo` fecha a boca durante a própria fala; `conta` mexe a boca também na narração. */
export const Leleco: React.FC<P & { mudo?: boolean; conta?: boolean; peruca?: boolean }> = ({ T, mudo, conta, peruca, chapeu, peito, ...q }) => <Personagem d={LELECO} t={T} fala={mudo ? 0 : fala(T, 'd') * 1.2 + (conta ? fala(T, 'n') * 1.05 : 0)} chapeu={<>{q.vista !== 'costas' && (peruca ? <PerucaJuiz y={-4} s={1.02} /> : <Gorro />)}{chapeu}</>} peito={<>{q.vista !== 'costas' && <EstampaPeixe />}{peito}</>} {...q} />;
export const LelecoJuiz: React.FC<P & { mudo?: boolean }> = ({ T, mudo, chapeu, peito, ...q }) => <Personagem d={LELECO_JUIZ} t={T} fala={mudo ? 0 : fala(T, 'd') * 1.25} chapeu={<><PerucaJuiz y={-4} s={1.02} />{chapeu}</>} peito={<><Jabo />{peito}</>} {...q} />;
export const Nil: React.FC<Omit<React.ComponentProps<typeof Nilson>, 't'> & { T: number; mudo?: boolean }> = ({ T, mudo, ...q }) => <Nilson t={T} fala={mudo ? 0 : fala(T, 'p') * 1.25} {...q} />;
export const Dra: React.FC<Omit<React.ComponentProps<typeof Doutora>, 't'> & { T: number }> = ({ T, ...q }) => <Doutora t={T} fala={fala(T, 'g') * 1.3} {...q} />;
export const Juiza: React.FC<Omit<React.ComponentProps<typeof Coxinha>, 't'> & { T: number }> = ({ T, ...q }) => <Coxinha t={T} fala={fala(T, 'j') * 1.2} {...q} />;
export const Px: React.FC<Omit<React.ComponentProps<typeof Peixe>, 't'> & { T: number }> = ({ T, ...q }) => <Peixe t={T} fala={fala(T, 'x') * 1.3} {...q} />;
/** O guarda com o bloquinho. `anota` faz a caneta andar. */
export const Guarda: React.FC<P & { anota?: boolean; bloco?: string; frente?: boolean }> = ({ T, anota = true, bloco, frente, chapeu, p, ...q }) => <Personagem d={GUARDA15} t={T} fala={fala(T, 'h') * 1.2} chapeu={<>{q.vista !== 'costas' && <Quepe />}{chapeu}</>} peito={q.vista !== 'costas' ? <Distintivo /> : undefined} p={{ maoE: [-46, 128], cotE: 0.7, formaE: 'segura', maoD: [46 + (anota ? osc(T, 3.4, 9) : 0), 104 + (anota ? osc(T, 1.7, 5) : 0)], cotD: 0.7, formaD: 'segura', ...p }} itemE={<Bloquinho y={10} costas={!frente} txt={bloco} />} itemD={<path d="M0 0 L-30 40" stroke="#F0483E" strokeWidth={13} strokeLinecap="round" />} {...q} />;
/** Risinho de quem respira na batida. */
export const danca = (T: number, k = 0, amp = 1) => ({ sq: 1 - pulso(T) * 0.035 * amp, quadril: pulso(T) * 12 * amp, cabRot: osc(T, 0.979, 3.2 * amp, k) });
/** 1 → 0 entre a e z, para apagar som, luz ou movimento. */
export const some = (T: number, a: number, z: number) => 1 - clamp((T - a) / (z - a));
