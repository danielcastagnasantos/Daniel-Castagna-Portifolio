// Quadros soltos para conferência. Uso: node scripts/quadros.mjs <composicao> <pasta> <q1,q2,...> [escala] [chave=valor]
import {renderStill, selectComposition, openBrowser} from '@remotion/renderer'; import path from 'node:path'; import fs from 'node:fs'; import {empacota, navegador} from './comum.mjs';
const [ids, pasta, qs = '0', escala = '1'] = process.argv.slice(2); fs.mkdirSync(pasta, {recursive: true});
setInterval(() => {}, 1000); // sem isto o Node sai com 13 antes de gravar os últimos quadros
/** uma página travada no carregamento não derruba a folha inteira */
const tenta = f => f().catch(() => f());
const serveUrl = await empacota(); const b = await openBrowser('chrome', {browserExecutable: navegador});
const fila = ids.split(',').flatMap(id => qs.split(',').map(q => [id, +q])); const comps = {};
for (const id of new Set(fila.map(f => f[0]))) comps[id] = await selectComposition({serveUrl, id, puppeteerInstance: b});
await Promise.all([1, 2, 3].map(async () => { while (fila.length) { const [id, q] = fila.shift(); const t = Date.now(); await tenta(() => renderStill({serveUrl, composition: comps[id], frame: q, output: path.join(pasta, `${id}-${String(q).padStart(5, '0')}.png`), scale: +escala, puppeteerInstance: b, onBrowserLog: l => l.type === 'error' && console.log(l.text)})); console.log(id, q, Date.now() - t + 'ms'); } }));
await b.close({silent: true}).catch(() => {}); if (serveUrl.includes('remotion-webpack-bundle')) fs.rmSync(serveUrl, {recursive: true, force: true}); process.exit(0);
