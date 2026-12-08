/** Copia texto para a área de transferência (com plano B para navegadores/telefones mais antigos). */
export async function copiarTexto(texto: string): Promise<boolean> {
  try { await navigator.clipboard.writeText(texto); return true; } catch { /* tenta o plano B */ }
  try {
    const t = Object.assign(document.createElement("textarea"), { value: texto });
    t.setAttribute("readonly", ""); t.style.cssText = "position:fixed;top:0;left:0;opacity:0";
    document.body.appendChild(t); t.select();
    const ok = document.execCommand("copy");
    t.remove();
    return ok;
  } catch { return false; }
}
