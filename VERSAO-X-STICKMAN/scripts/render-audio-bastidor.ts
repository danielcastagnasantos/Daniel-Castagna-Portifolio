// Mixagem do bastidor: narração (ElevenLabs), trecho do áudio do episódio,
// cama de phonk original e efeitos de interface → public/bastidor/mix.wav
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { Bus, SR, filter, master, reseed, reverb, rnd, toWav } from "../src/audio/dsp";
import {
  bass808,
  bell,
  clap,
  clink,
  cowbell,
  crash,
  hat,
  impact,
  kick,
  pad,
  reverseCymbal,
  riserNoise,
  shimmer,
  snare,
  swish,
  thud,
  whoosh,
} from "../src/audio/instruments";
import { DURATION, EP, PHRASES, S, WORDS, wend, wt } from "../src/episodes/bastidor-metodo-vira/timing";

reseed(77);
const decode = (file: string, channels: 1 | 2, ss?: number, dur?: number) => {
  const args = ["-v", "error"];
  if (ss !== undefined) args.push("-ss", String(ss));
  if (dur !== undefined) args.push("-t", String(dur));
  args.push("-i", file, "-f", "f32le", "-ac", String(channels), "-ar", String(SR), "-");
  const raw = execFileSync("ffmpeg", args, { maxBuffer: 1 << 30 });
  const all = new Float32Array(raw.buffer, raw.byteOffset, raw.byteLength / 4);
  if (channels === 1) return [Float32Array.from(all)];
  const L = new Float32Array(all.length / 2);
  const R = new Float32Array(all.length / 2);
  for (let i = 0; i < L.length; i++) {
    L[i] = all[2 * i];
    R[i] = all[2 * i + 1];
  }
  return [L, R];
};
const fadeEdges = (b: Float32Array, fi = 0.012, fo = 0.02) => {
  const ni = Math.floor(fi * SR);
  const no = Math.floor(fo * SR);
  for (let i = 0; i < ni && i < b.length; i++) b[i] *= i / ni;
  for (let i = 0; i < no && i < b.length; i++) b[b.length - 1 - i] *= i / no;
  return b;
};

const len = DURATION;
// ------------------------------------------------------------ narração ---
const [voiceAll] = decode(path.resolve("public/bastidor/narracao.mp3"), 1);
const voice = new Bus(len);
for (const p of PHRASES) {
  const a = Math.floor(p.src[0] * SR);
  const b = Math.min(voiceAll.length, Math.floor(p.src[1] * SR));
  voice.add(fadeEdges(voiceAll.slice(a, b)), p.at, 1.0, 0);
}
// presença: realce suave de médios/agudos via mistura com passa-altas
for (const ch of [voice.L, voice.R]) {
  const hp = Float32Array.from(ch);
  filter(hp, "hp", 2500, 0.7);
  for (let i = 0; i < ch.length; i++) ch[i] += hp[i] * 0.25;
}
const speaking = (t: number) => WORDS.some((w) => t > w.t0 - 0.12 && t < w.t1 + 0.18);
// envelope de ducking suavizado
const duckEnv = new Float32Array(Math.ceil(len * 100));
{
  let g = 1;
  for (let i = 0; i < duckEnv.length; i++) {
    const target = speaking(i / 100) ? 0.42 : 1;
    g += (target - g) * (target < g ? 0.35 : 0.08);
    duckEnv[i] = g;
  }
}
const duck = (t: number) => duckEnv[Math.min(duckEnv.length - 1, Math.max(0, Math.floor(t * 100)))];

// ------------------------------------------- áudio do episódio (gancho) ---
const ep = new Bus(len);
{
  const [L, R] = decode(path.resolve("public/audio/transforme-as-criticas.wav"), 2, EP.hookStart, S.freeze);
  fadeEdges(L, 0.005, 0.01);
  fadeEdges(R, 0.005, 0.01);
  for (let i = 0; i < L.length && i < ep.length; i++) {
    ep.L[i] += L[i] * 0.9;
    ep.R[i] += R[i] * 0.9;
  }
  // "tape stop" no congelamento: o mesmo áudio desacelerando até parar
  const [tL, tR] = decode(path.resolve("public/audio/transforme-as-criticas.wav"), 2, EP.hookStart + S.freeze, 1.2);
  const n = Math.floor(0.42 * SR);
  let pos = 0;
  const o = Math.floor(S.freeze * SR);
  for (let i = 0; i < n; i++) {
    const u = i / n;
    const rate = Math.pow(1 - u, 1.6);
    pos += rate;
    const k = Math.floor(pos);
    if (k + 1 >= tL.length) break;
    const fr = pos - k;
    const amp = (1 - u) * 0.9;
    ep.L[o + i] += (tL[k] * (1 - fr) + tL[k + 1] * fr) * amp;
    ep.R[o + i] += (tR[k] * (1 - fr) + tR[k + 1] * fr) * amp;
  }
  ep.automate((t) => (t < S.freeze ? 0.5 + 0.5 * duck(t) : 1));
}

// ---------------------------------------------------------- cama phonk ---
const music = new Bus(len);
const K = kick(0.9);
const CL = clap();
const HC = hat(false, 0.8);
const HO = hat(true, 0.8);
const BEAT = 0.5;
const S16 = BEAT / 4;
const ROOTS = [29, 29, 25, 27];
const CHORDS = [
  [53, 56, 60],
  [53, 56, 60],
  [49, 53, 56],
  [51, 55, 58],
];
const COW: [number, number][] = [
  [0, 77],
  [3, 77],
  [6, 80],
  [8, 77],
  [10, 75],
  [12, 72],
  [14, 75],
];
const START = S.roteiro;
const END = wend(86) + 0.1;
for (let b = 0; START + b * 2 < END; b++) {
  const bs = START + b * 2;
  const root = ROOTS[b % 4];
  const light = bs < S.montagem; // seção do roteiro: mais leve
  const build = bs >= S.material && bs < S.capaIn - 0.2;
  music.add(pad(CHORDS[b % 4], 2.4, light ? 700 : 1000, 0.3), bs, 0.1);
  for (let s = 0; s < 16; s++) {
    const t = bs + s * S16;
    if (t >= END) break;
    if (!light && !build) {
      if (s === 0 || s === 8 || (s === 10 && b % 2)) music.add(K, t, 0.7);
      if (s === 4 || s === 12) music.add(CL, t, 0.4, 0.1);
      if (s % 2 === 0) music.add(HC, t, 0.1, 0.3);
      if ((s === 14 || s === 15) && b % 2) music.add(HC, t, 0.07, 0.3);
      if (s === 6) music.add(HO, t, 0.05, -0.3);
      if (s === 0) music.add(bass808(root, BEAT * 1.6), t, 0.42);
      if (s === 10) music.add(bass808(root, BEAT * 1.2, ROOTS[(b + 1) % 4]), t, 0.36);
      for (const [st, m] of COW) if (st === s) music.add(cowbell(m), t, 0.16, 0.15);
    } else if (light) {
      if (s === 0 || s === 10) music.add(K, t, 0.4);
      if (s === 8) music.add(CL, t, 0.22);
      if (s % 2 === 0) music.add(HC, t, 0.07, 0.25);
      for (const [st, m] of COW) if (st === s) music.add(cowbell(m - 12, 0.2), t, 0.06, 0.15);
    } else {
      // construção até a capa: caixa acelerando
      const u = (t - S.material) / (S.capaIn - S.material);
      const div = u < 0.5 ? 4 : u < 0.8 ? 2 : 1;
      if (s % div === 0) music.add(snare(0.8), t, 0.06 + 0.2 * u);
      if (s % 4 === 0) music.add(K, t, 0.35);
    }
  }
}
music.add(riserNoise(S.capaIn - S.material - 0.1), S.material, 0.12);
music.add(reverseCymbal(0.9), S.capaIn - 0.9, 0.25);
const musBus = new Bus(len);
musBus.addStereo(music, 1);
reverb(musBus, 0.8, 0.4, 0.2);
musBus.automate((t) => duck(t) * (t > END - 0.05 ? Math.max(0, 1 - (t - END + 0.05) / 1.2) : 1));

// --------------------------------------------------------------- efeitos ---
const sfx = new Bus(len);
const pentatonic = [72, 75, 77, 79, 82, 84, 87, 89];
sfx.add(impact(0.9), S.freeze, 0.25);
sfx.add(clink(60), S.freeze + 0.02, 0.25);
// roteiro
sfx.add(whoosh(0.5, 1.2), S.roteiro - 0.4, 0.3, -0.2);
sfx.add(thud(0.5), S.roteiro, 0.25);
const typeA = S.roteiro + 0.25;
for (let i = 0; i < 22; i++) sfx.add(swish(0.02 + rnd() * 0.01, rnd() < 0.5), typeA + (i / 22) * 0.6, 0.06 + rnd() * 0.04, -0.1 + rnd() * 0.2);
const genA = typeA + 0.75;
const genB = wend(15) + 0.05;
for (let tt = genA; tt < genB; tt += 0.045 + rnd() * 0.03) sfx.add(swish(0.015, true), tt, 0.035, rnd() * 0.4 - 0.2);
sfx.add(bell(84, 0.9, 1.2), genB + 0.05, 0.18, 0.2);
for (let i = 0; i < 4; i++) sfx.add(bell(pentatonic[i + 1], 0.5, 1), wt(20) + i * 0.27, 0.12, -0.3 + i * 0.2);
sfx.add(shimmer(77, 0.6), wt(17), 0.1);
// montagem
sfx.add(whoosh(0.5, 1.3), S.montagem - 0.4, 0.3, 0.2);
for (let i = 0; i < 6; i++) sfx.add(thud(0.45), S.montagem + 0.15 + i * 0.13 + 0.06, 0.2, 0.3 - i * 0.1);
for (let i = 0; i < 6; i++) sfx.add(swish(0.05, true), wt(28) + i * 0.09, 0.07, -0.3 + i * 0.12);
sfx.add(snare(1.2), wt(29), 0.3, 0.1);
sfx.add(swish(0.12, false), wt(29) - 0.04, 0.2);
sfx.add(clink(79), wt(31), 0.16);
sfx.add(bell(89, 1.2, 1.2), wend(32) + 1.75, 0.18);
// material
sfx.add(whoosh(0.5, 1.1), S.material - 0.4, 0.3);
for (let i = 0; i < 4; i++) sfx.add(bell(pentatonic[i], 0.4, 0.8), S.material + 0.25 + i * 0.1, 0.08, i % 2 ? 0.4 : -0.4);
sfx.add(impact(1.3), S.capaIn, 0.55);
sfx.add(crash(2.2), S.capaIn, 0.28);
sfx.add(shimmer(77, 1.2), S.capaIn, 0.22);
// páginas: folhas virando
const paper = (t: number, g = 0.22) => {
  sfx.add(swish(0.16, false), t, g, 0.2);
  sfx.add(whoosh(0.22, 2.2), t - 0.05, g * 0.5, 0.3);
};
sfx.add(whoosh(0.5, 1.2), S.paginas - 0.45, 0.3);
paper(S.paginas - 0.2);
paper(wt(45) - 0.12);
paper(wt(50) - 0.02);
paper(wt(54) - 0.12);
for (const i of [43, 45, 47, 54]) sfx.add(clink(pentatonic[(i % 4) + 2]), wt(i) + 0.03, 0.12, 0.4);
sfx.add(whoosh(0.5, 1.4), wt(58), 0.22);
sfx.add(impact(0.8), wt(64), 0.3);
// oferta
sfx.add(whoosh(0.5, 1.0), S.oferta - 0.4, 0.3);
sfx.add(impact(1.4), wt(67), 0.55);
sfx.add(shimmer(77, 1.3), wt(67), 0.2);
sfx.add(clink(84), wt(73), 0.18);
sfx.add(crash(2.4), wend(86) + 0.05, 0.25);
sfx.add(impact(1.1), wend(86) + 0.05, 0.4);
const sfxBus = new Bus(len);
sfxBus.addStereo(sfx, 1);
reverb(sfxBus, 0.72, 0.45, 0.14);
sfxBus.automate((t) => 0.55 + 0.45 * duck(t));

// ---------------------------------------------------------------- mix ---
const out = new Bus(len);
out.addStereo(ep, 1);
out.addStereo(musBus, 0.62);
out.addStereo(sfxBus, 0.8);
out.addStereo(voice, 1.9);
for (const ch of [out.L, out.R]) filter(ch, "lp", 15000, 0.6);
master(out, 0.93);
fs.writeFileSync(path.resolve("public/bastidor/mix.wav"), toWav(out));
console.log("mix do bastidor gerado:", len.toFixed(2), "s");
