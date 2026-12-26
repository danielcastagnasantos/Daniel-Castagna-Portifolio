import type { Plano } from '../../transitions/LinhaDoTempo';
import * as B1 from './cenas/bloco1';
import * as B2 from './cenas/bloco2';
import * as B3 from './cenas/bloco3';
import { b } from './voz';
/** Duração total: 192 batidas. O fim entra pelo poço do elevador e emenda no primeiro quadro. */
export const DURACAO = b(192);
/** Todo corte cai numa batida (ou perto dela) da música-assinatura a 1,25x. */
export const PLANOS: Plano[] = [
  { id: 'abertura', a: b(0), C: B1.Abertura },
  { id: 'ninguem-fala', a: b(7.5), C: B1.NinguemFala },
  { id: 'barbeiro', a: b(10), C: B1.Barbeiro },
  { id: 'dentista', a: b(17), C: B1.Dentista },
  { id: 'chefe', a: b(22.5), C: B1.Chefe },
  { id: 'vaga', a: b(30.5), C: B1.PVaga, entra: 'chicote' },
  { id: 'nenem', a: b(35), C: B1.PNenem },
  { id: 'derrubo', a: b(41), C: B1.PDerrubo },
  { id: 'presunto', a: b(45), C: B1.PPresunto },
  { id: 'ela-entrou', a: b(51.5), C: B1.ElaEntrou },
  { id: 'so-musica', a: b(57), C: B1.SoMusica },
  { id: 'baile', a: b(62.5), C: B1.Baile },
  { id: 'flutua', a: b(66.7), C: B1.Flutua },
  { id: 'paz', a: b(70.8), C: B1.Paz },
  { id: 'tres-meses', a: b(75), C: B1.TresMeses },
  { id: 'terreo', a: b(78.5), C: B1.Terreo },
  { id: 'e-hoje', a: b(82.5), C: B1.EhHoje },
  { id: 'bom-elevador', a: b(87), C: B2.BomElevador },
  { id: 'vergonha', a: b(91), C: B2.VergonhaGeral },
  { id: 'apagao', a: b(95.7), C: B2.Apagao },
  { id: 'parou', a: b(99.2), C: B2.MusicaParou },
  { id: 'gelei', a: b(104), C: B2.Gelei },
  { id: 'um-fone', a: b(107.5), C: B2.UmFoneMao },
  { id: 'nao-ouvir', a: b(110.5), C: B2.NaoOuvir },
  { id: 'eu', a: b(115), C: B2.Eu, entra: 'chicote' },
  { id: 'narra', a: b(116.5), C: B2.Narra },
  { id: 'legenda', a: b(119.5), C: B2.TemLegenda },
  { id: 'tao-alto', a: b(125), C: B2.TaoAlto },
  { id: 'pensa-1', a: b(130), C: B2.Pensa1 },
  { id: 'pensa-2', a: b(131.5), C: B2.Pensa2 },
  { id: 'nunca-falei', a: b(133.5), C: B2.NuncaFalei },
  { id: 'novela', a: b(136.4), C: B2.Novela, entra: 'chicote' },
  { id: 'torci', a: b(140.3), C: B2.Torci, entra: 'chicoteE' },
  { id: 'aguentou', a: b(145.7), C: B3.Aguentou },
  { id: 'so-um', a: b(152.4), C: B3.SoUm },
  { id: 'perder-o-final', a: b(157), C: B3.PerderOFinal },
  { id: 'me-chama', a: b(161.5), C: B3.MeChama },
  { id: 'quer-sair', a: b(166), C: B3.QuerSair },
  { id: 'preso', a: b(169.2), C: B3.Preso },
  { id: 'preso-2', a: b(172), C: B3.Preso2 },
  { id: 'agora-quero', a: b(174), C: B3.AgoraQuero },
  { id: 'festao', a: b(177), C: B3.Festao },
  { id: 'pensar-baixo', a: b(181.7), C: B3.PensarBaixo },
  { id: 'nao-aprendeu', a: b(187.7), C: B3.Grito },
];
