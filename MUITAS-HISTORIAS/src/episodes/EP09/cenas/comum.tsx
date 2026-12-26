import React from 'react';
import { osc } from '../../../animations/anim';
import { elenco } from '../../../characters/ElencoFidelia';
import { COR } from '../../../config/tema';
import { fala, pulso } from '../voz';
export type C = React.FC<{ T: number }>;
export const S = { stroke: COR.linha, strokeWidth: 7, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const };
export const { Nando, NandoP, Marina, Mae, Padeiro, Florista, Prefeito } = elenco(fala);
export const danca = (T: number, k = 0, amp = 1) => ({ sq: 1 - pulso(T) * 0.035 * amp, quadril: pulso(T) * 12 * amp, cabRot: osc(T, 0.979, 3.2 * amp, k) });
/** Balanço do sino depois da badalada em t0. */
export const badala = (T: number, t0: number) => (T < t0 ? 0 : Math.cos((T - t0) * 5.2) * 30 * Math.exp(-(T - t0) * 0.55));
export const SUJO = '#8A6748';
