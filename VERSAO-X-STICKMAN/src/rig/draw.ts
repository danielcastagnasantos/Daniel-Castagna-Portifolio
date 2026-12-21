// Desenho estilizado dos stickmen (protagonista branco e críticos cinzas).

import { Vec, add, clamp, lerp, mul, norm, rotate, sub, v } from "../engine/math";
import { Body, Dims, Face, Joints, solve } from "./skeleton";

export type StickStyle = {
  limb: string;
  limbFar: string;
  highlight: string;
  headLight: string;
  headDark: string;
  outline: string;
  enemyEyes: boolean;
  core: boolean;
};

export const HERO_STYLE: StickStyle = {
  limb: "#ececec",
  limbFar: "#a8a8a8",
  highlight: "#ffffff",
  headLight: "#ffffff",
  headDark: "#bdbdbd",
  outline: "rgba(0,0,0,0.55)",
  enemyEyes: false,
  core: true,
};

export const ENEMY_STYLE: StickStyle = {
  limb: "#6b6b6b",
  limbFar: "#454545",
  highlight: "#a2a2a2",
  headLight: "#9a9a9a",
  headDark: "#3a3a3a",
  outline: "rgba(0,0,0,0.7)",
  enemyEyes: true,
  core: false,
};

const LIGHT = norm(v(-0.6, -1)); // luz vinda de cima/esquerda

const strokePath = (
  ctx: CanvasRenderingContext2D,
  pts: Vec[],
  w: number,
  color: string,
) => {
  ctx.beginPath();
  ctx.moveTo(pts[0].x, pts[0].y);
  for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i].x, pts[i].y);
  ctx.lineWidth = w;
  ctx.strokeStyle = color;
  ctx.stroke();
};

/** Membro com volume: contorno escuro, cor base e brilho lateral. */
const limb = (
  ctx: CanvasRenderingContext2D,
  pts: Vec[],
  w: number,
  base: string,
  hi: string,
  outline: string,
) => {
  strokePath(ctx, pts, w + 2.2, outline);
  strokePath(ctx, pts, w, base);
  const off = mul(LIGHT, w * 0.2);
  ctx.globalAlpha *= 0.85;
  strokePath(
    ctx,
    pts.map((p) => add(p, off)),
    w * 0.38,
    hi,
  );
  ctx.globalAlpha /= 0.85;
};

const foot = (ctx: CanvasRenderingContext2D, j: Joints, knee: Vec, ankle: Vec, w: number, color: string, outline: string) => {
  // pé curto, sempre apontando para frente do corpo, perpendicular à canela
  const shin = norm(sub(ankle, knee));
  const fwd = rotate(shin, j.facing >= 0 ? -Math.PI / 2 : Math.PI / 2);
  const toe = add(ankle, mul(fwd, w * 0.95 * Math.max(0.35, Math.abs(j.facing))));
  strokePath(ctx, [ankle, toe], w * 1.05 + 2, outline);
  strokePath(ctx, [ankle, toe], w * 1.05, color);
};

export const drawStickman = (
  ctx: CanvasRenderingContext2D,
  body: Body,
  dims: Dims,
  style: StickStyle,
  t: number,
  seed = 0,
) => {
  if (body.visible === false) return;
  const j = solve(body, dims);
  const s = j.scale;
  const W = dims.limbW * s;
  ctx.save();
  ctx.globalAlpha = body.alpha ?? 1;
  ctx.lineCap = "round";
  ctx.lineJoin = "round";

  // sombra de contato suave no chão é desenhada pela cena (precisa do piso)

  // membros do lado de trás
  limb(ctx, [j.shoulder, j.elbowF, j.handF], W * 0.92, style.limbFar, style.limbFar, style.outline);
  limb(ctx, [j.pelvis, j.kneeF, j.footF], W * 0.95, style.limbFar, style.limbFar, style.outline);
  foot(ctx, j, j.kneeF, j.footF, W * 0.95, style.limbFar, style.outline);

  // tronco (curva suave)
  ctx.beginPath();
  ctx.moveTo(j.pelvis.x, j.pelvis.y);
  ctx.quadraticCurveTo(j.spineCtrl.x, j.spineCtrl.y, j.chest.x, j.chest.y);
  ctx.lineWidth = dims.torsoW * s + 2.4;
  ctx.strokeStyle = style.outline;
  ctx.stroke();
  ctx.lineWidth = dims.torsoW * s;
  ctx.strokeStyle = style.limb;
  ctx.stroke();
  const off = mul(LIGHT, dims.torsoW * s * 0.22);
  ctx.beginPath();
  ctx.moveTo(j.pelvis.x + off.x, j.pelvis.y + off.y);
  ctx.quadraticCurveTo(j.spineCtrl.x + off.x, j.spineCtrl.y + off.y, j.chest.x + off.x, j.chest.y + off.y);
  ctx.lineWidth = dims.torsoW * s * 0.36;
  ctx.strokeStyle = style.highlight;
  ctx.stroke();
  // pescoço
  strokePath(ctx, [j.chest, lerpVec(j.chest, j.head, 0.55)], W * 0.8, style.limb);

  // perna da frente
  limb(ctx, [j.pelvis, j.kneeN, j.footN], W, style.limb, style.highlight, style.outline);
  foot(ctx, j, j.kneeN, j.footN, W, style.limb, style.outline);

  // cabeça
  drawHead(ctx, j, dims, style, body.face, body.look ?? null, t, seed);

  // braço da frente
  limb(ctx, [j.shoulder, j.elbowN, j.handN], W, style.limb, style.highlight, style.outline);
  // mãos
  for (const [h, c] of [
    [j.handF, style.limbFar],
    [j.handN, style.limb],
  ] as [Vec, string][]) {
    ctx.beginPath();
    ctx.arc(h.x, h.y, W * 0.62, 0, Math.PI * 2);
    ctx.fillStyle = c;
    ctx.fill();
  }

  ctx.restore();

  if (style.core && (body.glow ?? 0) > 0) drawCore(ctx, j.core, (body.glow ?? 0) * (body.alpha ?? 1), t, s);
  return j;
};

const lerpVec = (a: Vec, b: Vec, t: number) => v(lerp(a.x, b.x, t), lerp(a.y, b.y, t));

/** Núcleo de energia dourada no peito. */
export const drawCore = (ctx: CanvasRenderingContext2D, p: Vec, g: number, t: number, s = 1) => {
  const pulse = 1 + 0.12 * Math.sin(t * 7.3) + 0.06 * Math.sin(t * 17.1);
  const R = 34 * s * pulse * (0.6 + 0.4 * Math.min(g, 2.5));
  ctx.save();
  ctx.globalCompositeOperation = "lighter";
  let gr = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, R * 2.4);
  gr.addColorStop(0, `rgba(255,190,61,${0.33 * Math.min(1.6, g)})`);
  gr.addColorStop(0.35, `rgba(255,160,40,${0.12 * Math.min(1.6, g)})`);
  gr.addColorStop(1, "rgba(255,140,20,0)");
  ctx.fillStyle = gr;
  ctx.fillRect(p.x - R * 2.4, p.y - R * 2.4, R * 4.8, R * 4.8);
  gr = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, R * 0.55);
  gr.addColorStop(0, `rgba(255,248,225,${Math.min(1, 0.95 * g)})`);
  gr.addColorStop(0.3, `rgba(255,218,131,${Math.min(1, 0.85 * g)})`);
  gr.addColorStop(1, "rgba(255,190,61,0)");
  ctx.fillStyle = gr;
  ctx.fillRect(p.x - R, p.y - R, R * 2, R * 2);
  ctx.restore();
};

const drawHead = (
  ctx: CanvasRenderingContext2D,
  j: Joints,
  d: Dims,
  st: StickStyle,
  face: Face,
  look: Vec | null,
  t: number,
  seed: number,
) => {
  const r = d.headR * j.scale;
  const c = j.head;
  const up = norm(sub(j.head, j.chest));
  const f = j.facing;
  const fwd = rotate(up, f >= 0 ? Math.PI / 2 : -Math.PI / 2);
  // esfera sombreada
  ctx.beginPath();
  ctx.arc(c.x, c.y, r + 1.3, 0, Math.PI * 2);
  ctx.fillStyle = st.outline;
  ctx.fill();
  const g = ctx.createRadialGradient(c.x - r * 0.35, c.y - r * 0.4, r * 0.1, c.x, c.y, r * 1.05);
  g.addColorStop(0, st.headLight);
  g.addColorStop(1, st.headDark);
  ctx.beginPath();
  ctx.arc(c.x, c.y, r, 0, Math.PI * 2);
  ctx.fillStyle = g;
  ctx.fill();

  // ---- rosto -------------------------------------------------------
  const k = r / 15;
  const front = clamp(face.front ?? 0);
  const af = Math.abs(f);
  const cx = lerp(lerp(1.5, 6.5, af), 0, front);
  const hs = lerp(lerp(5, 3.6, af), 4.8, front);
  // P(x,y): x ao longo da frente do rosto, y para baixo (unidades da cabeça)
  const P = (x: number, y: number) => add(c, add(mul(fwd, x * k), mul(up, -y * k)));
  const eyeX = [cx - hs, cx + hs];
  // piscar
  const blinkPhase = ((t + seed * 0.37) % 3.7) / 3.7;
  const blink = blinkPhase > 0.965 ? 0.12 : 1;
  const open = Math.max(0.05, face.eyeOpen * blink);

  let lookDir = v(0, 0);
  if (look) {
    const dl = sub(look, c);
    const L = Math.hypot(dl.x, dl.y) || 1;
    // projeta no referencial da cabeça
    const along = (dl.x * fwd.x + dl.y * fwd.y) / L;
    const vert = -(dl.x * up.x + dl.y * up.y) / L;
    lookDir = v(along * (1 - front), vert);
  }

  if (st.enemyEyes) {
    const er = 4.3 * k * lerp(1, 1.18, clamp((face.eyeOpen - 1) / 0.4));
    for (const ex of eyeX) {
      const e = P(ex, -1);
      ctx.save();
      ctx.translate(e.x, e.y);
      ctx.rotate(Math.atan2(up.y, up.x) + Math.PI / 2);
      ctx.beginPath();
      ctx.ellipse(0, 0, er * 0.95, er * Math.min(1.25, open), 0, 0, Math.PI * 2);
      ctx.fillStyle = "#f5f5f5";
      ctx.fill();
      ctx.lineWidth = 1;
      ctx.strokeStyle = "rgba(0,0,0,0.6)";
      ctx.stroke();
      ctx.restore();
      if (open > 0.2) {
        const pr = 1.9 * k * (face.pupil ?? 1);
        const pp = P(ex + (lookDir.x * er * 0.45) / k, -1 - (lookDir.y * er * 0.45) / k);
        ctx.beginPath();
        ctx.arc(pp.x, pp.y, pr, 0, Math.PI * 2);
        ctx.fillStyle = "#050505";
        ctx.fill();
      }
      // pálpebra (deboche = meio fechado)
      if (open < 0.75) {
        const a = P(ex - 5, -1 - er / k * open * 0.9);
        const b = P(ex + 5, -1 - er / k * open * 0.9);
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.lineWidth = 2 * k;
        ctx.strokeStyle = "#2b2b2b";
        ctx.stroke();
      }
    }
  } else {
    for (const ex of eyeX) {
      const e = P(ex + lookDir.x * 1.2, -1.5 - lookDir.y * 1.4);
      ctx.save();
      ctx.translate(e.x, e.y);
      ctx.rotate(Math.atan2(up.y, up.x) + Math.PI / 2);
      ctx.beginPath();
      ctx.ellipse(0, 0, 2.3 * k, 3.4 * k * open, 0, 0, Math.PI * 2);
      ctx.fillStyle = "#0a0a0a";
      ctx.fill();
      ctx.restore();
    }
  }

  // sobrancelhas
  const browY = st.enemyEyes ? -7.6 : -6.8;
  ctx.lineWidth = (st.enemyEyes ? 2.4 : 1.8) * k;
  ctx.strokeStyle = st.enemyEyes ? "#1c1c1c" : "#2a2a2a";
  const bw = st.enemyEyes ? 4.6 : 3;
  for (let i = 0; i < 2; i++) {
    const ex = eyeX[i];
    // extremidade interna = a que fica entre os olhos
    const innerSign = i === 0 ? 1 : -1;
    const tilt = face.brow * 2.2; // + preocupado: interna sobe
    const a = P(ex - bw * innerSign, browY - (st.enemyEyes ? 1.5 : 0) + tilt * 0.3);
    const b = P(ex + bw * innerSign, browY - tilt);
    if (Math.abs(face.brow) < 0.08 && !st.enemyEyes) continue;
    ctx.beginPath();
    ctx.moveTo(a.x, a.y);
    ctx.lineTo(b.x, b.y);
    ctx.stroke();
  }

  // boca
  const mo = face.mouthOpen;
  const mx = cx;
  const my = st.enemyEyes ? 7 : 6.5;
  const mw = st.enemyEyes ? 6 : 3.6;
  if (mo > 0.08) {
    const m0 = P(mx, my);
    ctx.save();
    ctx.translate(m0.x, m0.y);
    ctx.rotate(Math.atan2(up.y, up.x) + Math.PI / 2);
    ctx.beginPath();
    // risada: semi-elipse aberta para baixo; susto: "O"
    if (face.mouth > 0.2) {
      ctx.moveTo(-mw * k, -1 * k);
      ctx.quadraticCurveTo(0, (-1 + mo * 9) * k, mw * k, -1 * k);
      ctx.closePath();
    } else {
      ctx.ellipse(0, 0, mw * 0.55 * k, (1.2 + mo * 3.4) * k, 0, 0, Math.PI * 2);
    }
    ctx.fillStyle = "#0b0b0b";
    ctx.fill();
    if (st.enemyEyes && face.mouth > 0.2) {
      ctx.beginPath();
      ctx.moveTo(-mw * 0.8 * k, -0.6 * k);
      ctx.lineTo(mw * 0.8 * k, -0.6 * k);
      ctx.lineWidth = 1.5 * k;
      ctx.strokeStyle = "#e8e8e8";
      ctx.stroke();
    }
    ctx.restore();
  } else if (Math.abs(face.mouth) > 0.1 || st.enemyEyes) {
    const a = P(mx - mw, my - face.mouth * 1.5);
    const b = P(mx + mw, my - face.mouth * 1.5);
    const cc = P(mx, my + face.mouth * 2.6);
    ctx.beginPath();
    ctx.moveTo(a.x, a.y);
    ctx.quadraticCurveTo(cc.x, cc.y, b.x, b.y);
    ctx.lineWidth = 1.7 * k;
    ctx.strokeStyle = st.enemyEyes ? "#151515" : "#3a3a3a";
    ctx.stroke();
  }
};
