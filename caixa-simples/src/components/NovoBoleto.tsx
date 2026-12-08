"use client";

import { useEffect, useRef, useState } from "react";
import { AlertTriangle, Camera, CheckCircle2, ImagePlus, Keyboard, Loader2, X } from "lucide-react";
import { extrairCodigoDeTexto, interpretarCodigo, type BoletoLido } from "@/lib/boleto";
import { criarBoleto, FALHA_FOTO } from "@/lib/data";
import { diaDaSemana, formatDateBR, isISODate, todayISO } from "@/lib/dates";
import { centsToInput, parseMoneyToCents } from "@/lib/money";
import { comprimirFoto, escanearBoleto, type Metodo } from "@/lib/scan";
import type { Boleto } from "@/lib/types";
import { CopiarCodigo } from "./CopiarCodigo";

const cx = (...c: Array<string | false | null | undefined>) => c.filter(Boolean).join(" ");
const MAX_BYTES = 30 * 1024 * 1024;

type Fase = "escolher" | "lendo" | "manual" | "conferir";

/** Colocar a foto do boleto → o app lê → você confere vencimento, valor e código → salvar. */
export function NovoBoleto({ existentes, nomesUsados, onClose, onSaved, onAbrir }: {
  existentes: Boleto[]; nomesUsados: string[]; onClose: () => void; onSaved: (msg: string) => void; onAbrir: (b: Boleto) => void;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const idRef = useRef(crypto.randomUUID()); // mesma chave em reenvios: não duplica
  const [fase, setFase] = useState<Fase>("escolher");
  const [arquivo, setArquivo] = useState<File | null>(null);
  const [previa, setPrevia] = useState("");
  const [etapa, setEtapa] = useState("");
  const [aviso, setAviso] = useState("");
  const [arrastando, setArrastando] = useState(false);
  const [lido, setLido] = useState<BoletoLido | null>(null);
  const [metodo, setMetodo] = useState<Metodo | "digitado" | null>(null);
  const [vencimento, setVencimento] = useState("");
  const [valor, setValor] = useState("");
  const [quem, setQuem] = useState("");
  const [manual, setManual] = useState("");
  const [busy, setBusy] = useState(false);
  const [erro, setErro] = useState("");
  const [semFoto, setSemFoto] = useState(false);
  const [falhaFoto, setFalhaFoto] = useState(false);
  const hoje = todayISO();

  useEffect(() => { ref.current?.showModal(); }, []);
  const previaRef = useRef("");
  useEffect(() => () => { if (previaRef.current) URL.revokeObjectURL(previaRef.current); }, []);
  function guardarArquivo(f: File | null) {
    if (previaRef.current) URL.revokeObjectURL(previaRef.current);
    previaRef.current = f ? URL.createObjectURL(f) : "";
    setArquivo(f); setPrevia(previaRef.current);
  }

  function preencher(b: BoletoLido, como: Metodo | "digitado", vencTexto: string | null) {
    setLido(b); setMetodo(como);
    setVencimento(b.vencimento ?? vencTexto ?? "");
    setValor(b.valorCentavos ? centsToInput(b.valorCentavos) : "");
    setFase("conferir"); setAviso(""); setErro("");
  }

  async function receber(f: File | null | undefined) {
    if (!f) return;
    if (!f.type.startsWith("image/")) return setAviso("Escolha uma FOTO do boleto (JPG ou PNG). PDF ainda não dá para ler aqui.");
    if (f.size > MAX_BYTES) return setAviso("Essa foto é grande demais. Tire outra foto ou reduza o tamanho.");
    guardarArquivo(f); setAviso(""); setFase("lendo"); setEtapa("Abrindo a foto…");
    try {
      const r = await escanearBoleto(f, setEtapa);
      if (r.boleto && r.metodo) return preencher(r.boleto, r.metodo, r.vencimentoDoTexto);
      setFase("escolher");
      setAviso("Não consegui ler esse boleto com segurança. Tente outra foto: mais de perto, com boa luz, sem sombra e com o boleto reto. Ou digite o número.");
    } catch (e) {
      setFase("escolher"); guardarArquivo(null); setAviso((e as Error).message);
    }
  }

  function usarNumero() {
    const r = interpretarCodigo(manual, hoje) ?? extrairCodigoDeTexto(manual, hoje, false); // digitado: nunca "adivinha" dígito
    if (!r) return setErro("Esse número não confere. Confira se digitou todos os números (47 ou 48), sem faltar nenhum.");
    preencher(r, "digitado", null);
  }

  const duplicado = lido ? existentes.find((b) => b.linha_digitavel === lido.linhaDigitavel) : undefined;

  async function salvar(e: React.FormEvent, semAFoto = false) {
    e.preventDefault();
    if (!lido) return;
    if (!isISODate(vencimento)) return setErro("Escolha o dia em que o boleto vence.");
    let cents: number | null = null;
    if (valor.trim()) {
      cents = parseMoneyToCents(valor);
      if (cents === null || cents <= 0) return setErro("O valor não está certo. Exemplo: 1.234,56 (ou deixe vazio).");
    }
    setBusy(true); setErro("");
    try {
      const foto = arquivo && !semAFoto && !semFoto ? await comprimirFoto(arquivo).catch(() => null) : null;
      await criarBoleto({ id: idRef.current, vencimento, valor_centavos: cents, codigo_barras: lido.codigoBarras, linha_digitavel: lido.linhaDigitavel, beneficiario: quem.trim() || null }, foto);
      onSaved("Boleto guardado!");
    } catch (x) {
      const m = (x as Error).message;
      setFalhaFoto(m === FALHA_FOTO); setErro(m); setBusy(false);
    }
  }

  return (
    <dialog ref={ref} className="modal" aria-labelledby="novo-boleto-titulo" onClose={onClose} onClick={(e) => { if (e.target === ref.current) ref.current?.close(); }}
      onPaste={(e) => { const f = [...e.clipboardData.files].find((x) => x.type.startsWith("image/")); if (f && fase === "escolher") { e.preventDefault(); void receber(f); } }}>
      <form onSubmit={salvar} noValidate className="flex max-h-[calc(100dvh-16px)] flex-col">
        <div className="flex items-center justify-between bg-surface-2 px-5 py-4">
          <h2 id="novo-boleto-titulo" className="text-xl font-bold">{fase === "conferir" ? "Confira o boleto" : fase === "manual" ? "Digitar o número" : "Novo boleto"}</h2>
          <button type="button" onClick={() => ref.current?.close()} aria-label="Fechar" className="rounded-lg p-2 text-muted"><X size={22} /></button>
        </div>

        <div className="space-y-4 overflow-y-auto px-5 py-4">
          {fase === "escolher" && (
            <>
              <div onDragOver={(e) => { e.preventDefault(); setArrastando(true); }} onDragLeave={() => setArrastando(false)}
                onDrop={(e) => { e.preventDefault(); setArrastando(false); void receber(e.dataTransfer.files[0]); }}
                className={cx("rounded-3xl border-2 border-dashed p-6 text-center", arrastando ? "border-primary bg-primary/10" : "border-border")}>
                <ImagePlus className="mx-auto text-primary" size={44} aria-hidden />
                <p className="mt-2 text-lg font-bold">Jogue a foto do boleto aqui</p>
                <p className="mt-1 text-base text-muted">Pode ser uma foto da câmera ou uma imagem do computador. Quanto mais nítida, melhor.</p>
                <div className="mt-4 grid gap-3">
                  <label className="flex h-16 cursor-pointer items-center justify-center gap-2 rounded-2xl bg-primary text-xl font-bold text-on-primary focus-within:outline-2">
                    <Camera size={26} aria-hidden /> Tirar foto agora
                    <input type="file" accept="image/*" capture="environment" className="sr-only" aria-label="Tirar foto do boleto" onChange={(e) => { void receber(e.target.files?.[0]); e.target.value = ""; }} />
                  </label>
                  <label className="flex h-14 cursor-pointer items-center justify-center gap-2 rounded-2xl border-2 border-primary text-lg font-semibold text-primary focus-within:outline-2">
                    <ImagePlus size={22} aria-hidden /> Escolher foto guardada
                    <input type="file" accept="image/*" className="sr-only" aria-label="Escolher foto do boleto" onChange={(e) => { void receber(e.target.files?.[0]); e.target.value = ""; }} />
                  </label>
                </div>
              </div>
              {aviso && <p role="alert" className="flex gap-2 rounded-2xl bg-warn-soft px-4 py-3 text-base text-warn"><AlertTriangle className="mt-0.5 shrink-0" size={20} aria-hidden />{aviso}</p>}
              <button type="button" onClick={() => { setFase("manual"); setAviso(""); }} className="mx-auto flex items-center gap-2 rounded-xl px-3 py-2 text-base font-semibold text-primary">
                <Keyboard size={20} aria-hidden /> Prefiro digitar ou colar o número
              </button>
            </>
          )}

          {fase === "lendo" && (
            <div role="status" aria-live="polite" className="py-6 text-center">
              {previa && <img src={previa} alt="Foto do boleto" className="mx-auto mb-4 max-h-48 rounded-2xl border border-border object-contain" />}
              <Loader2 className="mx-auto animate-spin text-primary" size={40} aria-hidden />
              <p className="mt-3 text-lg font-semibold">Lendo o boleto…</p>
              <p className="mt-1 text-base text-muted">{etapa}</p>
            </div>
          )}

          {fase === "manual" && (
            <>
              <label className="block text-base font-semibold">Digite ou cole o número do boleto
                <textarea value={manual} onChange={(e) => { setManual(e.target.value); setErro(""); }} rows={3} inputMode="numeric" autoComplete="off" autoFocus
                  placeholder="Os 47 números que ficam acima das barras"
                  className="tabular mt-2 w-full rounded-2xl border-2 border-border bg-surface p-3 font-mono text-lg" />
              </label>
              {erro && <p role="alert" className="rounded-2xl bg-out-soft px-4 py-3 text-base font-medium text-out">{erro}</p>}
              <button type="button" onClick={usarNumero} className="h-14 w-full rounded-2xl bg-primary text-lg font-bold text-on-primary">Continuar</button>
              <button type="button" onClick={() => { setFase("escolher"); setErro(""); }} className="mx-auto block rounded-xl px-3 py-2 text-base font-semibold text-primary">Voltar e usar uma foto</button>
            </>
          )}

          {fase === "conferir" && lido && (
            <>
              {lido.corrigido ? (
                <p role="alert" className="flex gap-2 rounded-2xl bg-warn-soft px-4 py-3 text-base text-warn"><AlertTriangle className="mt-0.5 shrink-0" size={20} aria-hidden />Um número da foto estava borrado e foi corrigido sozinho. <b>Confira o código com o boleto antes de pagar.</b></p>
              ) : (
                <p role="status" className="flex items-center gap-2 rounded-2xl bg-in-soft px-4 py-3 text-base font-semibold text-in"><CheckCircle2 size={22} aria-hidden />
                  {metodo === "barras" ? "Li o código de barras do boleto." : metodo === "texto" ? "Li os números impressos no boleto." : "Número conferido."}
                </p>
              )}
              {duplicado && (
                <div role="alert" className="rounded-2xl bg-warn-soft px-4 py-3 text-base text-warn">
                  <p className="font-semibold">Este boleto já está na lista.</p>
                  <button type="button" onClick={() => { ref.current?.close(); onAbrir(duplicado); }} className="mt-1 font-bold underline">Ver o boleto</button>
                </div>
              )}

              <div>
                <label htmlFor="venc" className="block text-base font-semibold">Vence em</label>
                {isISODate(vencimento) && (
                  <p data-testid="venc-lido" className="mt-1 text-2xl font-bold first-letter:uppercase">{diaDaSemana(vencimento)}, {formatDateBR(vencimento)}</p>
                )}
                <input id="venc" type="date" value={vencimento} onChange={(e) => setVencimento(e.target.value)} aria-label="Dia do vencimento"
                  className="mt-2 h-14 w-full rounded-2xl border-2 border-border bg-surface px-4 text-lg" />
                {!lido.vencimento && <p className="mt-1 text-sm text-warn">{vencimento ? "Essa data veio do texto da foto. Confira." : "Este tipo de boleto não traz a data no código. Escolha o dia do vencimento."}</p>}
              </div>

              <label className="block text-base font-semibold">Valor (R$)
                <input value={valor} onChange={(e) => setValor(e.target.value)} inputMode="decimal" autoComplete="off" placeholder="Sem valor definido"
                  className="tabular mt-2 h-14 w-full rounded-2xl border-2 border-border bg-surface px-4 text-right text-2xl font-bold" />
                {!lido.valorCentavos && <span className="mt-1 block text-sm font-normal text-muted">O boleto não traz o valor. Se souber, digite.</span>}
              </label>

              <div className="text-base font-semibold">
                <label htmlFor="quem" className="block">Quem cobra <span className="font-normal text-muted">(se quiser)</span></label>
                <input id="quem" value={quem} onChange={(e) => setQuem(e.target.value)} maxLength={100} autoComplete="off" placeholder="Ex.: Ambev, luz, aluguel"
                  className="mt-2 h-14 w-full rounded-2xl border-2 border-border bg-surface px-4 text-lg font-normal" />
                {nomesUsados.length > 0 && (
                  <div className="mt-2 flex flex-wrap gap-2">
                    {nomesUsados.slice(0, 6).map((n) => <button key={n} type="button" onClick={() => setQuem(n)} className="rounded-full border-2 border-border px-4 py-2 text-base font-medium text-muted">{n}</button>)}
                  </div>
                )}
              </div>

              <div>
                <p className="text-base font-semibold">Código para pagar no banco</p>
                <div className="mt-2"><CopiarCodigo linha={lido.linhaDigitavel} barras={lido.codigoBarras} /></div>
              </div>

              {arquivo && previa && (
                <details className="rounded-2xl border border-border px-4 py-3">
                  <summary className="cursor-pointer text-base font-semibold">Ver a foto</summary>
                  <img src={previa} alt="Foto do boleto" className="mt-3 w-full rounded-xl" />
                </details>
              )}
              {erro && <p role="alert" className="rounded-2xl bg-out-soft px-4 py-3 text-base font-medium text-out">{erro}</p>}
            </>
          )}
        </div>

        {fase === "conferir" && (
          <div className="safe-bottom flex flex-col gap-2 border-t border-border px-5 pt-4">
            <button disabled={busy || !!duplicado} className="flex h-14 items-center justify-center gap-2 rounded-2xl bg-in text-xl font-bold text-white disabled:opacity-60">
              {busy && <Loader2 size={20} className="animate-spin" aria-hidden />}Guardar boleto
            </button>
            {falhaFoto && !busy && <button type="button" onClick={(e) => { setSemFoto(true); void salvar(e as unknown as React.FormEvent, true); }} className="rounded-xl px-3 py-2 text-base font-semibold text-primary">Guardar sem a foto</button>}
            <button type="button" onClick={() => { setFase("escolher"); setLido(null); guardarArquivo(null); setErro(""); }} className="rounded-xl px-3 py-2 text-base font-semibold text-muted">Trocar a foto</button>
          </div>
        )}
      </form>
    </dialog>
  );
}
