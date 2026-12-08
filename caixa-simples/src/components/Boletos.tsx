"use client";

import { useMemo, useState } from "react";
import { CheckCircle2, ChevronDown, ChevronRight } from "lucide-react";
import { diasAte } from "@/lib/boleto";
import { diaDaSemana, formatDateBR } from "@/lib/dates";
import { formatBRL } from "@/lib/money";
import type { Boleto } from "@/lib/types";
import { CopiarCodigo } from "./CopiarCodigo";
import { situacao, TOM } from "./BoletoDetalhe";

const cx = (...c: Array<string | false | null | undefined>) => c.filter(Boolean).join(" ");

function Cartao({ b, hoje, onAbrir }: { b: Boleto; hoje: string; onAbrir: (b: Boleto) => void }) {
  const s = situacao(b, hoje);
  return (
    <li className="overflow-hidden rounded-3xl border-2 border-border bg-surface" data-testid="boleto">
      <button onClick={() => onAbrir(b)} aria-label={`Boleto ${b.beneficiario ?? ""} vence ${formatDateBR(b.vencimento)}. Tocar para abrir`} className="flex w-full items-start gap-3 px-4 pb-3 pt-4 text-left">
        <span className="min-w-0 flex-1">
          <span className="block text-lg font-bold first-letter:uppercase">{diaDaSemana(b.vencimento)}, {formatDateBR(b.vencimento)}</span>
          <span className="mt-1 block truncate text-base text-muted">{b.beneficiario || "Sem nome"}</span>
          <span className={cx("mt-2 inline-block rounded-full px-3 py-1 text-sm font-semibold", TOM[s.tom])}>{s.texto}</span>
        </span>
        <span className="flex shrink-0 items-center gap-1">
          <span className="tabular text-xl font-bold">{b.valor_centavos ? formatBRL(b.valor_centavos) : "—"}</span>
          <ChevronRight size={20} className="text-muted" aria-hidden />
        </span>
      </button>
      {!b.pago_em && <div className="px-4 pb-4"><CopiarCodigo linha={b.linha_digitavel} compacto /></div>}
    </li>
  );
}

/** Lista de boletos organizada por data: vencidos, hoje, próximos e pagos. */
export function Boletos({ boletos, hoje, onAbrir, onNovo }: { boletos: Boleto[]; hoje: string; onAbrir: (b: Boleto) => void; onNovo: () => void }) {
  const [verPagos, setVerPagos] = useState(false);
  const { vencidos, hojeLista, proximos, pagos, totalAberto } = useMemo(() => {
    const abertos = boletos.filter((b) => !b.pago_em).sort((a, b) => a.vencimento.localeCompare(b.vencimento));
    return {
      vencidos: abertos.filter((b) => diasAte(b.vencimento, hoje) < 0),
      hojeLista: abertos.filter((b) => diasAte(b.vencimento, hoje) === 0),
      proximos: abertos.filter((b) => diasAte(b.vencimento, hoje) > 0),
      pagos: boletos.filter((b) => b.pago_em).sort((a, b) => (b.pago_em ?? "").localeCompare(a.pago_em ?? "")),
      totalAberto: abertos.reduce((t, b) => t + (b.valor_centavos ?? 0), 0),
    };
  }, [boletos, hoje]);
  const abertos = vencidos.length + hojeLista.length + proximos.length;

  if (boletos.length === 0) {
    return (
      <div className="mt-3 rounded-3xl border-2 border-dashed border-border p-8 text-center">
        <p className="text-lg font-semibold">Nenhum boleto ainda.</p>
        <p className="mt-2 text-base text-muted">Toque no botão azul lá embaixo e jogue a foto do boleto.<br />O app lê o vencimento e o código sozinho.</p>
        <button onClick={onNovo} className="mt-4 h-14 rounded-2xl bg-primary px-6 text-lg font-bold text-on-primary">Colocar foto do boleto</button>
      </div>
    );
  }
  const grupo = (titulo: string, lista: Boleto[], tom?: string) => lista.length === 0 ? null : (
    <section aria-label={titulo} className="mt-5">
      <h3 className={cx("mb-2 text-lg font-bold", tom)}>{titulo} <span className="text-base font-semibold text-muted">({lista.length})</span></h3>
      <ul className="space-y-3">{lista.map((b) => <Cartao key={b.id} b={b} hoje={hoje} onAbrir={onAbrir} />)}</ul>
    </section>
  );
  return (
    <div>
      <section aria-label="Resumo dos boletos" className="mt-3 divide-y divide-border rounded-2xl border-2 border-border bg-surface">
        <p className="flex items-center justify-between gap-3 px-4 py-3 text-lg"><span className="font-semibold">A pagar</span><b data-testid="boletos-abertos" className="text-xl">{abertos} {abertos === 1 ? "boleto" : "boletos"}</b></p>
        <p className="flex items-center justify-between gap-3 px-4 py-3 text-lg"><span className="font-semibold">Soma dos valores</span><b data-testid="boletos-total" className="tabular text-xl">{formatBRL(totalAberto)}</b></p>
        {vencidos.length > 0 && <p className="flex items-center justify-between gap-3 bg-out-soft px-4 py-3 text-lg text-out"><span className="font-semibold">Vencidos</span><b data-testid="boletos-vencidos" className="text-xl">{vencidos.length}</b></p>}
      </section>
      {grupo("Vencidos", vencidos, "text-out")}
      {grupo("Vencem hoje", hojeLista, "text-warn")}
      {grupo("Próximos", proximos)}
      {abertos === 0 && <p className="mt-5 flex items-center gap-2 rounded-2xl bg-in-soft px-4 py-3 text-base font-semibold text-in"><CheckCircle2 size={22} aria-hidden /> Nenhum boleto para pagar. Tudo em dia!</p>}
      {pagos.length > 0 && (
        <section aria-label="Pagos" className="mt-6">
          <button onClick={() => setVerPagos((v) => !v)} aria-expanded={verPagos} className="flex w-full items-center gap-2 py-2 text-lg font-bold">
            <ChevronDown size={20} className={cx("transition-transform", !verPagos && "-rotate-90")} aria-hidden /> Já pagos <span className="text-base font-semibold text-muted">({pagos.length})</span>
          </button>
          {verPagos && <ul className="mt-2 space-y-3">{pagos.map((b) => <Cartao key={b.id} b={b} hoje={hoje} onAbrir={onAbrir} />)}</ul>}
        </section>
      )}
    </div>
  );
}
