"use client";

import { useEffect, useState } from "react";
import { Check, Copy } from "lucide-react";
import { formatarLinha } from "@/lib/boleto";
import { copiarTexto } from "@/lib/clipboard";

const cx = (...c: Array<string | false | null | undefined>) => c.filter(Boolean).join(" ");

/** Mostra o código do boleto e um botão grande para copiar (só números — é o que o app do banco aceita). */
export function CopiarCodigo({ linha, barras, compacto = false }: { linha: string; barras?: string; compacto?: boolean }) {
  const [feito, setFeito] = useState<"" | "linha" | "barras">("");
  const [falhou, setFalhou] = useState(false);
  useEffect(() => { if (!feito) return; const t = setTimeout(() => setFeito(""), 2500); return () => clearTimeout(t); }, [feito]);

  async function copiar(qual: "linha" | "barras") {
    const ok = await copiarTexto(qual === "linha" ? linha : (barras ?? linha));
    setFalhou(!ok); setFeito(ok ? qual : "");
  }
  return (
    <div>
      {!compacto && (
        <p data-testid="linha-digitavel" className="tabular break-words rounded-2xl bg-surface-2 px-4 py-3 text-center font-mono text-lg font-semibold leading-snug tracking-wide">{formatarLinha(linha)}</p>
      )}
      <button type="button" onClick={() => void copiar("linha")}
        className={cx("mt-2 flex w-full items-center justify-center gap-2 rounded-2xl bg-primary font-bold text-on-primary", compacto ? "h-12 text-base" : "h-14 text-lg")}>
        {feito === "linha" ? <><Check size={22} aria-hidden /> Código copiado!</> : <><Copy size={22} aria-hidden /> Copiar código</>}
      </button>
      {!compacto && barras && (
        <button type="button" onClick={() => void copiar("barras")} className="mx-auto mt-2 flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-medium text-muted">
          {feito === "barras" ? <><Check size={16} aria-hidden /> Copiado!</> : <><Copy size={16} aria-hidden /> Copiar só os números das barras (44)</>}
        </button>
      )}
      {falhou && <p role="alert" className="mt-2 text-sm text-out">Não deu para copiar sozinho. Segure o dedo sobre os números acima para copiar.</p>}
    </div>
  );
}
