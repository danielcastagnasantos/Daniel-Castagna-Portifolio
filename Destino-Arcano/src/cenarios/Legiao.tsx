// A legião da cripta: 234 guerreiros em fileiras; os olhos acendem do fundo da tropa para a frente.
import React from 'react';
import {camera, projeta} from './camera';
import {Fundo} from '../mundo';
import {passo, semente} from '../rig/base';
const LEG = Array.from({length: 26}, (_, l) => Array.from({length: 9}, (_, i) => ({l, i, x: -4.4 + i * 1.1 + (l % 2) * .28 - .14, z: 1.5 + l * 1.6, v: Math.floor(semente(l * 9 + i) * 3)}))).reverse();
/** k = segundos desde que os olhos começam a acender */
export const Legiao: React.FC<{t: number; k: number}> = ({t, k}) => { const cam = camera('cripta'); return <>{LEG.map((f, j) => { const l = f[0].l; const luz = passo(k, l * .055, l * .055 + .14, 'out'); return <g key={j}>{f.map(g => { const q = projeta(cam, [g.x, 0, g.z]); const h = q.m * 1.9, w = h * .46; return <Fundo key={g.i} nome={`legiao-${g.v}`} ext="png" x={q.x - w / 2} y={q.y - h * .985} w={w} h={h} estilo={{opacity: 1}} />; })}<rect x={-80} y={-80} width={1240} height={2080} fill="#0a0c26" opacity={.055} />{f.map(g => { const q = projeta(cam, [g.x, 1.45, g.z]); const r = q.m; const pisca = .86 + .14 * Math.sin(t * 3 + g.i * 2 + l); return luz > 0 && <g key={'o' + g.i} opacity={luz * pisca}><ellipse cx={q.x + r * .01} cy={q.y} rx={r * .23} ry={r * .15} fill="url(#gVioleta)" opacity={.9} />{[-.045, .062].map(o => <ellipse key={o} cx={q.x + r * o} cy={q.y} rx={Math.max(1.3, r * .02)} ry={Math.max(1.3, r * .02)} fill="#f4e6ff" />)}</g>; })}</g>; })}
  <rect x={-80} y={-80} width={1240} height={2080} fill="#8a4dff" opacity={.10 * passo(k, 0, 1.5)} style={{mixBlendMode: 'screen'}} /></>; };
