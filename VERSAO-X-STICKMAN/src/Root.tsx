import React from "react";
import { Composition, Still } from "remotion";
import { TransformeAsCriticas } from "./episodes/transforme-as-criticas/Episode";
import { DURATION_FRAMES, FPS } from "./episodes/transforme-as-criticas/layout";
import { COVER_CAM, COVER_TIME } from "./episodes/transforme-as-criticas/cover";
import { Bastidor } from "./episodes/bastidor-metodo-vira/Bastidor";
import { DURATION_FRAMES as BASTIDOR_FRAMES, FPS as BASTIDOR_FPS } from "./episodes/bastidor-metodo-vira/timing";

export const RemotionRoot: React.FC = () => (
  <>
    <Composition
      id="TransformeAsCriticas"
      component={TransformeAsCriticas}
      durationInFrames={DURATION_FRAMES}
      fps={FPS}
      width={1080}
      height={1920}
      defaultProps={{ withAudio: true }}
    />
    <Composition
      id="Previa5s"
      component={TransformeAsCriticas}
      durationInFrames={5 * FPS}
      fps={FPS}
      width={1080}
      height={1920}
      defaultProps={{ withAudio: true }}
    />
    <Still
      id="Capa"
      component={TransformeAsCriticas}
      width={1080}
      height={1920}
      defaultProps={{ withAudio: false, stillTime: COVER_TIME, stillCam: COVER_CAM }}
    />
    <Composition
      id="BastidorMetodoVira"
      component={Bastidor}
      durationInFrames={BASTIDOR_FRAMES}
      fps={BASTIDOR_FPS}
      width={1080}
      height={1920}
      defaultProps={{ withAudio: true }}
    />
    <Composition
      id="BastidorPrevia5s"
      component={Bastidor}
      durationInFrames={5 * BASTIDOR_FPS}
      fps={BASTIDOR_FPS}
      width={1080}
      height={1920}
      defaultProps={{ withAudio: true }}
    />
    <Still
      id="BastidorCapa"
      component={Bastidor}
      width={1080}
      height={1920}
      defaultProps={{ withAudio: false, stillTime: 38.6, noCaptions: true }}
    />
  </>
);
