// Utilidades matemáticas determinísticas (todo o filme é função pura do tempo).

export type Vec = { x: number; y: number };

export const v = (x: number, y: number): Vec => ({ x, y });
export const add = (a: Vec, b: Vec): Vec => ({ x: a.x + b.x, y: a.y + b.y });
export const sub = (a: Vec, b: Vec): Vec => ({ x: a.x - b.x, y: a.y - b.y });
export const mul = (a: Vec, s: number): Vec => ({ x: a.x * s, y: a.y * s });
export const len = (a: Vec) => Math.hypot(a.x, a.y);
export const dist = (a: Vec, b: Vec) => Math.hypot(a.x - b.x, a.y - b.y);
export const norm = (a: Vec): Vec => {
  const l = len(a) || 1;
  return { x: a.x / l, y: a.y / l };
};
export const rotate = (a: Vec, ang: number): Vec => {
  const c = Math.cos(ang);
  const s = Math.sin(ang);
  return { x: a.x * c - a.y * s, y: a.x * s + a.y * c };
};
export const lerpV = (a: Vec, b: Vec, t: number): Vec => ({
  x: a.x + (b.x - a.x) * t,
  y: a.y + (b.y - a.y) * t,
});

export const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const invLerp = (a: number, b: number, x: number) =>
  clamp((x - a) / (b - a));
export const remap = (x: number, a: number, b: number, c: number, d: number) =>
  lerp(c, d, invLerp(a, b, x));
export const smoothstep = (a: number, b: number, x: number) => {
  const t = invLerp(a, b, x);
  return t * t * (3 - 2 * t);
};
export const smootherstep = (a: number, b: number, x: number) => {
  const t = invLerp(a, b, x);
  return t * t * t * (t * (t * 6 - 15) + 10);
};

export const ease = {
  linear: (t: number) => t,
  inQuad: (t: number) => t * t,
  outQuad: (t: number) => 1 - (1 - t) * (1 - t),
  inOutQuad: (t: number) =>
    t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2,
  inCubic: (t: number) => t * t * t,
  outCubic: (t: number) => 1 - Math.pow(1 - t, 3),
  inOutCubic: (t: number) =>
    t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2,
  outQuart: (t: number) => 1 - Math.pow(1 - t, 4),
  inQuart: (t: number) => t * t * t * t,
  inOutSine: (t: number) => -(Math.cos(Math.PI * t) - 1) / 2,
  outBack: (t: number, s = 1.70158) =>
    1 + (s + 1) * Math.pow(t - 1, 3) + s * Math.pow(t - 1, 2),
  outExpo: (t: number) => (t >= 1 ? 1 : 1 - Math.pow(2, -10 * t)),
  inExpo: (t: number) => (t <= 0 ? 0 : Math.pow(2, 10 * t - 10)),
};

/** Interpolação suave entre a e b no intervalo de tempo [t0,t1]. */
export const tween = (
  t: number,
  t0: number,
  t1: number,
  a: number,
  b: number,
  fn: (x: number) => number = ease.inOutCubic,
) => lerp(a, b, fn(invLerp(t0, t1, t)));

/** Resposta de mola amortecida a um degrau (0 → 1) — usado para assentamento. */
export const spring = (t: number, freq = 9, damping = 0.35) => {
  if (t <= 0) return 0;
  const w = 2 * Math.PI * freq;
  return 1 - Math.exp(-damping * w * t) * Math.cos(w * Math.sqrt(1 - damping * damping) * t);
};

/** Oscilação amortecida que começa em 1 e decai para 0. */
export const wobble = (t: number, freq = 8, decay = 6) =>
  t < 0 ? 0 : Math.exp(-decay * t) * Math.cos(2 * Math.PI * freq * t);

/** Pulso de impacto: sobe rápido e decai exponencialmente. */
export const impulse = (t: number, decay = 10) =>
  t < 0 ? 0 : Math.exp(-decay * t) * (1 - Math.exp(-60 * t));

// ------------------------------------------------------------------
// Ruído / aleatoriedade com semente
// ------------------------------------------------------------------

export const hash = (n: number) => {
  let x = Math.imul((n | 0) ^ 0x9e3779b9, 0x85ebca6b);
  x ^= x >>> 13;
  x = Math.imul(x, 0xc2b2ae35);
  x ^= x >>> 16;
  return (x >>> 0) / 4294967296;
};
export const hash2 = (a: number, b: number) => hash(Math.imul(a | 0, 73856093) ^ Math.imul(b | 0, 19349663));
export const rand = (seed: number, i: number, a = 0, b = 1) => lerp(a, b, hash2(seed, i));

/** Ruído de valor 1D suave (contínuo) em [-1,1]. */
export const noise1 = (x: number, seed = 0) => {
  const i = Math.floor(x);
  const f = x - i;
  const u = f * f * (3 - 2 * f);
  const a = hash2(seed, i) * 2 - 1;
  const b = hash2(seed, i + 1) * 2 - 1;
  return lerp(a, b, u);
};
/** Ruído fractal (2 oitavas). */
export const fbm = (x: number, seed = 0) => noise1(x, seed) * 0.66 + noise1(x * 2.13, seed + 17) * 0.34;

/** Movimento balístico: posição no tempo dt partindo de p0 com v0 e gravidade g. */
export const ballistic = (p0: Vec, v0: Vec, g: number, dt: number): Vec => ({
  x: p0.x + v0.x * dt,
  y: p0.y + v0.y * dt + 0.5 * g * dt * dt,
});
/** Velocidade inicial para ir de a até b em T segundos sob gravidade g. */
export const solveBallistic = (a: Vec, b: Vec, T: number, g: number): Vec => ({
  x: (b.x - a.x) / T,
  y: (b.y - a.y - 0.5 * g * T * T) / T,
});

export const TAU = Math.PI * 2;
export const angLerp = (a: number, b: number, t: number) => {
  let d = (b - a) % TAU;
  if (d > Math.PI) d -= TAU;
  if (d < -Math.PI) d += TAU;
  return a + d * t;
};

/** Bezier cúbica. */
export const bezier = (p0: Vec, p1: Vec, p2: Vec, p3: Vec, t: number): Vec => {
  const u = 1 - t;
  const a = u * u * u;
  const b = 3 * u * u * t;
  const c = 3 * u * t * t;
  const d = t * t * t;
  return {
    x: a * p0.x + b * p1.x + c * p2.x + d * p3.x,
    y: a * p0.y + b * p1.y + c * p2.y + d * p3.y,
  };
};

export const mixColor = (a: string, b: string, t: number) => {
  const pa = parseHex(a);
  const pb = parseHex(b);
  const r = Math.round(lerp(pa[0], pb[0], t));
  const g = Math.round(lerp(pa[1], pb[1], t));
  const bl = Math.round(lerp(pa[2], pb[2], t));
  return `rgb(${r},${g},${bl})`;
};
const hexCache = new Map<string, [number, number, number]>();
export const parseHex = (h: string): [number, number, number] => {
  const c = hexCache.get(h);
  if (c) return c;
  if (h.startsWith("rgb")) {
    const m = h.match(/[\d.]+/g)!.map(Number);
    return [m[0], m[1], m[2]];
  }
  const s = h.replace("#", "");
  const r: [number, number, number] = [
    parseInt(s.slice(0, 2), 16),
    parseInt(s.slice(2, 4), 16),
    parseInt(s.slice(4, 6), 16),
  ];
  hexCache.set(h, r);
  return r;
};
export const rgba = (h: string, a: number) => {
  const [r, g, b] = parseHex(h);
  return `rgba(${r},${g},${b},${clamp(a)})`;
};
