import type { Plano } from '../../transitions/LinhaDoTempo';
import * as B1 from './cenas/bloco1';
import * as B2 from './cenas/bloco2';
import * as B3 from './cenas/bloco3';
import React from 'react';
import { b } from './voz';
/** Duração total. O último plano é a Abertura em tempo negativo: o último quadro encosta no primeiro. */
export const DURACAO = b(187);
const Fim: React.FC<{ T: number }> = ({ T }) => React.createElement(B1.Abertura, { T: T - DURACAO });
/** Todo corte cai numa batida (ou perto dela) da música-assinatura a 1,25x. */
export const PLANOS: Plano[] = [
  { id: 'abertura', a: b(0), C: B1.Abertura },
  { id: 'bilhetes', a: b(5.6), C: B1.OsBilhetes },
  { id: 'seu-nome', a: b(9.7), C: B1.SeuNome },
  { id: 'cachorro', a: b(12.1), C: B1.Cachorro },
  { id: 'nao-abre', a: b(16.1), C: B1.NaoAbre },
  { id: 'monstro', a: b(19.5), C: B1.OMonstro },
  { id: 'botao', a: b(22.7), C: B1.OBotao },
  { id: 'normal', a: b(27.2), C: B1.Normal },
  { id: 'bom-dia', a: b(30.2), C: B1.BomDia },
  { id: 'sozinha', a: b(35.2), C: B1.Sozinha },
  { id: 'quem', a: b(41.7), C: B1.QuemEVoce },
  { id: 'marido', a: b(44.2), C: B1.Marido },
  { id: 'fotos', a: b(51.2), C: B1.Fotos },
  { id: 'colado', a: b(55.8), C: B1.Colado },
  { id: 'corredor', a: b(61.2), C: B2.Corredor, entra: 'chicote' },
  { id: 'banheiro', a: b(66.2), C: B2.Banheiro },
  { id: 'celular', a: b(69), C: B2.OCelular },
  { id: 'video-oi', a: b(74.4), C: B2.VideoOi },
  { id: 'reacao', a: b(79.8), C: B2.Reacao },
  { id: 'mentira', a: b(83.6), C: B2.EMentira },
  { id: 'batidas', a: b(89.2), C: B2.Batidas },
  { id: 'foge', a: b(96.8), C: B2.Foge },
  { id: 'corre', a: b(100.2), C: B2.Corre },
  { id: 'ceu', a: b(104.1), C: B2.OCeu },
  { id: 'papelao', a: b(109.2), C: B2.Papelao },
  { id: 'estudio', a: b(115.6), C: B2.OEstudio },
  { id: 'corta', a: b(121.7), C: B3.Corta },
  { id: 'cola', a: b(124.7), C: B3.ACola },
  { id: 'contrato', a: b(128.9), C: B3.Contrato },
  { id: 'amo', a: b(136.2), C: B3.AmoMisterio, entra: 'flash' },
  { id: 'final', a: b(140.2), C: B3.OFinal },
  { id: 'esquecer', a: b(145.2), C: B3.Esquecer },
  { id: 'de-novo', a: b(149.2), C: B3.DeNovo, entra: 'flash' },
  { id: 'estrelas', a: b(157.7), C: B3.Estrelas },
  { id: 'cinco', a: b(161.2), C: B3.Cinco },
  { id: 'emprego', a: b(167.7), C: B3.Emprego },
  { id: 'ja-viu', a: b(173.5), C: B3.JaViu },
  { id: 'so-nao-lembra', a: b(179.6), C: B3.SoNaoLembra },
  { id: 'fim', a: b(184.3), C: Fim, entra: 'flash' },
];
