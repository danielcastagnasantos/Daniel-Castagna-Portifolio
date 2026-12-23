import { cancelRender, continueRender, delayRender, staticFile } from "remotion";

/** Inter variável com eixo óptico: nos títulos ela vira a versão Display, próxima da SF Pro. */
export const FONTE = "Inter Anuncio";
if (typeof document !== "undefined") {
  const espera = delayRender("fonte");
  new FontFace(FONTE, `url(${staticFile("fontes/inter.woff2")}) format("woff2")`, { weight: "100 900", style: "normal" })
    .load()
    .then((f) => { document.fonts.add(f); continueRender(espera); }, cancelRender);
}
