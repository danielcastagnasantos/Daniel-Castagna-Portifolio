// Porta de pedra do túnel: esquenta, abre um buraco e escorre. Tudo em metros sobre o plano da porta, então serve a qualquer câmera.
import React from 'react';
import {Cam, projeta} from '../cenarios/camera';
import {Fundo} from '../mundo';
import {TINTA, V, clamp, lerp, n2, passo, semente} from '../rig/base';
import {Fogo} from './efeitos';
const S = {mixBlendMode: 'screen' as const};
export const TZ = 4.6;
const px = (cam: Cam, z: number) => (x: number, y: number): V => { const q = projeta(cam, [x, y, z]); return [q.x, q.y]; };
const linha = (v: V[]) => 'M' + v.map(p => `${n2(p[0])} ${n2(p[1])}`).join('L');
/** contorno do vão em pixels */
export const vao = (cam: Cam, z = TZ, w = .62): V[] => { const f = px(cam, z), o: V[] = [f(-w, 0), f(-w, 1.35)]; for (let a = 1; a < 16; a++) o.push(f(-Math.cos(a / 16 * Math.PI) * w, 1.35 + Math.sin(a / 16 * Math.PI) * w)); o.push(f(w, 1.35), f(w, 0)); return o; };
export const vaoD = (cam: Cam, z = TZ) => linha(vao(cam, z)) + 'Z';
const PINGOS = [[-.44, .34], [-.27, .16], [-.08, .46], [.10, .20], [.26, .52], [.43, .26]];
/** buraco derretido, r de 0 a 1; as línguas de pedra mole pendem do alto */
const furo = (r: number, t: number): V[] => Array.from({length: 96}, (_, i) => { const a = i / 96 * Math.PI * 2, n = 1 + .06 * Math.sin(a * 5 + 1.3) + .045 * Math.sin(a * 9 + t * .7) + .03 * Math.sin(a * 14 + 2); const x = .69 * r * Math.cos(a) * n; let y = .93 + 1.13 * r * Math.sin(a) * n; if (Math.sin(a) > .1) for (const [xj, l] of PINGOS) y -= l * r * (.8 + .2 * Math.sin(t * 1.3 + xj * 9)) * Math.exp(-(((x - xj * r) / (.05 * (.5 + r * .5))) ** 2)); return [x, Math.max(y, -.02)]; });
/** calor 0..1: vermelho e depois laranja; buraco 0..1; imagem = cenário com a porta fechada nesta mesma câmera */
export const Porta: React.FC<{cam: Cam; t: number; calor: number; buraco?: number; imagem?: string; uid?: string}> = ({cam, t, calor, buraco = 0, imagem, uid = 'pq'}) => { const z = TZ + .14, f = px(cam, z), F = furo(buraco, t); const arco = vaoD(cam), h = linha(F.map(p => f(p[0], p[1]))) + 'Z'; const laje = vaoD(cam, z) + (buraco > 0 ? h : ''); const c = f(0, .95), m = projeta(cam, [0, .95, z]).m; const pisca = 1 + .05 * Math.sin(t * 11) + .03 * Math.sin(t * 23); const la = passo(calor, .35, 1); const veio = (a: V, b: V) => linha([f(...a), f(...b)]);
  return <g><defs><clipPath id={uid + 'a'}><path d={arco} /></clipPath><clipPath id={uid + 'l'}><path d={laje} clipRule="evenodd" /></clipPath><radialGradient id={uid + 'g'} gradientUnits="userSpaceOnUse" cx={n2(c[0])} cy={n2(c[1])} r={n2(m * 1.15)}><stop offset="0" stopColor="#fff0a8" stopOpacity={la} /><stop offset={.25} stopColor="#ffb23c" stopOpacity={.35 + .6 * la} /><stop offset={.6} stopColor="#ff4a1a" stopOpacity={.85} /><stop offset="1" stopColor="#8a0f0a" stopOpacity={.75} /></radialGradient></defs>
    <g clipPath={`url(#${uid}a)`}><g clipPath={`url(#${uid}l)`}>{imagem ? <Fundo nome={imagem} /> : <path d={vaoD(cam, z)} fill="#2a3046" />}<path d={vaoD(cam, z)} fill={`url(#${uid}g)`} opacity={clamp(calor * 1.25 * pisca, 0, 1)} />
      {calor > .15 && <g fill="none" stroke="#ffd98a" strokeWidth={m * .018} strokeLinecap="round" opacity={passo(calor, .15, .7)} style={S}><path d={veio([0, 0], [0, 1.97])} /><path d={veio([-.62, .5], [.62, .5])} /><path d={veio([-.62, 1.54], [.62, 1.54])} /></g>}</g>
      {buraco > 0 && <g fill="none" strokeLinejoin="round"><path d={h} stroke="#ff6a1a" strokeWidth={m * .16} opacity={.55} style={S} /><path d={h} stroke={TINTA} strokeWidth={m * .06} /><path d={h} stroke="#ff8a22" strokeWidth={m * .044} /><path d={h} stroke="#ffe59a" strokeWidth={m * .02} /></g>}
      {buraco > .08 && PINGOS.map(([xj, l], i) => { const u = (t * (.55 + semente(i) * .3) + semente(i + 7)) % 1; const y0 = .93 + 1.02 * buraco - l * buraco; const y = lerp(y0, 0, u * u); const q = f(xj * buraco, Math.max(0, y)); return <ellipse key={i} cx={n2(q[0])} cy={n2(q[1])} rx={m * .026} ry={m * (.034 + .05 * u)} fill="#ffc04a" stroke="#d8420f" strokeWidth={m * .012} opacity={u > .96 ? 0 : 1} />; })}</g></g>; };
/** luz e poça de pedra mole no chão, na frente da porta */
export const Poca: React.FC<{cam: Cam; t: number; u: number}> = ({cam, t, u}) => { if (u <= 0) return null; const q = projeta(cam, [0, 0, TZ - .12]), r = projeta(cam, [0, 0, TZ - .62]); const ry = Math.max(6, (r.y - q.y) * .62) * u, rx = q.m * .74 * u; return <g><ellipse cx={q.x} cy={q.y + ry * .5} rx={rx * 1.7} ry={ry * 2.6} fill="url(#gTocha)" opacity={.9} style={S} /><ellipse cx={q.x} cy={q.y + ry * .45} rx={rx} ry={ry} fill="#c93a10" stroke={TINTA} strokeWidth={5} /><ellipse cx={q.x} cy={q.y + ry * .4} rx={rx * .84} ry={ry * .72} fill="#ff9a2a" /><ellipse cx={q.x - rx * .1} cy={q.y + ry * .34} rx={rx * .5} ry={ry * .36} fill="#ffe08a" />{[-.62, .55, .9, -.95].map((k, i) => <Fogo key={i} x={q.x + rx * k} y={q.y + ry * .5} k={q.m * (.16 + .08 * semente(i + 2)) * u} t={t} s={i + 11} brilho={.35} />)}</g>; };
