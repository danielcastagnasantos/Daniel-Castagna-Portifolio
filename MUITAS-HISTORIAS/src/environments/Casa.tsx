import React from 'react';
import { COR } from '../config/tema';
import { osc, rand } from '../animations/anim';
import { Orelha } from '../characters/Orelha';
const S = { stroke: COR.linha, strokeWidth: 7, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const };
/** Sala de dia (mesma casa do Léo). Chão y=1300. `noite` escurece e troca o céu. */
export const SalaDia: React.FC<{ t: number; tarde?: number; noite?: boolean; porta?: number; semPorta?: boolean }> = ({ t, tarde = 0, noite, porta = 0, semPorta }) => {
  const ceu = noite ? '#16123A' : tarde > 0.5 ? '#FF9E6B' : '#8FDcF6'.toUpperCase();
  return (
    <g>
      <rect x={-900} y={-500} width={2900} height={1820} fill={noite ? '#3B3470' : '#FFD9A0'} />
      {Array.from({ length: 29 }, (_, i) => <path key={i} d={`M${-900 + i * 100} -500 L${-900 + i * 100} 1060`} stroke={noite ? '#453E80' : '#FFCE86'} strokeWidth={36} opacity={0.8} />)}
      <rect x={-900} y={1050} width={2900} height={260} fill={noite ? '#2E2860' : '#C98A5E'} /><path d="M-900 1050 L2000 1050" {...S} />
      <g transform="translate(20 330)"><rect width={370} height={440} rx={12} fill={ceu} {...S} strokeWidth={11} />{noite ? <><circle cx={250} cy={120} r={44} fill="#FFF6D5" /><circle cx={230} cy={108} r={40} fill={ceu} />{[[60, 80], [120, 190], [310, 230], [180, 60]].map(([a, b], i) => <circle key={i} cx={a} cy={b} r={5} fill="#FFF6C2" opacity={0.6 + osc(t, 0.7, 0.4, i * 0.3)} />)}</> : <><circle cx={270} cy={110 + tarde * 160} r={46} fill={tarde > 0.5 ? '#FFE08A' : '#FFF3B8'} /><path d={`M${60 + osc(t, 0.1, 14)} 170 q20 -50 70 -30 q40 -30 70 10 q40 0 30 34 h-170 q-20 -4 0 -14`} fill="#fff" opacity={0.9} /></>}<path d="M0 440 L0 350 Q90 300 190 344 T370 330 L370 440 Z" fill={noite ? '#1E3A3A' : '#7CC25E'} /><path d="M185 0 L185 440 M0 220 L370 220" {...S} strokeWidth={10} /><rect width={370} height={440} rx={12} fill="none" {...S} strokeWidth={11} /><path d="M-40 -26 L410 -26" {...S} strokeWidth={14} /><path d="M-46 -20 C-30 160 -50 340 -60 480 L44 480 C40 320 70 140 78 -20 Z M416 -20 C400 160 420 340 430 480 L326 480 C330 320 300 140 292 -20 Z" fill={noite ? '#7A3FF2' : '#F2735E'} {...S} /></g>
      <g transform="translate(486 400) rotate(-2)"><rect width={210} height={240} fill="#8A5230" {...S} /><rect x={18} y={18} width={174} height={204} fill="#7FC8F2" {...S} strokeWidth={5} /><svg x={20} y={20} width={170} height={200} viewBox="-230 -640 460 541" style={{ overflow: 'hidden' }}><Orelha t={1} expr="heroi" semPisca coroa sombra={false} /></svg><text x={105} y={268} textAnchor="middle" fontFamily="Poppins" fontWeight={800} fontSize={24} fill={noite ? '#fff' : COR.linha}>DONO DA CASA</text></g>
      <rect x={-900} y={1300} width={2900} height={1200} fill={noite ? '#4C3A6E' : '#E3A871'} />{[1390, 1510, 1690, 1930].map((y) => <path key={y} d={`M-900 ${y} L2000 ${y}`} stroke={noite ? '#382A57' : '#C98A55'} strokeWidth={6} />)}<path d="M-900 1300 L2000 1300" {...S} />
      {!semPorta && <g transform="translate(870 1300)"><rect x={-170} y={-760} width={340} height={760} fill="#8A5230" {...S} strokeWidth={10} /><rect x={-140} y={-730} width={280} height={730} fill={noite ? '#16123A' : '#BDEBFA'} {...S} />{!noite && <><path d="M-140 -170 q70 -60 140 -20 t140 -10 V0 H-140 Z" fill="#8ED16F" /><circle cx={60} cy={-600} r={36} fill="#FFF3B8" /></>}<g transform={`translate(-140 0) scale(${Math.max(0.12, 1 - porta)} 1)`}><rect y={-730} width={280} height={730} fill="#4FA3A5" {...S} strokeWidth={9} /><rect x={36} y={-680} width={208} height={270} rx={12} fill="#3F8C90" {...S} strokeWidth={6} /><rect x={36} y={-340} width={208} height={280} rx={12} fill="#3F8C90" {...S} strokeWidth={6} /><circle cx={246} cy={-370} r={17} fill="#FFD93B" {...S} /></g></g>}
      <ellipse cx={520} cy={1680} rx={640} ry={140} fill={noite ? '#7D3F78' : '#58B7B0'} {...S} /><ellipse cx={520} cy={1680} rx={540} ry={106} fill="none" stroke="#FFF3D0" strokeWidth={13} strokeDasharray="60 34" />
    </g>
  );
};
/** Banheiro. Chão y=1330; banheira à direita. */
export const Banheiro: React.FC<{ t: number }> = ({ t }) => (
  <g>
    <rect x={-700} y={-400} width={2500} height={1760} fill="#BFEAF0" />
    {Array.from({ length: 26 }, (_, i) => <path key={i} d={`M${-700 + i * 100} -400 V1330`} stroke="#fff" strokeWidth={6} />)}{Array.from({ length: 18 }, (_, i) => <path key={i} d={`M-700 ${-400 + i * 100} H1800`} stroke="#fff" strokeWidth={6} />)}
    {Array.from({ length: 26 }, (_, i) => <rect key={i} x={-700 + i * 100} y={700} width={100} height={100} fill={i % 2 ? '#3FA7C9' : '#7FD0E6'} />)}
    <g transform="translate(200 440)"><circle r={136} fill="#EAFBFF" {...S} strokeWidth={14} stroke="#E0A93A" /><circle r={146} fill="none" {...S} /><path d="M-70 -50 L-20 -100 M-60 10 L40 -90" stroke="#fff" strokeWidth={14} strokeLinecap="round" /></g>
    <rect x={-700} y={1330} width={2500} height={1200} fill="#7FB8C9" />{[1420, 1540, 1720].map((y) => <path key={y} d={`M-700 ${y} H1800`} stroke="#5E9BB0" strokeWidth={6} />)}<path d="M-700 1330 H1800" {...S} />
    <g transform="translate(980 360)"><path d="M60 -500 L60 -60 Q60 -10 0 -10 L-40 -10" fill="none" stroke={COR.linha} strokeWidth={34} /><path d="M60 -500 L60 -60 Q60 -10 0 -10 L-40 -10" fill="none" stroke="#C9D3E0" strokeWidth={20} /><path d="M-110 40 Q-100 -20 -44 -24 Q10 -20 20 40 Z" fill="#C9D3E0" {...S} />{[0, 1, 2, 3].map((k) => { const p = (t * 1.1 + k * 0.25) % 1; return <path key={k} d={`M${-90 + k * 32} ${60 + p * p * 560} q-9 20 0 26 q9 -6 0 -26`} fill="#7FD0FF" {...S} strokeWidth={4} opacity={1 - p * 0.5} />; })}</g>
  </g>
);
/** Banheira (frente), para ficar na frente do cachorro. Origem = chão, centro. */
export const Banheira: React.FC<{ x: number; y: number; s?: number; t: number; parte: 'tras' | 'frente' }> = ({ x, y, s = 1, t, parte }) => <g transform={`translate(${x} ${y}) scale(${s})`}>{parte === 'tras' ? <ellipse cy={-300} rx={330} ry={52} fill="#DDF3F8" {...S} strokeWidth={9} /> : <><path d="M-250 -10 L-280 40 M250 -10 L280 40" {...S} strokeWidth={30} /><path d="M-330 -300 C-320 -90 -240 0 0 0 C240 0 320 -90 330 -300 C200 -246 -200 -246 -330 -300 Z" fill="#fff" {...S} strokeWidth={9} /><path d="M-290 -200 C-250 -60 -150 -34 0 -34" fill="none" stroke="#C9E6EE" strokeWidth={20} strokeLinecap="round" />{Array.from({ length: 13 }, (_, i) => <circle key={i} cx={-290 + i * 48} cy={-276 + Math.abs(i - 6) * -5 + 22 + osc(t, 0.6, 5, rand(i))} r={30 + rand(i) * 20} fill="#fff" {...S} strokeWidth={5} />)}<path d="M-300 -240 Q0 -190 300 -240 L300 -262 Q0 -214 -300 -262 Z" fill="#fff" /></>}</g>;
/** Embaixo da cama, visto de dentro. */
export const EmbaixoDaCama: React.FC<{ t: number; parte: 'fundo' | 'saia' }> = ({ t, parte }) => parte === 'saia' ? (
  <g>
    <path d="M-700 -500 H1800 V560 Q1700 640 1600 566 Q1480 650 1360 566 Q1240 650 1120 566 Q1000 650 880 566 Q760 650 640 566 Q520 650 400 566 Q280 650 160 566 Q40 650 -80 566 Q-200 650 -320 566 Q-440 650 -700 566 Z" fill="#7A5BD0" {...S} strokeWidth={10} /><path d="M-700 420 H1800" stroke="#9B80E6" strokeWidth={26} />
  </g>
) : (
  <g>
    <rect x={-700} y={-400} width={2500} height={1700} fill="#FFE2B8" /><rect x={-700} y={1240} width={2500} height={1300} fill="#3A2B55" /><rect x={-700} y={1240} width={2500} height={60} fill="#B98A5E" />
    <g transform="translate(150 1330)"><path d="M-80 0 C-80 -70 -10 -60 20 -40 L90 -20 L90 10 L-80 10 Z" fill="#F0705A" {...S} /></g><g transform="translate(930 1370)"><circle r={60} fill="#4FBF67" {...S} /><path d="M-56 -14 Q0 26 56 -14" fill="none" stroke="#fff" strokeWidth={9} /></g>
    {[0, 1, 2, 3].map((i) => <g key={i} transform={`translate(${300 + i * 170 + osc(t, 0.2, 20, i * 0.3)} ${1440 + (i % 2) * 60})`}><path d="M-30 0 q-20 -30 10 -34 q10 -26 34 -8 q30 0 20 30 q0 20 -30 18 q-20 10 -34 -6" fill="#B9AFD0" {...S} strokeWidth={5} /></g>)}
  </g>
);
