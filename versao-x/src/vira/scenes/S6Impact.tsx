import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import { C, f, FONT, goldText, T } from "../theme";
import { Burst, Flash, GoldGlow, Shockwave } from "../components/FX";

const START = T.scenes.s6[0];

/** CENA 06 — pausa de impacto + tipografia "E O SEU / VÍDEO?" */
export const S6Impact: React.FC = () => {
  const frame = useCurrentFrame();
  const abs = (s: number) => f(s - START);
  const hit = abs(T.marks.impact); // 0
  const k1 = interpolate(frame, [hit, hit + 14], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.exp) });
  const k2 = interpolate(frame, [hit + 9, hit + 24], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.exp) });
  const pulse = 1 + 0.025 * Math.sin((frame - hit) / 7);
  const glowI = 0.8 + 0.35 * Math.sin(frame / 9);
  const shake = frame - hit < 14 ? Math.sin(frame * 2.7) * (14 - (frame - hit)) * 0.9 : 0;
  return (
    <AbsoluteFill style={{ fontFamily: FONT, transform: `translate(${shake}px, ${shake * 0.6}px)` }}>
      <GoldGlow cx={540} cy={900} r={700} intensity={glowI * k2} />
      <Shockwave cx={540} cy={900} at={hit} maxR={900} dur={40} width={5} />
      <Shockwave cx={540} cy={900} at={hit + 9} maxR={700} dur={36} width={3} color="rgba(255,255,255,0.6)" />
      <Burst cx={540} cy={900} at={hit} seed="s6" count={70} spread={760} dur={80} />
      <div style={{ position: "absolute", top: 690, width: 1080, textAlign: "center", transform: `scale(${pulse})` }}>
        <div
          style={{
            fontWeight: 900,
            fontSize: 150,
            letterSpacing: 2,
            color: C.white,
            lineHeight: 1,
            opacity: k1,
            transform: `scale(${1.6 - 0.6 * k1})`,
            filter: `blur(${(1 - k1) * 14}px)`,
            textShadow: "0 0 40px rgba(255,255,255,0.25)",
          }}
        >
          E O SEU
        </div>
        <div
          style={{
            fontWeight: 900,
            fontSize: 196,
            letterSpacing: 2,
            lineHeight: 1.05,
            marginTop: 8,
            opacity: k2,
            transform: `scale(${1.7 - 0.7 * k2})`,
            filter: `blur(${(1 - k2) * 16}px) drop-shadow(0 0 ${30 * glowI}px rgba(209,181,125,0.55))`,
            ...goldText,
          }}
        >
          VÍDEO?
        </div>
      </div>
      <Flash at={hit} dur={16} max={0.45} />
    </AbsoluteFill>
  );
};
