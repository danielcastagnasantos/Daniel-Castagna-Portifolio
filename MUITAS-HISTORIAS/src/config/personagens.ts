/** Elenco. Cada definição é só dados: para criar alguém novo, copie uma linha e troque cabelo, cores e medidas. */
export type EstiloCabelo = 'leo' | 'curto' | 'coque' | 'longo' | 'black' | 'rabo' | 'cacheado' | 'bone' | 'careca' | 'franja' | 'topete' | 'vilao' | 'chanel' | 'leoCrianca' | 'coqueTia';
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
  /** cueca samba-canção de coração (com saia: true, que deixa as pernas de fora) */
  cueca?: boolean;
  /** chinelo de dedo nesta cor; o pé aparece (e está sujo de terra) */
  chinelo?: string;
  /** olho pesado e avermelhado o tempo todo */
  chapado?: boolean;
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
// EP03 — as outras famílias
export const MARCIA = d({ id: 'marcia', seed: 41, estilo: 'cacheado', pele: '#E8B48A', cabelo: '#C4452E', iris: '#5A3A20', roupa: 'vestido', cor: '#19A79A', cor2: '#FFE28A', calca: '#19A79A', sapato: '#F0483E', pernas: 176, tronco: 252, larg: 296, oculos: '#7A3FF2', brinco: true, saia: true });
export const JOAQUIM = d({ id: 'joaquim', seed: 42, estilo: 'careca', pele: '#F3CBA5', cabelo: '#ECEBF3', iris: '#4C7A9B', roupa: 'cardigan', cor: '#7A5A3C', cor2: '#F5E9C8', calca: '#4B4F63', sapato: '#5A3524', pernas: 178, tronco: 240, larg: 250, bigode: '#ECEBF3', oculos: '#2A2044' });
export const VET = d({ id: 'vet', seed: 43, estilo: 'rabo', pele: '#8D5A3A', cabelo: '#241618', iris: '#6B4A2A', roupa: 'blazer', cor: '#F7F9FF', cor2: '#59C3B4', calca: '#3C7F96', sapato: '#FFFFFF', pernas: 224, tronco: 250, larg: 234 });
export const DONATHOR = d({ id: 'thor', seed: 44, estilo: 'rabo', pele: '#D99A6C', cabelo: '#3A1F1B', iris: '#3E8E5A', roupa: 'camiseta', cor: '#F2317F', cor2: '#FFF15C', calca: '#2B2150', sapato: '#6FE9FF', pernas: 226, tronco: 250, larg: 252, mangaCurta: true });
export const CRIANCA = d({ id: 'crianca', seed: 45, estilo: 'black', pele: '#9C6440', cabelo: '#2B1B1E', iris: '#7A4B22', roupa: 'camiseta', cor: '#FF8A3D', cor2: '#FFFFFF', calca: '#3D6CB5', sapato: '#F0483E', pernas: 104, tronco: 160, larg: 190, cab: 0.94, mangaCurta: true, brinco: true });
export const ELEGANTE = d({ id: 'elegante', seed: 46, estilo: 'coque', pele: '#F7D3B5', cabelo: '#B9B0D6', iris: '#6E5AA8', roupa: 'blazer', cor: '#5B2A86', cor2: '#FFF6E6', calca: '#5B2A86', sapato: '#1B1630', pernas: 214, tronco: 258, larg: 236, brinco: true, saia: true });
export const VOVO1 = d({ id: 'vovo1', seed: 47, estilo: 'careca', pele: '#F3CBA5', cabelo: '#F0483E', iris: '#4C8DDB', roupa: 'vestido', cor: '#F0483E', cor2: '#FFF3B0', calca: '#F0483E', larg: 262, oculos: '#2A2044' });
export const VOVO2 = d({ id: 'vovo2', seed: 48, estilo: 'careca', pele: '#A9704A', cabelo: '#FFC933', iris: '#5A3A20', roupa: 'vestido', cor: '#7A3FF2', cor2: '#FFD0E4', calca: '#7A3FF2', larg: 290 });
export const VOVO3 = d({ id: 'vovo3', seed: 49, estilo: 'careca', pele: '#FBD6B4', cabelo: '#3FC1C9', iris: '#6E8E6A', roupa: 'vestido', cor: '#2F9E8F', cor2: '#FFF', calca: '#2F9E8F', larg: 232 });
/** Léo detetive (Operação Caramelo) */
export const LEO_DET: Def = { ...LEO, roupa: 'blazer', cor: '#C39A5B', cor2: '#FFF6E6', gravata: '#2A2044' };
// EP04 — Craude no PC. O Craude, o Gato e o Sherex têm rig próprio em src/characters/.
export const NARRADOR = d({ id: 'narrador', seed: 61, estilo: 'cacheado', pele: '#E3AE82', cabelo: '#2B1B1E', iris: '#6B4A2A', roupa: 'moletom', cor: '#2F7BF2', cor2: '#1C56BD', calca: '#4B4F63', sapato: '#FFFFFF', pernas: 196, tronco: 248, larg: 244 });
// EP05 — Santa Fidélia. Cidade e elenco próprios; todos adultos.
export const NANDO = d({ id: 'nando', seed: 71, estilo: 'franja', pele: '#EDB98D', cabelo: '#4A2A1C', iris: '#2F8F6B', roupa: 'cardigan', cor: '#1FA08F', cor2: '#FFF6E6', calca: '#4B4F63', sapato: '#FFFFFF', gravata: '#F0483E', pernas: 200, tronco: 250, larg: 240 });
export const MARINA = d({ id: 'marina', seed: 72, estilo: 'longo', pele: '#D79A6C', cabelo: '#2E1A2B', iris: '#8A5A33', roupa: 'blazer', cor: '#7A3FF2', cor2: '#FFFFFF', calca: '#4A2A9C', sapato: '#2A2044', pernas: 214, tronco: 248, larg: 226, brinco: true, saia: true });
export const PADEIRO = d({ id: 'padeiro', seed: 73, estilo: 'curto', pele: '#F3C39B', cabelo: '#8C4A24', iris: '#4C7A5B', roupa: 'camisa', cor: '#FFFDF6', cor2: '#FFFFFF', calca: '#7C8FC9', sapato: '#5A3524', pernas: 184, tronco: 268, larg: 324, bigode: '#8C4A24' });
export const BARBEIRO = d({ id: 'barbeiro', seed: 74, estilo: 'topete', pele: '#9C6440', cabelo: '#1F1618', iris: '#5A3A20', roupa: 'camisa', cor: '#F2614C', cor2: '#FFFFFF', calca: '#2A2044', sapato: '#1B1630', pernas: 236, tronco: 256, larg: 232, gravata: '#2A2044', barba: '#1F1618' });
export const MEDICO = d({ id: 'medico', seed: 75, estilo: 'careca', pele: '#F6CDA8', cabelo: '#D9D6E3', iris: '#4C8DDB', roupa: 'blazer', cor: '#F7F9FF', cor2: '#8FD8E8', calca: '#3C7F96', sapato: '#FFFFFF', pernas: 222, tronco: 252, larg: 236, oculos: '#2A2044', gravata: '#3C7F96' });
export const PREFEITO = d({ id: 'prefeito', seed: 76, estilo: 'topete', pele: '#F0BE98', cabelo: '#C9CBD9', iris: '#5A3A20', roupa: 'blazer', cor: '#26315E', cor2: '#FFFFFF', calca: '#26315E', sapato: '#111425', pernas: 176, tronco: 286, larg: 344, bigode: '#C9CBD9', gravata: '#FFC933' });
export const FLORISTA = d({ id: 'florista', seed: 77, estilo: 'cacheado', pele: '#FBD6B4', cabelo: '#E0632E', iris: '#3E8E5A', roupa: 'vestido', cor: '#4FBF67', cor2: '#FFE28A', calca: '#4FBF67', sapato: '#F0483E', pernas: 190, tronco: 248, larg: 262, brinco: true, saia: true });
export const MAMAE = d({ id: 'mamae', seed: 78, estilo: 'chanel', pele: '#EDB98D', cabelo: '#B8A6CF', iris: '#2F8F6B', roupa: 'vestido', cor: '#FF5FA2', cor2: '#FFF3B0', calca: '#FF5FA2', sapato: '#7A3FF2', pernas: 156, tronco: 236, larg: 274, oculos: '#7A3FF2', brinco: true, saia: true });
export const NAM1 = d({ id: 'nam1', seed: 79, estilo: 'longo', pele: '#F6C9A0', cabelo: '#C4452E', iris: '#4C8DDB', roupa: 'vestido', cor: '#3FC1C9', cor2: '#fff', calca: '#3FC1C9', sapato: '#F0483E', saia: true, brinco: true });
export const NAM2 = d({ id: 'nam2', seed: 80, estilo: 'black', pele: '#8D5A3A', cabelo: '#241618', iris: '#6B4A2A', roupa: 'cardigan', cor: '#FFC933', cor2: '#FFFFFF', calca: '#7A3FF2', sapato: '#FFFFFF', larg: 232, saia: true, brinco: true });
export const NAM3 = d({ id: 'nam3', seed: 81, estilo: 'rabo', pele: '#FBD6B4', cabelo: '#E9A53A', iris: '#6E8E6A', roupa: 'blazer', cor: '#F2317F', cor2: '#FFF6E6', calca: '#2B2150', sapato: '#2A2044', larg: 228, pernas: 222 });
export const HOM1 = d({ id: 'hom1', seed: 82, estilo: 'cacheado', pele: '#B5764A', cabelo: '#2B1B1E', iris: '#5A3A20', roupa: 'camiseta', cor: '#5C7CFA', cor2: '#fff', calca: '#34406B', sapato: '#FFFFFF', larg: 262, mangaCurta: true });
export const HOM2 = d({ id: 'hom2', seed: 83, estilo: 'bone', pele: '#F3CBA5', cabelo: '#4FBF67', iris: '#4C8DDB', roupa: 'moletom', cor: '#FF8A3D', cor2: '#D96A20', calca: '#4B4F63', sapato: '#F0483E', larg: 252 });
export const HOM3 = d({ id: 'hom3', seed: 84, estilo: 'curto', pele: '#E8B48A', cabelo: '#1F1618', iris: '#5A3A20', roupa: 'camisa', cor: '#8FD08A', cor2: '#fff', calca: '#5A3524', sapato: '#2A2044', larg: 286, bigode: '#1F1618' });
/** A estátua do fundador é um personagem todo de pedra. */
const pedra = { pele: '#B4B9C9', cabelo: '#878DA3', iris: '#7B8299', cor: '#9CA2B6', cor2: '#C9CDD9', calca: '#8C92A8', sapato: '#7B8299' };
export const FUNDADOR = d({ id: 'fundador', seed: 85, estilo: 'topete', roupa: 'blazer', ...pedra, bigode: '#7B8299', gravata: '#7B8299', larg: 270 });
export const PEDRA1 = d({ id: 'pedra1', seed: 86, estilo: 'chanel', roupa: 'vestido', ...pedra, saia: true });
export const PEDRA2 = d({ id: 'pedra2', seed: 87, estilo: 'longo', roupa: 'vestido', ...pedra, cor: '#A9AFC2', calca: '#A9AFC2', saia: true });
// EP06 — Zeca (25 anos), a Morte e a vó. ZECA_BEBE a ZECA_JOVEM são só para o álbum de partidas de dominó.
export const ZECA = d({ id: 'zeca', seed: 91, estilo: 'cacheado', pele: '#D9986A', cabelo: '#3B2118', iris: '#6B4A2A', roupa: 'moletom', cor: '#FFC933', cor2: '#F0483E', calca: '#3E5FA8', sapato: '#F0483E', pernas: 206, tronco: 250, larg: 244 });
export const ZECA_CRIANCA = d({ ...ZECA, id: 'zeca7', seed: 92, estilo: 'leoCrianca', roupa: 'camiseta', cor: '#4FBF67', pernas: 110, tronco: 190, larg: 200, mangaCurta: true });
export const ZECA_JOVEM = d({ ...ZECA, id: 'zeca15', seed: 93, estilo: 'franja', roupa: 'moletom', cor: '#2A2044', cor2: '#7A3FF2', calca: '#4B4F63', pernas: 190, tronco: 230, larg: 220 });
export const MORTE = d({ id: 'morte', seed: 94, estilo: 'careca', pele: '#E9E4F7', cabelo: '#E9E4F7', iris: '#7A5BD6', roupa: 'vestido', cor: '#3A2F6B', cor2: '#3A2F6B', calca: '#3A2F6B', sapato: '#FF8FB4', pernas: 96, tronco: 360, larg: 268, saia: true });
export const VOCIDA = d({ id: 'vocida', seed: 95, estilo: 'chanel', pele: '#D9986A', cabelo: '#F4F1FA', iris: '#6B4A2A', roupa: 'cardigan', cor: '#B24BC9', cor2: '#FFE28A', calca: '#5C4A9C', sapato: '#7A3FF2', pernas: 130, tronco: 226, larg: 270, oculos: '#2A2044', brinco: true, saia: true });
export const VOCIDA_JOVEM = d({ ...VOCIDA, id: 'vocida0', seed: 96, cabelo: '#7A6270', cor: '#3FA7A0' });
export const ZECA_BANHO = d({ ...ZECA, id: 'zecab', seed: 97, roupa: 'camiseta', cor: ZECA.pele, cor2: ZECA.pele, mangaCurta: true });
// EP07 — Condomínio Flor do Ipê: Téo, Lia e os vizinhos. Todos adultos.
export const TEO = d({ id: 'teo', seed: 101, estilo: 'cacheado', pele: '#C98A5E', cabelo: '#2A1A1C', iris: '#6B4A2A', roupa: 'moletom', cor: '#FF7A35', cor2: '#D9551B', calca: '#3A4A7C', sapato: '#FFFFFF', pernas: 194, tronco: 244, larg: 238 });
export const LIA = d({ id: 'lia', seed: 102, estilo: 'longo', pele: '#F7CDA8', cabelo: '#7A2A3C', iris: '#2F8F6B', roupa: 'cardigan', cor: '#19B8A6', cor2: '#FFF6E6', calca: '#2B5F86', sapato: '#FFD93B', pernas: 202, tronco: 238, larg: 220 });
export const CLAUDIO = d({ id: 'claudio', seed: 103, estilo: 'careca', pele: '#F0BE96', cabelo: '#4A3428', iris: '#4C7A9B', roupa: 'camisa', cor: '#3D6CB5', cor2: '#FFFFFF', calca: '#5A4A3C', sapato: '#2A2044', pernas: 186, tronco: 258, larg: 284, bigode: '#4A3428', gravata: '#F0483E' });
export const BRUNO = d({ id: 'bruno', seed: 104, estilo: 'curto', pele: '#8D5A3A', cabelo: '#1F1618', iris: '#5A3A20', roupa: 'camiseta', cor: '#2A2044', cor2: '#FF8FB8', calca: '#6B7285', sapato: '#F0483E', pernas: 236, tronco: 318, larg: 366, mangaCurta: true, barba: '#1F1618' });
export const BARBEIRO7 = d({ id: 'barb7', seed: 105, estilo: 'topete', pele: '#E8B48A', cabelo: '#C9772E', iris: '#3E8E5A', roupa: 'camisa', cor: '#F2F5FF', cor2: '#fff', calca: '#2A2044', sapato: '#1B1630', larg: 246, bigode: '#C9772E' });
export const DENTISTA = d({ id: 'dentista', seed: 106, estilo: 'rabo', pele: '#9C6440', cabelo: '#241618', iris: '#6B4A2A', roupa: 'blazer', cor: '#E9FBFF', cor2: '#59C3B4', calca: '#3C7F96', sapato: '#FFFFFF', larg: 232 });
export const CHEFE = d({ id: 'chefe7', seed: 107, estilo: 'topete', pele: '#F6C9A0', cabelo: '#8E93A8', iris: '#4C8DDB', roupa: 'blazer', cor: '#5B2A86', cor2: '#FFFFFF', calca: '#3A1A5A', sapato: '#1B1630', pernas: 206, tronco: 262, larg: 292, gravata: '#FFD93B' });
// EP08 — Vito (vê a data da morte), Juca (o melhor amigo) e o cara do pastel.
export const VITO = d({ id: 'vito', seed: 108, estilo: 'topete', pele: '#F3C49C', cabelo: '#2B1D3A', iris: '#3E8E5A', roupa: 'moletom', cor: '#6CC04A', cor2: '#3F8F2E', calca: '#3A4A7C', sapato: '#FFFFFF', pernas: 200, tronco: 244, larg: 226 });
/** De armadura: a calça foi amarrar a porta, sobrou a samba-canção. */
export const VITO_CUECA = d({ ...VITO, id: 'vito2', calca: '#F3C49C', sapato: '#FFFFFF' });
export const JUCA = d({ id: 'juca', seed: 109, estilo: 'cacheado', pele: '#8D5A3A', cabelo: '#2A1A1C', iris: '#5A3A20', roupa: 'camiseta', cor: '#FF6B4A', cor2: '#FFE28A', calca: '#4B4F63', sapato: '#FFD93B', pernas: 180, tronco: 252, larg: 292, mangaCurta: true });
export const PASTEL = d({ id: 'pasteleiro', seed: 110, estilo: 'careca', pele: '#F0BE96', cabelo: '#6B3A2A', iris: '#4C7A9B', roupa: 'camiseta', cor: '#3FC1C9', cor2: '#fff', calca: '#6B7285', sapato: '#7A5A3C', pernas: 170, tronco: 262, larg: 330, mangaCurta: true, barba: '#6B3A2A' });
/** EP09/EP10: o Nando de pijama (com a gravata que ele não lembra de ter posto) e os vizinhos da noite. */
export const NANDO_PIJ = d({ id: 'nandopij', seed: 71, estilo: 'franja', pele: '#EDB98D', cabelo: '#4A2A1C', iris: '#2F8F6B', roupa: 'camisa', cor: '#8FC1F5', cor2: '#FFFFFF', calca: '#7FB0E8', sapato: '#8A6748', pernas: 200, tronco: 250, larg: 240 });
export const NANDO_PIJG = d({ id: 'nandopijg', seed: 71, estilo: 'franja', pele: '#EDB98D', cabelo: '#4A2A1C', iris: '#2F8F6B', roupa: 'camisa', cor: '#8FC1F5', cor2: '#FFFFFF', calca: '#7FB0E8', sapato: '#8A6748', gravata: '#F0483E', pernas: 200, tronco: 250, larg: 240 });
export const MARINA_NOITE = d({ id: 'marinanoite', seed: 72, estilo: 'longo', pele: '#D79A6C', cabelo: '#2E1A2B', iris: '#8A5A33', roupa: 'vestido', cor: '#FFFDF6', cor2: '#F1E6FF', calca: '#FFFDF6', sapato: '#D79A6C', pernas: 214, tronco: 248, larg: 226, brinco: true, saia: true });
/** EP12 — a casa da Duda e a equipe de filmagem */
export const DUDA = d({ id: 'duda', seed: 111, estilo: 'chanel', pele: '#F6CBA4', cabelo: '#E23E74', iris: '#7A4BD0', roupa: 'camisa', cor: '#6FD0C0', cor2: '#FFFFFF', calca: '#6FD0C0', sapato: '#FFD93B', pernas: 190, tronco: 238, larg: 224, brinco: true });
export const BETO = d({ id: 'beto', seed: 112, estilo: 'topete', pele: '#D39A6C', cabelo: '#3A2118', iris: '#3E8E5A', roupa: 'camisa', cor: '#4E78E0', cor2: '#FFFFFF', calca: '#4B4F63', sapato: '#8A5230', pernas: 214, tronco: 254, larg: 256, bigode: '#3A2118' });
export const DIRETOR = d({ id: 'diretor', seed: 113, estilo: 'bone', pele: '#EDB98D', cabelo: '#2A2044', iris: '#5A3A20', roupa: 'moletom', cor: '#4B4F63', cor2: '#2A2044', calca: '#8A6748', sapato: '#F0483E', pernas: 172, tronco: 262, larg: 312, barba: '#C9CBD9', oculos: '#2A2044' });
export const CONTRARREGRA = d({ id: 'contrarregra', seed: 114, estilo: 'black', pele: '#9C6440', cabelo: '#241618', iris: '#6B4A2A', roupa: 'camiseta', cor: '#2A2044', cor2: '#FFD93B', calca: '#6B7285', sapato: '#FFFFFF', pernas: 206, tronco: 246, larg: 240, mangaCurta: true, brinco: true });
export const CAMERAMAN = d({ id: 'cameraman', seed: 115, estilo: 'cacheado', pele: '#F3CBA5', cabelo: '#8C4A24', iris: '#4C8DDB', roupa: 'camiseta', cor: '#2A2044', cor2: '#6FE9FF', calca: '#3D6CB5', sapato: '#F0483E', pernas: 200, tronco: 250, larg: 262, mangaCurta: true });
/** EP13 — o Ivo, a mãe, a atendente da Fábrica de Família e a enfermeira */
export const IVO = d({ id: 'ivo', seed: 116, estilo: 'curto', pele: '#F2BE92', cabelo: '#D2562A', iris: '#2F8F8A', roupa: 'camiseta', cor: '#FFC933', cor2: '#fff', calca: '#3D5A9E', sapato: '#FFFFFF', pernas: 204, tronco: 246, larg: 244, mangaCurta: true });
/** Com o casaco que ela mandou levar. */
export const IVO_CASACO = d({ ...IVO, id: 'ivo2', roupa: 'cardigan', cor: '#3E8E5A', cor2: '#FFC933', mangaCurta: false });
export const MAE_IVO = d({ id: 'maeivo', seed: 117, estilo: 'coqueTia', pele: '#EDB48A', cabelo: '#A99BB4', iris: '#7A4A2A', roupa: 'cardigan', cor: '#E4607F', cor2: '#FFF3D9', calca: '#5E4B8B', sapato: '#FFB3CB', pernas: 176, tronco: 236, larg: 258, saia: true, oculos: '#7A3FF2' });
export const ATENDENTE = d({ id: 'atendente', seed: 118, estilo: 'rabo', pele: '#B0714A', cabelo: '#2B2350', iris: '#0F8FA0', roupa: 'blazer', cor: '#17A2B0', cor2: '#FFFFFF', calca: '#0E6E7C', sapato: '#2A2044', pernas: 222, tronco: 244, larg: 222, saia: true, brinco: true });
export const ENFERMEIRA = d({ id: 'enfermeira', seed: 119, estilo: 'cacheado', pele: '#8D5A3A', cabelo: '#3A1F1A', iris: '#4B2E1A', roupa: 'camisa', cor: '#8FE0D2', cor2: '#fff', calca: '#6CC7B8', sapato: '#FFFFFF', pernas: 190, tronco: 240, larg: 246 });
/** EP14 — o Gil em cinco idades (o coral vai com ele) e a Nina em duas (amarelo e roxo) */
export const GIL = d({ id: 'gil', seed: 120, estilo: 'cacheado', pele: '#E3A878', cabelo: '#3B2216', iris: '#2F7F6B', roupa: 'camiseta', cor: '#FF6F59', cor2: '#fff', calca: '#34508F', sapato: '#FFFFFF', pernas: 200, tronco: 246, larg: 240, mangaCurta: true });
/** Amanhã: a mesma roupa. */
export const GIL_AMANHA = d({ ...GIL, id: 'gil1' });
export const GIL_NOIVO = d({ ...GIL, id: 'gil2', roupa: 'blazer', cor: '#2F3A78', cor2: '#FFFFFF', calca: '#2F3A78', sapato: '#1B1630', gravata: '#FF6F59', mangaCurta: false });
export const GIL_PAI = d({ ...GIL, id: 'gil3', roupa: 'camisa', cor: '#FFB9A8', cor2: '#fff', calca: '#8FA0C8', sapato: '#F2C14E', barba: '#5A3A28', mangaCurta: false });
export const GIL_VELHO = d({ ...GIL, id: 'gil4', cabelo: '#F1EFF8', roupa: 'blazer', cor: '#5E4B3C', cor2: '#FFF6E6', calca: '#4A3B30', sapato: '#2A2044', gravata: '#FF6F59', bigode: '#F1EFF8', oculos: '#C98A2E', pernas: 184, tronco: 238, larg: 236, mangaCurta: false });
export const NINA14 = d({ id: 'nina14', seed: 121, estilo: 'black', pele: '#A66B45', cabelo: '#2A1728', iris: '#7A4A20', roupa: 'camisa', cor: '#FFC933', cor2: '#fff', calca: '#7A3FF2', sapato: '#F0483E', pernas: 206, tronco: 236, larg: 218, brinco: true });
export const NINA_VELHA = d({ ...NINA14, id: 'nina14v', estilo: 'coqueTia', cabelo: '#D8D2E6', roupa: 'cardigan', cor: '#FFC933', cor2: '#FFF6E6', calca: '#7A3FF2', pernas: 180, tronco: 230, larg: 236, saia: true, oculos: '#F0483E' });
/** EP15 — Leleco (tangerina e verde), sempre de cueca, e o guarda que está sempre por perto */
export const LELECO = d({ id: 'leleco', seed: 122, estilo: 'cacheado', pele: '#D9966A', cabelo: '#4A2A1E', iris: '#3E7F4F', roupa: 'camiseta', cor: '#FF8A2B', cor2: '#FFF3C4', calca: '#FFFDF6', sapato: '#F4F1FF', pernas: 206, tronco: 244, larg: 226, mangaCurta: true, saia: true, cueca: true, chapado: true, barba: '#6B4130' });
/** O mesmo Leleco, virado juiz: beca por cima, cueca por baixo. */
export const LELECO_JUIZ = d({ ...LELECO, id: 'leleco-juiz', roupa: 'blazer', cor: '#2A2044', cor2: '#FF8A2B', mangaCurta: false });
export const GUARDA15 = d({ id: 'guarda15', seed: 123, estilo: 'curto', pele: '#B97F56', cabelo: '#2B1E1A', iris: '#4B3420', roupa: 'camisa', cor: '#5B8FD6', cor2: '#fff', calca: '#22335F', sapato: '#17142C', pernas: 214, tronco: 262, larg: 262, bigode: '#2B1E1A', gravata: '#22335F' });
// EP16
export const LELECO16 = d({ ...LELECO, id: 'leleco16', chinelo: '#3FC1C9' });
export const GUARDA16A = d({ ...GUARDA15, id: 'guarda16a', seed: 131, estilo: 'coque', pele: '#E9B48C', cabelo: '#7A3B22', bigode: undefined, larg: 232, tronco: 248, brinco: true });
export const GUARDA16B = d({ ...GUARDA15, id: 'guarda16b', seed: 132, estilo: 'careca', pele: '#8A5638', cabelo: '#2B1E1A', bigode: undefined, barba: '#2B1E1A', larg: 306, pernas: 190 });
export const PADEIRO16 = d({ ...PADEIRO, id: 'padeiro16', seed: 133 });
export const PADEIRO16B = d({ ...PADEIRO, id: 'padeiro16b', seed: 133, pele: '#F6F4FB' });
export const VELHINHA16 = d({ ...VOCIDA, id: 'velhinha16', seed: 134, estilo: 'coqueTia', pele: '#F0C39E', cabelo: '#C9B6F2', cor: '#FF7FA8', cor2: '#FFF3D9', calca: '#4FA79E', sapato: '#7A4A2A', pernas: 118, tronco: 210, larg: 250 });
export const MOTOBOY16 = d({ ...ENTREGADOR, id: 'motoboy16', seed: 135, estilo: 'curto', pele: '#9C6440', cabelo: '#1E1620', cor: '#FFC933', calca: '#3B3560', sapato: '#F0483E' });
export const CRIANCA16 = d({ ...CRIANCA, id: 'crianca16', seed: 136, cor: '#4FBF67' });
export const DELEGADO16 = d({ ...GUARDA15, id: 'delegado16', seed: 137, estilo: 'topete', pele: '#C98B5E', cabelo: '#8C8798', bigode: '#8C8798', roupa: 'blazer', cor: '#4A3B5E', cor2: '#F4EFFF', gravata: '#F0483E', larg: 326, tronco: 284 });
export const VIZINHO16 = d({ ...PADEIRO, id: 'vizinho16', seed: 138, estilo: 'careca', cabelo: '#6B4A2A', bigode: '#6B4A2A', cor: '#8FB8FF', cor2: '#fff', calca: '#8FB8FF' });
export const PILOTO16 = d({ ...GUARDA15, id: 'piloto16', seed: 139, pele: '#F0C39E', cabelo: '#C9762E', bigode: '#C9762E', gravata: undefined, cor: '#3E4E8C' });
