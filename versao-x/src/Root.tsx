import React from "react";
import { Composition, Still } from "remotion";
import { ViraPromo } from "./vira/Main";
import { ViraCapa } from "./vira/Capa";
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
    <Still id="VersaoXMetodoViraCapa" component={ViraCapa} width={T.width} height={T.height} />
  </>
);
