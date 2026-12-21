// Trajetória física de cada bloco (continuidade espacial garantida por trilhas).

import { TAU, Vec, bezier, clamp, ease, invLerp, lerp, noise1, rand, rotate, smoothstep, v } from "../../engine/math";
import { BH, BW, N_BLOCKS, WORDS, colX, slotCenter, slotTop } from "./layout";
import { ENEMY_CARRIES, enemyCarryAt } from "./enemies";
import { heroCarry } from "./hero";
import { BURIAL, CLIMB_THROWS, EARLY_THROWS, LANDINGS, SPECIAL15, T } from "./timeline";

export const GB = 2600; // gravidade dos blocos

export type BPose = { x: number; y: number; rot: number };
export type BlockMode = "hidden" | "held" | "flight" | "rest" | "settle" | "path";
type Seg = { t0: number; t1: number; mode: BlockMode; at: (t: number, start: BPose) => BPose };

class Track {
  segs: Seg[] = [];
  private starts: BPose[] = [];
  add(s: Seg) {
    this.segs.push(s);
    return this;
  }
  /** Pose inicial de cada segmento = pose final do anterior (continuidade). */
  startOf(i: number): BPose {
    if (this.starts[i]) return this.starts[i];
    const p = i === 0 ? { x: 0, y: 0, rot: 0 } : this.segs[i - 1].at(this.segs[i - 1].t1, this.startOf(i - 1));
    this.starts[i] = p;
    return p;
  }
  eval(t: number): { pose: BPose; mode: BlockMode; seg: number } {
    let i = 0;
    for (let j = 0; j < this.segs.length; j++) if (this.segs[j].t0 <= t) i = j;
    const s = this.segs[i];
    return { pose: s.at(Math.min(t, s.t1), this.startOf(i)), mode: s.mode, seg: i };
  }
}

// ---------------------------------------------------------------------------
// construtores de segmentos
// ---------------------------------------------------------------------------
const enemyHeld = (enemy: number, t0: number, t1: number): Seg => ({
  t0,
  t1,
  mode: "held",
  at: (t) => {
    const c = enemyCarryAt(enemy, t);
    return c ? c.pose : { x: -2000, y: -2000, rot: 0 };
  },
});
const heroHeld = (k: number, t0: number, t1: number): Seg => ({
  t0,
  t1,
  mode: "held",
  at: (t) => heroCarry(k, Math.min(t, t1 - 1e-4)) ?? { x: 0, y: 0, rot: 0 },
});
/** Voo balístico até um alvo, girando `spins` voltas e chegando com `endRot`. */
const flight = (t0: number, t1: number, target: Vec, spins: number, endRot = 0, g = GB): Seg => ({
  t0,
  t1,
  mode: "flight",
  at: (t, st) => {
    const T_ = t1 - t0;
    const tau = clamp(t - t0, 0, T_);
    const vx = (target.x - st.x) / T_;
    const vy = (target.y - st.y - 0.5 * g * T_ * T_) / T_;
    const rot0 = st.rot;
    const rot1 = endRot + spins * TAU;
    return { x: st.x + vx * tau, y: st.y + vy * tau + 0.5 * g * tau * tau, rot: lerp(rot0, rot1, tau / T_) };
  },
});
/** Assentamento: gira sobre o canto que tocou até ficar apoiado (pivô físico). */
const settle = (t0: number, t1: number, final: BPose, fromRot: number): Seg => ({
  t0,
  t1,
  mode: "settle",
  at: (t) => {
    const u = ease.inQuad(invLerp(t0, t1, t));
    const th = lerp(fromRot - final.rot, 0, u);
    const sgn = th >= 0 ? 1 : -1;
    // canto inferior que permanece no apoio
    const cornerLocal = v((sgn * BW) / 2, BH / 2);
    const pivot = { x: final.x + rotate(cornerLocal, final.rot).x, y: final.y + rotate(cornerLocal, final.rot).y };
    const o = rotate(cornerLocal, final.rot + th);
    return { x: pivot.x - o.x, y: pivot.y - o.y, rot: final.rot + th };
  },
});
/** Repouso com pequeno quique após o impacto. */
const rest = (t0: number, t1: number, p: BPose, bounce = 5): Seg => ({
  t0,
  t1,
  mode: "rest",
  at: (t) => {
    const a = t - t0;
    const b = a > 0 ? -bounce * Math.exp(-14 * a) * Math.abs(Math.sin(a * 38)) : 0;
    return { x: p.x, y: p.y + b, rot: p.rot };
  },
});
const path = (t0: number, t1: number, fn: (u: number, st: BPose) => BPose): Seg => ({
  t0,
  t1,
  mode: "path",
  at: (t, st) => fn(clamp(invLerp(t0, t1, t)), st),
});
const hidden = (t0: number, t1: number): Seg => ({ t0, t1, mode: "hidden", at: () => ({ x: -3000, y: -3000, rot: 0 }) });

const slotPose = (k: number): BPose => ({ ...slotCenter(k), rot: 0 });

// ---------------------------------------------------------------------------
// monte (soterramento) — poses de repouso caóticas
// ---------------------------------------------------------------------------
export const PILE: Record<number, BPose> = {
  // posições obtidas por assentamento vertical (scripts/qa.ts verifica o contato)
  4: { x: 74, y: -188, rot: -0.14 },
  5: { x: -88, y: -232, rot: 0.12 },
  6: { x: 66, y: -302, rot: 0.26 },
  8: { x: -84, y: -358, rot: -0.16 },
  7: { x: -6, y: -457, rot: 0.06 },
};
const LOCK: Record<number, number> = { 4: 17.47, 5: 17.52, 6: 17.57, 7: 17.62, 8: 17.67 };
export const lockTime = (k: number) => LOCK[k];
export const EXPLOSION_CENTER = v(-30, -290);

const tremble = (t: number, k: number) => {
  const amp = 5 * smoothstep(T.glowStart, T.drop, t) ** 1.6;
  return { x: noise1(t * 26, 300 + k) * amp, y: noise1(t * 24, 400 + k) * amp * 0.6, r: noise1(t * 20, 500 + k) * amp * 0.004 };
};

// ---------------------------------------------------------------------------
// trilhas de cada bloco
// ---------------------------------------------------------------------------
const tracks: Record<number, Track> = {};
const goldAt: Record<number, number> = {};

// k1 DESISTA: lançado → pego → largado → assenta no chão
{
  const th = EARLY_THROWS[0];
  const tr = new Track()
    .add(enemyHeld(th.enemy, -1, th.rel))
    .add(flight(th.rel, T.catch1, v(-44, -240), -0.5, 0))
    .add(heroHeld(1, T.catch1, T.drop1))
    .add(flight(T.drop1, T.block1Land, v(slotCenter(1).x + 4, slotCenter(1).y - 3), 0, -0.22, GB))
    .add(settle(T.block1Land, T.block1Land + 0.09, slotPose(1), -0.22))
    .add(rest(T.block1Land + 0.09, 99, slotPose(1), 3));
  tracks[1] = tr;
  goldAt[1] = T.land1;
}
// k2 PERDEDOR: lançado → atinge o herói → ricocheteia para o degrau
{
  const th = EARLY_THROWS[1];
  const hit = v(-56, slotTop(1) - 196);
  const tr = new Track()
    .add(hidden(-1, th.lift))
    .add(enemyHeld(th.enemy, th.lift, th.rel))
    .add(flight(th.rel, T.hit2, hit, -1, 0.15))
    .add(flight(T.hit2, T.block2Land, v(slotCenter(2).x - 6, slotCenter(2).y - 18), 0, 0.3, GB * 1.4))
    .add(settle(T.block2Land, T.block2Settle, slotPose(2), 0.3))
    .add(rest(T.block2Settle, 99, slotPose(2), 4));
  tracks[2] = tr;
  goldAt[2] = T.land2;
}
// k3 FRACO: lançado → pego no alto → cravado sobre o DESISTA
{
  const th = EARLY_THROWS[2];
  const tr = new Track()
    .add(hidden(-1, th.lift))
    .add(enemyHeld(th.enemy, th.lift, th.rel))
    .add(flight(th.rel, T.catch3, v(colX(2) - 4, slotTop(2) - 240), -1, 0))
    .add(heroHeld(3, T.catch3, T.slam3))
    .add(rest(T.slam3, 99, slotPose(3), 6));
  tracks[3] = tr;
  goldAt[3] = T.land3;
}
// soterramento → explosão → coluna organizada
for (const b of BURIAL) {
  const restP = PILE[b.k];
  const tr = new Track().add(hidden(-1, b.lift)).add(enemyHeld(b.enemy, b.lift, b.rel));
  const landT = b.k === 4 ? 9.18 : b.hit;
  if (b.k === 4) {
    tr.add(flight(b.rel, b.hit, v(-58, slotTop(3) - 200), -1, 0.2));
    tr.add(flight(b.hit, landT, { x: restP.x, y: restP.y - 6 }, 0, restP.rot - 0.22, GB * 1.3));
  } else {
    tr.add(flight(b.rel, b.hit, { x: restP.x, y: restP.y - 4 }, b.k === 7 ? -1 : -1, restP.rot + (b.k % 2 ? 0.25 : -0.25)));
  }
  const fromRot = b.k === 4 ? restP.rot - 0.22 : restP.rot + (b.k % 2 ? 0.25 : -0.25);
  tr.add(settle(landT, landT + 0.1, restP, fromRot));
  tr.add({
    t0: landT + 0.1,
    t1: T.drop,
    mode: "rest",
    at: (t) => {
      const a = t - landT - 0.1;
      const bnc = -4 * Math.exp(-14 * a) * Math.abs(Math.sin(a * 38));
      const tb = tremble(t, b.k);
      // pequenos solavancos quando caem os blocos seguintes
      let jolt = 0;
      for (const o of BURIAL) if (o.hit > landT + 0.05 && t > o.hit) jolt += 3 * Math.exp(-18 * (t - o.hit)) * Math.sin((t - o.hit) * 50);
      for (const h of [T.boulderA.hit, T.boulderB.hit]) if (t > h) jolt += 2.5 * Math.exp(-18 * (t - h)) * Math.sin((t - h) * 50);
      return { x: restP.x + tb.x, y: restP.y + bnc + tb.y + jolt, rot: restP.rot + tb.r };
    },
  });
  // explosão: sai voando para fora e é puxado para o seu degrau
  const lk = LOCK[b.k];
  const target = slotPose(b.k);
  tr.add(
    path(T.drop, lk, (u, st) => {
      const dir = v(st.x - EXPLOSION_CENTER.x, st.y - EXPLOSION_CENTER.y);
      const L = Math.hypot(dir.x, dir.y) || 1;
      const out = v(st.x + (dir.x / L) * 260, st.y + (dir.y / L) * 200 - 230);
      const p = bezier(v(st.x, st.y), out, v(target.x + (target.x > 0 ? 120 : -120), target.y - 240), v(target.x, target.y), ease.inOutQuad(u));
      const spin = (b.k % 2 ? -1 : 1) * TAU;
      return { x: p.x, y: p.y, rot: lerp(st.rot + spin, 0, ease.outCubic(u)) };
    }),
  );
  tr.add(rest(lk, 99, target, 7));
  tracks[b.k] = tr;
  goldAt[b.k] = lk;
}
// escalada
for (const th of CLIMB_THROWS) {
  const k = th.k;
  const tr = new Track().add(hidden(-1, th.lift)).add(enemyHeld(th.enemy, th.lift, th.rel));
  const spins = (k % 3 === 0 ? -2 : -1) * (colX(k) > 0 ? 1 : -1);
  if (th.kind === "catch") {
    tr.add(flight(th.rel, th.arrive, v(th.target.x - 3, th.target.y), spins, 0));
    tr.add(heroHeld(15, SPECIAL15.catch, SPECIAL15.slam));
    tr.add(rest(SPECIAL15.slam, 99, slotPose(15), 6));
  } else {
    tr.add(flight(th.rel, th.arrive, v(th.target.x, th.target.y), spins, 0));
    tr.add(rest(th.arrive, 99, slotPose(k), 7));
  }
  tracks[k] = tr;
  goldAt[k] = LANDINGS[k];
}

// ---------------------------------------------------------------------------
// consulta
// ---------------------------------------------------------------------------
export type BlockState = {
  k: number;
  word: string;
  pose: BPose;
  mode: BlockMode;
  gold: number;
  flash: number;
  alpha: number;
  inner: number;
};

export const blockAt = (k: number, t: number): BlockState => {
  const { pose, mode } = tracks[k].eval(t);
  const gt = goldAt[k];
  const gold = t >= gt ? smoothstep(gt, gt + 0.12, t) : 0;
  const flash = t >= gt ? Math.exp(-9 * (t - gt)) : 0;
  let alpha = 1;
  if (mode === "hidden") alpha = 0;
  // aparece rapidamente nas mãos do crítico
  const th = [...EARLY_THROWS, ...BURIAL, ...CLIMB_THROWS].find((x) => x.k === k);
  if (th && th.lift > 0) alpha = mode === "hidden" ? 0 : smoothstep(th.lift, th.lift + 0.1, t);
  const inner = k >= 4 && k <= 8 ? smoothstep(T.glowStart, T.drop, t) * (t < T.drop ? 1 : 0) : 0;
  return { k, word: WORDS[k], pose, mode, gold, flash, alpha, inner };
};

export const blockVelocity = (k: number, t: number, dt = 1 / 120) => {
  const a = tracks[k].eval(t - dt).pose;
  const b = tracks[k].eval(t).pose;
  return v((b.x - a.x) / dt, (b.y - a.y) / dt);
};

export const ALL_KEYS = Array.from({ length: N_BLOCKS }, (_, i) => i + 1);
export const blockGoldTime = (k: number) => goldAt[k];
export const blockTrack = (k: number) => tracks[k];

/** Contorno superior do monte (para assentar as pedras). */
export const pileTopAt = (x: number) => {
  let best = 0;
  const polys = [
    ...[1, 2, 3].map((k) => slotPose(k)),
    ...[4, 5, 6, 7, 8].map((k) => PILE[k]),
  ];
  for (const p of polys) {
    const hw = BW / 2;
    const hh = BH / 2;
    const C = [v(-hw, -hh), v(hw, -hh), v(hw, hh), v(-hw, hh)].map((q) => {
      const r = rotate(q, p.rot);
      return v(p.x + r.x, p.y + r.y);
    });
    for (let i = 0; i < 4; i++) {
      const a = C[i];
      const b = C[(i + 1) % 4];
      if ((x - a.x) * (x - b.x) <= 0 && a.x !== b.x) {
        const y = lerp(a.y, b.y, (x - a.x) / (b.x - a.x));
        if (y < best) best = y;
      }
    }
  }
  return best;
};

void rand;
void ENEMY_CARRIES;
