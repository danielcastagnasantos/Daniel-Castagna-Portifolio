// Mixagem do anúncio "A flecha": narração (ElevenLabs), trilha cinematográfica
// original sintetizada e efeitos sincronizados → public/flecha/mix.wav
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { Bus, SR, env, expDecay, filter, gen, master, mix, noise, noiseBuf, osc, reseed, reverb, rnd, toWav } from "../src/audio/dsp";
import { bell, charge, clap, clink, crash, drone, explosion, hat, impact, kick, pad, reverseCymbal, riserNoise, shimmer, snare, swish, thud, whoosh } from "../src/audio/instruments";
import { DURATION, NARR_AT, S, WORDS, wend, wt } from "../src/episodes/anuncio-vira-flecha/timing";

reseed(2026);
const len = DURATION;

// ------------------------------------------------------------- narração ---
const decodeMono = (file: string) => {
  const raw = execFileSync("ffmpeg", ["-v", "error", "-i", file, "-f", "f32le", "-ac", "1", "-ar", String(SR), "-"], { maxBuffer: 1 << 30 });
  return Float32Array.from(new Float32Array(raw.buffer, raw.byteOffset, raw.byteLength / 4));
};
const voice = new Bus(len);
voice.add(decodeMono(path.resolve("public/flecha/narracao.mp3")), NARR_AT, 1, 0);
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
// Am – F – C – G (I: tensão contida) e C – G – Am – F (CTA: abertura)
const CH1 = [[57, 60, 64], [53, 57, 60], [55, 60, 64], [55, 59, 62]];
const CH2 = [[55, 60, 64], [55, 59, 62], [57, 60, 64], [53, 57, 60]];
const ROOT1 = [45, 41, 48, 43];
const ROOT2 = [48, 43, 45, 41];
music.add(drone(45, S.voce + 0.6), 0, 0.22);
music.add(riserNoise(S.release - wt(5) + 0.1), wt(5) - 0.1, 0.14);
const K = kick(0.8);
const CL = clap();
const HC = hat(false, 0.7);
// seção do meio: pads + arpejo de sino discreto + pulso
for (let b = 0; ; b++) {
  const bs = S.pulled + b * BAR;
  if (bs >= S.soltar - 0.05) break;
  const i = b % 4;
  const building = bs >= S.chega - 0.4;
  music.add(pad(CH1[i], BAR + 0.4, building ? 1400 : 850, 0.4), bs, 0.12);
  music.add(pad([ROOT1[i] - 12], BAR + 0.2, 300, 0.1), bs, 0.16);
  for (let s = 0; s < 8; s++) {
    const t = bs + s * 0.25;
    if (t >= S.soltar - 0.05) break;
    const note = CH1[i][[0, 1, 2, 1, 0, 2, 1, 2][s]] + 12;
    music.add(bell(note, 0.6, 0.6), t, 0.035, s % 2 ? 0.35 : -0.35);
    if (s % 4 === 0 && bs >= S.months) music.add(K, t, building ? 0.42 : 0.26);
    if (building && s % 2 === 1) music.add(HC, t, 0.05, 0.3);
  }
}
// rufar até o "soltar"
for (let t = S.chega; t < S.soltar - 0.02; ) {
  const u = (t - S.chega) / (S.soltar - S.chega);
  music.add(snare(0.8), t, 0.04 + 0.16 * u * u, rnd() * 0.3 - 0.15);
  t += u < 0.5 ? 0.25 : u < 0.8 ? 0.125 : 0.0625;
}
music.add(reverseCymbal(1.0), S.soltar - 1.0, 0.25);
// CTA: refrão aberto
const END = wend(99) + 0.25;
for (let b = 0; ; b++) {
  const bs = S.soltar + b * BAR;
  if (bs >= END) break;
  const i = b % 4;
  music.add(pad(CH2[i], BAR + 0.5, 1800, 0.08), bs, 0.13);
  music.add(pad([ROOT2[i] - 12, ROOT2[i]], BAR + 0.2, 420, 0.02), bs, 0.2);
  for (let s = 0; s < 16; s++) {
    const t = bs + s * 0.125;
    if (t >= END) break;
    if (s % 4 === 0) music.add(K, t, 0.55);
    if (s === 4 || s === 12) music.add(CL, t, 0.3, 0.1);
    if (s % 2 === 0) music.add(HC, t, 0.06, 0.25);
    if (s % 2 === 0) music.add(bell(CH2[i][(s / 2) % 3] + 24, 0.4, 1), t, 0.03, s % 4 ? 0.4 : -0.4);
  }
}
// cauda final
music.add(pad(CH2[0], 3.2, 1500, 0.05), END, 0.14);
music.add(bell(72, 2.5, 1), END, 0.1);
const musBus = new Bus(len);
musBus.addStereo(music, 1);
reverb(musBus, 0.84, 0.4, 0.24);
musBus.automate((t) => duck(t) * Math.min(1, (len - t) / 1.6));

// -------------------------------------------------------------- efeitos ---
const sfx = new Bus(len);
// arco do gancho
sfx.add(whoosh(0.6, 0.8), 0.0, 0.18);
sfx.add(creak(S.release - wt(5) - 0.1), wt(5) - 0.05, 0.22);
sfx.add(twang(), S.release, 0.6);
sfx.add(whoosh(0.35, 2.2), S.release, 0.4, 0.1);
sfx.add(impact(0.7), S.release, 0.3);
// cortes com falha de holograma
for (const c of [S.voce, S.pulled, S.months, S.draft, S.idea, S.camera, S.launch, S.cta]) sfx.add(glitch(), c, 0.18, rnd() * 0.6 - 0.3);
sfx.add(thud(0.8), wt(12), 0.35);
// puxado pra trás: elásticos + passos
sfx.add(swish(0.18, false), S.pulled + 0.02, 0.3, 0.4);
sfx.add(creak(S.months - S.pulled - 0.2), S.pulled + 0.1, 0.08, 0.3);
for (let t = S.pulled + 0.15; t < S.months - 0.1; t += Math.PI / 7.5) sfx.add(thud(0.3), t, 0.12, -0.2);
// meses passando
for (let t = S.months; t < wt(31) - 0.05; t += 0.36) sfx.add(clink(84 + (Math.round((t - S.months) / 0.36) % 3) * 2), t, 0.06, 0.2);
sfx.add(whoosh(0.7, 1.2), wt(31) - 0.1, 0.25);
sfx.add(shimmer(76, 0.8), S.passaram + 0.05, 0.16);
sfx.add(whoosh(0.5, 2), S.passaram, 0.15);
// rascunho: digitação + carimbo
for (let t = S.draft + 0.2; t < wt(40) - 0.1; t += 0.05 + rnd() * 0.04) sfx.add(swish(0.012, true), t, 0.05, rnd() * 0.4 - 0.2);
sfx.add(impact(0.9), wt(40), 0.45);
sfx.add(thud(1), wt(40), 0.4);
// ideia
sfx.add(bell(84, 1.4, 1.3), wt(42), 0.16);
sfx.add(bell(91, 1.2, 1.2), wt(42) + 0.06, 0.08);
sfx.add(pop(), wt(45), 0.25, -0.5);
sfx.add(pop(), wt(45) + 0.18, 0.25, 0.5);
sfx.add(shimmer(79, 0.6), wt(47), 0.1);
sfx.add(crackle(0.5), S.camera - 0.55, 0.25);
// câmera
sfx.add(beep(1046, 0.12), S.camera + 0.25, 0.08, -0.4);
sfx.add(beep(1046, 0.12), S.camera + 0.45, 0.08, -0.4);
sfx.add(swish(0.2, false), wt(53), 0.2);
sfx.add(swish(0.16, true), S.hold - 0.02, 0.35, 0.5);
sfx.add(swish(0.16, true), S.hold + 0.05, 0.3, 0.6);
sfx.add(thud(0.7), S.hold + 0.12, 0.3, 0.3);
sfx.add(creak(wend(57) - wt(57) + 0.4), wt(57), 0.16, 0.4);
sfx.add(impact(1), S.chega, 0.35);
for (let t = wt(60); t < S.launch - 0.1; t += Math.PI / 8) sfx.add(thud(0.35), t, 0.14);
// lançamento
sfx.add(whoosh(0.5, 1), S.launch, 0.2);
sfx.add(creak(wend(67) + 0.1 - wt(64)), wt(64), 0.25);
sfx.add(charge(S.soltar - wt(68)), wt(68), 0.3);
sfx.add(twang(78), S.soltar, 0.7);
sfx.add(explosion(), S.soltar, 0.55);
sfx.add(crash(2.6), S.soltar, 0.3);
sfx.add(whoosh(0.9, 1.6), S.soltar, 0.4);
// CTA
sfx.add(whoosh(0.45, 0.9), S.cta, 0.3);
sfx.add(impact(1.2), S.cta + 0.42, 0.55);
sfx.add(shimmer(76, 1.2), wt(74) - 0.15, 0.2);
sfx.add(clink(88), S.link, 0.2);
sfx.add(whoosh(0.3, 2.4), S.arrow, 0.3);
sfx.add(impact(0.8), S.arrow + 0.28, 0.35);
sfx.add(shimmer(81, 1.1), S.arrow + 0.28, 0.2);
sfx.add(crash(2.4), S.arrow + 0.28, 0.18);
const sfxBus = new Bus(len);
sfxBus.addStereo(sfx, 1);
reverb(sfxBus, 0.7, 0.45, 0.14);
sfxBus.automate((t) => 0.6 + 0.4 * duck(t));

// ----------------------------------------------------------------- mix ---
const out = new Bus(len);
out.addStereo(musBus, 0.6);
out.addStereo(sfxBus, 0.8);
out.addStereo(voice, 2.0);
for (const ch of [out.L, out.R]) filter(ch, "lp", 15000, 0.6);
master(out, 0.93);
fs.mkdirSync(path.resolve("public/flecha"), { recursive: true });
fs.writeFileSync(path.resolve("public/flecha/mix.wav"), toWav(out));
void noiseBuf;
console.log("mix do anúncio gerado:", len.toFixed(2), "s");
