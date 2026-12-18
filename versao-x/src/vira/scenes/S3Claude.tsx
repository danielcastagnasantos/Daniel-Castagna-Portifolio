import React from "react";
import { AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { C, f, FONT, T } from "../theme";
import { ClaudeSpark } from "../components/Icons";
import { GoldGlow } from "../components/FX";

const START = T.scenes.s3[0];
const TEXT = "Até quando você vai continuar falando que amanhã começa?";

/** CENA 03 — interface minimalista do Claude escrevendo o texto do episódio */
export const S3Claude: React.FC = () => {
  const frame = useCurrentFrame(); // relativo ao início da cena
  const { fps } = useVideoConfig();
  const abs = (s: number) => f(s - START);

  const panelIn = spring({ frame, fps, config: { damping: 20, stiffness: 110 } });
  const bubble = spring({ frame: frame - abs(8.72), fps, config: { damping: 15, stiffness: 160 } });
  const thinking = frame >= abs(8.95) && frame < abs(T.marks.typeStart);
  const typedChars = Math.floor(
    interpolate(frame, [abs(T.marks.typeStart), abs(T.marks.typeEnd)], [0, TEXT.length], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }),
  );
  const typed = TEXT.slice(0, typedChars);
  const cursorOn = Math.floor(frame / 16) % 2 === 0 || (typedChars > 0 && typedChars < TEXT.length);
  const sparkRot = frame * (thinking ? 3.2 : 0.6);
  const sparkPulse = thinking ? 1 + 0.12 * Math.sin(frame / 3) : 1;
  const respIn = interpolate(frame, [abs(8.95), abs(9.15)], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  // destaca "amanhã" em dourado enquanto digita
  const renderTyped = () => {
    const key = "amanhã";
    const idx = TEXT.indexOf(key);
    const parts: React.ReactNode[] = [];
    for (let i = 0; i < typed.length; i++) {
      const inKey = i >= idx && i < idx + key.length;
      parts.push(
        <span key={i} style={{ color: inKey ? C.gold : C.white }}>
          {typed[i]}
        </span>,
      );
    }
    return parts;
  };

  return (
    <AbsoluteFill>
      <GoldGlow cx={540} cy={700} r={620} intensity={0.55} />
      <div
        style={{
          position: "absolute",
          left: 80,
          top: 290,
          width: 920,
          height: 900,
          borderRadius: 40,
          background: "linear-gradient(180deg, rgba(20,20,20,0.96) 0%, rgba(12,12,12,0.96) 100%)",
          border: "1.5px solid rgba(209,181,125,0.28)",
          boxShadow: "0 40px 120px rgba(0,0,0,0.75), inset 0 1px 0 rgba(255,255,255,0.05)",
          transform: `translateY(${(1 - panelIn) * 90}px) scale(${0.96 + 0.04 * panelIn})`,
          opacity: panelIn,
          overflow: "hidden",
          fontFamily: FONT,
        }}
      >
        {/* cabeçalho */}
        <div style={{ display: "flex", alignItems: "center", gap: 22, padding: "34px 44px 26px" }}>
          <ClaudeSpark size={58} rotate={sparkRot} pulse={sparkPulse} />
          <div style={{ color: C.white, fontWeight: 800, fontSize: 42, letterSpacing: 0.5 }}>Claude</div>
          <div style={{ flex: 1 }} />
          {[0, 1, 2].map((i) => (
            <div key={i} style={{ width: 12, height: 12, borderRadius: 6, background: "rgba(255,255,255,0.18)" }} />
          ))}
        </div>
        <div
          style={{
            height: 2,
            margin: "0 44px",
            backgroundImage: "linear-gradient(90deg, rgba(209,181,125,0.6) 50%, transparent 50%)",
            backgroundSize: "10px 2px",
            opacity: 0.6,
          }}
        />
        {/* pedido do usuário */}
        <div style={{ display: "flex", justifyContent: "flex-end", padding: "40px 44px 0" }}>
          <div
            style={{
              maxWidth: 760,
              padding: "24px 30px",
              borderRadius: "28px 28px 8px 28px",
              background: "#1C1C1C",
              border: "1.5px solid rgba(255,255,255,0.10)",
              color: "rgba(249,249,248,0.92)",
              fontWeight: 700,
              fontSize: 34,
              lineHeight: 1.3,
              transform: `scale(${bubble})`,
              transformOrigin: "100% 100%",
              opacity: bubble,
            }}
          >
            Crie o roteiro do EP11 do Versão X.
          </div>
        </div>
        {/* resposta */}
        <div style={{ padding: "44px 44px 0", opacity: respIn }}>
          <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 26 }}>
            <ClaudeSpark size={34} rotate={sparkRot} pulse={sparkPulse} />
            <div style={{ color: C.gold, fontWeight: 800, fontSize: 26, letterSpacing: 6 }}>
              {thinking ? "ESCREVENDO" + ".".repeat(1 + (Math.floor(frame / 8) % 3)) : "ROTEIRO · CENA 1"}
            </div>
          </div>
          <div style={{ fontWeight: 800, fontSize: 64, lineHeight: 1.16, color: C.white, letterSpacing: -0.5, minHeight: 300 }}>
            {renderTyped()}
            <span
              style={{
                display: "inline-block",
                width: 6,
                height: 62,
                marginLeft: 6,
                verticalAlign: "-8px",
                background: C.gold,
                opacity: cursorOn ? 1 : 0,
                boxShadow: "0 0 12px rgba(209,181,125,0.9)",
              }}
            />
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/** timeline de teclas para o som de digitação (exportado para o mixer via timeline.json) */
export const TYPE_TEXT = TEXT;
