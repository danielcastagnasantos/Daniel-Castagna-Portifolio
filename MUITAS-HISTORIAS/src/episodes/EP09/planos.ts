import type { Plano } from '../../transitions/LinhaDoTempo';
import * as B1 from './cenas/bloco1';
import * as B2 from './cenas/bloco2';
import * as B3 from './cenas/bloco3';
import { b } from './voz';
/** Duração total: 135 batidas. Termina no cartão PARTE 2; em laço, a badalada das 22:00 reabre o vídeo. */
export const DURACAO = b(135);
/** Todo corte cai numa batida (ou perto dela) da música-assinatura a 1,25x. */
export const PLANOS: Plano[] = [
  { id: 'abertura', a: b(0), C: B1.Abertura },
  { id: 'em-pe', a: b(6.2), C: B1.EmPe },
  { id: 'discurso', a: b(9.3), C: B1.Discurso },
  { id: 'frase', a: b(17), C: B1.Frase },
  { id: 'ninguem', a: b(19.6), C: B1.Ninguem },
  { id: 'cansado', a: b(23.7), C: B1.Cansado },
  { id: 'pe-sujo', a: b(28.7), C: B1.PeSujo },
  { id: 'gravata', a: b(31.7), C: B1.DeGravata },
  { id: 'arroz', a: b(33.8), C: B1.ArrozCena },
  { id: 'so-eu', a: b(37), C: B1.SoEu },
  { id: 'bolo', a: b(39.4), C: B2.BoloTres },
  { id: 'flores', a: b(44.5), C: B2.Flores },
  { id: 'namorada', a: b(49), C: B2.Namorada },
  { id: 'pedra', a: b(53.2), C: B2.Pedra },
  { id: 'camera', a: b(58.2), C: B2.CameraCena },
  { id: 'espera', a: b(62.4), C: B2.Espera },
  { id: 'dez-da-noite', a: b(66.9), C: B2.DezDaNoite },
  { id: 'play', a: b(72.8), C: B2.Play },
  { id: 'dez-e-um', a: b(77.9), C: B3.DezEUm },
  { id: 'portas', a: b(80.8), C: B3.PortasCena },
  { id: 'andando', a: b(89.6), C: B3.Andando },
  { id: 'obedecendo', a: b(96.6), C: B3.Obedecendo },
  { id: 'zoom-1', a: b(103.7), C: B3.Zoom1 },
  { id: 'zoom-2', a: b(106.7), C: B3.Zoom2 },
  { id: 'era-eu', a: b(111), C: B3.EraEu },
  { id: 'reacao', a: b(113.7), C: B3.Reacao },
  { id: 'filmando', a: b(115.7), C: B3.FilmandoCena },
  { id: 'nao-vou', a: b(122.2), C: B3.NaoVou },
  { id: 'parte-2', a: b(131.2), C: B3.Parte2 },
];
