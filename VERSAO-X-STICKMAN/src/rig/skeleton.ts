// Esqueleto procedural de stickman com cinemática inversa (IK) de dois ossos.
//
// Espaço LOCAL do corpo: origem na pélvis, +x = para frente (direção do olhar),
// +y = para baixo (convenção do canvas). Poses são descritas nesse espaço e o
// corpo é posicionado no mundo por posição, orientação (facing), rotação e
// squash/stretch. Pés e mãos podem ser "pregados" em pontos do MUNDO (plant /
// grip): o solver converte para o espaço local e resolve joelhos e cotovelos.

import { Vec, add, clamp, lerp, lerpV, mul, rotate, sub, v } from "../engine/math";

export type Dims = {
  headR: number;
  neck: number;
  spine: number;
  thigh: number;
  shin: number;
  upperArm: number;
  foreArm: number;
  shoulderDown: number;
  limbW: number;
  torsoW: number;
};

export const HERO_DIMS: Dims = {
  headR: 15.5,
  neck: 5,
  spine: 54,
  thigh: 40,
  shin: 40,
  upperArm: 31,
  foreArm: 31,
  shoulderDown: 8,
  limbW: 8.5,
  torsoW: 10,
};

export const ENEMY_DIMS: Dims = {
  headR: 17,
  neck: 4,
  spine: 55,
  thigh: 41,
  shin: 41,
  upperArm: 32,
  foreArm: 32,
  shoulderDown: 8,
  limbW: 8,
  torsoW: 9,
};

export type Pose = {
  /** inclinação da coluna (rad) a partir da vertical; + = para frente */
  lean: number;
  /** arqueamento da coluna; + = peito para fora */
  curve: number;
  /** inclinação da cabeça relativa à coluna; + = olhando para baixo/frente */
  head: number;
  footN: Vec;
  footF: Vec;
  handN: Vec;
  handF: Vec;
  /** sinal da dobra: 1 = joelho para frente (padrão) */
  kneeN?: number;
  kneeF?: number;
  /** 1 = cotovelo para trás/baixo (padrão) */
  elbowN?: number;
  elbowF?: number;
};

export type Face = {
  /** -1 = bravo (sobrancelhas em V), 0 = neutro, +1 = preocupado/surpreso */
  brow: number;
  /** abertura dos olhos (0 fechado, 1 normal, 1.4 arregalado) */
  eyeOpen: number;
  /** -1 = boca triste, +1 = sorriso */
  mouth: number;
  /** 0..1 boca aberta (risada / grito) */
  mouthOpen: number;
  /** tamanho da pupila (inimigos): 1 normal, 0.5 = pavor */
  pupil?: number;
  /** 0..1 rosto virado para a câmera */
  front?: number;
};

export const FACE_NEUTRAL: Face = { brow: 0, eyeOpen: 1, mouth: 0, mouthOpen: 0, pupil: 1, front: 0 };

export type Body = {
  pos: Vec; // pélvis no mundo
  facing: number; // -1..1 (sinal = lado; módulo < 1 = virando)
  rot: number; // rotação do corpo inteiro (rad, horário)
  pivot?: Vec; // ponto local em torno do qual gira (centro de massa)
  scale?: number;
  squash?: number; // escala vertical (compressão / estiramento)
  pose: Pose;
  plantN?: Vec | null;
  plantF?: Vec | null;
  gripN?: Vec | null;
  gripF?: Vec | null;
  face: Face;
  look?: Vec | null; // ponto do mundo para onde as pupilas olham
  glow?: number; // intensidade do núcleo dourado
  alpha?: number;
  visible?: boolean;
};

export type Joints = {
  pelvis: Vec;
  chest: Vec;
  spineCtrl: Vec;
  head: Vec;
  headAng: number;
  shoulder: Vec;
  elbowN: Vec;
  handN: Vec;
  elbowF: Vec;
  handF: Vec;
  kneeN: Vec;
  footN: Vec;
  kneeF: Vec;
  footF: Vec;
  core: Vec;
  facing: number;
  rot: number;
  scale: number;
};

export const lerpPose = (a: Pose, b: Pose, t: number): Pose => ({
  lean: lerp(a.lean, b.lean, t),
  curve: lerp(a.curve, b.curve, t),
  head: lerp(a.head, b.head, t),
  footN: lerpV(a.footN, b.footN, t),
  footF: lerpV(a.footF, b.footF, t),
  handN: lerpV(a.handN, b.handN, t),
  handF: lerpV(a.handF, b.handF, t),
  kneeN: t < 0.5 ? a.kneeN : b.kneeN,
  kneeF: t < 0.5 ? a.kneeF : b.kneeF,
  elbowN: t < 0.5 ? a.elbowN : b.elbowN,
  elbowF: t < 0.5 ? a.elbowF : b.elbowF,
});

export const lerpFace = (a: Face, b: Face, t: number): Face => ({
  brow: lerp(a.brow, b.brow, t),
  eyeOpen: lerp(a.eyeOpen, b.eyeOpen, t),
  mouth: lerp(a.mouth, b.mouth, t),
  mouthOpen: lerp(a.mouthOpen, b.mouthOpen, t),
  pupil: lerp(a.pupil ?? 1, b.pupil ?? 1, t),
  front: lerp(a.front ?? 0, b.front ?? 0, t),
});

/** Desloca todas as extremidades de uma pose (útil para camadas aditivas). */
export const offsetPose = (p: Pose, o: Partial<Pose>): Pose => ({
  ...p,
  lean: p.lean + (o.lean ?? 0),
  curve: p.curve + (o.curve ?? 0),
  head: p.head + (o.head ?? 0),
  footN: o.footN ? add(p.footN, o.footN) : p.footN,
  footF: o.footF ? add(p.footF, o.footF) : p.footF,
  handN: o.handN ? add(p.handN, o.handN) : p.handN,
  handF: o.handF ? add(p.handF, o.handF) : p.handF,
});

/** IK analítica de dois ossos. bend = +1 ou -1 escolhe o lado da articulação. */
export const ik2 = (a: Vec, target: Vec, l1: number, l2: number, bend: number) => {
  const d0 = sub(target, a);
  let d = Math.hypot(d0.x, d0.y);
  const maxR = (l1 + l2) * 0.9995;
  const minR = Math.abs(l1 - l2) + 0.5;
  const dir = d > 1e-6 ? mul(d0, 1 / d) : v(0, 1);
  d = clamp(d, minR, maxR);
  const cosA = clamp((l1 * l1 + d * d - l2 * l2) / (2 * l1 * d), -1, 1);
  const A = Math.acos(cosA);
  const base = Math.atan2(dir.y, dir.x);
  const ang = base + bend * A;
  const mid = add(a, v(Math.cos(ang) * l1, Math.sin(ang) * l1));
  const end = add(a, mul(dir, d));
  return { mid, end };
};

const xf = (b: Body) => {
  const f = b.facing;
  const s = b.scale ?? 1;
  const sq = b.squash ?? 1;
  const pv = b.pivot ?? v(0, -20);
  const pvS = v(pv.x * f * s, pv.y * sq * s);
  const toWorld = (l: Vec): Vec => {
    const sc = v(l.x * f * s, l.y * sq * s);
    return add(add(b.pos, pvS), rotate(sub(sc, pvS), b.rot));
  };
  const fs = Math.sign(f || 1) * Math.max(Math.abs(f), 0.3);
  const toLocal = (w: Vec): Vec => {
    const r = add(rotate(sub(w, add(b.pos, pvS)), -b.rot), pvS);
    return v(r.x / (fs * s), r.y / (sq * s));
  };
  return { toWorld, toLocal };
};

export const solve = (b: Body, d: Dims): Joints => {
  const { toWorld, toLocal } = xf(b);
  const p = b.pose;
  const dir = v(Math.sin(p.lean), -Math.cos(p.lean));
  const back = v(-Math.cos(p.lean), -Math.sin(p.lean));
  const P = v(0, 0);
  const C = mul(dir, d.spine);
  const mid = mul(dir, d.spine / 2);
  const ctrl = add(mid, mul(back, p.curve));
  const ha = p.lean + p.head;
  const H = add(C, mul(v(Math.sin(ha), -Math.cos(ha)), d.neck + d.headR));
  const S = add(sub(C, mul(dir, d.shoulderDown)), mul(back, 1.5));

  const footN = b.plantN ? toLocal(b.plantN) : p.footN;
  const footF = b.plantF ? toLocal(b.plantF) : p.footF;
  const handN = b.gripN ? toLocal(b.gripN) : p.handN;
  const handF = b.gripF ? toLocal(b.gripF) : p.handF;

  // joelho para frente: ângulo = base - A  → bend -1
  const legN = ik2(P, footN, d.thigh, d.shin, -(p.kneeN ?? 1));
  const legF = ik2(P, footF, d.thigh, d.shin, -(p.kneeF ?? 1));
  // cotovelo para trás: bend +1
  const armN = ik2(S, handN, d.upperArm, d.foreArm, p.elbowN ?? 1);
  const armF = ik2(S, handF, d.upperArm, d.foreArm, p.elbowF ?? 1);

  const core = lerpV(C, P, 0.28);
  return {
    pelvis: toWorld(P),
    chest: toWorld(C),
    spineCtrl: toWorld(ctrl),
    head: toWorld(H),
    headAng: (ha + b.rot) * Math.sign(b.facing || 1),
    shoulder: toWorld(S),
    elbowN: toWorld(armN.mid),
    handN: toWorld(armN.end),
    elbowF: toWorld(armF.mid),
    handF: toWorld(armF.end),
    kneeN: toWorld(legN.mid),
    footN: toWorld(legN.end),
    kneeF: toWorld(legF.mid),
    footF: toWorld(legF.end),
    core: toWorld(core),
    facing: b.facing,
    rot: b.rot,
    scale: b.scale ?? 1,
  };
};

/** Converte um ponto do mundo para o espaço local do corpo. */
export const worldToLocal = (b: Body, w: Vec) => xf(b).toLocal(w);
export const localToWorld = (b: Body, l: Vec) => xf(b).toWorld(l);

/** Lista de segmentos do corpo (para testes de colisão no QA). */
export const bodySegments = (j: Joints): [Vec, Vec][] => [
  [j.pelvis, j.chest],
  [j.shoulder, j.elbowN],
  [j.elbowN, j.handN],
  [j.shoulder, j.elbowF],
  [j.elbowF, j.handF],
  [j.pelvis, j.kneeN],
  [j.kneeN, j.footN],
  [j.pelvis, j.kneeF],
  [j.kneeF, j.footF],
];
