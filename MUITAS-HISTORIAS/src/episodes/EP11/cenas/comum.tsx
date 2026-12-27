import React from 'react';
import { osc } from '../../../animations/anim';
import { Camada } from '../../../camera/Camera';
import { elenco, P } from '../../../characters/ElencoFidelia';
import { Personagem } from '../../../characters/Personagem';
import { MEDICO, NANDO, ZECA_BANHO } from '../../../config/personagens';
import { COR } from '../../../config/tema';
import { Bandeirinhas, Calcadao, Ceu, Morros, Predios } from '../../../environments/Cidade';
import { Torre } from '../../../environments/FideliaNoite';
import { Arvore, Poste } from '../../../props/Objetos';
import { BoloCara, BoloPeito } from '../../../props/Verdade';
import { fala, pulso, sino } from '../voz';
export type C = React.FC<{ T: number }>;
export const S = { stroke: COR.linha, strokeWidth: 7, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const };
const E = elenco((T, q) => fala(T, q) + fala(T, 't'));
export const { Nando, Mae, Padeiro, Florista, Prefeito } = E;
/** Marina sem os protetores de ouvido (só no EP09/EP10 ela vivia com eles). */
export const Marina: React.FC<P & { e?: number; d?: number; cracha?: number }> = (q) => <E.Marina e={0} d={0} {...q} />;
export const Medico: React.FC<P> = ({ T, ...q }) => <Personagem d={MEDICO} t={T} fala={(fala(T, 'e') + fala(T, 't')) * 1.2} {...q} />;
/** Nando coberto de bolo. */
export const NandoBolo: React.FC<P & { esc?: number }> = ({ T, esc = 1, ...q }) => <Personagem d={NANDO} t={T} fala={fala(T, 'd') * 1.15} chapeu={<BoloCara esc={esc} />} peito={<BoloPeito />} {...q} />;
export const NANDO_BANHO = { ...ZECA_BANHO, id: 'nandobanho', seed: 71, estilo: NANDO.estilo, pele: NANDO.pele, cabelo: NANDO.cabelo, iris: NANDO.iris, cor: NANDO.pele, cor2: NANDO.pele, oculos: undefined, barba: undefined, bigode: undefined, pernas: 200, tronco: 250, larg: 230 };
export const danca = (T: number, k = 0, amp = 1) => ({ sq: 1 - pulso(T) * 0.035 * amp, quadril: pulso(T) * 12 * amp, cabRot: osc(T, 0.979, 3.2 * amp, k) });
/** Praça de Santa Fidélia de dia, com a torre do sino. Chão a partir de y=1130. */
export const PracaDia: React.FC<{ T: number; torre?: number; ts?: number; ty?: number; ang?: number; hora?: string; bandeiras?: boolean; arvores?: boolean; postes?: boolean; seed?: number; desf?: number; semSino?: boolean }> = ({ T, torre = 540, ts = 0.86, ty = 1150, ang, hora = '09:00', bandeiras = true, arvores = true, postes = true, seed = 5, desf = 0, semSino }) => <>
  <Camada prof={0.12} desf={desf}><Ceu t={T} /></Camada>
  <Camada prof={0.3} desf={desf}><Morros y={1010} c1="#A6DCC8" c2="#86CBAE" /></Camada>
  <Camada prof={0.5} desf={desf}><Predios seed={seed + 8} y={1060} n={11} w={190} hMin={300} hMax={520} x0={-460} /><rect x={-900} y={300} width={2900} height={900} fill="#CDEBFA" opacity={0.45} /></Camada>
  <Camada prof={0.66} desf={desf}><Torre x={torre} y={ty} s={ts} txt={hora} sino={ang ?? sino(T)} T={T} />{semSino && <g transform={`translate(${torre} ${ty}) scale(${ts})`}><path d="M-88 -694 V-800 Q-88 -872 0 -872 Q88 -872 88 -800 V-694 Z" fill="#2B1F4A" /><path d="M0 -872 V-820 l14 16 l-10 22" fill="none" stroke="#B9A07A" strokeWidth={11} strokeLinecap="round" /></g>}</Camada>
  <Camada prof={0.76} desf={desf * 0.8}><rect x={-900} y={1110} width={2900} height={900} fill="#B9A79C" /><Predios seed={seed} y={1140} n={9} w={250} hMin={250} hMax={390} lojas x0={-560} /></Camada>
  <Camada prof={0.9} desf={desf * 0.7}><Calcadao y={1140} />{bandeiras && <Bandeirinhas y={600} t={T} />}{postes && <><Poste x={110} y={1190} s={0.8} /><Poste x={970} y={1190} s={0.8} /></>}{arvores && <><Arvore x={-60} y={1220} s={1.05} t={T} cor="#F7C531" /><Arvore x={1130} y={1225} s={1.1} t={T} cor="#E77BC0" seed={3} /></>}</Camada>
</>;
