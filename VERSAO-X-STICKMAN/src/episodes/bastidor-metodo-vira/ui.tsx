// Peças visuais compartilhadas do bastidor (identidade Versão X).
import React, { useEffect, useState } from "react";
import { continueRender, delayRender, staticFile } from "remotion";
import { clamp, ease } from "../../engine/math";
import { TransformeAsCriticas } from "../transforme-as-criticas/Episode";

export const C = {
  bg: "#050505",
  white: "#F5F5F5",
  gold: "#FFBE3D",
  goldGlow: "#FFDA83",
  gray: "#393939",
  dim: "#8a8a8a",
  panel: "#0c0c0c",
  panel2: "#121212",
};

export const FONT = {
  display: "Anton, Impact, sans-serif",
  ui: "Inter, Arial, sans-serif",
  mono: "'JetBrains Mono', monospace",
};

const FACES: [string, string, string][] = [
  ["Anton", "fonts/Anton.woff2", "400"],
  ["Inter", "fonts/Inter-400.woff2", "400"],
  ["Inter", "fonts/Inter-600.woff2", "600"],
  ["Inter", "fonts/Inter-800.woff2", "800"],
  ["JetBrains Mono", "fonts/JetBrainsMono-400.woff2", "400"],
  ["JetBrains Mono", "fonts/JetBrainsMono-700.woff2", "700"],
];
let fontsP: Promise<void> | null = null;
const loadAll = () => {
  if (!fontsP) {
    fontsP = Promise.all(
      FACES.map(([fam, src, weight]) =>
        new FontFace(fam, `url(${staticFile(src)})`, { weight }).load().then((f) => {
          (document.fonts as unknown as { add: (f: FontFace) => void }).add(f);
        }),
      ),
    ).then(() => undefined);
  }
  return fontsP;
};
/** Segura o render até todas as fontes do bastidor estarem prontas. */
export const useFonts = () => {
  const [h] = useState(() => delayRender("fontes do bastidor"));
  useEffect(() => {
    loadAll().then(() => continueRender(h));
  }, [h]);
};

/** 0→1 entre a e b com easing. */
export const prog = (t: number, a: number, b: number, e: (x: number) => number = ease.outCubic) =>
  e(clamp((t - a) / (b - a)));
/** visível entre [a,b] com rampas de entrada/saída. */
export const win = (t: number, a: number, b: number, fin = 0.25, fout = 0.25) =>
  Math.min(clamp((t - a) / fin), clamp((b - t) / fout));
/** mola amortecida simples para "snap" (0→1 com overshoot). */
export const snap = (t: number, t0: number, k = 16, z = 0.45) => {
  if (t <= t0) return 0;
  const a = t - t0;
  return 1 - Math.exp(-z * k * a) * Math.cos(k * Math.sqrt(1 - z * z) * a);
};

/** Episódio do Versão X renderizado ao vivo (mesmo motor, quadro exato). */
export const EpisodeAt: React.FC<{ time: number; filter?: string }> = ({ time, filter }) => (
  <div style={{ position: "absolute", inset: 0, filter }}>
    <TransformeAsCriticas withAudio={false} stillTime={time} />
  </div>
);

/** Poeira flutuante determinística (camada de fundo do canal). */
export const Dust: React.FC<{ t: number; n?: number; gold?: number }> = ({ t, n = 46, gold = 0 }) => (
  <>
    {Array.from({ length: n }, (_, i) => {
      const h = (k: number) => {
        const x = Math.sin(i * 127.1 + k * 311.7) * 43758.5453;
        return x - Math.floor(x);
      };
      const sp = 8 + h(1) * 26;
      const x = (h(2) * 1180 + Math.sin(t * 0.3 + i) * 20) % 1180 - 50;
      const y = ((h(3) * 2100 - t * sp) % 2100 + 2100) % 2100 - 90;
      const r = 1 + h(4) * 2.6;
      const isGold = h(5) < gold;
      const a = (0.15 + h(6) * 0.4) * (0.6 + 0.4 * Math.sin(t * (1 + h(7)) + i));
      return (
        <div
          key={i}
          style={{
            position: "absolute",
            left: x,
            top: y,
            width: r * 2,
            height: r * 2,
            borderRadius: r,
            background: isGold ? C.goldGlow : "#d8d8d8",
            opacity: a,
            boxShadow: isGold ? `0 0 ${r * 4}px ${C.gold}` : undefined,
          }}
        />
      );
    })}
  </>
);

/** Selo do canal no topo. */
export const ChannelTag: React.FC<{ o: number }> = ({ o }) => (
  <div
    style={{
      position: "absolute",
      top: 128,
      left: 0,
      right: 0,
      display: "flex",
      justifyContent: "center",
      opacity: o,
    }}
  >
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 14,
        padding: "10px 22px",
        border: `2px solid ${C.gray}`,
        borderRadius: 999,
        background: "rgba(10,10,10,0.85)",
        fontFamily: FONT.ui,
        fontWeight: 800,
        fontSize: 26,
        letterSpacing: 4,
        color: C.white,
      }}
    >
      <span style={{ width: 12, height: 12, borderRadius: 6, background: C.gold, boxShadow: `0 0 12px ${C.gold}` }} />
      VERSÃO X <span style={{ color: C.dim }}>·</span> <span style={{ color: C.gold }}>BASTIDOR</span>
    </div>
  </div>
);

/** Pílula dourada de destaque (números do material). */
export const Badge: React.FC<{ text: string; p: number; style?: React.CSSProperties; dark?: boolean }> = ({
  text,
  p,
  style,
  dark,
}) => (
  <div
    style={{
      position: "absolute",
      padding: "14px 30px 10px",
      borderRadius: 18,
      background: dark ? "rgba(8,8,8,0.92)" : C.gold,
      border: dark ? `3px solid ${C.gold}` : undefined,
      color: dark ? C.gold : "#141005",
      fontFamily: FONT.display,
      fontSize: 64,
      letterSpacing: 1,
      lineHeight: 1,
      whiteSpace: "nowrap",
      boxShadow: `0 10px 40px rgba(0,0,0,0.6), 0 0 ${30 * p}px rgba(255,190,61,0.45)`,
      transform: `scale(${0.4 + 0.6 * p}) rotate(${(1 - p) * -8}deg)`,
      opacity: clamp(p * 3),
      ...style,
    }}
  >
    {text}
  </div>
);
