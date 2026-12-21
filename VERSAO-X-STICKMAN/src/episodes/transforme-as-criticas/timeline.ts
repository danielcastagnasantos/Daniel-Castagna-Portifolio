// Cronologia mestre do episódio (segundos). Tudo — animação, câmera, partículas
// e áudio — lê estes tempos, garantindo sincronia perfeita.
//
// Grade musical: 120 BPM, compasso começando no drop (17,25 s).

import { BH, N_ENEMIES, colX, slotTop } from "./layout";

export const BPM = 120;
export const BEAT = 60 / BPM;
export const DROP = 17.25;

export const T = {
  // 0–2 s — a primeira crítica
  throw1: 0.2,
  catch1: 0.6,
  drop1: 0.72,
  block1Land: 0.88,
  kneel1: 0.98,
  rise1: 1.06,
  jump1: 1.2,
  land1: 1.39,
  // 2–7 s — transformando críticas
  lift2: 1.5,
  throw2: 2.1,
  cut2: 2.62,
  hit2: 2.71,
  block2Land: 2.87,
  block2Settle: 3.02,
  jump2: 3.22,
  land2: 3.47,
  lift3: 3.45,
  throw3: 4.05,
  catch3: 4.77,
  straighten3: 5.3,
  swing3: 5.8,
  slam3: 6.05,
  jump3: 6.27,
  land3: 6.47,
  // 7–12 s — soterramento
  cutEnemies: 6.8,
  burialShot: 8.45,
  brace: 8.6,
  buriedHidden: 9.62,
  boulderA: { lift: 9.0, rel: 9.6, hit: 10.05 },
  boulderB: { lift: 9.6, rel: 10.15, hit: 10.58 },
  pileShot: 11.3,
  handUp: 11.72,
  handLimp: 12.45,
  handThud: 12.6,
  // 12–15 s — falsa vitória
  celebrate: 12.75,
  pullBack: 14.5,
  // 15–17,5 s — despertar
  glowStart: 15.2,
  drop: DROP,
  // 17,5–28 s — virada e superação
  land8: 17.75,
  victoryArm: 27.62,
  whip: 28.25,
  whipEnd: 28.7,
  heroTop: 29.75,
  peeShot: 30.95,
  streamHit: 31.25,
  end: 33.2667,
};

/** Cinco críticas do soterramento: quem joga, quando solta e quando atinge. */
export const BURIAL = [
  { k: 4, enemy: 1, lift: 7.55, rel: 8.5, hit: 8.95 },
  { k: 5, enemy: 0, lift: 7.45, rel: 8.78, hit: 9.21 },
  { k: 6, enemy: 2, lift: 7.65, rel: 9.06, hit: 9.51 },
  { k: 8, enemy: 3, lift: 7.75, rel: 9.42, hit: 9.86 },
  { k: 7, enemy: 4, lift: 7.85, rel: 10.6, hit: 11.08 },
];

/** Pousos do protagonista na escalada (sempre na batida). */
export const LANDINGS: Record<number, number> = {
  8: 17.75,
  9: 18.25,
  10: 18.75,
  11: 19.25,
  12: 19.75,
  13: 20.25,
  14: 20.75,
  15: 21.75,
  16: 22.25,
  17: 22.75,
  18: 23.25,
  19: 23.75,
  20: 24.25,
  21: 24.75,
  22: 25.25,
  23: 25.75,
  24: 26.25,
  25: 26.75,
  26: 27.25,
};
export const FLIPS = new Set([18, 22, 26]);
export const BIG_LANDS = new Set([8, 23, 26]);

export const airTime = (k: number) => (k === 15 ? 0.24 : FLIPS.has(k) ? 0.42 : 0.33);
export const takeoff = (k: number) => LANDINGS[k] - airTime(k);

/** k15: pego no ar, giro de 360° e cravado no lugar. */
export const SPECIAL15 = { catch: 21.12, spinEnd: 21.34, slam: 21.5 };

export type Throw = {
  k: number;
  enemy: number;
  lift: number;
  rel: number;
  arrive: number;
  /** destino do centro do bloco ao fim do voo */
  target: { x: number; y: number };
  kind: "slot" | "catch";
};

const heroCatchY = (surf: number) => surf - 240;

/** Monta a agenda de arremessos da escalada atribuindo críticos livres. */
const buildClimbThrows = (): Throw[] => {
  const busyUntil = new Array(N_ENEMIES).fill(17.3);
  const out: Throw[] = [];
  for (let k = 9; k <= 26; k++) {
    let arrive: number;
    let target: { x: number; y: number };
    let kind: Throw["kind"] = "slot";
    if (k === 15) {
      arrive = SPECIAL15.catch;
      target = { x: colX(14), y: heroCatchY(slotTop(14)) };
      kind = "catch";
    } else {
      arrive = LANDINGS[k] - 0.3;
      target = { x: colX(k), y: slotTop(k) + BH / 2 };
    }
    const flight = flightTime(k, kind);
    const rel = arrive - flight;
    const lift = rel - 0.55;
    // preferências: colunas da esquerda altas → críticos mais distantes da torre
    const pref =
      colX(k) < 0 && k >= 17 ? [3, 4, 5, 2] : colX(k) < 0 ? [2, 3, 1, 4, 0, 5] : [0, 1, 2, 3, 4, 5];
    let enemy = pref.find((e) => busyUntil[e] <= lift) ?? pref[0];
    if (busyUntil[enemy] > lift) {
      // escolhe quem libera primeiro
      enemy = busyUntil.indexOf(Math.min(...busyUntil));
    }
    busyUntil[enemy] = rel + 0.45;
    out.push({ k, enemy, lift, rel, arrive, target, kind });
  }
  return out;
};

/** Voos mais longos para blocos que precisam passar por cima do protagonista. */
export function flightTime(k: number, kind: Throw["kind"]) {
  if (kind === "catch") return 0.7;
  if (colX(k) > 0) return k >= 20 ? 1.02 : k >= 14 ? 0.92 : 0.82;
  return k >= 19 ? 0.85 : 0.72;
}

export const CLIMB_THROWS = buildClimbThrows();

/** Primeiras críticas (antes do soterramento). */
export const EARLY_THROWS = [
  { k: 1, enemy: 0, lift: -0.4, rel: T.throw1, arrive: T.catch1 },
  { k: 2, enemy: 1, lift: T.lift2, rel: T.throw2, arrive: T.hit2 },
  { k: 3, enemy: 2, lift: T.lift3, rel: T.throw3, arrive: T.catch3 },
];
