/** Linha do tempo. 100 BPM: um tempo de música dura exatamente 36 quadros. */
import { FPS, type DadosVersao } from "./dados/anuncio";

export const quadros = (s: number) => Math.round(s * FPS);
export const CONEXAO = 3;
/** Marcas do corpo do anúncio, em segundos a partir do começo da cena 3. */
export const CORPO = {
  rodas: 0,
  juntos: 4.8,
  imprevistos: 7.2,
  sozinho: 8.4,
  simbolo: 11.2,
  conversao: 12,
} as const;
export const inicioCorpo = (v: DadosVersao) => v.gancho + CONEXAO;
