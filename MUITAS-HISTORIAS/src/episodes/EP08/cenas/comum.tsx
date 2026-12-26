import React from 'react';
import { osc } from '../../../animations/anim';
import { Camada } from '../../../camera/Camera';
import { Personagem, PropsPers } from '../../../characters/Personagem';
import { Def, JUCA, MORTE, VITO, VITO_CUECA, VOCIDA } from '../../../config/personagens';
import { COR } from '../../../config/tema';
import { Comodo } from '../../../environments/Vizinhanca';
import { BoiaPato, Colchao, Digital, Fita, Panela, Plastico, SambaCancao } from '../../../props/Data';
import { Capuz, CrachaMorte } from '../../../props/Zeca';
import { fala, pulso } from '../voz';
export type C = React.FC<{ T: number }>;
export const S = { stroke: COR.linha, strokeWidth: 7, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const };
export type P = Omit<PropsPers, 'd' | 't'> & { T: number; d?: Def };
export const Vito: React.FC<P> = ({ T, ...q }) => <Personagem d={VITO} t={T} fala={fala(T, 'c') * 1.2} {...q} />;
/** Vito de armadura: panela, boia de pato e samba-canção (a calça foi amarrar a porta). */
export const Armado: React.FC<P & { panela?: boolean; murcha?: number; boia?: boolean }> = ({ T, panela = true, murcha = 0, boia = true, ...q }) => <Personagem d={VITO_CUECA} t={T} fala={fala(T, 'c') * 1.2} chapeu={panela && q.vista !== 'costas' ? <Panela /> : undefined} peito={<><SambaCancao />{boia && <BoiaPato murcha={murcha} />}</>} {...q} />;
export const Juca: React.FC<P & { plast?: number; estoura?: number }> = ({ T, plast = 0, estoura = 0, p, ...q }) => <Personagem d={JUCA} t={T} fala={fala(T, 'j') * 1.2} {...q} p={plast > 0.6 ? { maoE: [-60, 190], maoD: [60, 190], cotE: 0.2, cotD: 0.2, ...p } : p} peito={plast > 0.6 ? undefined : <Plastico n={plast} estoura={estoura} />} chapeu={q.chapeu} />;
/** Juca já embrulhado: o plástico cobre braços e tronco. */
export const Rolinho: React.FC<P & { estoura?: number }> = ({ T, estoura = 0, x = 0, y = 0, s = 1, rot = 0, p, ...q }) => <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}><Personagem d={JUCA} t={T} fala={fala(T, 'j') * 1.2} {...q} p={{ maoE: [-70, 170], maoD: [70, 170], cotE: 0, cotD: 0, ...p }} /><g transform={`translate(0 ${-292 + (p?.quadril ?? 0)}) rotate(${p?.inclina ?? 0} 0 112) scale(1.02)`}><Plastico estoura={estoura} /></g></g>;
export const Morte: React.FC<P> = ({ T, ...q }) => <Personagem d={MORTE} t={T} fala={fala(T, 'm') * 1.2} chapeu={<Capuz />} peito={<CrachaMorte y={34} s={0.8} />} {...q} />;
export const Cida: React.FC<P> = ({ T, ...q }) => <Personagem d={VOCIDA} t={T} fala={fala(T, 'd') * 1.2} {...q} />;
export const danca = (T: number, k = 0, amp = 1) => ({ sq: 1 - pulso(T) * 0.035 * amp, quadril: pulso(T) * 12 * amp, cabRot: osc(T, 0.979, 3.2 * amp, k) });
/** mãos na cabeça */
export const DESESPERO = { maoE: [-150, -210] as [number, number], maoD: [150, -210] as [number, number], cotE: -0.9, cotD: -0.9, naFrente: true, rotE: -70, rotD: -110 };
/** Calça do Vito amarrada (na maçaneta). */
export const Calca: React.FC<{ x: number; y: number; s?: number; rot?: number }> = ({ x, y, s = 1, rot = 0 }) => <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}><path d="M-66 0 H66 L92 250 H22 L0 90 L-22 250 H-92 Z" fill="#3A4A7C" {...S} strokeWidth={9} /><path d="M-64 24 H64" {...S} strokeWidth={6} /><path d="M-14 0 v24 h28 v-24" fill="#FFD93B" {...S} strokeWidth={5} /></g>;
/** Sala blindada: colchões na parede, porta trancada com tudo o que havia em casa, cortina fechada na janela. Chão y=1300. */
export const SalaFofa: React.FC<{ T: number; hora?: string; porta?: boolean; relogio?: boolean; cortina?: boolean; luz?: number }> = ({ T, hora = '23:58', porta = true, relogio = true, cortina = true, luz = 0 }) => <Camada prof={0.9}>
  <Comodo parede="#4A3F86" listra="#4A3F86" roda="#3A3070" chao="#7A5C9A" tipo="liso" />
  {[[-420, 60, 440, 520], [-420, 610, 440, 520], [40, 40, 520, 450], [590, 60, 480, 420], [1100, 40, 420, 560], [380, 520, 270, 600], [1100, 630, 420, 500]].map(([x, y, w, h], i) => <Colchao key={i} x={x} y={y} w={w} h={h} cor={['#F7D9E8', '#D9ECF7', '#FFF0C2'][i % 3]} rot={(i % 3) - 1} />)}
  {[[30, 330], [575, 250], [1085, 420], [370, 800], [640, 520]].map(([x, y], i) => <Fita key={i} x={x} y={y} rot={i * 23 - 30} w={170} />)}
  {porta && <g transform="translate(190 1300)"><rect x={-165} y={-760} width={330} height={760} fill="#8A5230" {...S} strokeWidth={11} /><rect x={-125} y={-710} width={250} height={290} rx={12} fill="#A9683C" {...S} /><rect x={-125} y={-370} width={250} height={320} rx={12} fill="#A9683C" {...S} /><path d="M-240 -560 L240 -480 M-240 -250 L240 -340" {...S} strokeWidth={62} /><path d="M-240 -560 L240 -480 M-240 -250 L240 -340" stroke="#E0A060" strokeWidth={44} strokeLinecap="round" /><circle cx={122} cy={-420} r={26} fill="#FFD93B" {...S} /><Calca x={122} y={-420} s={0.86} rot={osc(T, 0.4, 3)} />{[[-90, -640], [60, -650], [-60, -120]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y})`}><rect x={-30} y={-22} width={60} height={50} rx={9} fill="#FFD93B" {...S} strokeWidth={6} /><path d="M-17 -22 V-42 q17 -26 34 0 V-22" fill="none" {...S} strokeWidth={11} /></g>)}</g>}
  {cortina && <g transform="translate(860 540)"><rect x={-190} y={0} width={380} height={520} rx={12} fill="#1F1B4A" {...S} strokeWidth={11} /><path d="M-230 -26 H230" {...S} strokeWidth={26} /><path d="M-230 -26 H230" stroke="#E0A020" strokeWidth={13} strokeLinecap="round" />{[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M${-210 + i * 70} -20 h70 v560 q-35 ${26 + osc(T, 0.4, 5, i * 0.2)} -70 0 Z`} fill={i % 2 ? '#D93F5E' : '#F0506E'} {...S} strokeWidth={6} />)}</g>}
  {relogio && <Digital x={560} y={300} s={0.62} txt={hora} pisca={hora === '00:00' ? (T * 4) % 1 < 0.5 ? 1 : 0.5 : 1} />}
  {luz > 0 && <rect x={-900} y={-600} width={2900} height={3200} fill="#140C2E" opacity={luz} />}
</Camada>;
