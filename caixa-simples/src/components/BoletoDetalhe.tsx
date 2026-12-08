"use client";

import { useEffect, useRef, useState } from "react";
import { Banknote, Building2, CreditCard, Loader2, Pencil, Trash2, Undo2, X } from "lucide-react";
import { diasAte } from "@/lib/boleto";
import { alterarBoleto, desfazerPagamento, excluirBoleto, pagarBoleto, urlDaFoto } from "@/lib/data";
import { diaDaSemana, formatDateBR, isISODate, todayISO } from "@/lib/dates";
import { centsToInput, formatBRL, parseMoneyToCents } from "@/lib/money";
import { PAGO_LABEL, type Boleto, type FormaPagamento } from "@/lib/types";
import { CopiarCodigo } from "./CopiarCodigo";

const cx = (...c: Array<string | false | null | undefined>) => c.filter(Boolean).join(" ");

export function situacao(b: Pick<Boleto, "vencimento" | "pago_em">, hoje: string): { texto: string; tom: "ok" | "ruim" | "atencao" | "normal" } {
  if (b.pago_em) return { texto: "Pago", tom: "ok" };
  const d = diasAte(b.vencimento, hoje);
  if (d < 0) return { texto: d === -1 ? "Venceu ontem" : `Venceu há ${-d} dias`, tom: "ruim" };
  if (d === 0) return { texto: "Vence hoje", tom: "atencao" };
  if (d === 1) return { texto: "Vence amanhã", tom: "atencao" };
  return { texto: `Vence em ${d} dias`, tom: d <= 3 ? "atencao" : "normal" };
}
export const TOM: Record<string, string> = { ok: "bg-in-soft text-in", ruim: "bg-out-soft text-out", atencao: "bg-warn-soft text-warn", normal: "bg-surface-2 text-muted" };

type Modo = "ver" | "pagar" | "editar";

export function BoletoDetalhe({ boleto: b, onClose, onChanged }: { boleto: Boleto; onClose: () => void; onChanged: (msg: string) => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  const hoje = todayISO();
  const lancRef = useRef(crypto.randomUUID()); // mesma chave se tocar duas vezes em "Confirmar": não duplica a saída
  const [modo, setModo] = useState<Modo>("ver");
  const [forma, setForma] = useState<FormaPagamento>("dinheiro");
  const [valorPago, setValorPago] = useState(b.valor_centavos ? centsToInput(b.valor_centavos) : "");
  const [dataPago, setDataPago] = useState(hoje);
  const [venc, setVenc] = useState(b.vencimento);
  const [valor, setValor] = useState(b.valor_centavos ? centsToInput(b.valor_centavos) : "");
  const [quem, setQuem] = useState(b.beneficiario ?? "");
  const [confirma, setConfirma] = useState<"" | "excluir" | "desfazer">("");
  const [foto, setFoto] = useState<{ url?: string; erro?: string } | null>(null);
  const [busy, setBusy] = useState(false);
  const [erro, setErro] = useState("");

  useEffect(() => { ref.current?.showModal(); }, []);
  function abrirFoto(aberto: boolean) {
    if (!aberto || foto || !b.foto_path) return;
    setFoto({});
    urlDaFoto(b.foto_path).then((url) => setFoto({ url }), (e: Error) => setFoto({ erro: e.message }));
  }

  async function executar(fn: () => Promise<void>, msg: string) {
    setBusy(true); setErro("");
    try { await fn(); onChanged(msg); } catch (x) { setErro((x as Error).message); setBusy(false); setConfirma(""); }
  }

  function confirmarPagamento() {
    const cents = parseMoneyToCents(valorPago);
    if (cents === null || cents <= 0) return setErro("Digite quanto foi pago. Exemplo: 1.234,56");
    if (!isISODate(dataPago) || dataPago > hoje) return setErro("Escolha o dia do pagamento (não pode ser no futuro).");
    void executar(() => pagarBoleto({ id: b.id, data: dataPago, forma, valor_centavos: cents, lancamento_id: lancRef.current }),
      forma === "banco" ? "Boleto marcado como pago." : "Boleto pago e lançado como saída no caixa.");
  }
  function salvarEdicao() {
    if (!isISODate(venc)) return setErro("Escolha o dia do vencimento.");
    let cents: number | null = null;
    if (valor.trim()) { cents = parseMoneyToCents(valor); if (cents === null || cents <= 0) return setErro("O valor não está certo."); }
    void executar(() => alterarBoleto(b.id, { vencimento: venc, valor_centavos: cents, beneficiario: quem.trim() || null }), "Boleto alterado.");
  }

  const s = situacao(b, hoje);
  return (
    <dialog ref={ref} className="modal" aria-labelledby="boleto-titulo" onClose={onClose} onClick={(e) => { if (e.target === ref.current) ref.current?.close(); }}>
      <div className="flex max-h-[calc(100dvh-16px)] flex-col">
        <div className="flex items-center justify-between bg-surface-2 px-5 py-4">
          <h2 id="boleto-titulo" className="text-xl font-bold">{b.beneficiario || "Boleto"}</h2>
          <button type="button" onClick={() => ref.current?.close()} aria-label="Fechar" className="rounded-lg p-2 text-muted"><X size={22} /></button>
        </div>

        <div className="space-y-4 overflow-y-auto px-5 py-4">
          {modo === "editar" ? (
            <>
              <label className="block text-base font-semibold">Vence em
                <input type="date" value={venc} onChange={(e) => setVenc(e.target.value)} className="mt-2 h-14 w-full rounded-2xl border-2 border-border bg-surface px-4 text-lg font-normal" />
              </label>
              <label className="block text-base font-semibold">Valor (R$)
                <input value={valor} onChange={(e) => setValor(e.target.value)} inputMode="decimal" placeholder="Sem valor definido" className="tabular mt-2 h-14 w-full rounded-2xl border-2 border-border bg-surface px-4 text-right text-2xl font-bold" />
              </label>
              <label className="block text-base font-semibold">Quem cobra
                <input value={quem} onChange={(e) => setQuem(e.target.value)} maxLength={100} className="mt-2 h-14 w-full rounded-2xl border-2 border-border bg-surface px-4 text-lg font-normal" />
              </label>
            </>
          ) : (
            <>
              <div>
                <p className="text-base font-semibold text-muted">{b.pago_em ? "Vencia em" : "Vence em"}</p>
                <p className="text-2xl font-bold first-letter:uppercase">{diaDaSemana(b.vencimento)}, {formatDateBR(b.vencimento)}</p>
                <p className={cx("mt-1 inline-block rounded-full px-3 py-1 text-base font-semibold", TOM[s.tom])}>{s.texto}</p>
              </div>
              <div>
                <p className="text-base font-semibold text-muted">Valor</p>
                <p data-testid="valor-boleto" className="tabular text-3xl font-bold">{b.valor_centavos ? formatBRL(b.valor_centavos) : "Sem valor definido"}</p>
              </div>
              {b.pago_em && (
                <p role="status" className="rounded-2xl bg-in-soft px-4 py-3 text-base font-semibold text-in">
                  Pago em {formatDateBR(b.pago_em)} com {PAGO_LABEL[b.pago_forma!]}: {formatBRL(b.pago_valor_centavos ?? 0)}
                </p>
              )}
              <div>
                <p className="mb-1 text-base font-semibold">Código para pagar no banco</p>
                <CopiarCodigo linha={b.linha_digitavel} barras={b.codigo_barras} />
              </div>
              {b.foto_path && (
                <details onToggle={(e) => abrirFoto((e.target as HTMLDetailsElement).open)} className="rounded-2xl border border-border px-4 py-3">
                  <summary className="cursor-pointer text-base font-semibold">Ver a foto do boleto</summary>
                  {foto?.url ? <img src={foto.url} alt="Foto do boleto" className="mt-3 w-full rounded-xl" /> : foto?.erro ? <p role="alert" className="mt-2 text-sm text-out">{foto.erro}</p> : <Loader2 className="mx-auto mt-3 animate-spin" aria-label="Carregando a foto" />}
                </details>
              )}
            </>
          )}

          {modo === "pagar" && (
            <div className="space-y-4 rounded-2xl border-2 border-primary p-4">
              <p className="text-lg font-bold">Como foi pago?</p>
              <div role="group" aria-label="Como foi pago" className="grid gap-2">
                {([["dinheiro", "Dinheiro do caixa", Banknote], ["cartao", "Cartão", CreditCard], ["banco", "Banco / Pix (não mexe no caixa)", Building2]] as const).map(([f, label, Icon]) => (
                  <button key={f} type="button" aria-pressed={forma === f} onClick={() => setForma(f)}
                    className={cx("flex h-14 items-center gap-3 rounded-2xl border-2 px-4 text-left text-lg font-semibold", forma === f ? "border-primary bg-primary/10 text-primary" : "border-border text-muted")}>
                    <Icon size={22} aria-hidden />{label}
                  </button>
                ))}
              </div>
              <label className="block text-base font-semibold">Valor pago (R$)
                <input value={valorPago} onChange={(e) => setValorPago(e.target.value)} inputMode="decimal" autoComplete="off" placeholder="0,00" aria-label="Valor pago"
                  className="tabular mt-2 h-14 w-full rounded-2xl border-2 border-border bg-surface px-4 text-right text-2xl font-bold" />
              </label>
              <label className="block text-base font-semibold">Dia do pagamento
                <input type="date" value={dataPago} max={hoje} onChange={(e) => setDataPago(e.target.value)} aria-label="Dia do pagamento"
                  className="mt-2 h-14 w-full rounded-2xl border-2 border-border bg-surface px-4 text-lg font-normal" />
              </label>
              {forma !== "banco" && <p className="text-sm text-muted">Vai aparecer em “Saiu” no caixa ({forma === "dinheiro" ? "dinheiro" : "cartão"}) como <b>Boleto</b>.</p>}
              <button type="button" disabled={busy} onClick={confirmarPagamento} className="flex h-14 w-full items-center justify-center gap-2 rounded-2xl bg-in text-xl font-bold text-white disabled:opacity-60">
                {busy && <Loader2 size={20} className="animate-spin" aria-hidden />}Confirmar pagamento
              </button>
            </div>
          )}

          {erro && <p role="alert" className="rounded-2xl bg-out-soft px-4 py-3 text-base font-medium text-out">{erro}</p>}
        </div>

        <div className="safe-bottom flex flex-col gap-2 border-t border-border px-5 pt-4">
          {modo === "ver" && !b.pago_em && (
            <button type="button" onClick={() => { setModo("pagar"); setErro(""); }} className="h-14 rounded-2xl bg-in text-xl font-bold text-white">Paguei este boleto</button>
          )}
          {modo === "ver" && b.pago_em && (confirma === "desfazer"
            ? <button type="button" disabled={busy} onClick={() => void executar(() => desfazerPagamento(b.id), "Pagamento desfeito.")} className="h-14 rounded-2xl bg-out text-lg font-bold text-white disabled:opacity-60">Sim, desfazer (a saída sai do caixa)</button>
            : <button type="button" onClick={() => setConfirma("desfazer")} className="flex h-14 items-center justify-center gap-2 rounded-2xl border-2 border-border text-lg font-semibold"><Undo2 size={20} aria-hidden /> Desfazer pagamento</button>)}
          {modo === "editar" && <button type="button" disabled={busy} onClick={salvarEdicao} className="h-14 rounded-2xl bg-primary text-xl font-bold text-on-primary disabled:opacity-60">Salvar mudanças</button>}
          <div className="flex gap-2">
            {modo === "ver" && !b.pago_em && (
              <button type="button" onClick={() => { setModo("editar"); setErro(""); }} className="flex h-12 flex-1 items-center justify-center gap-2 rounded-2xl border-2 border-border text-base font-semibold"><Pencil size={18} aria-hidden /> Mudar</button>
            )}
            {modo !== "ver" && <button type="button" onClick={() => { setModo("ver"); setErro(""); }} className="h-12 flex-1 rounded-2xl border-2 border-border text-base font-semibold">Voltar</button>}
            {modo === "ver" && !b.pago_em && (confirma === "excluir"
              ? <button type="button" disabled={busy} onClick={() => void executar(() => excluirBoleto(b.id), "Boleto excluído.")} className="h-12 flex-1 rounded-2xl bg-out text-base font-bold text-white disabled:opacity-60">Sim, excluir</button>
              : <button type="button" onClick={() => setConfirma("excluir")} className="flex h-12 flex-1 items-center justify-center gap-2 rounded-2xl border-2 border-border text-base font-semibold text-out"><Trash2 size={18} aria-hidden /> Excluir</button>)}
          </div>
        </div>
      </div>
    </dialog>
  );
}
