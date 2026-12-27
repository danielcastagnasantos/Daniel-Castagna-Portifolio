import type { Plano } from '../../transitions/LinhaDoTempo';
import * as B1 from './cenas/bloco1';
import * as B2 from './cenas/bloco2';
import * as B3 from './cenas/bloco3';
import React from 'react';
import { b } from './voz';
/** Duração total. O último plano é a Abertura em tempo negativo: o último quadro encosta no primeiro. */
export const DURACAO = b(183);
const Fim: React.FC<{ T: number }> = ({ T }) => React.createElement(B1.Abertura, { T: T - DURACAO });
/** Todo corte cai numa batida (ou perto dela) da música-assinatura a 1,25x. */
export const PLANOS: Plano[] = [
  { id: 'abertura', a: b(0), C: B1.Abertura },
  { id: 'o-pao', a: b(6.3), C: B1.OPao },
  { id: 'as-flores', a: b(10.7), C: B1.AsFlores },
  { id: 'o-medico', a: b(14.8), C: B1.OMedico },
  { id: 'o-comicio', a: b(20.2), C: B1.OComicio },
  { id: 'quatro-vezes', a: b(26.3), C: B1.QuatroVezes },
  { id: 'o-poder', a: b(30.7), C: B1.OPoder },
  { id: 'o-bolo', a: b(37.7), C: B1.OBolo },
  { id: 'dezenas', a: b(43.9), C: B1.Dezenas },
  { id: 'telefone', a: b(45.9), C: B1.Telefone },
  { id: 'piloto', a: b(52.4), C: B1.Piloto },
  { id: 'nao-sei', a: b(58.8), C: B1.NaoSei },
  { id: 'o-sino', a: b(65.2), C: B2.OSino },
  { id: 'defeito', a: b(70.6), C: B2.Defeito },
  { id: 'mudos', a: b(74.6), C: B2.Mudos },
  { id: 'boca-tapada', a: b(78.3), C: B2.BocaTapada },
  { id: 'hoje', a: b(81.6), C: B2.Hoje },
  { id: 'nada', a: b(86), C: B2.Nada },
  { id: 'nao-fui-eu', a: b(94.3), C: B2.NaoFuiEu },
  { id: 'ela-mente', a: b(99.9), C: B2.ElaMente },
  { id: 'mais-mentira', a: b(104.4), C: B2.MaisMentira },
  { id: 'o-presente', a: b(108.3), C: B2.OPresente },
  { id: 'canta', a: b(113.2), C: B2.Canta },
  { id: 'brava', a: b(118.2), C: B2.Brava },
  { id: 'me-ama', a: b(123.9), C: B3.MeAma },
  { id: 'amo', a: b(129.5), C: B3.Amo },
  { id: 'olham', a: b(131.8), C: B3.Olham },
  { id: 'o-pombo', a: b(134.2), C: B3.OPombo },
  { id: 'respiracao', a: b(136.6), C: B3.Respiracao },
  { id: 'nao-tocou', a: b(138.6), C: B3.NaoTocou },
  { id: 'surpresa', a: b(141.9), C: B3.Surpresa },
  { id: 'segredo', a: b(147), C: B3.Segredo },
  { id: 'mais-lindo', a: b(152.3), C: B3.MaisLindo },
  { id: 'cai', a: b(159), C: B3.Cai },
  { id: 'mae', a: b(162.4), C: B3.MaeQ },
  { id: 'pechincha', a: b(167.4), C: B3.Pechincha },
  { id: 'fim', a: b(180.1), C: Fim },
];
