import { continueRender, delayRender, staticFile } from "remotion";

const WEIGHTS = [600, 700, 800, 900];
let loaded = false;

export const loadFonts = () => {
  if (loaded || typeof window === "undefined") return;
  loaded = true;
  const handle = delayRender("Carregando Montserrat");
  Promise.all(
    WEIGHTS.map((w) => {
      const face = new FontFace(
        "Montserrat",
        `url(${staticFile(`vira/fonts/montserrat-latin-${w}-normal.woff2`)}) format('woff2')`,
        { weight: String(w), style: "normal" },
      );
      return face.load().then((ff) => {
        document.fonts.add(ff);
      });
    }),
  )
    .then(() => continueRender(handle))
    .catch((err) => {
      console.error(err);
      continueRender(handle);
    });
};
