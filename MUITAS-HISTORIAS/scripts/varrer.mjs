// Desenha todos os quadros fora do navegador e acusa NaN, raio negativo e quadros idênticos.
// uso: node scripts/varrer.mjs [passo=3] [EP01]
import { build } from 'esbuild'; import path from 'node:path'; import fs from 'node:fs';
fs.mkdirSync('.tmp', { recursive: true });
fs.writeFileSync('.tmp/v.tsx', `import React from 'react'; import {renderToStaticMarkup as r} from 'react-dom/server'; import {LinhaDoTempo} from '../src/transitions/LinhaDoTempo'; import {PLANOS,DURACAO} from '../src/episodes/${process.argv[3] ?? 'EP01'}/planos'; export const q=(T:number)=>r(<LinhaDoTempo planos={PLANOS} T={T}/>); export {PLANOS,DURACAO};`);
await build({ entryPoints: ['.tmp/v.tsx'], bundle: true, platform: 'node', format: 'esm', outfile: '.tmp/v.mjs', external: ['react', 'react-dom', 'react-dom/server', 'remotion'], jsx: 'automatic', logLevel: 'error' });
const m = await import(path.resolve('.tmp/v.mjs')); const passo = +(process.argv[2] ?? 3); let ant = '', rep = 0, n = 0; const ruim = new Map();
for (let f = 0; f < m.DURACAO * 60; f += passo) {
  const T = f / 60, h = m.q(T); n++; const pl = m.PLANOS.filter((p) => p.a <= T).pop().id;
  const e = h.match(/[\w-]+="[^"]*(NaN|undefined|Infinity)[^"]*"| (r|rx|ry|width|height|stroke-width)="-[^"]*"/g);
  if (e) for (const x of new Set(e)) { const k = pl + ' ' + x.slice(0, 60).replace(/-?\d+\.\d+/g, '#'); if (!ruim.has(k)) ruim.set(k, T.toFixed(2)); }
  if (h === ant && pl !== 'preto') rep++; ant = h;
}
console.log(`${n} quadros varridos · ${rep} idênticos ao anterior (fora do preto final) · ${ruim.size} problemas`); for (const [k, t] of ruim) console.log(t, k);
