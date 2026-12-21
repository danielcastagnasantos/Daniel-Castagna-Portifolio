// Partículas procedurais SEM estado: cada partícula é função de (semente, idade).
// Assim qualquer quadro pode ser renderizado isoladamente e em paralelo.

import { TAU, Vec, clamp, hash2, lerp, rand } from "../engine/math";

type Ctx = CanvasRenderingContext2D;

export type SparkOpts = {
  count: number;
  speed: [number, number];
  life: [number, number];
  angle?: [number, number]; // rad; padrão = todas as direções
  gravity?: number;
  drag?: number;
  color: string; // "r,g,b"
  width?: number;
  streak?: number; // comprimento do rastro (s)
  seed: number;
  additive?: boolean;
};

/** Faíscas com rastro (motion blur direcional embutido). */
export const sparks = (ctx: Ctx, t: number, t0: number, o: Vec, op: SparkOpts) => {
  const age0 = t - t0;
  if (age0 < 0 || age0 > op.life[1] + 0.05) return;
  const g = op.gravity ?? 900;
  const k = op.drag ?? 3;
  ctx.save();
  if (op.additive !== false) ctx.globalCompositeOperation = "lighter";
  ctx.lineCap = "round";
  for (let i = 0; i < op.count; i++) {
    const life = rand(op.seed, i * 5, op.life[0], op.life[1]);
    if (age0 > life) continue;
    const ang = op.angle ? rand(op.seed, i * 5 + 1, op.angle[0], op.angle[1]) : rand(op.seed, i * 5 + 1, 0, TAU);
    const sp = rand(op.seed, i * 5 + 2, op.speed[0], op.speed[1]);
    const vx = Math.cos(ang) * sp;
    const vy = Math.sin(ang) * sp;
    const pos = (a: number) => {
      const f = (1 - Math.exp(-k * a)) / k;
      return { x: o.x + vx * f, y: o.y + vy * f + 0.5 * g * a * a };
    };
    const p = pos(age0);
    const q = pos(Math.max(0, age0 - (op.streak ?? 0.035)));
    const fade = 1 - age0 / life;
    ctx.strokeStyle = `rgba(${op.color},${clamp(fade * 1.2)})`;
    ctx.lineWidth = (op.width ?? 2.2) * (0.5 + 0.5 * fade);
    ctx.beginPath();
    ctx.moveTo(q.x, q.y);
    ctx.lineTo(p.x + 0.01, p.y);
    ctx.stroke();
  }
  ctx.restore();
};

/** Nuvem de poeira cinza que se expande e dissipa. */
export const dust = (
  ctx: Ctx,
  t: number,
  t0: number,
  o: Vec,
  op: { count: number; spread: number; rise?: number; size: number; life: number; seed: number; color?: string; alpha?: number; dir?: number },
) => {
  const age = t - t0;
  if (age < 0 || age > op.life) return;
  ctx.save();
  for (let i = 0; i < op.count; i++) {
    const side = op.dir ?? (hash2(op.seed, i) < 0.5 ? -1 : 1);
    const sp = rand(op.seed, i + 100, 0.3, 1);
    const u = 1 - Math.exp(-4 * age / op.life);
    const x = o.x + side * op.spread * sp * u * rand(op.seed, i + 200, 0.4, 1.2);
    const y = o.y - (op.rise ?? 20) * u * rand(op.seed, i + 300, 0.2, 1.4);
    const r = op.size * (0.4 + 0.9 * u) * rand(op.seed, i + 400, 0.6, 1.3);
    const a = (op.alpha ?? 0.22) * (1 - age / op.life);
    const gr = ctx.createRadialGradient(x, y, 0, x, y, r);
    gr.addColorStop(0, `rgba(${op.color ?? "150,145,135"},${a})`);
    gr.addColorStop(1, `rgba(${op.color ?? "150,145,135"},0)`);
    ctx.fillStyle = gr;
    ctx.fillRect(x - r, y - r, r * 2, r * 2);
  }
  ctx.restore();
};

/** Onda de choque elíptica (anel no chão, perspectiva achatada). */
export const ring = (
  ctx: Ctx,
  t: number,
  t0: number,
  o: Vec,
  op: { radius: number; flat?: number; life: number; color?: string; width?: number },
) => {
  const age = t - t0;
  if (age < 0 || age > op.life) return;
  const u = age / op.life;
  const r = op.radius * (1 - Math.pow(1 - u, 3));
  ctx.save();
  ctx.globalCompositeOperation = "lighter";
  ctx.strokeStyle = `rgba(${op.color ?? "255,190,61"},${0.9 * (1 - u)})`;
  ctx.lineWidth = (op.width ?? 3) * (1 - u * 0.6);
  ctx.beginPath();
  ctx.ellipse(o.x, o.y, r, r * (op.flat ?? 0.2), 0, 0, TAU);
  ctx.stroke();
  ctx.strokeStyle = `rgba(${op.color ?? "255,190,61"},${0.35 * (1 - u)})`;
  ctx.lineWidth = (op.width ?? 3) * 3;
  ctx.stroke();
  ctx.restore();
};

/** Estrela de impacto: raios finos e núcleo branco (como nos impactos da referência). */
export const starburst = (
  ctx: Ctx,
  t: number,
  t0: number,
  o: Vec,
  op: { rays: number; len: number; life: number; seed: number; color?: string; core?: number },
) => {
  const age = t - t0;
  if (age < 0 || age > op.life) return;
  const u = age / op.life;
  ctx.save();
  ctx.globalCompositeOperation = "lighter";
  const col = op.color ?? "255,255,255";
  for (let i = 0; i < op.rays; i++) {
    const a = rand(op.seed, i, 0, TAU);
    const L = op.len * rand(op.seed, i + 50, 0.35, 1) * (0.6 + 0.6 * u);
    const r0 = L * 0.15 * u;
    ctx.strokeStyle = `rgba(${col},${(1 - u) * 0.9})`;
    ctx.lineWidth = rand(op.seed, i + 90, 0.8, 2.4) * (1 - u);
    ctx.beginPath();
    ctx.moveTo(o.x + Math.cos(a) * r0, o.y + Math.sin(a) * r0);
    ctx.lineTo(o.x + Math.cos(a) * L, o.y + Math.sin(a) * L);
    ctx.stroke();
  }
  const R = (op.core ?? op.len * 0.4) * (1 - u * 0.5);
  const gr = ctx.createRadialGradient(o.x, o.y, 0, o.x, o.y, R);
  gr.addColorStop(0, `rgba(255,255,255,${1 - u})`);
  gr.addColorStop(0.25, `rgba(${col},${0.6 * (1 - u)})`);
  gr.addColorStop(1, `rgba(${col},0)`);
  ctx.fillStyle = gr;
  ctx.fillRect(o.x - R, o.y - R, R * 2, R * 2);
  ctx.restore();
};

export const glow = (ctx: Ctx, o: Vec, r: number, color: string, a: number) => {
  if (a <= 0.002 || r <= 0) return;
  ctx.save();
  ctx.globalCompositeOperation = "lighter";
  const gr = ctx.createRadialGradient(o.x, o.y, 0, o.x, o.y, r);
  gr.addColorStop(0, `rgba(${color},${clamp(a)})`);
  gr.addColorStop(0.4, `rgba(${color},${clamp(a) * 0.35})`);
  gr.addColorStop(1, `rgba(${color},0)`);
  ctx.fillStyle = gr;
  ctx.fillRect(o.x - r, o.y - r, r * 2, r * 2);
  ctx.restore();
};

/** Linhas de velocidade atrás de um objeto rápido. */
export const speedLines = (ctx: Ctx, o: Vec, vel: Vec, size: number, seed: number, a = 0.35) => {
  const sp = Math.hypot(vel.x, vel.y);
  if (sp < 400) return;
  const dx = -vel.x / sp;
  const dy = -vel.y / sp;
  const L = Math.min(260, sp * 0.12);
  ctx.save();
  ctx.lineCap = "round";
  for (let i = 0; i < 6; i++) {
    const off = rand(seed, i, -size, size);
    const px = o.x + -dy * off;
    const py = o.y + dx * off;
    const l = L * rand(seed, i + 9, 0.4, 1);
    const s0 = size * 0.6;
    const gr = ctx.createLinearGradient(px + dx * s0, py + dy * s0, px + dx * (s0 + l), py + dy * (s0 + l));
    gr.addColorStop(0, `rgba(230,230,230,${a})`);
    gr.addColorStop(1, "rgba(230,230,230,0)");
    ctx.strokeStyle = gr;
    ctx.lineWidth = rand(seed, i + 20, 0.8, 2);
    ctx.beginPath();
    ctx.moveTo(px + dx * s0, py + dy * s0);
    ctx.lineTo(px + dx * (s0 + l), py + dy * (s0 + l));
    ctx.stroke();
  }
  ctx.restore();
};

/** Pedra irregular (polígono com semente). */
export const rock = (ctx: Ctx, o: Vec, r: number, rot: number, seed: number, alpha = 1, lit = 0) => {
  const n = 6 + Math.floor(hash2(seed, 1) * 3);
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.translate(o.x, o.y);
  ctx.rotate(rot);
  ctx.beginPath();
  for (let i = 0; i < n; i++) {
    const a = (i / n) * TAU + rand(seed, i, -0.25, 0.25);
    const rr = r * rand(seed, i + 30, 0.7, 1.15);
    const x = Math.cos(a) * rr;
    const y = Math.sin(a) * rr * 0.85;
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.closePath();
  const g = ctx.createLinearGradient(-r, -r, r, r);
  g.addColorStop(0, lit > 0 ? `rgb(${lerp(46, 120, lit)},${lerp(44, 90, lit)},${lerp(40, 40, lit)})` : "#2e2c29");
  g.addColorStop(1, "#0b0b0a");
  ctx.fillStyle = g;
  ctx.fill();
  ctx.lineWidth = 1.3;
  ctx.strokeStyle = "#575552";
  ctx.stroke();
  ctx.restore();
};
