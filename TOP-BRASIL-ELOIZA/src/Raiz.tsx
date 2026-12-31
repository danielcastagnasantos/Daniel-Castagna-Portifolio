import { Composition, continueRender, delayRender, staticFile } from "remotion";
import { Capa } from "./Capa";
import { Comercial } from "./Comercial";
import { COMERCIAL, FPS } from "./ritmo";
import { FONTE } from "./Texto";
import { DUR, MONT } from "./anonovo/base";
import { DUR as DUR_FELIZ } from "./felizano/tempos";
import { CapaFeliz, FelizAnoNovo } from "./felizano/FelizAnoNovo";
import { CapaStory, Story } from "./anonovo/Story";

if (typeof document !== "undefined") {
  for (const [nome, arq] of [[FONTE, "inter"], [MONT, "montserrat"]]) {
    const espera = delayRender("fonte"), face = new FontFace(nome, `url(${staticFile(`fontes/${arq}.woff2`)}) format("woff2")`, { weight: "100 900" });
    face.load().then((x) => { document.fonts.add(x); continueRender(espera); });
  }
}
export const Raiz: React.FC = () => <><Composition id="Comercial" component={Comercial} durationInFrames={COMERCIAL} fps={FPS} width={1080} height={1920} defaultProps={{ som: true }} /><Composition id="Capa" component={Capa} durationInFrames={1} fps={FPS} width={1080} height={1920} /><Composition id="Story" component={Story} durationInFrames={DUR} fps={FPS} width={1080} height={1920} defaultProps={{ som: true }} /><Composition id="CapaStory" component={CapaStory} durationInFrames={1} fps={FPS} width={1080} height={1920} /><Composition id="FelizAnoNovo" component={FelizAnoNovo} durationInFrames={DUR_FELIZ} fps={FPS} width={1080} height={1920} defaultProps={{ som: true }} /><Composition id="CapaFeliz" component={CapaFeliz} durationInFrames={1} fps={FPS} width={1080} height={1920} /></>;
