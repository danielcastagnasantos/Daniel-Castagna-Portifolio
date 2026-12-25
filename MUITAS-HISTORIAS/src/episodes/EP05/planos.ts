import type { Plano } from '../../transitions/LinhaDoTempo';
import * as B1 from './cenas/bloco1';
import * as B2 from './cenas/bloco2';
import * as B3 from './cenas/bloco3';
import * as B4 from './cenas/bloco4';
import { BAT } from './voz';
/** Duração total, em segundos. */
export const DURACAO = 91.4;
/** Todo corte cai numa batida da música-assinatura (a 1,25x). `b(n)` = n-ésima batida. */
const b = (n: number) => n * BAT;
export const PLANOS: Plano[] = [
  { id: 'cidade', a: 0, C: B1.Abertura },
  { id: 'menos-eu', a: b(4), C: B1.MenosEu },
  { id: 'padeiro', a: b(6), C: B1.OPadeiro },
  { id: 'barbeiro', a: b(8), C: B1.OBarbeiro },
  { id: 'estatua', a: b(10), C: B1.AEstatua },
  { id: 'floricultura', a: b(14), C: B1.AFloricultura, entra: 'chicote' },
  { id: 'dois-buques', a: b(18), C: B1.DoisBuques },
  { id: 'so-um', a: b(23), C: B1.SoUm },
  { id: 'escandalo', a: b(26), C: B1.Escandalo },
  { id: 'jornal', a: b(28), C: B1.OJornal },
  { id: 'raio-x', a: b(32), C: B1.RaioX, entra: 'flash' },
  { id: 'so-cabe-uma', a: b(36), C: B1.SoCabeUma },
  { id: 'nao-ligava', a: b(40), C: B1.NaoLigava },
  { id: 'marina', a: b(42), C: B1.AMarina },
  { id: 'dois-anos', a: b(45), C: B2.DoisAnos },
  { id: 'anota', a: b(48), C: B2.Anota },
  { id: 'romantico', a: b(51), C: B2.Romantico },
  { id: 'toda-sexta', a: b(54), C: B2.TodaSexta, entra: 'chicoteE' },
  { id: 'a-trabalho', a: b(59), C: B2.ATrabalho },
  { id: 'cerimonia', a: b(62), C: B2.Cerimonia },
  { id: 'unico-fiel', a: b(66), C: B2.UnicoFiel },
  { id: 'dedico', a: b(72), C: B2.Dedico },
  { id: 'congelou', a: b(77.5), C: B2.Congelou },
  { id: 'da-prancheta', a: b(78.5), C: B2.DaPrancheta },
  { id: 'e', a: b(83), C: B2.Ehh },
  { id: 'um-toca', a: b(85), C: B3.UmToca },
  { id: 'mensagem', a: b(87), C: B3.AMensagem },
  { id: 'todos-tocam', a: b(88.5), C: B3.TodosTocam },
  { id: 'caiu-a-ficha', a: b(90.5), C: B3.CaiuAFicha },
  { id: 'com-a-minha', a: b(95), C: B3.ComAMinha },
  { id: 'disfarca', a: b(97), C: B3.Disfarca },
  { id: 'estatua-disfarca', a: b(102), C: B3.EstatuaDisfarca },
  { id: 'chega', a: b(105), C: B3.Chega },
  { id: 'contrataram', a: b(109), C: B3.Contrataram },
  { id: 'ficha-padeiro', a: b(113), C: B3.F1 },
  { id: 'ficha-barbeiro', a: b(117), C: B3.F2 },
  { id: 'ficha-prefeito', a: b(120.5), C: B3.F3 },
  { id: 'e-eu', a: b(125.5), C: B3.EEu },
  { id: 'aprovado', a: b(127), C: B3.Aprovado },
  { id: 'perai', a: b(131.5), C: B3.Perai },
  { id: 'sua-mae', a: b(136.5), C: B4.SuaMae },
  { id: 'holofote', a: b(139), C: B4.Holofote },
  { id: 'aguentava', a: b(141), C: B4.Aguentava },
  { id: 'nunca-namorou', a: b(146), C: B4.NuncaNamorou },
  { id: 'acaba-hoje', a: b(150.5), C: B4.AcabaHoje },
  { id: 'renovar', a: b(154), C: B4.Renovar },
  { id: 'custa', a: b(158.5), C: B4.Custa },
  { id: 'ja-paguei', a: b(160), C: B4.JaPaguei },
  { id: 'abraco', a: b(162.5), C: B4.Abraco },
  { id: 'comemora', a: b(166), C: B4.Comemora },
  { id: 'final', a: b(169), C: B4.Final },
];
