import {continueRender, delayRender, staticFile} from 'remotion';
let ok = false;
export const COND = 'DA Condensada', TXT = 'DA Texto';
export function carregaFontes() { if (ok || typeof document === 'undefined') return; ok = true; const h = delayRender('fontes'); Promise.all([[COND, 'rc800', '800'], [TXT, 'nu800', '800'], [TXT, 'nu700', '700']].map(([n, a, w]) => new FontFace(n, `url(${staticFile(`fontes/${a}.woff2`)})`, {weight: w}).load().then(f => document.fonts.add(f)))).then(() => continueRender(h)); }
