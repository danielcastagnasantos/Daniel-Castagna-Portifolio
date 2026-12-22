// Anúncio "A flecha" — quadro inteiro desenhado em canvas a partir do tempo.
// Estética de holograma verde: stickman neon, piso em grade, partículas.

import { TAU, Vec, add, clamp, ease, hash2, lerp, rand, v } from "../../engine/math";
import { drawStickman, StickStyle } from "../../rig/draw";
import { POSES, FACES } from "../../rig/poses";
import { Body, Dims, Face, HERO_DIMS as BASE_DIMS, Pose, lerpFace, lerpPose, solve } from "../../rig/skeleton";

const HERO_DIMS: Dims = { ...BASE_DIMS, headR: 17, limbW: 11, torsoW: 13 };
import { sparks } from "../../world/particles";
import { S, wend, wt } from "./timing";

type Ctx = CanvasRenderingContext2D;
const W = 1080;
const H = 1920;

const G = {
  core: "#b8ff5c",
  neon: "#7dff3a",
  mid: "#43d11f",
  deep: "#0f3a07",
  rgb: "125,255,58",
  rgbHot: "214,255,150",
};

const HOLO: StickStyle = {
  limb: "#a9ff6c",
  limbFar: "#4cbd2c",
  highlight: "#efffdf",
  headLight: "#e2ffcc",
  headDark: "#5fd23a",
  outline: "rgba(8,40,4,0.55)",
  enemyEyes: false,
  core: false,
};
const DIM: StickStyle = { ...HOLO, limb: "#5fbf3d", limbFar: "#2f7f1f", highlight: "#a8f084", headLight: "#9fe07c", headDark: "#2f8a1c" };

// --------------------------------------------------------------- helpers ---
const p01 = (t: number, a: number, b: number, e: (x: number) => number = ease.inOutCubic) => e(clamp((t - a) / (b - a)));
const win = (t: number, a: number, b: number, fi = 0.15, fo = 0.15) => Math.min(clamp((t - a) / fi), clamp((b - t) / fo));
const snapK = (t: number, t0: number, k = 16, z = 0.42) => {
  if (t <= t0) return 0;
  const a = t - t0;
  return 1 - Math.exp(-z * k * a) * Math.cos(k * Math.sqrt(1 - z * z) * a);
};

type Key = [number, Pose, Face?];
/** trilha de poses: mistura suave entre chaves no tempo */
const track = (keys: Key[], t: number, blend = 0.28): { pose: Pose; face: Face } => {
  let i = 0;
  while (i < keys.length - 1 && t >= keys[i + 1][0]) i++;
  const cur = keys[i];
  const prev = keys[Math.max(0, i - 1)];
  const u = i === 0 ? 1 : ease.inOutCubic(clamp((t - cur[0]) / blend));
  return {
    pose: lerpPose(prev[1], cur[1], u),
    face: lerpFace(prev[2] ?? FACES.neutral, cur[2] ?? FACES.neutral, u),
  };
};

const P = (lean: number, curve: number, head: number, fN: Vec, fF: Vec, hN: Vec, hF: Vec, extra: Partial<Pose> = {}): Pose => ({
  lean, curve, head, footN: fN, footF: fF, handN: hN, handF: hF, ...extra,
});
const X = {
  slump: P(0.22, -3, 0.65, v(6, 77), v(-8, 77), v(4, 22), v(-6, 20)),
  hideFace: P(0.2, -2, 0.45, v(7, 77), v(-9, 77), v(20, -96), v(14, -90), { elbowN: -1, elbowF: -1 }),
  talk1: P(0.04, 2, 0.05, v(7, 77), v(-9, 77), v(40, -30), v(-6, 4), { elbowN: 1 }),
  talk2: P(0.04, 2, 0.0, v(7, 77), v(-9, 77), v(46, -10), v(30, -24), { elbowN: 1, elbowF: 1 }),
  listen: P(0.06, 1, 0.12, v(6, 77), v(-8, 77), v(6, 10), v(-6, 8)),
  crouch: P(0.35, -6, -0.35, v(22, 30), v(-16, 32), v(30, -6), v(-20, -4), { elbowN: 1, elbowF: 1 }),
  deep: P(0.5, -8, -0.45, v(24, 20), v(-18, 22), v(34, 6), v(-24, 8), { elbowN: 1, elbowF: 1 }),
  launch: P(-0.05, 5, -0.4, v(4, 84), v(-8, 82), v(10, -128), v(-4, -124)),
  pointUp: P(-0.04, 4, -0.45, v(7, 77), v(-9, 77), v(14, -130), v(-12, -6)),
};

const walkPose = (ph: number, lean: number, stride = 20): Pose => {
  const c = Math.cos(ph);
  const s = Math.sin(ph);
  return P(lean, -1, 0.05,
    v(stride * c - 6, 77 - Math.max(0, s) * 15),
    v(-stride * c - 6, 77 - Math.max(0, -s) * 15),
    v(-16 * c + 14, -2 - 10 * Math.abs(c)),
    v(16 * c + 4, 0),
    { elbowN: 1, elbowF: 1 });
};

const body = (pos: Vec, scale: number, facing: number, pose: Pose, face: Face, extra: Partial<Body> = {}): Body => ({
  pos, scale, facing, rot: 0, pose, face, ...extra,
});
const footY = (floor: number, scale: number) => floor - 77 * scale;

/** stickman holográfico com brilho */
const holo = (ctx: Ctx, b: Body, t: number, style = HOLO, glow = 1) => {
  const s = b.scale ?? 1;
  ctx.save();
  ctx.shadowColor = `rgba(${G.rgb},${0.85 * glow})`;
  ctx.shadowBlur = 16 * s;
  drawStickman(ctx, b, HERO_DIMS, style, t, 3);
  ctx.restore();
  // segunda passada aditiva suave: "volume" de luz
  ctx.save();
  ctx.globalCompositeOperation = "lighter";
  ctx.filter = `blur(${6 * s}px)`;
  drawStickman(ctx, { ...b, alpha: (b.alpha ?? 1) * 0.28 * glow }, HERO_DIMS, style, t, 3);
  ctx.restore();
};

const radial = (ctx: Ctx, o: Vec, r: number, rgb: string, a: number) => {
  if (a <= 0.003 || r <= 0) return;
  ctx.save();
  ctx.globalCompositeOperation = "lighter";
  const g = ctx.createRadialGradient(o.x, o.y, 0, o.x, o.y, r);
  g.addColorStop(0, `rgba(${rgb},${clamp(a)})`);
  g.addColorStop(0.35, `rgba(${rgb},${clamp(a) * 0.35})`);
  g.addColorStop(1, `rgba(${rgb},0)`);
  ctx.fillStyle = g;
  ctx.fillRect(o.x - r, o.y - r, 2 * r, 2 * r);
  ctx.restore();
};

const neonStroke = (ctx: Ctx, draw: () => void, w: number, a = 1, color = G.neon) => {
  ctx.save();
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  ctx.globalAlpha = a;
  ctx.shadowColor = `rgba(${G.rgb},0.9)`;
  ctx.shadowBlur = w * 2.4;
  ctx.strokeStyle = color;
  ctx.lineWidth = w;
  draw();
  ctx.stroke();
  ctx.shadowBlur = 0;
  ctx.strokeStyle = "rgba(240,255,225,0.85)";
  ctx.lineWidth = Math.max(1.5, w * 0.32);
  draw();
  ctx.stroke();
  ctx.restore();
};

const neonText = (ctx: Ctx, text: string, x: number, y: number, size: number, a = 1, font = "Anton") => {
  if (a <= 0.003) return;
  ctx.save();
  ctx.globalAlpha = a;
  ctx.font = `${size}px ${font}, Impact, sans-serif`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.shadowColor = `rgba(${G.rgb},0.95)`;
  ctx.shadowBlur = size * 0.35;
  ctx.fillStyle = G.neon;
  ctx.fillText(text, x, y);
  ctx.shadowBlur = size * 0.08;
  ctx.fillStyle = "#e9ffd8";
  ctx.fillText(text, x, y);
  ctx.restore();
};

// ------------------------------------------------------------- ambiente ---
type GridOpts = { horizon: number; scroll?: number; a?: number; ripple?: { x: number; t: number } | null; t: number; fy?: number };
/** piso em grade com perspectiva (linhas convergindo no horizonte) */
const grid = (ctx: Ctx, o: GridOpts) => {
  const { horizon, t } = o;
  const a = o.a ?? 1;
  const fy = o.fy ?? 900; // "altura da câmera" em px
  const F = fy;
  const zAt = (y: number) => fy / (y - horizon);
  const rip = (x: number, y: number) => {
    if (!o.ripple) return 0;
    const age = t - o.ripple.t;
    if (age < 0 || age > 1.6) return 0;
    const d = Math.hypot((x - o.ripple.x) * 0.5, (y - H * 0.88) * 1.4);
    const front = age * 900;
    return 26 * Math.exp(-age * 2.2) * Math.exp(-Math.pow((d - front) / 90, 2)) * Math.sin((d - front) / 30);
  };
  ctx.save();
  const g = ctx.createLinearGradient(0, horizon, 0, H);
  g.addColorStop(0, `rgba(${G.rgb},0)`);
  g.addColorStop(0.12, `rgba(${G.rgb},${0.22 * a})`);
  g.addColorStop(1, `rgba(${G.rgb},${0.75 * a})`);
  ctx.strokeStyle = g;
  ctx.lineWidth = 2;
  ctx.shadowColor = `rgba(${G.rgb},${0.6 * a})`;
  ctx.shadowBlur = 8;
  // horizontais
  const step = 0.55;
  const scroll = ((o.scroll ?? 0) % step + step) % step;
  for (let k = 0; k < 40; k++) {
    const z = 0.6 + k * step - scroll;
    if (z <= 0.35) continue;
    const y = horizon + fy / z;
    if (y > H + 40) continue;
    if (z > 22) break;
    ctx.beginPath();
    for (let i = 0; i <= 24; i++) {
      const x = -60 + (i / 24) * (W + 120);
      const yy = y + rip(x, y);
      if (i === 0) ctx.moveTo(x, yy);
      else ctx.lineTo(x, yy);
    }
    ctx.stroke();
  }
  // verticais
  for (let i = -16; i <= 16; i++) {
    const xw = i * step;
    ctx.beginPath();
    for (let s = 0; s <= 20; s++) {
      const y = lerp(H + 20, horizon + 6, Math.pow(s / 20, 0.6));
      const z = zAt(y);
      const x = W / 2 + (F * xw) / z;
      const yy = y + rip(x, y);
      if (s === 0) ctx.moveTo(x, yy);
      else ctx.lineTo(x, yy);
    }
    ctx.stroke();
  }
  ctx.restore();
  // brilho do horizonte
  radial(ctx, v(W / 2, horizon), 700, G.rgb, 0.1 * a);
};

/** partículas verdes flutuando (poeira de holograma) */
const motes = (ctx: Ctx, t: number, n = 70, speed = 1, a = 1) => {
  ctx.save();
  ctx.globalCompositeOperation = "lighter";
  for (let i = 0; i < n; i++) {
    const sp = rand(11, i, 12, 46) * speed;
    const x = (rand(12, i, 0, W) + Math.sin(t * 0.4 + i) * 18 + W) % W;
    const y = (((rand(13, i, 0, H) - t * sp) % H) + H) % H;
    const r = rand(14, i, 0.8, 3.2);
    const tw = 0.35 + 0.65 * (0.5 + 0.5 * Math.sin(t * rand(15, i, 1, 4) + i));
    ctx.fillStyle = `rgba(${i % 5 === 0 ? G.rgbHot : G.rgb},${0.55 * tw * a})`;
    ctx.fillRect(x, y, r, r);
  }
  ctx.restore();
};

/** estrelas que esticam em riscos com a velocidade vertical */
const starfield = (ctx: Ctx, t: number, vel: number, a = 1) => {
  ctx.save();
  ctx.globalCompositeOperation = "lighter";
  ctx.lineCap = "round";
  for (let i = 0; i < 120; i++) {
    const x = rand(21, i, 0, W);
    const base = rand(22, i, 0, H);
    const depth = rand(23, i, 0.3, 1);
    const y = (((base + t * vel * depth * 0.25) % (H + 200)) + H + 200) % (H + 200) - 100;
    const len = Math.max(2, Math.abs(vel) * depth * 0.05);
    ctx.strokeStyle = `rgba(${i % 4 ? G.rgb : G.rgbHot},${(0.25 + 0.5 * depth) * a})`;
    ctx.lineWidth = 1.2 + depth * 1.6;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x, y - Math.sign(vel || 1) * len);
    ctx.stroke();
  }
  ctx.restore();
};

/** elásticos de luz presos na cintura, ancorados fora do quadro */
const bands = (ctx: Ctx, from: Vec[], to: Vec, t: number, ext: number, tension: number, a = 1) => {
  if (ext <= 0) return;
  for (let k = 0; k < from.length; k++) {
    const A = from[k];
    const B = v(lerp(A.x, to.x, ext), lerp(A.y, to.y + (k - 0.5) * 10, ext));
    const sag = (1 - tension) * 60 + Math.sin(t * 23 + k * 2) * 6 * tension;
    const mid = v((A.x + B.x) / 2, (A.y + B.y) / 2 + sag);
    neonStroke(ctx, () => {
      ctx.beginPath();
      ctx.moveTo(A.x, A.y);
      ctx.quadraticCurveTo(mid.x, mid.y, B.x, B.y);
    }, 9 - 3 * tension, a);
  }
  radial(ctx, to, 70, G.rgb, 0.4 * ext * a);
};

// --------------------------------------------------------------- objetos ---
type BowState = { cx: number; cy: number; R: number; pull: number; release: number | null; t: number; a?: number };
/** arco gigante apontado para cima; retorna o ponto do encaixe (nock) */
const bow = (ctx: Ctx, b: BowState): Vec => {
  const { cx, cy, R } = b;
  const a = b.a ?? 1;
  const flex = b.pull;
  const tipY = cy + R * (0.26 + 0.1 * flex);
  const tipX = R * (1 - 0.07 * flex);
  const L = v(cx - tipX, tipY);
  const Rr = v(cx + tipX, tipY);
  neonStroke(ctx, () => {
    ctx.beginPath();
    ctx.moveTo(L.x, L.y);
    ctx.bezierCurveTo(cx - R * 0.78, cy - R * 0.05, cx - R * 0.3, cy - R * 0.12, cx, cy - R * 0.1);
    ctx.bezierCurveTo(cx + R * 0.3, cy - R * 0.12, cx + R * 0.78, cy - R * 0.05, Rr.x, Rr.y);
  }, 20, a);
  // empunhadura
  neonStroke(ctx, () => {
    ctx.beginPath();
    ctx.moveTo(cx - 34, cy - R * 0.1 + 4);
    ctx.lineTo(cx + 34, cy - R * 0.1 + 4);
  }, 30, a);
  // corda
  let nockY = tipY + flex * R * 0.78;
  if (b.release !== null) {
    const u = b.t - b.release;
    nockY = tipY + R * 0.78 * b.pull * Math.exp(-9 * u) * Math.cos(46 * u);
  }
  const nock = v(cx, nockY);
  neonStroke(ctx, () => {
    ctx.beginPath();
    ctx.moveTo(L.x, L.y);
    ctx.lineTo(nock.x, nock.y);
    ctx.lineTo(Rr.x, Rr.y);
  }, 6, a, G.core);
  return nock;
};

const arrow = (ctx: Ctx, tail: Vec, len: number, a = 1) => {
  const tip = v(tail.x, tail.y - len);
  neonStroke(ctx, () => {
    ctx.beginPath();
    ctx.moveTo(tail.x, tail.y);
    ctx.lineTo(tip.x, tip.y + 40);
  }, 10, a);
  // ponta
  ctx.save();
  ctx.globalAlpha = a;
  ctx.shadowColor = `rgba(${G.rgb},1)`;
  ctx.shadowBlur = 30;
  ctx.fillStyle = "#dfffc4";
  ctx.beginPath();
  ctx.moveTo(tip.x, tip.y - 10);
  ctx.lineTo(tip.x - 30, tip.y + 58);
  ctx.lineTo(tip.x, tip.y + 44);
  ctx.lineTo(tip.x + 30, tip.y + 58);
  ctx.closePath();
  ctx.fill();
  // penas
  ctx.fillStyle = G.neon;
  for (const sx of [-1, 1]) {
    ctx.beginPath();
    ctx.moveTo(tail.x, tail.y - 8);
    ctx.lineTo(tail.x + sx * 30, tail.y + 18);
    ctx.lineTo(tail.x + sx * 30, tail.y - 46);
    ctx.lineTo(tail.x, tail.y - 76);
    ctx.closePath();
    ctx.fill();
  }
  ctx.restore();
};

const roundRect = (ctx: Ctx, x: number, y: number, w: number, h: number, r: number) => {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
};

const panel = (ctx: Ctx, x: number, y: number, w: number, h: number, a: number, r = 26) => {
  ctx.save();
  ctx.globalAlpha = a;
  roundRect(ctx, x, y, w, h, r);
  const g = ctx.createLinearGradient(0, y, 0, y + h);
  g.addColorStop(0, "rgba(40,110,20,0.30)");
  g.addColorStop(1, "rgba(10,40,5,0.22)");
  ctx.fillStyle = g;
  ctx.fill();
  ctx.restore();
  neonStroke(ctx, () => roundRect(ctx, x, y, w, h, r), 5, a);
};

const bulb = (ctx: Ctx, c: Vec, s: number, on: number, t: number) => {
  if (s <= 0.01) return;
  radial(ctx, c, 260 * s, G.rgbHot, 0.55 * on);
  neonStroke(ctx, () => {
    ctx.beginPath();
    ctx.arc(c.x, c.y, 62 * s, Math.PI * 0.78, Math.PI * 2.22);
    ctx.lineTo(c.x + 24 * s, c.y + 82 * s);
    ctx.lineTo(c.x - 24 * s, c.y + 82 * s);
    ctx.closePath();
  }, 7 * s, 0.5 + 0.5 * on);
  neonStroke(ctx, () => {
    ctx.beginPath();
    for (const dy of [96, 110]) {
      ctx.moveTo(c.x - 22 * s, c.y + dy * s);
      ctx.lineTo(c.x + 22 * s, c.y + dy * s);
    }
    ctx.moveTo(c.x - 16 * s, c.y + 20 * s);
    ctx.lineTo(c.x - 6 * s, c.y - 6 * s);
    ctx.lineTo(c.x + 6 * s, c.y + 14 * s);
    ctx.lineTo(c.x + 16 * s, c.y - 6 * s);
  }, 5 * s, 0.4 + 0.6 * on);
  // raios
  if (on > 0.05) {
    for (let i = 0; i < 8; i++) {
      const ang = -Math.PI / 2 + (i - 3.5) * 0.36;
      const r0 = 92 * s + 6 * Math.sin(t * 9 + i);
      neonStroke(ctx, () => {
        ctx.beginPath();
        ctx.moveTo(c.x + Math.cos(ang) * r0, c.y + Math.sin(ang) * r0);
        ctx.lineTo(c.x + Math.cos(ang) * (r0 + 34 * s), c.y + Math.sin(ang) * (r0 + 34 * s));
      }, 5 * s, on);
    }
  }
};

const camHolo = (ctx: Ctx, x: number, y: number, s: number, a: number, t: number, floor: number) => {
  if (a <= 0.01) return;
  // corpo
  panel(ctx, x - 140 * s, y - 85 * s, 250 * s, 170 * s, a, 20 * s);
  // lente
  neonStroke(ctx, () => {
    ctx.beginPath();
    ctx.moveTo(x + 110 * s, y - 50 * s);
    ctx.lineTo(x + 190 * s, y - 70 * s);
    ctx.lineTo(x + 190 * s, y + 70 * s);
    ctx.lineTo(x + 110 * s, y + 50 * s);
    ctx.closePath();
  }, 5, a);
  // visor
  neonStroke(ctx, () => roundRect(ctx, x - 90 * s, y - 130 * s, 110 * s, 45 * s, 10 * s), 4, a);
  // tripé
  neonStroke(ctx, () => {
    ctx.beginPath();
    ctx.moveTo(x - 15 * s, y + 85 * s);
    ctx.lineTo(x - 110 * s, floor);
    ctx.moveTo(x - 15 * s, y + 85 * s);
    ctx.lineTo(x + 80 * s, floor);
    ctx.moveTo(x - 15 * s, y + 85 * s);
    ctx.lineTo(x - 15 * s, floor - 20);
  }, 5, a * 0.8);
  // REC
  const blink = Math.sin(t * 6.5) > -0.2 ? 1 : 0.25;
  ctx.save();
  ctx.globalAlpha = a * blink;
  ctx.shadowColor = "rgba(255,60,60,1)";
  ctx.shadowBlur = 24;
  ctx.fillStyle = "#ff4a4a";
  ctx.beginPath();
  ctx.arc(x - 95 * s, y - 40 * s, 13 * s, 0, TAU);
  ctx.fill();
  ctx.font = `${34 * s}px Anton, Impact, sans-serif`;
  ctx.textBaseline = "middle";
  ctx.fillText("REC", x - 72 * s, y - 39 * s);
  ctx.restore();
};

/** ondas de choque em anel (no plano do piso) */
const shock = (ctx: Ctx, c: Vec, t: number, t0: number, maxR = 520, flat = 0.28) => {
  const u = t - t0;
  if (u < 0 || u > 0.9) return;
  const r = maxR * ease.outCubic(u / 0.9);
  neonStroke(ctx, () => {
    ctx.beginPath();
    ctx.ellipse(c.x, c.y, r, r * flat, 0, 0, TAU);
  }, 10 * (1 - u / 0.9) + 1, 1 - u / 0.9);
};

const platform = (ctx: Ctx, c: Vec, a: number, t: number) => {
  for (const [r, w, al] of [[300, 6, 1], [230, 3, 0.6], [370, 2, 0.35]] as [number, number, number][]) {
    neonStroke(ctx, () => {
      ctx.beginPath();
      ctx.ellipse(c.x, c.y, r, r * 0.22, 0, 0, TAU);
    }, w, a * al);
  }
  // marcações girando
  for (let i = 0; i < 24; i++) {
    const ang = (i / 24) * TAU + t * 0.4;
    const x0 = c.x + Math.cos(ang) * 300;
    const y0 = c.y + Math.sin(ang) * 66;
    const x1 = c.x + Math.cos(ang) * (i % 6 ? 280 : 255);
    const y1 = c.y + Math.sin(ang) * (i % 6 ? 61.6 : 56);
    neonStroke(ctx, () => {
      ctx.beginPath();
      ctx.moveTo(x0, y0);
      ctx.lineTo(x1, y1);
    }, 3, a * 0.8);
  }
  radial(ctx, c, 380, G.rgb, 0.22 * a);
};

const MONTHS = ["JAN", "FEV", "MAR", "ABR", "MAI", "JUN", "JUL", "AGO", "SET", "OUT", "NOV", "DEZ"];

// ---------------------------------------------------------------- cenas ---
const sceneBow = (ctx: Ctx, t: number) => {
  grid(ctx, { horizon: 1280, t, a: 0.6, scroll: t * 0.15 });
  motes(ctx, t, 60, 1, 0.8);
  const build = p01(t, 0, 0.6, ease.outCubic);
  const pull = p01(t, wt(5) - 0.05, S.release - 0.05, ease.inOutSine) * 0.95 + 0.05 * Math.sin(t * 2) * 0;
  const released = t >= S.release;
  const tremble = !released && t > wt(8) ? Math.sin(t * 61) * 2.2 : 0;
  ctx.save();
  ctx.translate(tremble, 0);
  ctx.globalAlpha = 1;
  const cy = lerp(560, 520, build);
  const nock = bow(ctx, { cx: 540, cy, R: 360, pull: released ? pull : pull, release: released ? S.release : null, t, a: build });
  // energia acumulando no encaixe
  radial(ctx, released ? v(540, nock.y) : nock, 160 + 80 * pull, G.rgbHot, released ? 0 : 0.25 + 0.5 * pull);
  if (!released) {
    arrow(ctx, nock, 740, build);
  } else {
    const u = t - S.release;
    const y = nock.y - 7000 * u;
    const tail = v(540, Math.max(-2000, y));
    // rastro
    ctx.save();
    ctx.globalCompositeOperation = "lighter";
    const tg = ctx.createLinearGradient(0, tail.y, 0, tail.y + 1400);
    tg.addColorStop(0, `rgba(${G.rgbHot},0.9)`);
    tg.addColorStop(1, `rgba(${G.rgb},0)`);
    ctx.fillStyle = tg;
    ctx.fillRect(540 - 16, tail.y, 32, 1400);
    ctx.restore();
    arrow(ctx, tail, 740, 1);
    radial(ctx, v(540, 800), 900, G.rgbHot, 0.7 * Math.exp(-u * 8));
    sparks(ctx, t, S.release, v(540, 800), { count: 40, speed: [500, 1700], life: [0.3, 0.7], color: G.rgbHot, seed: 4, gravity: 300, width: 3 });
  }
  ctx.restore();
};

const sceneVoce = (ctx: Ctx, t: number) => {
  motes(ctx, t, 40, 0.6, 0.5);
};

/** S3 e S7/S8 compartilham o enquadramento: herói de frente para a esquerda, elásticos à direita */
const ANCH = [v(1240, 1330), v(1240, 1520)];

const scenePulled = (ctx: Ctx, t: number) => {
  const u = t - S.pulled;
  grid(ctx, { horizon: 1180, t, scroll: -u * 1.6, a: 0.9 });
  motes(ctx, t, 50, 1, 0.7);
  const sc = 3.0;
  const floor = 1800;
  const ph = u * 7.5;
  const x = 520 + 30 * Math.sin(u * 2.2) + p01(t, S.pulled, S.pulled + 0.4) * 0;
  const pose = walkPose(ph, 0.42, 22);
  const b = body(v(x, footY(floor, sc) + Math.abs(Math.sin(ph)) * -6), sc, -1, pose, FACES.strain);
  const j = solve(b, HERO_DIMS);
  bands(ctx, ANCH, j.pelvis, t, p01(t, S.pulled, S.pulled + 0.18, ease.outCubic), 1);
  holo(ctx, b, t);
};

const sceneMonths = (ctx: Ctx, t: number) => {
  grid(ctx, { horizon: 1260, t, a: 0.85 });
  motes(ctx, t, 60, 1, 0.8);
  const sc = 3.0;
  const floor = 1800;
  const tr = track([
    [S.months, POSES.stand, FACES.neutral],
    [wt(25) - 0.1, POSES.victory, FACES.smile],
    [wt(31) - 0.1, POSES.lookUp, FACES.surprised],
    [S.passaram, X.slump, FACES.hurt],
  ], t);
  const b = body(v(540, footY(floor, sc)), sc, 0.55, tr.pose, tr.face);
  const j = solve(b, HERO_DIMS);
  const center = v(540, j.chest.y + 30);
  // calendário passando
  const flipEnd = wt(31) - 0.05;
  if (t < flipEnd + 0.3) {
    const k = (t - S.months) / 0.36;
    const idx = Math.max(0, Math.floor(k));
    const fr = k - Math.floor(k);
    const flip = fr < 0.18 ? ease.outCubic(fr / 0.18) : 1;
    const a = win(t, S.months, flipEnd + 0.3, 0.2, 0.3);
    ctx.save();
    ctx.translate(540, 520);
    ctx.scale(1, flip);
    neonText(ctx, MONTHS[idx % 12], 0, 0, 280, a);
    ctx.restore();
    panel(ctx, 540 - 260, 520 - 210, 520, 420, a * 0.5, 30);
  }
  // anel de meses
  const ringA = p01(t, wt(31) - 0.1, wt(31) + 0.35, ease.outCubic);
  const burst = p01(t, S.passaram, S.passaram + 0.9, ease.outCubic);
  const items = MONTHS.map((m, i) => {
    const ang = (i / 12) * TAU + (t - wt(31)) * 2.4;
    const R = 430 * (0.6 + 0.4 * ringA) + burst * 500;
    return { m, i, x: center.x + Math.cos(ang) * R, y: center.y - 40 + Math.sin(ang) * R * 0.3 - burst * 200, d: Math.sin(ang) };
  });
  const ringAlpha = ringA * (1 - burst);
  const drawRing = (front: boolean) => {
    if (ringAlpha <= 0.01) return;
    for (const it of items) {
      if (it.d > 0 !== front) continue;
      neonText(ctx, it.m, it.x, it.y, 74 * (0.75 + 0.3 * it.d), ringAlpha * (0.5 + 0.5 * (it.d + 1) / 2));
    }
  };
  drawRing(false);
  holo(ctx, b, t);
  drawRing(true);
  for (const it of items) sparks(ctx, t, S.passaram + 0.05, v(it.x, it.y), { count: 10, speed: [80, 420], life: [0.4, 1], color: G.rgb, seed: 40 + it.i, gravity: -60, width: 2.4 });
};

const sceneDraft = (ctx: Ctx, t: number) => {
  grid(ctx, { horizon: 1300, t, a: 0.7 });
  motes(ctx, t, 50, 1, 0.7);
  const a = p01(t, S.draft, S.draft + 0.35, ease.outCubic);
  const stampT = wt(40);
  const glitch = t > stampT + 0.5 ? (hash2(Math.floor(t * 20), 7) > 0.8 ? 0.4 : 1) : 1;
  const px = 200;
  const py = 150;
  const pw = 680;
  const ph = 760;
  ctx.save();
  ctx.translate(540, py + ph / 2);
  ctx.scale(lerp(0.9, 1, a), lerp(0.9, 1, a));
  ctx.translate(-540, -(py + ph / 2));
  const pa = a * glitch * (t > stampT + 0.5 ? 0.75 : 1);
  panel(ctx, px, py, pw, ph, pa);
  // barra de título
  ctx.save();
  ctx.globalAlpha = pa;
  ctx.fillStyle = "rgba(125,255,58,0.18)";
  ctx.fillRect(px + 3, py + 3, pw - 6, 70);
  for (let i = 0; i < 3; i++) {
    ctx.beginPath();
    ctx.arc(px + 40 + i * 34, py + 38, 10, 0, TAU);
    ctx.fillStyle = G.neon;
    ctx.fill();
  }
  ctx.font = "34px 'JetBrains Mono', monospace";
  ctx.fillStyle = "#dfffc8";
  ctx.textBaseline = "middle";
  ctx.fillText("roteiro_canal.txt", px + 160, py + 38);
  // linhas digitadas
  const lines = ["# meu canal", "gancho: ...", "roteiro:", "", "", "", "", "(termino depois)"];
  const typed = (t - S.draft - 0.2) * 34;
  let used = 0;
  ctx.font = "40px 'JetBrains Mono', monospace";
  for (let i = 0; i < lines.length; i++) {
    const y = py + 140 + i * 82;
    const txt = lines[i];
    if (txt) {
      const n = clamp(Math.floor(typed - used), 0, txt.length);
      ctx.fillStyle = i === 7 ? "rgba(223,255,200,0.55)" : "#dfffc8";
      ctx.fillText(txt.slice(0, n), px + 50, y);
      used += txt.length;
    } else {
      const wv = rand(5, i, 0.35, 0.85) * (pw - 100) * clamp((typed - used) / 8);
      ctx.fillStyle = "rgba(125,255,58,0.18)";
      roundRect(ctx, px + 50, y - 14, Math.max(0, wv), 28, 10);
      ctx.fill();
      used += 8;
    }
  }
  // cursor piscando
  if (Math.sin(t * 9) > 0) {
    ctx.fillStyle = G.core;
    ctx.fillRect(px + 50 + 210, py + 140 + 2 * 82 - 24, 20, 48);
  }
  ctx.restore();
  // carimbo RASCUNHO
  const sk = snapK(t, stampT, 22, 0.5);
  if (t >= stampT) {
    ctx.save();
    ctx.translate(540, py + ph * 0.62);
    ctx.rotate(-0.22);
    const s = lerp(2.2, 1, clamp(sk));
    ctx.scale(s, s);
    ctx.globalAlpha = clamp((t - stampT) / 0.06);
    ctx.shadowColor = "rgba(214,255,90,1)";
    ctx.shadowBlur = 30;
    ctx.strokeStyle = "#e1ff5a";
    ctx.lineWidth = 12;
    roundRect(ctx, -300, -95, 600, 190, 20);
    ctx.stroke();
    ctx.font = "150px Anton, Impact, sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillStyle = "#e1ff5a";
    ctx.fillText("RASCUNHO", 0, 6);
    ctx.restore();
  }
  ctx.restore();
  // herói pequeno olhando o painel
  const sc = 2.4;
  const floor = 1820;
  const tr = track([
    [S.draft, POSES.lookUp, FACES.neutral],
    [stampT + 0.05, POSES.facepalm, FACES.hurt],
  ], t, 0.22);
  const b = body(v(850, footY(floor, sc)), sc, -1, tr.pose, tr.face, { look: v(540, 500) });
  holo(ctx, b, t);
};

const sceneIdea = (ctx: Ctx, t: number) => {
  grid(ctx, { horizon: 1250, t, a: 0.8 });
  motes(ctx, t, 60, 1, 0.8);
  const crowdA = p01(t, wt(47) - 0.1, wt(48), ease.outCubic);
  // multidão no fundo
  for (let i = 0; i < 14; i++) {
    if (crowdA <= 0.01) break;
    const x = 60 + i * 74 + rand(31, i, -20, 20);
    const sc = rand(32, i, 0.55, 0.75);
    const appear = clamp(crowdA * 1.6 - (i % 7) * 0.08);
    const b = body(v(x, footY(1340, sc)), sc, i < 7 ? 1 : -1, X.listen, FACES.neutral, { alpha: 0.45 * appear });
    drawStickman(ctx, b, HERO_DIMS, DIM, t, i);
  }
  // ouvintes próximos
  const lis: [number, number][] = [[170, 1], [910, -1]];
  for (const [x, f] of lis) {
    const a = p01(t, S.idea + 0.1, S.idea + 0.5, ease.outCubic);
    const nod = Math.max(0, Math.sin((t - wt(45)) * 9)) * 0.12 * (t > wt(45) ? 1 : 0);
    const b = body(v(x, footY(1740, 2.2)), 2.2, f, { ...X.listen, head: X.listen.head + nod }, FACES.smile, { alpha: 0.7 * a });
    holo(ctx, b, t, DIM, 0.5);
  }
  // herói contando a ideia
  const sc = 2.9;
  const floor = 1800;
  const talking = t > wt(43);
  const ph = Math.floor((t - wt(43)) / 0.32) % 2;
  const tr = track([
    [S.idea, POSES.lookUp, FACES.surprised],
    [wt(43) - 0.05, ph ? X.talk1 : X.talk2, FACES.smile],
  ], t, 0.2);
  const pose = talking ? lerpPose(X.talk1, X.talk2, 0.5 + 0.5 * Math.sin((t - wt(43)) * 8)) : tr.pose;
  const b = body(v(540, footY(floor, sc)), sc, talking ? (Math.sin((t - wt(43)) * 1.6) > 0 ? 1 : -1) : 0.6, pose, tr.face);
  const j = solve(b, HERO_DIMS);
  // lâmpada: acende em "ideia", apaga no fim
  const on0 = snapK(t, wt(42) - 0.05, 18, 0.45);
  const dying = t > S.camera - 0.55 ? (hash2(Math.floor(t * 24), 3) > 0.5 ? 0.15 : 0.7) * (1 - p01(t, S.camera - 0.55, S.camera - 0.1)) : 1;
  const bulbC = v(540, 700);
  void j;
  bulb(ctx, bulbC, 1.5 * clamp(on0, 0, 1.25), dying * clamp(on0), t);
  // balões de fala
  const bubbles: [number, number, number][] = [[200, 1290, wt(45)], [880, 1290, wt(45) + 0.18]];
  for (const [bx, by, bt] of bubbles) {
    const k = snapK(t, bt, 20, 0.5);
    if (k <= 0.01) continue;
    ctx.save();
    ctx.translate(bx, by);
    ctx.scale(k, k);
    panel(ctx, -80, -50, 160, 100, 1 - p01(t, S.camera - 0.5, S.camera - 0.1), 40);
    for (let i = 0; i < 3; i++) {
      ctx.beginPath();
      ctx.arc(-40 + i * 40, 0, 10, 0, TAU);
      ctx.fillStyle = G.core;
      ctx.fill();
    }
    ctx.restore();
  }
  holo(ctx, b, t);
};

const sceneCamera = (ctx: Ctx, t: number) => {
  const u = t - S.camera;
  const push = p01(t, S.chega, S.launch, ease.inOutSine);
  ctx.save();
  ctx.translate(W / 2, 1500);
  ctx.scale(1 + 0.12 * push, 1 + 0.12 * push);
  ctx.translate(-W / 2, -1500);
  const walking = t > wt(60);
  grid(ctx, { horizon: 1180, t, a: 0.85, scroll: walking ? -(t - wt(60)) * 1.4 : 0 });
  motes(ctx, t, 50, 1, 0.7);
  const floor = 1800;
  // câmera: some quando ele decide ("Chega")
  const camA = p01(t, S.camera, S.camera + 0.3, ease.outCubic) * (1 - p01(t, S.chega + 0.1, S.chega + 0.5));
  camHolo(ctx, 270, 1330, 1.05, camA, t, floor);
  // cone de visão da câmera
  if (camA > 0.01) {
    ctx.save();
    ctx.globalCompositeOperation = "lighter";
    const g = ctx.createLinearGradient(470, 0, 1000, 0);
    g.addColorStop(0, `rgba(${G.rgb},${0.22 * camA})`);
    g.addColorStop(1, `rgba(${G.rgb},0)`);
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.moveTo(470, 1260);
    ctx.lineTo(1080, 1080);
    ctx.lineTo(1080, 1860);
    ctx.lineTo(470, 1400);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }
  const sc = 2.9;
  const shy = t > wt(53) - 0.1 && t < S.chega;
  const tr = track([
    [S.camera, POSES.stand, FACES.neutral],
    [wt(51) - 0.05, X.hideFace, FACES.hurt],
    [wt(53), POSES.cower, FACES.hurt],
    [S.hold, POSES.defend, FACES.strain],
    [S.chega, POSES.stand, FACES.determined],
    [wt(59), POSES.fistsUp, FACES.determined],
  ], t, 0.22);
  let pose = tr.pose;
  let x = 800;
  if (t > S.hold) x += 50 * p01(t, S.hold, wt(57) + 0.2, ease.outCubic);
  if (walking) {
    const w = t - wt(60);
    pose = lerpPose(tr.pose, walkPose(w * 8, 0.38, 24), clamp(w / 0.25));
    x = lerp(850, 680, p01(t, wt(60), S.launch, ease.inOutSine));
  }
  const facing = shy ? 1 : -1;
  const b = body(v(x, footY(floor, sc)), sc, facing, pose, tr.face, { look: shy ? null : v(270, 1330) });
  const j = solve(b, HERO_DIMS);
  const ext = p01(t, S.hold - 0.05, S.hold + 0.18, ease.outCubic);
  bands(ctx, ANCH, j.pelvis, t, ext, t > wt(57) ? 1 : 0.4 + 0.6 * p01(t, S.hold, wt(57)));
  holo(ctx, b, t);
  // ele rompe os elásticos no fim do "momento certo"
  ctx.restore();
  void u;
};

const sceneLaunch = (ctx: Ctx, t: number) => {
  const rel = S.soltar;
  const u = t - rel;
  const camY = t > rel ? -2200 * ease.inQuad(clamp(u / 0.6)) : 0;
  starfield(ctx, t, t > rel ? 6000 * clamp(u * 3) : 60, 0.8);
  ctx.save();
  ctx.translate(0, -camY * 0.3);
  grid(ctx, { horizon: 1320, t, a: 0.8 * (1 - clamp(u * 2)) });
  ctx.restore();
  motes(ctx, t, 50, 1, 0.7);
  const pull = p01(t, wt(64), wend(67) + 0.1, ease.inOutCubic);
  const shakeX = t < rel && t > wt(68) ? Math.sin(t * 70) * 3 : 0;
  ctx.save();
  ctx.translate(shakeX, -camY * 0.15);
  const build = p01(t, S.launch, S.launch + 0.35, ease.outCubic);
  const nock = bow(ctx, { cx: 540, cy: 470, R: 400, pull: pull, release: t >= rel ? rel : null, t, a: build });
  // energia carregando
  const charge = p01(t, wt(68), rel, ease.inQuad);
  radial(ctx, nock, 200 + 260 * charge, G.rgbHot, 0.2 + 0.6 * charge);
  if (t < rel) {
    for (let i = 0; i < 26; i++) {
      const k = ((t * 1.8 + rand(51, i, 0, 1)) % 1);
      const ang = rand(52, i, 0, TAU);
      const r = (1 - k) * 360;
      ctx.fillStyle = `rgba(${G.rgbHot},${charge * k})`;
      ctx.fillRect(nock.x + Math.cos(ang) * r, nock.y + Math.sin(ang) * r * 0.7, 4, 4);
    }
  }
  ctx.restore();
  // herói: agachado sobre a corda; no "soltar" é lançado para cima
  const sc = 2.3;
  let pos: Vec;
  let pose: Pose;
  let face = FACES.determined;
  if (t < rel) {
    pose = lerpPose(X.crouch, X.deep, pull);
    pos = v(540 + shakeX, nock.y - 30 * sc - camY * 0.15);
    if (t > wt(68)) face = FACES.strain;
  } else {
    pose = lerpPose(X.deep, X.launch, clamp(u / 0.12));
    pos = v(540, nock.y - 30 * sc - 5200 * u - camY * 0.15);
  }
  const b = body(pos, sc, 0.4, pose, face);
  // rastro do lançamento
  if (t >= rel) {
    ctx.save();
    ctx.globalCompositeOperation = "lighter";
    const tg = ctx.createLinearGradient(0, pos.y, 0, pos.y + 1600);
    tg.addColorStop(0, `rgba(${G.rgbHot},0.95)`);
    tg.addColorStop(1, `rgba(${G.rgb},0)`);
    ctx.fillStyle = tg;
    ctx.fillRect(540 - 40, pos.y, 80, 1600);
    ctx.restore();
    radial(ctx, v(540, 900), 1100, G.rgbHot, 0.8 * Math.exp(-u * 6));
    sparks(ctx, t, rel, v(540, nock.y), { count: 60, speed: [600, 2200], life: [0.3, 0.9], color: G.rgbHot, seed: 9, gravity: 600, width: 3 });
  }
  holo(ctx, b, t, HOLO, 1 + charge * 0.6);
};

const sceneCta = (ctx: Ctx, t: number) => {
  const land = S.cta + 0.42;
  const vel = t < land ? 3000 : 3000 * Math.exp(-(t - land) * 5);
  starfield(ctx, t, -vel - 30, 0.7);
  grid(ctx, { horizon: 1300, t, a: 0.9, ripple: { x: 540, t: land } });
  motes(ctx, t, 70, 1, 0.9);
  const floor = 1790;
  const sc = 2.7;
  const plat = v(540, floor + 4);
  platform(ctx, plat, p01(t, S.cta, land, ease.outCubic), t);
  shock(ctx, plat, t, land, 620, 0.22);
  sparks(ctx, t, land, plat, { count: 36, speed: [300, 1100], angle: [Math.PI * 1.05, Math.PI * 1.95], life: [0.3, 0.8], color: G.rgbHot, seed: 17, gravity: 1600, width: 3 });
  let y = footY(floor, sc);
  let pose: Pose;
  let face = FACES.determined;
  if (t < land) {
    const k = ease.inQuad(clamp((t - S.cta) / (land - S.cta)));
    y = lerp(-500, footY(floor, sc), k);
    pose = X.launch;
  } else {
    const tr = track([
      [land, POSES.landCompress, FACES.determined],
      [land + 0.3, POSES.standProud, FACES.smile],
      [wt(75) - 0.05, POSES.victory, FACES.cheer],
      [wt(77), POSES.standProud, FACES.smile],
      [S.arrow - 0.15, X.pointUp, FACES.determined],
    ], t, 0.2);
    pose = tr.pose;
    face = tr.face;
    const comp = t < land + 0.3 ? Math.sin(clamp((t - land) / 0.3) * Math.PI) * 18 : 0;
    y += comp;
  }
  const b = body(v(540, y), sc, 0.45, pose, face);
  const j = solve(b, HERO_DIMS);
  holo(ctx, b, t, HOLO, 1.2);
  // flecha de luz final, da mão até o "link na bio"
  if (t >= S.arrow) {
    const u = t - S.arrow;
    const from = j.handN;
    const toY = 880;
    const k = ease.outCubic(clamp(u / 0.28));
    const headY = lerp(from.y, toY, k);
    neonStroke(ctx, () => {
      ctx.beginPath();
      ctx.moveTo(from.x, from.y);
      ctx.lineTo(lerp(from.x, 540, k), headY);
    }, 8, 1 - p01(t, S.arrow + 0.6, S.arrow + 1.2));
    radial(ctx, v(540, toY), 420, G.rgbHot, 0.8 * Math.exp(-Math.max(0, u - 0.28) * 4) * (u > 0.28 ? 1 : 0));
    sparks(ctx, t, S.arrow + 0.28, v(540, toY), { count: 40, speed: [300, 1100], life: [0.3, 0.8], color: G.rgbHot, seed: 23, gravity: 500, width: 3 });
  }
  // feixe de luz por trás da capa (HTML desenha a capa)
  const coverA = p01(t, wt(74) - 0.2, wt(74) + 0.25, ease.outCubic);
  radial(ctx, v(540, 420), 640, G.rgb, 0.35 * coverA);
  void add;
};

// --------------------------------------------------------------- quadro ---
const CUTS = [S.voce, S.pulled, S.months, S.draft, S.idea, S.camera, S.launch, S.cta];

export const drawFrame = (ctx: Ctx, t: number) => {
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.globalAlpha = 1;
  ctx.globalCompositeOperation = "source-over";
  ctx.filter = "none";
  // fundo
  const bg = ctx.createRadialGradient(W / 2, H * 0.45, 0, W / 2, H * 0.45, H * 0.8);
  bg.addColorStop(0, "#07160a");
  bg.addColorStop(1, "#010302");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);
  if (t >= S.voce && t < S.pulled) {
    ctx.fillStyle = "#000";
    ctx.fillRect(0, 0, W, H);
  }

  // tremor de câmera nos impactos
  const shakes: [number, number][] = [[S.release, 18], [S.soltar, 26], [S.cta + 0.42, 20], [wt(40), 10], [S.hold, 8]];
  let sx = 0;
  let sy = 0;
  for (const [t0, amp] of shakes) {
    const u = t - t0;
    if (u < 0 || u > 0.5) continue;
    const d = amp * Math.exp(-u * 9);
    sx += d * Math.sin(u * 83);
    sy += d * Math.cos(u * 71);
  }
  ctx.save();
  ctx.translate(sx, sy);
  if (t < S.voce) sceneBow(ctx, t);
  else if (t < S.pulled) sceneVoce(ctx, t);
  else if (t < S.months) scenePulled(ctx, t);
  else if (t < S.draft) sceneMonths(ctx, t);
  else if (t < S.idea) sceneDraft(ctx, t);
  else if (t < S.camera) sceneIdea(ctx, t);
  else if (t < S.launch) sceneCamera(ctx, t);
  else if (t < S.cta) sceneLaunch(ctx, t);
  else sceneCta(ctx, t);
  ctx.restore();

  // falha de holograma nos cortes
  for (const c of CUTS) {
    const u = t - c;
    if (u < 0 || u > 0.14) continue;
    const k = 1 - u / 0.14;
    for (let i = 0; i < 9; i++) {
      const y = rand(60 + Math.floor(c * 10), i, 0, H);
      const h = rand(61, i, 20, 120);
      const dx = rand(62, i + Math.floor(t * 60), -80, 80) * k;
      ctx.drawImage(ctx.canvas, 0, y, W, h, dx, y, W, h);
    }
    ctx.save();
    ctx.globalCompositeOperation = "lighter";
    ctx.fillStyle = `rgba(${G.rgb},${0.22 * k})`;
    ctx.fillRect(0, 0, W, H);
    ctx.restore();
  }

  // linhas de varredura + vinheta
  ctx.save();
  ctx.fillStyle = "rgba(0,0,0,0.13)";
  for (let y = (t * 40) % 6; y < H; y += 6) ctx.fillRect(0, y, W, 2);
  const vg = ctx.createRadialGradient(W / 2, H / 2, H * 0.3, W / 2, H / 2, H * 0.72);
  vg.addColorStop(0, "rgba(0,0,0,0)");
  vg.addColorStop(1, "rgba(0,0,0,0.6)");
  ctx.fillStyle = vg;
  ctx.fillRect(0, 0, W, H);
  ctx.restore();
};
