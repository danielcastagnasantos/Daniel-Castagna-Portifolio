import React from "react";
import { Composition, Still } from "remotion";
import { ViraPromo } from "./vira/Main";
import { ViraCapa } from "./vira/Capa";
import { ViraGancho } from "./vira/gancho/Gancho";
import G from "./vira/timeline_gancho.json";
import { Degraus } from "./vira/degraus/Degraus";
import D from "./vira/degraus/story.json";
import { T, f } from "./vira/theme";

export const RemotionRoot: React.FC = () => (
  <>
    {/* Divulgação Método VIRA — composição independente; episódios anteriores não são alterados */}
    <Composition
      id="VersaoXMetodoVira"
      component={ViraPromo}
      durationInFrames={f(T.duration)}
      fps={T.fps}
      width={T.width}
      height={T.height}
      defaultProps={{ withAudio: true }}
    />
    {/* Versão com gancho de venda (abre com a promessa, fecha com "não deixa pra amanhã") */}
    <Composition
      id="VersaoXMetodoViraGancho"
      component={ViraGancho}
      durationInFrames={f(G.duration)}
      fps={G.fps}
      width={G.width}
      height={G.height}
      defaultProps={{ withAudio: true }}
    />
    {/* "Degraus" — animação original: as placas que jogam nele viram a escada */}
    <Composition
      id="VersaoXDegraus"
      component={Degraus}
      durationInFrames={Math.round(D.duration * D.fps)}
      fps={D.fps}
      width={D.width}
      height={D.height}
      defaultProps={{ withAudio: true }}
    />
    <Still id="VersaoXMetodoViraCapa" component={ViraCapa} width={T.width} height={T.height} />
  </>
);
