// D20 em 3D de verdade: icosaedro com números presos às faces, girado por matriz e projetado pela câmera do plano.
import React from 'react';
import {TINTA, V, clamp, lerp, n2} from '../rig/base';
import {COND} from '../ui/fontes';
import {Cam, projeta} from '../cenarios/camera';
export type V3 = [number, number, number]; export type M3 = [V3, V3, V3];
const F = (1 + Math.sqrt(5)) / 2, dot = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], cr = (a: V3, b: V3): V3 => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], esc = (a: V3, k: number): V3 => [a[0] * k, a[1] * k, a[2] * k], som = (a: V3, b: V3): V3 => [a[0] + b[0], a[1] + b[1], a[2] + b[2]], nz = (a: V3) => esc(a, 1 / Math.hypot(...a));
const VS: V3[] = ([[0, 1, F], [0, -1, F], [0, 1, -F], [0, -1, -F], [1, F, 0], [-1, F, 0], [1, -F, 0], [-1, -F, 0], [F, 0, 1], [-F, 0, 1], [F, 0, -1], [-F, 0, -1]] as V3[]).map(nz);
const FS: [number, number, number][] = []; const viz = (a: V3, b: V3) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]) < 1.1;
for (let i = 0; i < 12; i++) for (let j = i + 1; j < 12; j++) for (let k = j + 1; k < 12; k++) if (viz(VS[i], VS[j]) && viz(VS[j], VS[k]) && viz(VS[i], VS[k])) FS.push([i, j, k]);
const centro = (f: number[]) => esc(som(som(VS[f[0]], VS[f[1]]), VS[f[2]]), 1 / 3); const NOR = FS.map(f => nz(centro(f)));
// faces opostas somam 21, como em um dado real
const NUM: number[] = Array(20).fill(0); [20, 2, 14, 8, 17, 5, 12, 10, 18, 6].forEach(n => { const i = NUM.indexOf(0); NUM[i] = n; NUM[NOR.findIndex(q => dot(q, NOR[i]) < -.99)] = 21 - n; });
export const mul = (a: M3, b: M3): M3 => a.map(r => [0, 1, 2].map(j => r[0] * b[0][j] + r[1] * b[1][j] + r[2] * b[2][j])) as M3; const ap = (m: M3, v: V3): V3 => [dot(m[0], v), dot(m[1], v), dot(m[2], v)];
export const gira = (eixo: V3, g: number): M3 => { const [x, y, z] = nz(eixo), a = g * Math.PI / 180, c = Math.cos(a), s = Math.sin(a), t = 1 - c; return [[t * x * x + c, t * x * y - s * z, t * x * z + s * y], [t * x * y + s * z, t * y * y + c, t * y * z - s * x], [t * x * z - s * y, t * y * z + s * x, t * z * z + c]]; };
/** orientação com a face `n` virada para `nor` e o topo do número apontando para `cima` */
export const comFace = (n: number, nor: V3, cima: V3): M3 => { const i = NUM.indexOf(n), a = NOR[i], u = nz(som(VS[FS[i][0]], esc(centro(FS[i]), -1))), r = cr(a, u); const N = nz(nor), U = nz(som(cima, esc(N, -dot(cima, N)))), R = cr(N, U); return [0, 1, 2].map(k => [0, 1, 2].map(j => R[k] * r[j] + U[k] * u[j] + N[k] * a[j])) as M3; };
const cor = (h: string, k: string, t: number) => '#' + [1, 3, 5].map(i => Math.round(lerp(parseInt(h.slice(i, i + 2), 16), parseInt(k.slice(i, i + 2), 16), clamp(t))).toString(16).padStart(2, '0')).join('');
type P = {rot: M3; brilho?: number; aceso?: number; linha?: number};
/** `proj` leva um ponto do dado (raio 1) à tela; `olho` é a direção do dado até a câmera */
const Dado: React.FC<P & {proj: (v: V3) => V; olho: V3; R: number}> = ({rot, proj, olho, R, brilho = 0, aceso = 0, linha}) => { const luz = nz([-.35, .85, -.5]), E = nz(olho); const w = linha ?? Math.max(2.5, R * .045);
  const fs = FS.map((f, i) => ({i, n: ap(rot, NOR[i]), c: ap(rot, centro(f)), v: f.map(k => ap(rot, VS[k])), up: ap(rot, nz(som(VS[f[0]], esc(centro(f), -1))))})).filter(q => dot(q.n, E) > .02).sort((a, b) => dot(a.n, E) - dot(b.n, E)); const o = proj([0, 0, 0]);
  return <g>{brilho > 0 && <circle cx={n2(o[0])} cy={n2(o[1])} r={R * 3.1} fill="url(#gVioleta)" opacity={brilho} style={{mixBlendMode: 'screen'}} />}
    <g strokeLinejoin="round">{fs.map(q => <path key={'o' + q.i} d={`M${q.v.map(v => proj(v).map(n2).join(' ')).join('L')}Z`} fill={TINTA} stroke={TINTA} strokeWidth={w * 2.6} />)}
    {fs.map(q => { const l = dot(q.n, luz) * .5 + .5, on = NUM[q.i] === 20 ? aceso : 0; const c = proj(q.c), r = cr(q.n, q.up), k = .0042; const a = proj(som(q.c, esc(r, k * 10))), b = proj(som(q.c, esc(q.up, -k * 10))); const m = [(a[0] - c[0]) / 10, (a[1] - c[1]) / 10, (b[0] - c[0]) / 10, (b[1] - c[1]) / 10, c[0], c[1]].map(v => v.toFixed(4)).join(' '); const n = NUM[q.i];
      return <g key={q.i}><path d={`M${q.v.map(v => proj(v).map(n2).join(' ')).join('L')}Z`} fill={cor(cor('#2c0f66', '#a56bff', l * l * 1.15), '#fff1c2', on)} stroke={cor('#d9bcff', '#ffffff', on)} strokeWidth={w * .55} />{dot(q.n, E) > .22 && <text transform={`matrix(${m})`} textAnchor="middle" y={34} fontFamily={COND} fontWeight={800} fontSize={104} fill={on > .4 ? '#7a2bd8' : '#ffe9a8'} stroke="#1c0a3c" strokeWidth={on > .4 ? 0 : 7} style={{paintOrder: 'stroke'}} textDecoration={n === 6 || n === 9 ? 'underline' : undefined}>{n}</text>}</g>; })}</g></g>; };
/** dado no mundo, em metros */
export const D20: React.FC<P & {cam: Cam; em: V3; r: number}> = ({cam, em, r, ...p}) => <Dado {...p} R={projeta(cam, em).m * r} proj={v => { const q = projeta(cam, som(em, esc(v, r))); return [q.x, q.y]; }} olho={som(cam.cam as V3, esc(em, -1))} />;
/** dado solto na tela, em pixels */
export const D20Tela: React.FC<P & {x: number; y: number; R: number}> = ({x, y, R, ...p}) => <Dado {...p} R={R} proj={v => [x + v[0] * R, y - v[1] * R]} olho={[0, 0, -1]} />;
