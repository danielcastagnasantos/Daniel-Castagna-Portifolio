// Legenda grande, frase por frase, com a palavra falada em dourado.
import React from "react";
import { clamp } from "../../engine/math";
import { CAPTIONS } from "./timing";
import { C, FONT, snap } from "./ui";

export const CAPTION_Y = 1475; // centro da legenda (acima da interface das plataformas)

type Line = { t0: number; t1: number; big?: boolean; tokens: { text: string; t0: number; t1: number }[] };
export const Captions: React.FC<{ t: number; lines?: Line[] }> = ({ t, lines = CAPTIONS }) => {
  const line = lines.find((l) => t >= l.t0 && t < l.t1);
  if (!line) return null;
  const pop = snap(t, line.t0, 22, 0.5);
  const out = clamp((line.t1 - t) / 0.08);
  const chars = line.tokens.reduce((n, k) => n + k.text.length + 1, 0);
  const size = (line as Line).big ? 200 : chars > 26 ? 82 : chars > 18 ? 94 : 108;
  return (
    <>
    <div
      style={{
        position: "absolute",
        left: -100,
        right: -100,
        top: CAPTION_Y - 190,
        height: 380,
        background: "radial-gradient(ellipse 50% 50% at 50% 50%, rgba(0,0,0,0.62) 0%, rgba(0,0,0,0.35) 55%, rgba(0,0,0,0) 100%)",
        opacity: out * Math.min(1, pop * 2),
      }}
    />
    <div
      style={{
        position: "absolute",
        left: 70,
        right: 70,
        top: CAPTION_Y,
        transform: `translateY(-50%) scale(${0.82 + 0.18 * pop})`,
        opacity: out,
        display: "flex",
        flexWrap: "wrap",
        justifyContent: "center",
        alignItems: "baseline",
        columnGap: size * 0.26,
        rowGap: 0,
        fontFamily: FONT.display,
        fontSize: size,
        lineHeight: 1.08,
        textTransform: "uppercase",
        textAlign: "center",
      }}
    >
      {line.tokens.map((k, i) => {
        const on = t >= k.t0 - 0.02;
        const speaking = t >= k.t0 - 0.02 && t < k.t1 + 0.06;
        const lift = speaking ? 1 : 0;
        return (
          <span
            key={i}
            style={{
              color: speaking ? C.gold : on ? C.white : "#8f8f8f",
              transform: `translateY(${-6 * lift}px)`,
              display: "inline-block",
              WebkitTextStroke: "3px #000",
              paintOrder: "stroke fill",
              textShadow: speaking
                ? `0 0 26px rgba(255,190,61,0.55), 0 6px 0 #000, 0 8px 18px rgba(0,0,0,0.9)`
                : "0 6px 0 #000, 0 8px 18px rgba(0,0,0,0.9)",
            }}
          >
            {k.text}
          </span>
        );
      })}
    </div>
    </>
  );
};
