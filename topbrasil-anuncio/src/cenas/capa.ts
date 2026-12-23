/** Imagem da capa: os quatro veículos sobre o símbolo, vistos de um pouco mais alto. */
import type { EstadoCena } from "../estudio/tipos";
import { cameraJuntos, juntos } from "./juntos";

export const capa = (): EstadoCena => {
  const e = juntos(4.6), c = cameraJuntos(4.6), [ax, , az] = c.alvo, el = (11.5 * Math.PI) / 180, d = 15.2;
  const h = Math.hypot(c.pos[0] - ax, c.pos[2] - az), ux = (c.pos[0] - ax) / h, uz = (c.pos[2] - az) / h;
  return {
    ...e,
    camera: { ...c, pos: [ax + ux * Math.cos(el) * d, 0.9 + Math.sin(el) * d, az + uz * Math.cos(el) * d], alvo: [ax, 0.9, az], foco: d, abertura: 0.006, desloc: [0, (1040 - 960) / 1920] },
    veiculos: Object.fromEntries(Object.entries(e.veiculos).map(([n, v]) => [n, { ...v, leve: 0 }])),
    lente: { ...e.lente, vinheta: 0.3 },
  };
};
