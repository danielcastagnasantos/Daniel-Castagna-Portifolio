import React from "react";
import { AbsoluteFill, Img, random, staticFile, useCurrentFrame } from "remotion";
import { C } from "../theme";

/** Fundo preto profundo com luz radial discreta e grade de pontos, como no EP11 */
export const Background: React.FC<{ glow?: number }> = ({ glow = 1 }) => {
  return (
    <AbsoluteFill style={{ backgroundColor: C.black }}>
      <AbsoluteFill
        style={{
          background: `radial-gradient(ellipse 62% 46% at 50% 46%, rgba(38,38,38,${0.55 * glow}) 0%, rgba(20,20,20,${0.5 * glow}) 45%, rgba(7,7,7,0) 100%)`,
        }}
      />
      <AbsoluteFill
        style={{
          backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.055) 1.3px, transparent 1.8px)",
          backgroundSize: "40px 40px",
          backgroundPosition: "20px 20px",
          maskImage: "radial-gradient(ellipse 75% 60% at 50% 48%, black 20%, transparent 85%)",
          WebkitMaskImage: "radial-gradient(ellipse 75% 60% at 50% 48%, black 20%, transparent 85%)",
        }}
      />
    </AbsoluteFill>
  );
};

/** Poeira / partículas suspensas (determinísticas) */
export const Dust: React.FC<{ count?: number; seed?: string; gold?: number; opacity?: number }> = ({
  count = 70,
  seed = "dust",
  gold = 0.25,
  opacity = 1,
}) => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{ pointerEvents: "none", opacity }}>
      {new Array(count).fill(0).map((_, i) => {
        const x0 = random(`${seed}-x-${i}`) * 1080;
        const y0 = random(`${seed}-y-${i}`) * 1920;
        const speed = 0.08 + random(`${seed}-s-${i}`) * 0.35;
        const size = 1.2 + random(`${seed}-r-${i}`) * 2.6;
        const tw = 0.5 + 0.5 * Math.sin(frame * (0.02 + random(`${seed}-t-${i}`) * 0.05) + i);
        const y = (((y0 - frame * speed) % 1920) + 1920) % 1920;
        const x = x0 + Math.sin(frame * 0.01 + i) * 12;
        const isGold = random(`${seed}-g-${i}`) < gold;
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: x,
              top: y,
              width: size,
              height: size,
              borderRadius: "50%",
              background: isGold ? "#D9BE88" : "#FFFFFF",
              opacity: (0.12 + 0.35 * tw) * (isGold ? 1.2 : 0.8),
              boxShadow: isGold ? "0 0 6px rgba(217,190,136,0.8)" : "0 0 4px rgba(255,255,255,0.5)",
            }}
          />
        );
      })}
    </AbsoluteFill>
  );
};

/** Grão cinematográfico (6 texturas alternando a cada 2 frames) + vinheta */
export const Grain: React.FC<{ opacity?: number }> = ({ opacity = 0.075 }) => {
  const frame = useCurrentFrame();
  const idx = Math.floor(frame / 2) % 6;
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <Img
        src={staticFile(`vira/grain/g${idx}.png`)}
        style={{ width: 1080, height: 1920, opacity, mixBlendMode: "overlay" }}
      />
      <AbsoluteFill
        style={{
          background: "radial-gradient(ellipse 85% 70% at 50% 48%, rgba(0,0,0,0) 55%, rgba(0,0,0,0.55) 100%)",
        }}
      />
    </AbsoluteFill>
  );
};

/** Linha pontilhada discreta */
export const DottedLine: React.FC<{ y: number; x1?: number; x2?: number; opacity?: number }> = ({
  y,
  x1 = 0,
  x2 = 1080,
  opacity = 0.35,
}) => (
  <div
    style={{
      position: "absolute",
      left: x1,
      top: y,
      width: x2 - x1,
      height: 2,
      backgroundImage: "linear-gradient(90deg, rgba(255,255,255,0.9) 50%, transparent 50%)",
      backgroundSize: "9px 2px",
      opacity,
    }}
  />
);
