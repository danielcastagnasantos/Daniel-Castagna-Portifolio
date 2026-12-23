import type { NomeVeiculo } from "./nucleo";

export type V3 = [number, number, number];

/** Softbox: retângulo luminoso no espaço, em metros. */
export type Luz = {
  pos: V3;
  alvo: V3;
  larg: number;
  alt: number;
  int: number;
  cor?: V3;
  /** difusão da borda, em metros */
  borda?: number;
  /** degradê ao longo da altura: 0 uniforme, 1 apaga uma das pontas */
  grad?: number;
  giro?: number;
};

export type EstadoVeiculo = {
  x?: number; y?: number; z?: number; rot?: number; escala?: number;
  /** ângulo das rodas em radianos */
  giroRodas?: number;
  tinta?: V3; tintaBorda?: V3; tintaMat?: [number, number, number, number];
  /** emissão por grupo: 1 assinatura/DRL, 2 módulos, 3 refletores, 4 lanternas, 5 detalhes */
  grupos?: Record<number, V3>;
  /** varredura do DRL em |z| local: de, até, suavidade, ativo */
  varre?: [number, number, number, number];
  /** varredura: só aparece o que está dentro deste círculo no chão (centro x, centro z, raio) */
  onda?: [number, number, number];
  /** 0 a 1: fração dos subquadros desenhada com a malha leve (planos abertos) */
  leve?: number;
  /** intensidade da sombra de contato */
  sombra?: number;
};

export type EstadoCena = {
  camera: { pos: V3; alvo: V3; fov: number; giro?: number; foco?: number; abertura?: number; perto?: number; desloc?: [number, number] };
  luzes: Luz[];
  veiculos: Partial<Record<NomeVeiculo, EstadoVeiculo>>;
  ambiente?: V3;
  piso?: { f0?: number; rug?: number; albedo?: number; alcance?: number; centro?: [number, number]; espalha?: number; reflexo?: number; /** perda do reflexo por metro de altura */ some?: number; /** 1: o reflexo se dissolve no piso; 0: escurece */ vaza?: number };
  farol?: { pos: [V3, V3]; cor: V3; dir: V3 };
  linha?: {
    /** x, y, z, intensidade */
    pontos: [number, number, number, number][];
    /** versão com poucos pontos, usada para calcular reflexo e luz difusa */
    guia?: [number, number, number, number][];
    cor: V3; espessura?: number;
    /** a guia tem quinas e trechos longos: soma todos os segmentos */
    quinas?: boolean;
    /** quanto a linha ilumina o piso */
    piso?: number;
  };
  /** halos de fundo: centro, raio e cor (atrás dos veículos) */
  fundo?: { pos: V3; raio: number; cor: V3 }[];
  nevoa?: number;
  exposicao?: number;
  lente?: { bloom?: number; limiar?: number; espalha?: number; vinheta?: number; contraste?: number; grao?: number; /** risco anamórfico dos faróis */ risco?: number };
  /** multiplicador de amostras do trecho (movimentos rápidos pedem mais) */
  qualidade?: number;
};

export type Cena = (t: number) => EstadoCena;

/** Obturador de 180° a 60 quadros por segundo: tempo de exposição de cada quadro. */
export const OBTURADOR = 0.5 / 60;
