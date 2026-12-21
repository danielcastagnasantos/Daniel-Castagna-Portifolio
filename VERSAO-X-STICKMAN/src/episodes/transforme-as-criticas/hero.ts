// Protagonista: controlador procedural (antecipação, peso, IK nos pés e mãos).

import {
  TAU,
  Vec,
  bezier,
  clamp,
  ease,
  fbm,
  invLerp,
  lerp,
  lerpV,
  noise1,
  rotate,
  smoothstep,
  v,
} from "../../engine/math";
import { FACES, POSES } from "../../rig/poses";
import { Body, Face, HERO_DIMS, Pose, lerpFace, lerpPose, offsetPose, solve } from "../../rig/skeleton";
import { BH, BW, COL_L, COL_R, ENEMY_X, LAYOUT, colX, slotCenter, slotTop } from "./layout";
import { BIG_LANDS, FLIPS, LANDINGS, SPECIAL15, T, takeoff } from "./timeline";

export const HSTAND = 76;
const G = 3000;

// ---------------------------------------------------------------------------
// utilidades
// ---------------------------------------------------------------------------
type Spot = { x: number; surf: number };
const ENEMY_CENTER = v((ENEMY_X[0] + ENEMY_X[5]) / 2, LAYOUT.ledgeY - 140);

const ground = (
  x: number,
  surf: number,
  f: number,
  pose: Pose,
  face: Face,
  crouch: number,
  o: { look?: Vec | null; glow?: number; shift?: number; stance?: number; rot?: number } = {},
): Body => {
  const fs = Math.sign(f || 1);
  const st = o.stance ?? 1;
  return {
    pos: v(x + (o.shift ?? -fs * crouch * 0.22), surf - HSTAND + crouch),
    facing: f,
    rot: o.rot ?? 0,
    pose,
    face,
    plantN: v(x + fs * 7 * st, surf),
    plantF: v(x - fs * 8 * st, surf),
    look: o.look ?? null,
    glow: o.glow ?? 1,
  };
};

/** Compressão de aterrissagem: desce rápido e recupera com mola. */
const landCrouch = (a: number, depth: number) => {
  if (a < 0) return 0;
  if (a < 0.06) return depth * ease.outQuad(a / 0.06);
  return depth * Math.exp(-8 * (a - 0.06)) * Math.cos((a - 0.06) * 6);
};
/** Antecipação antes do salto: agacha e então estende. */
const antiCrouch = (b: number, depth = 22) => {
  if (b < 0 || b > 0.17) return 0;
  if (b > 0.05) return depth * smoothstep(0.17, 0.06, b);
  return depth * (b / 0.05);
};

/** Corpo em voo balístico entre dois apoios (com cambalhota opcional). */
const jumpBody = (
  t: number,
  t0: number,
  t1: number,
  a: Spot,
  b: Spot,
  f: number,
  flips: number,
  look: Vec | null,
  glow: number,
): Body => {
  const Tt = t1 - t0;
  const tau = clamp(t - t0, 0, Tt);
  const s = tau / Tt;
  const p0 = v(a.x, a.surf - 79);
  const p1 = v(b.x, b.surf - 72);
  const vx = (p1.x - p0.x) / Tt;
  const vy = (p1.y - p0.y - 0.5 * G * Tt * Tt) / Tt;
  const pos = v(p0.x + vx * tau, p0.y + vy * tau + 0.5 * G * tau * tau);
  let pose: Pose;
  if (s < 0.22) pose = lerpPose(POSES.takeoff, flips ? POSES.tuckTight : POSES.tuck, ease.inOutQuad(s / 0.22));
  else if (s < 0.68) pose = flips ? POSES.tuckTight : POSES.tuck;
  else pose = lerpPose(flips ? POSES.tuckTight : POSES.tuck, POSES.reachDown, ease.inOutQuad((s - 0.68) / 0.32));
  const fs = Math.sign(f || 1);
  const rot = flips ? fs * flips * TAU * ease.inOutSine(clamp((s - 0.06) / 0.8)) : fs * 0.12 * Math.sin(Math.PI * s);
  return {
    pos,
    facing: f,
    rot,
    pivot: v(0, flips ? -10 : -20),
    squash: 1 + 0.07 * Math.exp(-14 * tau) - 0.04 * Math.exp(-14 * (Tt - tau)),
    pose,
    face: FACES.determined,
    look,
    glow,
  };
};

// ---------------------------------------------------------------------------
// brilho do núcleo (cresce a cada crítica convertida)
// ---------------------------------------------------------------------------
const CONVERSIONS = [T.land1, T.land2, T.land3, ...Object.values(LANDINGS)];
export const heroGlow = (t: number) => {
  let g = 0.85 + 0.5 * smoothstep(T.glowStart, T.drop, t) + 0.35 * smoothstep(T.drop, T.drop + 0.4, t);
  g += 0.25 * smoothstep(23, 27.3, t);
  for (const c of CONVERSIONS) if (t >= c) g += 0.9 * Math.exp(-5 * (t - c));
  if (t > T.drop - 0.05 && t < T.drop + 0.6) g += 1.6 * Math.exp(-4 * (t - T.drop));
  return g;
};

// ---------------------------------------------------------------------------
// trechos de atuação
// ---------------------------------------------------------------------------
const START_X = -40;
const CATCH_Y_OFF = 240;

const catchCrouch = (a: number, depth: number) => {
  if (a < 0) return 0;
  if (a < 0.07) return depth * ease.outQuad(a / 0.07);
  return depth * (0.55 + 0.45 * Math.exp(-6 * (a - 0.07)));
};

/** Bloco que o protagonista segura (centro + rotação), ou null. */
export const heroCarry = (k: number, t: number): { x: number; y: number; rot: number } | null => {
  if (k === 1 && t >= T.catch1 && t < T.drop1) {
    const c = catchCrouch(t - T.catch1, 28);
    return { x: START_X - 4, y: 0 - CATCH_Y_OFF + c, rot: -0.05 * smoothstep(T.catch1, T.drop1, t) };
  }
  if (k === 3 && t >= T.catch3 && t < T.slam3) {
    const hold = hold3(t);
    if (t < T.swing3) return hold;
    const a = hold3(T.swing3);
    const tgt = slotCenter(3);
    const u = ease.inCubic(invLerp(T.swing3, T.slam3, t));
    const p = bezier(v(a.x, a.y), v(a.x - 10, a.y - 70), v(tgt.x + 40, tgt.y - 160), v(tgt.x, tgt.y), u);
    return { x: p.x, y: p.y, rot: lerp(0, -0.35, Math.sin(Math.PI * u)) };
  }
  if (k === 15 && t >= SPECIAL15.catch && t < SPECIAL15.slam) {
    const surf = slotTop(14);
    const c = catchCrouch(t - SPECIAL15.catch, 22);
    const over = { x: COL_R - 3, y: surf - CATCH_Y_OFF + c * 0.8, rot: 0 };
    if (t < SPECIAL15.spinEnd) {
      const u = invLerp(SPECIAL15.catch, SPECIAL15.spinEnd, t);
      return { ...over, x: COL_R - 3 * Math.cos(TAU * u), y: over.y - 8 * Math.sin(Math.PI * u) };
    }
    const tgt = slotCenter(15);
    const u = ease.inQuad(invLerp(SPECIAL15.spinEnd, SPECIAL15.slam, t));
    const p = bezier(v(over.x, over.y), v(over.x - 20, over.y - 60), v(tgt.x + 50, tgt.y - 150), v(tgt.x, tgt.y), u);
    return { x: p.x, y: p.y, rot: -0.3 * Math.sin(Math.PI * u) };
  }
  return null;
};

const hold3 = (t: number) => {
  const surf = slotTop(2);
  const c = catchCrouch(t - T.catch3, 30) * (1 - smoothstep(T.straighten3, T.swing3 - 0.05, t));
  const push = 12 * smoothstep(T.straighten3, T.swing3 - 0.1, t);
  const shake = (1 - smoothstep(T.straighten3, T.straighten3 + 0.2, t)) * noise1(t * 30, 9) * 2.5;
  return { x: COL_R - 4 + shake, y: surf - CATCH_Y_OFF + c - push, rot: shake * 0.004 };
};

/** Pegadas das mãos nos cantos inferiores do bloco carregado. */
const gripCorners = (c: { x: number; y: number; rot: number }, f: number, spread = 0.36) => {
  const fs = Math.sign(f || 1);
  const o1 = rotate(v(fs * BW * spread, BH / 2 - 3), c.rot);
  const o2 = rotate(v(-fs * BW * spread * 0.5, BH / 2 - 3), c.rot);
  return { n: v(c.x + o1.x, c.y + o1.y), f: v(c.x + o2.x, c.y + o2.y) };
};

/** Pegada lateral (para cravar o bloco ao lado). */
const gripSide = (c: { x: number; y: number; rot: number }) => {
  const a = rotate(v(BW / 2 - 6, -BH * 0.15), c.rot);
  const b = rotate(v(BW / 2 - 2, BH * 0.3), c.rot);
  return { n: v(c.x + a.x, c.y + a.y), f: v(c.x + b.x, c.y + b.y) };
};

// ---------------------------------------------------------------------------
// corpo do protagonista no tempo t
// ---------------------------------------------------------------------------
export const heroBody = (t: number): Body => {
  const b = heroBodyRaw(t);
  // camada viva: respiração e micro-movimentos de cabeça
  const br = Math.sin(t * 2.6) * 0.8;
  b.pose = offsetPose(b.pose, { curve: br * 0.5, head: fbm(t * 0.8, 3) * 0.06 });
  b.glow = (b.glow ?? 1) * heroGlow(t);
  // restrição de contato: um pé livre nunca atravessa o chão/bloco de apoio
  if (t < T.brace) {
    const sy = heroSupportY(t);
    const j = solve(b, HERO_DIMS);
    if (!b.plantN && j.footN.y > sy) b.plantN = v(j.footN.x, sy);
    if (!b.plantF && j.footF.y > sy) b.plantF = v(j.footF.x, sy);
  }
  return b;
};

const heroBodyRaw = (t: number): Body => {
  // ---------------- 0 – 0.72: o primeiro bloco ---------------------------
  if (t < T.drop1) {
    const f = -1;
    const raise = smoothstep(0.36, 0.57, t);
    const c0 = 6 * smoothstep(0.42, 0.58, t);
    const c = c0 + catchCrouch(t - T.catch1, 28);
    let pose = lerpPose(POSES.lookUp, POSES.catchUp, raise);
    let face = lerpFace(lerpFace(FACES.neutral, FACES.determined, smoothstep(0, 0.4, t)), FACES.surprised, smoothstep(0.3, 0.45, t) * (1 - raise * 0.6));
    const b = ground(START_X, 0, f, pose, face, c, { look: v(-180, -900) });
    if (t >= T.catch1) {
      const cr = heroCarry(1, t)!;
      const g = gripCorners(cr, f);
      b.gripN = g.n;
      b.gripF = g.f;
      pose = lerpPose(POSES.catchUp, POSES.strain, smoothstep(T.catch1, T.catch1 + 0.08, t));
      b.pose = pose;
      face = FACES.strain;
      b.face = face;
    }
    return b;
  }
  // ---------------- 0.72 – 1.39: tropeça, ajoelha, sobe no DESISTA -------
  if (t < T.land1) {
    const f = -1;
    if (t < 0.92) {
      // empurrado para trás, pulinho de recuo
      const u = invLerp(T.drop1, 0.92, t);
      const x = lerp(START_X, -6, ease.outQuad(u));
      const hop = 16 * Math.sin(Math.PI * u);
      const b = ground(x, 0, f, lerpPose(POSES.strain, { ...POSES.surprised, lean: -0.35 }, ease.outQuad(u)), FACES.hurt, lerp(20, 30, u) - hop);
      b.plantN = u < 0.85 && hop > 4 ? null : b.plantN;
      b.plantF = hop > 4 ? null : b.plantF;
      if (!b.plantN) b.pose = { ...b.pose, footN: v(16, 60), footF: v(-14, 64) };
      b.look = v(-79, -40);
      return b;
    }
    if (t < T.rise1) {
      const u = invLerp(0.92, T.rise1, t);
      const b = ground(-6, 0, f, POSES.kneel, lerpFace(FACES.hurt, FACES.determined, u), 36 + 4 * Math.sin(u * Math.PI), { shift: 2 });
      b.plantF = v(-6 + 36, 0);
      b.plantN = v(-6 - 16, 0);
      b.look = v(-79, -60);
      return b;
    }
    if (t < T.jump1) {
      const u = invLerp(T.rise1, T.jump1, t);
      const c = lerp(36, 14, ease.outQuad(u)) + antiCrouch(T.jump1 - t, 10);
      const b = ground(-6, 0, f, lerpPose(POSES.kneel, POSES.anticipate, u), FACES.determined, c);
      b.plantN = v(lerp(-22, -13, u), 0);
      b.plantF = v(lerp(30, 2, ease.inOutQuad(u)), 0);
      b.look = v(-79, -90);
      return b;
    }
    return jumpBody(t, T.jump1, T.land1, { x: -6, surf: 0 }, { x: COL_L, surf: slotTop(1) }, f, 0, v(-79, -100), 1);
  }
  // ---------------- 1.39 – 3.47: em cima do DESISTA; PERDEDOR atinge -------
  if (t < T.land2) {
    const x = COL_L;
    const surf = slotTop(1);
    if (t < T.hit2) {
      const a = t - T.land1;
      const defend = smoothstep(2.5, 2.66, t);
      const pose = lerpPose(lerpPose(POSES.landCompress, POSES.standProud, smoothstep(0, 0.35, a)), POSES.defend, defend);
      const face = lerpFace(FACES.determined, FACES.surprised, defend);
      return ground(x, surf, -1, pose, face, landCrouch(a, 20) + defend * 10, { look: v(-260, -1000) });
    }
    if (t < T.jump2) {
      const a = t - T.hit2;
      const knock = Math.exp(-5 * a);
      const turn = smoothstep(3.0, 3.12, t);
      const f = lerp(-1, 1, turn);
      const pose = lerpPose(lerpPose(POSES.defend, POSES.kneel, smoothstep(0, 0.12, a)), POSES.anticipate, smoothstep(3.04, 3.2, t));
      const c = 38 * (a < 0.05 ? a / 0.05 : 1) * lerp(1, 0.55, smoothstep(3.0, 3.18, t)) + antiCrouch(T.jump2 - t, 8);
      const b = ground(x, surf, f, pose, lerpFace(FACES.hurt, FACES.determined, smoothstep(2.95, 3.1, t)), c, {
        rot: -0.12 * knock * Math.sign(f),
        look: v(COL_R, surf - 40),
      });
      return b;
    }
    return jumpBody(t, T.jump2, T.land2, { x: COL_L, surf }, { x: COL_R, surf: slotTop(2) }, 1, 0, v(COL_R, slotTop(2)), 1);
  }
  // ---------------- 3.47 – 6.47: FRACO: pega, ergue, crava ---------------
  if (t < T.land3) {
    const surf = slotTop(2);
    if (t < T.catch3) {
      const a = t - T.land2;
      const turn = smoothstep(3.62, 3.85, t);
      const f = lerp(1, -1, turn);
      const ready = smoothstep(4.42, 4.68, t);
      const pose = lerpPose(lerpPose(POSES.landCompress, POSES.lookUp, smoothstep(0, 0.3, a)), POSES.catchUp, ready);
      return ground(COL_R, surf, f, pose, lerpFace(FACES.determined, FACES.surprised, smoothstep(4.25, 4.4, t) * (1 - ready * 0.5)), landCrouch(a, 18) + 5 * ready, {
        look: t < 4.2 ? v(-300, -1000) : v(COL_R - 30, surf - 420),
      });
    }
    if (t < T.swing3) {
      const f = -1;
      const cr = hold3(t);
      const c = catchCrouch(t - T.catch3, 30) * (1 - smoothstep(T.straighten3, T.swing3 - 0.05, t));
      const straight = smoothstep(T.straighten3, T.swing3 - 0.1, t);
      const pose = lerpPose(POSES.strain, POSES.catchUp, straight);
      const face = lerpFace(FACES.strain, FACES.determined, straight);
      const b = ground(COL_R, surf, f, pose, face, c, { stance: lerp(1.4, 1, straight) });
      const g = gripCorners(cr, f);
      b.gripN = g.n;
      b.gripF = g.f;
      b.look = v(-200, -900);
      return b;
    }
    if (t < T.jump3) {
      const f = -1;
      const u = invLerp(T.swing3, T.slam3, t);
      const x = lerp(COL_R, 46, ease.inOutQuad(clamp(u * 1.4)));
      if (t < T.slam3) {
        const cr = heroCarry(3, t)!;
        const pose = lerpPose(POSES.catchUp, POSES.slamDown, ease.inQuad(u));
        const b = ground(x, surf, f, pose, FACES.strain, lerp(0, 24, ease.inQuad(u)), { stance: 1.6, shift: x + 14 * ease.inQuad(u) - x });
        const g = u > 0.55 ? gripSide(cr) : gripCorners(cr, f);
        b.gripN = g.n;
        b.gripF = g.f;
        b.look = v(-79, -140);
        return b;
      }
      const a = t - T.slam3;
      const pose = lerpPose(POSES.slamDown, POSES.anticipate, smoothstep(0.06, 0.2, a));
      const c = lerp(24, 14, smoothstep(0, 0.15, a)) + antiCrouch(T.jump3 - t, 8);
      return ground(46, surf, f, pose, FACES.determined, c, { stance: 1.4, look: v(-79, -200) });
    }
    return jumpBody(t, T.jump3, T.land3, { x: 46, surf: slotTop(2) }, { x: COL_L, surf: slotTop(3) }, -1, 0, v(-79, -200), 1);
  }
  // ---------------- 6.47 – 9.6: em cima do FRACO; soterramento -----------
  if (t < 11.3) {
    const surf = slotTop(3);
    const a = t - T.land3;
    if (t < T.brace) {
      const pump = smoothstep(6.6, 6.75, t) * (1 - smoothstep(6.9, 7.2, t));
      let pose = lerpPose(POSES.landCompress, POSES.standProud, smoothstep(0, 0.3, a));
      pose = lerpPose(pose, { ...POSES.standProud, handN: v(26, -74), elbowN: 1 }, pump);
      const worry = smoothstep(8.3, 8.5, t);
      return ground(COL_L, surf, -1, lerpPose(pose, POSES.lookUp, worry), lerpFace(FACES.determined, FACES.surprised, worry), landCrouch(a, 18), {
        look: v(-300, -1000),
      });
    }
    // bloqueia, é atingido, cai de joelhos e se encolhe
    const h1 = smoothstep(8.95, 9.05, t);
    const h2 = smoothstep(9.21, 9.32, t);
    let pose = lerpPose(POSES.lookUp, POSES.defend, smoothstep(T.brace, T.brace + 0.15, t));
    pose = lerpPose(pose, { ...POSES.kneel, handN: v(20, -78), handF: v(10, -84), elbowN: -1, elbowF: -1, head: 0.5 }, h1);
    pose = lerpPose(pose, POSES.curled, h2);
    const c = lerp(10, 40, h1) + 16 * h2 + 6 * Math.exp(-10 * Math.max(0, t - 9.51)) * (t > 9.51 ? 1 : 0);
    const b = ground(COL_L + 6, surf, -1, pose, lerpFace(FACES.strain, FACES.hurt, h1), c, { shift: 6 * h2 });
    if (h1 > 0.5) {
      b.plantF = v(COL_L + 6 + 32, surf);
      b.plantN = v(COL_L + 6 - 18, surf);
    }
    b.look = v(-300, -1000);
    b.visible = t < 9.95;
    return b;
  }
  // ---------------- soterrado (até a explosão) ---------------------------
  if (t < T.drop) {
    const b = ground(COL_L + 6, slotTop(3), -1, POSES.curled, FACES.hurt, 56);
    b.visible = false;
    return b;
  }
  // ---------------- 17.25 – 17.75: explosão e salto heroico -------------
  if (t < T.land8) {
    const s = invLerp(T.drop, T.land8, t);
    const a = 0.72;
    const u = s + (a * Math.sin(TAU * s)) / TAU; // rápido nas pontas, flutua no ápice
    const P0 = v(COL_L + 6, slotTop(3) - 40);
    const P3 = v(COL_R, slotTop(8) - 72);
    const pos = bezier(P0, v(-70, -760), v(70, -780), P3, u);
    const flip = -TAU * ease.inOutSine(clamp((s - 0.12) / 0.7));
    let pose = lerpPose(POSES.takeoff, POSES.star, smoothstep(0.04, 0.2, s));
    pose = lerpPose(pose, POSES.reachDown, smoothstep(0.72, 0.95, s));
    return {
      pos,
      facing: 1,
      rot: flip,
      pivot: v(0, -18),
      pose,
      face: lerpFace(FACES.determined, FACES.smirk, smoothstep(0.5, 0.8, s)),
      look: v(0, 0),
      glow: 1.6,
      squash: 1 + 0.08 * Math.exp(-12 * (t - T.drop)),
    };
  }
  // ---------------- 17.75 – 27.25: escalada ------------------------------
  if (t < LANDINGS[26]) {
    let k = 8;
    for (let j = 8; j <= 26; j++) if (LANDINGS[j] <= t) k = j;
    const next = k + 1;
    const tJ = takeoff(next);
    const dirIn = k === 8 ? 1 : Math.sign(colX(k) - colX(k - 1));
    const dirOut = Math.sign(colX(next) - colX(k));
    const here: Spot = { x: colX(k), surf: slotTop(k) };
    const there: Spot = { x: colX(next), surf: slotTop(next) };
    const lookAtBlock = v(colX(next), slotTop(next) - 40);
    if (t >= tJ) {
      const from = k === 14 ? { x: 40, surf: here.surf } : here;
      return jumpBody(t, tJ, LANDINGS[next], from, there, dirOut, FLIPS.has(next) ? 1 : 0, lookAtBlock, 1);
    }
    const a = t - LANDINGS[k];
    if (k === 14) return special15(t, here, a);
    const depth = BIG_LANDS.has(k) ? 34 : 20;
    const lc = landCrouch(a, depth);
    const ac = antiCrouch(tJ - t, FLIPS.has(next) ? 26 : 20);
    const turnU = smoothstep(tJ - 0.15, tJ - 0.06, t);
    const f = dirIn === dirOut ? dirIn : lerp(dirIn, dirOut, turnU);
    let pose = lerpPose(POSES.stand, POSES.landCompress, clamp(lc / depth));
    pose = lerpPose(pose, POSES.anticipate, clamp(ac / 20));
    const face = BIG_LANDS.has(k) ? lerpFace(FACES.smirk, FACES.determined, clamp(a * 3)) : FACES.determined;
    return ground(here.x, here.surf, f, pose, face, Math.max(lc, ac), { look: lookAtBlock });
  }
  // ---------------- 27.25 – 29.75: vitória ------------------------------
  const top = slotTop(26);
  if (t < T.heroTop) {
    const a = t - LANDINGS[26];
    const rise = smoothstep(0.1, 0.36, a);
    const arm = smoothstep(T.victoryArm, T.victoryArm + 0.14, t);
    let pose = lerpPose(POSES.landCompress, POSES.standProud, rise);
    pose = lerpPose(pose, POSES.victory, ease.outBack(arm));
    const crouch = lerp(landCrouch(a, 40), 0, rise);
    return ground(COL_R, top, lerp(1, 0.55, smoothstep(27.5, 27.9, t)), pose, lerpFace(FACES.determined, FACES.smile, arm), crouch, {
      look: v(COL_R + 120, top - 400),
    });
  }
  // ---------------- 29.75 – fim: olha para baixo, mãos na cintura -------
  {
    const x = 36;
    const akimbo = smoothstep(29.8, 30.0, t);
    const cam = smoothstep(30.3, 30.38, t) * (1 - smoothstep(30.55, 30.62, t));
    const front = smoothstep(30.62, 30.78, t);
    let pose = lerpPose(POSES.stand, POSES.akimbo, akimbo);
    pose = offsetPose(pose, { head: 0.2 + 0.08 * Math.sin(t * 3) - cam * 0.25 });
    pose = lerpPose(pose, POSES.handsFront, front);
    const shiver = smoothstep(30.82, 30.86, t) * (1 - smoothstep(30.9, 30.95, t));
    let face = lerpFace(FACES.smirk, { ...FACES.smirk, front: 1, mouth: 0.9 }, cam);
    face = lerpFace(face, { ...FACES.smile, eyeOpen: 0.45 }, front);
    const b = ground(x, top, -1, pose, face, 2 + shiver * 4 * Math.sin(t * 80), {
      look: cam > 0.5 ? null : ENEMY_CENTER,
    });
    return b;
  }
};

/** k14 → k15: pega SONHADOR no ar, gira 360° e crava ao lado. */
const special15 = (t: number, here: Spot, a: number): Body => {
  const lc = landCrouch(a, 20);
  if (t < SPECIAL15.catch) {
    const ready = smoothstep(20.92, 21.08, t);
    const pose = lerpPose(lerpPose(POSES.landCompress, POSES.stand, smoothstep(0, 0.2, a)), POSES.catchUp, ready);
    return ground(here.x, here.surf, -1, pose, lerpFace(FACES.determined, FACES.surprised, ready * 0.4), lc + 6 * ready, {
      look: v(-150, LAYOUT.ledgeY - 150),
    });
  }
  const cr = heroCarry(15, Math.min(t, SPECIAL15.slam - 1e-4));
  if (t < SPECIAL15.spinEnd) {
    const u = invLerp(SPECIAL15.catch, SPECIAL15.spinEnd, t);
    const f = -Math.cos(TAU * ease.inOutSine(u)); // -1 → 1 → -1 (giro completo)
    const c = catchCrouch(t - SPECIAL15.catch, 22) * 0.8;
    const b = ground(here.x, here.surf, f, POSES.spinHold, FACES.determined, c, { stance: 0.6 });
    if (cr) {
      const g = gripCorners(cr, f, 0.3);
      b.gripN = g.n;
      b.gripF = g.f;
    }
    b.look = v(here.x - 100 * f, here.surf - 200);
    return b;
  }
  const u = invLerp(SPECIAL15.spinEnd, SPECIAL15.slam, t);
  const x = lerp(here.x, 40, ease.inOutQuad(clamp(u * 1.5)));
  if (t < SPECIAL15.slam && cr) {
    const pose = lerpPose(POSES.spinHold, POSES.slamDown, ease.inQuad(u));
    const b = ground(x, here.surf, -1, pose, FACES.strain, 22 * ease.inQuad(u), { stance: 1.5 });
    const g = u > 0.5 ? gripSide(cr) : gripCorners(cr, -1);
    b.gripN = g.n;
    b.gripF = g.f;
    b.look = v(COL_L, here.surf);
    return b;
  }
  const after = t - SPECIAL15.slam;
  const ac = antiCrouch(takeoff(15) - t, 14);
  return ground(40, here.surf, -1, lerpPose(POSES.slamDown, POSES.anticipate, clamp(after / 0.01)), FACES.determined, Math.max(16, ac), {
    stance: 1.3,
    look: v(COL_L, slotTop(15) - 40),
  });
};

/** Altura do apoio (para a câmera seguir de forma suave). */
export const heroSupportY = (t: number) => {
  if (t < T.land1) return 0;
  if (t < T.land2) return slotTop(1);
  if (t < T.land3) return slotTop(2);
  if (t < T.drop) return slotTop(3);
  if (t < T.land8) return lerp(slotTop(3), slotTop(8), smoothstep(T.drop, T.land8, t));
  let k = 8;
  for (let j = 8; j <= 26; j++) if (LANDINGS[j] <= t + 0.2) k = j;
  return slotTop(k);
};

export const heroHead = (t: number) => {
  const b = heroBody(t);
  return v(b.pos.x, b.pos.y - 85);
};

void lerpV;
void COL_L;
