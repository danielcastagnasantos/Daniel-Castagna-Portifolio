import React, { memo } from 'react';
import { COR } from '../config/tema';
import { osc } from '../animations/anim';
const S = { stroke: COR.linha, strokeWidth: 7, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const };

/** Cozinha da casa do Léo. Chão em y=1330. */
export const Cozinha: React.FC = memo(() => (
  <g>
    <rect x={-700} y={-400} width={2500} height={1740} fill="#FFDCA8" />
    {Array.from({ length: 21 }, (_, i) => <rect key={i} x={-700 + i * 120} y={-400} width={58} height={1240} fill="#FFD193" opacity={0.7} />)}
    <rect x={-700} y={830} width={2500} height={180} fill="#FFF6E2" />
    {Array.from({ length: 28 }, (_, i) => <g key={i}><rect x={-700 + i * 90} y={830} width={90} height={90} fill={i % 2 ? '#8FD3C8' : '#FFF6E2'} /><rect x={-700 + i * 90} y={920} width={90} height={90} fill={i % 2 ? '#FFF6E2' : '#8FD3C8'} /></g>)}
    <path d="M-700 830 L1800 830" {...S} strokeWidth={5} />
    {/* janela */}
    <g transform="translate(330 300)"><rect width={420} height={390} rx={14} fill="#9BDCFA" {...S} strokeWidth={9} /><path d="M10 380 L10 290 C60 220 110 230 150 290 C200 200 300 210 340 300 L410 270 L410 380 Z" fill="#7CC59B" /><circle cx={330} cy={80} r={42} fill="#FFF1A8" /><path d="M210 0 L210 390 M0 195 L420 195" {...S} strokeWidth={9} /><path d="M-26 -30 L446 -30 L446 6 L-26 6 Z" fill="#B5683F" {...S} /><path d="M-10 6 C40 90 30 180 -10 260 L90 6 Z M430 6 C380 90 390 180 430 260 L330 6 Z" fill="#F0483E" {...S} /><rect x={-24} y={386} width={468} height={26} rx={8} fill="#FFF6E2" {...S} /><g transform="translate(330 384)"><path d="M-34 -46 L34 -46 L24 0 L-24 0 Z" fill="#D9674E" {...S} /><path d="M0 -46 C-8 -90 -48 -100 -58 -84 C-50 -60 -20 -60 0 -52 C6 -100 40 -112 56 -96 C46 -66 20 -62 0 -52" fill="#4FBF67" {...S} strokeWidth={5} /></g></g>
    {/* armários */}
    {[-420, -200, 20].map((x, i) => <g key={i}><rect x={x} y={250} width={210} height={330} rx={12} fill="#5BA7A0" {...S} /><rect x={x + 24} y={276} width={162} height={278} rx={8} fill="#6FBDB4" {...S} strokeWidth={5} /><circle cx={x + 170} cy={500} r={10} fill={COR.amarelo} {...S} strokeWidth={5} /></g>)}
    {/* bancada */}
    <rect x={-700} y={1010} width={1420} height={320} fill="#5BA7A0" {...S} />
    {[-430, -210, 10, 230, 450].map((x, i) => <g key={i}><rect x={x} y={1066} width={196} height={236} rx={8} fill="#6FBDB4" {...S} strokeWidth={5} /><path d={`M${x + 70} 1096 L${x + 126} 1096`} {...S} strokeWidth={11} /></g>)}
    <rect x={-700} y={990} width={1444} height={40} rx={8} fill="#FFF6E2" {...S} />
    <g transform="translate(90 990)"><rect x={-90} y={-26} width={220} height={26} rx={8} fill="#4B4F63" {...S} /><path d="M-60 -130 L90 -130 L80 -26 L-50 -26 Z" fill="#F0483E" {...S} /><rect x={-74} y={-148} width={178} height={24} rx={10} fill="#D9D6E3" {...S} /><circle cx={15} cy={-160} r={12} fill={COR.linha} /></g>
    {/* geladeira */}
    <g transform="translate(790 470)"><rect width={330} height={866} rx={34} fill="#FFFDF6" {...S} strokeWidth={9} /><rect x={256} y={16} width={60} height={834} rx={20} fill={COR.linha} opacity={0.1} /><path d="M0 290 L330 290" {...S} /><path d="M40 150 L40 240 M40 340 L40 470" {...S} strokeWidth={20} /><rect x={110} y={90} width={90} height={74} fill="#FFE08A" transform="rotate(-6 150 130)" {...S} strokeWidth={5} /><path d="M126 140 l16 -26 l14 18 l12 -12 l16 24" fill="none" {...S} strokeWidth={5} /><circle cx={230} cy={200} r={16} fill="#7A3FF2" {...S} strokeWidth={5} /><path d="M120 400 l40 0 l0 50 l-40 0 Z" fill="#B7E3F7" {...S} strokeWidth={5} /></g>
    {/* piso */}
    <rect x={-700} y={1330} width={2500} height={1100} fill="#E9B27C" />
    {[1330, 1396, 1490, 1620, 1800, 2040].map((y, i) => <path key={i} d={`M-700 ${y} L1800 ${y}`} stroke="#B97E4C" strokeWidth={5} opacity={0.7} />)}
    {Array.from({ length: 15 }, (_, i) => <path key={i} d={`M${-60 + i * 88} 1330 L${540 + (i - 6.8) * 330} 2400`} stroke="#B97E4C" strokeWidth={5} opacity={0.45} />)}
    <path d="M-700 1330 L1800 1330" {...S} /><rect x={-700} y={1310} width={2500} height={22} fill="#FFF6E2" {...S} strokeWidth={5} opacity={0} />
  </g>
));
export const Lustre: React.FC<{ t: number; x?: number; y?: number }> = ({ t, x = 540, y = 220 }) => <g transform={`translate(${x} -400) rotate(${osc(t, 0.25, 1.4)})`}><path d={`M0 0 L0 ${y + 400}`} {...S} strokeWidth={9} /><path d={`M-110 ${y + 480} C-100 ${y + 400} 100 ${y + 400} 110 ${y + 480} Z`} fill="#F0483E" {...S} /><ellipse cx={0} cy={y + 484} rx={46} ry={20} fill="#FFF1A8" /></g>;

/** Quintal com varal e casinha. Chão em y=1240. */
export const Quintal: React.FC<{ t: number; nome?: string; varal?: boolean }> = ({ t, nome = 'PIPOCO', varal = true }) => (
  <g>
    <rect x={-700} y={700} width={2500} height={560} fill="#C97F4A" />
    {Array.from({ length: 23 }, (_, i) => <path key={i} d={`M${-700 + i * 112} 1250 L${-700 + i * 112} 720 L${-648 + i * 112} 672 L${-596 + i * 112} 720 L${-596 + i * 112} 1250 Z`} fill={i % 3 ? '#DB935B' : '#D0864F'} {...S} strokeWidth={6} />)}
    <rect x={-700} y={800} width={2500} height={34} fill="#B5683F" {...S} strokeWidth={5} /><rect x={-700} y={1090} width={2500} height={34} fill="#B5683F" {...S} strokeWidth={5} />
    {varal && <g>
    <path d={`M-200 430 Q500 ${560 + osc(t, 0.3, 8)} 1300 420`} fill="none" {...S} strokeWidth={6} />
    {[[60, '#7FC8F2', 0], [300, '#FFC42E', 1], [560, '#EE6C8A', 0], [800, '#4FBF67', 2]].map(([x, c, k], i) => { const yy = 430 + Math.sin(((+x + 200) / 1500) * Math.PI) * 62; const w = osc(t, 0.45, 5, i * 0.21); return <g key={i} transform={`translate(${x} ${yy}) rotate(${w})`}>{k === 2 ? <path d="M-40 0 L40 0 L54 180 L14 180 L0 70 L-14 180 L-54 180 Z" fill={c as string} {...S} /> : k === 1 ? <path d="M-60 0 L60 0 L112 60 L78 96 L60 80 L60 190 L-60 190 L-60 80 L-78 96 L-112 60 Z" fill={c as string} {...S} /> : <path d={`M-90 0 L90 0 L96 160 q-48 ${20 + w * 3} -96 0 q-48 ${-20 - w * 3} -96 0 Z`} fill={c as string} {...S} />}<path d="M-46 -14 L-46 16 M46 -14 L46 16" stroke={COR.amarelo} strokeWidth={12} strokeLinecap="round" /></g>; })}
    </g>}
    <rect x={-700} y={1240} width={2500} height={1200} fill="#8ED16F" />
    <path d="M-700 1240 C-300 1210 200 1262 540 1236 C900 1212 1400 1260 1800 1236 L1800 1300 L-700 1300 Z" fill="#8ED16F" /><path d="M-700 1240 C-300 1210 200 1262 540 1236 C900 1212 1400 1260 1800 1236" fill="none" {...S} />
    <path d="M-700 1560 C-200 1500 400 1620 1000 1540 C1400 1500 1600 1560 1800 1540 L1800 2400 L-700 2400 Z" fill="#7CC25E" />
    {[[60, 1330], [260, 1450], [880, 1340], [1010, 1500], [160, 1640], [760, 1700], [480, 1330], [-180, 1420], [1240, 1400]].map(([x, y], i) => <g key={i}><path d={`M${x - 20} ${y} l-10 -30 M${x} ${y} l2 -40 M${x + 20} ${y} l14 -28`} stroke="#4C9A44" strokeWidth={9} strokeLinecap="round" />{i % 3 === 0 && <g transform={`translate(${x + 60} ${y - 10})`}>{[0, 72, 144, 216, 288].map((a) => <ellipse key={a} cx={0} cy={-13} rx={9} ry={13} fill="#fff" transform={`rotate(${a})`} />)}<circle r={8} fill={COR.amarelo} /></g>}</g>)}
    <g transform="translate(60 1290)"><path d="M-170 0 L-170 -190 L150 -190 L150 0 Z" fill="#5C7CFA" {...S} /><path d="M-210 -180 L-10 -340 L190 -180 Z" fill="#F0483E" {...S} /><path d="M-70 0 L-70 -80 C-70 -150 50 -150 50 -80 L50 0 Z" fill="#2A2044" {...S} /><rect x={-82} y={-240} width={144} height={46} rx={10} fill="#FFF6E2" {...S} strokeWidth={5} /><text x={-10} y={-205} textAnchor="middle" fontFamily="Poppins" fontWeight={800} fontSize={32} fill={COR.linha}>{nome}</text></g>
  </g>
);
/** Pátio da escola (lembranças). Chão em y=1200 */
export const Patio: React.FC = memo(() => (
  <g>
    <rect x={-700} y={-400} width={2500} height={1700} fill="#9BDCFA" />
    <path d="M-120 1210 L-120 520 L1200 520 L1200 1210 Z" fill="#FFD9A0" {...S} /><path d="M-160 530 L-160 460 L1240 460 L1240 530 Z" fill="#D9674E" {...S} /><path d="M380 470 L540 340 L700 470 Z" fill="#D9674E" {...S} /><circle cx={540} cy={424} r={30} fill="#FFFDF6" {...S} strokeWidth={5} /><path d="M540 424 L540 406 M540 424 L552 430" {...S} strokeWidth={5} />
    {[0, 1, 2, 3, 4, 5].map((i) => <g key={i}><rect x={-60 + i * 210} y={620} width={130} height={190} rx={60} fill="#7FB4DC" {...S} /><path d={`M${5 + i * 210} 620 L${5 + i * 210} 810 M${-60 + i * 210} 720 L${70 + i * 210} 720`} {...S} strokeWidth={5} /></g>)}
    <rect x={320} y={870} width={440} height={56} rx={10} fill="#5B2FD0" {...S} /><text x={540} y={912} textAnchor="middle" fontFamily="Poppins" fontWeight={900} fontSize={38} fill="#fff" letterSpacing={6}>ESCOLA</text>
    <path d="M430 1210 L430 1010 C430 950 650 950 650 1010 L650 1210 Z" fill="#8A5A3C" {...S} /><path d="M540 966 L540 1210" {...S} strokeWidth={5} />
    {[-40, 160, 800, 1000].map((x, i) => <ellipse key={i} cx={x} cy={1180} rx={120} ry={74} fill={i % 2 ? '#6FB765' : '#7CC872'} {...S} />)}
    <rect x={-700} y={1200} width={2500} height={1200} fill="#E7C79A" /><path d="M-700 1200 L1800 1200" {...S} /><ellipse cx={540} cy={1640} rx={760} ry={230} fill="none" stroke="#fff" strokeWidth={16} opacity={0.6} /><path d="M-700 1640 L1800 1640" stroke="#fff" strokeWidth={14} opacity={0.5} />
  </g>
));
/** Sala à noite. Chão em y=1300. */
export const Sala: React.FC<{ t: number; luz: number }> = ({ t, luz }) => (
  <g>
    <rect x={-700} y={-400} width={2500} height={1720} fill="#3B3470" />
    {Array.from({ length: 26 }, (_, i) => <path key={i} d={`M${-700 + i * 100} -400 L${-700 + i * 100} 1060`} stroke="#453E80" strokeWidth={34} opacity={0.7} />)}
    <rect x={-700} y={1050} width={2500} height={260} fill="#2E2860" /><path d="M-700 1050 L1800 1050" {...S} />
    <g transform="translate(70 240)"><rect width={330} height={470} rx={12} fill="#12102E" {...S} strokeWidth={10} />{[[60, 70], [140, 150], [250, 60], [280, 210], [90, 250], [200, 300]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={4 + (i % 3)} fill="#FFF6C2" opacity={0.6 + osc(t, 0.7, 0.4, i * 0.3)} />)}<circle cx={236} cy={120} r={44} fill="#FFF6D5" /><circle cx={218} cy={108} r={40} fill="#12102E" />{[20, 90, 170, 250].map((x, i) => <g key={i}><rect x={x} y={470 - 90 - (i % 2) * 60} width={64} height={86 + (i % 2) * 60} fill="#221D4D" /><rect x={x + 14} y={400 - (i % 2) * 50} width={14} height={18} fill="#FFD36B" /></g>)}<path d="M165 0 L165 470 M0 235 L330 235" {...S} strokeWidth={9} /><path d="M-30 -20 C20 160 10 330 -40 500 L70 500 C90 330 100 150 110 -20 Z M360 -20 C310 160 320 330 370 500 L260 500 C240 330 230 150 220 -20 Z" fill="#6A2F6E" {...S} /></g>
    <g transform="translate(560 330)"><rect width={150} height={180} fill="#FFE6B8" {...S} /><rect x={16} y={16} width={118} height={148} fill="#7FB4DC" {...S} strokeWidth={5} /><circle cx={54} cy={84} r={22} fill="#F6C9A0" {...S} strokeWidth={4} /><circle cx={98} cy={92} r={18} fill="#F6C9A0" {...S} strokeWidth={4} /><path d="M28 164 C30 116 80 116 80 164 Z" fill="#7FC8F2" {...S} strokeWidth={4} /><path d="M76 164 C80 122 122 122 122 164 Z" fill="#FFC42E" {...S} strokeWidth={4} /></g>
    <rect x={-700} y={1300} width={2500} height={1200} fill="#4C3A6E" />{[1380, 1500, 1680, 1920].map((y) => <path key={y} d={`M-700 ${y} L1800 ${y}`} stroke="#382A57" strokeWidth={6} />)}<path d="M-700 1300 L1800 1300" {...S} />
    <ellipse cx={540} cy={1660} rx={620} ry={150} fill="#7D3F78" {...S} /><ellipse cx={540} cy={1660} rx={520} ry={112} fill="none" stroke="#E08A5A" strokeWidth={14} strokeDasharray="60 34" />
    <rect x={-700} y={-400} width={2500} height={2900} fill="#8FD0FF" opacity={0.07 + luz * 0.1} />
  </g>
);
export const Sofa: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M-430 -60 L-430 0 M430 -60 L430 0" {...S} strokeWidth={34} /><rect x={-430} y={-470} width={860} height={330} rx={70} fill="#D9674E" {...S} strokeWidth={9} /><path d="M0 -460 L0 -230" {...S} strokeWidth={5} /><rect x={-440} y={-250} width={880} height={200} rx={40} fill="#E97B5E" {...S} strokeWidth={9} /><path d="M0 -246 L0 -130 M-430 -130 L430 -130" {...S} strokeWidth={5} /><rect x={-520} y={-340} width={140} height={300} rx={60} fill="#C6553E" {...S} strokeWidth={9} /><rect x={380} y={-340} width={140} height={300} rx={60} fill="#C6553E" {...S} strokeWidth={9} /></g>;
export const Relogio: React.FC<{ x: number; y: number; s?: number; seg: number }> = ({ x, y, s = 1, seg }) => <g transform={`translate(${x} ${y}) scale(${s})`}><circle r={92} fill="#F0483E" {...S} strokeWidth={9} /><circle r={72} fill="#FFFDF6" {...S} strokeWidth={5} />{Array.from({ length: 12 }, (_, i) => <path key={i} d="M0 -62 L0 -52" transform={`rotate(${i * 30})`} {...S} strokeWidth={6} />)}<path d="M0 0 L-22 -26" {...S} strokeWidth={11} /><path d="M0 0 L20 -42" {...S} strokeWidth={8} /><path d="M0 12 L0 -56" transform={`rotate(${seg * 6})`} stroke="#F0483E" strokeWidth={6} strokeLinecap="round" /><circle r={9} fill={COR.linha} /></g>;
export const Balao: React.FC<{ x: number; y: number; s: number; t: number; lado?: number; children: React.ReactNode }> = ({ x, y, s, t, lado = -1, children }) => (s < 0.02 ? null : <g transform={`translate(${x} ${y + osc(t, 0.5, 6)}) scale(${s})`}><circle cx={lado * 60} cy={230} r={18} fill="#fff" {...S} /><circle cx={lado * 20} cy={186} r={30} fill="#fff" {...S} /><path d="M-190 60 C-270 40 -260 -80 -170 -84 C-170 -170 -50 -200 0 -146 C50 -210 180 -170 172 -84 C262 -84 268 44 186 60 C176 140 60 160 10 116 C-50 160 -170 140 -190 60 Z" fill="#fff" {...S} strokeWidth={9} />{children}</g>);
export const Calendario: React.FC<{ x: number; y: number; s?: number; ano: string; folhas: { ano: string; p: number; seed: number }[] }> = ({ x, y, s = 1, ano, folhas }) => {
  const pag = (a: string) => <g><rect x={-250} y={-210} width={500} height={520} rx={18} fill="#FFFDF6" {...S} strokeWidth={8} /><text y={-20} textAnchor="middle" fontFamily="Poppins" fontWeight={900} fontSize={176} fill={COR.linha}>{a}</text>{Array.from({ length: 21 }, (_, i) => <rect key={i} x={-206 + (i % 7) * 60} y={50 + Math.floor(i / 7) * 74} width={44} height={50} rx={8} fill={i % 7 === 0 ? '#F0A08E' : '#E9DFC8'} />)}</g>;
  return <g transform={`translate(${x} ${y}) scale(${s})`}><rect x={-262} y={-190} width={524} height={512} rx={18} fill="#D8CBB0" {...S} />{pag(ano)}<rect x={-262} y={-300} width={524} height={104} rx={22} fill="#F0483E" {...S} strokeWidth={9} />{[-170, -60, 60, 170].map((v) => <path key={v} d={`M${v} -330 L${v} -262`} {...S} strokeWidth={20} />)}{folhas.map((f, i) => { const p = f.p; if (p <= 0 || p >= 1) return null; const d = f.seed % 2 ? 1 : -1; return <g key={i} transform={`translate(${d * p * p * 1000 + Math.sin(p * 7) * 40} ${-p * 420 + p * p * 760}) rotate(${d * p * 95}) skewX(${d * Math.sin(p * 9) * 16}) scale(${1 - p * 0.25} ${1 - Math.sin(p * Math.PI) * 0.4})`}>{pag(f.ano)}</g>; })}</g>;
};
