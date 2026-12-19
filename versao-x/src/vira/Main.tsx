import React from "react";
import { AbsoluteFill, Audio, interpolate, Sequence, staticFile, useCurrentFrame, Easing } from "remotion";
import { f, T } from "./theme";
import { loadFonts } from "./fonts";
import { Background, Dust, Grain } from "./components/Background";
import { Captions } from "./components/Captions";
import { S1S2 } from "./scenes/S1S2";
import { S3Claude } from "./scenes/S3Claude";
import { S4Editor } from "./scenes/S4Editor";
import { S5Calendar } from "./scenes/S5Calendar";
import { S6Impact } from "./scenes/S6Impact";
import { S7Book } from "./scenes/S7Book";
import { S8Pages } from "./scenes/S8Pages";
import { S9Final } from "./scenes/S9Final";

loadFonts();

export type InT = "none" | "fadeZoom" | "slideUp" | "fade";
export type OutT = "none" | "zoom" | "slideUp" | "fade" | "early";

export const OVER = 10; // frames de sobreposição nas transições

/** Envolve uma cena com entrada/saída e um leve push-in de câmera */
export const Scene: React.FC<{ dur: number; inT: InT; outT: OutT; push?: number; children: React.ReactNode }> = ({
  dur,
  inT,
  outT,
  push = 0.025,
  children,
}) => {
  const frame = useCurrentFrame();
  const total = dur + (outT === "none" || outT === "early" ? 0 : OVER);
  const kin = inT === "none" ? 1 : interpolate(frame, [0, 14], [0, 1], { extrapolateRight: "clamp", easing: Easing.out(Easing.cubic) });
  const kout =
    outT === "none"
      ? 0
      : outT === "early"
        ? interpolate(frame, [dur - 16, dur - 4], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })
        : interpolate(frame, [total - OVER - 2, total], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.in(Easing.cubic) });
  let scale = 1 + push * (frame / Math.max(1, total));
  let ty = 0;
  let blur = 0;
  if (inT === "fadeZoom") {
    scale *= 0.95 + 0.05 * kin;
    blur += (1 - kin) * 8;
  }
  if (inT === "slideUp") ty += (1 - kin) * 140;
  if (outT === "zoom") {
    scale *= 1 + 0.1 * kout;
    blur += kout * 10;
  }
  if (outT === "slideUp") ty -= kout * 140;
  const op = kin * (1 - kout);
  return (
    <AbsoluteFill
      style={{
        opacity: op,
        transform: `translateY(${ty}px) scale(${scale})`,
        filter: blur > 0.05 ? `blur(${blur}px)` : undefined,
      }}
    >
      {children}
    </AbsoluteFill>
  );
};

const seq = (key: keyof typeof T.scenes) => {
  const [a, b] = T.scenes[key];
  return { from: f(a), dur: f(b) - f(a) };
};

export const ViraPromo: React.FC<{ withAudio?: boolean }> = ({ withAudio = true }) => {
  const frame = useCurrentFrame();
  const s2 = seq("s2");
  const s3 = seq("s3");
  const s4 = seq("s4");
  const s5 = seq("s5");
  const s6 = seq("s6");
  const s7 = seq("s7");
  const s8 = seq("s8");
  const s9 = seq("s9");
  const dustOp = interpolate(frame, [f(T.ep11Cut), f(T.ep11Cut) + 40], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <AbsoluteFill style={{ backgroundColor: "#070707" }}>
      <Background />
      <Dust opacity={dustOp} />
      {/* CENAS 01 + 02 (plano contínuo) */}
      <Sequence from={0} durationInFrames={s2.from + s2.dur + OVER}>
        <Scene dur={s2.from + s2.dur} inT="none" outT="zoom" push={0}>
          <S1S2 />
        </Scene>
      </Sequence>
      <Sequence from={s3.from} durationInFrames={s3.dur + OVER}>
        <Scene dur={s3.dur} inT="fadeZoom" outT="slideUp">
          <S3Claude />
        </Scene>
      </Sequence>
      <Sequence from={s4.from} durationInFrames={s4.dur + OVER}>
        <Scene dur={s4.dur} inT="slideUp" outT="zoom">
          <S4Editor />
        </Scene>
      </Sequence>
      <Sequence from={s5.from} durationInFrames={s5.dur}>
        <Scene dur={s5.dur} inT="fadeZoom" outT="early">
          <S5Calendar />
        </Scene>
      </Sequence>
      <Sequence from={s6.from} durationInFrames={s6.dur + OVER}>
        <Scene dur={s6.dur} inT="none" outT="zoom" push={0.04}>
          <S6Impact />
        </Scene>
      </Sequence>
      <Sequence from={s7.from} durationInFrames={s7.dur + OVER}>
        <Scene dur={s7.dur} inT="fadeZoom" outT="fade" push={0.02}>
          <S7Book />
        </Scene>
      </Sequence>
      <Sequence from={s8.from} durationInFrames={s8.dur + OVER}>
        <Scene dur={s8.dur} inT="fade" outT="fade" push={0.02}>
          <S8Pages />
        </Scene>
      </Sequence>
      <Sequence from={s9.from} durationInFrames={s9.dur}>
        <Scene dur={s9.dur} inT="fadeZoom" outT="none" push={0.015}>
          <S9Final />
        </Scene>
      </Sequence>
      {/* legendas (a partir da cena 2; a cena 1 usa as legendas originais do EP11) */}
      <Captions />
      <Grain />
      {withAudio && <Audio src={staticFile("vira/audio/VERSAOX_METODO_VIRA_MIX.wav")} />}
    </AbsoluteFill>
  );
};
