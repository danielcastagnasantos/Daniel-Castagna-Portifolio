import falas from "./falas.json";
import type { Bloco, DadosVersao, Fala, Versao } from "./anuncio";

const legenda = (v: Versao, i: number): Fala => falas[v][i].palavras;
export const fimDaFala = (v: Versao, i: number) => falas[v][i].fim;
const proteja: Bloco = { linhas: [[{ s: "Agora,", t: 1.42 }], [{ s: "proteja.", t: 1.76, cor: "laranja" }]], tam: 158, y: 344, sai: 2.62 };

/** As três versões do teste A/B: mesma produção, ganchos diferentes. */
export const VERSOES: Record<Versao, DadosVersao> = {
  a: {
    id: "TopBrasil-Thays-Emocional", titulo: "Emocional", plano: "gancho-a", gancho: 3, total: 24,
    textos: [{ linhas: [[{ s: "Quanto", t: 0.4 }, { s: "esforço", t: 0.52 }], [{ s: "custou", t: 0.94 }, { s: "a", t: 1.04 }, { s: "sua", t: 1.1 }], [{ s: "conquista?", t: 1.46, cor: "laranja" }]], tam: 134, y: 312, sai: 2.72 }],
    conexao: proteja, falas: [legenda("a", 0), legenda("a", 1)],
  },
  b: {
    id: "TopBrasil-Thays-Curiosidade", titulo: "Curiosidade", plano: "gancho-b", gancho: 3.6, total: 24.6,
    // o título é a própria narração, palavra por palavra: legenda por cima seria repetição
    textos: [{ linhas: [[{ s: "Você", t: 0.08 }, { s: "sabe", t: 0.46 }], [{ s: "quanto", t: 0.83 }, { s: "custa", t: 1.2 }], [{ s: "proteger", t: 1.58 }, { s: "o", t: 2.16 }], [{ s: "seu", t: 2.24, cor: "laranja" }, { s: "veículo?", t: 2.42, cor: "laranja" }]], tam: 134, y: 262, sai: 3.28 }],
    conexao: proteja, falas: [null, legenda("b", 1)],
  },
  c: {
    id: "TopBrasil-Thays-Identificacao", titulo: "Identificação", plano: "gancho-c", gancho: 4.2, total: 24.9,
    textos: [
      { linhas: [[{ s: "Se", t: 0.04 }, { s: "o", t: 0.26 }, { s: "seu", t: 0.36 }], [{ s: "veículo", t: 0.62 }], [{ s: "parasse", t: 1.14 }, { s: "hoje,", t: 1.66, cor: "laranja" }]], tam: 134, y: 312, sai: 2.06 },
      { linhas: [[{ s: "quanto", t: 2.3 }, { s: "isso", t: 2.74 }], [{ s: "afetaria", t: 2.95 }, { s: "a", t: 3.52 }], [{ s: "sua", t: 3.62 }, { s: "rotina?", t: 3.82, cor: "laranja" }]], tam: 134, y: 312, sai: 4.52 },
    ],
    conexao: proteja, falas: [null, legenda("c", 1)],
  },
};
