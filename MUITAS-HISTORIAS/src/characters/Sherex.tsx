import React from 'react';
import { COR } from '../config/tema';
import { clamp, mix, osc, P2, pisca, ruido } from '../animations/anim';
/** Sherex: bicho de sombra com boca de pasta e dentes de janelinha. Origem = chão, meio do corpo. Em s=1 tem ~640 × 720. */
const S = { stroke: '#0E0822', strokeWidth: 9, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const };
const SOMBRA = '#1C1238', SOMBRA2 = '#34235E', PASTA = '#FFC02E', PASTA2 = '#E0901A', BRILHO = '#FFF3B0';
/** Olho em forma de janelinha: é assim que ele aparece em cima do armário. */
export const OlhoJanela: React.FC<{ x: number; y: number; s?: number; ab?: number; rot?: number; o?: number }> = ({ x, y, s = 1, ab = 1, rot = 0, o = 1 }) => { const h = Math.max(4, 74 * ab); return <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} opacity={o}><rect x={-56} y={-h / 2 - 18} width={112} height={h + 36} rx={26} fill={BRILHO} opacity={0.14} /><rect x={-38} y={-h / 2} width={76} height={h} rx={9} fill={BRILHO} />{ab > 0.3 && <path d={`M0 ${-h / 2} V${h / 2} M-38 0 H38`} stroke={SOMBRA} strokeWidth={8} />}</g>; };
const Dente: React.FC<{ x: number; y: number; h: number; w?: number; rot?: number }> = ({ x, y, h, w = 54, rot = 0 }) => <g transform={`translate(${x} ${y}) rotate(${rot})`}><rect x={-w / 2} y={0} width={w} height={h} rx={6} fill="#EAF6FF" stroke="#0E0822" strokeWidth={5} /><rect x={-w / 2} y={0} width={w} height={Math.min(14, h * 0.3)} rx={5} fill="#5AA9FF" stroke="#0E0822" strokeWidth={4} /><circle cx={w / 2 - 10} cy={7} r={3} fill="#fff" /></g>;
export interface PropsSherex { T: number; x?: number; y?: number; s?: number; sy?: number; rot?: number; boca?: number; lingua?: number; olhar?: P2; ab?: number; babador?: boolean; maoE?: P2; maoD?: P2; itemE?: React.ReactNode; itemD?: React.ReactNode; o?: number; opaco?: number; mastiga?: number; seed?: number; feliz?: boolean; dentroDaBoca?: React.ReactNode }
export const Sherex: React.FC<PropsSherex> = ({ T, x = 0, y = 0, s = 1, sy = 1, rot = 0, boca = 0, lingua = 0, olhar = [0, 0], ab = 1, babador, maoE, maoD, itemE, itemD, o = 1, opaco = 1, mastiga = 0, seed = 0, feliz, dentroDaBoca }) => {
  const ch = mastiga ? osc(T, 4.6, 1, seed) * mastiga : 0; const B = Math.max(0, boca * 190 + 14 + ch * 12); const w = (k: number, a: number) => osc(T, 0.7 + (k % 3) * 0.23, a, k * 0.31 + seed); const pi = pisca(T, 63 + seed) * ab;
  const topo = -590 - boca * 90 + ch * 8; const n = 18, a0 = Math.PI * 0.72, a1 = Math.PI * 2.28;
  // contorno peludo que ondula como fumaça
  const pts: P2[] = []; for (let i = 0; i <= n; i++) { const a = a0 + ((a1 - a0) * i) / n; const cima = Math.sin(a) < 0; const f = i % 2 ? 1.07 : 0.97; pts.push([Math.cos(a) * (312 + ch * 6) * f + w(i, 6), -270 + Math.sin(a) * (cima ? -topo - 270 : 300) * f + w(i + 5, 5)]); }
  let corpo = `M${pts[0]}`; for (let i = 1; i < pts.length; i++) { const a = pts[i - 1], b = pts[i]; const mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2, dx = mx, dy = my + 270, l = Math.hypot(dx, dy) || 1; corpo += ` Q${mx + (dx / l) * 26} ${my + (dy / l) * 26} ${b}`; } corpo += ' Q0 26 ' + pts[0] + ' Z';
  const yb = -330; // linha da boca
  const braco = (l: number, m: P2, item?: React.ReactNode) => { const a: P2 = [l * 250, -220]; const c: P2 = [(a[0] + m[0]) / 2 + l * 80, (a[1] + m[1]) / 2 + 40]; const d = `M${a} Q${c} ${m}`; return <g key={l}><path d={d} fill="none" stroke="#0E0822" strokeWidth={74} strokeLinecap="round" /><path d={d} fill="none" stroke={SOMBRA2} strokeWidth={56} strokeLinecap="round" />{item && <g transform={`translate(${m})`}>{item}</g>}<g transform={`translate(${m})`}>{[-26, 0, 26].map((k) => <circle key={k} cx={k} cy={-Math.abs(k) * 0.12} r={22} fill={SOMBRA2} stroke="#0E0822" strokeWidth={7} />)}</g></g>; };
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s} ${s * sy})`} opacity={o}>
      <ellipse cy={6} rx={330} ry={30} fill="#0E0822" opacity={0.3 * opaco} />
      {[-1, 1].map((l) => <path key={`pe${l}`} d={`M${l * 60} 4 C${l * 50} -60 ${l * 200} -60 ${l * 196} 4 Z`} fill={SOMBRA2} {...S} opacity={opaco} />)}
      <path d={corpo} fill={SOMBRA} fillOpacity={opaco} {...S} strokeOpacity={opaco} /><path d={`M-268 -200 C-276 -330 -210 -460 -90 -530`} fill="none" stroke={SOMBRA2} strokeOpacity={opaco} strokeWidth={26} strokeLinecap="round" />
      {opaco > 0.35 && <g opacity={clamp((opaco - 0.35) * 2)}>
        {/* fundo da pasta (maxilar de cima), com a aba */}
        <path d={`M-236 ${yb + 10} V${yb - 66 - B * 0.42} Q-236 ${yb - 92 - B * 0.42} -210 ${yb - 92 - B * 0.42} H-96 L-66 ${yb - 60 - B * 0.42} H210 Q236 ${yb - 60 - B * 0.42} 236 ${yb - 36 - B * 0.42} V${yb + 10} Z`} fill={PASTA2} {...S} />
        <path d={`M-214 ${yb - 30 - B * 0.4} H214 L206 ${yb + B * 0.66} Q0 ${yb + 40 + B * 0.8} -206 ${yb + B * 0.66} Z`} fill="#3A0D2E" {...S} strokeWidth={7} />
        {dentroDaBoca}
        {[-170, -102, -34, 34, 102, 170].map((k, i) => <Dente key={i} x={k} y={yb - 34 - B * 0.4} h={42 + (i % 2) * 12} rot={k * 0.02} />)}
        {/* frente da pasta (maxilar de baixo) */}
        <g transform={`translate(0 ${B * 0.62})`}>{[-136, -68, 0, 68, 136].map((k, i) => <Dente key={i} x={k} y={yb - 16} h={40} w={50} />)}<path d={`M-246 ${yb + 6} H246 L${222 - boca * 14} ${yb + 158 - B * 0.12} Q218 ${yb + 176} 196 ${yb + 176 - B * 0.12} H-196 Q-218 ${yb + 176} ${-222 + boca * 14} ${yb + 158 - B * 0.12} Z`} fill={PASTA} {...S} /><path d={`M-214 ${yb + 26} H150`} stroke="#fff" strokeOpacity={0.6} strokeWidth={9} strokeLinecap="round" /></g>
        {lingua > 0 && <path d={`M-70 ${yb + B * 0.3} C-60 ${yb + 60 + lingua * 80} ${-20 + w(2, 20)} ${yb + 120 + lingua * 220} ${40 + w(3, 26)} ${yb + 90 + lingua * 260} C${70 + w(3, 20)} ${yb + 60 + lingua * 180} 66 ${yb + 60} 70 ${yb + B * 0.3} Z`} fill="#0E0822" stroke="#5B3A9E" strokeWidth={9} />}
      </g>}
      {[-1, 1].map((l) => <g key={l}><OlhoJanela x={l * 92 + olhar[0] * 16} y={topo + 96 + olhar[1] * 12} s={1} ab={(feliz ? 0.45 : 1) * pi} rot={l * (feliz ? -6 : 5)} o={Math.max(0.75, opaco)} /></g>)}
      {babador && <g transform={`translate(0 ${mix(0, 60, boca)})`}><path d={`M-150 ${yb + 176} Q0 ${yb + 214} 150 ${yb + 176} L176 ${yb + 316} Q0 ${yb + 380} -176 ${yb + 316} Z`} fill="#fff" {...S} strokeWidth={8} />{[0, 1, 2, 3, 4, 5].map((i) => <rect key={i} x={-146 + i * 51} y={yb + 206 + (i % 2) * 40} width={36} height={32} rx={5} fill="#F0483E" opacity={0.85} />)}</g>}
      {maoE && braco(-1, maoE, itemE)}{maoD && braco(1, maoD, itemD)}
      <g>{[0, 1, 2, 3].map((i) => { const p = (T * 0.4 + i * 0.27 + seed) % 1; return <circle key={i} cx={-230 + i * 150 + ruido(T * 0.5, i) * 40} cy={topo + 40 - p * 130} r={(1 - p) * 15} fill={SOMBRA} opacity={opaco * (1 - p)} />; })}</g>
    </g>
  );
};
