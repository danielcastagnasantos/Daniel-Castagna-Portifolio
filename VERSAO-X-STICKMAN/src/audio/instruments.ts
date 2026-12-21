// Instrumentos e efeitos sonoros sintetizados (reutilizáveis entre episódios).

import {
  SR,
  adsr,
  buf,
  env,
  expDecay,
  filter,
  gen,
  mix,
  mtof,
  noise,
  noiseBuf,
  osc,
  rnd,
  sat,
} from "./dsp";

// ---------------------------------------------------------------- bateria ---
export const kick = (punch = 1) => {
  const len = 0.45;
  const body = osc(len, (t) => 46 + 120 * Math.exp(-t * 28) * punch);
  env(body, expDecay(0.16, 0.001));
  const click = filter(noiseBuf(0.012), "hp", 2500);
  env(click, expDecay(0.003));
  return sat(mix([body, 1], [click, 0.35]), 1.8);
};

/** 808 distorcido com glide opcional (nota alvo). */
export const bass808 = (midi: number, dur: number, glideTo?: number, drive = 2.6) => {
  const f0 = mtof(midi);
  const f1 = glideTo !== undefined ? mtof(glideTo) : f0;
  const b = osc(dur + 0.08, (t) => {
    const g = glideTo !== undefined ? Math.min(1, Math.max(0, (t - dur * 0.55) / (dur * 0.3))) : 0;
    return (f0 + (f1 - f0) * g) * (1 + 0.6 * Math.exp(-t * 40));
  });
  env(b, (t) => (t < 0.004 ? t / 0.004 : 1) * (t < dur ? Math.exp(-t * 0.9) : Math.exp(-dur * 0.9) * Math.max(0, 1 - (t - dur) / 0.08)));
  sat(b, drive);
  return filter(b, "lp", 900);
};

export const snare = (tone = 1) => {
  const n = filter(noiseBuf(0.25), "bp", 3800, 0.8);
  env(n, expDecay(0.065));
  const body = osc(0.2, (t) => 190 + 60 * Math.exp(-t * 40));
  env(body, expDecay(0.05));
  return mix([n, 0.9], [body, 0.55 * tone]);
};

export const clap = () => {
  const out = buf(0.35);
  for (const d of [0, 0.011, 0.022, 0.034]) {
    const n = filter(noiseBuf(0.3), "bp", 1500, 1.4);
    env(n, expDecay(d === 0.034 ? 0.09 : 0.012));
    const off = Math.round(d * SR);
    for (let i = 0; i < n.length && i + off < out.length; i++) out[i + off] += n[i] * 0.8;
  }
  return out;
};

export const hat = (open = false, bright = 1) => {
  const n = filter(noiseBuf(open ? 0.35 : 0.08), "hp", 7000 * bright, 0.9);
  env(n, expDecay(open ? 0.11 : 0.018));
  return n;
};

/** Cowbell clássico do phonk: dois quadrados inarmônicos filtrados. */
export const cowbell = (midi: number, len = 0.32) => {
  const f = mtof(midi);
  const a = osc(len, () => f, "square");
  const b = osc(len, () => f * 1.483, "square");
  const m = mix([a, 0.6], [b, 0.4]);
  filter(m, "bp", f * 2.2, 1.6);
  env(m, (t) => (t < 0.002 ? t / 0.002 : 1) * (0.55 * Math.exp(-t / 0.018) + 0.45 * Math.exp(-t / 0.12)));
  return sat(m, 1.6);
};

export const crash = (len = 1.6) => {
  const n = filter(noiseBuf(len), "hp", 5000, 0.7);
  env(n, expDecay(len * 0.35, 0.002));
  return n;
};

export const reverseCymbal = (len = 1.2) => {
  const c = crash(len);
  return c.reverse();
};

// --------------------------------------------------------------- melódicos ---
/** Sino FM (lead de caixinha de música sombria). */
export const bell = (midi: number, len = 0.9, bright = 1) => {
  const f = mtof(midi);
  let pm = 0;
  let pc = 0;
  return gen(len, (t) => {
    pm += (f * 3.5) / SR;
    pc += f / SR;
    const idx = 2.4 * bright * Math.exp(-t * 6);
    return Math.sin(2 * Math.PI * pc + idx * Math.sin(2 * Math.PI * pm)) * Math.exp(-t * 3.2) * (t < 0.003 ? t / 0.003 : 1);
  });
};

/** Pad de serras desafinadas, filtrado. */
export const pad = (midis: number[], len: number, cutoff = 900, attack = 0.6) => {
  const voices = midis.flatMap((m) =>
    [-0.09, 0.08].map((det) => {
      const ph0 = rnd();
      let ph = ph0;
      const f = mtof(m + det);
      return gen(len, () => {
        ph += f / SR;
        ph -= Math.floor(ph);
        return 2 * ph - 1;
      });
    }),
  );
  const m = mix(...voices.map((v): [Float32Array, number] => [v, 1 / voices.length]));
  filter(m, "lp", cutoff, 0.9);
  env(m, adsr(attack, 0.2, 0.85, Math.min(1.2, len * 0.4), Math.max(0, len - attack - 0.2 - Math.min(1.2, len * 0.4))));
  return m;
};

/** Cordas agudas em trêmulo (tensão). */
export const tremoloStrings = (midis: number[], len: number) => {
  const p = pad(midis, len, 3200, 0.8);
  return env(p, (t) => 0.55 + 0.45 * Math.sin(2 * Math.PI * 11 * t));
};

export const drone = (midi: number, len: number) => {
  const a = osc(len, () => mtof(midi), "saw");
  const b = osc(len, () => mtof(midi) * 1.006, "saw");
  const m = mix([a, 0.5], [b, 0.5]);
  filter(m, "lp", (t) => 220 + 120 * Math.sin(t * 0.8), 1.2);
  env(m, adsr(1.2, 0.1, 1, 1, Math.max(0, len - 2.3)));
  return m;
};

// ------------------------------------------------------------------- SFX ---
/** Bloco cortando o ar: ruído com sweep e crescendo (aproximação). */
export const whoosh = (len: number, pitch = 1) => {
  const n = noiseBuf(len);
  filter(n, "bp", (t) => (500 + 2200 * Math.pow(t / len, 1.5)) * pitch, 1.3);
  env(n, (t) => {
    const u = t / len;
    return Math.pow(Math.sin(Math.PI * Math.min(1, u * 0.85 + 0.05)), 1.6) * (0.4 + 0.6 * u);
  });
  // "vruuum" de rotação
  return env(n, (t) => 0.7 + 0.3 * Math.sin(2 * Math.PI * 9 * t));
};

/** Impacto pesado: sub + estalo + poeira. */
export const impact = (power = 1, len = 0.9) => {
  const sub = osc(len, (t) => 38 + 70 * Math.exp(-t * 22));
  env(sub, expDecay(0.22 * power, 0.001));
  const crack = filter(noiseBuf(0.25), "lp", 2600, 0.8);
  env(crack, expDecay(0.04));
  const thump = filter(noiseBuf(0.4), "lp", 400, 0.9);
  env(thump, expDecay(0.09));
  const grit = rubble(0.5, 10);
  return sat(mix([sub, 1.1], [crack, 0.7], [thump, 0.9], [grit, 0.35 * power]), 1.5);
};

/** Pedras desmoronando: muitos grãos curtos. */
export const rubble = (len: number, grains = 30) => {
  const out = buf(len);
  for (let g = 0; g < grains; g++) {
    const t0 = Math.pow(rnd(), 1.7) * len * 0.85;
    const glen = 0.01 + rnd() * 0.04;
    const n = filter(noiseBuf(glen), "bp", 700 + rnd() * 3000, 2);
    env(n, expDecay(glen * 0.35));
    const off = Math.round(t0 * SR);
    const amp = (0.3 + rnd() * 0.7) * (1 - t0 / len);
    for (let i = 0; i < n.length && i + off < out.length; i++) out[i + off] += n[i] * amp;
  }
  return out;
};

export const swish = (len = 0.14, up = true) => {
  const n = noiseBuf(len);
  filter(n, "bp", (t) => (up ? 900 + 5000 * (t / len) : 5000 - 4000 * (t / len)), 1.1);
  return env(n, (t) => Math.sin((Math.PI * t) / len));
};

export const thud = (power = 1) => {
  const s = osc(0.3, (t) => 70 + 60 * Math.exp(-t * 30));
  env(s, expDecay(0.07 * power));
  const n = filter(noiseBuf(0.15), "lp", 900);
  env(n, expDecay(0.03));
  return mix([s, 0.9], [n, 0.5]);
};

/** Brilho dourado: arpejo curto de sinos + purpurina. */
export const shimmer = (rootMidi: number, power = 1) => {
  const notes = [0, 7, 12, 19].map((d) => rootMidi + d);
  const out = buf(1.3);
  notes.forEach((m, i) => {
    const b = bell(m, 1.0, 0.6);
    const off = Math.round(i * 0.035 * SR);
    for (let j = 0; j < b.length && j + off < out.length; j++) out[j + off] += b[j] * (0.5 - i * 0.07);
  });
  const sp = filter(noiseBuf(0.6), "hp", 9000);
  env(sp, (t) => Math.exp(-t * 7) * (0.5 + 0.5 * Math.sin(t * 180)));
  return mix([out, 0.7 * power], [sp, 0.25 * power]);
};

/** Energia carregando: tom ascendente + estalos elétricos. */
export const charge = (len: number) => {
  const a = osc(len, (t) => 70 * Math.pow(12, Math.pow(t / len, 1.6)), "saw");
  filter(a, "lp", (t) => 300 + 5000 * Math.pow(t / len, 2), 3);
  env(a, (t) => Math.pow(t / len, 2.2));
  const b = osc(len, (t) => 140 * Math.pow(10, Math.pow(t / len, 1.4)) + 6 * Math.sin(t * 60));
  env(b, (t) => 0.5 * Math.pow(t / len, 1.5));
  const crackle = gen(len, (t) => (rnd() < 0.0009 + 0.004 * Math.pow(t / len, 2) ? noise() * 2 : 0));
  filter(crackle, "hp", 1500);
  const rush = filter(noiseBuf(len), "bp", (t) => 400 + 6000 * Math.pow(t / len, 2), 0.9);
  env(rush, (t) => 0.6 * Math.pow(t / len, 3));
  return mix([a, 0.35], [b, 0.25], [crackle, 0.4], [rush, 0.5]);
};

export const explosion = () => {
  const len = 2.6;
  const sub = osc(len, (t) => 26 + 110 * Math.exp(-t * 4));
  env(sub, expDecay(0.7, 0.002));
  const body = filter(noiseBuf(len), "lp", (t) => 6000 * Math.exp(-t * 2.2) + 150, 0.8);
  env(body, expDecay(0.55, 0.001));
  const crack = filter(noiseBuf(0.3), "hp", 1800);
  env(crack, expDecay(0.05));
  return sat(mix([sub, 1.3], [body, 1.0], [crack, 0.8]), 1.4);
};

/** Tilintar metálico de encaixe. */
export const clink = (midi: number) => mix([bell(midi, 0.5, 1.4), 0.5], [thud(0.6), 0.6]);

export const liquidStream = (len: number) => {
  const n = noiseBuf(len);
  filter(n, "bp", (t) => 2400 + 900 * Math.sin(t * 7.3) + 600 * Math.sin(t * 13.1), 1.6);
  const gurgle = gen(len, (t) => 0.6 + 0.4 * Math.sin(t * 2 * Math.PI * (17 + 5 * Math.sin(t * 3))));
  for (let i = 0; i < n.length; i++) n[i] *= gurgle[i];
  env(n, (t) => Math.min(1, t / 0.08));
  return n;
};

/** Gota/respingo: blip com queda de pitch. */
export const droplet = () => {
  const f0 = 900 + rnd() * 1600;
  const s = osc(0.06, (t) => f0 * (1 + 2.5 * Math.exp(-t * 90)));
  env(s, expDecay(0.012));
  const n = filter(noiseBuf(0.05), "hp", 4000);
  env(n, expDecay(0.008));
  return mix([s, 0.6], [n, 0.3]);
};

export const riserNoise = (len: number) => {
  const n = noiseBuf(len);
  filter(n, "bp", (t) => 300 * Math.pow(30, t / len), 1.2);
  return env(n, (t) => Math.pow(t / len, 2.5));
};
