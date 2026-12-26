import fs from 'node:fs'; import path from 'node:path'; import {bundle} from '@remotion/bundler'; import {spawnSync} from 'node:child_process';
export const RAIZ = path.resolve(import.meta.dirname, '..');
export const serie = JSON.parse(fs.readFileSync(path.join(RAIZ, 'config/serie.json'), 'utf8'));
export const pastaFinal = ep => path.join(RAIZ, 'Vídeos finalizados', serie.nome, `T${String(serie.temporada).padStart(2, '0')}`, ep);
/** navegador: usa o Chromium já instalado quando existir; senão o Remotion baixa o dele */
export const navegador = [process.env.CHROME_PATH, '/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell'].find(p => p && fs.existsSync(p)) ?? null;
export const empacota = () => bundle({entryPoint: path.join(RAIZ, 'src/index.ts'), publicDir: path.join(RAIZ, 'public')});
export const roda = (cmd, args) => { const r = spawnSync(cmd, args, {encoding: 'utf8', maxBuffer: 1e9}); if (r.status !== 0) throw new Error(`${cmd} falhou:\n${r.stderr?.slice(-3000)}`); return r.stdout + r.stderr; };
