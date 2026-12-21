// DSP mínimo e determinístico para síntese de trilha e efeitos (Node, sem dependências).

export const SR = 48000;

export class Bus {
  L: Float32Array;
  R: Float32Array;
  constructor(public seconds: number) {
    const n = Math.ceil(seconds * SR);
    this.L = new Float32Array(n);
    this.R = new Float32Array(n);
  }
  get length() {
    return this.L.length;
  }
  /** Soma um sinal mono em t (s) com ganho e pan (-1..1). */
  add(sig: Float32Array, t: number, gain = 1, pan = 0) {
    const off = Math.round(t * SR);
    const gl = gain * Math.cos(((pan + 1) * Math.PI) / 4);
    const gr = gain * Math.sin(((pan + 1) * Math.PI) / 4);
    for (let i = 0; i < sig.length; i++) {
      const j = off + i;
      if (j < 0) continue;
      if (j >= this.L.length) break;
      this.L[j] += sig[i] * gl;
      this.R[j] += sig[i] * gr;
    }
  }
  addStereo(b: Bus, gain = 1) {
    for (let i = 0; i < this.L.length && i < b.L.length; i++) {
      this.L[i] += b.L[i] * gain;
      this.R[i] += b.R[i] * gain;
    }
  }
  /** Automação de ganho por função do tempo. */
  automate(fn: (t: number) => number) {
    for (let i = 0; i < this.L.length; i += 64) {
      const g = fn(i / SR);
      const e = Math.min(this.L.length, i + 64);
      for (let j = i; j < e; j++) {
        this.L[j] *= g;
        this.R[j] *= g;
      }
    }
  }
}

// ---------------------------------------------------------------------------
let seed = 12345;
export const reseed = (s: number) => {
  seed = s >>> 0 || 1;
};
export const rnd = () => {
  seed ^= seed << 13;
  seed >>>= 0;
  seed ^= seed >>> 17;
  seed ^= seed << 5;
  seed >>>= 0;
  return seed / 4294967296;
};
export const noise = () => rnd() * 2 - 1;

export const mtof = (m: number) => 440 * Math.pow(2, (m - 69) / 12);

export const buf = (sec: number) => new Float32Array(Math.max(1, Math.ceil(sec * SR)));

/** Gera amostras via função (i, t). */
export const gen = (sec: number, f: (t: number, i: number) => number) => {
  const b = buf(sec);
  for (let i = 0; i < b.length; i++) b[i] = f(i / SR, i);
  return b;
};

/** Oscilador com frequência variável (fase integrada). */
export const osc = (sec: number, freq: (t: number) => number, shape: "sine" | "saw" | "square" | "tri" = "sine") => {
  let ph = 0;
  return gen(sec, (t) => {
    ph += freq(t) / SR;
    ph -= Math.floor(ph);
    switch (shape) {
      case "sine":
        return Math.sin(2 * Math.PI * ph);
      case "saw":
        return 2 * ph - 1;
      case "square":
        return ph < 0.5 ? 1 : -1;
      case "tri":
        return 1 - 4 * Math.abs(ph - 0.5);
    }
  });
};

export const env = (b: Float32Array, fn: (t: number) => number) => {
  for (let i = 0; i < b.length; i++) b[i] *= fn(i / SR);
  return b;
};
export const adsr = (a: number, d: number, s: number, r: number, hold: number) => (t: number) => {
  if (t < a) return t / a;
  if (t < a + d) return 1 - (1 - s) * ((t - a) / d);
  if (t < a + d + hold) return s;
  const x = t - a - d - hold;
  return x < r ? s * (1 - x / r) : 0;
};
export const expDecay = (tau: number, attack = 0.002) => (t: number) =>
  (t < attack ? t / attack : 1) * Math.exp(-(t - attack) / tau);

export const mix = (...bs: [Float32Array, number][]) => {
  const n = Math.max(...bs.map(([b]) => b.length));
  const o = new Float32Array(n);
  for (const [b, g] of bs) for (let i = 0; i < b.length; i++) o[i] += b[i] * g;
  return o;
};

export const sat = (b: Float32Array, drive: number) => {
  const k = Math.tanh(drive);
  for (let i = 0; i < b.length; i++) b[i] = Math.tanh(b[i] * drive) / k;
  return b;
};

// ---------------------------------------------------------------------------
// Biquad (RBJ) com corte variável no tempo
// ---------------------------------------------------------------------------
type FType = "lp" | "hp" | "bp";
export const filter = (b: Float32Array, type: FType, cutoff: number | ((t: number) => number), q = 0.707) => {
  let x1 = 0;
  let x2 = 0;
  let y1 = 0;
  let y2 = 0;
  let b0 = 0;
  let b1 = 0;
  let b2 = 0;
  let a1 = 0;
  let a2 = 0;
  const upd = (fc: number) => {
    const f = Math.min(Math.max(fc, 10), SR * 0.45);
    const w = (2 * Math.PI * f) / SR;
    const cw = Math.cos(w);
    const al = Math.sin(w) / (2 * q);
    const a0 = 1 + al;
    if (type === "lp") {
      b0 = (1 - cw) / 2 / a0;
      b1 = (1 - cw) / a0;
      b2 = b0;
    } else if (type === "hp") {
      b0 = (1 + cw) / 2 / a0;
      b1 = -(1 + cw) / a0;
      b2 = b0;
    } else {
      b0 = al / a0;
      b1 = 0;
      b2 = -al / a0;
    }
    a1 = (-2 * cw) / a0;
    a2 = (1 - al) / a0;
  };
  const fn = typeof cutoff === "number" ? () => cutoff : cutoff;
  upd(fn(0));
  for (let i = 0; i < b.length; i++) {
    if (typeof cutoff !== "number" && (i & 31) === 0) upd(fn(i / SR));
    const x = b[i];
    const y = b0 * x + b1 * x1 + b2 * x2 - a1 * y1 - a2 * y2;
    x2 = x1;
    x1 = x;
    y2 = y1;
    y1 = y;
    b[i] = y;
  }
  return b;
};

export const noiseBuf = (sec: number) => gen(sec, () => noise());

// ---------------------------------------------------------------------------
// Reverb estilo Freeverb (mono → estéreo)
// ---------------------------------------------------------------------------
export const reverb = (bus: Bus, size = 0.82, damp = 0.35, wet = 0.3) => {
  const combs = [1116, 1188, 1277, 1356, 1422, 1491, 1557, 1617];
  const aps = [556, 441, 341, 225];
  const scale = SR / 44100;
  const run = (input: Float32Array, spread: number) => {
    const out = new Float32Array(input.length);
    for (const c of combs) {
      const L = Math.floor((c + spread) * scale);
      const line = new Float32Array(L);
      let idx = 0;
      let store = 0;
      for (let i = 0; i < input.length; i++) {
        const y = line[idx];
        store = y * (1 - damp) + store * damp;
        line[idx] = input[i] * 0.015 + store * size;
        idx = (idx + 1) % L;
        out[i] += y;
      }
    }
    for (const a of aps) {
      const L = Math.floor((a + spread) * scale);
      const line = new Float32Array(L);
      let idx = 0;
      for (let i = 0; i < out.length; i++) {
        const bo = line[idx];
        const x = out[i];
        line[idx] = x + bo * 0.5;
        out[i] = bo - x;
        idx = (idx + 1) % L;
      }
    }
    return out;
  };
  const mono = new Float32Array(bus.length);
  for (let i = 0; i < bus.length; i++) mono[i] = (bus.L[i] + bus.R[i]) * 0.5;
  const l = run(mono, 0);
  const r = run(mono, 23);
  for (let i = 0; i < bus.length; i++) {
    bus.L[i] += l[i] * wet;
    bus.R[i] += r[i] * wet;
  }
};

// ---------------------------------------------------------------------------
// masterização e WAV
// ---------------------------------------------------------------------------
export const master = (bus: Bus, ceiling = 0.93) => {
  // compressão suave por envelope + limitador tanh
  let envL = 0;
  const att = Math.exp(-1 / (0.003 * SR));
  const rel = Math.exp(-1 / (0.12 * SR));
  const thr = 0.5;
  for (let i = 0; i < bus.length; i++) {
    const a = Math.max(Math.abs(bus.L[i]), Math.abs(bus.R[i]));
    envL = a > envL ? att * envL + (1 - att) * a : rel * envL + (1 - rel) * a;
    const g = envL > thr ? Math.pow(thr / envL, 0.55) : 1;
    bus.L[i] = Math.tanh(bus.L[i] * g * 1.15);
    bus.R[i] = Math.tanh(bus.R[i] * g * 1.15);
  }
  let peak = 0;
  for (let i = 0; i < bus.length; i++) peak = Math.max(peak, Math.abs(bus.L[i]), Math.abs(bus.R[i]));
  const k = ceiling / (peak || 1);
  for (let i = 0; i < bus.length; i++) {
    bus.L[i] *= k;
    bus.R[i] *= k;
  }
};

export const toWav = (bus: Bus): Buffer => {
  const n = bus.length;
  const data = Buffer.alloc(44 + n * 4);
  data.write("RIFF", 0);
  data.writeUInt32LE(36 + n * 4, 4);
  data.write("WAVE", 8);
  data.write("fmt ", 12);
  data.writeUInt32LE(16, 16);
  data.writeUInt16LE(1, 20);
  data.writeUInt16LE(2, 22);
  data.writeUInt32LE(SR, 24);
  data.writeUInt32LE(SR * 4, 28);
  data.writeUInt16LE(4, 32);
  data.writeUInt16LE(16, 34);
  data.write("data", 36);
  data.writeUInt32LE(n * 4, 40);
  for (let i = 0; i < n; i++) {
    const l = Math.max(-1, Math.min(1, bus.L[i]));
    const r = Math.max(-1, Math.min(1, bus.R[i]));
    data.writeInt16LE(Math.round(l * 32767), 44 + i * 4);
    data.writeInt16LE(Math.round(r * 32767), 46 + i * 4);
  }
  return data;
};
