import React from "react";
import { AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { f, T } from "../theme";
import { Book3D } from "../components/Book3D";
import { VXLogo } from "../components/VXLogo";
import { Burst, GoldGlow, Rings } from "../components/FX";

const START = T.scenes.s7[0];
export const BOOK = { cx: 540, cy: 880, w: 450 };

/** pose do livro em função do frame absoluto (compartilhada com a cena 8 para continuidade) */
export const bookPose = (absFrame: number) => {
  const t0 = f(START);
  const k = interpolate(absFrame, [t0, t0 + 75], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.cubic) });
  const rotY = interpolate(k, [0, 1], [62, 24]) + Math.sin((absFrame - t0) / 38) * 3.5;
  const rotX = 5 + Math.sin((absFrame - t0) / 50) * 1.5;
  const float = Math.sin((absFrame - t0) / 30) * 8;
  return { rotY, rotX, float, k };
};

/** CENA 07 — e-book 3D com a capa original, logo VX acima e círculos concêntricos */
export const S7Book: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const absF = frame + f(START);
  const pose = bookPose(absF);
  const rise = spring({ frame, fps, config: { damping: 18, stiffness: 90 } });
  const logo = interpolate(frame, [6, 50], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const sweep = interpolate(frame, [30, 110], [-0.3, 1.4], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.inOut(Easing.cubic) });
  return (
    <AbsoluteFill>
      <Rings cx={BOOK.cx} cy={BOOK.cy} base={300} step={110} n={6} opacity={rise} />
      <GoldGlow cx={BOOK.cx} cy={BOOK.cy} r={560} intensity={0.9 * rise} />
      <div style={{ opacity: logo, transform: `translateY(${(1 - logo) * -30}px)` }}>
        <VXLogo cx={540} cy={250} size={118} appear={logo} showCircle={false} />
      </div>
      <div style={{ transform: `translateY(${(1 - rise) * 260 + pose.float}px) scale(${0.85 + 0.15 * rise})`, opacity: rise, transformOrigin: "540px 900px" }}>
        <Book3D cx={BOOK.cx} cy={BOOK.cy} width={BOOK.w} rotY={pose.rotY} rotX={pose.rotX} sweep={sweep} />
      </div>
      <Burst cx={BOOK.cx} cy={BOOK.cy} at={4} seed="s7" count={40} spread={560} dur={80} gold={0.85} />
    </AbsoluteFill>
  );
};
