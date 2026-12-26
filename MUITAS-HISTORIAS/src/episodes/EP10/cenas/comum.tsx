import React from 'react';
import { osc } from '../../../animations/anim';
import { elenco, P } from '../../../characters/ElencoFidelia';
import { Personagem } from '../../../characters/Personagem';
import { Camada } from '../../../camera/Camera';
import { COR } from '../../../config/tema';
import { MARINA_NOITE } from '../../../config/personagens';
import { PalcoPraca, PracaNoite } from '../../../environments/FideliaNoite';
import { Plugs, Veu } from '../../../props/Sono';
import { fala, pulso } from '../voz';
export type C = React.FC<{ T: number }>;
export const S = { stroke: COR.linha, strokeWidth: 7, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const };
export const { Nando, NandoP, Marina, Mae, Padeiro, Florista, Prefeito } = elenco(fala);
/** Marina de vestido e véu. */
export const Noiva: React.FC<P & { frente?: number; plugs?: boolean }> = ({ T, frente = 0, plugs = true, chapeu, ...q }) => <Personagem d={MARINA_NOITE} t={T} fala={fala(T, 'm') * 1.1} chapeu={<><Veu T={T} frente={frente} />{chapeu}{plugs && <Plugs />}</>} {...q} />;
export const danca = (T: number, k = 0, amp = 1) => ({ sq: 1 - pulso(T) * 0.035 * amp, quadril: pulso(T) * 12 * amp, cabRot: osc(T, 0.979, 3.2 * amp, k) });
export const badala = (T: number, t0: number) => (T < t0 ? 0 : Math.cos((T - t0) * 5.2) * 30 * Math.exp(-(T - t0) * 0.55));
export const fundoPalco = (T: number, desf = 0, arco = 0) => <><PracaNoite T={T} torre={-200} seed={5} desf={6} bandeiras={false} postes={false} /><Camada desf={desf}><PalcoPraca T={T} txt="" arco={arco} /></Camada></>;
