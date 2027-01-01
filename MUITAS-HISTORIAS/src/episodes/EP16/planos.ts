import type { Plano } from '../../transitions/LinhaDoTempo';
import * as B1 from './cenas/bloco1';
import * as B2 from './cenas/bloco2';
import * as B3 from './cenas/bloco3';
import * as B4 from './cenas/bloco4';
import { b, m, M0, MAC } from './voz';
export const DURACAO = b(210.5);
/** Na dança o corte entra um tico antes do tempo forte, junto com a preparação do gesto. */
const c = (n: number) => m(n) - 0.3 * MAC;
export const PLANOS: Plano[] = [
  { id: 'abertura', a: 0, C: B1.Abertura }, { id: 'nada', a: b(6.1), C: B1.Nada }, { id: 'acordei', a: b(10.4), C: B1.Acordei }, { id: 'pao', a: b(16.3), C: B1.PaoAmor }, { id: 'desci', a: b(19.1), C: B1.Desci },
  { id: 'bom-dia', a: b(22.7), C: B1.BomDia }, { id: 'vira', a: b(24.3), C: B1.Vira }, { id: 'coragem', a: b(26.3), C: B1.Coragem }, { id: 'tao-ruim', a: b(32.6), C: B1.TaoRuim }, { id: 'botao', a: b(36.5), C: B1.OBotao }, { id: 'debito', a: b(40.2), C: B1.Debito },
  { id: 'viaturas', a: b(43.5), C: B2.Viatura3 }, { id: 'ferrou', a: b(48.4), C: B2.Ferrou }, { id: 'larga', a: b(53.6), C: B2.Larga }, { id: 'que-pao', a: b(59), C: B2.QuePao }, { id: 'a-mao', a: b(61.7), C: B2.AMao }, { id: 'ue', a: b(63.9), C: B2.Ue }, { id: 'conta', a: b(65.9), C: B2.Conta }, { id: 'tenso', a: b(69.4), C: B2.Tenso },
  { id: 'toca', a: M0, C: B2.Toca }, { id: 'mac1', a: c(0), C: B2.Mac1 }, { id: 'mac2', a: c(4), C: B2.Mac2 }, { id: 'mac3', a: c(6), C: B2.Mac3 }, { id: 'mac4', a: c(8), C: B2.Mac4 }, { id: 'mac5', a: c(10), C: B2.Mac5 }, { id: 'mac-quadril', a: c(12), C: B2.MacQ }, { id: 'mac6', a: c(13.5), C: B2.Mac6 },
  { id: 'volta', a: m(16), C: B2.Volta }, { id: 'tava', a: b(96.7), C: B2.Tava }, { id: 'larga2', a: b(101.4), C: B2.Larga2 },
  { id: 'comi', a: b(104.8), C: B3.Comi }, { id: 'corri', a: b(108.6), C: B3.Corri }, { id: 'ajudou', a: b(110.4), C: B3.Ajudou, entra: 'chicote' }, { id: 'bike', a: b(114.2), C: B3.Bike }, { id: 'lenda', a: b(118.8), C: B3.Lenda, entra: 'chicote' }, { id: 'autografo', a: b(121.9), C: B3.Autografo }, { id: 'que-fiz', a: b(125.3), C: B3.QueFiz }, { id: 'beco', a: b(129.5), C: B3.OBeco }, { id: 'comigo', a: b(132.2), C: B3.Comigo }, { id: 'crime', a: b(136.6), C: B3.OCrime }, { id: 'roubei', a: b(143.6), C: B3.Roubei },
  { id: 'lembrei', a: b(149.1), C: B4.Lembrei }, { id: 'linda', a: b(152.6), C: B4.Linda, entra: 'flash' }, { id: 'nao-era', a: b(157.5), C: B4.NaoEra }, { id: 'luminaria', a: b(160.4), C: B4.Luminaria }, { id: 'interruptor', a: b(163.9), C: B4.Interruptor }, { id: 'poste', a: b(171), C: B4.Poste }, { id: 'bairro', a: b(173.5), C: B4.OBairro }, { id: 'entregar', a: b(177.8), C: B4.Entregar, entra: 'flash' }, { id: 'fui-eu', a: b(181.5), C: B4.FuiEu }, { id: 'nao-quer', a: b(187.4), C: B4.NaoQuer }, { id: 'escondeu', a: b(191.6), C: B4.Escondeu }, { id: 'foto', a: b(196.7), C: B4.Foto3h }, { id: 'so-pao', a: b(201.8), C: B4.SoPao }, { id: 'parte2', a: b(206), C: B4.Parte2 },
];
