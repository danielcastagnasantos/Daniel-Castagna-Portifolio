import React, { useCallback } from "react";
import { AbsoluteFill, Audio, staticFile } from "remotion";
import { CanvasStage } from "../../engine/CanvasStage";
import { Cam } from "../../engine/camera";
import { drawFrame, frameBlurSamples } from "./scene";

export type EpisodeProps = { withAudio?: boolean; stillTime?: number; stillCam?: Cam | null };

/** Episódio "Transforme as críticas". */
export const TransformeAsCriticas: React.FC<EpisodeProps> = ({ withAudio = true, stillTime, stillCam }) => {
  const draw = useCallback(
    (ctx: CanvasRenderingContext2D, t: number) => {
      drawFrame(ctx, stillTime ?? t, stillCam ?? undefined);
    },
    [stillTime, stillCam],
  );
  return (
    <AbsoluteFill style={{ backgroundColor: "#050505" }}>
      <CanvasStage draw={draw} blurSamples={stillTime === undefined ? frameBlurSamples : undefined} />
      {withAudio ? <Audio src={staticFile("audio/transforme-as-criticas.wav")} /> : null}
    </AbsoluteFill>
  );
};
