// Matemática do rig: vetores, tubos articulados, IK, curvas e mistura de poses.
export type V = [number, number];
export const TINTA = '#1b1012';
export const RAD = Math.PI / 180;
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const rot = ([x, y]: V, g: number): V => { const c = Math.cos(g * RAD), s = Math.sin(g * RAD); return [x * c - y * s, x * s + y * c]; };
export const add = (a: V, b: V): V => [a[0] + b[0], a[1] + b[1]];
export const mix = (a: V, b: V, t: number): V => [lerp(a[0], b[0], t), lerp(a[1], b[1], t)];
export const n2 = (v: number) => Math.round(v * 100) / 100;
export const semente = (n: number) => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };

export const ease = {
  lin: (t: number) => t,
  io: (t: number) => t * t * (3 - 2 * t),
  in: (t: number) => t * t * t,
  out: (t: number) => 1 - Math.pow(1 - t, 3),
  back: (t: number) => { const c = 1.9; return 1 + (c + 1) * Math.pow(t - 1, 3) + c * Math.pow(t - 1, 2); },
  mola: (t: number) => t >= 1 ? 1 : 1 - Math.exp(-6.5 * t) * Math.cos(11 * t),
};
export type Curva = keyof typeof ease;
/** valor de 0 a 1 entre dois instantes, com curva */
export const passo = (t: number, a: number, b: number, c: Curva = 'io') => ease[c](clamp((t - a) / Math.max(1e-6, b - a)));

const LUZ: V = [0.55, -0.83];
export type Tubo = { d: string; sombra: string[]; luz: string; pts: V[]; nor: V[]; w: number[] };
/** Membro em duas partes que dobra suave na junta, com largura variável e sombra cilíndrica. */
export function tubo(p0: V, p1: V, p2: V, w0: number, w1: number, w2: number, ponta = true): Tubo {
  const N = 20, a = mix(p0, p1, 0.72), b = mix(p1, p2, 0.28), pts: V[] = [], w: number[] = [];
  for (let i = 0; i <= N; i++) {
    const t = i / N; let p: V;
    if (t < 0.36) p = mix(p0, a, t / 0.36);
    else if (t > 0.64) p = mix(b, p2, (t - 0.64) / 0.36);
    else { const u = (t - 0.36) / 0.28; p = mix(mix(a, p1, u), mix(p1, b, u), u); }
    pts.push(p); w.push((t < 0.5 ? lerp(w0, w1, t * 2) : lerp(w1, w2, t * 2 - 1)) / 2);
  }
  const nor: V[] = pts.map((_, i) => { const q = pts[Math.max(0, i - 1)], r = pts[Math.min(N, i + 1)]; const dx = r[0] - q[0], dy = r[1] - q[1], l = Math.hypot(dx, dy) || 1; return [-dy / l, dx / l]; });
  const em = (i: number, u: number): V => [pts[i][0] + nor[i][0] * w[i] * u, pts[i][1] + nor[i][1] * w[i] * u];
  const s = (p: V) => `${n2(p[0])} ${n2(p[1])}`;
  const E: V[] = [], D: V[] = []; for (let i = 0; i <= N; i++) { E.push(em(i, 1)); D.push(em(i, -1)); }
  const d = `M${E.map(s).join('L')}` + (ponta ? `A${n2(w[N])} ${n2(w[N])} 0 0 0 ${s(D[N])}` : `L${s(D[N])}`) + `L${D.slice().reverse().map(s).join('L')}A${n2(w[0])} ${n2(w[0])} 0 0 0 ${s(E[0])}Z`;
  const banda = (k: number, lado: 1 | -1) => { const x: V[] = [], y: V[] = []; for (let i = 0; i <= N; i++) { const q = nor[i][0] * LUZ[0] + nor[i][1] * LUZ[1], sg = q >= 0 ? 1 : -1, m = Math.abs(q); x.push(em(i, sg * lado)); y.push(em(i, sg * lado * (1 - k * m))); } return `M${x.map(s).join('L')}L${y.reverse().map(s).join('L')}Z`; };
  return { d, sombra: [banda(1.25, -1), banda(0.85, -1), banda(0.5, -1)], luz: banda(0.42, 1), pts, nor, w };
}
/** IK de dois ossos. dobra=1 leva a junta para a frente (+x). */
export function ik(a: V, b: V, l1: number, l2: number, dobra = 1): V {
  const dx = b[0] - a[0], dy = b[1] - a[1]; const d = clamp(Math.hypot(dx, dy), Math.abs(l1 - l2) + 1, l1 + l2 - 0.6);
  const k = Math.acos(clamp((l1 * l1 + d * d - l2 * l2) / (2 * l1 * d), -1, 1)); const g = Math.atan2(dy, dx) - k * dobra;
  return [a[0] + Math.cos(g) * l1, a[1] + Math.sin(g) * l1];
}

export type Mao = 'relax' | 'aberta' | 'punho' | 'aponta' | 'plana' | 'palma' | 'cruzada' | 'nada';
export type Boca = 'neutra' | 'sorriso' | 'canto' | 'dentes' | 'o' | 'aberta' | 'triste' | 'grito' | 'riso';
export type Pose = {
  hx: number; hy: number; lean: number; cab: number; vira: number; olhar: V;
  bN: V; bL: V; rN: number; rL: number; pN: [number, number, number]; pL: [number, number, number];
  sob: number; sobY: number; olho: number; saia: number; mN: Mao; mL: Mao; boca: Boca; fala: number; suor: number; choro: number; aperta: number;
  frenteL: boolean; trasN: boolean; arma: number; escudo: number;
};
export const NEUTRA: Pose = { hx: 0, hy: 0, lean: 0, cab: 0, vira: 1, olhar: [0.35, 0], bN: [-9, 14], bL: [12, 12], rN: 0, rL: 0, pN: [-48, 0, 0], pL: [50, -8, 0], sob: -3, sobY: 0, olho: .88, saia: 0, mN: 'relax', mL: 'relax', boca: 'neutra', fala: 0, suor: 0, choro: 0, aperta: 0, frenteL: false, trasN: false, arma: 90, escudo: 0 };
export const pose = (p: Partial<Pose>, base: Pose = NEUTRA): Pose => ({ ...base, ...p });
/** Mistura numérica de poses. Itens discretos (mão, boca) trocam na metade. */
export function misturaPose(a: Pose, b: Pose, t: number): Pose {
  const o: Record<string, unknown> = {};
  for (const k of Object.keys(a) as (keyof Pose)[]) { const x = a[k], y = b[k];
    if (typeof x === 'number') o[k] = lerp(x, y as number, t);
    else if (Array.isArray(x)) o[k] = x.map((v, i) => lerp(v, (y as number[])[i], t));
    else o[k] = t < 0.5 ? x : y; }
  return o as Pose;
}
export type Chave = [number, Partial<Pose>, Curva?];
/** Trilha de poses de apoio: [instante, mudanças sobre a base, curva de chegada] */
export function atuar(t: number, base: Pose, chaves: Chave[]): Pose {
  const ch = chaves.map(([a, p, c]) => [a, pose(p, base), c ?? 'io'] as const);
  if (t <= ch[0][0]) return ch[0][1];
  for (let i = 1; i < ch.length; i++) if (t < ch[i][0]) return misturaPose(ch[i - 1][1], ch[i][1], ease[ch[i][2]]((t - ch[i - 1][0]) / (ch[i][0] - ch[i - 1][0])));
  return ch[ch.length - 1][1];
}
/** Respiração: mexe quadril, tronco, cabeça e braços com pequenos atrasos. */
export function respira(p: Pose, t: number, f = 1, s = 0): Pose {
  const a = Math.sin(t * 2.3 + s) * f, b = Math.sin(t * 2.3 + s - 0.7) * f;
  return { ...p, hy: p.hy + a * 2.6, lean: p.lean + b * 0.55, cab: p.cab - b * 0.7, bN: [p.bN[0] + b * 1.3, p.bN[1] + a * 1.6], bL: [p.bL[0] + a * 1.1, p.bL[1] + b * 1.5], saia: p.saia + b * 3 };
}
/** Ciclo de corrida/caminhada com pé plantado. `dist` é a distância percorrida em unidades do boneco. */
export function andar(p: Pose, dist: number, passada = 330, altura = 62, corrida = 0): Pose {
  const fase = dist / (passada * 2);
  const pe = (f: number): [number, number, number] => { f = ((f % 1) + 1) % 1; const ap = corrida ? 0.38 : 0.55;
    if (f < ap) { const u = f / ap; return [lerp(passada * ap, -passada * ap, u), 0, lerp(-10, 12, u)]; } 
    const u = (f - ap) / (1 - ap), e = ease.io(u); return [lerp(-passada * ap, passada * ap, e), -Math.sin(u * Math.PI) * altura * (corrida ? 1.7 : 1), lerp(corrida ? 60 : 34, -14, e)]; };
  const s = Math.sin(fase * 2 * Math.PI), c2 = Math.cos(fase * 4 * Math.PI);
  return { ...p, pN: pe(fase), pL: pe(fase + 0.5), hy: p.hy + (corrida ? 16 : 7) + c2 * (corrida ? 13 : 6), lean: p.lean + (corrida ? 9 : 2) + c2, cab: p.cab - (corrida ? 6 : 1), bN: [p.bN[0] - s * (corrida ? 46 : 22), p.bN[1] + (corrida ? 52 : 10)], bL: [p.bL[0] + s * (corrida ? 46 : 22), p.bL[1] + (corrida ? 52 : 10)], saia: p.saia - (corrida ? 34 : 10) };
}
