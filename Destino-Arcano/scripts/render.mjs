// Render. Uso: node scripts/render.mjs previa|final|capa|avatar|fichas|pecas [ep01] [so=3,7,a0]
// Com abertura, os trechos dela são a0, a1… e o corpo continua em 0 a 15. "so=a" refaz só a abertura.
import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path'; import {renderMedia, renderStill, selectComposition} from '@remotion/renderer'; import {RAIZ, empacota, navegador, pastaFinal, roda, serie} from './comum.mjs';
const [modo = 'final', ep = 'ep01', faixa] = process.argv.slice(2); const EP = ep.toUpperCase(), P = pastaFinal(EP), TMP = path.join(RAIZ, '.tmp', ep); for (const d of [P, TMP]) fs.mkdirSync(d, {recursive: true});
const serveUrl = await empacota(); const base = {serveUrl, browserExecutable: navegador, logLevel: 'error'}; const comp = id => selectComposition({...base, id}); const cfg = JSON.parse(fs.readFileSync(path.join(RAIZ, `src/episodios/${ep}/config.json`), 'utf8'));
const nome = `${serie.nome.replace(/ /g, '-')}_T01${EP}_${cfg.titulo.replace(/ /g, '-')}`; const still = async (id, output) => { await renderStill({...base, composition: await comp(id), output, frame: 0}); console.log('ok', path.relative(RAIZ, output)); };
if (modo === 'capa') await still(`${EP}-capa`, path.join(P, 'capa.png'));
else if (modo === 'avatar') { await still('avatar', path.join(RAIZ, 'marca/avatar.png')); await still('avatar-nilo', path.join(RAIZ, 'marca/avatar-nilo.png')); }
else if (modo === 'pecas') for (const v of [0, 1, 2]) { await renderStill({...base, composition: await comp(`legiao-${v}`), output: path.join(RAIZ, `public/cenarios/legiao-${v}.png`), scale: .5}); }
else if (modo === 'fichas') for (const id of ['nilo', 'lia', 'ivo', 'guarda', 'rei', 'morto', 'niloCasa', 'liaCasa', 'ivoCasa', 'liaReal']) await still(`ficha-${id}`, path.join(RAIZ, 'referencias/fichas', `${id}.png`));
else {
  const c = await comp(EP), fps = c.fps, fim = (modo === 'previa' ? fps * 5 : c.durationInFrames) - 1; const lerT = d => { const f = path.join(RAIZ, 'src/episodios', ep, d, 'tempos.json'); return fs.existsSync(f) ? JSON.parse(fs.readFileSync(f, 'utf8')).quadros : 0; }; const AB = modo === 'previa' ? 0 : lerT('abertura'); const VAGAS = Math.max(1, Math.min(6, os.cpus().length));
  // Trechos independentes, cada um com o próprio navegador. "so=3,7" refaz apenas esses trechos.
  const so = faixa?.startsWith('so=') ? faixa.slice(3).split(',') : null; const divide = (de, n, PARTES, pre) => { const tam = Math.ceil(n / PARTES); return Array.from({length: PARTES}, (_, k) => ({k: pre + k, a: de + k * tam, b: de + Math.min(n, (k + 1) * tam) - 1, arq: path.join(TMP, `${modo}-${pre}${String(k).padStart(2, '0')}.mp4`)})); };
  const partes = [...(AB ? divide(0, AB, 12, 'a') : []), ...divide(AB, fim + 1 - AB, modo === 'previa' ? 4 : 16, '')];
  const fila = partes.filter(p => so ? so.includes(p.k) || so.includes('a') && p.k.startsWith('a') : true), t0 = Date.now(); const trabalha = async () => { for (let p; (p = fila.shift());) { await renderMedia({...base, composition: c, codec: 'h264', pixelFormat: 'yuv420p', crf: 16, x264Preset: 'medium', imageFormat: 'jpeg', jpegQuality: 96, muted: true, frameRange: [p.a, p.b], concurrency: 1, outputLocation: p.arq, colorSpace: 'bt709'}); console.log(`trecho ${p.k} (${p.a}-${p.b}) ${((Date.now() - t0) / 1000).toFixed(0)}s`); } };
  await Promise.all(Array.from({length: VAGAS}, trabalha));
  const lista = path.join(TMP, 'lista.txt'), out = path.join(P, modo === 'previa' ? 'previa-5s.mp4' : `${nome}.mp4`); fs.writeFileSync(lista, partes.map(p => `file '${p.arq}'`).join('\n'));
  roda('ffmpeg', ['-y', '-v', 'error', '-f', 'concat', '-safe', '0', '-i', lista, '-i', path.join(RAIZ, `public/audio/${ep}/mix.m4a`), '-map', '0:v', '-map', '1:a', '-c', 'copy', '-video_track_timescale', '15360', '-t', `${(fim + 1) / fps}`, '-movflags', '+faststart', out]); console.log('pronto', path.relative(RAIZ, out));
}
process.exit(0);
