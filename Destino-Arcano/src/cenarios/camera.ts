// A mesma câmera do shader, em TypeScript: ancora personagens, chamas e placas em coordenadas do mundo (metros).
import cams from './cameras.json';
export type Cam = {cam: number[]; alvo: number[]; fov: number; cena?: string; porta?: number; pedra?: number};
export const camera = (n: string) => (cams as unknown as Record<string, Cam>)[n];
const sub = (a: number[], b: number[]) => a.map((v, i) => v - b[i]), dot = (a: number[], b: number[]) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], nz = (a: number[]) => { const l = Math.hypot(...a); return a.map(v => v / l); }, cr = (a: number[], b: number[]) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
export const LARG = 1080, ALT = 1920;
/** devolve x, y em pixels, px por metro naquela profundidade e a distância */
export function projeta(c: Cam, p: number[]) { const f = nz(sub(c.alvo, c.cam)), r = nz(cr([0, 1, 0], f)), u = cr(f, r); const d = sub(p, c.cam); const z = dot(d, f), foco = 1 / Math.tan(c.fov * Math.PI / 360); const h = ALT;
  return {x: LARG / 2 + dot(d, r) / z * foco * h / 2, y: ALT / 2 - dot(d, u) / z * foco * h / 2, m: foco * h / 2 / z, z}; }
