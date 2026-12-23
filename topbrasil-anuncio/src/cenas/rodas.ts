/**
 * Cena 3, primeira parte: uma única grua de 4,8 s em volta de uma roda.
 * A roda nunca sai do lugar nem muda de tamanho nos cortes: quem troca é o veículo.
 * t = 0 no começo da cena (6,0 s na versão A).
 */
import type { EstadoCena, EstadoVeiculo, V3 } from "../estudio/tipos";
import type { NomeVeiculo } from "../estudio/nucleo";
import { acesos, assenta, camRoda, estudio, lim, LARANJA, mix, passo, PISO, pulso, TINTA, trilho } from "./base";

export const RODA: Record<NomeVeiculo, { c: V3; r: number; h: number; L: number; z: number }> = {
  bike: { c: [0.579, 0.333, 0], r: 0.333, h: 1.2, L: 1.8, z: 0 },
  moto: { c: [0.723, 0.297, 0], r: 0.297, h: 1.13, L: 2.1, z: 0 },
  carro: { c: [1.611, 0.359, 0.813], r: 0.359, h: 1.45, L: 5, z: 0.125 },
  caminhao: { c: [1.335, 0.512, 0.969], r: 0.512, h: 4.05, L: 6.1, z: 0.19 },
};
export const ORDEM: NomeVeiculo[] = ["bike", "moto", "carro", "caminhao"];
export const CORTE = 1.2;

/** Tamanho da roda no corte da cena 2 para a 3: o avanço da câmera atravessa o corte e assenta na bike. */
export const EMPURRA = 0.2;
export const trilhoRodas = (t: number) => {
  const k = trilho(t, [
    { t: -0.6, az: 2, r: 180, x: 812, y: 1262, alt: 0.62 },
    { t: 0, az: 7, r: 174, x: 806, y: 1260, alt: 0.64 },
    { t: 1.2, az: 22, r: 153, x: 775, y: 1262, alt: 0.68 },
    { t: 2.4, az: 38, r: 131, x: 655, y: 1275, alt: 0.74 },
    { t: 3.6, az: 50, r: 112, x: 515, y: 1290, alt: 0.8 },
    { t: 4.8, az: 58, r: 98, x: 452, y: 1300, alt: 0.86 },
    { t: 6, az: 63, r: 90, x: 430, y: 1306, alt: 0.9 },
  ]);
  k.r *= 1 - EMPURRA * Math.exp(-Math.max(0, t) / 0.13);
  return k;
};

/** Folga entre o anel de luz e o pneu. Embaixo ela some aos poucos: o anel pousa no piso no mesmo ponto que a roda. */
export const FOLGA = 0.075;
export const folga = (a: number) => 1 + FOLGA * (1 - ((1 - Math.sin(a)) / 2) ** 4);
/** Anel de luz em volta da roda (raio r), no plano dela. */
export const anel = (c: V3, r: number, z: number, brilho = 1, n = 96): [number, number, number, number][] =>
  Array.from({ length: n + 1 }, (_, i) => {
    const a = Math.PI * 2 * (i / n) - Math.PI / 2, f = r * folga(a);
    return [c[0] + Math.cos(a) * f, Math.max(0.006, c[1] + Math.sin(a) * f), c[2] + z, brilho];
  });

export const FOV_RODAS = 34;

export const rodas = (t: number): EstadoCena => {
  const i = lim(Math.floor(t / CORTE), 0, 3), nome = ORDEM[i], v = RODA[nome], u = t - i * CORTE;
  const k = trilhoRodas(t);
  const camera = camRoda(v.c, v.r, { ...k, fov: FOV_RODAS, abertura: 0.012 * v.r });
  // cada veículo entra com a luz: um golpe no corte e a faixa correndo pela lataria
  const liga = mix(0.3, 1, passo(u, 0, 0.42, assenta)) + 0.35 * pulso(u, 0.05, 0.05, 0.16);
  const desl = mix(-v.L * 0.42, v.L * 0.2, passo(u, -0.1, 1.5, assenta));
  // giro contínuo: a roda não para nem muda de velocidade na tela
  const giro = 5.2 * t + 0.9 * Math.sin(t * 0.7);
  const estado: EstadoVeiculo = { ...TINTA[nome], giroRodas: giro, grupos: acesos(mix(0.2, 1, passo(u, 0.04, 0.22, assenta))) };
  return {
    camera,
    luzes: estudio({ h: v.h, L: v.L, g: liga * (nome === "caminhao" ? 1.1 : 1.15), desl, az: k.az * 0.35 }),
    veiculos: { [nome]: estado },
    piso: { ...PISO, centro: [0, 0], alcance: 12, vaza: 1 },
    fundo: [{ pos: [-6, 1.2, -8], raio: 7, cor: [0.02, 0.0213, 0.025] }],
    linha: { pontos: anel(v.c, v.r, v.z, 1 + 1.6 * pulso(u, 0.05, 0.05, 0.14)), cor: [LARANJA[0] * 5, LARANJA[1] * 5, LARANJA[2] * 5], espessura: 0.022 * v.r, piso: 0.7 },
    lente: { bloom: 0.07, grao: 0.012 },
  };
};
