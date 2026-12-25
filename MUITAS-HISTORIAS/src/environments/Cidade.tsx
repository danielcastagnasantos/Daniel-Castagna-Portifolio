import React, { memo } from 'react';
import { A, COR, L } from '../config/tema';
import { osc, rand, ruido } from '../animations/anim';

const S = { stroke: COR.linha, strokeWidth: 6, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const };
export const Nuvem: React.FC<{ x: number; y: number; s: number; cor?: string; sombra?: string }> = ({ x, y, s, cor = '#fff', sombra = '#D5E6F7' }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M-130 40 C-190 36 -186 -30 -128 -32 C-124 -84 -50 -100 -20 -62 C10 -104 92 -88 92 -32 C150 -34 164 36 108 40 Z" fill={cor} {...S} strokeWidth={5} strokeOpacity={0.55} /><path d="M-130 38 C-90 22 70 22 108 38 Z" fill={sombra} /></g>
);
/** k: 0 = dia, 1 = céu tomado pela gravidade roxa */
export const Ceu: React.FC<{ t: number; k?: number; noite?: boolean }> = ({ t, k = 0, noite }) => (
  <g>
    <defs>
      <linearGradient id="ceuD" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3FA9F5" /><stop offset="0.45" stopColor="#9BDCFA" /><stop offset="0.72" stopColor="#FFEFC2" /></linearGradient>
      <linearGradient id="ceuG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1E1140" /><stop offset="0.4" stopColor="#4B2390" /><stop offset="0.7" stopColor="#B25AC9" /></linearGradient>
      <linearGradient id="ceuN" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0F0D2B" /><stop offset="0.7" stopColor="#3A2D74" /></linearGradient>
      <radialGradient id="sol"><stop offset="0" stopColor="#FFF9D9" /><stop offset="0.3" stopColor="#FFE58A" stopOpacity={0.8} /><stop offset="1" stopColor="#FFE58A" stopOpacity={0} /></radialGradient>
    </defs>
    <rect x={-700} y={-900} width={L + 1400} height={A + 1400} fill={noite ? 'url(#ceuN)' : 'url(#ceuD)'} />
    {!noite && <circle cx={850} cy={330} r={420} fill="url(#sol)" opacity={1 - k} />}
    {k > 0 && <rect x={-700} y={-900} width={L + 1400} height={A + 1400} fill="url(#ceuG)" opacity={k} />}
    {!noite && [[80, 210, 1], [640, 130, 1.25], [1080, 330, 0.8], [330, 420, 0.7], [-160, 380, 1.1]].map(([x, y, s], i) => <Nuvem key={i} x={x + t * (7 + i * 3)} y={y - k * 30} s={s} cor={k > 0.5 ? '#7C4CB8' : '#fff'} sombra={k > 0.5 ? '#54308C' : '#D5E6F7'} />)}
    {!noite && k < 0.5 && [[260, 300], [330, 330], [820, 520]].map(([x, y], i) => <path key={i} d={`M${x + t * 26 - 24} ${y + osc(t, 2, 6, i * 0.3)} q12 -14 24 0 q12 -14 24 0`} fill="none" stroke={COR.linha} strokeWidth={5} strokeLinecap="round" />)}
  </g>
);
const PAL = ['#F48C7F', '#FFC971', '#7FD1C7', '#B79CF0', '#F7A9C4', '#8FC1F5', '#F6E3A6', '#A7DB8D'];
const TOLDO = ['#E5484D', '#2FA38A', '#7A3FF2', '#F08A24'];
/** Fileira de prédios procedural. Cada semente gera uma rua diferente. */
export const Predios: React.FC<{ seed?: number; y: number; n?: number; w?: number; hMin?: number; hMax?: number; clara?: number; lojas?: boolean; x0?: number; noite?: boolean }> = memo(({ seed = 1, y, n = 8, w = 230, hMin = 420, hMax = 760, clara = 0, lojas, x0 = -260, noite }) => {
  let x = x0;
  return (
    <g>
      {Array.from({ length: n }, (_, i) => {
        const r = (k: number) => rand(seed * 13.7 + i * 5.3 + k);
        const pw = w * (0.8 + r(1) * 0.45), h = hMin + r(2) * (hMax - hMin), cor = PAL[Math.floor(r(3) * PAL.length + i * 3) % PAL.length];
        const px = x; x += pw - 3;
        const cols = Math.max(2, Math.round(pw / 78)), lin = Math.floor((h - (lojas ? 210 : 60)) / 104);
        const jw = 38, gap = (pw - cols * jw) / (cols + 1);
        const tipo = Math.floor(r(4) * 4);
        return (
          <g key={i} transform={`translate(${px} ${y - h})`}>
            {tipo === 0 && <path d={`M-10 6 L${pw / 2} -76 L${pw + 10} 6 Z`} fill="#D9674E" {...S} />}
            {tipo === 1 && <g><rect x={pw * 0.3} y={-62} width={pw * 0.4} height={62} fill="#5F8FC9" {...S} /><rect x={pw * 0.26} y={-74} width={pw * 0.48} height={18} rx={6} fill="#4A74AB" {...S} /></g>}
            {tipo === 2 && <path d={`M0 4 L0 -34 L${pw * 0.3} -34 L${pw * 0.3} -62 L${pw * 0.7} -62 L${pw * 0.7} -34 L${pw} -34 L${pw} 4 Z`} fill={cor} {...S} />}
            {tipo === 3 && <path d={`M${pw * 0.7} 0 L${pw * 0.7} -92 M${pw * 0.7 - 24} -78 L${pw * 0.7 + 24} -78 M${pw * 0.7 - 17} -58 L${pw * 0.7 + 17} -58`} fill="none" {...S} />}
            <rect width={pw} height={h + 20} fill={cor} {...S} />
            <rect x={pw * 0.8} width={pw * 0.2} height={h} fill={COR.linha} opacity={0.12} />
            <rect x={3} y={0} width={pw - 6} height={18} fill="#fff" opacity={0.35} />
            {Array.from({ length: Math.max(0, lin) }, (_, a) => Array.from({ length: cols }, (_, b) => {
              const jx = gap + b * (jw + gap), jy = 46 + a * 104, k = r(20 + a * 7 + b), ac = noite ? k > 0.55 : k > 0.93;
              return <g key={`${a}-${b}`}><rect x={jx} y={jy} width={jw} height={58} rx={r(5) > 0.5 ? 18 : 4} fill={ac ? '#FFE69A' : noite ? '#2B2658' : '#5E7FB8'} {...S} strokeWidth={5} />{!noite && <path d={`M${jx + 8} ${jy + 40} L${jx + 28} ${jy + 12}`} stroke="#fff" strokeOpacity={0.5} strokeWidth={6} strokeLinecap="round" />}<path d={`M${jx} ${jy + 30} L${jx + jw} ${jy + 30}`} stroke={COR.linha} strokeWidth={4} />{k > 0.62 && k < 0.8 && <g><rect x={jx - 7} y={jy + 56} width={jw + 14} height={16} rx={4} fill="#B5683F" {...S} strokeWidth={4} />{[0, 1, 2].map((q) => <circle key={q} cx={jx + 3 + q * 16} cy={jy + 52} r={9} fill={['#F0483E', '#FFC933', '#F77FB2'][q]} />)}</g>}</g>;
            }))}
            {lojas && <g transform={`translate(0 ${h - 172})`}><rect x={12} y={52} width={pw - 24} height={122} fill="#FFF1D6" {...S} /><rect x={24} y={78} width={pw * 0.42} height={74} fill={noite ? '#FFE69A' : '#A9DDF2'} {...S} strokeWidth={5} /><path d={`M${34} 140 L${70} 92`} stroke="#fff" strokeWidth={9} strokeOpacity={0.7} strokeLinecap="round" /><rect x={pw * 0.62} y={74} width={pw * 0.24} height={100} rx={8} fill={TOLDO[(i + seed) % 4]} {...S} strokeWidth={5} /><circle cx={pw * 0.81} cy={126} r={5} fill="#FFE69A" />{Array.from({ length: 6 }, (_, q) => <path key={q} d={`M${(q * pw) / 6} 22 L${((q + 1) * pw) / 6} 22 L${((q + 1) * pw) / 6} 64 a${pw / 12} 17 0 0 1 ${-pw / 6} 0 Z`} fill={q % 2 ? '#fff' : TOLDO[(i + seed) % 4]} {...S} strokeWidth={5} />)}</g>}
          </g>
        );
      })}
      {clara > 0 && <rect x={x0 - 300} y={y - hMax - 200} width={n * w * 1.5 + 600} height={hMax + 240} fill="#BFE4FA" opacity={0} />}
    </g>
  );
});
/** Morros ao fundo */
export const Morros: React.FC<{ y: number; c1?: string; c2?: string }> = memo(({ y, c1 = '#8CCBB4', c2 = '#6FB79D' }) => (
  <g><path d={`M-400 ${y} C-260 ${y - 280} -120 ${y - 330} 40 ${y - 180} C120 ${y - 420} 240 ${y - 470} 330 ${y - 200} C480 ${y - 320} 640 ${y - 260} 760 ${y - 140} C860 ${y - 340} 1040 ${y - 360} 1160 ${y - 120} C1300 ${y - 220} 1420 ${y - 160} 1500 ${y} Z`} fill={c1} /><path d={`M-400 ${y} C-200 ${y - 180} 0 ${y - 160} 180 ${y - 80} C360 ${y - 230} 560 ${y - 190} 720 ${y - 70} C900 ${y - 190} 1180 ${y - 170} 1500 ${y} Z`} fill={c2} /></g>
));
/** Calçadão em ondas, com perspectiva */
export const Calcadao: React.FC<{ y: number; c1?: string; c2?: string }> = memo(({ y, c1 = '#F3E3C3', c2 = '#CDB5A6' }) => {
  const faixas: React.ReactNode[] = [];
  let yy = y + 26, h = 15, i = 0;
  while (yy < 2700) {
    const amp = h * 0.62, l = h * 7.4; let d = `M-900 ${yy}`; let x = -900 - (i % 2) * l * 0.5; d = `M${x} ${yy}`;
    while (x < 2000) { d += ` q${l / 4} ${-amp * 2} ${l / 2} 0 q${l / 4} ${amp * 2} ${l / 2} 0`; x += l; }
    let v = x; d += ` l0 ${h}`; while (v > -900 - l) { d += ` q${-l / 4} ${amp * 2} ${-l / 2} 0 q${-l / 4} ${-amp * 2} ${-l / 2} 0`; v -= l; }
    faixas.push(<path key={i} d={d + 'Z'} fill={c2} opacity={0.62} />);
    yy += h * 2.5; h *= 1.27; i++;
  }
  return <g><rect x={-900} y={y} width={2900} height={1800} fill={c1} />{faixas}<rect x={-900} y={y - 6} width={2900} height={26} fill="#B9A79C" {...S} /></g>;
});
export const Rua: React.FC<{ y: number; h?: number; cor?: string }> = memo(({ y, h = 260, cor = '#6E6A86' }) => (
  <g><rect x={-900} y={y} width={2900} height={h} fill={cor} /><path d={`M-900 ${y} L2000 ${y} M-900 ${y + h} L2000 ${y + h}`} {...S} />{Array.from({ length: 13 }, (_, i) => <rect key={i} x={-880 + i * 230} y={y + h / 2 - 8} width={120} height={16} rx={6} fill="#FFE08A" />)}</g>
));
export const Bandeirinhas: React.FC<{ y: number; t: number; seed?: number }> = ({ y, t, seed = 1 }) => {
  const cs = ['#F0483E', '#FFC933', '#3FC1C9', '#7A3FF2', '#4FBF67'];
  const py = (x: number) => y + Math.sin(((x + 200) / 740) * Math.PI) ** 2 * 60 + osc(t, 0.4, 4, x / 900);
  return <g><path d={`M-60 ${py(-60)} ${Array.from({ length: 25 }, (_, i) => `L${-60 + i * 50} ${py(-60 + i * 50)}`).join(' ')}`} fill="none" {...S} strokeWidth={4} />{Array.from({ length: 24 }, (_, i) => { const x = -40 + i * 50; return <path key={i} d="M-17 0 L17 0 L17 40 L0 26 L-17 40 Z" transform={`translate(${x} ${py(x)}) rotate(${ruido(t * 1.2, i + seed) * 12})`} fill={cs[(i + seed) % 5]} {...S} strokeWidth={4} />; })}</g>;
};
