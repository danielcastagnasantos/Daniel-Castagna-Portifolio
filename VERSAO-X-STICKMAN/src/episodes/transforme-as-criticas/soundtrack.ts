// Trilha original (phonk cinematográfico, 120 BPM, Fá menor) + efeitos
// sincronizados a partir da MESMA lista de eventos usada pela animação.

import { Bus, SR, filter, master, reseed, reverb, rnd } from "../../audio/dsp";
import {
  bass808,
  bell,
  charge,
  clap,
  clink,
  cowbell,
  crash,
  drone,
  droplet,
  explosion,
  hat,
  impact,
  kick,
  liquidStream,
  pad,
  reverseCymbal,
  riserNoise,
  rubble,
  shimmer,
  snare,
  swish,
  thud,
  tremoloStrings,
  whoosh,
} from "../../audio/instruments";
import { FX } from "./fx";
import { DURATION } from "./layout";
import { BEAT, DROP, T } from "./timeline";

const BAR = BEAT * 4;
const S16 = BEAT / 4;
const barStart = (b: number) => DROP + b * BAR;
const at = (b: number, step: number) => barStart(b) + step * S16;

const ROOTS = [29, 29, 25, 27]; // F, F, Db, Eb (808)
const CHORDS = [
  [53, 56, 60],
  [53, 56, 60],
  [49, 53, 56],
  [51, 55, 58],
];
const COW_A: [number, number][] = [
  [0, 77],
  [3, 77],
  [6, 80],
  [8, 77],
  [10, 75],
  [12, 72],
  [14, 75],
];
const COW_B: [number, number][] = [
  [0, 77],
  [3, 77],
  [6, 80],
  [8, 82],
  [10, 80],
  [12, 77],
  [13, 75],
  [14, 72],
];
const BELL_PHRASE: [number, number, number][] = [
  // [bar par/ímpar, passo, nota]
  [0, 0, 77],
  [0, 6, 75],
  [0, 8, 72],
  [0, 12, 70],
  [1, 0, 68],
  [1, 4, 70],
  [1, 8, 72],
  [1, 10, 75],
  [1, 14, 72],
];

export type Stems = { music: Bus; sfx: Bus; mix: Bus };

export const renderSoundtrack = (): Stems => {
  reseed(2024);
  const len = DURATION;
  const drums = new Bus(len);
  const bass = new Bus(len);
  const mel = new Bus(len);
  const atmos = new Bus(len);

  const K = kick(1);
  const Ksoft = kick(0.6);
  const SN = snare();
  const CL = clap();
  const HC = hat(false);
  const HO = hat(true);

  const inRange = (t: number, a: number, b: number) => t >= a && t < b;
  const PAUSE0 = T.heroTop;
  const RESUME = barStart(7); // 31,25 s — volta junto com o primeiro respingo
  const musicOn = (t: number) => !inRange(t, PAUSE0, RESUME) && !inRange(t, DROP - 0.14, DROP) && !inRange(t, T.pileShot, T.celebrate);

  for (let b = -9; b <= 8; b++) {
    const bs = barStart(b);
    const root = ROOTS[((b % 4) + 4) % 4];
    const chord = CHORDS[((b % 4) + 4) % 4];
    const phrase = ((b % 2) + 2) % 2;
    for (let s = 0; s < 16; s++) {
      const t = at(b, s);
      if (t < 0 || t >= len) continue;
      if (!musicOn(t)) continue;
      const intro = t < T.cutEnemies;
      const anger = inRange(t, T.cutEnemies, T.pileShot);
      const tension = inRange(t, T.celebrate, T.glowStart);
      const rise = inRange(t, T.glowStart, DROP);
      const dropSec = inRange(t, DROP, PAUSE0);
      const fin = t >= RESUME;

      // ---- bateria ----
      if (intro) {
        if (s === 0 || s === 10) drums.add(Ksoft, t, 0.55);
        if (s === 8) drums.add(CL, t, 0.32, 0.1);
        if (s % 2 === 0) drums.add(HC, t, 0.09 + (s % 4 === 0 ? 0.03 : 0), 0.25);
      }
      if (anger) {
        if (s === 0 || s === 7 || s === 10) drums.add(K, t, 0.7);
        if (s === 4 || s === 12) {
          drums.add(CL, t, 0.45, 0.1);
          drums.add(SN, t, 0.25);
        }
        if (s % 2 === 0) drums.add(HC, t, 0.12, 0.25);
        if (s % 2 === 1 && b % 2) drums.add(HC, t, 0.06, -0.25);
      }
      if (tension) {
        if (s % 2 === 0) drums.add(HC, t, 0.08, s % 4 ? -0.3 : 0.3);
        if (s === 0 || s === 2 || s === 8 || s === 10) drums.add(Ksoft, t, s % 8 === 0 ? 0.5 : 0.32); // batimento cardíaco
      }
      if (rise) {
        const u = (t - T.glowStart) / (DROP - T.glowStart);
        const div = u < 0.45 ? 4 : u < 0.8 ? 2 : 1;
        if (s % div === 0) drums.add(SN, t, 0.12 + 0.35 * u, 0);
        if (u > 0.8) drums.add(SN, t + S16 / 2, 0.12 + 0.3 * u);
        if (s % 4 === 0) drums.add(Ksoft, t, 0.35 + 0.3 * u);
      }
      if (dropSec || fin) {
        const kickOn = s === 0 || s === 8 || (s === 10 && b % 2 === 1) || (s === 3 && b % 4 === 2);
        if (kickOn && !(fin && t > RESUME + BEAT * 1.0 && s !== 0 && s !== 8)) drums.add(K, t, 0.85);
        if (s === 4 || s === 12) {
          drums.add(CL, t, 0.62, 0.08);
          drums.add(SN, t, 0.3);
        }
        const roll = (b % 2 === 1 && s >= 13) || (b % 4 === 3 && s >= 12);
        if (s % 2 === 0 || roll) drums.add(HC, t, roll ? 0.1 : 0.15, 0.3);
        if (roll && s >= 14) drums.add(HC, t + S16 / 2, 0.08, 0.3);
        if (s === 6 || s === 14) drums.add(HO, t, 0.07, -0.3);
        // ---- 808 ----
        const bassOut = fin && t > RESUME + BEAT;
        if (!bassOut) {
          if (s === 0) bass.add(bass808(root, BEAT * 1.6), t, 0.62);
          if (s === 7) bass.add(bass808(root, BEAT * 0.5), t, 0.5);
          if (s === 10) bass.add(bass808(root, BEAT * 1.4, ROOTS[(((b + 1) % 4) + 4) % 4]), t, 0.55);
        }
        // ---- cowbell ----
        const cow = phrase === 0 ? COW_A : COW_B;
        for (const [st, m] of cow) if (st === s) mel.add(cowbell(m), t, 0.3, 0.15);
      }
      if (anger && b % 2 === 0 && s === 0) bass.add(bass808(root, BAR * 0.9), t, 0.4);
      // ---- sino (lead) ----
      if ((intro || anger) && t > 0.2) {
        for (const [ph, st, m] of BELL_PHRASE) if (ph === phrase && st === s) mel.add(bell(m, 1.1), t, intro ? 0.16 : 0.12, -0.2);
      }
      if (intro && t > T.cut2) {
        // cowbell abafado como prenúncio do drop
        const cow = phrase === 0 ? COW_A : COW_B;
        for (const [st, m] of cow) if (st === s) mel.add(cowbell(m - 12, 0.2), t, 0.06, 0.15);
      }
    }
    // pads por compasso
    const t0 = Math.max(0, bs);
    if (t0 < len) {
      if (bs + BAR > 0 && bs < T.pileShot) atmos.add(pad(chord, BAR + 0.6, bs < T.cutEnemies ? 700 : 1100, 0.4), t0, 0.16);
      if (bs >= DROP - 0.01 && bs < PAUSE0) atmos.add(pad(chord, BAR + 0.4, 1600, 0.05), bs, 0.11);
    }
  }
  // drone e tensão
  atmos.add(drone(29, T.glowStart - T.pileShot + 0.5), T.pileShot, 0.32);
  atmos.add(tremoloStrings([77, 78, 84], T.glowStart - T.celebrate + 0.3), T.celebrate, 0.1);
  atmos.add(tremoloStrings([65, 66, 72, 77], DROP - T.glowStart), T.glowStart, 0.16);
  atmos.add(riserNoise(DROP - T.glowStart - 0.14), T.glowStart, 0.22);
  atmos.add(reverseCymbal(1.4), DROP - 1.4, 0.35);
  atmos.add(crash(2.2), DROP, 0.4);
  atmos.add(reverseCymbal(0.3), RESUME - 0.3, 0.3);
  atmos.add(riserNoise(0.3), RESUME - 0.3, 0.2);
  atmos.add(drone(41, RESUME - PAUSE0 + 0.2), PAUSE0, 0.05);

  const music = new Bus(len);
  music.addStereo(drums, 1);
  music.addStereo(bass, 1);
  const melRev = new Bus(len);
  melRev.addStereo(mel, 1);
  reverb(melRev, 0.84, 0.35, 0.35);
  music.addStereo(melRev, 1);
  const atm = new Bus(len);
  atm.addStereo(atmos, 1);
  reverb(atm, 0.88, 0.4, 0.4);
  music.addStereo(atm, 1);
  // corte seco da pausa cômica
  music.automate((t) => (t >= PAUSE0 && t < RESUME - 0.35 ? 0.35 : 1));

  // ---------------------------------------------------------------- SFX ----
  const sfx = new Bus(len);
  const PENTA = [0, 3, 5, 7, 10];
  let goldN = 0;
  const pan = (x: number) => Math.max(-0.7, Math.min(0.7, x / 500));
  for (const e of FX) {
    const p = pan(e.x);
    switch (e.kind) {
      case "throw":
        sfx.add(whoosh(Math.max(0.25, e.dur ?? 0.5), 0.9 + rnd() * 0.3), e.t, 0.32, p);
        break;
      case "blockLand":
        sfx.add(impact(e.power), e.t, 0.5 * Math.min(1.5, e.power), p);
        if (e.big) sfx.add(crash(1.2), e.t, 0.18, p);
        break;
      case "catch":
      case "heroHit":
        sfx.add(impact(1.1), e.t, 0.55, p);
        sfx.add(snare(0.3), e.t, 0.35, p);
        break;
      case "slam":
        sfx.add(impact(1.4), e.t, 0.7, p);
        break;
      case "jump":
        sfx.add(swish(0.13), e.t, 0.16, p);
        break;
      case "flip":
        sfx.add(whoosh(0.4, 1.6), e.t, 0.28, p);
        break;
      case "spin":
        sfx.add(whoosh(e.dur ?? 0.26, 1.3), e.t, 0.3, p);
        break;
      case "land":
        sfx.add(thud(e.power), e.t, e.big ? 0.6 : 0.32, p);
        if (e.big) sfx.add(impact(1.2), e.t, 0.45, p);
        break;
      case "gold": {
        const deg = PENTA[goldN % 5] + 12 * Math.floor(goldN / 5);
        goldN++;
        sfx.add(shimmer(77 + Math.min(deg, 26) - 12, e.power), e.t, 0.2, p);
        break;
      }
      case "shatter":
        sfx.add(impact(1.3), e.t, 0.55, p);
        sfx.add(rubble(0.9, 70), e.t, 0.45, p);
        break;
      case "rubble":
        sfx.add(rubble(0.18, 5), e.t, 0.14 * Math.min(1.2, e.power), p);
        break;
      case "handThud":
        sfx.add(thud(0.5), e.t, 0.35, p);
        break;
      case "charge":
        sfx.add(charge((e.dur ?? 2) - 0.12), e.t, 0.55, 0);
        break;
      case "explosion":
        sfx.add(explosion(), e.t, 1.0, 0);
        sfx.add(rubble(1.2, 90), e.t + 0.05, 0.4, 0);
        break;
      case "lock":
        sfx.add(clink(84 + (goldN % 3) * 3), e.t, 0.22, p);
        break;
      case "whip":
        sfx.add(whoosh(e.dur ?? 0.45, 1.2), e.t, 0.42, 0);
        sfx.add(swish(0.3, false), e.t + 0.1, 0.3, 0);
        break;
      case "victory":
        sfx.add(crash(2.4), e.t, 0.3, 0);
        sfx.add(shimmer(77, 1.3), e.t, 0.28, 0);
        break;
      case "stream": {
        const d = (e.dur ?? 2) + 0.2;
        sfx.add(liquidStream(d), e.t, 0.26, -0.2);
        for (let tt = e.t + 0.1; tt < e.t + d; tt += 0.02 + rnd() * 0.05) sfx.add(droplet(), tt, 0.1 + rnd() * 0.08, -0.5 + rnd() * 0.6);
        break;
      }
      default:
        break;
    }
  }
  // pausa cômica: "plim" quando ele olha para a câmera
  sfx.add(bell(89, 0.8, 0.5), 30.32, 0.16, 0.2);
  sfx.add(swish(0.16, true), 30.62, 0.12, 0.1);
  const sfxRev = new Bus(len);
  sfxRev.addStereo(sfx, 1);
  reverb(sfxRev, 0.7, 0.45, 0.16);

  const out = new Bus(len);
  out.addStereo(music, 0.82);
  out.addStereo(sfxRev, 0.9);
  // tom mais quente (a referência concentra energia abaixo de ~6 kHz)
  for (const ch of [out.L, out.R]) {
    filter(ch, "lp", 9000, 0.6);
    filter(ch, "lp", 14000, 0.5);
  }
  master(out, 0.93);
  void SR;
  return { music, sfx: sfxRev, mix: out };
};
