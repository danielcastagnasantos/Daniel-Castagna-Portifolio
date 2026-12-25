import React from 'react';
import { COR, TRACO } from '../config/tema';
import { osc } from '../animations/anim';
import { Personagem } from '../characters/Personagem';
import { Def } from '../config/personagens';

const S = { stroke: COR.linha, strokeWidth: TRACO, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const };
interface T { x?: number; y?: number; s?: number; rot?: number }
const G: React.FC<T & { children: React.ReactNode }> = ({ x = 0, y = 0, s = 1, rot = 0, children }) => <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>{children}</g>;

/** origem: chão, centro */
export const Carro: React.FC<T & { cor?: string; roda?: number; amassado?: number; farol?: boolean; flip?: boolean }> = ({ cor = '#F0483E', roda = 0, amassado = 0, flip, ...g }) => (
  <G {...g}><g transform={`scale(${(flip ? -1 : 1) * (1 + amassado * 0.12)} ${1 - amassado * 0.3})`}>
    <path d="M-232 -58 C-240 -118 -214 -138 -160 -144 C-130 -196 -96 -222 -30 -224 L46 -224 C104 -222 134 -186 158 -142 C222 -136 246 -112 240 -58 Z" fill={cor} {...S} />
    <path d="M-232 -58 C-234 -76 -232 -92 -226 -104 L238 -104 C242 -90 242 -76 240 -58 Z" fill={COR.linha} opacity={0.16} />
    <path d="M-128 -146 C-106 -186 -82 -200 -34 -201 L0 -201 L0 -146 Z M22 -201 L46 -201 C88 -200 108 -180 126 -146 L22 -146 Z" fill="#BFE9FA" {...S} />
    <path d="M-96 -152 L-56 -194 M50 -152 L84 -190" stroke="#fff" strokeWidth={10} strokeOpacity={0.75} strokeLinecap="round" />
    <path d="M11 -140 L11 -66 M36 -122 L64 -122" fill="none" {...S} strokeWidth={5} />
    <ellipse cx={222} cy={-104} rx={15} ry={19} fill="#FFF1A8" {...S} strokeWidth={5} /><rect x={-238} y={-122} width={18} height={30} rx={6} fill="#B0202C" {...S} strokeWidth={5} />
    <rect x={-248} y={-76} width={500} height={26} rx={12} fill="#D9D6E3" {...S} />
    {[-140, 146].map((x) => <g key={x} transform={`translate(${x} -46) rotate(${roda})`}><circle r={49} fill="#2E2844" {...S} /><circle r={25} fill="#E6E3EF" {...S} strokeWidth={5} /><path d="M0 -20 L0 20 M-20 0 L20 0" stroke={COR.linha} strokeWidth={5} /></g>)}
  </g></G>
);
export const Onibus: React.FC<T & { roda?: number; t: number; alunos?: Def[]; expr?: any; balanco?: number; porta?: number }> = ({ roda = 0, t, alunos = [], expr = 'feliz', balanco = 0, ...g }) => (
  <G {...g}>
    <ellipse cx={0} cy={0} rx={520} ry={26} fill={COR.linha} opacity={0.25} />
    <g transform={`rotate(${balanco} 300 -60)`}>
      <path d="M-500 -70 L-500 -400 C-500 -448 -470 -470 -420 -470 L400 -470 C462 -470 488 -436 496 -380 L516 -210 C522 -160 520 -110 516 -70 Z" fill="#FFB927" {...S} strokeWidth={9} />
      <path d="M-500 -196 L518 -196 L520 -150 L-500 -150 Z" fill="#5B2FD0" {...S} strokeWidth={6} />
      <path d="M-500 -110 L518 -110 L516 -70 L-500 -70 Z" fill={COR.linha} opacity={0.18} />
      <rect x={-460} y={-452} width={800} height={16} rx={8} fill="#fff" opacity={0.5} />
      {[0, 1, 2, 3].map((i) => <g key={i}><clipPath id={`jan${i}`}><rect x={-456 + i * 180} y={-416} width={156} height={176} rx={24} /></clipPath><rect x={-456 + i * 180} y={-416} width={156} height={176} rx={24} fill="#8AD3EE" /><g clipPath={`url(#jan${i})`}>{alunos[i] && <Personagem d={alunos[i]} t={t} x={-378 + i * 180 - balanco * 9} y={-74} s={0.42} expr={expr} sombra={false} p={{ cabRot: -balanco * 5 + osc(t, 1.6, 4, i * 0.3), inclina: -balanco * 3 }} vira={0.3} />}<path d={`M${-440 + i * 180} -250 L${-380 + i * 180} -410`} stroke="#fff" strokeWidth={22} strokeOpacity={0.28} /></g><rect x={-456 + i * 180} y={-416} width={156} height={176} rx={24} fill="none" {...S} /></g>)}
      <rect x={272} y={-416} width={104} height={330} rx={16} fill="#BFE9FA" {...S} /><path d="M324 -416 L324 -86" {...S} strokeWidth={6} /><path d="M290 -260 L312 -380" stroke="#fff" strokeWidth={14} strokeOpacity={0.6} strokeLinecap="round" />
      <path d="M398 -416 L440 -416 C462 -414 470 -398 474 -372 L488 -246 L398 -246 Z" fill="#BFE9FA" {...S} />
      <text x={-116} y={-160} textAnchor="middle" fontFamily="Poppins" fontWeight={900} fontSize={42} fill="#fff" letterSpacing={14}>ESCOLAR</text>
      <ellipse cx={506} cy={-128} rx={15} ry={22} fill="#FFF6C2" {...S} strokeWidth={5} /><rect x={-514} y={-98} width={1044} height={28} rx={12} fill="#D9D6E3" {...S} />
    </g>
    {[-300, 210].map((x) => <g key={x} transform={`translate(${x} -62) rotate(${roda})`}><circle r={66} fill="#2E2844" {...S} /><circle r={33} fill="#E6E3EF" {...S} /><path d="M0 -26 L0 26 M-26 0 L26 0 M-18 -18 L18 18 M18 -18 L-18 18" stroke={COR.linha} strokeWidth={5} /></g>)}
  </G>
);
/** origem: base do tronco. raiz=true mostra torrão e raízes */
export const Arvore: React.FC<T & { t: number; cor?: string; raiz?: boolean; seed?: number }> = ({ t, cor = '#F7C531', raiz, seed = 1, ...g }) => {
  const w = osc(t, 0.4, 2.2, seed * 0.3);
  return <G {...g}>
    {raiz && <g><path d="M-70 -14 C-84 30 -30 62 0 58 C40 62 84 28 70 -14 Z" fill="#8A5A3C" {...S} /><path d="M-40 44 q-10 34 -34 44 M-6 56 q0 36 -8 58 M30 50 q16 30 40 40" fill="none" stroke="#6B4129" strokeWidth={13} strokeLinecap="round" /></g>}
    <path d="M-30 0 C-20 -80 -24 -130 -34 -196 L36 -196 C24 -130 24 -80 34 0 Z" fill="#9A6540" {...S} /><path d="M-8 -40 q8 -40 0 -90 M12 -70 q4 -30 2 -60" stroke={COR.linha} strokeOpacity={0.35} strokeWidth={6} fill="none" strokeLinecap="round" />
    <g transform={`rotate(${w} 0 -180)`}><path d="M-60 -180 C-150 -170 -190 -250 -140 -300 C-170 -380 -80 -440 -20 -404 C30 -460 140 -430 138 -346 C206 -318 190 -204 104 -196 C70 -160 -20 -160 -60 -180 Z" fill={cor} {...S} /><path d="M-60 -180 C-20 -160 70 -160 104 -196 C150 -200 176 -236 176 -270 C130 -220 -40 -200 -150 -250 C-150 -200 -110 -176 -60 -180 Z" fill={COR.linha} opacity={0.13} />{[[-70, -330], [20, -360], [90, -300], [-10, -270], [-100, -260], [50, -230]].map(([x, y], i) => <path key={i} d={`M${x - 15} ${y} q15 -20 30 0`} fill="none" stroke="#fff" strokeOpacity={0.6} strokeWidth={8} strokeLinecap="round" />)}</g>
  </G>;
};
export const Banco: React.FC<T> = (g) => <G {...g}><path d="M-110 -60 L-110 0 M110 -60 L110 0" {...S} strokeWidth={18} /><rect x={-140} y={-80} width={280} height={24} rx={8} fill="#C97F4A" {...S} /><rect x={-140} y={-142} width={280} height={22} rx={8} fill="#C97F4A" {...S} /><rect x={-140} y={-176} width={280} height={22} rx={8} fill="#DB935B" {...S} /><path d="M-116 -178 L-116 -70 M116 -178 L116 -70" {...S} strokeWidth={10} /></G>;
export const Mochila: React.FC<T & { cor?: string }> = ({ cor = '#F0483E', ...g }) => <G {...g}><path d="M-20 -128 C-20 -160 20 -160 20 -128" fill="none" {...S} strokeWidth={13} /><rect x={-60} y={-130} width={120} height={132} rx={36} fill={cor} {...S} /><rect x={-40} y={-66} width={80} height={52} rx={14} fill={COR.linha} fillOpacity={0.18} {...S} strokeWidth={5} /><path d="M-60 -84 L60 -84" {...S} strokeWidth={5} /><circle cx={0} cy={-84} r={7} fill={COR.amarelo} {...S} strokeWidth={4} /></G>;
export const Poste: React.FC<T & { aceso?: boolean }> = ({ aceso, ...g }) => <G {...g}><path d="M0 0 L0 -560" stroke={COR.linha} strokeWidth={32} strokeLinecap="round" /><path d="M0 0 L0 -560" stroke="#5B6B8C" strokeWidth={18} strokeLinecap="round" /><rect x={-34} y={-26} width={68} height={28} rx={8} fill="#5B6B8C" {...S} /><path d="M-46 -560 L46 -560 L32 -640 L-32 -640 Z" fill={aceso ? '#FFF1A8' : '#FFF9E0'} {...S} /><path d="M-54 -640 L54 -640 L0 -688 Z" fill="#5B6B8C" {...S} /></G>;
export const Pipoca: React.FC<T> = (g) => <G {...g}><circle cx={-70} cy={-30} r={30} fill="#fff" {...S} /><circle cx={70} cy={-30} r={30} fill="#fff" {...S} /><rect x={-104} y={-150} width={208} height={112} rx={12} fill="#F0483E" {...S} /><rect x={-88} y={-264} width={176} height={116} fill="#D8F1FB" {...S} /><path d="M-84 -152 C-70 -220 -30 -200 -10 -214 C20 -230 70 -210 84 -152 Z" fill="#FFF3C4" {...S} strokeWidth={5} />{[0, 1, 2, 3].map((i) => <path key={i} d={`M${-120 + i * 60} -300 L${-60 + i * 60} -300 L${-60 + i * 60} -262 a30 14 0 0 1 -60 0 Z`} fill={i % 2 ? '#fff' : '#F0483E'} {...S} strokeWidth={5} />)}<path d="M-120 -300 L-90 -340 L90 -340 L120 -300 Z" fill="#FFC933" {...S} /><text x={0} y={-82} textAnchor="middle" fontFamily="Poppins" fontWeight={900} fontSize={36} fill="#fff">PIPOCA</text></G>;
export const Pirulito: React.FC<T> = (g) => <G {...g}><path d="M0 20 L0 -70" stroke={COR.linha} strokeWidth={17} strokeLinecap="round" /><path d="M0 20 L0 -70" stroke="#fff" strokeWidth={7} strokeLinecap="round" /><circle cy={-110} r={54} fill="#F7598E" {...S} /><path d="M0 -110 m-4 0 a8 8 0 0 1 16 0 a20 20 0 0 1 -38 4 a32 32 0 0 1 62 -8 a42 42 0 0 1 -30 44" fill="none" stroke="#fff" strokeWidth={11} strokeLinecap="round" /></G>;
export const Pizza: React.FC<T> = (g) => <G {...g}><path d="M-120 -96 C-60 -136 60 -136 120 -96 L6 128 C2 134 -2 134 -6 128 Z" fill="#FFD35A" {...S} /><path d="M-128 -84 C-140 -130 -60 -160 0 -160 C60 -160 140 -130 128 -84 C70 -118 -70 -118 -128 -84 Z" fill="#D98A42" {...S} />{[[-46, -58, 25], [44, -52, 23], [0, 4, 24], [4, -90, 16]].map(([x, y, r], i) => <g key={i}><circle cx={x} cy={y} r={r} fill="#E5484D" {...S} strokeWidth={5} /><circle cx={x - 6} cy={y - 6} r={5} fill="#fff" opacity={0.5} /></g>)}<path d="M-22 -30 q8 -10 16 0 M30 0 q-8 10 -14 2" stroke="#3E9B52" strokeWidth={9} strokeLinecap="round" fill="none" /><path d="M-62 14 q-4 40 8 52 q12 -10 6 -32" fill="#FFD35A" {...S} strokeWidth={5} /></G>;
/** Miojo glorioso. origem: centro da tigela */
export const Miojo: React.FC<T & { t: number }> = ({ t, ...g }) => <G {...g}>
  <path d="M-206 -34 C-150 -110 150 -110 206 -34 Z" fill="#F5B83D" {...S} />
  {[-150, -100, -50, 0, 50, 100].map((x, i) => <path key={i} d={`M${x} -34 C${x - 10} -84 ${x + 36} -100 ${x + 30} -58 C${x + 28} -30 ${x + 66} -52 ${x + 60} -78`} fill="none" stroke={i % 2 ? '#FFD977' : '#E79A22'} strokeWidth={13} strokeLinecap="round" />)}
  <g transform="translate(-74 -78) rotate(-14)"><ellipse rx={56} ry={40} fill="#FFFDF6" {...S} /><circle cx={4} cy={0} r={22} fill="#FF9F2E" {...S} strokeWidth={5} /><circle cx={-3} cy={-7} r={6} fill="#fff" opacity={0.8} /></g>
  {[[44, -88], [80, -72], [16, -72], [112, -56]].map(([x, y], i) => <ellipse key={i} cx={x} cy={y} rx={15} ry={9} transform={`rotate(${i * 40} ${x} ${y})`} fill="none" stroke="#3FAF5C" strokeWidth={8} />)}
  <path d="M96 -60 L206 -262 M126 -54 L250 -246" stroke={COR.linha} strokeWidth={24} strokeLinecap="round" /><path d="M96 -60 L206 -262 M126 -54 L250 -246" stroke="#B5683F" strokeWidth={11} strokeLinecap="round" />
  <path d="M-222 -36 L222 -36 C216 74 132 134 0 134 C-132 134 -216 74 -222 -36 Z" fill="#E8433C" {...S} strokeWidth={9} /><path d="M-222 -36 L222 -36 L218 -4 L-218 -4 Z" fill="#fff" {...S} strokeWidth={6} />
  <path d="M130 0 L214 0 C206 60 170 104 100 124 C130 90 140 40 130 0 Z" fill={COR.linha} opacity={0.16} />
  {[-2, -1, 0, 1, 2].map((i) => <path key={i} d={`M${i * 74 - 20} 52 q20 -26 40 0 q-20 26 -40 0 Z`} fill="#FFD93B" {...S} strokeWidth={4} opacity={1 - Math.abs(i) * 0.1} />)}
  <path d="M-180 26 C-172 62 -150 88 -128 100" fill="none" stroke="#fff" strokeOpacity={0.55} strokeWidth={13} strokeLinecap="round" />
  <path d="M-90 132 L90 132 L76 156 L-76 156 Z" fill="#B9302B" {...S} />
</G>;
export const Controle: React.FC<T> = (g) => <G {...g}><rect x={-26} y={-78} width={52} height={150} rx={18} fill="#3A3557" {...S} /><circle cy={-54} r={10} fill="#F0483E" />{[0, 1, 2].map((a) => [-1, 1].map((b) => <circle key={`${a}${b}`} cx={b * 11} cy={-22 + a * 24} r={7} fill="#C9C4E0" />))}</G>;
export const Medalha: React.FC<T> = (g) => <G {...g}><path d="M-26 -60 L0 0 L26 -60" fill="none" stroke="#7A3FF2" strokeWidth={17} /><circle cy={22} r={35} fill="#C9C4E0" {...S} /><text y={36} textAnchor="middle" fontFamily="Poppins" fontWeight={900} fontSize={38} fill={COR.linha}>0</text></G>;
