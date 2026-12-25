/** Planos 3D do anúncio do Daniel. Reaproveitam os veículos e a luz do estúdio, com o roxo da marca dele. */
import { assenta, LARANJA, passo, rad, trilho } from "../cenas/base";
import { CENTRO, juntos } from "../cenas/juntos";
import { rodas } from "../cenas/rodas";
import type { EstadoCena, V3 } from "../estudio/tipos";

/** Abertura: três veículos em 2,4 s, com o centro da roda contínuo entre os cortes. */
export const abre = (t: number): EstadoCena => {
  const e = rodas(t < 0.6 ? 1.2 + 2 * t : t < 1.2 ? 2.4 + 2 * (t - 0.6) : 3.6 + Math.min(t - 1.2, 1.19));
  return { ...e, linha: { ...e.linha!, cor: LARANJA.map((q) => q * 5) as V3 } };
};

/** #7C3AED em luz linear, um pouco mais claro para acender no escuro. */
export const ROXO: V3 = [0.3, 0.07, 1];

export const cameraVitrine = (t: number): EstadoCena["camera"] => {
  const k = trilho(t, [
    { t: -0.6, az: 50, el: 4.2, d: 13.6, y: 1180 },
    { t: 1.5, az: 60, el: 6.0, d: 13.0, y: 1190 },
    { t: 4.8, az: 72, el: 8.4, d: 12.6, y: 1200 },
  ]);
  const a = rad(k.az), el = rad(k.el), h = Math.cos(el) * k.d, alt = 1.15;
  return { pos: [CENTRO[0] + Math.sin(a) * h, alt + Math.sin(el) * k.d, CENTRO[1] + Math.cos(a) * h], alvo: [CENTRO[0], alt, CENTRO[1]], fov: 47, foco: k.d, abertura: 0.01, desloc: [0, (k.y - 960) / 1920] };
};

export const circulo = (r: number, brilho = 1, n = 160): [number, number, number, number][] =>
  Array.from({ length: n + 1 }, (_, i) => { const a = (i / n) * 2 * Math.PI; return [CENTRO[0] + Math.cos(a) * r, 0.008, CENTRO[1] + Math.sin(a) * r, brilho]; });

/** Os quatro veículos juntos, com o anel de luz abrindo no chão. */
export const vitrine = (t: number): EstadoCena => {
  const e = juntos(5), r = 3 + 1.9 * passo(t, -0.15, 0.9, assenta);
  return {
    ...e,
    camera: cameraVitrine(t),
    linha: { pontos: circulo(r), guia: circulo(r, 1, 24), cor: ROXO.map((q) => q * 7) as V3, espessura: 0.026, piso: 1.8 },
    qualidade: 1,
  };
};
