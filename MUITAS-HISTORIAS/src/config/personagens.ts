/** Elenco. Cada definição é só dados: para criar alguém novo, copie uma linha e troque cabelo, cores e medidas. */
export type EstiloCabelo = 'leo' | 'curto' | 'coque' | 'longo' | 'black' | 'rabo' | 'cacheado' | 'bone' | 'careca' | 'franja' | 'topete' | 'vilao' | 'chanel' | 'leoCrianca';
export type Roupa = 'moletom' | 'camiseta' | 'camisa' | 'vestido' | 'blazer' | 'vilao' | 'cardigan';
export interface Def {
  id: string;
  pele: string;
  cabelo: string;
  estilo: EstiloCabelo;
  iris: string;
  roupa: Roupa;
  cor: string;
  cor2: string;
  calca: string;
  sapato: string;
  pernas: number;
  tronco: number;
  larg: number;
  cab: number; // escala da cabeça
  mangaCurta?: boolean;
  oculos?: string;
  bigode?: string;
  barba?: string;
  saia?: boolean;
  gravata?: string;
  brinco?: boolean;
  mochila?: string;
  seed: number;
}
const d = (o: Partial<Def> & Pick<Def, 'id' | 'seed'>): Def => ({
  pele: '#F6C9A0', cabelo: '#4A2C1B', estilo: 'curto', iris: '#4C8DDB', roupa: 'camiseta', cor: '#3FB6A8', cor2: '#fff', calca: '#34406B', sapato: '#FFFFFF',
  pernas: 200, tronco: 250, larg: 246, cab: 1, ...o,
});
export const LEO = d({ id: 'leo', seed: 1, estilo: 'leo', cabelo: '#5C3521', iris: '#1FA187', roupa: 'moletom', cor: '#FFC42E', cor2: '#E89B17', calca: '#263463', sapato: '#FFFFFF' });
export const LEO6 = d({ id: 'leo6', seed: 2, estilo: 'leoCrianca', cabelo: '#6B4025', iris: '#1FA187', roupa: 'moletom', cor: '#FFC42E', cor2: '#E89B17', calca: '#263463', pernas: 96, tronco: 158, larg: 190, cab: 0.94 });
export const LEO11 = d({ id: 'leo11', seed: 3, estilo: 'leo', cabelo: '#62391F', iris: '#1FA187', roupa: 'moletom', cor: '#FFC42E', cor2: '#E89B17', calca: '#263463', pernas: 142, tronco: 200, larg: 214, cab: 0.97 });
export const PAI = d({ id: 'pai', seed: 4, estilo: 'topete', cabelo: '#3A221A', iris: '#1FA187', roupa: 'camisa', cor: '#7FC8F2', cor2: '#FFFFFF', calca: '#4B4F63', sapato: '#5A3524', pernas: 285, tronco: 300, larg: 288, cab: 1.02, bigode: '#3A221A', gravata: '#E2473F' });
export const MAE = d({ id: 'mae', seed: 5, estilo: 'longo', cabelo: '#A6442B', iris: '#8A5A33', roupa: 'cardigan', cor: '#EE6C8A', cor2: '#FFF0D8', calca: '#5D4A8C', sapato: '#B23A5B', pernas: 245, tronco: 262, larg: 236, cab: 1, brinco: true });
export const IRMAO = d({ id: 'irmao', seed: 6, estilo: 'cacheado', cabelo: '#4B2A1C', iris: '#1FA187', roupa: 'camiseta', cor: '#4FBF67', cor2: '#FFF3C4', calca: '#8A5A3C', sapato: '#E2473F', pernas: 120, tronco: 172, larg: 198, cab: 0.96, mangaCurta: true, oculos: '#E2473F' });
export const GRAVITUS = d({ id: 'gravitus', seed: 7, estilo: 'vilao', pele: '#D9C3E6', cabelo: '#1D1530', iris: '#9B3DFF', roupa: 'vilao', cor: '#2D2347', cor2: '#8B3DFF', calca: '#221A38', sapato: '#6A2BD9', pernas: 330, tronco: 330, larg: 318, cab: 1.04, barba: '#1D1530' });
export const PROFA = d({ id: 'profa', seed: 8, estilo: 'coque', pele: '#8D5A3A', cabelo: '#2A1A18', iris: '#6B4A2A', roupa: 'blazer', cor: '#F07C3C', cor2: '#FFF6E6', calca: '#3C3560', sapato: '#2A2044', pernas: 250, tronco: 262, larg: 240, oculos: '#FFD93B', saia: true });
export const PROFE = d({ id: 'profe', seed: 9, estilo: 'careca', pele: '#EDB98D', cabelo: '#8C8C99', iris: '#4C8DDB', roupa: 'blazer', cor: '#4C7A5B', cor2: '#F5E9C8', calca: '#6B5A45', sapato: '#3B2A24', pernas: 262, tronco: 300, larg: 310, bigode: '#8C8C99', gravata: '#B8433B' });
export const BIA = d({ id: 'bia', seed: 10, estilo: 'black', pele: '#9C6440', cabelo: '#2B1B1E', iris: '#7A4B22', roupa: 'camiseta', cor: '#B45CE6', cor2: '#FFD93B', calca: '#3D6CB5', sapato: '#FFFFFF', pernas: 196, tronco: 236, larg: 226, mangaCurta: true, brinco: true });
export const CAIO = d({ id: 'caio', seed: 11, estilo: 'bone', pele: '#C98B5E', cabelo: '#2C6FD1', iris: '#5A3A20', roupa: 'camiseta', cor: '#F2614C', cor2: '#FFFFFF', calca: '#4B4F63', sapato: '#2A2044', pernas: 224, tronco: 250, larg: 250, mangaCurta: true });
export const NINA = d({ id: 'nina', seed: 12, estilo: 'rabo', pele: '#FBD6B4', cabelo: '#E9A53A', iris: '#4C8DDB', roupa: 'camiseta', cor: '#3FC1C9', cor2: '#FFFFFF', calca: '#E8588A', sapato: '#FFFFFF', pernas: 190, tronco: 226, larg: 214, mangaCurta: true, saia: true });
export const TOM = d({ id: 'tom', seed: 13, estilo: 'franja', pele: '#F3D0A2', cabelo: '#20202E', iris: '#3B2A24', roupa: 'moletom', cor: '#5C7CFA', cor2: '#3B57C9', calca: '#2F2F45', sapato: '#E2473F', pernas: 188, tronco: 240, larg: 262, oculos: '#2A2044' });
export const DONA = d({ id: 'dona', seed: 14, estilo: 'chanel', pele: '#F0C49C', cabelo: '#D9D6E3', iris: '#6E8E6A', roupa: 'vestido', cor: '#8C6BD8', cor2: '#FFE28A', calca: '#8C6BD8', sapato: '#5A3524', pernas: 196, tronco: 240, larg: 250, oculos: '#E2473F', saia: true });
export const FORTE = d({ id: 'forte', seed: 15, estilo: 'curto', pele: '#B5764A', cabelo: '#1F1618', iris: '#5A3A20', roupa: 'camiseta', cor: '#E8433C', cor2: '#FFD93B', calca: '#2F3A5F', sapato: '#2A2044', pernas: 232, tronco: 300, larg: 342, mangaCurta: true, barba: '#1F1618' });
export const VOADOR = d({ id: 'voador', seed: 16, estilo: 'topete', pele: '#F6C9A0', cabelo: '#E9A53A', iris: '#4C8DDB', roupa: 'camiseta', cor: '#3D6CF0', cor2: '#FFD93B', calca: '#2B3E8C', sapato: '#E2473F', pernas: 220, tronco: 250, larg: 252 });
// figurantes: variações que custam uma linha
export const FAISCA = d({ ...PROFA, id: 'faisca', seed: 17, estilo: 'rabo', pele: '#F9D2B0', cabelo: '#D9502A', iris: '#3E8E5A', roupa: 'camiseta', cor: '#2F9E8F', cor2: '#FFD93B', calca: '#3C3560', sapato: '#FFFFFF', oculos: undefined, saia: false, mangaCurta: true, pernas: 215 });
export const GELO = d({ id: 'gelo', seed: 18, estilo: 'topete', pele: '#A9704A', cabelo: '#ECEBF7', iris: '#4C8DDB', roupa: 'moletom', cor: '#7FD0F0', cor2: '#4C9CCB', calca: '#3D4A7A', sapato: '#FFFFFF', pernas: 210 });
export const ELENCO = { LEO, LEO6, LEO11, PAI, MAE, IRMAO, GRAVITUS, PROFA, PROFE, BIA, CAIO, NINA, TOM, DONA, FORTE, VOADOR };
// EP02 — churrascaria
export const GARCOM = d({ id: 'garcom', seed: 21, estilo: 'topete', pele: '#E8B48A', cabelo: '#2B1B1E', iris: '#5A3A20', roupa: 'blazer', cor: '#3A2A4C', cor2: '#FFFFFF', calca: '#2A2044', sapato: '#1B1630', pernas: 236, tronco: 262, larg: 232, gravata: '#F0483E', bigode: '#2B1B1E' });
export const GARCOM2 = d({ ...GARCOM, id: 'garcom2', seed: 22, estilo: 'black', pele: '#8D5A3A', cabelo: '#1F1618', bigode: undefined, pernas: 210, larg: 250 });
export const GERENTE = d({ id: 'gerente', seed: 23, estilo: 'careca', pele: '#F0BE98', cabelo: '#5A3524', iris: '#4C7A5B', roupa: 'blazer', cor: '#B8433B', cor2: '#FFF6E6', calca: '#3A2A4C', sapato: '#1B1630', pernas: 190, tronco: 270, larg: 316, bigode: '#5A3524', gravata: '#FFC933' });
export const SEG1 = d({ id: 'seg', seed: 24, estilo: 'careca', pele: '#B5764A', cabelo: '#1F1618', iris: '#5A3A20', roupa: 'camiseta', cor: '#262A44', cor2: '#FFFFFF', calca: '#1D2036', sapato: '#111425', pernas: 246, tronco: 320, larg: 364, cab: 0.92, mangaCurta: true, oculos: '#1B1630' });
export const SEG2 = d({ ...SEG1, seed: 25, estilo: 'curto', pele: '#F0C49C', cabelo: '#8C5A34', pernas: 210, tronco: 296, larg: 388, barba: '#8C5A34', oculos: undefined });
export const ENTREGADOR = d({ id: 'entregador', seed: 26, estilo: 'bone', pele: '#C98B5E', cabelo: '#F0483E', iris: '#5A3A20', roupa: 'camiseta', cor: '#F0483E', cor2: '#FFFFFF', calca: '#34406B', sapato: '#FFFFFF', pernas: 220, tronco: 250, larg: 244, mangaCurta: true });
export const CLI1 = d({ id: 'cli1', seed: 27, estilo: 'chanel', pele: '#F6C9A0', cabelo: '#5B3A8C', iris: '#4C8DDB', roupa: 'cardigan', cor: '#3FC1C9', cor2: '#FFF6E6', calca: '#5D4A8C', sapato: '#F0483E', brinco: true });
export const CLI2 = d({ id: 'cli2', seed: 28, estilo: 'cacheado', pele: '#9C6440', cabelo: '#2B1B1E', iris: '#5A3A20', roupa: 'camisa', cor: '#8FD08A', cor2: '#fff', calca: '#4B4F63', sapato: '#5A3524', larg: 270, barba: '#2B1B1E' });
export const CLI3 = d({ id: 'cli3', seed: 29, estilo: 'coque', pele: '#FBD6B4', cabelo: '#D9D6E3', iris: '#6E8E6A', roupa: 'vestido', cor: '#F2614C', cor2: '#FFE28A', calca: '#8C6BD8', sapato: '#7A3FF2', oculos: '#7A3FF2' });
export const CLI4 = d({ id: 'cli4', seed: 30, estilo: 'franja', pele: '#E8B48A', cabelo: '#C9772E', iris: '#3E8E5A', roupa: 'camiseta', cor: '#5C7CFA', cor2: '#fff', calca: '#34406B', sapato: '#FFFFFF', larg: 236, mangaCurta: true });
