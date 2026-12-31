import { FPS } from "../ritmo";
import dados from "./falas.json";
/** Tempos do vídeo de feliz ano novo: os mesmos pontos do som (audio/felizano.py) e do objeto 3D (objetos/objeto.py --filme felizano). */
export const F = Object.fromEntries(Object.entries(dados.marcas).map(([k, v]) => [k, Math.round(v * FPS)])) as Record<keyof typeof dados.marcas, number>;
export const DUR = Math.round(dados.duracao * FPS);
export const dita = (n: number) => (dados.palavras as [string, number][])[n][1] * FPS;
