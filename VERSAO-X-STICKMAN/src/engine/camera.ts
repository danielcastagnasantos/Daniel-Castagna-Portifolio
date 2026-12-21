import { clamp, ease, invLerp, lerp, noise1 } from "./math";

export type Cam = { x: number; y: number; zoom: number; rot: number };

export type CamKey = {
  t: number;
  x: number;
  y: number;
  zoom: number;
  rot?: number;
  /** curva usada para chegar NESTA chave a partir da anterior */
  ease?: (u: number) => number;
};

/** Um plano (shot). Entre planos há corte seco. */
export type Shot = {
  name: string;
  start: number;
  end: number;
  keys?: CamKey[];
  fn?: (t: number) => Cam;
  /** amostras de motion blur de quadro inteiro (1 = desligado) */
  blur?: (t: number) => number;
};

export const keysAt = (keys: CamKey[], t: number): Cam => {
  if (t <= keys[0].t) return toCam(keys[0]);
  for (let i = 1; i < keys.length; i++) {
    const b = keys[i];
    if (t <= b.t) {
      const a = keys[i - 1];
      const u = (b.ease ?? ease.inOutCubic)(invLerp(a.t, b.t, t));
      return {
        x: lerp(a.x, b.x, u),
        y: lerp(a.y, b.y, u),
        // zoom interpolado em escala logarítmica para parecer uniforme
        zoom: Math.exp(lerp(Math.log(a.zoom), Math.log(b.zoom), u)),
        rot: lerp(a.rot ?? 0, b.rot ?? 0, u),
      };
    }
  }
  return toCam(keys[keys.length - 1]);
};
const toCam = (k: CamKey): Cam => ({ x: k.x, y: k.y, zoom: k.zoom, rot: k.rot ?? 0 });

export const findShot = (shots: Shot[], t: number): Shot => {
  for (const s of shots) if (t >= s.start && t < s.end) return s;
  return shots[shots.length - 1];
};

export const shotCam = (shot: Shot, t: number): Cam =>
  shot.fn ? shot.fn(t) : keysAt(shot.keys!, t);

// ------------------------------------------------------------------
// Camera shake (trauma): cada impacto injeta energia que decai.
// ------------------------------------------------------------------
export type Shake = { t: number; amp: number; dur?: number; freq?: number };

export const shakeAt = (shakes: Shake[], t: number) => {
  let x = 0;
  let y = 0;
  let r = 0;
  shakes.forEach((s, i) => {
    const dt = t - s.t;
    const dur = s.dur ?? 0.35;
    if (dt < 0 || dt > dur) return;
    const k = Math.pow(1 - dt / dur, 2);
    const f = s.freq ?? 24;
    x += s.amp * k * noise1(dt * f, 11 + i * 7);
    y += s.amp * k * noise1(dt * f, 91 + i * 13);
    r += s.amp * 0.0009 * k * noise1(dt * f * 0.8, 51 + i * 3);
  });
  return { x, y, rot: r };
};

/** Aplica a transformação mundo → tela. parallax < 1 = camada distante. */
export const applyCamera = (
  ctx: CanvasRenderingContext2D,
  cam: Cam,
  W: number,
  H: number,
  parallax = 1,
) => {
  const z = cam.zoom * lerp(1, parallax, 0.35);
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.translate(W / 2, H / 2);
  ctx.rotate(cam.rot);
  ctx.scale(z, z);
  ctx.translate(-cam.x * parallax, -cam.y * parallax);
};

export const worldToScreen = (cam: Cam, W: number, H: number, x: number, y: number) => {
  const dx = (x - cam.x) * cam.zoom;
  const dy = (y - cam.y) * cam.zoom;
  const c = Math.cos(cam.rot);
  const s = Math.sin(cam.rot);
  return { x: W / 2 + dx * c - dy * s, y: H / 2 + dx * s + dy * c };
};

export const visibleRect = (cam: Cam, W: number, H: number, margin = 0) => {
  const hw = W / 2 / cam.zoom + margin;
  const hh = H / 2 / cam.zoom + margin;
  return { x0: cam.x - hw, x1: cam.x + hw, y0: cam.y - hh, y1: cam.y + hh };
};

export const clampZoom = (z: number) => clamp(z, 0.2, 8);
