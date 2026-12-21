// Pedras do soterramento: pedregulhos arremessados que se estilhaçam,
// fragmentos que assentam no monte e voam para longe na explosão.

import { Vec, clamp, ease, hash2, lerp, noise1, rand, smoothstep, v } from "../../engine/math";
import { enemyCarryAt } from "./enemies";
import { EXPLOSION_CENTER, PILE, pileTopAt } from "./blocks";
import { BW } from "./layout";
import { T } from "./timeline";

export type RockState = { x: number; y: number; r: number; rot: number; alpha: number; seed: number; lit: number };

const G = 2600;
const SHATTER_A = v(30, -380);
const SHATTER_B = v(-50, -414);
export const SHATTERS = [
  { t: T.boulderA.hit, p: SHATTER_A, enemy: 5, rel: T.boulderA.rel, r: 46 },
  { t: T.boulderB.hit, p: SHATTER_B, enemy: 1, rel: T.boulderB.rel, r: 40 },
];

type Frag = {
  seed: number;
  r: number;
  t0: number; // instante de origem
  from: Vec;
  restAt: number; // instante em que assenta
  rest: Vec;
  rot: number;
};

const k7 = PILE[7];
const k7span = [k7.x - BW / 2 - 6, k7.x + BW / 2 + 6];
const frags: Frag[] = [];
SHATTERS.forEach((s, si) => {
  const n = si === 0 ? 17 : 14;
  for (let i = 0; i < n; i++) {
    const seed = 1000 + si * 100 + i;
    const r = rand(seed, 1, 6, 15);
    // fora da área onde o MALUCO vai cair depois
    let x = rand(seed, 2, -150, 150);
    if (x > k7span[0] && x < k7span[1]) x = hash2(seed, 3) < 0.5 ? rand(seed, 4, -152, k7span[0]) : rand(seed, 5, k7span[1], 150);
    const y = pileTopAt(x) - r * 0.55;
    frags.push({ seed, r, t0: s.t, from: s.p, restAt: s.t + rand(seed, 6, 0.22, 0.48), rest: v(x, y), rot: rand(seed, 7, 0, 6) });
  }
});
// entulho que desaba junto com o último bloco, por cima do monte
for (let i = 0; i < 12; i++) {
  const seed = 2000 + i;
  const r = rand(seed, 1, 5, 13);
  const x = rand(seed, 2, k7span[0] + 10, 150);
  const t0 = 10.95 + rand(seed, 3, 0, 0.32);
  frags.push({
    seed,
    r,
    t0,
    from: v(rand(seed, 4, -170, -60), -940),
    restAt: t0 + rand(seed, 5, 0.42, 0.6),
    rest: v(x, pileTopAt(x) - r * 0.6),
    rot: rand(seed, 6, 0, 6),
  });
}

const pebbles = Array.from({ length: 22 }, (_, i) => {
  const seed = 3000 + i;
  return { seed, t0: lerp(9.3, 11.1, hash2(seed, 1)), x: rand(seed, 2, -150, 150), r: rand(seed, 3, 2.5, 5.5) };
});

const awakeShake = (t: number, seed: number) => {
  const amp = 4 * Math.pow(smoothstep(T.glowStart, T.drop, t), 1.6);
  return v(noise1(t * 28, seed) * amp, noise1(t * 25, seed + 9) * amp);
};

export const rocksAt = (t: number): RockState[] => {
  const out: RockState[] = [];
  const lit = smoothstep(T.glowStart, T.drop, t);
  // pedregulhos inteiros (no ar)
  for (const s of SHATTERS) {
    if (t >= s.rel && t < s.t) {
      const c0 = enemyCarryAt(s.enemy, s.rel - 1e-3);
      const st = c0 ? v(c0.pose.x, c0.pose.y) : v(-300, -1000);
      const Tt = s.t - s.rel;
      const tau = t - s.rel;
      const vx = (s.p.x - st.x) / Tt;
      const vy = (s.p.y - st.y - 0.5 * G * Tt * Tt) / Tt;
      out.push({ x: st.x + vx * tau, y: st.y + vy * tau + 0.5 * G * tau * tau, r: s.r, rot: tau * 6, alpha: 1, seed: 77 + s.enemy, lit: 0 });
    }
  }
  for (const f of frags) {
    if (t < f.t0) continue;
    let p: Vec;
    let rot = f.rot;
    if (t < f.restAt) {
      const Tt = f.restAt - f.t0;
      const tau = t - f.t0;
      const vx = (f.rest.x - f.from.x) / Tt;
      const vy = (f.rest.y - f.from.y - 0.5 * G * Tt * Tt) / Tt;
      p = v(f.from.x + vx * tau, f.from.y + vy * tau + 0.5 * G * tau * tau);
      rot += tau * rand(f.seed, 9, -14, 14);
    } else {
      const a = t - f.restAt;
      p = v(f.rest.x, f.rest.y - 4 * Math.exp(-16 * a) * Math.abs(Math.sin(a * 40)));
    }
    if (t < T.drop) {
      const sh = awakeShake(t, f.seed);
      out.push({ x: p.x + sh.x, y: p.y + sh.y, r: f.r, rot, alpha: 1, seed: f.seed, lit });
    } else {
      // explosão: voa radialmente e some
      const a = t - T.drop;
      if (a > 1.1) continue;
      const d = v(p.x - EXPLOSION_CENTER.x, p.y - EXPLOSION_CENTER.y);
      const L = Math.hypot(d.x, d.y) || 1;
      const sp = rand(f.seed, 11, 900, 1700);
      const vx = (d.x / L) * sp;
      const vy = (d.y / L) * sp - 500;
      out.push({
        x: p.x + vx * a,
        y: p.y + vy * a + 0.5 * G * a * a,
        r: f.r,
        rot: rot + a * rand(f.seed, 12, -20, 20),
        alpha: 1 - smoothstep(0.5, 1.1, a),
        seed: f.seed,
        lit: Math.max(0, 1 - a * 2),
      });
    }
  }
  // pedrinhas caindo da borda
  for (const pb of pebbles) {
    const a = t - pb.t0;
    if (a < 0) continue;
    const y0 = -960;
    const yEnd = pileTopAt(pb.x);
    const y = y0 + 0.5 * G * a * a;
    if (y > yEnd) continue;
    out.push({ x: pb.x + noise1(a * 3, pb.seed) * 6, y, r: pb.r, rot: a * 9, alpha: clamp(1 - (y - yEnd + 60) / 60), seed: pb.seed, lit: 0 });
  }
  return out;
};

/** Momentos de impacto dos fragmentos (para som de desmoronamento). */
export const ROCK_IMPACTS = frags.map((f) => ({ t: f.restAt, x: f.rest.x, y: f.rest.y, r: f.r }));
void ease;
