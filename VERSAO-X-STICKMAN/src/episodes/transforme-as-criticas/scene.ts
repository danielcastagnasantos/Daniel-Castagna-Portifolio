// Composição de um quadro do episódio. drawFrame(ctx, t) é função pura do tempo.

import { Cam, applyCamera, findShot, shakeAt, shotCam } from "../../engine/camera";
import { TAU, Vec, clamp, ease, hash2, lerp, noise1, rand, smoothstep, v } from "../../engine/math";
import { ENEMY_STYLE, HERO_STYLE, drawStickman } from "../../rig/draw";
import { Body, ENEMY_DIMS, HERO_DIMS, solve } from "../../rig/skeleton";
import { drawBlock, depthFor } from "../../world/block";
import {
  drawBackdrop,
  drawFlash,
  drawForegroundDust,
  drawHorizon,
  drawStage,
  drawVignette,
} from "../../world/environment";
import { dust, glow, ring, rock, sparks, speedLines, starburst } from "../../world/particles";
import { ALL_KEYS, BlockState, EXPLOSION_CENTER, blockAt, blockVelocity, pileTopAt } from "./blocks";
import { enemyBody, enemyCarryAt, setHeroHeadProvider } from "./enemies";
import { FX, Fx, SHAKES } from "./fx";
import { heroBody, heroGlow } from "./hero";
import { BH, BW, LAYOUT, N_ENEMIES } from "./layout";
import { rocksAt } from "./rocks";
import { SHOTS } from "./shots";
import { drawStream } from "./stream";
import { BURIAL, T } from "./timeline";

export const W = 1080;
export const H = 1920;

setHeroHeadProvider((t) => {
  const j = solve(heroBody(t), HERO_DIMS);
  return j.head;
});

export const cameraAt = (t: number): Cam => {
  const shot = findShot(SHOTS, t);
  const c = shotCam(shot, t);
  const sh = shakeAt(SHAKES, t);
  return { x: c.x + sh.x / c.zoom, y: c.y + sh.y / c.zoom, zoom: c.zoom, rot: c.rot + sh.rot };
};

export const frameBlurSamples = (t: number) => {
  const shot = findShot(SHOTS, t);
  return shot.blur ? shot.blur(t) : 1;
};

// ---------------------------------------------------------------------------
const goldAmbient = (t: number) => smoothstep(T.glowStart, T.drop, t) * 0.5 + smoothstep(T.drop, T.drop + 0.5, t) * 0.5;
const burialFront = (k: number, t: number) => k >= 4 && k <= 8 && t < T.drop;

const drawBlockState = (ctx: CanvasRenderingContext2D, b: BlockState, cam: Cam, t: number, ghosts = true) => {
  if (b.alpha <= 0.003) return;
  const base = {
    w: BW,
    h: BH,
    word: b.word,
    gold: b.gold,
    flash: b.flash,
    inner: b.inner,
  };
  if (ghosts && (b.mode === "flight" || b.mode === "path")) {
    const vel = blockVelocity(b.k, t);
    const sp = Math.hypot(vel.x, vel.y);
    if (sp > 450) {
      speedLines(ctx, v(b.pose.x, b.pose.y), vel, 55, b.k * 13 + Math.floor(t * 20), clamp((sp - 450) / 1500) * 0.4);
      // motion blur direcional: cópias ao longo da trajetória
      const n = 4;
      for (let i = n; i >= 1; i--) {
        const dt = (i / n) * (1 / 60) * 0.9;
        const p = blockAt(b.k, t - dt).pose;
        drawBlock(ctx, {
          ...base,
          x: p.x,
          y: p.y,
          rot: p.rot,
          alpha: b.alpha * 0.18 * (1 - i / (n + 1)),
          depth: depthFor(p.x, p.y, cam.x, cam.y),
        });
      }
    }
  }
  drawBlock(ctx, {
    ...base,
    x: b.pose.x,
    y: b.pose.y,
    rot: b.pose.rot,
    alpha: b.alpha,
    depth: depthFor(b.pose.x, b.pose.y, cam.x, cam.y),
  });
};

const heroGhosts = (ctx: CanvasRenderingContext2D, t: number) => {
  const now = heroBody(t);
  const prev = heroBody(t - 1 / 60);
  const sp = Math.hypot(now.pos.x - prev.pos.x, now.pos.y - prev.pos.y) * 60;
  if (sp < 500) return;
  const k = clamp((sp - 500) / 1400);
  for (let i = 3; i >= 1; i--) {
    const b = heroBody(t - (i / 3) * (1 / 60) * 1.2);
    b.alpha = 0.16 * k * (1 - i / 4);
    b.glow = 0;
    drawStickman(ctx, b, HERO_DIMS, HERO_STYLE, t, 0);
  }
};

const contactShadow = (ctx: CanvasRenderingContext2D, x: number, y: number, w: number, a: number) => {
  const g = ctx.createRadialGradient(x, y, 0, x, y, w);
  g.addColorStop(0, `rgba(0,0,0,${a})`);
  g.addColorStop(1, "rgba(0,0,0,0)");
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(1, 0.25);
  ctx.translate(-x, -y);
  ctx.fillStyle = g;
  ctx.fillRect(x - w, y - w, w * 2, w * 2);
  ctx.restore();
};

// ---------------------------------------------------------------------------
// efeitos por evento
// ---------------------------------------------------------------------------
const drawFx = (ctx: CanvasRenderingContext2D, t: number) => {
  for (const e of FX) {
    const a = t - e.t;
    if (a < 0 || a > 1.6) continue;
    const seed = Math.floor(e.t * 1000) + e.kind.length * 31;
    const o = v(e.x, e.y);
    switch (e.kind) {
      case "blockLand":
      case "slam":
        dust(ctx, t, e.t, o, { count: 10, spread: 110 * e.power, rise: 40, size: 34 * e.power, life: 0.9, seed });
        sparks(ctx, t, e.t, o, { count: 14, speed: [250, 650], life: [0.15, 0.4], angle: [-Math.PI * 0.95, -Math.PI * 0.05], gravity: 1400, color: "235,230,220", width: 1.8, seed, additive: true });
        if (e.kind === "slam" || e.big) starburst(ctx, t, e.t, o, { rays: 16, len: 120, life: 0.18, seed });
        break;
      case "heroHit":
      case "catch":
        starburst(ctx, t, e.t, o, { rays: 22, len: 140 * e.power, life: 0.22, seed, core: 60 });
        sparks(ctx, t, e.t, o, { count: 16, speed: [300, 800], life: [0.12, 0.3], color: "255,255,255", width: 1.6, seed: seed + 1, gravity: 600 });
        if (e.kind === "heroHit") dust(ctx, t, e.t, o, { count: 8, spread: 90, rise: 30, size: 30, life: 0.8, seed });
        break;
      case "land":
        dust(ctx, t, e.t, o, { count: 6, spread: e.big ? 120 : 55, rise: 14, size: e.big ? 30 : 18, life: 0.6, seed, alpha: 0.18 });
        ring(ctx, t, e.t, v(o.x, o.y - 2), { radius: e.big ? 190 : 85, flat: 0.18, life: e.big ? 0.7 : 0.42, width: e.big ? 4 : 2.6 });
        sparks(ctx, t, e.t, v(o.x, o.y - 4), { count: e.big ? 34 : 12, speed: e.big ? [300, 900] : [180, 420], life: [0.2, 0.55], angle: [-Math.PI, 0], gravity: 900, color: "255,200,90", width: 2, seed });
        if (e.big) starburst(ctx, t, e.t, v(o.x, o.y - 30), { rays: 26, len: 230, life: 0.32, seed, color: "255,215,140", core: 120 });
        else starburst(ctx, t, e.t, v(o.x, o.y - 6), { rays: 12, len: 70, life: 0.14, seed, color: "255,230,170", core: 34 });
        break;
      case "gold": {
        // purpurina dourada subindo do bloco convertido
        for (let i = 0; i < 16; i++) {
          const life = rand(seed, i, 0.6, 1.3);
          if (a > life) continue;
          const x = e.x + rand(seed, i + 40, -BW / 2, BW / 2) + Math.sin(a * 5 + i) * 6;
          const y = e.y + rand(seed, i + 80, -BH / 2, BH / 2) - a * rand(seed, i + 120, 40, 110);
          glow(ctx, v(x, y), 7, "255,205,100", 0.9 * (1 - a / life));
        }
        glow(ctx, v(e.x, e.y), 160 * e.power, "255,190,61", 0.45 * Math.exp(-5 * a));
        break;
      }
      case "shatter":
        dust(ctx, t, e.t, o, { count: 14, spread: 160, rise: 70, size: 46, life: 1.2, seed });
        starburst(ctx, t, e.t, o, { rays: 14, len: 110, life: 0.16, seed, color: "210,210,210" });
        break;
      case "rubble":
        dust(ctx, t, e.t, o, { count: 3, spread: 24, rise: 10, size: 12 * e.power, life: 0.5, seed, alpha: 0.15 });
        break;
      case "handThud":
        dust(ctx, t, e.t, o, { count: 4, spread: 30, rise: 8, size: 14, life: 0.6, seed, alpha: 0.2 });
        break;
      case "lock":
        ring(ctx, t, e.t, o, { radius: 120, flat: 0.55, life: 0.35, width: 2.4 });
        sparks(ctx, t, e.t, o, { count: 12, speed: [200, 500], life: [0.15, 0.35], color: "255,210,110", seed, gravity: 500 });
        break;
      case "jump":
      case "flip":
        dust(ctx, t, e.t, o, { count: 4, spread: 40, rise: 6, size: 14, life: 0.45, seed, alpha: 0.14 });
        break;
      case "explosion":
        drawExplosion(ctx, t, e);
        break;
      default:
        break;
    }
  }
};

const drawExplosion = (ctx: CanvasRenderingContext2D, t: number, e: Fx) => {
  const a = t - e.t;
  const o = v(e.x, e.y);
  ctx.save();
  ctx.globalCompositeOperation = "lighter";
  // raios dourados radiais
  const n = 46;
  for (let i = 0; i < n; i++) {
    const ang = (i / n) * TAU + rand(7, i, -0.05, 0.05);
    const L = rand(8, i, 300, 1100) * ease.outCubic(clamp(a / 0.25));
    const fade = 1 - smoothstep(0.1, 0.7, a);
    if (fade <= 0) break;
    const r0 = 40 + a * 300;
    ctx.strokeStyle = `rgba(255,${180 + Math.floor(rand(9, i, 0, 60))},80,${0.75 * fade})`;
    ctx.lineWidth = rand(10, i, 1.5, 5) * fade + 0.5;
    ctx.beginPath();
    ctx.moveTo(o.x + Math.cos(ang) * r0, o.y + Math.sin(ang) * r0);
    ctx.lineTo(o.x + Math.cos(ang) * (r0 + L), o.y + Math.sin(ang) * (r0 + L));
    ctx.stroke();
  }
  ctx.restore();
  glow(ctx, o, 460, "255,190,80", 0.5 * Math.exp(-5 * a));
  glow(ctx, o, 105, "255,245,220", 0.7 * Math.exp(-10 * a));
  ring(ctx, t, e.t, o, { radius: 700, flat: 1, life: 0.6, width: 6 });
  ring(ctx, t, e.t + 0.05, o, { radius: 480, flat: 1, life: 0.5, width: 3, color: "255,240,200" });
  sparks(ctx, t, e.t, o, { count: 90, speed: [500, 1800], life: [0.3, 1.0], color: "255,205,100", width: 2.6, seed: 99, gravity: 700, drag: 2 });
  sparks(ctx, t, e.t, o, { count: 40, speed: [300, 1200], life: [0.2, 0.6], color: "255,255,240", width: 1.6, seed: 98, gravity: 300 });
};

/** Feixes de luz dourada escapando pelas frestas do monte (despertar). */
const drawBeams = (ctx: CanvasRenderingContext2D, t: number) => {
  if (t < T.glowStart - 0.1 || t > T.drop + 0.05) return;
  const I = Math.pow(smoothstep(T.glowStart, T.drop, t), 1.4);
  const gaps: [number, number, number][] = [
    [-150, -262, -2.6],
    [-12, -268, -1.75],
    [118, -240, -0.45],
    [-108, -385, -2.2],
    [10, -378, -1.2],
    [90, -345, -0.8],
    [-40, -470, -1.55],
    [72, -460, -1.0],
    [-140, -330, -2.85],
  ];
  ctx.save();
  ctx.globalCompositeOperation = "lighter";
  gaps.forEach(([x, y, ang], i) => {
    const on = smoothstep(T.glowStart + i * 0.16, T.glowStart + i * 0.16 + 0.35, t);
    if (on <= 0) return;
    const flick = 0.75 + 0.25 * noise1(t * 14, i * 5);
    const L = (140 + 420 * I) * on * flick;
    const w = (6 + 22 * I) * on;
    const dx = Math.cos(ang);
    const dy = Math.sin(ang);
    const px = -dy;
    const py = dx;
    const g = ctx.createLinearGradient(x, y, x + dx * L, y + dy * L);
    g.addColorStop(0, `rgba(255,236,170,${0.85 * on})`);
    g.addColorStop(0.25, `rgba(255,190,61,${0.5 * on * flick})`);
    g.addColorStop(1, "rgba(255,150,40,0)");
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.moveTo(x + px * 2, y + py * 2);
    ctx.lineTo(x + dx * L + px * w, y + dy * L + py * w);
    ctx.lineTo(x + dx * L - px * w, y + dy * L - py * w);
    ctx.lineTo(x - px * 2, y - py * 2);
    ctx.closePath();
    ctx.fill();
    glow(ctx, v(x, y), 30 + 30 * I, "255,220,140", 0.7 * on);
  });
  ctx.restore();
  // brilho interno crescendo e partículas douradas subindo
  glow(ctx, EXPLOSION_CENTER, 200 + 260 * I, "255,180,60", 0.25 + 0.55 * I);
  for (let i = 0; i < 40; i++) {
    const born = T.glowStart + (i / 40) * (T.drop - T.glowStart);
    const a = t - born;
    if (a < 0 || a > 1.4) continue;
    const x = EXPLOSION_CENTER.x + rand(55, i, -170, 170) + Math.sin(a * 4 + i) * 10;
    const y = -280 + rand(56, i, -150, 60) - a * rand(57, i, 60, 160);
    glow(ctx, v(x, y), 6, "255,210,110", 1 - a / 1.4);
  }
};

/** Braço que emerge dos escombros, tateia e cai sem forças. */
const drawHand = (ctx: CanvasRenderingContext2D, t: number) => {
  if (t < T.handUp || t >= T.drop) return;
  const bx = -64;
  const by = pileTopAt(bx) + 8;
  const rise = ease.outCubic(clamp((t - T.handUp) / 0.22));
  const fall = clamp((t - T.handLimp) / (T.handThud - T.handLimp));
  const fallE = ease.inQuad(fall);
  const bounce = t > T.handThud ? Math.exp(-10 * (t - T.handThud)) * Math.sin((t - T.handThud) * 30) * 0.08 : 0;
  const sway = (1 - fall) * (Math.sin(t * 7) * 0.12 + noise1(t * 4, 2) * 0.1);
  const ang = -Math.PI / 2 + sway + fallE * 1.45 + bounce;
  const L1 = 34 * rise;
  const L2 = 32 * rise;
  const elbow = v(bx + Math.cos(ang - 0.15 * (1 - fall)) * L1, by + Math.sin(ang - 0.15 * (1 - fall)) * L1);
  const a2 = ang + 0.25 * (1 - fall) * Math.sin(t * 5) + fallE * 0.35;
  const hand = v(elbow.x + Math.cos(a2) * L2, elbow.y + Math.sin(a2) * L2);
  ctx.save();
  ctx.lineCap = "round";
  // fresta escura
  ctx.fillStyle = "rgba(0,0,0,0.85)";
  ctx.beginPath();
  ctx.ellipse(bx, by + 2, 16, 6, 0, 0, TAU);
  ctx.fill();
  for (const [w, c] of [
    [11, "rgba(0,0,0,0.6)"],
    [8.5, "#e9e9e9"],
  ] as const) {
    ctx.strokeStyle = c;
    ctx.lineWidth = w;
    ctx.beginPath();
    ctx.moveTo(bx, by);
    ctx.lineTo(elbow.x, elbow.y);
    ctx.lineTo(hand.x, hand.y);
    ctx.stroke();
  }
  // mão aberta tateando → fechando
  const open = (1 - fall) * (0.5 + 0.5 * Math.sin(t * 9));
  ctx.fillStyle = "#f0f0f0";
  ctx.beginPath();
  ctx.arc(hand.x, hand.y, 6.5, 0, TAU);
  ctx.fill();
  ctx.strokeStyle = "#f0f0f0";
  ctx.lineWidth = 3;
  for (let i = 0; i < 4; i++) {
    const fa = a2 + (i - 1.5) * (0.25 + 0.25 * open);
    const fl = 7 + 5 * open;
    ctx.beginPath();
    ctx.moveTo(hand.x + Math.cos(fa) * 4, hand.y + Math.sin(fa) * 4);
    ctx.lineTo(hand.x + Math.cos(fa) * (4 + fl), hand.y + Math.sin(fa) * (4 + fl));
    ctx.stroke();
  }
  ctx.restore();
  void hash2;
};

// ---------------------------------------------------------------------------
// quadro completo
// ---------------------------------------------------------------------------
export const drawFrame = (ctx: CanvasRenderingContext2D, t: number, camOverride?: Cam) => {
  const cam = camOverride ?? cameraAt(t);
  const gAmb = goldAmbient(t);
  ctx.save();
  drawBackdrop(ctx, W, H, cam, t, gAmb);
  drawHorizon(ctx, W, H, cam, LAYOUT);
  applyCamera(ctx, cam, W, H);
  const hero = heroBody(t);
  const heroLight = heroGlow(t);
  drawStage(ctx, LAYOUT, cam, gAmb * 1.5 + (heroLight - 1) * 0.3);

  // luz do protagonista iluminando o abismo
  if (hero.visible !== false) {
    const j = solve(hero, HERO_DIMS);
    glow(ctx, j.core, 420, "255,170,60", 0.05 * heroLight);
  }

  // blocos: separa por camada
  const states = ALL_KEYS.map((k) => blockAt(k, t));
  const back: BlockState[] = [];
  const front: BlockState[] = [];
  const enemyHeldB: BlockState[] = [];
  const heroHeldB: BlockState[] = [];
  for (const b of states) {
    if (b.alpha <= 0.003) continue;
    if (b.mode === "held") {
      if ((b.k === 1 && t >= T.catch1) || (b.k === 3 && t >= T.catch3) || (b.k === 15 && t >= 21.12)) heroHeldB.push(b);
      else enemyHeldB.push(b);
    } else if (b.mode === "flight" || b.mode === "path" || burialFront(b.k, t)) front.push(b);
    else back.push(b);
  }
  back.sort((a, b) => b.pose.y - a.pose.y);
  for (const b of back) drawBlockState(ctx, b, cam, t);

  // críticos (com objetos carregados atrás das mãos)
  for (let i = N_ENEMIES - 1; i >= 0; i--) {
    const c = enemyCarryAt(i, t);
    if (c && c.carry.rockR) rock(ctx, v(c.pose.x, c.pose.y), c.carry.rockR, c.pose.rot, 77 + i);
  }
  for (const b of enemyHeldB) drawBlockState(ctx, b, cam, t, false);
  for (let i = N_ENEMIES - 1; i >= 0; i--) {
    const eb: Body = enemyBody(i, t);
    contactShadow(ctx, eb.pos.x, LAYOUT.ledgeY, 36, 0.5);
    drawStickman(ctx, eb, ENEMY_DIMS, ENEMY_STYLE, t, i + 1);
  }

  // protagonista
  for (const b of heroHeldB) drawBlockState(ctx, b, cam, t, false);
  heroGhosts(ctx, t);
  drawStickman(ctx, hero, HERO_DIMS, HERO_STYLE, t, 0);

  // pedras e blocos à frente
  for (const r of rocksAt(t)) rock(ctx, v(r.x, r.y), r.r, r.rot, r.seed, r.alpha, r.lit);
  front.sort((a, b) => b.pose.y - a.pose.y);
  // no monte, os blocos que caíram por último ficam por cima
  if (t < T.drop) front.sort((a, b) => (BURIAL.find((x) => x.k === a.k)?.hit ?? 0) - (BURIAL.find((x) => x.k === b.k)?.hit ?? 0));
  for (const b of front) drawBlockState(ctx, b, cam, t);
  drawHand(ctx, t);

  drawBeams(ctx, t);
  drawFx(ctx, t);
  drawStream(ctx, t);

  // velocidade do salto heroico
  if (t > T.drop && t < T.land8) {
    const prev = heroBody(t - 1 / 60);
    const vel = v((hero.pos.x - prev.pos.x) * 60, (hero.pos.y - prev.pos.y) * 60);
    speedLines(ctx, hero.pos, vel, 70, Math.floor(t * 30), 0.5);
  }
  ctx.restore();

  drawForegroundDust(ctx, W, H, cam, t, gAmb);
  drawVignette(ctx, W, H, 0.8);
  // clarão da explosão
  if (t >= T.drop) drawFlash(ctx, W, H, 0.32 * Math.exp(-11 * (t - T.drop)));
  if (t > T.drop - 0.12 && t < T.drop) drawFlash(ctx, W, H, 0.25 * smoothstep(T.drop - 0.12, T.drop, t), "255,190,80");
  void lerp;
  return cam;
};

export const pointInView = (p: Vec, cam: Cam) =>
  Math.abs(p.x - cam.x) < W / 2 / cam.zoom && Math.abs(p.y - cam.y) < H / 2 / cam.zoom;
