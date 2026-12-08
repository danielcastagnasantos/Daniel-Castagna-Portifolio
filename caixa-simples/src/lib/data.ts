import { supabase } from "./supabase";
import type { Boleto, Forma, Lancamento, Tipo } from "./types";

const COLS = "id, data, tipo, forma, valor_centavos, categoria, descricao, criado_em";
const NETWORK = /fetch failed|network|failed to fetch|timeout|load failed/i;

export const SEM_CONEXAO = "Sem conexão com o servidor. Nada foi salvo. Confira a internet e tente de novo.";
export const humaniza = (e: { message?: string } | null | undefined) =>
  !e ? "" : NETWORK.test(e.message ?? "") ? SEM_CONEXAO : "Não foi possível concluir. Tente de novo.";

/** Busca todos os lançamentos ativos (em páginas de 1.000, até 50.000). */
export async function carregarTudo(): Promise<Lancamento[]> {
  const out: Lancamento[] = [];
  for (let p = 0; p < 50; p++) {
    const { data, error } = await supabase().from("lancamentos").select(COLS).is("excluido_em", null)
      .order("data", { ascending: false }).order("criado_em", { ascending: false }).order("id")
      .range(p * 1000, p * 1000 + 999);
    if (error) throw new Error(humaniza(error));
    out.push(...((data ?? []) as unknown as Lancamento[]));
    if ((data ?? []).length < 1000) break;
  }
  return out;
}

export interface Rascunho { id: string; data: string; tipo: Tipo; forma: Forma; valor_centavos: number; categoria: string; descricao: string | null }

/** Grava e SÓ devolve sucesso depois que o banco confirmou. Repetir o mesmo id não duplica. */
export async function criar(r: Rascunho): Promise<void> {
  const { error } = await supabase().from("lancamentos").insert(r);
  if (error && error.code !== "23505") throw new Error(humaniza(error)); // 23505 = já gravado numa tentativa anterior
}

export async function alterar(id: string, r: Omit<Rascunho, "id">): Promise<void> {
  const { data, error } = await supabase().from("lancamentos").update(r).eq("id", id).select("id");
  if (error) throw new Error(humaniza(error));
  if (!data?.length) throw new Error("Lançamento não encontrado (talvez já tenha sido excluído).");
}

export async function excluir(id: string): Promise<void> {
  const { data, error } = await supabase().from("lancamentos").update({ excluido_em: new Date().toISOString() }).eq("id", id).select("id");
  if (error) throw new Error(humaniza(error));
  if (!data?.length) throw new Error("Lançamento não encontrado.");
}

export async function temAcesso(email: string): Promise<boolean> {
  const { data, error } = await supabase().from("acesso").select("email").eq("email", email.toLowerCase());
  if (error) throw new Error(humaniza(error));
  return (data ?? []).length > 0;
}

// ---------------------------------------------------------------- boletos

const BOLETO_COLS = "id, vencimento, valor_centavos, codigo_barras, linha_digitavel, beneficiario, foto_path, pago_em, pago_forma, pago_valor_centavos, lancamento_id, criado_em";
export const BOLETOS_NAO_ATIVADOS = "Os boletos ainda não foram ativados no banco de dados. Rode o arquivo boletos.sql no Supabase (veja o README).";
const TABELA_FALTANDO = /could not find the table|relation .* does not exist|schema cache/i;

function erroBoleto(e: { message?: string; code?: string } | null | undefined): Error {
  const m = e?.message ?? "";
  if (e?.code === "42P01" || e?.code === "PGRST205" || TABELA_FALTANDO.test(m)) return new Error(BOLETOS_NAO_ATIVADOS);
  if (/boletos_linha_unica/.test(m)) return new Error("Este boleto já está na lista.");
  if (/já foi pago/.test(m)) return new Error("Este boleto já foi pago (talvez por outra pessoa). Atualize a tela.");
  if (/não encontrado/.test(m)) return new Error("Boleto não encontrado (talvez já tenha sido excluído).");
  return new Error(humaniza(e));
}

export async function carregarBoletos(): Promise<Boleto[]> {
  const { data, error } = await supabase().from("boletos").select(BOLETO_COLS).is("excluido_em", null)
    .order("vencimento", { ascending: true }).order("criado_em").limit(2000);
  if (error) throw erroBoleto(error);
  return (data ?? []) as unknown as Boleto[];
}

export interface NovoBoleto { id: string; vencimento: string; valor_centavos: number | null; codigo_barras: string; linha_digitavel: string; beneficiario: string | null }

/** Guarda a foto (se houver) e depois o boleto. Só devolve sucesso quando o banco confirmou. Repetir o mesmo id não duplica. */
export async function criarBoleto(b: NovoBoleto, foto?: Blob | null): Promise<void> {
  let foto_path: string | null = null;
  if (foto) {
    const uid = (await supabase().auth.getSession()).data.session?.user.id;
    if (!uid) throw new Error("Sua sessão acabou. Entre de novo.");
    const caminho = `${uid}/${b.id}.jpg`;
    const { error } = await supabase().storage.from("boletos").upload(caminho, foto, { contentType: "image/jpeg", upsert: false });
    if (error && !/already exists|duplicate|409/i.test(`${error.message} ${(error as { statusCode?: string }).statusCode ?? ""}`)) throw new Error(FALHA_FOTO);
    foto_path = caminho;
  }
  const { error } = await supabase().from("boletos").insert({ ...b, foto_path });
  if (error && !(error.code === "23505" && !/boletos_linha_unica/.test(error.message))) throw erroBoleto(error); // pkey repetida = já gravado
}
export const FALHA_FOTO = "Não consegui guardar a foto. Confira a internet e tente de novo.";

export async function alterarBoleto(id: string, c: { vencimento?: string; valor_centavos?: number | null; beneficiario?: string | null }): Promise<void> {
  const { data, error } = await supabase().from("boletos").update(c).eq("id", id).select("id");
  if (error) throw erroBoleto(error);
  if (!data?.length) throw erroBoleto({ message: "não encontrado" });
}
export async function excluirBoleto(id: string): Promise<void> {
  const { data, error } = await supabase().from("boletos").update({ excluido_em: new Date().toISOString() }).eq("id", id).select("id");
  if (error) throw erroBoleto(error);
  if (!data?.length) throw erroBoleto({ message: "não encontrado" });
}

/** Marca como pago e, se saiu do caixa (dinheiro/cartão), lança a saída — tudo numa única operação do banco. */
export async function pagarBoleto(p: { id: string; data: string; forma: Forma | "banco"; valor_centavos: number; lancamento_id: string }): Promise<void> {
  const { error } = await supabase().rpc("pagar_boleto", { p_id: p.id, p_data: p.data, p_forma: p.forma, p_valor_centavos: p.valor_centavos, p_lancamento_id: p.forma === "banco" ? null : p.lancamento_id });
  if (error) throw erroBoleto(error);
}
export async function desfazerPagamento(id: string): Promise<void> {
  const { error } = await supabase().rpc("desfazer_pagamento_boleto", { p_id: id });
  if (error) throw erroBoleto(error);
}

/** Endereço temporário (1 hora) para ver a foto guardada. */
export async function urlDaFoto(path: string): Promise<string> {
  const { data, error } = await supabase().storage.from("boletos").createSignedUrl(path, 3600);
  if (error || !data?.signedUrl) throw new Error("Não consegui abrir a foto.");
  return data.signedUrl;
}
