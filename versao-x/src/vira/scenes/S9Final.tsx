import React from "react";
import { AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { C, f, FONT, GOLD_GRADIENT, T } from "../theme";
import { VXLogo } from "../components/VXLogo";
import { Burst, Flash, GoldGlow, Rings, Shockwave } from "../components/FX";

const START = T.scenes.s9[0];

/** CENA 09 — tela final: VX, MÉTODO VIRA, LANÇAMENTO, R$ 27 e LINK NA BIO */
/**
 * Props opcionais (versão com gancho), em segundos relativos ao início da cena:
 * ctaAt  — o botão entra antes, com "COMECE HOJE" (resposta ao "não deixa pra amanhã");
 * linkAt — momento em que o botão vira "LINK NA BIO".
 */
export const S9Final: React.FC<{ ctaAt?: number; linkAt?: number }> = ({ ctaAt, linkAt }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const abs = (s: number) => f(s - START);
  const priceF = abs(T.marks.price);
  const labelF = linkAt !== undefined ? f(linkAt) : abs(T.marks.linkBio);
  const linkF = ctaAt !== undefined ? f(ctaAt) : labelF;
  const swap = ctaAt !== undefined ? interpolate(frame, [labelF - 4, labelF + 6], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) : 1;

  const logo = interpolate(frame, [0, 40], [0, 1], { extrapolateRight: "clamp" });
  const title = interpolate(frame, [6, 30], [0, 1], { extrapolateRight: "clamp", easing: Easing.out(Easing.cubic) });
  const lanc = interpolate(frame, [abs(29.45), abs(29.8)], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const pk = interpolate(frame, [priceF - 2, priceF + 12], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.exp) });
  const sweepPos = interpolate(frame, [priceF + 10, priceF + 60], [-40, 140], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const btn = spring({ frame: frame - linkF, fps, config: { damping: 10, stiffness: 160, mass: 0.8 } });
  const btnPulse = frame > linkF + 20 ? 1 + 0.035 * Math.sin((frame - linkF) / 9) : 1;
  const glowI = frame >= priceF ? 0.9 + 0.25 * Math.sin(frame / 10) : 0.35;
  const shake = frame >= priceF && frame - priceF < 12 ? Math.sin(frame * 2.9) * (12 - (frame - priceF)) * 0.9 : 0;

  return (
    <AbsoluteFill style={{ fontFamily: FONT, transform: `translate(${shake}px, ${shake * 0.5}px)` }}>
      <Rings cx={540} cy={900} base={260} step={120} n={7} opacity={0.9} />
      <GoldGlow cx={540} cy={900} r={640} intensity={glowI} />

      <div style={{ opacity: logo }}>
        <VXLogo cx={540} cy={215} size={112} appear={logo} />
      </div>

      {/* MÉTODO VIRA */}
      <div
        style={{
          position: "absolute",
          top: 520,
          width: 1080,
          textAlign: "center",
          fontWeight: 900,
          fontSize: 108,
          letterSpacing: 4,
          color: C.white,
          opacity: title,
          transform: `translateY(${(1 - title) * 30}px)`,
          filter: `blur(${(1 - title) * 8}px)`,
          textShadow: "0 0 30px rgba(255,255,255,0.18)",
        }}
      >
        MÉTODO VIRA
      </div>
      {/* LANÇAMENTO */}
      <div style={{ position: "absolute", top: 662, width: 1080, display: "flex", justifyContent: "center", alignItems: "center", gap: 22, opacity: lanc }}>
        <div style={{ width: 90 * lanc, height: 2, background: C.gold }} />
        <div style={{ color: C.gold, fontWeight: 800, fontSize: 38, letterSpacing: 16, paddingLeft: 16 }}>LANÇAMENTO</div>
        <div style={{ width: 90 * lanc, height: 2, background: C.gold }} />
      </div>

      {/* PREÇO */}
      {frame >= priceF - 2 && (
        <div
          style={{
            position: "absolute",
            top: 735,
            width: 1080,
            display: "flex",
            justifyContent: "center",
            alignItems: "flex-start",
            gap: 14,
            opacity: pk,
            transform: `scale(${1.55 - 0.55 * pk})`,
            filter: `blur(${(1 - pk) * 18}px) drop-shadow(0 0 ${36 * glowI}px rgba(209,181,125,0.6))`,
          }}
        >
          <span
            style={{
              fontWeight: 900,
              fontSize: 110,
              marginTop: 52,
              backgroundImage: GOLD_GRADIENT,
              WebkitBackgroundClip: "text",
              color: "transparent",
            }}
          >
            R$
          </span>
          <span
            style={{
              fontWeight: 900,
              fontSize: 330,
              lineHeight: 1,
              letterSpacing: -10,
              backgroundImage: `linear-gradient(100deg, rgba(255,255,255,0) ${sweepPos - 14}%, rgba(255,250,235,0.95) ${sweepPos}%, rgba(255,255,255,0) ${sweepPos + 14}%), ${GOLD_GRADIENT}`,
              WebkitBackgroundClip: "text",
              color: "transparent",
            }}
          >
            27
          </span>
        </div>
      )}
      <Shockwave cx={540} cy={900} at={priceF} maxR={950} dur={44} width={6} />
      <Shockwave cx={540} cy={900} at={priceF + 8} maxR={700} dur={40} width={3} color="rgba(255,255,255,0.55)" />
      <Burst cx={540} cy={900} at={priceF} seed="price" count={80} spread={820} dur={90} />
      <Flash at={priceF} dur={18} max={0.4} />

      {/* LINK NA BIO */}
      {frame >= linkF && (
        <div
          style={{
            position: "absolute",
            left: 540 - 290,
            top: 1132,
            width: 580,
            height: 120,
            borderRadius: 60,
            border: `3.5px solid ${C.gold}`,
            background: "linear-gradient(180deg, rgba(209,181,125,0.16), rgba(209,181,125,0.05))",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 18,
            transform: `scale(${btn * btnPulse})`,
            boxShadow: `0 0 ${30 + 20 * Math.sin(frame / 9)}px rgba(209,181,125,0.45), inset 0 0 24px rgba(209,181,125,0.12)`,
          }}
        >
          {swap < 1 && (
            <span style={{ position: "absolute", color: C.gold, fontWeight: 900, fontSize: 50, letterSpacing: 6, opacity: 1 - swap, transform: `translateY(${-24 * swap}px)` }}>
              COMECE HOJE
            </span>
          )}
          <div style={{ display: "flex", alignItems: "center", gap: 18, opacity: swap, transform: `translateY(${24 * (1 - swap)}px)` }}>
            <span style={{ color: C.gold, fontWeight: 900, fontSize: 50, letterSpacing: 6 }}>LINK NA BIO</span>
            <svg width={40} height={40} viewBox="0 0 40 40">
              <path d="M20 34 L20 8 M9 18 L20 7 L31 18" stroke={C.gold} strokeWidth={5} fill="none" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
        </div>
      )}
      <Shockwave cx={540} cy={1192} at={linkF + 2} maxR={360} dur={30} width={3} />
      {labelF !== linkF && <Shockwave cx={540} cy={1192} at={labelF + 2} maxR={420} dur={30} width={3} />}
    </AbsoluteFill>
  );
};
