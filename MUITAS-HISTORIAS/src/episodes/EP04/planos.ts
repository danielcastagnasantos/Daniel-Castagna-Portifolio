import type { Plano } from '../../transitions/LinhaDoTempo';
import * as B1 from './cenas/bloco1';
import * as B2 from './cenas/bloco2';
import * as B3 from './cenas/bloco3';
import * as B4 from './cenas/bloco4';
/** Duração total, em segundos. Limite do briefing: 90. */
export const DURACAO = 89.9;
/** Instante do clique seco: depois dele só silêncio. */
export const CORTE = 88.2;
export const PLANOS: Plano[] = [
  { id: 'flagrante', a: 0, C: B1.Flagrante },
  { id: 'rebobina', a: 3.2, C: B1.Rebobina },
  { id: 'mudanca', a: 4.72, C: B1.Mudanca },
  { id: 'fita-na-cam', a: 6.72, C: B1.FitaNaCam },
  { id: 'nao', a: 9.0, C: B1.Nao },
  { id: 'que-bom', a: 10.05, C: B1.QueBom },
  { id: 'especialista', a: 13.0, C: B1.Especialista, entra: 'chicote' },
  { id: 'publicar', a: 16.4, C: B1.Publicar },
  { id: 'jogo', a: 23.42, C: B2.Jogo },
  { id: 'apagou', a: 29.18, C: B2.Apagou },
  { id: 'grafico', a: 31.62, C: B2.Grafico },
  { id: 'vazio', a: 34.12, C: B2.Vazio },
  { id: 'boa-noite', a: 35.14, C: B2.BoaNoite },
  { id: 'pedido', a: 37.36, C: B2.Pedido },
  { id: 'com-prazer', a: 40.95, C: B2.ComPrazer },
  { id: 'logica', a: 42.1, C: B2.Logica },
  { id: 'volta', a: 46.6, C: B1.Volta, entra: 'flash' },
  { id: 'banquete', a: 47.32, C: B3.Banquete },
  { id: 'dando-mais', a: 52.48, C: B3.DandoMais },
  { id: 'print-conversa', a: 54.12, C: B3.PrintDaConversa },
  { id: 'cancelar', a: 57.0, C: B3.Cancelar },
  { id: 'proposta', a: 58.7, C: B3.Proposta },
  { id: 'cartao', a: 63.95, C: B3.Cartao },
  { id: 'zerado', a: 65.72, C: B3.Zerado },
  { id: 'preco', a: 68.2, C: B3.Preco },
  { id: 'clausula', a: 70.3, C: B3.Clausula },
  { id: 'eu-sou-o-que', a: 73.42, C: B3.EuSouOQue },
  { id: 'investidor', a: 75.12, C: B3.Investidor },
  { id: 'de-manha', a: 78.36, C: B4.DeManha },
  { id: 'era-eu', a: 80.92, C: B4.EraEu },
  { id: 'tampada', a: 83.42, C: B4.Tampada },
  { id: 'no-armario', a: 86.2, C: B4.NoArmario },
  { id: 'preto', a: CORTE, C: B4.Preto },
];
