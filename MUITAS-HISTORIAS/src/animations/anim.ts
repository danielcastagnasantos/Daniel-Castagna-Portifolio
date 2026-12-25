/** Matemática de animação: easing, keyframes, molas, ruído. */
export type P2 = [number, number];
export const TAU = Math.PI * 2;
export const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const mix = (a: number, b: number, u: number) => a + (b - a) * u;
export const mix2 = (a: P2, b: P2, u: number): P2 => [mix(a[0], b[0], u), mix(a[1], b[1], u)];

export const E = {
  lin: (u: number) => u,
  in: (u: number) => u * u * u,
  out: (u: number) => 1 - Math.pow(1 - u, 3),
  io: (u: number) => (u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2),
  outExpo: (u: number) => (u >= 1 ? 1 : 1 - Math.pow(2, -10 * u)),
  inExpo: (u: number) => (u <= 0 ? 0 : Math.pow(2, 10 * u - 10)),
  /** passa do ponto e volta */
  back: (u: number) => 1 + 2.7 * Math.pow(u - 1, 3) + 1.7 * Math.pow(u - 1, 2),
  /** recua antes de ir (antecipação) */
  ant: (u: number) => 2.7 * u * u * u - 1.7 * u * u,
  /** queda com quique */
  bounce: (x: number) => {
    const n = 7.5625, d = 2.75;
    if (x < 1 / d) return n * x * x;
    if (x < 2 / d) return n * (x -= 1.5 / d) * x + 0.75;
    if (x < 2.5 / d) return n * (x -= 2.25 / d) * x + 0.9375;
    return n * (x -= 2.625 / d) * x + 0.984375;
  },
};
export type Ease = keyof typeof E;
export type KF = [number, number, Ease?];

/** Keyframes: [tempo, valor, easing de chegada]. */
export const kf = (t: number, pts: KF[]): number => {
  if (t <= pts[0][0]) return pts[0][1];
  for (let i = 1; i < pts.length; i++) {
    if (t < pts[i][0]) {
      const u = (t - pts[i - 1][0]) / (pts[i][0] - pts[i - 1][0]);
      return mix(pts[i - 1][1], pts[i][1], E[pts[i][2] ?? 'io'](u));
    }
  }
  return pts[pts.length - 1][1];
};
export type KF2 = [number, P2, Ease?];
export const kf2 = (t: number, pts: KF2[]): P2 => [
  kf(t, pts.map((p) => [p[0], p[1][0], p[2]] as KF)),
  kf(t, pts.map((p) => [p[0], p[1][1], p[2]] as KF)),
];
/** 0→1 entre a e b */
export const ramp = (t: number, a: number, b: number, e: Ease = 'io') => E[e](clamp((t - a) / (b - a)));
export const osc = (t: number, hz: number, amp = 1, fase = 0) => Math.sin((t * hz + fase) * TAU) * amp;
export const rand = (n: number) => {
  const s = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return s - Math.floor(s);
};
/** ruído suave -1..1 */
export const ruido = (t: number, seed = 0) => {
  const i = Math.floor(t), f = t - i, u = f * f * (3 - 2 * f);
  return mix(rand(i + seed * 57.3), rand(i + 1 + seed * 57.3), u) * 2 - 1;
};
/** mola 0→1 com ultrapassagem */
export const mola = (t: number, t0: number, hz = 2.6, amort = 6) =>
  t <= t0 ? 0 : 1 - Math.exp(-amort * (t - t0)) * Math.cos(TAU * hz * (t - t0));
/** balanço que decai após um impacto em t0 */
export const eco = (t: number, t0: number, hz = 3, amort = 5) =>
  t <= t0 ? 0 : Math.exp(-amort * (t - t0)) * Math.sin(TAU * hz * (t - t0));
/** 1 = olho aberto, 0 = fechado; pisca de forma irregular por semente */
export const pisca = (t: number, seed: number) => {
  const per = 2.3 + rand(seed) * 1.6;
  const k = Math.floor((t + rand(seed + 1) * per) / per);
  const t0 = k * per - rand(seed + 1) * per + rand(seed + k * 3.7) * (per - 0.5);
  const d = t - t0;
  if (d < 0 || d > 0.17) return 1;
  return d < 0.06 ? 1 - d / 0.06 : d < 0.085 ? 0 : (d - 0.085) / 0.085;
};

/** Ciclo de caminhada. fase em ciclos. O pé de apoio recua na mesma velocidade do corpo: não patina. */
export const caminhada = (fase: number, passo = 78, alt = 46) => {
  const pe = (f: number): [number, number, number] => {
    f = ((f % 1) + 1) % 1;
    if (f < 0.5) return [passo * (1 - 4 * f), 0, f > 0.4 ? (f - 0.4) * 260 : f < 0.06 ? -(0.06 - f) * 260 : 0];
    const u = (f - 0.5) * 2;
    return [mix(-passo, passo, u * u * (3 - 2 * u)), -Math.sin(u * Math.PI) * alt, mix(26, -16, u)];
  };
  const a = Math.sin(fase * TAU);
  const c = Math.cos(fase * TAU);
  return {
    peD: pe(fase),
    peE: pe(fase + 0.5),
    /** o corpo desce no contato e sobe na passagem */
    quadril: -Math.abs(Math.sin(fase * TAU)) * 12 + 5,
    balanco: c, // 1 = perna D à frente
    giro: a,
  };
};
/** velocidade (unidades/s) que mantém o pé plantado */
export const velocidade = (ciclosPorS: number, passo = 78) => passo * 4 * ciclosPorS;
