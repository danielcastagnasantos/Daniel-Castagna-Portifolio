import timeline from "./timeline.json";

export const T = timeline;
export const FPS = T.fps;
export const W = T.width;
export const H = T.height;

export const C = {
  black: "#070707",
  white: "#F9F9F8",
  gold: "#D1B57D",
  goldLight: "#EAD6A6",
  goldDark: "#9C7F48",
  red: "#C62539",
  gray: "#8C8C8C",
};

export const FONT = "Montserrat, sans-serif";

/** segundos -> frames */
export const f = (s: number) => Math.round(s * FPS);

/** gradiente dourado usado em textos e traços */
export const GOLD_GRADIENT = `linear-gradient(180deg, ${C.goldLight} 0%, ${C.gold} 45%, ${C.goldDark} 100%)`;

export const goldText: React.CSSProperties = {
  backgroundImage: GOLD_GRADIENT,
  WebkitBackgroundClip: "text",
  backgroundClip: "text",
  color: "transparent",
};

/** linha do chão pontilhada (mesma altura relativa do EP11) */
export const GROUND_Y = 1170;
