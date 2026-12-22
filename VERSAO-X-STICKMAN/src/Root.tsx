import React from "react";
import { Composition, Still } from "remotion";
import { TransformeAsCriticas } from "./episodes/transforme-as-criticas/Episode";
import { DURATION_FRAMES, FPS } from "./episodes/transforme-as-criticas/layout";
import { COVER_CAM, COVER_TIME } from "./episodes/transforme-as-criticas/cover";
import { Bastidor } from "./episodes/bastidor-metodo-vira/Bastidor";
import { AHoraDeSubir } from "./episodes/a-hora-de-subir/AHoraDeSubir";
import { VoceTemQueSubir } from "./episodes/voce-tem-que-subir/VoceTemQueSubir";
import { DURATION_FRAMES as SUBIR_FRAMES, FPS as SUBIR_FPS } from "./episodes/voce-tem-que-subir/timing";
import { AnuncioFlecha } from "./episodes/anuncio-vira-flecha/AnuncioFlecha";
import { DURATION_FRAMES as FLECHA_FRAMES, FPS as FLECHA_FPS } from "./episodes/anuncio-vira-flecha/timing";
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
    <Composition id="AHoraDeSubir" component={AHoraDeSubir} durationInFrames={SUBIR_FRAMES} fps={SUBIR_FPS} width={1080} height={1920} defaultProps={{}} />
    <Composition id="AHoraDeSubirPrevia5s" component={AHoraDeSubir} durationInFrames={5 * SUBIR_FPS} fps={SUBIR_FPS} width={1080} height={1920} defaultProps={{ from: 32.6 }} />
    <Composition id="VoceTemQueSubir" component={VoceTemQueSubir} durationInFrames={SUBIR_FRAMES} fps={SUBIR_FPS} width={1080} height={1920} defaultProps={{}} />
    <Composition id="VoceTemQueSubirPrevia5s" component={VoceTemQueSubir} durationInFrames={5 * SUBIR_FPS} fps={SUBIR_FPS} width={1080} height={1920} defaultProps={{ from: 32.6 }} />
    <Composition
      id="AnuncioViraFlecha"
      component={AnuncioFlecha}
      durationInFrames={FLECHA_FRAMES}
      fps={FLECHA_FPS}
      width={1080}
      height={1920}
      defaultProps={{ withAudio: true }}
    />
    <Composition
      id="AnuncioViraFlechaPrevia5s"
      component={AnuncioFlecha}
      durationInFrames={5 * FLECHA_FPS}
      fps={FLECHA_FPS}
      width={1080}
      height={1920}
      defaultProps={{ withAudio: true }}
    />
    <Still
      id="AnuncioViraFlechaCapa"
      component={AnuncioFlecha}
      width={1080}
      height={1920}
      defaultProps={{ withAudio: false, stillTime: 33.2, noCaptions: true }}
    />
  </>
);
