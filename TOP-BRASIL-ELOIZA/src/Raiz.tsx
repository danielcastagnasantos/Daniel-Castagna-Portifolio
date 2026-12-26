import { Composition, continueRender, delayRender, staticFile } from "remotion";
import { Previa } from "./Previa";
import { FPS, PREVIA } from "./ritmo";
import { FONTE } from "./Texto";

if (typeof document !== "undefined") {
  const espera = delayRender("fonte"), face = new FontFace(FONTE, `url(${staticFile("fontes/inter.woff2")}) format("woff2")`, { weight: "100 900" });
  face.load().then((x) => { document.fonts.add(x); continueRender(espera); });
}
export const Raiz: React.FC = () => <Composition id="Previa" component={Previa} durationInFrames={PREVIA} fps={FPS} width={1080} height={1920} defaultProps={{ som: true }} />;
