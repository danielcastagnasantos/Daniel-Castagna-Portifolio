// Acha pedaço da tela que muda por 1 a 3 quadros e volta: é o Chromium deixando de pintar um ladrilho.
// O trecho com defeito difere dos dois vizinhos, e os vizinhos são quase iguais entre si.
import {spawn} from 'node:child_process';
const L = 135, A = 240, B = 15, COL = L / B, LIN = A / B, DURA = 3; // blocos de 120 px da imagem original
const difere = (a, b) => { const s = new Float32Array(COL * LIN); for (let y = 0; y < A; y++) { const l = ((y / B) | 0) * COL; for (let x = 0; x < L; x++) s[l + ((x / B) | 0)] += Math.abs(a[y * L + x] - b[y * L + x]); } return s.map(v => v / (B * B)); };
export const pisca = (arq, {razao = 5, dif = 10, blocos = 3} = {}) => new Promise((ok, erro) => {
  const p = spawn('ffmpeg', ['-v', 'error', '-i', arq, '-an', '-vf', `scale=${L}:${A}:flags=area,format=gray`, '-f', 'rawvideo', '-']); const tam = L * A; let resto = Buffer.alloc(0), n = 0; const quadros = [], saltos = [], achados = [];
  const chega = f => {
    if (quadros.length) saltos.push(difere(quadros.at(-1), f)); quadros.push(Buffer.from(f)); if (quadros.length > DURA + 2) { quadros.shift(); saltos.shift(); }
    for (let k = 1; k <= DURA && quadros.length >= k + 2; k++) { const entra = saltos.at(-1 - k), sai = saltos.at(-1), volta = difere(quadros.at(-2 - k), quadros.at(-1)); let c = 0, pior = 0; for (let i = 0; i < volta.length; i++) { const m = Math.min(entra[i], sai[i]); if (m > dif && m / (volta[i] + 1.5) > razao) { c++; pior = Math.max(pior, m); } } if (c >= blocos) { achados.push({quadro: n - k, dura: k, blocos: c, pior: +pior.toFixed(1)}); break; } }
    n++; };
  p.stdout.on('data', c => { const b = resto.length ? Buffer.concat([resto, c]) : c; let i = 0; for (; i + tam <= b.length; i += tam) chega(b.subarray(i, i + tam)); resto = Buffer.from(b.subarray(i)); }); p.on('error', erro); p.on('close', c => c ? erro(new Error(`ffmpeg saiu com ${c}`)) : ok(achados)); });
if (process.argv[1]?.endsWith('pisca.mjs')) for (const a of process.argv.slice(2)) { const r = await pisca(a); console.log(a.split('/').pop(), r.length, r.slice(0, 10).map(x => `q${x.quadro}+${x.dura}(${x.blocos}b ${x.pior})`).join(' ')); }
