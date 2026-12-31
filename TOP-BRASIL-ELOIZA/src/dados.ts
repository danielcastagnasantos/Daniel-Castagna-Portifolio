import { getInputProps } from "remotion";
/** Dados das consultoras: o único lugar onde nome, telefone e Instagram aparecem. `tam` é o corpo do nome no fechamento e na capa. */
const COMUM = { cargo: "Consultora de Proteção Veicular", chamada: "SOLICITE SUA COTAÇÃO", aviso: "Consulte as condições de cada modalidade." };
export const CONSULTORAS = {
  eloiza: { ...COMUM, nome: "ELOIZA", tam: 156, tamCapa: 104, whatsapp: "(27) 99960-5156", instagram: "@eloiza.topbrasil" },
  thays: { ...COMUM, nome: "THAYS MIRANDA", tam: 104, tamCapa: 92, whatsapp: "(27) 99514-3506", instagram: "@thays.topbrasil" },
  isabela: { ...COMUM, nome: "ISABELA OLIVEIRA", tam: 96, tamCapa: 76, whatsapp: "(27) 99278-2683", instagram: "@isabelacampelof" },
};
export const CONTATO = CONSULTORAS[(getInputProps() as { consultora?: keyof typeof CONSULTORAS }).consultora ?? "eloiza"];
export const COR = { laranja: "#EB6609", claro: "#FF7A1F", whatsapp: "#25D366" };
