// Biblioteca de poses-chave (espaço local: pélvis na origem, +x frente, +y baixo).
// As poses são misturadas (lerpPose) e recebem camadas procedurais
// (respiração, tremor, balanço) pelos controladores de cada personagem.

import { Vec, v } from "../engine/math";
import { Face, Pose } from "./skeleton";

const P = (
  lean: number,
  curve: number,
  head: number,
  footN: Vec,
  footF: Vec,
  handN: Vec,
  handF: Vec,
  extra: Partial<Pose> = {},
): Pose => ({ lean, curve, head, footN, footF, handN, handF, ...extra });

export const POSES = {
  stand: P(0.04, 1.5, 0.04, v(5, 77), v(-7, 77), v(9, 9), v(-7, 7)),
  standProud: P(-0.03, 3.5, -0.08, v(7, 77), v(-9, 77), v(12, 6), v(-10, 4)),
  lookUp: P(-0.06, 3, -0.5, v(5, 77), v(-7, 77), v(8, 8), v(-6, 6)),
  anticipate: P(0.5, -3, -0.15, v(10, 50), v(-4, 50), v(-36, -4), v(-42, 4)),
  takeoff: P(0.12, 2, -0.2, v(-4, 80), v(-15, 76), v(24, -116), v(14, -110)),
  tuck: P(0.32, -4, 0.05, v(26, 34), v(10, 42), v(32, -34), v(20, -24)),
  tuckTight: P(0.55, -8, 0.25, v(22, 22), v(12, 26), v(30, -6), v(24, 2)),
  reachDown: P(0.08, 1, 0.15, v(9, 72), v(-6, 68), v(36, -62), v(-28, -66)),
  landCompress: P(0.5, -3, 0.1, v(8, 46), v(-6, 46), v(34, -12), v(-24, -22)),
  catchUp: P(-0.04, 4, -0.55, v(6, 76), v(-8, 76), v(6, -118), v(-4, -116)),
  strain: P(0.12, 0, 0.1, v(12, 52), v(-12, 52), v(8, -96), v(-2, -94)),
  defend: P(0.32, -4, 0.35, v(10, 60), v(-10, 60), v(22, -78), v(12, -86), { elbowN: -1, elbowF: -1 }),
  kneel: P(0.55, -5, 0.3, v(18, 40), v(-26, 38), v(36, 14), v(22, 8)),
  curled: P(0.95, -10, 0.6, v(20, 30), v(6, 34), v(34, -28), v(26, -20), { elbowN: -1, elbowF: -1 }),
  star: P(-0.02, 4, -0.3, v(34, 70), v(-30, 68), v(58, -92), v(-52, -94)),
  victory: P(-0.05, 4, -0.32, v(7, 77), v(-9, 77), v(16, -124), v(-8, 2)),
  akimbo: P(0.02, 3, 0.25, v(8, 77), v(-10, 77), v(14, -12), v(-14, -14), { elbowN: -1, elbowF: 1 }),
  handsFront: P(0.06, 2, 0.35, v(8, 77), v(-10, 77), v(16, 6), v(12, 4), { elbowN: -1, elbowF: -1 }),
  slamDown: P(0.85, -6, 0.2, v(16, 56), v(-14, 62), v(70, 30), v(62, 36)),
  spinHold: P(0.02, 2, -0.2, v(10, 70), v(-8, 76), v(8, -118), v(-6, -116)),
  // inimigos -------------------------------------------------------------
  laugh: P(-0.22, 6, -0.38, v(8, 76), v(-8, 76), v(12, -18), v(6, -14)),
  laughFwd: P(0.42, -4, 0.25, v(10, 66), v(-8, 70), v(26, 34), v(18, 38)),
  point: P(0.05, 2, 0.05, v(7, 77), v(-9, 77), v(64, -46), v(8, -16)),
  pointDown: P(0.22, 1, 0.3, v(7, 77), v(-9, 77), v(60, 0), v(10, -14)),
  holdOverhead: P(-0.06, 3, -0.18, v(7, 77), v(-9, 77), v(10, -114), v(-2, -112)),
  windup: P(-0.32, 8, -0.32, v(12, 74), v(-12, 77), v(-16, -112), v(-24, -106)),
  release: P(0.5, -4, 0.2, v(16, 70), v(-16, 77), v(62, -46), v(54, -40)),
  angry: P(0.25, -2, 0.12, v(10, 74), v(-10, 76), v(26, -30), v(20, -26), { elbowN: 1, elbowF: 1 }),
  fistsUp: P(0.1, 1, -0.05, v(9, 76), v(-9, 76), v(30, -78), v(22, -72), { elbowN: 1, elbowF: 1 }),
  cheer: P(-0.1, 5, -0.3, v(8, 76), v(-8, 76), v(36, -120), v(-28, -116)),
  fear: P(-0.18, 5, -0.4, v(10, 72), v(-14, 76), v(24, -62), v(14, -58), { elbowN: 1, elbowF: 1 }),
  cower: P(0.7, -8, 0.55, v(16, 44), v(-10, 46), v(30, -76), v(18, -80), { elbowN: -1, elbowF: -1 }),
  facepalm: P(0.12, 0, 0.3, v(8, 76), v(-8, 76), v(32, -70), v(6, -10)),
  shrug: P(0, 2, 0.1, v(8, 76), v(-8, 76), v(30, -40), v(-26, -38)),
  surprised: P(-0.25, 7, -0.25, v(4, 76), v(-16, 74), v(34, -96), v(-12, -92)),
};

export type PoseName = keyof typeof POSES;

export const FACES = {
  neutral: { brow: 0, eyeOpen: 1, mouth: 0, mouthOpen: 0 } as Face,
  determined: { brow: -0.7, eyeOpen: 0.9, mouth: -0.1, mouthOpen: 0 } as Face,
  strain: { brow: -1, eyeOpen: 0.25, mouth: -0.6, mouthOpen: 0.25 } as Face,
  hurt: { brow: 0.6, eyeOpen: 0.2, mouth: -0.5, mouthOpen: 0.3 } as Face,
  surprised: { brow: 0.9, eyeOpen: 1.35, mouth: 0, mouthOpen: 0.5 } as Face,
  smile: { brow: 0.1, eyeOpen: 1, mouth: 0.8, mouthOpen: 0 } as Face,
  smirk: { brow: -0.3, eyeOpen: 0.7, mouth: 0.6, mouthOpen: 0 } as Face,
  mock: { brow: -0.4, eyeOpen: 0.55, mouth: 1, mouthOpen: 0.9, pupil: 1 } as Face,
  laughing: { brow: 0.3, eyeOpen: 0.22, mouth: 1, mouthOpen: 1, pupil: 1 } as Face,
  angry: { brow: -1, eyeOpen: 0.9, mouth: -0.8, mouthOpen: 0.15, pupil: 0.9 } as Face,
  shout: { brow: -1, eyeOpen: 1, mouth: -0.4, mouthOpen: 0.85, pupil: 0.85 } as Face,
  shock: { brow: 1, eyeOpen: 1.4, mouth: -0.2, mouthOpen: 0.7, pupil: 0.55 } as Face,
  terror: { brow: 1, eyeOpen: 1.45, mouth: -0.9, mouthOpen: 0.5, pupil: 0.45 } as Face,
  cheer: { brow: 0.4, eyeOpen: 0.3, mouth: 1, mouthOpen: 1, pupil: 1 } as Face,
  disgust: { brow: 0.8, eyeOpen: 0.15, mouth: -1, mouthOpen: 0.4, pupil: 1 } as Face,
};
