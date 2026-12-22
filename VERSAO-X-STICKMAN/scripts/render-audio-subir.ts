// Mixagem de "Agora é a hora de subir": narração (ElevenLabs), trilha original sintetizada e efeitos → public/volta/mix.wav
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { Bus, SR, env, expDecay, filter, gen, master, mix, noise, noiseBuf, osc, reseed, reverb, rnd, toWav } from "../src/audio/dsp";
import { bell, charge, clap, crash, drone, explosion, hat, impact, kick, pad, reverseCymbal, riserNoise, shimmer, snare, swish, thud, whoosh } from "../src/audio/instruments";
import { DURATION, GAP, GAP_WORD, NARR_AT, S, WORDS, wend, wt } from "../src/episodes/voce-tem-que-subir/timing";

reseed(2027);
const len = DURATION;
const decodeMono = (file: string) => {
  const raw = execFileSync("ffmpeg", ["-v", "error", "-i", file, "-f", "f32le", "-ac", "1", "-ar", String(SR), "-"], { maxBuffer: 1 << 30 });
  return Float32Array.from(new Float32Array(raw.buffer, raw.byteOffset, raw.byteLength / 4));
};
const voice = new Bus(len);
{
  // o arquivo é partido no silêncio antes de "Comenta" para o respiro do "SUBIR!"
  const v = decodeMono(path.resolve("public/volta/narracao.mp3"));
  const cut = Math.round(((WORDS[GAP_WORD - 1].t1 + WORDS[GAP_WORD].t0 - GAP) / 2 - NARR_AT) * SR);
  const a = v.slice(0, cut); const b = v.slice(cut); const n = Math.round(0.02 * SR);
  for (let i = 0; i < n; i++) { a[a.length - 1 - i] *= i / n; b[i] *= i / n; }
  voice.add(a, NARR_AT, 1, 0); voice.add(b, NARR_AT + cut / SR + GAP, 1, 0);
}
for (const ch of [voice.L, voice.R]) {
  const hp = Float32Array.from(ch);
  filter(hp, "hp", 2500, 0.7);
  for (let i = 0; i < ch.length; i++) ch[i] += hp[i] * 0.25;
}
const speaking = (t: number) => WORDS.some((w) => t > w.t0 - 0.12 && t < w.t1 + 0.18);
const duckEnv = new Float32Array(Math.ceil(len * 100));
{
  let g = 1;
  for (let i = 0; i < duckEnv.length; i++) {
    const target = speaking(i / 100) ? 0.45 : 1;
    g += (target - g) * (target < g ? 0.35 : 0.06);
    duckEnv[i] = g;
  }
}
const duck = (t: number) => duckEnv[Math.min(duckEnv.length - 1, Math.max(0, Math.floor(t * 100)))];

// --------------------------------------------------------- sintetizados ---
/** corda do arco disparando: pluck grave com queda de afinação */
const twang = (f = 92) => {
  const a = osc(1.2, (t) => f * (1 + 0.5 * Math.exp(-t * 40)), "tri");
  env(a, expDecay(0.28, 0.001));
  const b = osc(1.2, (t) => f * 2.01 * (1 + 0.4 * Math.exp(-t * 40)));
  env(b, expDecay(0.14, 0.001));
  const sn = filter(noiseBuf(0.06), "bp", 2200, 1.2);
  env(sn, expDecay(0.012));
  return mix([a, 0.7], [b, 0.35], [sn, 0.6]);
};
/** rangido de tensão (corda/madeira sendo puxada) */
const creak = (sec: number) => {
  let ph = 0;
  const grains = gen(sec, (t) => {
    const rate = 38 + 50 * (t / sec);
    ph += rate / SR;
    const g = ph - Math.floor(ph);
    return (g < 0.04 ? 1 : 0) * noise();
  });
  filter(grains, "bp", (t) => 700 + 900 * (t / sec), 3);
  const tone = osc(sec, (t) => 140 + 90 * (t / sec), "saw");
  filter(tone, "lp", 900, 2);
  const m = mix([grains, 1.4], [tone, 0.12]);
  return env(m, (t) => Math.min(1, t / 0.2) * Math.min(1, (sec - t) / 0.08));
};
const glitch = () => {
  const n = gen(0.16, (t) => (Math.sin(t * 2 * Math.PI * 60) > 0 ? 1 : -0.3) * noise());
  filter(n, "hp", 1200);
  env(n, expDecay(0.05));
  const z = osc(0.16, (t) => 1800 - 9000 * t, "square");
  env(z, expDecay(0.03));
  return mix([n, 0.6], [z, 0.12]);
};
const beep = (f = 1000, d = 0.14) => env(osc(d, () => f), (t) => Math.min(1, t / 0.005) * Math.min(1, (d - t) / 0.02));
const pop = () => {
  const s = osc(0.12, (t) => 380 + 900 * Math.exp(-t * 40));
  return env(s, expDecay(0.03));
};
const crackle = (sec: number) => {
  const c = gen(sec, () => (rnd() < 0.006 ? noise() * 2 : 0));
  filter(c, "hp", 900);
  return c;
};

// --------------------------------------------------------------- trilha ---
const music = new Bus(len);
const BAR = 2.0;
const CH1 = [[57, 60, 64], [53, 57, 60], [48, 55, 64], [55, 59, 62]];
const CH2 = [[53, 57, 60], [55, 59, 62], [57, 60, 64], [48, 55, 64]];
const ROOT1 = [45, 41, 48, 43];
const ROOT2 = [41, 43, 45, 48];
const K = kick(0.8);
const CL = clap();
const HC = hat(false, 0.7);
// abertura: suspense; cartela preta: quase silêncio
music.add(drone(45, S.black + 0.2), 0, 0.2);
music.add(reverseCymbal(1.2), wt(5) - 1.0, 0.1);
music.add(riserNoise(1.6), wt(12) - 0.9, 0.12);
music.add(drone(33, S.monday - S.black + 0.5), S.black, 0.16);
// meio: pads + pulso + arpejo discreto
for (let b = 0; ; b++) {
  const bs = S.monday + b * BAR;
  if (bs >= S.phone - 0.05) break;
  const i = b % 4;
  music.add(pad(CH1[i], BAR + 0.4, 900 + b * 60, 0.3), bs, 0.12);
  music.add(pad([ROOT1[i] - 12], BAR + 0.2, 300, 0.1), bs, 0.17);
  for (let s = 0; s < 8; s++) {
    const t = bs + s * 0.25;
    if (t >= S.phone - 0.05) break;
    music.add(bell(CH1[i][[0, 1, 2, 1, 0, 2, 1, 2][s]] + 12, 0.6, 0.6), t, 0.034, s % 2 ? 0.35 : -0.35);
    if (s % 4 === 0) music.add(K, t, 0.34);
    if (s % 2 === 1 && b >= 2) music.add(HC, t, 0.04, 0.3);
  }
}
// afundado: tudo abafa
music.add(drone(38, S.chega - S.phone + 0.1), S.phone, 0.26);
// levante → bola → tensão
for (let b = 0; ; b++) {
  const bs = S.chega + b * BAR;
  if (bs >= S.up - 0.05) break;
  const i = b % 4;
  music.add(pad(CH1[i], BAR + 0.3, 1000 + b * 160, 0.1), bs, 0.12);
  music.add(pad([ROOT1[i] - 12, ROOT1[i]], BAR + 0.2, 360, 0.05), bs, 0.17);
  for (let s = 0; s < 16; s++) {
    const t = bs + s * 0.125;
    if (t >= S.up - 0.45) break;
    if (s % 4 === 0) music.add(K, t, 0.42);
    if (s % 8 === 4) music.add(CL, t, 0.16, 0.1);
    if (s % 2 === 1) music.add(HC, t, 0.04, 0.3);
  }
}
for (let t = S.low; t < S.up - 0.45; ) {
  const u = (t - S.low) / (S.up - 0.45 - S.low);
  music.add(snare(0.8), t, 0.03 + 0.15 * u * u, rnd() * 0.3 - 0.15);
  t += u < 0.4 ? 0.25 : u < 0.75 ? 0.125 : 0.0625;
}
music.add(riserNoise(S.up - S.low), S.low, 0.16);
music.add(reverseCymbal(0.9), S.up - 0.9, 0.24);
// refrão aberto
const END = wend(100) + 0.2;
for (let b = 0; ; b++) {
  const bs = S.up + b * BAR;
  if (bs >= END) break;
  const i = b % 4;
  music.add(pad(CH2[i], BAR + 0.5, 1900, 0.05), bs, 0.14);
  music.add(pad([ROOT2[i] - 12, ROOT2[i]], BAR + 0.2, 420, 0.02), bs, 0.2);
  for (let s = 0; s < 16; s++) {
    const t = bs + s * 0.125;
    if (t >= END) break;
    if (s % 4 === 0) music.add(K, t, 0.55);
    if (s === 4 || s === 12) music.add(CL, t, 0.3, 0.1);
    if (s % 2 === 0) music.add(HC, t, 0.06, 0.25);
    if (s % 2 === 0) music.add(bell(CH2[i][(s / 2) % 3] + 24, 0.4, 1), t, 0.032, s % 4 ? 0.4 : -0.4);
  }
}
music.add(pad([48, 55, 60, 64], 2.6, 1500, 0.05), END, 0.14);
music.add(bell(72, 2.2, 1), END, 0.1);
const musBus = new Bus(len);
musBus.addStereo(music, 1);
reverb(musBus, 0.84, 0.4, 0.24);
musBus.automate((t) => duck(t) * Math.min(1, (len - t) / 1.2));

// -------------------------------------------------------------- efeitos ---
const sfx = new Bus(len);
// corrente, queda, lona, rebote (tempos iguais aos de scripts/3d/trampolim.py)
const DROP = 1.15, HIT = 1.9, LOW = 3.9, UP = 4.7;
const chain = (n: number) => { const c = gen(0.09, (t) => noise() * Math.exp(-t * 60)); filter(c, "bp", 2600 + n * 420, 5); const r = osc(0.2, () => 1900 + n * 310); env(r, expDecay(0.035)); return mix([c, 0.9], [r, 0.2]); };
for (const [t, n] of [[0.1, 0], [0.42, 2], [0.8, 1], [DROP - 0.04, 3], [DROP + 0.02, 1], [DROP + 0.08, 4], [DROP + 0.15, 2]]) sfx.add(chain(n), t, 0.22, 0.2);
sfx.add(impact(0.4), DROP, 0.16);
sfx.add(whoosh(0.75, 0.9), DROP, 0.36);
sfx.add(thud(1), HIT, 0.6);
sfx.add(impact(1.1), HIT, 0.4);
sfx.add(twang(58), HIT + 0.02, 0.4);
sfx.add(creak(LOW - HIT - 0.1), HIT + 0.1, 0.26, -0.1);
sfx.add(charge(UP - LOW + 0.1), LOW - 0.1, 0.16);
sfx.add(twang(70), UP - 0.06, 0.65);
sfx.add(whoosh(0.9, 1.6), UP - 0.05, 0.42);
sfx.add(impact(0.5), S.black, 0.35);
sfx.add(thud(0.9), wt(23) - 0.03, 0.4);
// cortes
for (const c of [S.monday, S.passing, S.train, S.shop, S.trip, S.phone, S.ball, S.low, S.end]) sfx.add(glitch(), c, 0.16, rnd() * 0.6 - 0.3);
// letras "SEGUNDA" caindo
[wt(25), wt(26), wt(27), wt(28) + 0.1, wt(30), wt(30) + 0.32].forEach((t, i) => { sfx.add(thud(0.8), t, 0.38 - i * 0.02, i % 2 ? 0.25 : -0.25); sfx.add(impact(0.4), t, 0.1); });
sfx.add(shimmer(76, 0.8), wt(25), 0.1);
for (let i = 0; i < 6; i++) sfx.add(whoosh(0.4, 1.4), S.passing + 0.1 + i * 0.31, 0.2, i % 2 ? 0.7 : -0.7);
// barra
sfx.add(swish(0.2, false), wt(37) - 0.12, 0.22);
sfx.add(chain(2), wt(37) + 0.12, 0.2, 0.4); sfx.add(chain(3), wt(37) + 0.16, 0.16, -0.4);
sfx.add(thud(0.6), wt(39) + 0.12, 0.25);
sfx.add(crackle(0.6), wt(40) + 0.05, 0.3); sfx.add(shimmer(70, 0.7), wt(40) + 0.05, 0.1);
// loja apagando
sfx.add(bell(84, 1, 1.2), S.shop + 0.1, 0.08);
for (const d of [0, 0.12, 0.25, 0.42, 0.55]) sfx.add(glitch(), wt(45) + d, 0.12, 0.2);
sfx.add(thud(0.9), wt(45) + 0.55, 0.35);
sfx.add(crackle(0.5), wt(48) + 0.1, 0.28);
// avião
sfx.add(whoosh(1.9, 0.5), S.trip + 0.1, 0.32, 0.3);
sfx.add(crackle(0.4), wt(56), 0.25);
// afundando no celular
sfx.add(creak(S.chega - S.phone - 0.3), S.phone + 0.15, 0.13);
for (const t of [wt(59) + 0.1, wt(61), wt(62) + 0.3]) { sfx.add(beep(1318, 0.07), t, 0.06, -0.4); sfx.add(beep(1760, 0.09), t + 0.08, 0.05, -0.4); }
// chega
sfx.add(impact(1.2), S.chega, 0.5); sfx.add(crash(1.8), S.chega, 0.16); sfx.add(whoosh(0.5, 1), S.chega + 0.02, 0.25);
sfx.add(whoosh(0.5, 0.8), wt(65), 0.18);
// bola na rede
sfx.add(whoosh(0.7, 0.9), S.hit - 0.7, 0.28); sfx.add(thud(1), S.hit, 0.5); sfx.add(twang(56), S.hit, 0.35);
sfx.add(creak(wt(82) - S.hit), S.hit + 0.1, 0.22);
sfx.add(charge(wend(83) - wt(78)), wt(78), 0.2);
// lançamento
sfx.add(creak(S.up - wt(88)), wt(88), 0.28);
sfx.add(charge(S.up - wt(88)), wt(88), 0.28);
sfx.add(twang(74), S.up, 0.7); sfx.add(explosion(), S.up, 0.5); sfx.add(crash(2.6), S.up, 0.28); sfx.add(whoosh(1.3, 1.6), S.up, 0.4);
sfx.add(shimmer(79, 1.2), S.up + 0.4, 0.16);
// pouso + título
sfx.add(impact(1.1), S.end + 0.3, 0.5); sfx.add(thud(1), S.end + 0.3, 0.35);
sfx.add(whoosh(0.3, 1.8), S.end + 0.35, 0.2); sfx.add(shimmer(76, 1.1), S.end + 0.45, 0.14);
sfx.add(pop(), wt(100), 0.2);
const sfxBus = new Bus(len);
sfxBus.addStereo(sfx, 1);
reverb(sfxBus, 0.7, 0.45, 0.14);
sfxBus.automate((t) => 0.6 + 0.4 * duck(t));

const out = new Bus(len);
out.addStereo(musBus, 0.6);
out.addStereo(sfxBus, 0.8);
out.addStereo(voice, 2.0);
for (const ch of [out.L, out.R]) filter(ch, "lp", 15000, 0.6);
master(out, 0.93);
fs.writeFileSync(path.resolve("public/volta/mix.wav"), toWav(out));
console.log("mix gerado:", len.toFixed(2), "s");
