import { continueRender, delayRender, staticFile } from 'remotion';
if (typeof document !== 'undefined') {
  const h = delayRender('fontes');
  Promise.all(['600', '700', '800', '900'].map(async (w) => {
    const f = new FontFace('Poppins', `url(${staticFile(`fonts/Poppins-${w}.ttf`)})`, { weight: w });
    (document.fonts as unknown as Set<FontFace>).add(await f.load());
  })).then(() => continueRender(h)).catch((e) => { console.error(e); continueRender(h); });
}
