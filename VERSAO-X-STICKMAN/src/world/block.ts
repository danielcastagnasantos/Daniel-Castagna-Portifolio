// Bloco de "crítica": paralelepípedo preto em 2.5D com palavra em Anton.

import { Vec, add, clamp, lerp, mixColor, rotate, v } from "../engine/math";
import { PALETTE } from "../engine/palette";

export const FONT_FAMILY = "Anton";

export type BlockDraw = {
  x: number;
  y: number;
  w: number;
  h: number;
  rot: number;
  word: string;
  /** 0 = texto branco, 1 = dourado */
  gold: number;
  /** clarão branco momentâneo */
  flash?: number;
  alpha?: number;
  /** vetor de profundidade (projeção oblíqua) */
  depth: Vec;
  /** brilho dourado das frestas (cena do despertar) */
  inner?: number;
};

type Fit = { lines: string[]; size: number };
const fitCache = new Map<string, Fit>();

/** Ajusta automaticamente a fonte para a palavra caber no bloco (1 ou 2 linhas). */
export const fitText = (
  ctx: CanvasRenderingContext2D,
  word: string,
  w: number,
  h: number,
): Fit => {
  const key = `${word}|${w}|${h}`;
  const c = fitCache.get(key);
  if (c) return c;
  ctx.save();
  ctx.font = `100px ${FONT_FAMILY}`;
  const maxW = w * 0.82;
  const maxH = h * 0.66;
  const one = Math.min(maxH, (maxW / ctx.measureText(word).width) * 100);
  let best: Fit = { lines: [word], size: one };
  const parts = word.split(" ");
  if (parts.length > 1) {
    for (let i = 1; i < parts.length; i++) {
      const a = parts.slice(0, i).join(" ");
      const b = parts.slice(i).join(" ");
      const wid = Math.max(ctx.measureText(a).width, ctx.measureText(b).width);
      const s = Math.min((h * 0.8) / 2.05, (maxW / wid) * 100);
      if (s > best.size * 1.12) best = { lines: [a, b], size: s };
    }
  }
  ctx.restore();
  fitCache.set(key, best);
  return best;
};

export const blockCorners = (b: { x: number; y: number; w: number; h: number; rot: number }) => {
  const hw = b.w / 2;
  const hh = b.h / 2;
  return [v(-hw, -hh), v(hw, -hh), v(hw, hh), v(-hw, hh)].map((p) => add(v(b.x, b.y), rotate(p, b.rot)));
};

export const drawBlock = (ctx: CanvasRenderingContext2D, b: BlockDraw) => {
  const a = b.alpha ?? 1;
  if (a <= 0.003) return;
  ctx.save();
  ctx.globalAlpha = a;
  const C = blockCorners(b);
  const D = b.depth;
  ctx.lineJoin = "round";

  // faces laterais visíveis (normal externa alinhada com a profundidade)
  const center = v(b.x, b.y);
  for (let i = 0; i < 4; i++) {
    const p0 = C[i];
    const p1 = C[(i + 1) % 4];
    const mid = v((p0.x + p1.x) / 2 - center.x, (p0.y + p1.y) / 2 - center.y);
    const dot = mid.x * D.x + mid.y * D.y;
    if (dot <= 0) continue;
    const isTop = mid.y < 0 && Math.abs(mid.y) > Math.abs(mid.x) * 0.3;
    ctx.beginPath();
    ctx.moveTo(p0.x, p0.y);
    ctx.lineTo(p1.x, p1.y);
    ctx.lineTo(p1.x + D.x, p1.y + D.y);
    ctx.lineTo(p0.x + D.x, p0.y + D.y);
    ctx.closePath();
    ctx.fillStyle = isTop ? "#191816" : "#0c0c0b";
    ctx.fill();
    ctx.lineWidth = 1.6;
    ctx.strokeStyle = "#4b4b4b";
    ctx.stroke();
  }

  // face frontal
  ctx.beginPath();
  ctx.moveTo(C[0].x, C[0].y);
  for (let i = 1; i < 4; i++) ctx.lineTo(C[i].x, C[i].y);
  ctx.closePath();
  const g = ctx.createLinearGradient(C[0].x, C[0].y, C[3].x, C[3].y);
  g.addColorStop(0, "#121211");
  g.addColorStop(1, "#070707");
  ctx.fillStyle = g;
  ctx.fill();
  ctx.lineWidth = 2.4;
  ctx.strokeStyle = mixColor("#777777", "#a08a5a", clamp(b.gold * 0.5));
  ctx.stroke();
  // filete interno
  ctx.save();
  ctx.translate(b.x, b.y);
  ctx.rotate(b.rot);
  ctx.lineWidth = 0.9;
  ctx.strokeStyle = "rgba(255,255,255,0.07)";
  ctx.strokeRect(-b.w / 2 + 4, -b.h / 2 + 4, b.w - 8, b.h - 8);

  // texto
  const fit = fitText(ctx, b.word, b.w, b.h);
  ctx.font = `${fit.size.toFixed(2)}px ${FONT_FAMILY}`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  const gold = clamp(b.gold);
  const flash = clamp(b.flash ?? 0);
  const col = mixColor(mixColor(PALETTE.white, PALETTE.gold, gold), "#ffffff", flash * 0.85);
  const lh = fit.size * 1.02;
  const y0 = -((fit.lines.length - 1) * lh) / 2 + fit.size * 0.04;
  if (gold > 0.02) {
    ctx.shadowColor = PALETTE.goldGlow;
    ctx.shadowBlur = 10 * gold + 22 * flash;
  } else {
    ctx.shadowColor = "rgba(255,255,255,0.25)";
    ctx.shadowBlur = 3;
  }
  ctx.fillStyle = col;
  fit.lines.forEach((ln, i) => ctx.fillText(ln, 0, y0 + i * lh));
  ctx.shadowBlur = 0;

  // luz dourada escapando (despertar)
  if ((b.inner ?? 0) > 0.01) {
    ctx.globalCompositeOperation = "lighter";
    ctx.strokeStyle = `rgba(255,200,90,${0.5 * (b.inner ?? 0)})`;
    ctx.lineWidth = 3;
    ctx.strokeRect(-b.w / 2, -b.h / 2, b.w, b.h);
  }
  ctx.restore();

  if (flash > 0.01) {
    ctx.globalCompositeOperation = "lighter";
    ctx.beginPath();
    ctx.moveTo(C[0].x, C[0].y);
    for (let i = 1; i < 4; i++) ctx.lineTo(C[i].x, C[i].y);
    ctx.closePath();
    ctx.fillStyle = `rgba(255,236,190,${0.4 * flash})`;
    ctx.fill();
  }
  ctx.restore();
};

/** Profundidade oblíqua que varia levemente com a posição da câmera (parallax). */
export const depthFor = (x: number, y: number, camX: number, camY: number): Vec => ({
  x: clamp(lerp(9, 14, 0.5) + (x - camX) * 0.012, 4, 18),
  y: clamp(-11 + (y - camY) * 0.01, -18, -4),
});
