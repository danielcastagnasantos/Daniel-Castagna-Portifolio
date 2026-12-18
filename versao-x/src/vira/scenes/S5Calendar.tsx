import React from "react";
import { AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { C, f, FONT, GROUND_Y, T } from "../theme";
import { StickFigure, walk } from "../components/StickFigure";
import { DottedLine } from "../components/Background";
import { Burst, Shockwave } from "../components/FX";
import { Check } from "../components/Icons";

const START = T.scenes.s5[0];
const CAL = { cx: 815, cy: 790, w: 340, h: 400 };
const BTN = { cx: CAL.cx, cy: CAL.cy + 118, w: 270, h: 78 };

/** CENA 05 — personagem caminha até o calendário (estilo EP11) e agenda o post */
export const S5Calendar: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const abs = (s: number) => f(s - START);

  const calIn = spring({ frame: frame - 2, fps, config: { damping: 13, stiffness: 120 } });
  const wk = walk(frame, abs(16.0), abs(16.95), -140, 590, 140);
  const tapF = abs(T.marks.tapButton);
  const reach = interpolate(frame, [tapF - 14, tapF - 2], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const press = interpolate(frame, [tapF - 2, tapF + 2, tapF + 8], [1, 0.9, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const conf = spring({ frame: frame - abs(T.marks.confirm), fps, config: { damping: 12, stiffness: 170 } });
  const checkP = interpolate(frame, [abs(T.marks.confirm) + 2, abs(T.marks.confirm) + 16], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const shoulder = { x: wk.x, y: GROUND_Y - 226 };
  const angle = (Math.atan2(BTN.cy - shoulder.y, BTN.cx - BTN.w / 2 + 6 - shoulder.x) * 180) / Math.PI;
  const bounce = interpolate(frame, [abs(T.marks.confirm), abs(T.marks.confirm) + 6, abs(T.marks.confirm) + 16], [0, -14, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ fontFamily: FONT }}>
      <DottedLine y={GROUND_Y} opacity={0.32} />
      {/* calendário */}
      <div
        style={{
          position: "absolute",
          left: CAL.cx - CAL.w / 2,
          top: CAL.cy - CAL.h / 2 + bounce,
          width: CAL.w,
          height: CAL.h,
          transform: `scale(${calIn})`,
          transformOrigin: "50% 100%",
        }}
      >
        <div style={{ position: "absolute", inset: 0, borderRadius: 26, border: `4px solid ${C.white}`, background: "#0a0a0a", boxShadow: "0 0 40px rgba(255,255,255,0.10)" }} />
        {/* argolas */}
        {[-1, 0, 1].map((k) => (
          <div key={k} style={{ position: "absolute", left: CAL.w / 2 + k * 82 - 13, top: -13, width: 26, height: 26, borderRadius: 13, border: `4px solid ${C.white}`, background: "#0a0a0a" }} />
        ))}
        {/* página */}
        <div style={{ position: "absolute", left: 18, top: 46, right: 18, bottom: 18, borderRadius: 16, background: "#F1F1F0", overflow: "hidden" }}>
          <div style={{ height: 78, background: C.red, color: C.white, fontWeight: 900, fontSize: 38, letterSpacing: 8, display: "flex", alignItems: "center", justifyContent: "center" }}>
            HOJE
          </div>
          <div style={{ textAlign: "center", color: "#0b0b0b", fontWeight: 900, fontSize: 96, marginTop: 22, letterSpacing: -1 }}>19:00</div>
        </div>
        {/* botão AGENDAR -> AGENDADO */}
        <div
          style={{
            position: "absolute",
            left: (CAL.w - BTN.w) / 2,
            top: BTN.cy - (CAL.cy - CAL.h / 2) - BTN.h / 2,
            width: BTN.w,
            height: BTN.h,
            borderRadius: 40,
            background: conf > 0.02 ? `linear-gradient(180deg, ${C.goldLight}, ${C.gold})` : "#0d0d0d",
            border: `3px solid ${C.gold}`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 10,
            transform: `scale(${press * (conf > 0.02 ? 0.9 + 0.1 * conf : 1)})`,
            boxShadow: conf > 0.02 ? `0 0 ${40 * conf}px rgba(209,181,125,0.9)` : "0 0 16px rgba(209,181,125,0.25)",
          }}
        >
          {conf > 0.02 ? (
            <>
              <Check size={44} progress={checkP} />
              <span style={{ color: "#0b0b0b", fontWeight: 900, fontSize: 30, letterSpacing: 3 }}>AGENDADO</span>
            </>
          ) : (
            <span style={{ color: C.gold, fontWeight: 900, fontSize: 32, letterSpacing: 4 }}>AGENDAR</span>
          )}
        </div>
      </div>
      <Shockwave cx={BTN.cx} cy={BTN.cy} at={abs(T.marks.confirm)} maxR={260} dur={28} />
      <Burst cx={BTN.cx} cy={BTN.cy} at={abs(T.marks.confirm)} seed="cal" count={34} spread={260} dur={50} gold={0.9} />

      {/* personagem */}
      <StickFigure
        x={wk.x}
        y={GROUND_Y}
        phase={wk.phase}
        walking={wk.walking}
        arm={reach > 0 ? { kind: "reach", angle, amount: reach } : { kind: "swing" }}
      />
    </AbsoluteFill>
  );
};
