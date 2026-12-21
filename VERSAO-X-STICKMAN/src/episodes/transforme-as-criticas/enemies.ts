// Os seis críticos: atuação procedural com camadas (ato + arremessos + ruído vivo).

import { Vec, clamp, ease, fbm, invLerp, lerp, lerpV, noise1, rotate, smoothstep, v } from "../../engine/math";
import { FACES, POSES } from "../../rig/poses";
import { Body, Face, Pose, lerpFace, lerpPose, offsetPose } from "../../rig/skeleton";
import { BH, BW, ENEMY_X, LAYOUT, N_ENEMIES } from "./layout";
import { BURIAL, CLIMB_THROWS, EARLY_THROWS, T } from "./timeline";

const GROUND = LAYOUT.ledgeY;
const STAND_H = 78;

type EState = {
  pose: Pose;
  face: Face;
  crouch: number; // abaixa a pélvis
  dx: number; // deslocamento horizontal da base
  air: number; // altura do pulo (pés saem do chão)
  facing: number;
  planted: boolean;
  look?: Vec | null;
  rot?: number;
};

type Act = { t0: number; fade?: number; f: (t: number) => EState; kind: "global" | "throw" | "resume" };

// ---------------------------------------------------------------------------
// Arremessos: janelas em que cada crítico segura algo
// ---------------------------------------------------------------------------
export type Carry = { lift: number; rel: number; k: number | null; rockR?: number };

const carries: Carry[][] = Array.from({ length: N_ENEMIES }, () => []);
EARLY_THROWS.forEach((th) => carries[th.enemy].push({ lift: th.lift, rel: th.rel, k: th.k }));
BURIAL.forEach((b) => carries[b.enemy].push({ lift: b.lift, rel: b.rel, k: b.k }));
carries[5].push({ lift: T.boulderA.lift, rel: T.boulderA.rel, k: null, rockR: 46 });
carries[1].push({ lift: T.boulderB.lift, rel: T.boulderB.rel, k: null, rockR: 40 });
CLIMB_THROWS.forEach((th) => carries[th.enemy].push({ lift: th.lift, rel: th.rel, k: th.k }));
carries.forEach((c) => c.sort((a, b) => a.lift - b.lift));
export const ENEMY_CARRIES = carries;

/** Ponto de mira do olhar (o protagonista), injetado pela cena. */
let heroHeadAt: (t: number) => Vec = () => v(0, 0);
export const setHeroHeadProvider = (f: (t: number) => Vec) => {
  heroHeadAt = f;
};

const baseX = (i: number) => ENEMY_X[i];

/** Posição (centro) e rotação do objeto carregado, em coordenadas do mundo. */
export const carryPose = (i: number, c: Carry, t: number, root: Vec, facing: number) => {
  const f = Math.sign(facing || 1);
  const hip = v(30, -6);
  const over = v(6, -150);
  const wind = v(-26, -140);
  let p: Vec;
  let r = 0;
  const lu = invLerp(c.lift, c.lift + 0.34, t);
  if (lu < 1) {
    p = lerpV(hip, over, ease.outCubic(lu));
    r = lerp(0.25, 0, lu);
  } else if (t < c.rel - 0.2) {
    // segurando no alto: sacode a crítica, provocando
    const sh = noise1(t * 5 + i * 3, 70 + i) * 7;
    p = v(over.x + sh, over.y + Math.sin(t * 9 + i) * 3);
    r = noise1(t * 3 + i, 90 + i) * 0.09;
  } else {
    const wu = ease.inOutQuad(invLerp(c.rel - 0.2, c.rel, t));
    p = lerpV(over, wind, wu);
    r = lerp(0, -0.38, wu);
  }
  return { x: root.x + p.x * f, y: root.y + p.y, rot: r * f };
};

const activeCarry = (i: number, t: number) => {
  for (const c of carries[i]) if (t >= c.lift && t < c.rel + 0.02) return c;
  return null;
};
const lastRelease = (i: number, t: number) => {
  let best: Carry | null = null;
  for (const c of carries[i]) if (c.rel <= t) best = c;
  return best;
};

// ---------------------------------------------------------------------------
// Atos (camada de atuação)
// ---------------------------------------------------------------------------
const S = (pose: Pose, face: Face, extra: Partial<EState> = {}): EState => ({
  pose,
  face,
  crouch: 0,
  dx: 0,
  air: 0,
  facing: 1,
  planted: true,
  ...extra,
});

const mock = (i: number) => (t: number): EState => {
  const ph = t * (2.6 + i * 0.17) + i * 1.3;
  const laugh = Math.sin(ph * Math.PI * 2);
  const variant = i % 3;
  let pose: Pose;
  if (variant === 0) {
    // aponta para baixo, rindo
    pose = lerpPose(POSES.pointDown, POSES.laugh, 0.35 + 0.25 * laugh);
  } else if (variant === 1) {
    // segura a barriga e se curva de tanto rir
    const k = 0.5 + 0.5 * Math.sin(ph * 1.3);
    pose = lerpPose(POSES.laugh, POSES.laughFwd, k);
  } else {
    pose = lerpPose(POSES.laugh, POSES.point, 0.5 + 0.5 * Math.sin(ph * 0.7));
  }
  pose = offsetPose(pose, { lean: 0.05 * laugh, head: 0.12 * laugh });
  return S(pose, lerpFace(FACES.mock, FACES.laughing, 0.5 + 0.5 * laugh), {
    crouch: 3 + 3 * Math.abs(laugh),
  });
};

const surprisedAct = (i: number) => (t: number): EState => {
  const tr = noise1(t * 6, i) * 0.04;
  return S(offsetPose(POSES.surprised, { lean: tr }), FACES.surprised, { dx: -6 });
};

const angry = (i: number) => (t: number): EState => {
  const ph = t * 2.4 + i * 0.7;
  const stomp = Math.max(0, Math.sin(ph * Math.PI * 2));
  const shake = Math.sin(t * 22 + i) * 5;
  const base = i % 2 === 0 ? POSES.fistsUp : POSES.angry;
  const pose = offsetPose(base, {
    handN: v(shake, shake * 0.5),
    handF: v(-shake, shake * 0.4),
    lean: 0.06 * Math.sin(ph * 3),
  });
  const f = lerpFace(FACES.angry, FACES.shout, 0.5 + 0.5 * Math.sin(t * 4 + i));
  return S(pose, f, { crouch: 6 * stomp, air: 0 });
};

const watch = (i: number) => (t: number): EState =>
  S(offsetPose(POSES.pointDown, { lean: 0.1, handN: v(-30, 10) }), lerpFace(FACES.smirk, FACES.neutral, 0.3), {
    crouch: 4 + noise1(t * 2, i) * 2,
  });

const celebrate = (i: number) => (t: number): EState => {
  const rate = 1.9 + 0.23 * i;
  const ph = (t - T.celebrate) * rate + i * 0.37;
  const hop = Math.max(0, Math.sin(ph * Math.PI * 2));
  const variant = i % 3;
  let pose = POSES.cheer;
  if (variant === 1) pose = lerpPose(POSES.cheer, POSES.pointDown, 0.5 + 0.5 * Math.sin(ph * 1.7));
  if (variant === 2) pose = lerpPose(POSES.laugh, POSES.cheer, 0.5 + 0.5 * Math.sin(ph * 2.2));
  // os braços chacoalham no ritmo
  pose = offsetPose(pose, {
    handN: v(Math.sin(ph * 12) * 8, Math.cos(ph * 12) * 6),
    handF: v(Math.cos(ph * 11) * 8, Math.sin(ph * 11) * 6),
    head: 0.12 * Math.sin(ph * 6),
  });
  // E2 e E3 batem as mãos (high five)
  if (i === 2 || i === 3) {
    const hf = smoothstep(13.35, 13.5, t) * (1 - smoothstep(13.62, 13.8, t));
    const dir = i === 2 ? 1 : -1;
    pose = lerpPose(pose, { ...POSES.cheer, handN: v(36 * dir, -122), handF: v(10, -60) }, hf);
    return S(pose, FACES.cheer, { air: hop * 16 * (1 - hf), crouch: (1 - hop) * 10 * (1 - hf), facing: hf > 0.5 ? dir : 1 });
  }
  return S(pose, lerpFace(FACES.cheer, FACES.laughing, 0.5 + 0.5 * Math.sin(ph * 3)), {
    air: hop * (14 + 5 * (i % 2)),
    crouch: (1 - hop) * 10,
  });
};

const notice = (i: number) => (t: number): EState =>
  S(offsetPose(POSES.pointDown, { lean: 0.25, handN: v(-28, 24), head: 0.25 + noise1(t * 2, i) * 0.05 }), {
    ...FACES.neutral,
    brow: 0.6,
    eyeOpen: 1.15,
    mouthOpen: 0.15,
  }, { crouch: 5 });

const startle = (i: number) => (t: number): EState => {
  const u = clamp((t - T.drop) / 0.35);
  return S(offsetPose(POSES.surprised, { lean: -0.1 * Math.sin(u * Math.PI) }), FACES.shock, {
    dx: -18 * ease.outCubic(u) - i * 2,
    air: 22 * Math.sin(Math.PI * clamp(u * 1.3)),
  });
};

const desperate = (i: number) => (t: number): EState => {
  const ph = t * 0.9 + i * 0.61;
  const cyc = Math.floor(ph) % 3;
  const k = smoothstep(0, 0.25, ph % 1) * (1 - smoothstep(0.8, 1, ph % 1));
  const base = cyc === 0 ? POSES.facepalm : cyc === 1 ? POSES.fistsUp : POSES.point;
  const shake = Math.sin(t * 20 + i) * 5;
  const pose = offsetPose(lerpPose(POSES.angry, base, k), { handN: v(shake, 0), handF: v(0, -shake) });
  const fear = smoothstep(21.5, 26, t);
  return S(pose, lerpFace(FACES.angry, FACES.terror, fear * (0.5 + 0.5 * Math.sin(t * 2 + i))), {
    crouch: 5 + 4 * Math.max(0, Math.sin(t * 5 + i)),
  });
};

const awe = (i: number) => (t: number): EState =>
  S(offsetPose(POSES.lookUp, { handN: v(10, -40), handF: v(6, -30), lean: -0.05 + noise1(t, i) * 0.03 }), FACES.shock, {
    crouch: 2,
  });

const terror = (i: number) => (t: number): EState => {
  const tr = noise1(t * 14, 30 + i);
  const pose = offsetPose(POSES.fear, {
    lean: tr * 0.03,
    handN: v(tr * 4, Math.sin(t * 30 + i) * 3),
    handF: v(-tr * 3, Math.cos(t * 27 + i) * 3),
    head: -0.12,
  });
  return S(pose, FACES.terror, {
    crouch: 8 + 3 * Math.sin(t * 26 + i),
    dx: -10 * smoothstep(T.whipEnd, T.whipEnd + 0.6, t) - i,
  });
};

const lookUp = (i: number) => (t: number): EState =>
  S(offsetPose(POSES.lookUp, { head: -0.15, handN: v(6, -6) }), { ...FACES.neutral, brow: 0.7, eyeOpen: 1.2, mouthOpen: 0.1 }, {
    crouch: 1 + noise1(t * 3, i),
    dx: -10,
  });

// momento em que o jato alcança cada crítico (o mais próximo primeiro)
export const streamHitTime = (i: number) => T.streamHit + i * 0.27;
// o pânico se espalha: quem está mais à esquerda (à frente da fuga) sai primeiro,
// assim ninguém atropela/atravessa o colega da frente
export const fleeTime = (i: number) => 32.05 + 0.08 * (5 - i);

const cower = (i: number) => (t: number): EState => {
  const hit = streamHitTime(i);
  const flinch = Math.exp(-8 * Math.max(0, t - hit)) * (t > hit ? 1 : 0);
  const tr = noise1(t * 16, 50 + i);
  const pose = offsetPose(POSES.cower, { lean: 0.1 * flinch + tr * 0.04, head: 0.1 * flinch });
  const f = t > hit ? FACES.disgust : FACES.terror;
  return S(pose, f, { crouch: 26 + 8 * flinch + tr * 2, dx: -10 - 6 * flinch });
};

const flee = (i: number) => (t: number): EState => {
  const t0 = fleeTime(i);
  const a = Math.max(0, t - t0);
  // corridinha agachada: acelera até ~125 u/s (passada casada com o deslocamento)
  const dist = 125 * (a - (1 - Math.exp(-4 * a)) / 4);
  const ph = a * 2.4 + i * 0.3;
  const sw = Math.sin(ph * Math.PI * 2);
  const stride = 26 * clamp(a * 3);
  const pose: Pose = {
    ...POSES.cower,
    lean: 0.62,
    head: 0.45,
    footN: v(sw * stride + 6, 64 - 18 * Math.max(0, Math.cos(ph * Math.PI * 2))),
    footF: v(-sw * stride + 6, 64 - 18 * Math.max(0, -Math.cos(ph * Math.PI * 2))),
    handN: v(28, -74),
    handF: v(18, -78),
    elbowN: -1,
    elbowF: -1,
  };
  return S(pose, FACES.terror, {
    crouch: 12 + 4 * Math.abs(Math.sin(ph * Math.PI * 2)),
    dx: -10 - dist,
    facing: -1,
    planted: false,
  });
};

const throwAct = (i: number, c: Carry) => (t: number): EState => {
  const lu = invLerp(c.lift, c.lift + 0.34, t);
  let pose: Pose;
  let face: Face;
  if (t < c.lift + 0.34) {
    // agacha para pegar e levanta com esforço
    pose = lerpPose({ ...POSES.laughFwd, handN: v(32, 30), handF: v(24, 34) }, POSES.holdOverhead, ease.inOutQuad(lu));
    face = lerpFace(FACES.angry, FACES.shout, lu);
  } else if (t < c.rel - 0.2) {
    pose = POSES.holdOverhead;
    face = lerpFace(FACES.mock, FACES.shout, 0.5 + 0.5 * Math.sin(t * 5 + i));
  } else if (t < c.rel) {
    pose = lerpPose(POSES.holdOverhead, POSES.windup, ease.inOutQuad(invLerp(c.rel - 0.2, c.rel, t)));
    face = FACES.shout;
  } else {
    const ru = invLerp(c.rel, c.rel + 0.12, t);
    const back = smoothstep(c.rel + 0.18, c.rel + 0.5, t);
    pose = lerpPose(lerpPose(POSES.windup, POSES.release, ease.outCubic(ru)), POSES.stand, back * 0.6);
    face = lerpFace(FACES.shout, FACES.angry, back);
  }
  const crouch = t < c.lift + 0.34 ? lerp(24, 0, ease.inOutQuad(lu)) : t > c.rel ? 10 * Math.exp(-6 * (t - c.rel)) : 0;
  return S(pose, face, { crouch, dx: t > c.rel ? 10 * smoothstep(c.rel, c.rel + 0.15, t) * (1 - smoothstep(c.rel + 0.3, c.rel + 0.7, t)) : 0 });
};

/** Ato "global" de acordo com o momento do filme. */
const globalAct = (i: number, t: number): ((t: number) => EState) => {
  if (t < 4.85) return mock(i);
  if (t < 5.9) return surprisedAct(i);
  if (t < 6.55) return mock(i);
  if (t < 8.4) return angry(i);
  if (t < 11.2) return angry(i);
  if (t < 12.65) return watch(i);
  if (t < 15.7) return celebrate(i);
  if (t < T.drop) return notice(i);
  if (t < T.drop + 0.5) return startle(i);
  if (t < 27.3) return desperate(i);
  if (t < T.whipEnd) return awe(i);
  if (t < T.peeShot) return terror(i);
  if (t < T.streamHit - 0.06 + i * 0.05) return lookUp(i);
  if (t < fleeTime(i)) return cower(i);
  return flee(i);
};
const GLOBAL_CUTS = [4.85, 5.9, 6.55, 8.4, 11.2, 12.65, 15.7, T.drop, T.drop + 0.5, 27.3, T.whipEnd, T.peeShot];

const actsFor = (i: number): Act[] => {
  const acts: Act[] = [{ t0: -10, f: globalAct(i, -1), kind: "global" }];
  const cuts = [...GLOBAL_CUTS, T.streamHit - 0.06 + i * 0.05, fleeTime(i)];
  cuts.forEach((c) => acts.push({ t0: c, f: globalAct(i, c + 1e-4), fade: c === T.drop ? 0.06 : 0.22, kind: "global" }));
  for (const c of carries[i]) {
    acts.push({ t0: c.lift - 0.08, f: throwAct(i, c), fade: 0.12, kind: "throw" });
    const back = c.rel + 0.45;
    acts.push({ t0: back, f: globalAct(i, back), fade: 0.3, kind: "resume" });
  }
  // atos globais que começariam no meio de um arremesso são descartados
  const inThrow = (t0: number) => carries[i].some((c) => t0 > c.lift - 0.08 && t0 < c.rel + 0.45);
  return acts.filter((a) => a.kind !== "global" || !inThrow(a.t0)).sort((a, b) => a.t0 - b.t0);
};

const ACTS: Act[][] = Array.from({ length: N_ENEMIES }, (_, i) => actsFor(i));

const blendState = (a: EState, b: EState, w: number): EState => ({
  pose: lerpPose(a.pose, b.pose, w),
  face: lerpFace(a.face, b.face, w),
  crouch: lerp(a.crouch, b.crouch, w),
  dx: lerp(a.dx, b.dx, w),
  air: lerp(a.air, b.air, w),
  facing: lerp(a.facing, b.facing, w),
  planted: w < 0.5 ? a.planted : b.planted,
});

const stateAt = (i: number, t: number): EState => {
  const acts = ACTS[i];
  let idx = 0;
  for (let k = 0; k < acts.length; k++) if (acts[k].t0 <= t) idx = k;
  const cur = acts[idx];
  const s = cur.f(t);
  if (idx > 0) {
    const w = smoothstep(cur.t0, cur.t0 + (cur.fade ?? 0.2), t);
    if (w < 1) return blendState(acts[idx - 1].f(t), s, w);
  }
  return s;
};

export const enemyCarryAt = (i: number, t: number) => {
  const c = activeCarry(i, t);
  if (!c) return null;
  const st = stateAt(i, t);
  const root = v(baseX(i) + st.dx, GROUND - STAND_H + st.crouch - st.air);
  return { carry: c, pose: carryPose(i, c, t, root, st.facing) };
};

/** Corpo completo do crítico i no tempo t. */
export const enemyBody = (i: number, t: number): Body => {
  const st = stateAt(i, t);
  // camada viva: respiração e micro-balanço próprios de cada um
  const breathe = Math.sin(t * 2.1 + i * 1.7) * 1.4;
  const sway = fbm(t * 0.7, 200 + i) * 0.04;
  const pose = offsetPose(st.pose, { lean: sway, curve: breathe * 0.4 });
  const x = baseX(i) + st.dx;
  const root = v(x + Math.sin(t * 1.3 + i) * 1.2, GROUND - STAND_H + st.crouch + breathe * 0.3 - st.air);
  const f = st.facing;
  const fs = Math.sign(f || 1);
  const body: Body = {
    pos: root,
    facing: f,
    rot: 0,
    pose,
    face: st.face,
    look: heroHeadAt(t),
    scale: 1,
  };
  if (st.planted && st.air < 0.5) {
    body.plantN = v(x + fs * 8, GROUND);
    body.plantF = v(x - fs * 9, GROUND);
  }
  // mãos agarram o objeto carregado
  const c = activeCarry(i, t);
  if (c) {
    const cp = carryPose(i, c, t, root, f);
    const w = c.rockR ? c.rockR * 1.3 : BW;
    const h = c.rockR ? c.rockR * 1.5 : BH;
    const lu = invLerp(c.lift, c.lift + 0.06, t);
    if (lu > 0) {
      const corner = (sx: number) => {
        const o = rotate(v((sx * w) / 2 * 0.62, h / 2 - 4), cp.rot);
        return v(cp.x + o.x, cp.y + o.y);
      };
      body.gripN = corner(fs);
      body.gripF = corner(-fs * 0.6);
    }
  }
  void lastRelease;
  return body;
};

export const enemyFacingX = (i: number, t: number) => baseX(i) + stateAt(i, t).dx;
