/**
 * Cenas 3 (fim) e 4: o anel cai no chão, abre em volta dos quatro veículos e vira o
 * símbolo da Top Brasil. No final a grua sobe e o símbolo aparece inteiro, visto de cima.
 * t = 0 em 10,8 s da versão A.
 */
import type { EstadoCena, V3 } from "../estudio/tipos";
import type { NomeVeiculo } from "../estudio/nucleo";
import { acesos, assenta, bezier, camRoda, contornoSimbolo, cruza, estudio, LARANJA, misturaCam, mix, passo, PISO, pulso, rad, raioSimbolo, SIMBOLO, TINTA, trilho, type Camera } from "./base";
import { FOLGA, folga, FOV_RODAS, RODA, trilhoRodas } from "./rodas";

const AZ = 62;
const dir: V3 = [Math.cos(rad(AZ)), 0, -Math.sin(rad(AZ))]; // direita da tela
const frente: V3 = [Math.sin(rad(AZ)), 0, Math.cos(rad(AZ))]; // em direção à câmera
/** posição no chão a partir de (direita, frente) vistos da câmera */
const chao = (u: number, v: number): [number, number] => [1 + u * dir[0] + v * frente[0], u * dir[2] + v * frente[2]];

export const FORMACAO: Record<NomeVeiculo, { p: [number, number]; rot: number }> = {
  caminhao: { p: [0, 0], rot: 0 },
  carro: { p: chao(1.24, 3.9), rot: rad(-20) },
  moto: { p: chao(0.12, 7.5), rot: rad(10) },
  bike: { p: chao(-1.5, 5.7), rot: rad(24) },
};
export const CENTRO: [number, number] = chao(0.05, 3.9);
export const LADO = 9.6; // comprimento da barra do símbolo no chão, em metros

/** ponto do símbolo (coordenadas da marca, y para cima) no chão do estúdio */
export const noChao = (x: number, y: number, L = LADO, h = 0.008): V3 => [CENTRO[0] + (dir[0] * x - frente[0] * y) * L, h, CENTRO[1] + (dir[2] * x - frente[2] * y) * L];

const N = 180;
type P4 = [number, number, number, number];
/** anel da roda → círculo no chão → contorno do símbolo */
const onda = (t: number): [number, number, number] => {
  const w = RODA.caminhao, k = passo(t, 0.16, 1.02, bezier(0.35, 0.1, 0.6, 0.9)), c = passo(t, 0.1, 0.5);
  return [mix(w.c[0], CENTRO[0], c), mix(w.c[2] + w.z, CENTRO[1], c), k * 9.5];
};
const linhaGrupo = (t: number): { pontos: P4[]; guia: P4[] } => {
  const cai = passo(t, 0, 0.3, bezier(0.4, 0, 0.7, 1)), abre = passo(t, 0.08, 1.35, assenta), vira = passo(t, 1.45, 2.35, cruza);
  const w = RODA.caminhao, psi = cai * Math.PI * 0.5;
  const r0 = w.r * (1 + FOLGA), R = mix(r0, LADO * 0.46, abre);
  const cx = mix(w.c[0], CENTRO[0], abre), cz = mix(w.c[2] + w.z, CENTRO[1], abre), cy = (w.c[1] / r0) * R * Math.cos(psi); // tomba inteiro, apoiado no chão
  const giro = rad(AZ) * abre;
  const ponto = (a: number): V3 => {
    // base do anel: do plano da roda para o plano do chão, já orientado como o símbolo
    const r = mix(R * mix(folga(a) / (1 + FOLGA), 1, cai), raioSimbolo(a) * LADO, vira), x = Math.cos(a) * r, y = Math.sin(a) * r;
    const ex: V3 = [Math.cos(giro), 0, -Math.sin(giro)], ez: V3 = [Math.sin(giro), 0, Math.cos(giro)];
    return [cx + ex[0] * x - ez[0] * y * Math.sin(psi), Math.max(0.008, cy + y * Math.cos(psi)), cz + ex[2] * x - ez[2] * y * Math.sin(psi)];
  };
  const brilho = 1 + 1.4 * pulso(t, 0.05, 0.05, 0.2) + 0.9 * pulso(t, 2.4, 0.2, 0.3);
  const cantos = contornoSimbolo.map(([x, y]) => (Math.atan2(y, x) + 2 * Math.PI) % (2 * Math.PI));
  const ang = [...Array.from({ length: N }, (_, i) => (i / N) * 2 * Math.PI), ...cantos].sort((a, b) => a - b);
  const pontos: P4[] = [...ang, ang[0]].map((a) => [...ponto(a), brilho]);
  const gAng = vira > 0.02 ? [...cantos].sort((a, b) => a - b) : Array.from({ length: 24 }, (_, i) => (i / 24) * 2 * Math.PI);
  const guia: P4[] = [...gAng, gAng[0]].map((a) => [...ponto(a), brilho]);
  // os dois círculos da marca nascem do próprio contorno
  const nasce = passo(t, 1.95, 2.5, assenta);
  if (nasce > 0) for (const s of [1, -1]) {
    const M = 120, q = (i: number): P4 => { const a = (i / M) * 2 * Math.PI, r = SIMBOLO.raio * nasce; return [...noChao(Math.cos(a) * r, s * SIMBOLO.dist + Math.sin(a) * r), brilho * nasce]; };
    const p0 = q(0); pontos.push([pontos[pontos.length - 1][0], pontos[pontos.length - 1][1], pontos[pontos.length - 1][2], 0], [p0[0], p0[1], p0[2], 0]);
    for (let i = 0; i <= M; i++) pontos.push(q(i));
    const u = guia[guia.length - 1]; guia.push([u[0], u[1], u[2], 0], [p0[0], p0[1], p0[2], 0]);
    for (let i = 0; i <= 5; i++) guia.push(q((i * M) / 5));
  }
  return { pontos, guia };
};

/** grua da cena 4: aproxima devagar e, no fim, sobe até ficar a pino */
export const cameraJuntos = (t: number): Camera => {
  const k = trilho(t, [
    { t: -0.2, d: 12.6, el: 1.8, y: 1136, x: 540, fov: 47 },
    { t: 2.4, d: 12.25, el: 2.7, y: 1156, x: 540, fov: 47 },
    { t: 3.7, d: 12.3, el: 3.4, y: 1198, x: 540, fov: 47 }, // abre espaço para os benefícios acima do caminhão
    { t: 6.3, d: 12.0, el: 5.0, y: 1222, x: 540, fov: 47 },
  ]);
  const s = passo(t, 6.2, 7.15, bezier(0.62, 0.02, 0.3, 1)), el = rad(mix(k.el, 89.9, s)), d = mix(k.d, 21, s), alt = mix(1.15, 0, s);
  const h = Math.cos(el) * d;
  return {
    pos: [CENTRO[0] + frente[0] * h, alt + Math.sin(el) * d, CENTRO[1] + frente[2] * h], alvo: [CENTRO[0], alt, CENTRO[1]], fov: k.fov, foco: d, abertura: 0.012,
    desloc: [-(k.x - 540) / 1080, ((k.y - 960) * (1 - s)) / 1920],
  };
};


export const camJuntos = (t: number): Camera => {
  const v = RODA.caminhao, r = trilhoRodas(4.8 + t);
  return misturaCam(camRoda(v.c, v.r, { ...r, fov: FOV_RODAS, abertura: 0.012 * v.r }), cameraJuntos(t), passo(t, -0.02, 1.25, bezier(0.45, 0, 0.15, 1)));
};

export const juntos = (t: number): EstadoCena => {
  // a luz do estúdio falha em "imprevistos"; a linha da marca continua acesa
  const falha = passo(t, 2.4, 2.52) * (1 - passo(t, 3.55, 4.05, assenta)), g = mix(1, 0.1, falha) + 0.25 * pulso(t, 3.6, 0.06, 0.25);
  const entra = (d: number) => passo(t, d, d + 0.7, assenta);
  const l = { caminhao: 1, carro: entra(0.3), moto: entra(0.42), bike: entra(0.5) };
  const [ox, oz, or] = onda(t), sobe = passo(t, 6.2, 7.0);
  const veiculos = Object.fromEntries((Object.keys(FORMACAO) as NomeVeiculo[]).map((n) => {
    const f = FORMACAO[n], giro = n === "caminhao" ? 5.2 * 4.8 + 0.9 * Math.sin(4.8 * 0.7) + 5.6 * (1 - Math.exp(-t * 1.4)) / 1.4 : 0;
    return [n, { ...TINTA[n], leve: n === "carro" ? 0 : n === "caminhao" ? passo(t, 0.55, 1.0) : 1, x: f.p[0], z: f.p[1], rot: f.rot, giroRodas: giro, grupos: acesos(l[n] * mix(1, 0.55, falha)), ...(n !== "caminhao" && t < 1.5 ? { onda: [ox, oz, or] as V3, sombra: l[n] } : {}) }];
  }));
  const abre = passo(t, 0.1, 1.2, assenta);
  const { pontos, guia } = linhaGrupo(t);
  const c: [number, number] = [mix(0, CENTRO[0], abre), mix(0, CENTRO[1], abre)];
  const base = estudio({ h: 4.05, L: 6.1, g: g * 1.1, desl: 1.2, az: 58 * 0.35 }).map((q) => ({ ...q, int: q.int * (1 - abre) }));
  const P = (u: number, y: number, v: number): V3 => [CENTRO[0] + dir[0] * u + frente[0] * v, y, CENTRO[1] + dir[2] * u + frente[2] * v];
  const topo = mix(1, 0.34, passo(t, 6.2, 6.9)), lat = 1 - passo(t, 6.15, 6.65);
  const grupo = [
    { pos: P(-0.6, 4.4, 6.4), alvo: P(-0.4, 0, 4.4), larg: 4.6, alt: 2.4, int: 9 * g * abre * lat, borda: 0.3 },
    { pos: P(0, 6.4, 1.2), alvo: P(0, 0, 1.4), larg: 7.5, alt: 7, int: 4.6 * g * abre * topo, borda: 0.4 },
    { pos: P(-5, 2.6, 10), alvo: P(-0.6, 0.6, 3), larg: 5.5, alt: 1.3, int: 13 * g * abre * lat, borda: 0.25 },
    { pos: P(5.5, 2.0, 9), alvo: P(0.6, 0.6, 2.4), larg: 4.5, alt: 0.9, int: 9 * g * abre * lat, borda: 0.2 },
    { pos: P(-6.2, 2.6, -1.5), alvo: P(-1, 0.8, 2), larg: 1.4, alt: 4.6, int: 11 * g * abre * lat, borda: 0.2 },
    { pos: P(6.4, 2.8, -1.5), alvo: P(1, 0.8, 2), larg: 1.4, alt: 4.6, int: 10 * g * abre * lat, borda: 0.2 },
  ];
  const luzes = (abre < 0.999 ? [...base.filter((q) => q.int > 0.02).slice(0, 2), ...grupo] : grupo).filter((q) => q.int > 0.004);
  return {
    camera: camJuntos(t), luzes, veiculos,
    piso: { ...PISO, centro: c, alcance: mix(12, 15, abre), reflexo: mix(1, 0.62, abre) * mix(1, 0.35, sobe), vaza: 1, albedo: mix(0.022, 0.014, abre) },
    fundo: [{ pos: [-6 + CENTRO[0] * abre * 0.4, 1.6, -8 * (1 - abre * 0.5)], raio: mix(7, 9, abre), cor: [0.02 * g, 0.0213 * g, 0.025 * g] }],
    linha: { pontos, guia, quinas: t > 1.4, cor: [LARANJA[0] * 5, LARANJA[1] * 5, LARANJA[2] * 5], espessura: mix(0.022 * 0.512, 0.024, abre), piso: mix(0.7, 1.6, abre) * mix(1, 1.8, falha) * mix(1, 0.6, sobe) },
    lente: { bloom: 0.07 },
    qualidade: t > 6.2 ? 1.6 : 1,
  };
};
