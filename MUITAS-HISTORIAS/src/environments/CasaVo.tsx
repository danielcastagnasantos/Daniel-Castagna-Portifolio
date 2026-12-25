import React from 'react';
import { Camada } from '../camera/Camera';
import { osc } from '../animations/anim';
import { COR } from '../config/tema';
import { Txt } from '../props/Festa';
import { Comodo, Janela } from './Vizinhanca';
const S = { stroke: COR.linha, strokeWidth: 7, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const };
const Trofeu: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M-34 -96 q-40 -4 -30 30 q10 26 40 22 M34 -96 q40 -4 30 30 q-10 26 -40 22" fill="none" {...S} strokeWidth={9} /><path d="M-40 -112 H40 Q40 -36 0 -34 Q-40 -36 -40 -112 Z" fill="#FFD93B" {...S} /><path d="M-9 -36 V-16 H9 V-36 Z M-32 -16 H32 V0 H-32 Z" fill="#E0A020" {...S} strokeWidth={6} /></g>;
/** Sala da vó: noite na janela, abajur, troféus de dominó e retratos. `dia` = contador de partidas na parede. */
export const SalaVo: React.FC<{ t: number; placar?: string; luz?: number }> = ({ t, placar = '9.125 × 0', luz = 1 }) => <>
  <Camada prof={0.82}><Comodo parede="#F3C79A" listra="#EFBB88" roda="#8A5230" chao="#B9703E" tipo="bola" /><Janela x={690} y={330} w={320} h={400} cort="#7A3FF2" ceu="#1F1B4A" />
    <rect x={-30} y={620} width={440} height={30} rx={8} fill="#8A5230" {...S} strokeWidth={8} />{[50, 190, 330].map((x) => <Trofeu key={x} x={x} y={620} s={0.92} />)}
    <g transform="translate(190 380) rotate(-2)"><rect x={-200} y={-90} width={400} height={176} rx={16} fill="#2F6F55" {...S} strokeWidth={11} /><Txt y={-26} tam={42} cor="#fff">CIDA × ELA</Txt><Txt y={52} tam={66} cor="#FFE28A">{placar}</Txt></g>
    {[[560, 760, '#8FD8E8'], [-90, 860, '#FF8FB4']].map(([x, y, c], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${i ? 3 : -3})`}><rect x={-74} y={-90} width={148} height={180} rx={8} fill="#E0A020" {...S} /><rect x={-54} y={-70} width={108} height={140} fill={c as string} {...S} strokeWidth={5} /><circle cy={-10} r={30} fill="#D9986A" {...S} strokeWidth={5} /><path d="M-44 68 Q0 10 44 68 Z" fill="#FFC933" {...S} strokeWidth={5} /></g>)}
    <path d="M1010 1300 V900" {...S} strokeWidth={20} /></Camada>
  <Camada prof={0.9}><path d="M540 -600 V200" {...S} strokeWidth={8} /><g transform={`rotate(${osc(t, 0.22, 1.2)} 540 -600)`}><path d="M390 330 Q420 170 540 170 Q660 170 690 330 Z" fill="#FFB347" {...S} strokeWidth={9} /><circle cx={540} cy={336} r={36} fill="#FFF6D0" />{luz > 0 && <path d="M390 340 H690 L1080 1500 H0 Z" fill="#FFE9A8" opacity={0.2 * luz} />}</g></Camada>
</>;
/** Banheiro de azulejo. */
export const BanheiroZ: React.FC = () => <Camada prof={0.85}><Comodo parede="#BFE9F2" listra="#BFE9F2" roda="#7CC3D6" chao="#E6EEF2" tipo="liso" />{Array.from({ length: 12 }, (_, i) => <path key={i} d={`M-400 ${100 + i * 110} H1500`} stroke="#fff" strokeOpacity={0.7} strokeWidth={8} />)}{Array.from({ length: 16 }, (_, i) => <path key={'v' + i} d={`M${-400 + i * 120} -300 V1200`} stroke="#fff" strokeOpacity={0.7} strokeWidth={8} />)}<g transform="translate(870 420)"><path d="M0 -300 V0" {...S} strokeWidth={26} /><path d="M0 -300 V0" stroke="#C9CEDB" strokeWidth={13} /><path d="M-90 40 Q0 -60 90 40 Z" fill="#C9CEDB" {...S} strokeWidth={9} /></g></Camada>;
/** Fachada da casinha da vó à noite. */
export const FachadaVo: React.FC<{ x?: number; y?: number; s?: number }> = ({ x = 540, y = 1500, s = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`}><rect x={-320} y={-470} width={640} height={470} fill="#FF9F7A" {...S} strokeWidth={10} /><path d="M-390 -460 L0 -760 L390 -460 Z" fill="#B24BC9" {...S} strokeWidth={11} /><rect x={-230} y={-350} width={180} height={170} rx={10} fill="#FFE9A8" {...S} strokeWidth={9} /><path d="M-140 -350 V-180 M-230 -265 H-50" {...S} /><rect x={50} y={-350} width={190} height={350} rx={12} fill="#7A3FF2" {...S} strokeWidth={9} /><circle cx={208} cy={-170} r={12} fill="#FFD93B" {...S} strokeWidth={5} /><path d="M-240 -176 H-40 V-130 H-240 Z" fill="#8A5230" {...S} />{[-210, -160, -110, -64].map((a, i) => <circle key={a} cx={a} cy={-196} r={24} fill={i % 2 ? '#F0483E' : '#FFD93B'} {...S} strokeWidth={6} />)}</g>;
