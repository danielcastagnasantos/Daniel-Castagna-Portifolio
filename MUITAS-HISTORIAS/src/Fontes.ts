import { continueRender, delayRender, staticFile } from 'remotion';
if (typeof document !== 'undefined') {
  const h = delayRender('fontes');
  const carrega = async (nome: string, arq: string, weight: string) => {
    const f = new FontFace(nome, `url(${staticFile(`fonts/${arq}`)})`, { weight });
    (document.fonts as unknown as Set<FontFace>).add(await f.load());
  };
  Promise.all([...['600', '700', '800', '900'].map((w) => carrega('Poppins', `Poppins-${w}.ttf`, w)), carrega('Gochi Hand', 'GochiHand-400.woff2', '400')])
    .then(() => continueRender(h)).catch((e) => { console.error(e); continueRender(h); });
}
