/** Tudo o que se troca sem mexer em animação: contato, textos e as três versões do teste A/B. */
import { z } from "zod";

export const FPS = 60;
export const LARGURA = 1080;
export const ALTURA = 1920;

export const COR = {
  laranja: "#EB6609",
  preto: "#050506",
  branco: "#FFFFFF",
  grafite: "#17181B",
  whatsapp: "#25D366",
} as const;

export const esquema = z.object({
  versao: z.enum(["a", "b", "c"]),
  /** true: usa os quadros 3D já renderizados (public/placas); false: calcula o 3D ao vivo */
  placas: z.boolean(),
  /** pasta dos quadros dentro de public */
  pasta: z.string(),
  legendas: z.boolean(),
  /** master: mixagem final; pistas: voz, trilha e efeitos separados */
  audio: z.enum(["master", "pistas", "nenhum"]),
  consultora: z.string(),
  cargo: z.string(),
  telefone: z.string(),
  chamada: z.string(),
  aviso: z.string(),
});
export type Props = z.infer<typeof esquema>;

export const padrao: Omit<Props, "versao"> = {
  placas: false,
  pasta: "placas",
  legendas: true,
  audio: "master",
  consultora: "Thays Miranda",
  cargo: "Consultora de Proteção Veicular",
  telefone: "(27) 99514-3506",
  chamada: "Solicite sua cotação",
  aviso: "Consulte condições e coberturas",
};

export type Versao = Props["versao"];

/** Palavra com o instante em que aparece (s, dentro da cena). */
export type Palavra = { s: string; t: number; cor?: "laranja" };
export type Bloco = { linhas: Palavra[][]; tam: number; y: number; sai: number };
/** Legenda: palavra e instante em que é dita (s, do começo do vídeo). */
export type Fala = { s: string; t: number }[];

export type DadosVersao = {
  id: string;
  titulo: string;
  plano: "gancho-a" | "gancho-b" | "gancho-c";
  /** duração do gancho; a cena 2 tem sempre 3 s e o corpo começa em seguida */
  gancho: number;
  total: number;
  textos: Bloco[];
  /** texto da cena 2, com tempos a partir do começo dela */
  conexao: Bloco;
  falas: (Fala | null)[];
};
