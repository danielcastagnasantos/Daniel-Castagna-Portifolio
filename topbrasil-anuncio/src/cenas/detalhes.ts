/**
 * Cena 2 (3 s): farol → roda → pintura em um único movimento, com a linha laranja
 * nascendo na assinatura de luz e fechando o contorno quando o carro aparece inteiro.
 * O plano termina com a roda dianteira no ponto exato em que a roda da bike entra.
 */
import dados from "../dados/contorno-carro.json";
import type { EstadoCena, V3 } from "../estudio/tipos";
import { acesos, bezier, camRoda, cruza, estudio, LARANJA, misturaCam, mix, passo, PISO, pulso, TINTA, trilho, type Camera } from "./base";
import { FOV_RODAS, RODA, trilhoRodas } from "./rodas";

type P4 = [number, number, number, number];
const caminho = [...dados.entrada, ...dados.laco, dados.laco[0]] as V3[];
const acum = caminho.reduce<number[]>((a, p, i) => { a.push(i ? a[i - 1] + Math.hypot(p[0] - caminho[i - 1][0], p[1] - caminho[i - 1][1], p[2] - caminho[i - 1][2]) : 0); return a; }, []);
export const TOTAL = acum[acum.length - 1];
const noCaminho = (s: number): V3 => {
  const x = Math.min(TOTAL, Math.max(0, s)); let a = 0, b = acum.length - 1;
  while (b - a > 1) { const m = (a + b) >> 1; if (acum[m] <= x) a = m; else b = m; }
  const k = (x - acum[a]) / Math.max(1e-6, acum[b] - acum[a]), p = caminho[a], q = caminho[b];
  return [mix(p[0], q[0], k), mix(p[1], q[1], k), mix(p[2], q[2], k)];
};
/** Linha do contorno desenhada até `ate` metros; `foco` e `janela` escolhem o trecho que ilumina a lataria. */
export const contorno = (ate: number, o: { brilho?: number; foco?: number; janela?: number; ponta?: number } = {}): { pontos: P4[]; guia: P4[] } => {
  const b = o.brilho ?? 1, forca = (s: number) => (s > ate ? 0 : b * (1 + (o.ponta ?? 0) * Math.exp(-(ate - s) / 0.22)) * Math.min(1, (ate - s) / 0.02 + 0.4));
  const pontos: P4[] = [];
  for (let i = 0; i < caminho.length && acum[i] <= ate; i++) pontos.push([...caminho[i], forca(acum[i])]);
  if (ate > 0 && ate < TOTAL) pontos.push([...noCaminho(ate), forca(ate - 0.001)]);
  const w = Math.min(TOTAL, o.janela ?? TOTAL), c = Math.min(TOTAL - w / 2, Math.max(w / 2, o.foco ?? TOTAL / 2));
  const guia = Array.from({ length: 36 }, (_, i): P4 => { const s = c + w * (i / 35 - 0.5); return [...noCaminho(Math.min(s, ate)), forca(Math.min(s, ate))]; });
  return { pontos, guia };
};

const perto = (u: number): Camera => {
  const k = trilho(u, [
    { t: -0.2, x: 3.12, y: 0.78, z: 1.7, ax: 2.24, ay: 0.7, az: 0.72, fov: 27 },
    { t: 0.45, x: 2.95, y: 0.62, z: 1.92, ax: 2.12, ay: 0.61, az: 0.8, fov: 29 },
    { t: 1.05, x: 2.15, y: 0.44, z: 2.35, ax: 1.62, ay: 0.44, az: 0.88, fov: 32 },
    { t: 1.6, x: 0.75, y: 0.6, z: 2.75, ax: 0.55, ay: 0.6, az: 0.9, fov: 34 },
    { t: 2.1, x: -0.6, y: 0.75, z: 3.1, ax: -0.5, ay: 0.7, az: 0.9, fov: 34 },
  ]);
  // chega embalada pelo avanço do gancho e assenta
  const e = 0.42 * Math.exp(-Math.max(0, u) / 0.12), a: V3 = [k.ax, k.ay, k.az];
  const p: V3 = [k.x + (k.x - k.ax) * e, k.y + (k.y - k.ay) * e, k.z + (k.z - k.az) * e];
  return { pos: p, alvo: a, fov: k.fov, foco: Math.hypot(p[0] - a[0], p[1] - a[1], p[2] - a[2]) - 0.06, abertura: 0.011, desloc: [0, 0.07] };
};
export const camDetalhes = (u: number): Camera => {
  const v = RODA.carro, fim = trilhoRodas(0);
  const r = mix(69, fim.r, passo(u, 2.42, 3, bezier(0.7, 0, 0.8, 0.58)));
  const longe = camRoda(v.c, v.r, { az: 7, alt: 0.72, r, x: fim.x, y: fim.y, fov: FOV_RODAS, abertura: 0.01 });
  return misturaCam(perto(u), longe, passo(u, 1.32, 2.2, cruza));
};

export const detalhes = (u: number): EstadoCena => {
  const h = trilho(u, [{ t: 0.05, s: 0 }, { t: 0.42, s: 0.5 }, { t: 0.95, s: 1.95 }, { t: 1.3, s: 3.2 }, { t: 1.62, s: 5.6 }, { t: 1.9, s: 9.2 }, { t: 2.14, s: TOTAL }]);
  const abre = passo(u, 1.32, 2.2, cruza), fecha = pulso(u, 2.16, 0.06, 0.22);
  const g = mix(0.62, 1.0, passo(u, 0, 0.8)) * mix(1, 0.92, abre);
  const { pontos, guia } = contorno(h.s, { brilho: 1 + 1.7 * fecha, ponta: 1.6 * (1 - passo(u, 2.0, 2.2)), foco: Math.max(0.6, h.s - 0.7), janela: mix(2.6, TOTAL, abre) });
  const gr = acesos(1); gr[1] = [mix(7, LARANJA[0] * 9, 0.9 * (1 - abre)), mix(7.2, LARANJA[1] * 9, 0.9 * (1 - abre)), mix(7.8, LARANJA[2] * 9, 0.9 * (1 - abre))];
  return {
    camera: camDetalhes(u),
    luzes: estudio({ h: 1.45, L: 5, g, desl: mix(1.6, 0, passo(u, 0, 2.2)), az: 4, teto: 1, faixa: mix(1.15, 0.9, abre), baixa: mix(1.5, 1, abre) }),
    veiculos: { carro: { ...TINTA.carro, giroRodas: 5.2 * (u - 3), grupos: gr } },
    piso: { ...PISO, centro: [0, 0], alcance: 12, reflexo: 0.85 },
    fundo: [{ pos: [-2, 1.1, -8], raio: 7, cor: [0.018, 0.0192, 0.0225] }],
    linha: pontos.length > 1 ? { pontos, guia, cor: [LARANJA[0] * 5, LARANJA[1] * 5, LARANJA[2] * 5], espessura: mix(0.0075, 0.02, abre), piso: mix(1, 1.3, abre) * mix(1, 0.55, passo(u, 2.45, 3)) } : undefined,
    lente: { bloom: 0.07 },
    qualidade: u > 0.15 && u < 2.1 ? 1.6 : 1,
  };
};
