import story from "./story.json";
import { mixPose, POSES, Pose, solve, toWorld } from "./rig";

export const S = story;
export const W = S.world;
export const HS = 0.56; // escala do herói
export const CS = 0.5; // escala da multidão

export const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const lerp = (a: number, b: number, u: number) => a + (b - a) * u;
export const eInOut = (u: number) => (1 - Math.cos(Math.PI * clamp(u))) / 2;
export const eOut = (u: number) => 1 - Math.pow(1 - clamp(u), 3);
export const eIn = (u: number) => Math.pow(clamp(u), 2);

/** deslocamento horizontal com arrasto do ar — igual ao scripts/build_degraus.py */
export const xpath = (x0: number, x1: number, u: number) => x0 + (x1 - x0) * (1 - Math.pow(1 - clamp(u), 2.5));

type HeroKey = (typeof S.hero)[number] & { jump?: number; spin?: number; walk?: boolean; ease?: string };

const P = (name: string): Pose => POSES[name] ?? POSES.stand;

/* ------------------------------------------------------------------ herói */
export type HeroState = { pose: Pose; arms: Pose; x: number; y: number; face: number; rot: number };

const heroRaw = (t: number): Omit<HeroState, "arms"> => {
  const H = S.hero as HeroKey[];
  if (t <= H[0].t) return { pose: P(H[0].pose), x: H[0].x, y: H[0].g, face: H[0].face, rot: 0 };
  let i = H.length - 2;
  for (let k = 0; k < H.length - 1; k++) {
    if (t < H[k + 1].t) {
      i = k;
      break;
    }
  }
  const k0 = H[i];
  const k1 = H[i + 1];
  const dur = Math.max(1e-3, k1.t - k0.t);
  const u = clamp((t - k0.t) / dur);
  const fu = eInOut((t - k0.t) / Math.min(0.16, dur));
  const face = lerp(k0.face, k1.face, fu);
  let pose: Pose;
  let x: number;
  let y: number;
  let rot = 0;
  if (k1.jump) {
    const p0 = P(k0.pose);
    if (u < 0.2) pose = mixPose(p0, P("launch"), eInOut(u / 0.2));
    else if (u < 0.55) pose = mixPose(P("launch"), P("air"), eInOut((u - 0.2) / 0.35));
    else pose = mixPose(P("air"), P("land"), eInOut((u - 0.55) / 0.45));
    x = lerp(k0.x, k1.x, u);
    // parábola passando por g0 e g1 com ápice "jump" acima do ponto mais alto
    const g0 = k0.g;
    const g1 = k1.g;
    const top = Math.min(g0, g1) - k1.jump;
    const Dd = g1 - g0;
    const E = g0 - top;
    const bq = 2 * Dd + 4 * E;
    const c = (bq + Math.sqrt(Math.max(0, bq * bq - 4 * Dd * Dd))) / 2;
    const b = Dd - c;
    y = g0 + b * u + c * u * u;
    rot = (k1.spin ?? 0) * eInOut(u);
  } else {
    const e = k1.ease === "out" ? eOut(u) : eInOut(u);
    pose = mixPose(P(k0.pose), P(k1.pose), e);
    x = lerp(k0.x, k1.x, e);
    y = lerp(k0.g, k1.g, e);
    if (k1.walk) {
      const dist = Math.abs(x - k0.x);
      const ph = (dist / 34) * Math.PI;
      const w = clamp(Math.sin(Math.PI * u) * 3);
      const s = Math.sin(ph);
      pose = {
        ...pose,
        hy: pose.hy - Math.abs(s) * 5 * w,
        lean: pose.lean + 6 * w,
        fF: [lerp(pose.fF[0], 24 * s, w), lerp(pose.fF[1], -14 * Math.max(0, Math.cos(ph)), w)],
        fB: [lerp(pose.fB[0], -24 * s, w), lerp(pose.fB[1], -14 * Math.max(0, -Math.cos(ph)), w)],
        aF: [pose.aF[0] - 30 * s * w, pose.aF[1] + 12 * w],
        aB: [pose.aB[0] + 30 * s * w, pose.aB[1] + 12 * w],
      };
    }
  }
  // respiração / micro-movimento para nunca ficar estático
  const br = Math.sin(t * 2.4);
  pose = { ...pose, hy: pose.hy + br * 1.4, aF: [pose.aF[0] + br * 2, pose.aF[1]], aB: [pose.aB[0] - br * 2, pose.aB[1]] };
  return { pose, x, y, face, rot };
};

export const heroAt = (t: number): HeroState => {
  const a = heroRaw(t);
  const lag = heroRaw(t - 0.05); // braços atrasam um pouco o corpo (ação sobreposta)
  return { ...a, arms: lag.pose };
};

/* ------------------------------------------------------------------ multidão */
type CrowdKey = { t: number; pose: string; ease?: string; dx?: number };

const crowdRaw = (i: number, t: number) => {
  const K = S.crowd[i] as CrowdKey[];
  let k0 = K[0];
  let k1 = K[0];
  for (let k = 0; k < K.length; k++) {
    if (K[k].t <= t) {
      k0 = K[k];
      k1 = K[Math.min(K.length - 1, k + 1)];
    }
  }
  const dur = Math.max(1e-3, k1.t - k0.t);
  const u = k1 === k0 ? 1 : clamp((t - k0.t) / dur);
  const e = k1.ease === "out" ? eOut(u) : eInOut(u);
  let pose = mixPose(P(k0.pose), P(k1.pose), e);
  const dx = lerp(k0.dx ?? 0, k1.dx ?? 0, e);
  const wOf = (name: string) => (k0.pose === name ? 1 - e : 0) + (k1.pose === name ? e : 0);
  const wl = Math.min(1, wOf("laugh"));
  const wc = Math.min(1, wOf("cheer"));
  const ph = i * 1.7;
  let jump = 0;
  pose = {
    ...pose,
    hy: pose.hy + 1.5 * Math.sin(t * 2 + ph) + wl * 5 * Math.sin(t * 17 + ph),
    lean: pose.lean + 2 * Math.sin(t * 1.3 + ph) + wl * 7 * Math.sin(t * 17 + ph),
    head: pose.head + wl * 10 * Math.sin(t * 17 + ph + 0.6),
    aF: [pose.aF[0] + wc * 16 * Math.sin(t * 10 + ph), pose.aF[1]],
    aB: [pose.aB[0] - wc * 16 * Math.sin(t * 10 + ph + 1), pose.aB[1]],
  };
  jump = -wc * 16 * Math.abs(Math.sin(t * 7.5 + ph));
  return { pose, x: W.crowdX[i] + dx, y: jump };
};

export const crowdAt = (i: number, t: number) => {
  const a = crowdRaw(i, t);
  const lag = crowdRaw(i, t - 0.04);
  return { ...a, arms: lag.pose };
};

/** ponto médio das mãos de um membro da multidão, no mundo */
export const crowdHands = (i: number, t: number) => {
  const c = crowdAt(i, t);
  const j = solve(c.pose, c.arms);
  const a = toWorld(j.hF, c.x, c.y, CS, 1);
  const b = toWorld(j.hB, c.x, c.y, CS, 1);
  return { x: (a[0] + b[0]) / 2, y: (a[1] + b[1]) / 2, lean: c.pose.lean };
};

/* ------------------------------------------------------------------ placas */
type Sign = (typeof S.signs)[number] & { via?: { t: number; x: number; y: number } };
export type SignState = {
  vis: boolean;
  x: number;
  y: number;
  rot: number;
  scale: number;
  phase: "hidden" | "held" | "air" | "rest";
  gold: number;
};

const ballistic = (x0: number, y0: number, x1: number, y1: number, T: number, tau: number) => {
  const g = S.g;
  const vy = (y1 - y0 - 0.5 * g * T * T) / T;
  const u = clamp(tau / T);
  const tt = u * T;
  return { x: xpath(x0, x1, u), y: y0 + vy * tt + 0.5 * g * tt * tt };
};

const BURST_C = { x: 650, y: 840 };

export const signAt = (s: Sign, t: number): SignState => {
  const gold = clamp((t - s.goldAt) / 0.35);
  if (s.hold >= 0 && t < s.hold) return { vis: false, x: 0, y: 0, rot: 0, scale: 0, phase: "hidden", gold };
  if (t < s.release) {
    const h = crowdHands(s.thrower, t);
    const pop = s.hold < 0 ? 1 : eOut((t - s.hold) / 0.2);
    return { vis: true, x: h.x, y: h.y - 26, rot: h.lean * 0.5, scale: 0.6 + 0.4 * pop, phase: "held", gold };
  }
  const h0 = crowdHands(s.thrower, s.release);
  const r0 = h0.lean * 0.5;
  const rEnd = s.rest.rot + s.spin * 360;
  const flightU = clamp((t - s.release) / (s.land - s.release));
  if (t < s.land) {
    let p;
    if (s.via && t < s.via.t) p = ballistic(h0.x, h0.y - 26, s.via.x, s.via.y, s.via.t - s.release, t - s.release);
    else if (s.via) p = ballistic(s.via.x, s.via.y, s.rest.x, s.rest.y, s.land - s.via.t, t - s.via.t);
    else p = ballistic(h0.x, h0.y - 26, s.rest.x, s.rest.y, s.land - s.release, t - s.release);
    return { vis: true, x: p.x, y: p.y, rot: lerp(r0, rEnd, flightU), scale: 1, phase: "air", gold };
  }
  // pousada: assentamento com pequeno quique
  const tau = t - s.land;
  let x = s.rest.x;
  let y = s.rest.y - 10 * Math.exp(-11 * tau) * Math.abs(Math.sin(17 * tau));
  let rot = s.rest.rot + Math.sign(s.spin) * 7 * Math.exp(-7 * tau) * Math.sin(19 * tau);
  const org = s.organize as number | null;
  if (org) {
    const rays = clamp((t - S.marks.raysStart) / (org - S.marks.raysStart));
    if (t < org && rays > 0) {
      const j = rays * rays * 3.2;
      x += j * Math.sin(t * 61 + s.id * 7.1);
      y += j * Math.cos(t * 53 + s.id * 3.3);
    }
    if (t >= org) {
      const t2 = t - org;
      const k = 1 - Math.exp(-6.5 * t2) * Math.cos(9 * t2);
      const dx = s.rest.x - BURST_C.x;
      const dy = s.rest.y - BURST_C.y;
      const dl = Math.max(1, Math.hypot(dx, dy));
      const push = 95 * Math.sin(Math.PI * clamp(t2 / 0.42)) * (t2 < 0.42 ? 1 : 0);
      x = lerp(s.rest.x, s.neat.x, k) + (dx / dl) * push;
      y = lerp(s.rest.y, s.neat.y, k) + (dy / dl) * push;
      rot = lerp(s.rest.rot, s.neat.rot, k) + Math.sign(s.spin) * 25 * Math.sin(Math.PI * clamp(t2 / 0.5));
    }
  }
  return { vis: true, x, y, rot, scale: 1, phase: "rest", gold };
};

/* ------------------------------------------------------------------ câmera (PCHIP por plano) */
type CamKey = { t: number; x: number; y: number; z: number; r?: number; cut?: boolean };

const pchip = (ts: number[], vs: number[], t: number) => {
  const n = ts.length;
  if (n === 1 || t <= ts[0]) return vs[0];
  if (t >= ts[n - 1]) return vs[n - 1];
  const h: number[] = [];
  const d: number[] = [];
  for (let i = 0; i < n - 1; i++) {
    h.push(ts[i + 1] - ts[i]);
    d.push((vs[i + 1] - vs[i]) / (ts[i + 1] - ts[i]));
  }
  const m: number[] = new Array(n).fill(0);
  for (let i = 1; i < n - 1; i++) {
    if (d[i - 1] * d[i] <= 0) m[i] = 0;
    else {
      const w1 = 2 * h[i] + h[i - 1];
      const w2 = h[i] + 2 * h[i - 1];
      m[i] = (w1 + w2) / (w1 / d[i - 1] + w2 / d[i]);
    }
  }
  m[0] = 0;
  m[n - 1] = 0;
  let k = 0;
  while (k < n - 2 && t > ts[k + 1]) k++;
  const u = (t - ts[k]) / h[k];
  const h00 = 2 * u ** 3 - 3 * u ** 2 + 1;
  const h10 = u ** 3 - 2 * u ** 2 + u;
  const h01 = -2 * u ** 3 + 3 * u ** 2;
  const h11 = u ** 3 - u ** 2;
  return h00 * vs[k] + h10 * h[k] * m[k] + h01 * vs[k + 1] + h11 * h[k] * m[k + 1];
};

export const cameraAt = (t: number) => {
  const K = S.camera as CamKey[];
  let start = 0;
  for (let i = 0; i < K.length; i++) if (K[i].cut && K[i].t <= t) start = i;
  let end = K.length;
  for (let i = start + 1; i < K.length; i++)
    if (K[i].cut) {
      end = i;
      break;
    }
  const shot = K.slice(start, end);
  const ts = shot.map((k) => k.t);
  const ch = (f: (k: CamKey) => number) => pchip(ts, shot.map(f), t);
  let x = ch((k) => k.x);
  let y = ch((k) => k.y);
  let z = ch((k) => k.z);
  const r = ch((k) => k.r ?? 0);
  // câmera na mão (deriva lenta)
  x += 5 * Math.sin(t * 0.6) + 2.5 * Math.sin(t * 1.7 + 1);
  y += 4 * Math.sin(t * 0.5 + 2) + 2 * Math.sin(t * 1.3);
  // tremores de impacto
  let sx = 0;
  let sy = 0;
  let punch = 0;
  for (const e of S.shake) {
    const tau = t - e.t;
    if (tau < 0 || tau > e.d * 3) continue;
    const a = e.a * Math.exp((-tau / e.d) * 2.5);
    sx += a * Math.sin(tau * 55 + e.t * 3);
    sy += a * Math.cos(tau * 47 + e.t * 5);
    punch += (e.a / 10) * 0.014 * Math.exp((-tau / e.d) * 3);
  }
  return { x: x + sx / z, y: y + sy / z, z: z * (1 + punch), r: r + sx * 0.03 };
};
