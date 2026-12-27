import React from 'react';
import {Pose, TINTA, clamp} from './base';
export type Cara = {pele: string; sombra: string; luz: string; sobr: string; iris?: string; barba?: React.ReactNode; cilios?: boolean; sardas?: boolean};
const Boca: React.FC<{p: Pose}> = ({p}) => {
  const s = {stroke: TINTA, strokeWidth: 4, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const};
  if (p.fala > 0.12) { const h = 5 + p.fala * 20, w = 15 - p.fala * 2; return <g><path d={`M${-w} -2Q0 -7 ${w} -2Q${w - 1} ${h} 0 ${h}Q${-w + 1} ${h} ${-w} -2Z`} fill="#4a1519" {...s} /><path d={`M${-w + 5} 0Q0 -4 ${w - 5} 0L${w - 6} 4Q0 2 ${-w + 6} 4Z`} fill="#fff6ea" />{h > 13 && <ellipse cx={0} cy={h - 3.4} rx={w * .5} ry={3.4} fill="#c4555b" />}</g>; }
  switch (p.boca) {
    case 'sorriso': return <path d="M-19 -5Q0 13 20 -7" fill="none" {...s} />;
    case 'canto': return <path d="M-13 1Q3 6 17 -7" fill="none" {...s} />;
    case 'dentes': return <g><path d="M-18 -7Q0 -11 18 -7Q21 1 17 8Q0 12 -17 8Q-21 1 -18 -7Z" fill="#fff6ea" {...s} /><path d="M-18 1H18M-9 -8V9M0 -9V10M9 -8V9" stroke={TINTA} strokeWidth={2} opacity={.8} /></g>;
    case 'o': return <ellipse cx={1} cy={2} rx={8.5} ry={11} fill="#4a1519" {...s} />;
    case 'grito': return <g><path d="M-19 -8Q0 -14 19 -8Q22 22 0 25Q-22 22 -19 -8Z" fill="#4a1519" {...s} /><path d="M-13 -7Q0 -10 13 -7L12 -1Q0 -4 -12 -1Z" fill="#fff6ea" /><ellipse cx={0} cy={18} rx={9} ry={5} fill="#c4555b" /></g>;
    case 'riso': return <g><path d="M-24 -11Q0 -5 25 -13Q24 20 1 22Q-22 20 -24 -11Z" fill="#4a1519" {...s} /><path d="M-20 -8Q0 -2 21 -10L19 -1Q0 5 -18 0Z" fill="#fff6ea" /><ellipse cx={1} cy={15} rx={11} ry={5} fill="#c4555b" /></g>;
    case 'aberta': return <path d="M-14 -4Q0 -8 14 -4Q14 12 0 13Q-14 12 -14 -4Z" fill="#4a1519" {...s} />;
    case 'triste': return <path d="M-15 5Q0 -8 16 5" fill="none" {...s} />;
    default: return <path d="M-14 0Q1 4 15 -1" fill="none" {...s} />;
  }
};
/** Traços do rosto, separados da cabeça. Origem na base do pescoço. */
export const Rosto: React.FC<{p: Pose; c: Cara; t: number; sem?: number}> = ({p, c, t, sem = 0}) => {
  const v = p.vira, cx = 30 * v, longe = (s: number) => 1 - 0.26 * clamp(s * v); // olho do lado virado encolhe
  const ciclo = (t + 1.9 + sem * 1.7) % 3.1; const pisca = ciclo < 0.14 ? Math.abs(ciclo / 0.07 - 1) : 1;
  const ab = clamp(p.olho * pisca, 0, 1.35);
  const olho = (s: number) => { const k = longe(s), x = cx + s * (38 - 7 * Math.abs(v)); 
    if (p.aperta > .5 && p.boca === 'riso') return <path key={s} d="M-15 6Q0 -17 15 6" transform={`translate(${x} -92) scale(${k} 1)`} fill="none" stroke={TINTA} strokeWidth={7.5} strokeLinecap="round" />;
    if (p.aperta > .5) return <path key={s} d={s > 0 ? 'M12 -11L-9 0L12 10' : 'M-12 -11L9 0L-12 10'} transform={`translate(${x} -92) scale(${k} 1)`} fill="none" stroke={TINTA} strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" />;
    return <g key={s} transform={`translate(${x} -92) scale(${k} 1)`}>
      <ellipse rx={17} ry={20 * Math.max(ab, .06)} fill={TINTA} /><ellipse rx={13.8} ry={Math.max(16.6 * ab, 0)} fill="#fbf6ec" />
      {ab > .16 && <><ellipse cx={p.olhar[0] * 6.4} cy={p.olhar[1] * 7} rx={8.6} ry={Math.min(9.8, 16 * ab)} fill={c.iris ?? '#20120f'} /><ellipse cx={p.olhar[0] * 6.4} cy={p.olhar[1] * 7} rx={5} ry={Math.min(6, 15 * ab)} fill="#120a0a" /><circle cx={p.olhar[0] * 6.4 + 3} cy={p.olhar[1] * 7 - 3.4} r={2.7} fill="#fff" /></>}
      {ab < .97 && ab > .1 && <path d={`M-17 ${-15 * ab}Q0 ${-25 * ab} 17 ${-15 * ab}`} fill="none" stroke={TINTA} strokeWidth={6} strokeLinecap="round" />}
      {c.cilios && ab > .1 && <path d={`M${s * 15} ${-13 * ab}l${s * 9} -7M${s * 17} ${-6 * ab}l${s * 9} -3`} stroke={TINTA} strokeWidth={4} strokeLinecap="round" />}
    </g>; };
  const sobr = (s: number) => { const k = longe(s), x = cx + s * (40 - 7 * Math.abs(v)); return <path key={'b' + s} transform={`translate(${x} ${-131 - p.sobY * 11}) scale(${k * s} 1) rotate(${p.sob})`} d="M-20 4Q-2 -11 23 -1Q25 3 22 6Q0 -1 -17 11Q-24 9 -20 4Z" fill={c.sobr} stroke={TINTA} strokeWidth={2} />; };
  return <g>
    <ellipse cx={cx - 40} cy={-60} rx={17} ry={10} fill="#e0603f" opacity={.13} /><ellipse cx={cx + 42 * longe(1)} cy={-60} rx={15 * longe(1)} ry={10} fill="#e0603f" opacity={.13} />
    {c.sardas && [[-44, -66], [-36, -58], [-50, -56], [36, -64], [43, -57]].map(([a, b], i) => <circle key={i} cx={cx + a * (a > 0 ? longe(1) : 1)} cy={b} r={2.2} fill={c.sombra} opacity={.7} />)}
    {olho(-1)}{olho(1)}{sobr(-1)}{sobr(1)}
    <path d={`M${cx + 5 * v - 5} -66Q${cx + 10 * v} -56 ${cx + 5 * v + 6} -66`} fill="none" stroke={c.sombra} strokeWidth={4} strokeLinecap="round" />
    {c.barba}
    <g transform={`translate(${cx * .92} -40) scale(${1 - .1 * Math.abs(v)} 1)`}><Boca p={p} /></g>
    {p.choro > 0 && [-1, 1].map(s => { const k = longe(s), x = cx + s * (38 - 7 * Math.abs(v)); const f = ((t * .55 + (s > 0 ? .45 : 0)) % 1); return <g key={'c' + s} opacity={p.choro}><path d={`M${-13} ${15 * ab}Q0 ${23 * ab} 13 ${15 * ab}Q0 ${12 * ab} -13 ${15 * ab}Z`} transform={`translate(${x} -92) scale(${k} 1)`} fill="#d8f1ff" stroke="#8cc4e6" strokeWidth={1.6} /><path d={`M${x + s * 7} -74Q${x + s * 12} -60 ${x + s * 10} ${-60 + f * 26}`} fill="none" stroke="#cfeaff" strokeWidth={4.5} strokeLinecap="round" opacity={.65} /><path transform={`translate(${x + s * 10} ${-60 + f * 34}) scale(.62)`} d="M0 -13C7 -2 9 3 9 7A9 9 0 0 1 -9 7C-9 3 -7 -2 0 -13Z" fill="#d8f1ff" stroke="#6ea6c8" strokeWidth={2.5} opacity={1 - f * f} /></g>; })}
    {p.suor > 0 && [[-72, -118, 0], [cx + 66, -70, 1.1]].map(([x, y, d], i) => { const f = ((t * .9 + d) % 1.5) / 1.5; return <path key={i} opacity={p.suor * (1 - f * f)} transform={`translate(${x} ${y + f * 38}) scale(${1.05})`} d="M0 -13C7 -2 9 3 9 7A9 9 0 0 1 -9 7C-9 3 -7 -2 0 -13Z" fill="#cfeaff" stroke="#5b86a6" strokeWidth={2} />; })}
  </g>;
};
