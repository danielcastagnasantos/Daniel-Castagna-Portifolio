// Vídeo de bastidor do Versão X para o Método VIRA (1080×1920, 60 fps).
import React from "react";
import { AbsoluteFill, Audio, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { clamp } from "../../engine/math";
import { Captions } from "./Captions";
import { SceneHook, SceneMaterial, SceneMontagem, SceneOferta, ScenePaginas, SceneRoteiro } from "./Scenes";
import { S } from "./timing";
import { C, ChannelTag, Dust, useFonts } from "./ui";

export type BastidorProps = { withAudio?: boolean; stillTime?: number; noCaptions?: boolean };

export const Bastidor: React.FC<BastidorProps> = ({ withAudio = true, stillTime, noCaptions }) => {
  useFonts();
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = stillTime ?? frame / fps;
  const goldDust = t > S.material ? 0.35 : 0.05;
  return (
    <AbsoluteFill style={{ backgroundColor: C.bg, overflow: "hidden" }}>
      {/* fundo do canal: abismo escuro, poeira e brilho dourado discreto */}
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(ellipse 80% 55% at 50% 42%, rgba(255,190,61,0.07) 0%, rgba(5,5,5,0) 60%), radial-gradient(ellipse at 50% 120%, #141414 0%, #050505 55%)",
        }}
      />
      <Dust t={t} gold={goldDust} />
      <SceneRoteiro t={t} />
      <SceneMontagem t={t} />
      <SceneMaterial t={t} />
      <ScenePaginas t={t} />
      <SceneOferta t={t} />
      <SceneHook t={t} />
      <ChannelTag o={clamp((t - S.roteiro + 0.1) / 0.3)} />
      {/* vinheta */}
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 45%, rgba(0,0,0,0) 55%, rgba(0,0,0,0.55) 100%)", pointerEvents: "none" }} />
      {noCaptions ? null : <Captions t={t} />}
      {withAudio ? <Audio src={staticFile("bastidor/mix.wav")} /> : null}
    </AbsoluteFill>
  );
};
