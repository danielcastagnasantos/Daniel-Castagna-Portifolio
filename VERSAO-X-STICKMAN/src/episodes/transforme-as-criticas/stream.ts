// Final cômico: o jato amarelo que vem do alto (fonte sempre fora do quadro).

import { Vec, clamp, lerp, noise1, rand, solveBallistic, v } from "../../engine/math";
import { solve, ENEMY_DIMS } from "../../rig/skeleton";
import { enemyBody, streamHitTime } from "./enemies";
import { LAYOUT, N_ENEMIES, slotTop } from "./layout";
import { T } from "./timeline";

const G = 2400;
const TF = 0.5; // tempo de voo de cada gota
export const STREAM_SOURCE = v(20, slotTop(26) - 74);
const EMIT_START = 30.58;

/** Ponto x mirado para o impacto que acontece no instante tau. */
let AIM: [number, number][] | null = null;
const aimPoints = () => {
  if (AIM) return AIM;
  const pts: [number, number][] = [[31.0, -176]];
  for (let i = 0; i < N_ENEMIES; i++) {
    const j = solve(enemyBody(i, streamHitTime(i)), ENEMY_DIMS);
    pts.push([streamHitTime(i), j.head.x]);
  }
  pts.push([T.end + 0.5, -620]);
  AIM = pts;
  return pts;
};
const aimX = (tau: number) => {
  const pts = aimPoints();
  let x = pts[pts.length - 1][1];
  for (let i = 1; i < pts.length; i++) {
    if (tau <= pts[i][0]) {
      const [t0, x0] = pts[i - 1];
      const [t1, x1] = pts[i];
      const u = clamp((tau - t0) / (t1 - t0));
      // permanece um pouco em cada cabeça e desliza para a próxima
      const s = u < 0.55 ? u * 0.25 / 0.55 : 0.25 + ((u - 0.55) / 0.45) * 0.75;
      x = lerp(x0, x1, s);
      break;
    }
  }
  return x + noise1(tau * 7, 3) * 9 + Math.sin(tau * 21) * 3;
};

const headCache = new Map<number, { x: number; y: number }[]>();
const headsAt = (t: number) => {
  const key = Math.round(t * 240);
  const c = headCache.get(key);
  if (c) return c;
  const hs = Array.from({ length: N_ENEMIES }, (_, i) => {
    const j = solve(enemyBody(i, t), ENEMY_DIMS);
    return { x: j.head.x, y: j.head.y - ENEMY_DIMS.headR + 2 };
  });
  if (headCache.size > 400) headCache.clear();
  headCache.set(key, hs);
  return hs;
};

/** Superfície atingida no x dado (cabeça de um crítico ou a plataforma). */
const surfaceAt = (x: number, t: number) => {
  let y = LAYOUT.ledgeY;
  for (const h of headsAt(t)) if (Math.abs(h.x - x) < 20) y = Math.min(y, h.y + Math.abs(h.x - x) * 0.35);
  return y;
};

const AIM_Y = LAYOUT.ledgeY - 150; // mira na altura das cabeças (trajetórias suaves)
const MAX_AGE = 0.85;

const particle = (s: number, a: number): Vec => {
  const tgt = v(aimX(s + TF), AIM_Y);
  const vel = solveBallistic(STREAM_SOURCE, tgt, TF, G);
  return v(STREAM_SOURCE.x + vel.x * a, STREAM_SOURCE.y + vel.y * a + 0.5 * G * a * a);
};

/** Pontos do jato do mais novo (fonte) ao mais velho, cortado onde atinge algo. */
const streamPoints = (t: number, n: number) => {
  const pts: Vec[] = [];
  const s0 = Math.max(EMIT_START, t - MAX_AGE);
  let hit: Vec | null = null;
  for (let i = 0; i <= n; i++) {
    const s = t - ((t - s0) * i) / n;
    const p = particle(s, t - s);
    const surf = surfaceAt(p.x, t);
    if (p.y >= surf) {
      hit = v(p.x, surf);
      pts.push(hit);
      break;
    }
    pts.push(p);
  }
  return { pts, hit };
};

export const impactAt = (tau: number): Vec | null => streamPoints(tau, 24).hit;

export const drawStream = (ctx: CanvasRenderingContext2D, t: number) => {
  if (t < EMIT_START) return;
  const { pts } = streamPoints(t, 64);
  ctx.save();
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  const path = () => {
    ctx.beginPath();
    pts.forEach((p, i) => (i === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y)));
  };
  ctx.globalCompositeOperation = "lighter";
  path();
  ctx.strokeStyle = "rgba(255,200,40,0.22)";
  ctx.lineWidth = 12;
  ctx.stroke();
  ctx.globalCompositeOperation = "source-over";
  path();
  ctx.strokeStyle = "rgba(255,214,63,0.92)";
  ctx.lineWidth = 4.2 + Math.sin(t * 40) * 0.6;
  ctx.stroke();
  path();
  ctx.strokeStyle = "rgba(255,246,190,0.7)";
  ctx.lineWidth = 1.4;
  ctx.stroke();

  // respingos
  for (let tb = Math.ceil(Math.max(EMIT_START, t - 0.42) * 100); tb <= Math.floor(t * 100); tb++) {
    const p = impactAt(tb / 100);
    if (!p) continue;
    for (let d = 0; d < 3; d++) {
      const seed = tb * 7 + d;
      const a = t - tb / 100;
      const vx = rand(seed, 1, -320, 320);
      const vy = rand(seed, 2, -520, -140);
      const x = p.x + vx * a;
      const y = p.y + vy * a + 0.5 * 2600 * a * a;
      const life = rand(seed, 3, 0.25, 0.42);
      if (a > life) continue;
      ctx.fillStyle = `rgba(255,212,70,${0.9 * (1 - a / life)})`;
      ctx.beginPath();
      ctx.arc(x, y, rand(seed, 4, 1.4, 3.4), 0, Math.PI * 2);
      ctx.fill();
    }
  }
  const p = impactAt(t);
  if (p) {
    const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, 28);
    g.addColorStop(0, "rgba(255,220,90,0.55)");
    g.addColorStop(1, "rgba(255,220,90,0)");
    ctx.globalCompositeOperation = "lighter";
    ctx.fillStyle = g;
    ctx.fillRect(p.x - 28, p.y - 28, 56, 56);
  }
  ctx.restore();
};

export const streamActive = (t: number) => t > EMIT_START + 0.3;
