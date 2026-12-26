import type { Plano } from '../../transitions/LinhaDoTempo';
import * as B1 from './cenas/bloco1';
import * as B2 from './cenas/bloco2';
import * as B3 from './cenas/bloco3';
import { b } from './voz';
/** Duração total: 178,6 batidas. O último quadro (Nando dormindo na praça) é o primeiro. */
export const DURACAO = b(178.6);
/** Todo corte cai numa batida (ou perto dela) da música-assinatura a 1,25x. */
export const PLANOS: Plano[] = [
  { id: 'abertura', a: b(0), C: B1.Abertura },
  { id: 'resto', a: b(7.7), C: B1.Resto },
  { id: 'o-bolo', a: b(10.7), C: B1.OBolo },
  { id: 'as-flores', a: b(13.4), C: B1.AsFlores },
  { id: 'mais-arroz', a: b(16.5), C: B1.MaisArroz },
  { id: 'casamento', a: b(20.7), C: B1.Casamento },
  { id: 'a-noiva', a: b(25), C: B1.ANoiva },
  { id: 'bateria', a: b(28), C: B1.Bateria },
  { id: 'nao', a: b(31.6), C: B1.Nao },
  { id: 'prova-do-veu', a: b(35.7), C: B1.ProvaVeu },
  { id: 'acordado', a: b(44.2), C: B1.Acordado },
  { id: 'kit', a: b(48.2), C: B1.Kit },
  { id: 'dez-horas', a: b(54.5), C: B2.DezHoras },
  { id: 'nana', a: b(57.8), C: B2.Nana },
  { id: 'ouvi', a: b(62.3), C: B2.Ouvi },
  { id: 'dedo', a: b(65.3), C: B2.Dedo },
  { id: 'acordada', a: b(70.6), C: B2.Acordada },
  { id: 'protetor', a: b(73.4), C: B2.Protetor },
  { id: 'de-que', a: b(79.2), C: B2.DeQue },
  { id: 'da-mae', a: b(81.8), C: B2.DaMae },
  { id: 'mae-canta', a: b(85), C: B2.MaeCanta },
  { id: 'mae', a: b(90), C: B2.MaeQ },
  { id: 'cedo', a: b(91.9), C: B2.Cedo },
  { id: 'mae-legal', a: b(97.4), C: B2.MaeLegal },
  { id: 'cai-cidade', a: b(100.3), C: B2.CaiCidade },
  { id: 'e-a-noiva', a: b(105.8), C: B2.ENoiva },
  { id: 'pediu', a: b(109.3), C: B2.Pediu },
  { id: 'disse-que', a: b(117), C: B3.DisseQue },
  { id: 'sim', a: b(119.8), C: B3.Sim },
  { id: 'contou', a: b(123.5), C: B3.Contou },
  { id: 'queria-ouvir', a: b(126.8), C: B3.QueriaOuvir },
  { id: 'ajoelhei', a: b(131.7), C: B3.Ajoelhei },
  { id: 'pedido', a: b(135.6), C: B3.Pedido },
  { id: 'trinta-e-nove', a: b(142.6), C: B3.TrintaENove },
  { id: 'casorio', a: b(148), C: B3.Casorio },
  { id: 'casado', a: b(158.7), C: B3.Casado },
  { id: 'perdi', a: b(164), C: B3.Perdi },
  { id: 'filmei', a: b(168.6), C: B3.Filmei },
  { id: 'de-novo', a: b(171.2), C: B3.DeNovo },
  { id: 'fim', a: b(173.5), C: B3.Fim },
];
