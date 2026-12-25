import React from 'react';
import { staticFile } from 'remotion';
import { A, COR, L, TRACO } from '../config/tema';
import { clamp, E, eco, kf, mola, osc, ramp, rand, ruido, TAU } from '../animations/anim';

const S = { stroke: COR.linha, strokeWidth: TRACO, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const };

export const Vinheta: React.FC<{ o?: number; cor?: string; cx?: number; cy?: number; r?: number }> = ({ o = 0.42, cor = '#140C2E', cx = 0.5, cy = 0.46, r = 0.78 }) => {
  const id = `v${Math.round(cx * 100)}${Math.round(cy * 100)}${Math.round(o * 100)}${Math.round(r * 100)}${cor.slice(1)}`;
  return <g><defs><radialGradient id={id} cx={cx} cy={cy} r={r}><stop offset="0.45" stopColor={cor} stopOpacity={0} /><stop offset="1" stopColor={cor} stopOpacity={o} /></radialGradient></defs><rect width={L} height={A} fill={`url(#${id})`} /></g>;
};
export const Tinta: React.FC<{ cor: string; o: number; modo?: 'multiply' | 'screen' | 'soft-light' | 'normal' | 'color' }> = ({ cor, o, modo = 'normal' }) => (o > 0.004 ? <rect x={-20} y={-20} width={L + 40} height={A + 40} fill={cor} opacity={o} style={{ mixBlendMode: modo }} /> : null);
/** Foco de luz suave (o ponto mais claro do plano) */
export const Foco: React.FC<{ x: number; y: number; r: number; cor?: string; o?: number }> = ({ x, y, r, cor = '#FFF3C9', o = 0.5 }) => {
  const id = `fo${Math.round(x)}_${Math.round(y)}_${Math.round(r)}${cor.slice(1)}`;
  return <g><defs><radialGradient id={id}><stop offset="0" stopColor={cor} stopOpacity={o} /><stop offset="1" stopColor={cor} stopOpacity={0} /></radialGradient></defs><circle cx={x} cy={y} r={r} fill={`url(#${id})`} /></g>;
};
export const Grao: React.FC<{ f: number }> = ({ f }) => (
  <div style={{ position: 'absolute', inset: 0, backgroundImage: `url(${staticFile('props/grao.png')})`, backgroundSize: '540px 960px', backgroundPosition: `${(Math.floor(f / 5) * 137) % 540}px ${(Math.floor(f / 5) * 311) % 960}px`, opacity: 0.13 }} />
);
/** Raios radiais de impacto girando */
export const Raios: React.FC<{ t: number; c1: string; c2: string; cx?: number; cy?: number; n?: number; vel?: number; centro?: string }> = ({ t, c1, c2, cx = 540, cy = 900, n = 16, vel = 0.06, centro }) => {
  const R = 1900;
  return (
    <g>
      <rect width={L} height={A} fill={c1} />
      <g transform={`translate(${cx} ${cy}) rotate(${t * vel * 360})`}>
        {Array.from({ length: n }, (_, i) => { const a = (i / n) * TAU, b = ((i + 0.5) / n) * TAU; return <path key={i} d={`M0 0 L${Math.cos(a) * R} ${Math.sin(a) * R} L${Math.cos(b) * R} ${Math.sin(b) * R} Z`} fill={c2} />; })}
      </g>
      {centro && <Foco x={cx} y={cy} r={720} cor={centro} o={0.75} />}
    </g>
  );
};
/** Anel de energia: p 0→1 */
export const Anel: React.FC<{ x: number; y: number; p: number; r: number; cor?: string; w?: number; achat?: number }> = ({ x, y, p, r, cor = '#fff', w = 16, achat = 1 }) => {
  if (p <= 0 || p >= 1) return null;
  const q = E.out(p);
  return <g transform={`translate(${x} ${y}) scale(1 ${achat})`} fill="none"><circle r={r * q} stroke={cor} strokeWidth={w * (1 - p) + 2} opacity={(1 - p) * 0.95} /><circle r={r * q * 0.82} stroke={cor} strokeWidth={w * 0.4 * (1 - p) + 1} opacity={(1 - p) * 0.5} /><circle r={r * q} fill={cor} opacity={(1 - p) * 0.13} /></g>;
};
export const Fogo: React.FC<{ x: number; y: number; s?: number; t: number; o?: number; rot?: number }> = ({ x, y, s = 1, t, o = 1, rot = 0 }) => {
  const w = (k: number, a: number) => osc(t, 2.1 + k * 0.3, a, k * 0.37);
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s} ${s * (1 + osc(t, 3.3, 0.07))})`} opacity={o}>
      <path d={`M0 20 C-62 16 -72 -50 ${-40 + w(1, 8)} -92 C-36 -70 -26 -62 -18 -60 C${-30 + w(2, 8)} -110 ${6 + w(3, 14)} -150 ${22 + w(4, 16)} -184 C24 -140 74 -110 66 -40 C62 4 40 22 0 20 Z`} fill="#FF6A2B" {...S} strokeWidth={6} />
      <path d={`M2 14 C-36 12 -44 -34 ${-20 + w(5, 6)} -62 C-10 -48 -4 -44 0 -48 C${4 + w(6, 8)} -80 ${16 + w(7, 8)} -96 22 -112 C26 -80 48 -64 44 -26 C40 4 26 14 2 14 Z`} fill="#FFB52E" />
      <path d={`M4 8 C-16 8 -20 -18 ${-4 + w(8, 4)} -38 C6 -28 14 -40 16 -54 C28 -34 28 -12 22 0 C18 8 10 8 4 8 Z`} fill="#FFF1A8" />
    </g>
  );
};
/** Raio elétrico em zigue-zague */
export const Raio: React.FC<{ a: [number, number]; b: [number, number]; t: number; seed?: number; w?: number; cor?: string; amp?: number; o?: number }> = ({ a, b, t, seed = 1, w = 14, cor = '#8FF3FF', amp = 46, o = 1 }) => {
  const k = Math.floor(t * 20) + seed * 31, n = 9;
  const dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1;
  let d = `M${a[0]} ${a[1]}`;
  for (let i = 1; i < n; i++) { const u = i / n, r = (rand(k + i * 7.1) - 0.5) * 2 * amp; d += ` L${a[0] + dx * u - (dy / l) * r} ${a[1] + dy * u + (dx / l) * r}`; }
  d += ` L${b[0]} ${b[1]}`;
  return <g fill="none" strokeLinejoin="round" strokeLinecap="round" opacity={o}><path d={d} stroke={COR.linha} strokeWidth={w + 11} /><path d={d} stroke={cor} strokeWidth={w} /><path d={d} stroke="#fff" strokeWidth={w * 0.4} /></g>;
};
/** Nuvenzinha de "poof" */
export const Poof: React.FC<{ x: number; y: number; p: number; s?: number; cor?: string; n?: number }> = ({ x, y, p, s = 1, cor = '#fff', n = 9 }) => {
  if (p <= 0 || p >= 1) return null;
  return <g transform={`translate(${x} ${y}) scale(${s})`} opacity={1 - p * p * p}>{Array.from({ length: n }, (_, i) => { const a = (i / n) * TAU + rand(i) * 0.6, r = (60 + rand(i + 5) * 80) * E.out(p); return <circle key={i} cx={Math.cos(a) * r * 1.35} cy={Math.sin(a) * r} r={(40 + rand(i + 9) * 28) * (1 - p * 0.75)} fill={cor} {...S} strokeWidth={6 * (1 - p)} />; })}{Array.from({ length: 6 }, (_, i) => { const a = (i / 6) * TAU + 0.3, r = 120 + 130 * E.out(p); return <path key={'l' + i} d={`M${Math.cos(a) * r} ${Math.sin(a) * r} L${Math.cos(a) * (r + 46 * (1 - p))} ${Math.sin(a) * (r + 46 * (1 - p))}`} stroke={COR.amarelo} strokeWidth={13} strokeLinecap="round" />; })}</g>;
};
/** Poeira baixa de aterrissagem */
export const Poeira: React.FC<{ x: number; y: number; p: number; s?: number; cor?: string }> = ({ x, y, p, s = 1, cor = '#EADFCB' }) => {
  if (p <= 0 || p >= 1) return null;
  return <g transform={`translate(${x} ${y}) scale(${s})`} opacity={(1 - p) * 0.95}>{[-1, 1].map((l) => [0, 1, 2, 3].map((i) => <circle key={`${l}${i}`} cx={l * (60 + i * 46 + E.out(p) * (90 + i * 50))} cy={-10 - i * 6 - E.out(p) * (18 + rand(i + l) * 50)} r={(38 - i * 5) * (0.5 + E.out(p) * 0.9)} fill={cor} stroke={COR.linha} strokeOpacity={0.35} strokeWidth={5} />))}</g>;
};
export const Vapor: React.FC<{ x: number; y: number; t: number; s?: number; o?: number }> = ({ x, y, t, s = 1, o = 0.75 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} fill="none" stroke="#fff" strokeLinecap="round">
    {[-70, 0, 72].map((v, i) => { const p = (t * 0.55 + i * 0.37) % 1; return <path key={i} d={`M${v} ${-p * 150} q${28 + osc(t, 0.5, 8, i)} -34 0 -68 t0 -68`} strokeWidth={20 * (1 - p * 0.5)} opacity={Math.sin(p * Math.PI) * o} />; })}
  </g>
);
/** Texto cartoon que estoura e some */
export const Onomatopeia: React.FC<{ txt: string; x: number; y: number; t: number; t0: number; dur?: number; rot?: number; tam?: number; cor?: string }> = ({ txt, x, y, t, t0, dur = 0.7, rot = -8, tam = 120, cor = COR.amareloForte }) => {
  const u = t - t0;
  if (u < 0 || u > dur) return null;
  const s = kf(u, [[0, 0.3], [0.09, 1.22, 'out'], [0.17, 1], [dur, 1.06, 'lin']]);
  const o = kf(u, [[0, 1], [dur * 0.65, 1], [dur, 0]]);
  return <g transform={`translate(${x} ${y}) rotate(${rot + eco(u, 0, 5, 6) * 7}) scale(${s})`} opacity={o}><text textAnchor="middle" fontFamily="Poppins" fontWeight={900} fontSize={tam} fill={cor} stroke={COR.linha} strokeWidth={tam * 0.17} strokeLinejoin="round" paintOrder="stroke" letterSpacing={2}>{txt}</text></g>;
};
/** Etiqueta da marca: bloco amarelo com sombra roxa e canto dobrado */
export const Etiqueta: React.FC<{ txt: string; x: number; y: number; t: number; t0: number; rot?: number; tam?: number; cor?: string; corTxt?: string; fim?: number }> = ({ txt, x, y, t, t0, rot = -5, tam = 64, cor = COR.amareloForte, corTxt = COR.linha, fim }) => {
  if (t < t0 || (fim && t > fim + 0.15)) return null;
  const s = mola(t, t0, 3.2, 9) * (fim ? 1 - ramp(t, fim, fim + 0.15, 'in') : 1);
  const w = txt.length * tam * 0.67 + tam * 0.95, h = tam * 1.62;
  return <g transform={`translate(${x} ${y}) rotate(${rot + eco(t, t0, 3, 5) * 8}) scale(${s})`}><rect x={-w / 2 + 10} y={-h / 2 + 13} width={w} height={h} rx={h * 0.24} fill={COR.roxo} {...S} /><rect x={-w / 2} y={-h / 2} width={w} height={h} rx={h * 0.24} fill={cor} {...S} strokeWidth={8} /><path d={`M${-w / 2 + 22} ${-h / 2 + 16} L${w / 2 - 60} ${-h / 2 + 16}`} stroke="#fff" strokeOpacity={0.55} strokeWidth={8} strokeLinecap="round" /><text textAnchor="middle" y={tam * 0.36} fontFamily="Poppins" fontWeight={900} fontSize={tam} fill={corTxt}>{txt}</text></g>;
};
export const LinhasVel: React.FC<{ t: number; ang?: number; o?: number; cor?: string; n?: number }> = ({ t, ang = 0, o = 0.5, cor = '#fff', n = 16 }) => (
  <g transform={`translate(540 960) rotate(${ang})`} opacity={o}>{Array.from({ length: n }, (_, i) => { const p = (t * (2.2 + rand(i)) + rand(i + 3)) % 1; const y = (rand(i + 7) - 0.5) * 2100; return <path key={i} d={`M${1300 - p * 2900} ${y} l${220 + rand(i) * 320} 0`} stroke={cor} strokeWidth={5 + rand(i + 2) * 9} strokeLinecap="round" />; })}</g>
);
/** Partículas: modo 'sobe' (gravidade invertida) ou 'suga' (converge ao centro) */
export const Particulas: React.FC<{ t: number; modo: 'sobe' | 'suga' | 'flutua'; cor: string; n?: number; cx?: number; cy?: number; r?: number; o?: number; pedra?: boolean }> = ({ t, modo, cor, n = 26, cx = 540, cy = 960, r = 800, o = 1, pedra }) => (
  <g opacity={o}>{Array.from({ length: n }, (_, i) => {
    const v = 0.25 + rand(i) * 0.5, p = (t * v * (modo === 'suga' ? 1.9 : 0.7) + rand(i + 11)) % 1; const tam = 6 + rand(i + 4) * 15;
    let x: number, y: number, op = Math.sin(p * Math.PI);
    if (modo === 'suga') { const a = rand(i + 2) * TAU + p * 1.1, d = r * (1 - E.in(p)); x = cx + Math.cos(a) * d; y = cy + Math.sin(a) * d; op = clamp(p * 3); }
    else { x = rand(i + 2) * 1180 - 50 + ruido(t * 0.4, i) * 40; y = modo === 'sobe' ? 1900 - p * 1700 : 300 + rand(i + 8) * 1400 + ruido(t * 0.3, i + 50) * 80; }
    return pedra ? <path key={i} d="M-14 -8 L2 -16 L16 -4 L12 12 L-8 14 L-18 4 Z" transform={`translate(${x} ${y}) rotate(${t * 60 * (rand(i) - 0.5) * 3 + i * 40}) scale(${tam / 11})`} fill={cor} {...S} strokeWidth={5} opacity={clamp(op * 4)} /> : <circle key={i} cx={x} cy={y} r={tam * (modo === 'suga' ? 1 - p * 0.5 : 1)} fill={cor} opacity={op} />;
  })}</g>
);
/** Bolha de anulação (o poder do Léo): borda quase transparente com hexágonos sutis */
export const Bolha: React.FC<{ x: number; y: number; r: number; t: number; o?: number }> = ({ x, y, r, t, o = 1 }) => {
  if (r < 6) return null;
  const id = `bo${Math.round(x)}`;
  return <g transform={`translate(${x} ${y})`} opacity={o}><defs><radialGradient id={id}><stop offset="0.55" stopColor="#FFF6CF" stopOpacity={0.02} /><stop offset="0.92" stopColor="#FFE98A" stopOpacity={0.2} /><stop offset="1" stopColor="#FFF9DC" stopOpacity={0.5} /></radialGradient></defs><circle r={r} fill={`url(#${id})`} /><circle r={r} fill="none" stroke="#FFFBE6" strokeWidth={6} opacity={0.85} /><circle r={r - 14} fill="none" stroke="#FFE27A" strokeWidth={4} strokeDasharray="46 30" transform={`rotate(${t * 26})`} opacity={0.8} /><path d={`M${-r * 0.72} ${-r * 0.5} A${r * 0.88} ${r * 0.88} 0 0 1 ${-r * 0.2} ${-r * 0.85}`} fill="none" stroke="#fff" strokeWidth={13} strokeLinecap="round" opacity={0.7} /></g>;
};
export const Confete: React.FC<{ t: number; t0: number; n?: number }> = ({ t, t0, n = 34 }) => {
  const u = t - t0; if (u < 0) return null;
  const cs = ['#FFC933', '#F0483E', '#7A3FF2', '#3FC1C9', '#4FBF67'];
  return <g>{Array.from({ length: n }, (_, i) => <rect key={i} x={-9} y={-15} width={18} height={30} rx={4} fill={cs[i % 5]} transform={`translate(${rand(i) * 1080 + ruido(t, i) * 50} ${-60 - rand(i + 3) * 500 + u * (620 + rand(i + 1) * 420)}) rotate(${t * 200 * (rand(i + 2) - 0.4)}) scale(1 ${osc(t, 1.4, 1, rand(i))})`} />)}</g>;
};
