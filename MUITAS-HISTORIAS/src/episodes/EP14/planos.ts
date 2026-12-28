import type { Plano } from '../../transitions/LinhaDoTempo';
import * as B1 from './cenas/bloco1';
import * as B2 from './cenas/bloco2';
import * as B3 from './cenas/bloco3';
import * as B4 from './cenas/bloco4';
import { b } from './voz';
/** Duração total. */
export const DURACAO = b(191.3);
/** Todo corte cai numa batida (ou perto dela) da música-assinatura a 1,25x. */
export const PLANOS: Plano[] = [
  { id: 'abertura', a: b(0), C: B1.Abertura },
  { id: 'espremido', a: b(3.3), C: B1.Espremido },
  { id: 'iguais', a: b(7.6), C: B1.Iguais },
  { id: 'sou-amanha', a: b(10.4), C: B1.SouAmanha },
  { id: 'tres-anos', a: b(13.7), C: B1.TresAnos },
  { id: 'teia', a: b(16.5), C: B1.Teia },
  { id: 'vou-abrir', a: b(20), C: B1.VouAbrir },
  { id: 'braco', a: b(22.3), C: B1.Braco },
  { id: 'bolso', a: b(25.4), C: B1.Bolso },
  { id: 'sono', a: b(29.4), C: B1.Sono },
  { id: 'ultimo', a: b(34.3), C: B1.Ultimo },
  { id: 'cadeira', a: b(39.6), C: B1.Cadeira },
  { id: 'fresta', a: b(45.2), C: B2.Fresta },
  { id: 'escutei', a: b(49.4), C: B2.Escutei },
  { id: 'fenda', a: b(53), C: B2.Fenda },
  { id: 'sarou', a: b(56.6), C: B2.Sarou },
  { id: 'voltou', a: b(59.3), C: B2.Voltou },
  { id: 'dormir', a: b(62.6), C: B2.Dormir },
  { id: 'filha', a: b(66.4), C: B2.Filha },
  { id: 'abre', a: b(72), C: B2.Abre },
  { id: 'vazio', a: b(74.8), C: B2.Vazio },
  { id: 'minuto', a: b(77), C: B2.Minuto },
  { id: 'botao', a: b(80.4), C: B2.Botao },
  { id: 'gelo', a: b(84.4), C: B2.Gelo },
  { id: 'sumindo', a: b(89.8), C: B2.Sumindo },
  { id: 'senhor', a: b(94.9), C: B3.Senhor },
  { id: 'avisar', a: b(100.3), C: B3.Avisar },
  { id: 'entrar', a: b(104.4), C: B3.Entrar },
  { id: 'so-mais', a: b(108), C: B3.SoMais },
  { id: 'corri', a: b(113.6), C: B3.Corri },
  { id: 'topo', a: b(118.1), C: B3.Topo },
  { id: 'assim', a: b(121.8), C: B3.Assim },
  { id: 'queda', a: b(125.2), C: B3.Queda },
  { id: 'moco', a: b(128.9), C: B3.Moco },
  { id: 'quebrei', a: b(133.6), C: B3.Quebrei },
  { id: 'voltam', a: b(137.2), C: B3.Voltam },
  { id: 'buscar', a: b(140.4), C: B4.Buscar },
  { id: 'entrou', a: b(145), C: B4.Entrou },
  { id: 'levanta', a: b(149.4), C: B4.Levanta },
  { id: 'quem', a: b(154), C: B4.Quem },
  { id: 'ninguem', a: b(157), C: B4.Ninguem },
  { id: 'sem-mim', a: b(162.6), C: B4.SemMim },
  { id: 'veio-ver', a: b(165.8), C: B4.VeioVer },
  { id: 'pipoca', a: b(170.6), C: B4.Pipocas },
  { id: 'de-maos', a: b(177.6), C: B4.DeMaos },
  { id: 'assina', a: b(181), C: B4.Assina },
  { id: 'nao-abre', a: b(184.2), C: B4.NaoAbre },
];
