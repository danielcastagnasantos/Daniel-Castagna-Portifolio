// Renderiza quadros avulsos para inspeção. uso: node scripts/quadros.mjs <composicao> <f1,f2|s:1.2,3.4> <pastaSaida> [escala]
import { bundle } from '@remotion/bundler';
import { openBrowser, renderStill, selectComposition } from '@remotion/renderer';
const _w = console.log; for (const k of ['log', 'info', 'warn']) { const o = console[k]; console[k] = (...a) => (/memory|docker|Memory/i.test(String(a[0])) ? undefined : o(...a)); }
import fs from 'node:fs'; import path from 'node:path';
const [, , ids, lista = '0', out = '.tmp/quadros', escala = '1', formato = 'jpeg'] = process.argv;
const achar = () => { if (process.env.CHROME) return process.env.CHROME; const b = '/opt/pw-browsers'; if (!fs.existsSync(b)) return undefined; const st = [b]; while (st.length) { const d = st.pop(); for (const f of fs.readdirSync(d, { withFileTypes: true })) { const p = path.join(d, f.name); if (f.isDirectory()) st.push(p); else if (/headless[_-]shell$/.test(f.name)) return p; } } };
const exe = achar();
fs.mkdirSync(out, { recursive: true });
const serveUrl = await bundle({ entryPoint: path.resolve('src/index.ts'), publicDir: path.resolve('assets') });
// o pacote copia todo o assets/ para /tmp: apaga na saída, senão o disco enche
process.on('exit', () => fs.rmSync(serveUrl, { recursive: true, force: true }));
const br = await openBrowser('chrome', { browserExecutable: exe, chromiumOptions: { gl: 'swangle' } });
for (const id of ids.split(',')) {
  const composition = await selectComposition({ serveUrl, id, puppeteerInstance: br, browserExecutable: exe });
  const fr = lista.startsWith('s:') ? lista.slice(2).split(',').map((x) => Math.round(+x * composition.fps)) : lista.split(',').map(Number);
  let i = 0; const nxt = async () => { while (i < fr.length) { const k = i++; const f = fr[k]; await renderStill({ serveUrl, composition, frame: f, output: path.join(out, `${id}-${String(k).padStart(3, '0')}.${formato}`), imageFormat: formato, jpegQuality: formato === 'jpeg' ? 90 : undefined, scale: +escala, puppeteerInstance: br, browserExecutable: exe, onBrowserLog: (l) => l.type === 'error' && console.log(l.text) }); } };
  await Promise.all([nxt(), nxt(), nxt(), nxt()]);
}
await br.close({ silent: true }).catch(() => {}); process.exit(0);
