// Geometria do mundo e palavras do episódio "Transforme as críticas".
//
// Unidades de mundo ≈ pixels com zoom 1. Protagonista ≈ 166 de altura.
// A torre cresce em duas colunas alternadas: cada novo bloco fica meio bloco
// acima do anterior, formando uma escada (degrau = 45).

import { StageLayout } from "../../world/environment";

export const FPS = 60;
export const DURATION = 33.2667; // 1996 quadros
export const DURATION_FRAMES = 1996;

export const BW = 150;
export const BH = 90;
export const STEP = BH / 2;
export const COL_L = -79;
export const COL_R = 79;

export const LAYOUT: StageLayout = {
  pitL: -162,
  pitR: 162,
  ledgeY: -840,
  ledgeStepX: -585,
  ledgeStepY: -805,
  rightTopY: -895,
  floorY: 0,
  stepX: 4,
  stepY: -STEP,
  horizonY: -1180,
};

/** Palavras na ordem em que viram degraus (k = 1..26). */
export const WORDS: Record<number, string> = {
  1: "DESISTA",
  2: "PERDEDOR",
  3: "FRACO",
  4: "NINGUÉM",
  5: "LARGA ISSO",
  6: "FRACASSO",
  7: "MALUCO",
  8: "TARDE DEMAIS",
  9: "NÃO CONSEGUE",
  10: "VELHO DEMAIS",
  11: "NUNCA",
  12: "LENTO",
  13: "INÚTIL",
  14: "PRA QUÊ?",
  15: "SONHADOR",
  16: "SEM GRANA",
  17: "PEQUENO",
  18: "VOCÊ NÃO",
  19: "MEDÍOCRE",
  20: "MOLE",
  21: "NOVATO",
  22: "SENTA",
  23: "PIADA",
  24: "SEM FUTURO",
  25: "SEM CHANCE",
  26: "FICA NO CHÃO",
};
export const N_BLOCKS = 26;

export const colX = (k: number) => (k % 2 === 1 ? COL_L : COL_R);
/** y do topo do bloco k já assentado na torre. */
export const slotTop = (k: number) => -STEP * (k + 1);
export const slotCenter = (k: number) => ({ x: colX(k), y: slotTop(k) + BH / 2 });

/** Posição x dos seis críticos (E0 é o mais próximo da borda). */
export const ENEMY_X = [-207, -268, -330, -392, -455, -518];
export const N_ENEMIES = 6;
