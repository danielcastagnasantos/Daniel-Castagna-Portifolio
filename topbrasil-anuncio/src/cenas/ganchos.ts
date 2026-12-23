/** Cena 1 em três versões. Mesmo carro, três jeitos de prender nos primeiros dois segundos. */
import type { EstadoCena, Luz, V3 } from "../estudio/tipos";
import { acelera, acesos, assenta, bezier, camOrbita, FAROL, lim, misturaCam, mix, passo, PISO, pulso, TINTA, vezes } from "./base";

const NADA: V3 = [0, 0, 0];
/** partida de farol: golpe, hesitação, brilho cheio */
const partida = (t: number, em: number) => {
  const u = t - em;
  if (u < 0) return 0;
  return u < 0.045 ? 0.55 * (u / 0.045) : u < 0.1 ? mix(0.55, 0.08, (u - 0.045) / 0.055) : mix(0.08, 1, assenta(lim((u - 0.1) / 0.16))) + 0.9 * pulso(u, 0.17, 0.05, 0.13);
};
const luzesFarol = (k1: number, k2: number) => ({ ...acesos(1), 1: [15 * k1, 15.6 * k1, 17 * k1] as V3, 2: [11 * k2, 11.5 * k2, 12.6 * k2] as V3, 3: [1.6 * k2, 1.65 * k2, 1.8 * k2] as V3, 4: NADA });
/** réguas de luz finas ao longo do carro: desenham capô, teto e coluna sem chapar o para-brisa */
const reguas = (int: number, abre = 1, y = 3.0): Luz[] => [
  { pos: [-0.2, y, 1.15], alvo: [-0.2, 0, 0.55], larg: 0.34 * abre, alt: 7.4, int, borda: 0.05 },
  { pos: [-0.2, y, -1.15], alvo: [-0.2, 0, -0.55], larg: 0.34 * abre, alt: 7.4, int: int * 0.85, borda: 0.05 },
];

/** A — Emocional: tela preta, o farol acende e a luz revela a silhueta. */
export const ganchoA = (t: number): EstadoCena => {
  const k1 = partida(t, 0.22), k2 = partida(t, 0.62), sil = passo(t, 0.75, 2.5, bezier(0.3, 0, 0.3, 1));
  const z = passo(t, 0, 3.1, bezier(0.2, 0, 0.6, 1)), sai = passo(t, 2.72, 3.12, acelera);
  return {
    camera: camOrbita({ c: [mix(1.35, 1.75, sai), 0.62, mix(0.05, 0.4, sai)], az: mix(69, 60, z), alt: mix(0.52, 0.66, z), d: mix(8.3, 7.2, z) - 1.9 * sai, fov: 34, x: mix(566, 590, z), y: 1192, abertura: 0.012, foco: mix(6.6, 5.6, z) - 1.7 * sai }),
    luzes: [
      ...reguas(15 * sil, mix(0.35, 1, sil)),
      { pos: [mix(-4.4, 0.2, sil), 1.35, 5.4], alvo: [0.4, 0.6, 0], larg: 6.5, alt: 0.34, int: 7 * passo(t, 1.05, 2.5), borda: 0.08 },
      { pos: [5.8, 1.7, -3.6], alvo: [1.6, 0.6, 0], larg: 0.7, alt: 2.8, int: 9 * passo(t, 0.9, 2.2), borda: 0.12 },
      { pos: [-3.8, 2.2, 3.8], alvo: [-1, 0.8, 0], larg: 0.8, alt: 2.6, int: 7 * passo(t, 1.3, 2.7), borda: 0.12 },
    ].filter((l) => l.int > 0.01) as Luz[],
    veiculos: { carro: { ...TINTA.carro, grupos: luzesFarol(k1, k2), varre: [0.3, mix(0.44, 1.02, passo(t, 0.22, 0.6, assenta)), 0.05, 1] } },
    farol: { pos: FAROL, cor: vezes([1, 1.02, 1.08], 4.6 * k2 + 1.1 * k1), dir: [1, -0.075, 0] },
    nevoa: 0.075, piso: { ...PISO, centro: [1, 0], alcance: 12, reflexo: 0.9 },
    fundo: [{ pos: [-7, 1.2, -4], raio: 6, cor: vezes([0.018, 0.0192, 0.0225], sil) }],
    lente: { bloom: 0.13, espalha: 0.92, risco: 0.16 },
  };
};

/** B — Curiosidade: colado no farol, LED por LED; a câmera recua e o carro encara quem assiste. */
export const ganchoB = (t: number): EstadoCena => {
  const k1 = Math.min(1, partida(t, 0.12) * 1.1), k2 = partida(t, 1.12), rec = passo(t, 0.55, 3.55, bezier(0.5, 0, 0.16, 1)), sil = passo(t, 1.3, 2.9);
  const macro = camOrbita({ c: [2.17, 0.705, 0.74], az: mix(50, 58, passo(t, 0, 1.4)), alt: 0.76, d: 1.55, fov: 26, x: 540, y: 1120, abertura: 0.02, foco: 1.53 });
  const sai = passo(t, 3.26, 3.72, acelera);
  const frente = camOrbita({ c: [1.6, 0.66, mix(0, 0.62, sai)], az: mix(90, 78, sai), alt: 0.74, d: 7.5 - 3.4 * sai, fov: 34, x: 540, y: 1190, abertura: 0.012, foco: 6.4 - 3.4 * sai });
  return {
    camera: misturaCam(macro, frente, rec),
    luzes: [
      ...reguas(13 * sil, mix(0.4, 1, sil)),
      { pos: [2.2, 1.7, 4.2], alvo: [1.7, 0.6, 0], larg: 0.7, alt: 2.6, int: 9 * passo(t, 0.9, 2.4), borda: 0.15 },
      { pos: [2.2, 1.7, -4.2], alvo: [1.7, 0.6, 0], larg: 0.7, alt: 2.6, int: 9 * passo(t, 1.2, 2.6), borda: 0.15 },
      { pos: [3.9, 1.5, 2.6], alvo: [2.2, 0.7, 0.7], larg: 0.5, alt: 1.2, int: 3.2 * passo(t, 0.15, 0.9) * (1 - passo(t, 1.4, 2.4)), borda: 0.1 },
    ].filter((l) => l.int > 0.01) as Luz[],
    veiculos: { carro: { ...TINTA.carro, grupos: luzesFarol(k1, k2), varre: [0.3, mix(0.42, 1.02, passo(t, 0.12, 0.95, bezier(0.3, 0, 0.3, 1))), 0.035, 1] } },
    farol: { pos: FAROL, cor: vezes([1, 1.02, 1.08], 4.4 * k2 + 0.9 * k1), dir: [1, -0.075, 0] },
    nevoa: 0.07 * rec, piso: { ...PISO, centro: [1, 0], alcance: 12, reflexo: 0.9 },
    fundo: [{ pos: [-9, 1.4, 0], raio: 6.5, cor: vezes([0.02, 0.0213, 0.025], sil) }],
    lente: { bloom: 0.13, espalha: 0.92, risco: 0.16 },
  };
};

/** C — Identificação: carro em movimento; em "parasse" tudo morre e sobra o pisca-alerta. */
const PARA = 1.2, V0 = 15;
const andou = (t: number) => { const d = 0.42, u = Math.max(0, t - PARA); return V0 * (Math.min(t, PARA) + (u < d ? u - (u * u) / (2 * d) : d / 2)); };
export const ganchoC = (t: number): EstadoCena => {
  const s = andou(t), morre = passo(t, PARA + 0.12, PARA + 0.52), falha = t > PARA && t < PARA + 0.5 ? 0.45 + 0.55 * Math.sign(Math.sin(t * 95) + 0.25) : 1;
  const vivo = (1 - morre) * Math.max(0.05, falha), nasce = passo(t, 0, 0.22);
  const bate = (em: number) => (t < em ? 0 : t < em + 0.3 ? assenta(lim((t - em) / 0.07)) : Math.exp(-(t - em - 0.3) / 0.035));
  const pisca = Math.max(bate(2.4), bate(3), bate(3.6), bate(1.8));
  const treme = (1 - passo(t, PARA, PARA + 0.3)) * 0.0045, freia = pulso(t, PARA + 0.3, 0.26, 0.18) * 0.02;
  const k = passo(t, 0, 4.4, bezier(0.2, 0, 0.5, 1)), sai = passo(t, 3.95, 4.3, acelera);
  const tubos: Luz[] = [0, 1, 2, 3].map((i) => { const x = ((((i * 4.4 - s) % 17.6) + 17.6) % 17.6) - 8; return { pos: [x, 3.0, 0.6] as V3, alvo: [x, 0, 0.6] as V3, larg: 0.6, alt: 8, int: 30 * vivo * nasce * passo(x, -8, -6) * (1 - passo(x, 7.4, 9.4)), borda: 0.12, giro: Math.PI / 2 }; });
  const ambar: V3 = [1, 0.3, 0.018], a: V3 = vezes(ambar, 17 * pisca);
  return {
    camera: camOrbita({ c: [1.15 + Math.sin(t * 41) * treme, 0.6 + Math.sin(t * 53 + 1) * treme - freia, 0.1], az: mix(58, 66, k), alt: 0.6, d: mix(7.9, 7.4, k) - 1.4 * sai, fov: 34, x: mix(548, 540, k), y: 1192, abertura: 0.012, foco: mix(6.3, 5.7, k) - 1.4 * sai }),
    luzes: [
      ...tubos,
      { pos: [-0.8, 1.5, 5.2], alvo: [0, 0.6, 0], larg: 7, alt: 0.4, int: 5 * vivo * nasce, borda: 0.1 },
      { pos: [5.8, 1.7, -3.6], alvo: [1.6, 0.6, 0], larg: 0.7, alt: 2.8, int: 7 * vivo * nasce + 2.4 * passo(t, 1.8, 2.6), borda: 0.12 },
      ...reguas(2.6 * passo(t, 1.75, 2.6), 0.6),
    ].filter((l) => l.int > 0.01) as Luz[],
    veiculos: { carro: { ...TINTA.carro, y: 0, giroRodas: s / 0.359, grupos: { ...luzesFarol(vivo * nasce, vivo * nasce), 1: t < PARA + 0.5 ? vezes([15, 15.6, 17], vivo * nasce) : a } } },
    farol: { pos: FAROL, cor: t < PARA + 0.5 ? vezes([1, 1.02, 1.08], 3 * vivo * nasce) : vezes(ambar, 5 * pisca), dir: [1, -0.075, 0] },
    nevoa: 0.05, piso: { ...PISO, centro: [1, 0], alcance: 13, reflexo: 0.9 },
    fundo: [{ pos: [-7, 1.2, -4], raio: 6, cor: vezes([0.018, 0.0192, 0.0225], 0.8 * vivo * nasce + 0.25) }],
    lente: { bloom: 0.13, espalha: 0.92, risco: 0.16 },
    qualidade: t < PARA + 0.4 ? 1.5 : 1,
  };
};
