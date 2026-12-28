import React from 'react';
import {Mao, TINTA, V, rot, add} from './base';
type Dedo = [V, V, number];
/** Mão com origem no punho, dedos apontando para +y. */
const DEDOS: Record<Exclude<Mao, 'nada'>, {palma: [number, number, number, number]; d: Dedo[]}> = {
  relax: {palma: [0, 19, 21, 23], d: [[[-11, 30], [-8, 53], 14], [[0, 32], [4, 57], 14], [[10, 30], [15, 52], 14], [[15, 12], [25, 32], 13]]},
  plana: {palma: [0, 19, 20, 23], d: [[[-12, 30], [-14, 62], 13.5], [[-3, 32], [-3, 68], 13.5], [[7, 31], [8, 64], 13.5], [[14, 14], [27, 33], 13]]},
  aberta: {palma: [0, 21, 23, 24], d: [[[-15, 30], [-30, 58], 13.5], [[-6, 36], [-11, 71], 13.5], [[4, 36], [8, 72], 13.5], [[14, 31], [27, 60], 13.5], [[18, 13], [41, 25], 14]]},
  palma: {palma: [0, 21, 24, 25], d: [[[-15, 32], [-26, 63], 14], [[-5, 37], [-8, 75], 14], [[6, 37], [10, 74], 14], [[16, 31], [27, 60], 13.5], [[-19, 14], [-42, 30], 14.5]]},
  punho: {palma: [0, 22, 24, 22], d: [[[-12, 32], [-13, 36], 15], [[-1, 35], [-1, 39], 15], [[10, 33], [11, 37], 15], [[15, 13], [6, 24], 14]]},
  cruzada: {palma: [0, 20, 22, 21], d: [[[-12, 30], [-13, 35], 15], [[-2, 33], [-3, 38], 15], [[14, 28], [2, 78], 13], [[4, 32], [19, 76], 13.5], [[16, 12], [1, 30], 13]]},
  aponta: {palma: [0, 20, 22, 21], d: [[[-10, 30], [-11, 34], 15], [[0, 32], [0, 37], 15], [[10, 28], [19, 74], 14], [[15, 10], [24, 22], 13]]},
};
export const MaoSvg: React.FC<{tipo: Mao; pele: string; sombra: string; luva?: boolean; marca?: number}> = ({tipo, pele, sombra, marca = 0}) => {
  if (tipo === 'nada') return null;
  const {palma: [px, py, rx, ry], d} = DEDOS[tipo];
  return <g strokeLinecap="round">
    <ellipse cx={px} cy={py} rx={rx + 4.6} ry={ry + 4.6} fill={TINTA} />
    {d.map(([a, b, w], i) => <line key={i} x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke={TINTA} strokeWidth={w + 9.2} />)}
    <ellipse cx={px} cy={py} rx={rx} ry={ry} fill={pele} />
    {d.map(([a, b, w], i) => <g key={i}><line x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke={pele} strokeWidth={w} /></g>)}
    {d.slice(0, tipo === 'punho' || tipo === 'aponta' ? 2 : -2).map(([a], i) => { const c = d[i + 1][0]; return <line key={'s' + i} x1={(a[0] + c[0]) / 2} y1={(a[1] + c[1]) / 2 - 2} x2={(d[i][1][0] + d[i + 1][1][0]) / 2 * .55 + (a[0] + c[0]) / 2 * .45} y2={(d[i][1][1] + d[i + 1][1][1]) / 2 * .55 + (a[1] + c[1]) / 2 * .45} stroke={TINTA} strokeWidth={2.6} opacity={.75} />; })}
    <ellipse cx={px - 5} cy={py + 4} rx={rx * .72} ry={ry * .72} fill={sombra} opacity={.22} />
    {tipo === 'palma' && <path d="M-15 24Q0 32 15 22M-10 12Q2 18 8 30" fill="none" stroke={sombra} strokeWidth={2.4} />}
    {marca > 0 && <g opacity={marca}><circle cx={0} cy={22} r={26} fill="url(#brilhoVioleta)" /><g transform="translate(0 22) scale(1.45 -1.45)"><path d="M-10 8L-12 -6L-6 0L-2 -10L-1 -2L-3 2L0 8Z M3 8L1 2L3 -2L3 -9L7 -1L13 -6L11 8Z" fill="#f2e6ff" stroke="#8a3bff" strokeWidth={1.6} strokeLinejoin="round" /></g></g>}
  </g>;
};
export const pontaMao = (punho: V, ang: number, d = 40): V => add(punho, rot([0, d], ang));
