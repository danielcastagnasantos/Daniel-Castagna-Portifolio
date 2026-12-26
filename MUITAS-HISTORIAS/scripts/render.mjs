// Render em paralelo, 60 quadros reais por segundo, e junção com a mixagem.
// uso: node scripts/render.mjs [--comp EP01] [--de 0] [--ate 82.75] [--saida arquivo.mp4] [--audio mix.wav] [--crf 21]
import { bundle } from '@remotion/bundler';
import { renderMedia, selectComposition } from '@remotion/renderer';
import { execFileSync } from 'node:child_process';
import fs from 'node:fs'; import path from 'node:path';
for (const k of ['log', 'info', 'warn']) { const o = console[k]; console[k] = (...a) => (/memory|docker/i.test(String(a[0])) ? undefined : o(...a)); }
const arg = (n, d) => { const i = process.argv.indexOf('--' + n); return i < 0 ? d : process.argv[i + 1]; };
const id = arg('comp', 'EP01'), saida = arg('saida', 'videos-finalizados/EP01_Superpoderes_FINAL.mp4'), audio = arg('audio', 'assets/audio/EP01_mix.wav');
const achar = () => { if (process.env.CHROME) return process.env.CHROME; const b = '/opt/pw-browsers'; if (!fs.existsSync(b)) return undefined; const st = [b]; while (st.length) { const d = st.pop(); for (const f of fs.readdirSync(d, { withFileTypes: true })) { const p = path.join(d, f.name); if (f.isDirectory()) st.push(p); else if (/headless[_-]shell$/.test(f.name)) return p; } } };
const browserExecutable = achar();
const serveUrl = await bundle({ entryPoint: path.resolve('src/index.ts'), publicDir: path.resolve('assets') });
// o pacote copia todo o assets/ para /tmp: apaga na saída, senão o disco enche
process.on('exit', () => fs.rmSync(serveUrl, { recursive: true, force: true }));
const composition = await selectComposition({ serveUrl, id, browserExecutable });
const de = Math.round(+arg('de', 0) * composition.fps), ate = Math.min(composition.durationInFrames, Math.round(+arg('ate', 1e6) * composition.fps));
fs.mkdirSync('.tmp', { recursive: true }); fs.mkdirSync(path.dirname(saida), { recursive: true });
const mudo = path.resolve('.tmp', path.basename(saida, '.mp4') + '_mudo.mp4'); const t0 = Date.now(); let ult = 0;
// divide em partes, cada uma com navegador próprio: aproveita todos os núcleos
const N = Math.min(+arg('partes', 4), Math.ceil((ate - de) / 120)), feito = Array(N).fill(0), partes = [];
const PASSO = Math.ceil((ate - de) / N);
await Promise.all(Array.from({ length: N }, async (_, k) => {
  const a = de + k * PASSO, b = Math.min(ate, a + PASSO) - 1; partes[k] = `${mudo}.${k}.mp4`;
  await renderMedia({ serveUrl, composition, codec: 'h264', outputLocation: partes[k], frameRange: [a, b], muted: true, crf: +arg('crf', 21), pixelFormat: 'yuv420p', imageFormat: 'jpeg', jpegQuality: 96, x264Preset: 'medium', colorSpace: 'bt709', concurrency: +arg('abas', 2), chromiumOptions: { gl: 'swangle' }, browserExecutable, timeoutInMilliseconds: 120000,
    onProgress: ({ renderedFrames }) => { feito[k] = renderedFrames; const n = feito.reduce((x, y) => x + y, 0); if (n - ult >= 300) { ult = n; console.log(`${n}/${ate - de} quadros · ${(n / ((Date.now() - t0) / 1000)).toFixed(1)} fps`); } } });
}));
fs.writeFileSync(mudo + '.txt', partes.map((p) => `file '${p}'`).join('\n'));
execFileSync('ffmpeg', ['-v', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', mudo + '.txt', '-c', 'copy', mudo], { stdio: 'inherit' });
if (audio !== 'nao' && fs.existsSync(audio)) execFileSync('ffmpeg', ['-v', 'error', '-y', '-i', mudo, '-ss', String(de / composition.fps), '-t', String((ate - de) / composition.fps), '-i', audio, '-map', '0:v', '-map', '1:a', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '320k', '-ar', '48000', '-ac', '2', '-movflags', '+faststart', saida], { stdio: 'inherit' });
else fs.copyFileSync(mudo, saida);
console.log(`pronto: ${saida} em ${((Date.now() - t0) / 1000).toFixed(0)} s`); process.exit(0);
