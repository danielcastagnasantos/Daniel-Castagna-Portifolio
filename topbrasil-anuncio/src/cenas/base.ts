/** Ferramentas de cena: curvas de tempo, câmeras e luz. Tudo é função pura do tempo. */
import type { EstadoCena, Luz, V3 } from "../estudio/tipos";

export const lim = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const mix = (a: number, b: number, k: number) => a + (b - a) * k;
export const mix3 = (a: V3, b: V3, k: number): V3 => [mix(a[0], b[0], k), mix(a[1], b[1], k), mix(a[2], b[2], k)];
export const vezes = (a: V3, k: number): V3 => [a[0] * k, a[1] * k, a[2] * k];
export const mais = (a: V3, b: V3): V3 => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
export const rad = (g: number) => (g * Math.PI) / 180;

/** Curva de Bézier cúbica no estilo CSS. */
export const bezier = (x1: number, y1: number, x2: number, y2: number) => {
  const f = (a: number, b: number, s: number) => 3 * a * s * (1 - s) ** 2 + 3 * b * s * s * (1 - s) + s ** 3;
  return (x: number) => {
    if (x <= 0) return 0;
    if (x >= 1) return 1;
    let a = 0, b = 1, s = x;
    for (let i = 0; i < 32; i++) {
      const v = f(x1, x2, s);
      if (Math.abs(v - x) < 1e-7) break;
      if (v < x) a = s; else b = s;
      s = (a + b) / 2;
    }
    return f(y1, y2, s);
  };
};
export const suave = (x: number) => { const k = lim(x); return k * k * k * (k * (k * 6 - 15) + 10); };
/** sai rápido e assenta devagar */
export const assenta = bezier(0.16, 1, 0.3, 1);
/** acelera, cruza e assenta */
export const cruza = bezier(0.65, 0, 0.12, 1);
export const acelera = bezier(0.6, 0, 0.9, 0.4);
export const passo = (t: number, de: number, ate: number, e: (x: number) => number = suave) => e(lim((t - de) / (ate - de)));
/** sobe e desce: 0 → 1 → 0 */
export const pulso = (t: number, em: number, sobe: number, cai: number) => (t < em ? passo(t, em - sobe, em) : Math.exp(-(t - em) / cai));

/**
 * Curva que passa pelas chaves com velocidade contínua (Hermite, tangentes por
 * diferença ponderada). Sem parar em cada chave: é o que dá sensação de grua.
 */
export const trilho = <K extends string>(t: number, chaves: ({ t: number } & Record<K, number>)[]): Record<K, number> => {
  const n = chaves.length;
  const nomes = Object.keys(chaves[0]).filter((k) => k !== "t") as K[];
  if (t <= chaves[0].t) t = chaves[0].t;
  if (t >= chaves[n - 1].t) t = chaves[n - 1].t;
  let i = 0;
  while (i < n - 2 && t > chaves[i + 1].t) i++;
  const a = chaves[i], b = chaves[i + 1], h = b.t - a.t, s = (t - a.t) / h;
  const out = {} as Record<K, number>;
  for (const k of nomes) {
    const tang = (j: number) => {
      if (j === 0 || j === n - 1) return 0;
      const p = chaves[j - 1], q = chaves[j], r = chaves[j + 1];
      const d1 = (q[k] - p[k]) / (q.t - p.t), d2 = (r[k] - q[k]) / (r.t - q.t);
      if (d1 * d2 <= 0) return 0;
      const w1 = 2 * (r.t - q.t) + (q.t - p.t), w2 = (r.t - q.t) + 2 * (q.t - p.t);
      return (w1 + w2) / (w1 / d1 + w2 / d2);
    };
    const m0 = tang(i) * h, m1 = tang(i + 1) * h, s2 = s * s, s3 = s2 * s;
    out[k] = (2 * s3 - 3 * s2 + 1) * a[k] + (s3 - 2 * s2 + s) * m0 + (-2 * s3 + 3 * s2) * b[k] + (s3 - s2) * m1;
  }
  return out;
};

export type Camera = EstadoCena["camera"];
/** Câmera travada no centro de uma roda: posição e tamanho dela na tela são dados, o resto é consequência. */
export const camRoda = (c: V3, raio: number, o: { az: number; alt: number; r: number; x: number; y: number; fov: number; abertura?: number }): Camera => {
  const f = 0.5 / Math.tan(rad(o.fov) / 2), d = (f * raio) / (o.r / 1920);
  const el = Math.asin(lim((o.alt - c[1]) / d, -0.9, 0.9)), h = Math.cos(el) * d;
  return {
    pos: [c[0] + Math.sin(rad(o.az)) * h, c[1] + Math.sin(el) * d, c[2] + Math.cos(rad(o.az)) * h],
    alvo: c, fov: o.fov, foco: d, abertura: o.abertura ?? 0.006,
    desloc: [-(o.x - 540) / 1080, (o.y - 960) / 1920],
  };
};

/** Projeta um ponto do mundo na tela de 1080×1920 (a mesma conta da câmera do estúdio). */
export const projetar = (c: Camera, p: V3): { x: number; y: number; z: number } => {
  const sub = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
  const cruz = (a: V3, b: V3): V3 => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  const esc = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
  const uni = (a: V3): V3 => vezes(a, 1 / Math.hypot(...a));
  const d = uni(sub(c.alvo, c.pos)); let px = uni(cruz(d, [0, 1, 0]));
  if (c.giro) { const s = Math.sin(c.giro), k = Math.cos(c.giro), v = cruz(d, px); px = [px[0] * k + v[0] * s, px[1] * k + v[1] * s, px[2] * k + v[2] * s]; }
  const py = cruz(px, d), q = sub(p, c.pos), z = esc(q, d), f = 0.5 / Math.tan(rad(c.fov) / 2);
  return { x: 540 + ((esc(q, px) / z) * f - (c.desloc?.[0] ?? 0) * (1080 / 1920)) * 1920, y: 960 - ((esc(q, py) / z) * f - (c.desloc?.[1] ?? 0)) * 1920, z };
};

/** Laranja oficial #EB6609 em luz linear. */
export const LARANJA: V3 = [0.831, 0.133, 0.003];
export const BRANCO: V3 = [1, 1, 1];
/** emissões das luzes de cada veículo: 1 assinatura, 2 módulos, 3 refletores, 4 lanternas, 5 grafismo */
export const acesos = (k = 1): Record<number, V3> => ({ 1: [7 * k, 7.2 * k, 7.8 * k], 2: [3 * k, 3.1 * k, 3.4 * k], 3: [0.8 * k, 0.8 * k, 0.9 * k], 4: [1.4 * k, 0.035 * k, 0.012 * k], 5: [1.0 * k, 0.16 * k, 0.003 * k] });

export const TINTA = {
  carro: { tinta: [0.115, 0.119, 0.128] as V3, tintaMat: [0.38, 1, 1, 0.12] as [number, number, number, number] },
  caminhao: { tinta: [0.6, 0.61, 0.63] as V3, tintaMat: [0.42, 0, 1, 0] as [number, number, number, number] },
  moto: { tinta: [0.83, 0.133, 0.003] as V3, tintaBorda: [0.45, 0.04, 0.001] as V3, tintaMat: [0.32, 0.25, 1, 0.1] as [number, number, number, number] },
  bike: { tinta: [0.05, 0.05, 0.055] as V3 },
};

/** Estúdio automotivo: teto, faixa lateral, faixa baixa, contraluz e recorte traseiro. */
export const estudio = (o: { c?: [number, number]; h: number; L: number; g?: number; az?: number; desl?: number; teto?: number; faixa?: number; baixa?: number; contra?: number; recorte?: number }): Luz[] => {
  const g = o.g ?? 1, [cx, cz] = o.c ?? [0, 0], a = rad(o.az ?? 0), { h, L } = o, d = o.desl ?? 0;
  const P = (x: number, y: number, z: number): V3 => [cx + x * Math.cos(a) + z * Math.sin(a), y, cz - x * Math.sin(a) + z * Math.cos(a)];
  return [
    { pos: P(d * 0.5, h + 1.9, -0.3), alvo: P(d * 0.5, 0, -0.1), larg: 2, alt: L * 1.5, int: 6 * g * (o.teto ?? 1), borda: 0.15 },
    { pos: P(0.4 + d, h * 0.75 + 0.45, 5), alvo: P(d, h * 0.45, 0), larg: L * 1.5, alt: 0.55, int: 5 * g * (o.faixa ?? 1), borda: 0.1 },
    { pos: P(0.2, 0.3, 5), alvo: P(0, 0.35, 0), larg: L * 1.3, alt: 0.36, int: 3 * g * (o.baixa ?? 1), borda: 0.12 },
    { pos: P(L * 1.3, h * 0.8 + 0.4, -2.4), alvo: P(L * 0.25, h * 0.4, 0), larg: 1.3, alt: h * 1.7, int: 7 * g * (o.contra ?? 1), borda: 0.15 },
    { pos: P(-L * 1.2, h * 0.8 + 0.4, 1.9), alvo: P(0, h * 0.4, 0), larg: 1.3, alt: h * 1.7, int: 6 * g * (o.recorte ?? 1), borda: 0.15 },
  ];
};

export const PISO = { rug: 0.18, espalha: 0.12, f0: 0.04 };

/** Símbolo da Top Brasil, medido na arte original (proporções em relação ao comprimento da barra). */
export const SIMBOLO = { esp: 0.2013, dist: 0.4244, raio: 0.1008 };
/** Contorno do asterisco: vértices em ordem, para barra de comprimento 1 centrada na origem. y para cima. */
export const contornoSimbolo = (() => {
  const h = SIMBOLO.esp / 2, L = 0.5, v: [number, number][] = [];
  const dirs = [0, 45, 135, 180, 225, 315].map(rad); // pontas das três barras, no sentido anti-horário
  for (let i = 0; i < 6; i++) {
    const a = dirs[i], b = dirs[(i + 1) % 6], dif = ((b - a + 2 * Math.PI) % (2 * Math.PI)) / 2;
    v.push([Math.cos(a) * L - Math.sin(a) * -h, Math.sin(a) * L + Math.cos(a) * -h], [Math.cos(a) * L - Math.sin(a) * h, Math.sin(a) * L + Math.cos(a) * h]);
    v.push([Math.cos(a + dif) * (h / Math.sin(dif)), Math.sin(a + dif) * (h / Math.sin(dif))]);
  }
  return v;
})();
/** Raio do contorno em cada direção: permite transformar um círculo no símbolo. */
export const raioSimbolo = (ang: number) => {
  const dx = Math.cos(ang), dy = Math.sin(ang); let m = 0;
  const n = contornoSimbolo.length;
  for (let i = 0; i < n; i++) {
    const [ax, ay] = contornoSimbolo[i], [bx, by] = contornoSimbolo[(i + 1) % n], ex = bx - ax, ey = by - ay, den = dx * ey - dy * ex;
    if (Math.abs(den) < 1e-9) continue;
    const s = (ax * ey - ay * ex) / den, k = (ax * dy - ay * dx) / den;
    if (s > 0 && k >= -1e-6 && k <= 1 + 1e-6) m = Math.max(m, s);
  }
  return m;
};

/** Câmera em órbita: ponto observado, azimute (0 = lateral direita, 90 = de frente), altura e distância; (x, y) é onde o ponto cai na tela. */
export const camOrbita = (o: { c: V3; az: number; alt: number; d: number; fov: number; x?: number; y?: number; abertura?: number; foco?: number; giro?: number }): Camera => {
  const el = Math.asin(lim((o.alt - o.c[1]) / o.d, -0.95, 0.95)), h = Math.cos(el) * o.d;
  return {
    pos: [o.c[0] + Math.sin(rad(o.az)) * h, o.c[1] + Math.sin(el) * o.d, o.c[2] + Math.cos(rad(o.az)) * h], alvo: o.c, fov: o.fov, foco: o.foco ?? o.d, abertura: o.abertura ?? 0.006, giro: o.giro,
    desloc: [-((o.x ?? 540) - 540) / 1080, ((o.y ?? 960) - 960) / 1920],
  };
};
export const misturaCam = (a: Camera, b: Camera, k: number): Camera => {
  if (k <= 0) return a;
  if (k >= 1) return b;
  const da = a.desloc ?? [0, 0], db = b.desloc ?? [0, 0];
  return { pos: mix3(a.pos, b.pos, k), alvo: mix3(a.alvo, b.alvo, k), fov: mix(a.fov, b.fov, k), foco: mix(a.foco ?? 10, b.foco ?? 10, k), abertura: mix(a.abertura ?? 0, b.abertura ?? 0, k), desloc: [mix(da[0], db[0], k), mix(da[1], db[1], k)] };
};
export const FAROL: [V3, V3] = [[2.2, 0.72, 0.72], [2.2, 0.72, -0.72]];
