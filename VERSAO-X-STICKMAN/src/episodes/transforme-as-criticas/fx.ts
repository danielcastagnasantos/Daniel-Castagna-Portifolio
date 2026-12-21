// Lista única de eventos: alimenta partículas, tremor de câmera E efeitos sonoros.

import { Shake } from "../../engine/camera";
import { BURIAL, CLIMB_THROWS, EARLY_THROWS, LANDINGS, SPECIAL15, T, takeoff, BIG_LANDS, FLIPS } from "./timeline";
import { colX, slotCenter, slotTop, BH } from "./layout";
import { PILE, lockTime } from "./blocks";
import { ROCK_IMPACTS, SHATTERS } from "./rocks";

export type FxKind =
  | "throw" // crítico arremessa (zunido no ar)
  | "blockLand" // bloco bate na torre / monte
  | "catch" // protagonista segura o bloco
  | "heroHit" // bloco atinge o protagonista
  | "slam" // protagonista crava o bloco
  | "jump"
  | "land"
  | "gold" // crítica vira degrau dourado
  | "shatter"
  | "rubble"
  | "handThud"
  | "charge"
  | "explosion"
  | "lock" // bloco se encaixa após a explosão
  | "whip"
  | "stream"
  | "spin"
  | "victory"
  | "flip";

export type Fx = { t: number; kind: FxKind; x: number; y: number; power: number; dur?: number; big?: boolean };

const fx: Fx[] = [];
const add = (e: Fx) => fx.push(e);

// arremessos e voos ---------------------------------------------------------
EARLY_THROWS.forEach((th) => add({ t: th.rel, kind: "throw", x: -200, y: -1000, power: 0.9, dur: th.arrive - th.rel }));
BURIAL.forEach((b) => add({ t: b.rel, kind: "throw", x: -220, y: -1000, power: 1, dur: b.hit - b.rel }));
SHATTERS.forEach((s) => add({ t: s.rel, kind: "throw", x: -300, y: -1000, power: 1.1, dur: s.t - s.rel }));
CLIMB_THROWS.forEach((th) => add({ t: th.rel, kind: "throw", x: th.target.x, y: th.target.y, power: 0.8, dur: th.arrive - th.rel }));

// fase 1–2 ------------------------------------------------------------------
add({ t: T.catch1, kind: "catch", x: -44, y: -200, power: 1 });
add({ t: T.block1Land, kind: "blockLand", x: slotCenter(1).x, y: 0, power: 1.1 });
add({ t: T.kneel1, kind: "rubble", x: -10, y: 0, power: 0.3 });
add({ t: T.jump1, kind: "jump", x: -6, y: 0, power: 0.7 });
add({ t: T.land1, kind: "land", x: colX(1), y: slotTop(1), power: 0.8 });
add({ t: T.land1, kind: "gold", x: colX(1), y: slotTop(1) + BH / 2, power: 1 });
add({ t: T.hit2, kind: "heroHit", x: -60, y: slotTop(1) - 160, power: 1.2 });
add({ t: T.block2Land, kind: "blockLand", x: colX(2) + 60, y: slotTop(2) + BH, power: 0.9 });
add({ t: T.block2Settle, kind: "blockLand", x: colX(2) - 60, y: slotTop(2) + BH, power: 0.55 });
add({ t: T.jump2, kind: "jump", x: colX(1), y: slotTop(1), power: 0.7 });
add({ t: T.land2, kind: "land", x: colX(2), y: slotTop(2), power: 0.8 });
add({ t: T.land2, kind: "gold", x: colX(2), y: slotTop(2) + BH / 2, power: 1 });
add({ t: T.catch3, kind: "catch", x: colX(2), y: slotTop(2) - 200, power: 1.1 });
add({ t: T.slam3, kind: "slam", x: colX(3), y: slotTop(3) + BH, power: 1.2 });
add({ t: T.jump3, kind: "jump", x: 46, y: slotTop(2), power: 0.7 });
add({ t: T.land3, kind: "land", x: colX(3), y: slotTop(3), power: 0.8 });
add({ t: T.land3, kind: "gold", x: colX(3), y: slotTop(3) + BH / 2, power: 1 });

// soterramento ---------------------------------------------------------------
BURIAL.forEach((b) => {
  const p = PILE[b.k];
  add({ t: b.hit, kind: b.k === 4 ? "heroHit" : "blockLand", x: p.x, y: p.y + BH / 2, power: b.k === 7 ? 1.7 : 1.25, big: b.k === 7 });
});
SHATTERS.forEach((s) => add({ t: s.t, kind: "shatter", x: s.p.x, y: s.p.y, power: 1.3 }));
ROCK_IMPACTS.forEach((r) => add({ t: r.t, kind: "rubble", x: r.x, y: r.y, power: r.r / 15 }));
add({ t: T.handThud, kind: "handThud", x: -30, y: -480, power: 0.5 });

// despertar e explosão -------------------------------------------------------
add({ t: T.glowStart, kind: "charge", x: -30, y: -300, power: 1, dur: T.drop - T.glowStart });
add({ t: T.drop, kind: "explosion", x: -30, y: -290, power: 2.2 });
[4, 5, 6, 7, 8].forEach((k) => add({ t: lockTime(k), kind: "lock", x: colX(k), y: slotCenter(k).y, power: 0.9 }));

// escalada --------------------------------------------------------------------
for (let k = 8; k <= 26; k++) {
  const L = LANDINGS[k];
  if (k > 8) {
    add({ t: takeoff(k), kind: FLIPS.has(k) ? "flip" : "jump", x: colX(k - 1), y: slotTop(k - 1), power: FLIPS.has(k) ? 1 : 0.7 });
  }
  add({ t: L, kind: "land", x: colX(k), y: slotTop(k), power: BIG_LANDS.has(k) ? 1.6 : 0.85, big: BIG_LANDS.has(k) });
  add({ t: L, kind: "gold", x: colX(k), y: slotTop(k) + BH / 2, power: BIG_LANDS.has(k) ? 1.4 : 1 });
}
CLIMB_THROWS.forEach((th) => {
  if (th.kind === "slot") add({ t: th.arrive, kind: "blockLand", x: th.target.x, y: th.target.y + BH / 2, power: 0.85 });
  else add({ t: th.arrive, kind: "catch", x: th.target.x, y: th.target.y, power: 1 });
});
add({ t: SPECIAL15.catch + 0.02, kind: "spin", x: colX(14), y: slotTop(14), power: 1, dur: SPECIAL15.spinEnd - SPECIAL15.catch });
add({ t: SPECIAL15.slam, kind: "slam", x: colX(15), y: slotTop(15) + BH, power: 1.1 });
add({ t: T.victoryArm, kind: "victory", x: colX(26), y: slotTop(26) - 160, power: 1 });

// final -------------------------------------------------------------------------
add({ t: T.whip, kind: "whip", x: 0, y: -1000, power: 1, dur: T.whipEnd - T.whip });
add({ t: T.streamHit - 0.15, kind: "stream", x: -300, y: -1000, power: 1, dur: T.end - T.streamHit + 0.2 });

fx.sort((a, b) => a.t - b.t);
export const FX = fx;

/** Tremores de câmera derivados dos eventos. */
export const SHAKES: Shake[] = FX.flatMap((e): Shake[] => {
  switch (e.kind) {
    case "blockLand":
      return [{ t: e.t, amp: 7 * e.power, dur: 0.28 }];
    case "heroHit":
      return [{ t: e.t, amp: 12 * e.power, dur: 0.35 }];
    case "catch":
      return [{ t: e.t, amp: 8 * e.power, dur: 0.3 }];
    case "slam":
      return [{ t: e.t, amp: 13 * e.power, dur: 0.35 }];
    case "shatter":
      return [{ t: e.t, amp: 10, dur: 0.35 }];
    case "land":
      return [{ t: e.t, amp: e.big ? 16 : 4.5, dur: e.big ? 0.45 : 0.2 }];
    case "explosion":
      return [{ t: e.t, amp: 36, dur: 0.9, freq: 20 }];
    case "lock":
      return [{ t: e.t, amp: 5, dur: 0.18 }];
    case "handThud":
      return [{ t: e.t, amp: 3, dur: 0.2 }];
    default:
      return [];
  }
});

export const fxInWindow = (t: number, back: number) => FX.filter((e) => e.t <= t && e.t > t - back);
