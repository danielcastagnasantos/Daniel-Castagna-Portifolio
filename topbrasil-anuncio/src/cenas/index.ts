import type { NomeVeiculo } from "../estudio/nucleo";
import type { Cena } from "../estudio/tipos";
import { capa } from "./capa";
import { detalhes } from "./detalhes";
import { ganchoA, ganchoB, ganchoC } from "./ganchos";
import { juntos } from "./juntos";
import { rodas } from "./rodas";

/** Planos 3D do filme. Cada um é renderizado uma vez e reaproveitado nas três versões. */
export const PLANOS: Record<string, { cena: Cena; dur: number; modelos: NomeVeiculo[] }> = {
  "gancho-a": { cena: ganchoA, dur: 3, modelos: ["carro"] },
  "gancho-b": { cena: ganchoB, dur: 3.6, modelos: ["carro"] },
  "gancho-c": { cena: ganchoC, dur: 4.2, modelos: ["carro"] },
  detalhes: { cena: detalhes, dur: 3, modelos: ["carro"] },
  juntos: { cena: juntos, dur: 7.4, modelos: ["bike", "moto", "carro", "caminhao"] },
  capa: { cena: capa, dur: 1 / 60, modelos: ["bike", "moto", "carro", "caminhao"] },
  rodas: { cena: rodas, dur: 4.8, modelos: ["bike", "moto", "carro", "caminhao"] },
};
