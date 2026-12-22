// Anúncio do Método VIRA — "A flecha" (1080×1920, 60 fps).
// Canvas (holograma) + capa oficial + "link na bio" + legenda palavra a palavra.
import React from "react";
import { AbsoluteFill, Audio, Img, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { CanvasStage } from "../../engine/CanvasStage";
import { clamp, ease } from "../../engine/math";
import { FONT, snap, useFonts } from "../bastidor-metodo-vira/ui";
import { drawFrame } from "./scene";
import { CAPTIONS, S, wt } from "./timing";

const LIME = "#c6ff3d";
const prog = (t: number, a: number, b: number, e = ease.outCubic) => e(clamp((t - a) / (b - a)));

const Captions: React.FC<{ t: number }> = ({ t }) => {
  const line = CAPTIONS.find((l) => t >= l.t0 && t < l.t1);
  if (!line) return null;
  const pop = snap(t, line.t0, 24, 0.5);
  const out = clamp((line.t1 - t) / 0.07);
  const big = !!line.big;
  const size = big ? 170 : 86;
  return (
    <div
      style={{
        position: "absolute",
        left: 60,
        right: 60,
        top: big ? 960 : 1050,
        transform: `translateY(-50%) scale(${0.8 + 0.2 * pop})`,
        opacity: out,
        display: "flex",
        flexWrap: "wrap",
        justifyContent: "center",
        columnGap: size * 0.24,
        fontFamily: big ? FONT.display : FONT.ui,
        fontWeight: 800,
        fontSize: size,
        lineHeight: 1.12,
        textAlign: "center",
        letterSpacing: big ? 2 : -1,
      }}
    >
      {line.tokens.map((k, i) => {
        const speaking = t >= k.t0 - 0.02 && t < k.t1 + 0.08;
        const s = speaking ? 1 + 0.08 * (1 - clamp((t - k.t0) / 0.12)) : 1;
        return (
          <span
            key={i}
            style={{
              display: "inline-block",
              transform: `scale(${s})`,
              color: k.accent ? LIME : "#ffffff",
              WebkitTextStroke: big ? "0" : "10px #000",
              paintOrder: "stroke fill",
              textShadow: k.accent
                ? "0 0 22px rgba(170,255,60,0.55), 0 5px 0 #000, 0 8px 22px rgba(0,0,0,0.95)"
                : "0 5px 0 #000, 0 8px 22px rgba(0,0,0,0.95)",
            }}
          >
            {k.text}
          </span>
        );
      })}
    </div>
  );
};

/** capa oficial do Método VIRA em moldura de holograma */
const Cover: React.FC<{ t: number }> = ({ t }) => {
  const a = prog(t, wt(74) - 0.2, wt(74) + 0.3);
  if (t < S.cta || a <= 0) return null;
  const k = snap(t, wt(74) - 0.2, 14, 0.5);
  const reveal = prog(t, wt(74) - 0.2, wt(74) + 0.45, ease.inOutCubic);
  const sway = Math.sin((t - S.cta) * 1.3) * 6;
  const flash = t > S.arrow + 0.28 ? Math.exp(-(t - S.arrow - 0.28) * 4) : 0;
  return (
    <div
      style={{
        position: "absolute",
        left: 540 - 205,
        top: 120,
        width: 410,
        height: 599,
        perspective: 1400,
        opacity: a,
      }}
    >
      <div
        style={{
          width: "100%",
          height: "100%",
          transform: `rotateY(${sway}deg) rotateX(4deg) scale(${0.75 + 0.25 * k})`,
          borderRadius: 18,
          overflow: "hidden",
          border: `4px solid ${LIME}`,
          boxShadow: `0 0 ${50 + 80 * flash}px rgba(150,255,60,${0.6 + 0.4 * flash}), 0 0 140px rgba(110,255,40,0.3)`,
          clipPath: `inset(${(1 - reveal) * 100}% 0 0 0)`,
          position: "relative",
        }}
      >
        <Img src={staticFile("bastidor/capa-metodo-vira.jpg")} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        {/* varredura de holograma */}
        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            top: `${((t - S.cta) * 45) % 130 - 15}%`,
            height: "12%",
            background: "linear-gradient(180deg, rgba(180,255,90,0) 0%, rgba(180,255,90,0.22) 50%, rgba(180,255,90,0) 100%)",
          }}
        />
      </div>
    </div>
  );
};

const LinkNaBio: React.FC<{ t: number }> = ({ t }) => {
  if (t < S.link) return null;
  const k = snap(t, S.link, 18, 0.45);
  const flash = t > S.arrow + 0.28 ? Math.exp(-(t - S.arrow - 0.28) * 3) : 0;
  const pulse = 1 + 0.03 * Math.sin((t - S.link) * 6);
  return (
    <div
      style={{
        position: "absolute",
        left: 0,
        right: 0,
        top: 790,
        display: "flex",
        justifyContent: "center",
        transform: `scale(${k * pulse})`,
      }}
    >
      <div
        style={{
          background: LIME,
          color: "#061202",
          fontFamily: FONT.display,
          fontSize: 76,
          letterSpacing: 3,
          padding: "10px 46px 14px",
          borderRadius: 999,
          boxShadow: `0 0 ${40 + 90 * flash}px rgba(170,255,60,${0.7 + 0.3 * flash}), 0 10px 0 #2b5c0c`,
        }}
      >
        LINK NA BIO
      </div>
    </div>
  );
};

export type AnuncioProps = { withAudio?: boolean; stillTime?: number; noCaptions?: boolean };

export const AnuncioFlecha: React.FC<AnuncioProps> = ({ withAudio = true, stillTime, noCaptions }) => {
  useFonts();
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = stillTime ?? frame / fps;
  return (
    <AbsoluteFill style={{ backgroundColor: "#010302", overflow: "hidden" }}>
      <CanvasStage draw={drawFrame} timeOffset={stillTime !== undefined ? stillTime - frame / fps : 0} />
      <Cover t={t} />
      <LinkNaBio t={t} />
      {noCaptions ? null : <Captions t={t} />}
      {withAudio ? <Audio src={staticFile("flecha/mix.wav")} /> : null}
    </AbsoluteFill>
  );
};
