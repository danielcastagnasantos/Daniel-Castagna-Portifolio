// Decupagem: planos, movimentos de câmera e motion blur de quadro inteiro.

import { Cam, Shot, keysAt } from "../../engine/camera";
import { ease, lerp, smoothstep } from "../../engine/math";
import { heroSupportY } from "./hero";
import { T } from "./timeline";

/** Média gaussiana da altura de apoio do herói — câmera que antecipa e suaviza. */
const smoothSupport = (t: number) => {
  let acc = 0;
  let wsum = 0;
  for (let i = -10; i <= 10; i++) {
    const dt = (i / 10) * 0.42;
    const w = Math.exp(-(dt * dt) / (2 * 0.16 * 0.16));
    acc += heroSupportY(t + dt) * w;
    wsum += w;
  }
  return acc / wsum;
};

const followZoom = (t: number) => {
  if (t < 22.75) return lerp(1.98, 1.86, smoothstep(17.75, 22.75, t));
  if (t < 27.25) return lerp(1.86, 1.5, smoothstep(22.75, 27.25, t));
  return lerp(1.5, 1.74, smoothstep(27.3, 28.1, t));
};

const follow = (t: number): Cam => ({
  x: lerp(-52, -36, smoothstep(22, 27, t)),
  y: smoothSupport(t) - lerp(185, 210, smoothstep(22, 27.25, t)),
  zoom: followZoom(t),
  rot: 0,
});

const EXPLO_KEYS = [
  { t: T.drop, x: -25, y: -330, zoom: 2.4 },
  { t: T.drop + 0.17, x: -10, y: -520, zoom: 1.62, ease: ease.outCubic },
];

const climb = (t: number): Cam => {
  if (t < T.drop + 0.17) return keysAt(EXPLO_KEYS, t);
  const a = keysAt(EXPLO_KEYS, T.drop + 0.17);
  const b = follow(t);
  const w = ease.inOutCubic(smoothstep(T.drop + 0.17, T.land8 + 0.25, t));
  return { x: lerp(a.x, b.x, w), y: lerp(a.y, b.y, w), zoom: Math.exp(lerp(Math.log(a.zoom), Math.log(b.zoom), w)), rot: 0 };
};

const whipStart = follow(T.whip);

export const SHOTS: Shot[] = [
  {
    name: "abismo-aberto",
    start: -1,
    end: T.cut2,
    keys: [
      { t: 0, x: -178, y: -468, zoom: 1.5 },
      { t: T.cut2, x: -166, y: -455, zoom: 1.6, ease: ease.inOutSine },
    ],
  },
  {
    name: "construindo",
    start: T.cut2,
    end: T.cutEnemies,
    keys: [
      { t: T.cut2, x: 0, y: -250, zoom: 2.5 },
      { t: 4.25, x: 4, y: -305, zoom: 2.42, ease: ease.inOutSine },
      { t: 5.6, x: 0, y: -296, zoom: 2.45, ease: ease.inOutSine },
      { t: T.cutEnemies, x: -24, y: -336, zoom: 2.52, ease: ease.inOutSine },
    ],
  },
  {
    name: "criticos-com-raiva",
    start: T.cutEnemies,
    end: T.burialShot,
    keys: [
      { t: T.cutEnemies, x: -362, y: -958, zoom: 2.45 },
      { t: T.burialShot, x: -360, y: -985, zoom: 2.62, ease: ease.inOutSine },
    ],
  },
  {
    name: "soterramento",
    start: T.burialShot,
    end: T.pileShot,
    keys: [
      { t: T.burialShot, x: -190, y: -520, zoom: 1.62 },
      { t: T.pileShot, x: -150, y: -485, zoom: 1.76, ease: ease.inOutSine },
    ],
  },
  {
    name: "escombros",
    start: T.pileShot,
    end: T.celebrate,
    keys: [
      { t: T.pileShot, x: -18, y: -350, zoom: 2.8 },
      { t: T.celebrate, x: -24, y: -385, zoom: 3.02, ease: ease.inOutSine },
    ],
  },
  {
    name: "falsa-vitoria",
    start: T.celebrate,
    end: T.pullBack,
    keys: [
      { t: T.celebrate, x: -366, y: -962, zoom: 2.58 },
      { t: T.pullBack, x: -360, y: -948, zoom: 2.4, ease: ease.inOutSine },
    ],
  },
  {
    name: "despertar",
    start: T.pullBack,
    end: T.drop,
    keys: [
      { t: T.pullBack, x: -215, y: -560, zoom: 1.5 },
      { t: 15.4, x: -180, y: -505, zoom: 1.66, ease: ease.inOutSine },
      { t: T.drop, x: -25, y: -330, zoom: 2.4, ease: ease.inCubic },
    ],
  },
  { name: "virada", start: T.drop, end: T.whip, fn: climb },
  {
    name: "chicote-torre",
    start: T.whip,
    end: T.whipEnd,
    keys: [
      { t: T.whip, x: whipStart.x, y: whipStart.y, zoom: whipStart.zoom },
      { t: 28.47, x: -40, y: -1110, zoom: 2.95, ease: ease.inCubic },
      { t: T.whipEnd, x: -185, y: -948, zoom: 2.45, ease: ease.outCubic },
    ],
    blur: () => 9,
  },
  {
    name: "criticos-apavorados",
    start: T.whipEnd,
    end: T.heroTop,
    keys: [
      { t: T.whipEnd, x: -185, y: -948, zoom: 2.45 },
      { t: T.heroTop, x: -190, y: -955, zoom: 2.56, ease: ease.inOutSine },
    ],
  },
  {
    name: "topo-pausa",
    start: T.heroTop,
    end: T.peeShot,
    keys: [
      { t: T.heroTop, x: 18, y: -1290, zoom: 2.85 },
      { t: T.peeShot, x: 22, y: -1296, zoom: 2.98, ease: ease.inOutSine },
    ],
  },
  {
    name: "final-comico",
    start: T.peeShot,
    end: 99,
    keys: [
      { t: T.peeShot, x: -330, y: -960, zoom: 2.38 },
      { t: T.end, x: -430, y: -955, zoom: 2.3, ease: ease.inOutSine },
    ],
  },
];
