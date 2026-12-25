import React, { memo } from 'react';
import { COR } from '../config/tema';
import { osc, rand } from '../animations/anim';
import { Foco } from '../effects/Efeitos';
import { EspetoPicanha } from '../props/Comida';
const S = { stroke: COR.linha, strokeWidth: 7, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const };
const Tx: React.FC<{ x?: number; y: number; f: number; c?: string; children: React.ReactNode }> = ({ x = 0, y, f, c = COR.linha, children }) => <text x={x} y={y} textAnchor="middle" fontFamily="Poppins" fontWeight={900} fontSize={f} fill={c}>{children}</text>;
const X0 = -1400, W = 6200;
export const NOME = 'BOI DENGOSO';
/** Parede e piso do salão (parte parada). Chão começa em y=1250. */
const Base = memo(() => (
  <g>
    <rect x={X0} y={-500} width={W} height={1760} fill="#F2B46A" />
    {Array.from({ length: 62 }, (_, i) => <rect key={i} x={X0 + i * 100} y={-500} width={50} height={1300} fill="#ECA655" opacity={0.6} />)}
    <rect x={X0} y={770} width={W} height={490} fill="#8E4A2C" />
    {Array.from({ length: 6 }, (_, r) => Array.from({ length: 44 }, (_, i) => rand(i * 7 + r * 31) > 0.55 && <rect key={`${r}${i}`} x={X0 + i * 144 + (r % 2) * 72} y={786 + r * 78} width={130} height={62} rx={9} fill={['#A65A36', '#9A5230', '#B56840'][(i + r) % 3]} />))}
    <rect x={X0} y={744} width={W} height={38} fill="#6B3420" {...S} /><rect x={X0} y={1216} width={W} height={40} fill="#6B3420" {...S} />
    <rect x={X0} y={1256} width={W} height={1400} fill="#D99A5E" />
    {[1330, 1430, 1560, 1730, 1950].map((y, r) => <g key={y}><path d={`M${X0} ${y} L${X0 + W} ${y}`} stroke="#B97A43" strokeWidth={6} />{Array.from({ length: 26 }, (_, i) => <path key={i} d={`M${X0 + i * 250 + (r % 2) * 120} ${y} l0 ${[100, 130, 170, 220, 400][r]}`} stroke="#B97A43" strokeWidth={5} opacity={0.7} />)}</g>)}
    {/* módulos de decoração repetidos ao longo do salão */}
    {[0, 1, 2, 3].map((k) => <g key={k} transform={`translate(${-900 + k * 1500} 0)`}>
      <g transform="translate(150 470) rotate(-2)"><rect x={-150} y={-120} width={300} height={240} rx={12} fill="#2F4B3C" stroke="#7A4526" strokeWidth={20} /><rect x={-160} y={-130} width={320} height={260} rx={16} fill="none" {...S} /><Tx y={-58} f={40} c="#FFF6D5">RODÍZIO</Tx><Tx y={2} f={46} c="#FFD93B">R$ 89,90</Tx><Tx y={52} f={25} c="#FFF6D5">CRIANÇA PAGA MEIA</Tx><Tx y={88} f={25} c="#FF9C8A">CACHORRO: NÃO!</Tx></g>
      {/* retrato do boi */}
      <g transform="translate(560 440)"><ellipse rx={130} ry={150} fill="#7FC8F2" stroke="#E0A93A" strokeWidth={26} /><ellipse rx={144} ry={164} fill="none" {...S} /><path d="M-70 -56 C-120 -60 -122 -112 -100 -122 C-92 -86 -60 -92 -48 -78 M70 -56 C120 -60 122 -112 100 -122 C92 -86 60 -92 48 -78" fill="#FFF3D9" {...S} /><path d="M-64 -50 C-60 -92 60 -92 64 -50 C72 10 50 40 48 60 C40 92 -40 92 -48 60 C-50 40 -72 10 -64 -50 Z" fill="#8A5230" {...S} /><ellipse cy={56} rx={56} ry={36} fill="#F2B9A0" {...S} /><circle cx={-20} cy={52} r={8} fill={COR.linha} /><circle cx={20} cy={52} r={8} fill={COR.linha} /><circle cx={-28} cy={-14} r={15} fill="#fff" {...S} strokeWidth={5} /><circle cx={-26} cy={-12} r={7} fill={COR.linha} /><path d="M14 -12 q14 14 28 0 M-20 76 q20 14 40 0" fill="none" {...S} /></g>
      {/* prateleira de garrafas */}
      <g transform="translate(980 520)"><rect x={-170} y={0} width={340} height={24} rx={6} fill="#7A4526" {...S} />{[-130, -78, -26, 30, 84, 134].map((x, i) => <g key={i} transform={`translate(${x} 0)`}><path d="M-18 0 L-18 -70 Q-18 -92 -8 -98 L-8 -128 L8 -128 L8 -98 Q18 -92 18 -70 L18 0 Z" fill={['#4C7A5B', '#B8433B', '#E0A93A'][i % 3]} {...S} strokeWidth={6} /><rect x={-18} y={-56} width={36} height={30} fill="#FFF6E2" stroke={COR.linha} strokeWidth={4} /></g>)}</g>
      <g transform="translate(-160 560)"><path d="M-46 0 L46 0 L34 100 L-34 100 Z" fill="#D9674E" {...S} /><path d="M0 0 C-10 -70 -70 -90 -92 -70 C-78 -30 -30 -20 0 0 C-6 -90 10 -140 40 -150 C60 -110 34 -40 0 0 C30 -50 80 -70 104 -50 C90 -14 40 0 0 0" fill="#4FBF67" {...S} /></g>
    </g>)}
  </g>
));
/** Grelha com fogo e espetos girando, embutida na parede. */
export const Grelha: React.FC<{ x: number; t: number; y?: number }> = ({ x, t, y = 1250 }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-330} y={-560} width={660} height={560} rx={24} fill="#5A2E22" {...S} strokeWidth={9} /><path d="M-270 -30 L-270 -330 Q-270 -500 0 -500 Q270 -500 270 -330 L270 -30 Z" fill="#2A1428" {...S} strokeWidth={8} />
    <Foco x={0} y={-90} r={320} cor="#FF8A2B" o={0.85} />
    {[-190, -110, -30, 50, 130, 200].map((k, i) => <path key={i} transform={`translate(${k} -44) scale(${0.62 + (i % 2) * 0.2} ${(0.62 + (i % 2) * 0.2) * (1 + osc(t, 2.4 + i * 0.3, 0.14, i * 0.3))})`} d={`M0 20 C-62 16 -72 -50 ${-40 + osc(t, 2, 8, i)} -92 C-36 -70 -18 -70 -18 -60 C-30 -110 6 -150 ${22 + osc(t, 2.6, 14, i)} -184 C24 -140 74 -110 66 -40 C62 4 40 22 0 20 Z`} fill={i % 2 ? '#FFB52E' : '#FF6A2B'} />)}
    {[-150, 0, 150].map((k, i) => <g key={i} transform={`translate(${k} -20) scale(.5) scale(${0.72 + Math.abs(osc(t, 0.35, 0.28, i * 0.3))} 1)`}><EspetoPicanha y={0} /></g>)}
    <rect x={-290} y={-40} width={580} height={44} rx={10} fill="#6E6A86" {...S} /><rect x={-190} y={-650} width={380} height={96} rx={18} fill="#F0483E" {...S} strokeWidth={8} /><Tx y={-584} f={52} c="#FFF6D5">{NOME}</Tx>
  </g>
);
export const Salao: React.FC<{ t: number; grelhas?: number[]; luz?: number }> = ({ t, grelhas = [540], luz = 1 }) => (
  <g>
    <Base />
    {grelhas.map((x) => <Grelha key={x} x={x} t={t} />)}
    {/* pendentes */}
    {Array.from({ length: 8 }, (_, i) => { const x = -1100 + i * 560; return <g key={i} transform={`translate(${x} -300) rotate(${osc(t, 0.22, 1.6, i * 0.2)})`}><path d="M0 -200 L0 480" {...S} strokeWidth={8} /><path d="M-78 540 C-70 474 70 474 78 540 Z" fill="#4C7A5B" {...S} /><circle cy={552} r={24} fill="#FFF3B8" {...S} strokeWidth={5} /><path d="M-78 544 L-210 1000 L210 1000 L78 544 Z" fill="#FFF0B0" opacity={0.14 * luz} /></g>; })}
  </g>
);
/** Fachada. `obra`=1: churrascaria que ainda nem inaugurou. Calçada em y=1330. */
export const Fachada: React.FC<{ t: number; obra?: boolean; aberta?: number }> = ({ t, obra, aberta = 0 }) => (
  <g>
    <rect x={-60} y={250} width={1200} height={1090} fill={obra ? '#B9AFA5' : '#C9603E'} {...S} strokeWidth={9} />
    {Array.from({ length: 13 }, (_, r) => Array.from({ length: 9 }, (_, i) => <rect key={`${r}${i}`} x={-52 + i * 134 + (r % 2) * 60} y={262 + r * 82} width={122} height={70} rx={8} fill={obra ? (rand(i + r * 13) > 0.5 ? '#A89C90' : '#C6BDB4') : rand(i + r * 13) > 0.5 ? '#D8714D' : '#BF5638'} opacity={0.8} />))}
    {obra ? <>
      <g transform="translate(870 1330)"><rect x={-150} y={-520} width={300} height={520} fill="#4B4150" {...S} strokeWidth={9} />{[[-160, -400, 8], [-150, -250, -10], [-160, -110, 6]].map(([a, b, r], i) => <rect key={i} x={a} y={b} width={330} height={52} rx={6} transform={`rotate(${r} 0 ${b})`} fill="#C98F52" {...S} />)}</g>
      <g fill="none">{[0, 1].map((k) => <g key={k} transform={`translate(${-10 + k * 1010} 0)`}><path d="M0 1330 L0 120 M90 1330 L90 120" stroke={COR.linha} strokeWidth={26} /><path d="M0 1330 L0 120 M90 1330 L90 120" stroke="#E0A93A" strokeWidth={14} />{[0, 1, 2, 3].map((i) => <path key={i} d={`M0 ${1240 - i * 280} L90 ${1000 - i * 280}`} stroke={COR.linha} strokeWidth={14} />)}</g>)}</g>
      <rect x={-60} y={590} width={1200} height={34} fill="#C98F52" {...S} />
      <g transform="translate(170 1330)"><path d="M-120 0 C-90 -90 -30 -130 10 -120 C70 -120 110 -60 130 0 Z" fill="#D8B98A" {...S} /><path d="M20 -110 L70 -290" stroke={COR.linha} strokeWidth={22} strokeLinecap="round" /><path d="M20 -110 L70 -290" stroke="#A8693C" strokeWidth={11} strokeLinecap="round" /></g>
      <g transform={`translate(540 ${-120}) rotate(${osc(t, 0.3, 1.2)})`}><path d="M0 -500 L0 200" {...S} strokeWidth={9} /></g>
    </> : <>
      <g transform="translate(540 1330)"><rect x={-250} y={-640} width={500} height={640} fill="#3A2034" {...S} strokeWidth={10} /><Foco x={0} y={-260} r={360} cor="#FFB04A" o={0.95} /><g transform={`translate(-250 0) scale(${1 - aberta * 0.8} 1)`}><rect x={0} y={-640} width={250} height={640} fill="#7A4526" {...S} strokeWidth={9} /><rect x={40} y={-580} width={170} height={280} rx={12} fill="#FFD98A" {...S} /><circle cx={214} cy={-260} r={16} fill="#FFD93B" {...S} /></g><g transform={`translate(250 0) scale(${-(1 - aberta * 0.8)} 1)`}><rect x={0} y={-640} width={250} height={640} fill="#7A4526" {...S} strokeWidth={9} /><rect x={40} y={-580} width={170} height={280} rx={12} fill="#FFD98A" {...S} /><circle cx={214} cy={-260} r={16} fill="#FFD93B" {...S} /></g></g>
      <path d="M160 600 L920 600 L980 712 L100 712 Z" fill="#fff" {...S} strokeWidth={8} />{[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${160 + i * 160} 600 L${100 + i * 184} 712 L${192 + i * 184} 712 L${236 + i * 160} 600 Z`} fill="#F0483E" />)}
      {[0, 1].map((k) => <g key={k} transform={`translate(${100 + k * 880} 1330)`}><path d="M-60 0 L-46 -100 L46 -100 L60 0 Z" fill="#8A5230" {...S} /><circle cy={-190} r={106} fill="#4FAF5E" {...S} />{[[-30, -210], [30, -160], [10, -240]].map(([a, b], i) => <circle key={i} cx={a} cy={b} r={12} fill="#7FD07F" />)}</g>)}
    </>}
    <g transform="translate(540 420)"><rect x={-430} y={-116} width={860} height={232} rx={30} fill={obra ? '#FFE9B8' : '#3A1E30'} {...S} strokeWidth={10} />{!obra && Array.from({ length: 22 }, (_, i) => <circle key={i} cx={-396 + (i % 11) * 79} cy={i < 11 ? -92 : 92} r={10} fill={Math.floor(t * 4 + i) % 2 ? '#FFF3B8' : '#E0A020'} />)}<Tx y={-22} f={48} c={obra ? COR.linha : '#FFD9A0'}>CHURRASCARIA</Tx><Tx y={66} f={88} c={obra ? '#F0483E' : '#FFD93B'}>{NOME}</Tx></g>
    {obra && <g transform="translate(800 296) rotate(9)"><rect x={-180} y={-44} width={360} height={88} rx={12} fill="#7A3FF2" {...S} /><Tx y={18} f={48} c="#fff">EM BREVE</Tx></g>}
  </g>
);
