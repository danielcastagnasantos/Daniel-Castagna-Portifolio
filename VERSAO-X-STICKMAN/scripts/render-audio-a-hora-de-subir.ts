// Mixagem de "A hora de subir" (Versão X): narração + efeitos sincronizados + um grave de apoio. Sem música, a pedido do canal. → public/subir/mix.wav
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { Bus, SR, env, expDecay, filter, gen, master, mix, noise, noiseBuf, osc, reseed, reverb, rnd, toWav } from "../src/audio/dsp";
import { charge, crash, drone, explosion, impact, swish, thud, whoosh } from "../src/audio/instruments";
import { DURATION, GAP, GAP_WORD, NARR_AT, S, WORDS, wend, wt } from "../src/episodes/a-hora-de-subir/timing";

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

// --------------------------------------------------------------- grave ---
// sem melodia: só peso — um zumbido baixo e batidas de coração que apertam até o "SUBIR!"
const low = new Bus(len);
low.add(drone(33, S.black + 0.3), 0, 0.2);
low.add(drone(31, S.chega - S.black), S.black, 0.15);
low.add(drone(36, S.up - S.chega), S.chega, 0.2);
low.add(drone(41, len - S.up), S.up, 0.22);
const heart = (t: number, g: number) => { low.add(thud(0.9), t, g); low.add(thud(0.6), t + 0.17, g * 0.6); };
for (let t = 2.3; t < 4.4; t += 0.8) heart(t, 0.3);
for (let t = S.phone + 0.2; t < S.chega - 0.3; t += 0.95) heart(t, 0.26);
for (let t = S.hit + 0.35, d = 0.85; t < S.up - 0.35; t += d, d = Math.max(0.34, d * 0.9)) heart(t, 0.3);
const lowBus = new Bus(len); lowBus.addStereo(low, 1); lowBus.automate((t) => (0.55 + 0.45 * duck(t)) * Math.min(1, (len - t) / 1.2));

// -------------------------------------------------------------- efeitos ---
const sfx = new Bus(len);
const chain = (n: number) => { const c = gen(0.09, (t) => noise() * Math.exp(-t * 60)); filter(c, "bp", 2600 + n * 420, 5); const r = osc(0.2, () => 1900 + n * 310); env(r, expDecay(0.035)); return mix([c, 0.9], [r, 0.2]); };
/** risadinha de boneco: sílabas curtas descendo */
const laugh = (f: number, n = 5) => mix(...Array.from({ length: n }, (_, i) => { const o = gen((i + 1) * 0.13, (t) => { const u = t - i * 0.13; return u < 0 ? 0 : Math.sin(2 * Math.PI * (f - i * 9) * u + 2.4 * Math.sin(2 * Math.PI * (f * 0.5) * u)) * Math.min(1, u / 0.008) * Math.exp(-u * 26); }); filter(o, "bp", 900, 1.1); return [o, 0.8] as [Float32Array, number]; }));
const block = (t: number, g = 1, p = 0) => { sfx.add(whoosh(0.28, 1.3), t - 0.27, 0.16 * g, p); sfx.add(thud(1), t, 0.46 * g, p); sfx.add(impact(0.5), t, 0.17 * g, p); };
// abertura
for (const [t, n] of [[0.1, 0], [0.42, 2], [0.8, 1], [1.11, 3], [1.17, 1], [1.23, 4], [1.3, 2]]) sfx.add(chain(n), t, 0.24, 0.2);
sfx.add(laugh(210), 0.15, 0.13, -0.45); sfx.add(laugh(265, 4), 0.4, 0.1, 0.45); sfx.add(laugh(180, 4), 1.0, 0.09, 0.2);
sfx.add(beep(720, 0.09), 1.0, 0.05); sfx.add(whoosh(0.75, 0.9), 1.15, 0.42); sfx.add(swish(0.3, true), 1.42, 0.3, 0.4);
sfx.add(thud(1), 1.9, 0.65); sfx.add(impact(1.2), 1.9, 0.45); sfx.add(twang(58), 1.92, 0.42); sfx.add(creak(2.0), 2.0, 0.28, -0.1);
sfx.add(charge(1.5), 3.15, 0.2); sfx.add(twang(74), 4.6, 0.7); sfx.add(whoosh(0.9, 1.6), 4.62, 0.48); sfx.add(impact(0.8), 4.66, 0.3);
// e você?
sfx.add(impact(0.5), S.black, 0.28); sfx.add(whoosh(0.35, 1.2), wt(22) - 0.25, 0.26); sfx.add(thud(1), wt(22), 0.5); sfx.add(impact(0.9), wt(22), 0.3);
// blocos SEGUNDA
[wt(25), wt(26), wt(27), wt(28) + 0.1, wt(30)].forEach((t, i) => { block(t, 1, i % 2 ? 0.25 : -0.25); sfx.add(creak(0.3), t + 0.05, 0.06 + 0.03 * i); });
for (let i = 0; i < 9; i++) sfx.add(whoosh(0.35, 1.3 + 0.08 * i), S.passing + 0.02 + i * 0.2, 0.2, i % 2 ? 0.75 : -0.75);
// treino
sfx.add(chain(2), wt(37) - 0.05, 0.22, 0.4); sfx.add(swish(0.2, false), wt(37) - 0.1, 0.2); sfx.add(chain(3), wt(38) + 0.12, 0.2, -0.4); sfx.add(creak(wt(41) - wt(39) - 0.05), wt(39), 0.24);
sfx.add(thud(1), wt(41) + 0.02, 0.6); sfx.add(impact(1), wt(41) + 0.02, 0.42); for (let i = 0; i < 4; i++) sfx.add(chain(i), wt(41) + 0.05 + i * 0.09, 0.26, i % 2 ? 0.4 : -0.4);
// loja
sfx.add(whoosh(0.25, 1.5), S.shop - 0.12, 0.2); sfx.add(pop(), S.shop + 0.02, 0.24); for (const d of [0, 0.12, 0.25, 0.4]) sfx.add(glitch(), wt(45) + d, 0.13, 0.2);
sfx.add(creak(0.45), wt(47) - 0.4, 0.2); sfx.add(whoosh(0.4, 0.8), wt(47) - 0.05, 0.36); sfx.add(thud(1), wt(47) + 0.34, 0.55); sfx.add(impact(0.9), wt(47) + 0.34, 0.34); sfx.add(crackle(0.5), wt(47) + 0.36, 0.25);
// viagem
sfx.add(whoosh(2.1, 0.5), S.trip + 0.05, 0.42, 0.3); sfx.add(swish(0.2, false), wt(56) - 0.1, 0.18, -0.3);
// celular
[0.75, 1.35, 2.0].forEach((d, i) => block(S.phone + d, 0.95, [-0.4, 0.4, 0][i])); for (const t of [S.phone + 0.25, S.phone + 1.05, S.phone + 1.7]) { sfx.add(beep(1318, 0.07), t, 0.06, -0.3); sfx.add(beep(1760, 0.09), t + 0.08, 0.05, -0.3); }
// chega
sfx.add(impact(1.3), S.chega, 0.6); sfx.add(explosion(), S.chega, 0.25); sfx.add(twang(62), S.chega, 0.35); sfx.add(whoosh(0.5, 1.4), S.chega + 0.02, 0.3, 0.4); sfx.add(laugh(200, 3), wt(65) - 0.1, 0.06, 0.4);
// bola na lona
sfx.add(whoosh(0.6, 0.9), S.hit - 0.6, 0.32); sfx.add(thud(1), S.hit, 0.6); sfx.add(impact(1), S.hit, 0.32); sfx.add(twang(56), S.hit, 0.36); sfx.add(creak(wt(82) - S.hit), S.hit + 0.1, 0.24); sfx.add(charge(wend(83) - wt(78)), wt(78), 0.26);
// fundo e lançamento
sfx.add(thud(1), S.low, 0.4); sfx.add(creak(S.up - S.low - 0.1), S.low + 0.05, 0.26); sfx.add(charge(S.up - wt(88)), wt(88), 0.34);
sfx.add(twang(78), S.up, 0.75); sfx.add(explosion(), S.up, 0.6); sfx.add(crash(2.4), S.up, 0.2); sfx.add(whoosh(1.3, 1.6), S.up, 0.45);
for (let i = 0; i < 7; i++) { sfx.add(thud(0.7), S.up + 0.4 + i * 0.06, 0.2, i % 2 ? -0.4 : 0.4); sfx.add(swish(0.12, true), S.up + 0.3 + i * 0.06, 0.12, i % 2 ? -0.4 : 0.4); }
// topo e final cômico
sfx.add(impact(1.2), S.end + 0.34, 0.5); sfx.add(thud(1), S.end + 0.34, 0.45); sfx.add(crackle(0.5), S.end + 0.36, 0.18); sfx.add(swish(0.16, true), wt(97) - 0.02, 0.16);
sfx.add(whoosh(0.62, 0.9), 39.1, 0.36, -0.5); sfx.add(thud(1), 39.72, 0.62, -0.4); sfx.add(impact(1.1), 39.72, 0.45, -0.3); sfx.add(twang(120), 39.76, 0.2, -0.4); sfx.add(pop(), 40.25, 0.18);
for (const c of [S.monday, S.passing, S.train, S.shop, S.trip, S.ball]) sfx.add(swish(0.12, true), c - 0.06, 0.14, rnd() * 0.6 - 0.3);
const sfxBus = new Bus(len);
sfxBus.addStereo(sfx, 1);
reverb(sfxBus, 0.7, 0.45, 0.13);
sfxBus.automate((t) => 0.62 + 0.38 * duck(t));

const out = new Bus(len);
out.addStereo(lowBus, 0.8);
out.addStereo(sfxBus, 0.95);
out.addStereo(voice, 2.0);
for (const ch of [out.L, out.R]) filter(ch, "lp", 15000, 0.6);
master(out, 0.93);
fs.mkdirSync(path.resolve("public/subir"), { recursive: true });
fs.writeFileSync(path.resolve("public/subir/mix.wav"), toWav(out));
console.log("mix gerado:", len.toFixed(2), "s");
