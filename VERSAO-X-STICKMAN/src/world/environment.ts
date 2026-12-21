// Cenário: abismo vertical, plataformas, poeira em camadas (parallax) e horizonte.

import { Cam, applyCamera } from "../engine/camera";
import { TAU, clamp, hash2, lerp, noise1, rand } from "../engine/math";

type Ctx = CanvasRenderingContext2D;

export type StageLayout = {
  pitL: number; // parede interna esquerda do abismo
  pitR: number; // parede interna direita
  ledgeY: number; // topo da plataforma dos críticos (esquerda)
  ledgeStepX: number; // degrau extra na plataforma esquerda
  ledgeStepY: number;
  rightTopY: number; // topo da parede direita
  floorY: number;
  stepX: number; // início do degrau interno do fundo
  stepY: number;
  horizonY: number; // altura (mundo) em que o horizonte distante aparece
};

const mod = (a: number, m: number) => ((a % m) + m) % m;

/** Fundo em espaço de tela: preto profundo + poeira em 3 camadas de profundidade. */
export const drawBackdrop = (ctx: Ctx, W: number, H: number, cam: Cam, t: number, goldAmt: number) => {
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.fillStyle = "#050505";
  ctx.fillRect(0, 0, W, H);
  const layers = [
    { n: 90, par: 0.12, size: 1.6, a: 0.35, seed: 1 },
    { n: 70, par: 0.35, size: 2.4, a: 0.45, seed: 2 },
    { n: 26, par: 0.7, size: 3.4, a: 0.5, seed: 3 },
  ];
  for (const L of layers) {
    for (let i = 0; i < L.n; i++) {
      const bx = hash2(L.seed, i);
      const by = hash2(L.seed + 50, i);
      const drift = t * rand(L.seed + 9, i, -6, 6);
      const rise = t * rand(L.seed + 7, i, 4, 16);
      const sx = mod(bx * W * 1.3 - cam.x * L.par * cam.zoom * 0.6 + drift + noise1(t * 0.3 + i, L.seed) * 14, W * 1.3) - W * 0.15;
      const sy = mod(by * H * 1.2 - cam.y * L.par * cam.zoom * 0.6 - rise, H * 1.2) - H * 0.1;
      const tw = 0.55 + 0.45 * Math.sin(t * rand(L.seed + 3, i, 0.6, 2.2) + i);
      const isGold = hash2(L.seed + 77, i) < goldAmt * 0.85;
      ctx.fillStyle = isGold
        ? `rgba(255,${190 + Math.floor(40 * tw)},90,${L.a * tw * 1.3})`
        : `rgba(210,210,205,${L.a * tw})`;
      const s = L.size * rand(L.seed + 5, i, 0.5, 1.2) * (isGold ? 1.15 : 1);
      ctx.beginPath();
      ctx.arc(sx, sy, s, 0, TAU);
      ctx.fill();
    }
  }
};

/** Partículas de primeiro plano desfocadas (bokeh) para profundidade 2.5D. */
export const drawForegroundDust = (ctx: Ctx, W: number, H: number, cam: Cam, t: number, goldAmt: number) => {
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  for (let i = 0; i < 9; i++) {
    const sx = mod(hash2(41, i) * W * 1.6 - cam.x * cam.zoom * 1.4 + t * rand(42, i, -20, 20), W * 1.6) - W * 0.3;
    const sy = mod(hash2(43, i) * H * 1.4 - cam.y * cam.zoom * 1.4 - t * 30, H * 1.4) - H * 0.2;
    const r = rand(44, i, 6, 16);
    const gold = hash2(45, i) < goldAmt;
    const a = 0.12 * (0.6 + 0.4 * Math.sin(t * 1.3 + i));
    const g = ctx.createRadialGradient(sx, sy, 0, sx, sy, r);
    g.addColorStop(0, gold ? `rgba(255,205,110,${a * 1.6})` : `rgba(220,220,220,${a})`);
    g.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = g;
    ctx.fillRect(sx - r, sy - r, r * 2, r * 2);
  }
};

/** Horizonte distante (silhueta ondulada) — aparece quando a câmera sobe. */
export const drawHorizon = (ctx: Ctx, W: number, H: number, cam: Cam, L: StageLayout) => {
  const par = 0.55;
  applyCamera(ctx, cam, W, H, par);
  const y = L.horizonY * par;
  const x0 = cam.x * par - 4000;
  const x1 = cam.x * par + 4000;
  ctx.beginPath();
  ctx.moveTo(x0, y);
  for (let x = x0; x <= x1; x += 40) {
    ctx.lineTo(x, y - 18 * noise1(x / 260, 5) - 10 * noise1(x / 90, 6));
  }
  ctx.lineTo(x1, y + 900);
  ctx.lineTo(x0, y + 900);
  ctx.closePath();
  const g = ctx.createLinearGradient(0, y - 30, 0, y + 260);
  g.addColorStop(0, "rgba(40,38,35,0.55)");
  g.addColorStop(0.12, "rgba(24,23,21,0.5)");
  g.addColorStop(1, "rgba(8,8,8,0)");
  ctx.fillStyle = g;
  ctx.fill();
  ctx.beginPath();
  for (let x = x0; x <= x1; x += 40) {
    const yy = y - 18 * noise1(x / 260, 5) - 10 * noise1(x / 90, 6);
    if (x === x0) ctx.moveTo(x, yy);
    else ctx.lineTo(x, yy);
  }
  ctx.strokeStyle = "rgba(120,118,112,0.35)";
  ctx.lineWidth = 2;
  ctx.stroke();
};

/** Abismo + plataformas em espaço de mundo. light = brilho dourado ambiente. */
export const drawStage = (ctx: Ctx, L: StageLayout, cam: Cam, light: number) => {
  const pitTop = Math.min(L.ledgeY, L.rightTopY) - 2600;
  // parede de fundo do abismo (levemente mais clara que o vazio)
  const g = ctx.createLinearGradient(0, pitTop, 0, L.floorY);
  g.addColorStop(0, "#090908");
  g.addColorStop(0.55, "#0e0d0b");
  g.addColorStop(1, "#13120f");
  ctx.fillStyle = g;
  ctx.fillRect(L.pitL, pitTop, L.pitR - L.pitL, L.floorY - pitTop);
  // painéis sutis
  ctx.strokeStyle = "rgba(255,255,255,0.025)";
  ctx.lineWidth = 1.2;
  for (let y = L.floorY; y > pitTop; y -= 150) {
    ctx.beginPath();
    ctx.moveTo(L.pitL, y);
    ctx.lineTo(L.pitR, y);
    ctx.stroke();
  }
  ctx.beginPath();
  ctx.moveTo((L.pitL + L.pitR) / 2, pitTop);
  ctx.lineTo((L.pitL + L.pitR) / 2, L.floorY);
  ctx.stroke();
  // sombra interna nas paredes
  for (const [x, dir] of [
    [L.pitL, 1],
    [L.pitR, -1],
  ] as const) {
    const sg = ctx.createLinearGradient(x, 0, x + dir * 60, 0);
    sg.addColorStop(0, "rgba(0,0,0,0.65)");
    sg.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = sg;
    ctx.fillRect(Math.min(x, x + dir * 60), pitTop, 60, L.floorY - pitTop);
  }

  const DX = 16; // profundidade das faces superiores
  const DY = -22;
  const solid = (pts: [number, number][], topEdge: [number, number, number] | null, fill = "#070707") => {
    ctx.beginPath();
    pts.forEach(([x, y], i) => (i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y)));
    ctx.closePath();
    ctx.fillStyle = fill;
    ctx.fill();
    if (topEdge) {
      const [xa, xb, y] = topEdge;
      ctx.beginPath();
      ctx.moveTo(xa, y);
      ctx.lineTo(xb, y);
      ctx.lineTo(xb + DX, y + DY);
      ctx.lineTo(xa + DX, y + DY);
      ctx.closePath();
      const tg = ctx.createLinearGradient(0, y + DY, 0, y);
      tg.addColorStop(0, "#151513");
      tg.addColorStop(1, "#1d1c1a");
      ctx.fillStyle = tg;
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(xa, y);
      ctx.lineTo(xb, y);
      ctx.strokeStyle = "#787672";
      ctx.lineWidth = 2.4;
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(xa + DX, y + DY);
      ctx.lineTo(xb + DX, y + DY);
      ctx.strokeStyle = "rgba(120,118,112,0.35)";
      ctx.lineWidth = 1.2;
      ctx.stroke();
    }
  };
  const FAR = 6000;
  const BOT = L.floorY + 3000;
  // massa da esquerda (com degrau na plataforma)
  solid(
    [
      [-FAR, L.ledgeStepY],
      [L.ledgeStepX, L.ledgeStepY],
      [L.ledgeStepX, L.ledgeY],
      [L.pitL, L.ledgeY],
      [L.pitL, BOT],
      [-FAR, BOT],
    ],
    [L.ledgeStepX, L.pitL, L.ledgeY],
  );
  solid([[-FAR, L.ledgeStepY], [L.ledgeStepX, L.ledgeStepY], [L.ledgeStepX, L.ledgeStepY + 1], [-FAR, L.ledgeStepY + 1]], [-FAR, L.ledgeStepX, L.ledgeStepY]);
  // massa da direita
  solid(
    [
      [L.pitR, L.rightTopY],
      [FAR, L.rightTopY],
      [FAR, BOT],
      [L.pitR, BOT],
    ],
    [L.pitR, FAR, L.rightTopY],
  );
  // chão do abismo e degrau interno
  solid([[L.pitL, L.floorY], [L.pitR, L.floorY], [L.pitR, BOT], [L.pitL, BOT]], [L.pitL, L.stepX, L.floorY]);
  solid([[L.stepX, L.stepY], [L.pitR, L.stepY], [L.pitR, L.floorY], [L.stepX, L.floorY]], [L.stepX, L.pitR, L.stepY]);

  // arestas verticais das paredes internas
  ctx.lineWidth = 2;
  ctx.strokeStyle = "#4e4c48";
  for (const [x, top] of [
    [L.pitL, L.ledgeY],
    [L.pitR, L.rightTopY],
  ] as const) {
    ctx.beginPath();
    ctx.moveTo(x, top);
    ctx.lineTo(x, L.floorY);
    ctx.stroke();
    // rebites
    for (let y = top + 70; y < L.floorY - 30; y += 118) {
      ctx.fillStyle = "#3b3a37";
      ctx.beginPath();
      ctx.arc(x + (x === L.pitL ? 6 : -6), y, 3.2, 0, TAU);
      ctx.fill();
    }
  }
  ctx.beginPath();
  ctx.moveTo(L.stepX, L.floorY);
  ctx.lineTo(L.stepX, L.stepY);
  ctx.stroke();

  // luz dourada ambiente refletida nas paredes
  if (light > 0.01) {
    ctx.save();
    ctx.globalCompositeOperation = "lighter";
    ctx.fillStyle = `rgba(255,170,60,${0.035 * clamp(light, 0, 2)})`;
    ctx.fillRect(L.pitL, pitTop, L.pitR - L.pitL, L.floorY - pitTop);
    ctx.restore();
  }
  void cam;
};

export const drawVignette = (ctx: Ctx, W: number, H: number, strength = 0.75) => {
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  const g = ctx.createRadialGradient(W / 2, H / 2, H * 0.28, W / 2, H / 2, H * 0.72);
  g.addColorStop(0, "rgba(0,0,0,0)");
  g.addColorStop(1, `rgba(0,0,0,${strength})`);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
};

export const drawFlash = (ctx: Ctx, W: number, H: number, a: number, color = "255,236,190") => {
  if (a <= 0.003) return;
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.save();
  ctx.globalCompositeOperation = "lighter";
  ctx.fillStyle = `rgba(${color},${clamp(a)})`;
  ctx.fillRect(0, 0, W, H);
  ctx.restore();
};

export const lerpLayout = (a: StageLayout, b: StageLayout, t: number): StageLayout => {
  const o = { ...a };
  (Object.keys(a) as (keyof StageLayout)[]).forEach((k) => (o[k] = lerp(a[k], b[k], t)));
  return o;
};
