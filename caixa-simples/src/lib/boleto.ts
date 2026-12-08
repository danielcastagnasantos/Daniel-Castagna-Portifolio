/**
 * Leitura de boletos brasileiros (padrão FEBRABAN).
 *
 * Um boleto tem 3 formas do mesmo número:
 *  - código de barras (44 dígitos, o desenho de barras);
 *  - linha digitável de cobrança bancária (47 dígitos, impressa acima das barras);
 *  - linha digitável de convênio/arrecadação — água, luz, imposto (48 dígitos, começa com 8).
 *
 * Tudo aqui valida os dígitos verificadores: um número só é aceito se "fecha a conta".
 * Assim um erro de leitura da foto nunca vira um código errado sem ninguém perceber.
 */

export type TipoBoleto = "banco" | "convenio";

export interface BoletoLido {
  tipo: TipoBoleto;
  codigoBarras: string;       // 44 dígitos
  linhaDigitavel: string;     // 47 ou 48 dígitos
  valorCentavos: number | null;
  vencimento: string | null;  // YYYY-MM-DD (null quando o código não traz a data)
  banco: string | null;       // 3 dígitos (só cobrança bancária)
  corrigido: boolean;         // true = um dígito foi consertado automaticamente; conferir
}

export const soDigitos = (s: string) => s.replace(/\D/g, "");

// ---------- dígitos verificadores ----------

/** Módulo 10: pesos 2,1,2,1… da direita para a esquerda; soma os algarismos de cada produto. */
export function mod10(digitos: string): number {
  let soma = 0, peso = 2;
  for (let i = digitos.length - 1; i >= 0; i--) {
    const p = Number(digitos[i]) * peso;
    soma += p > 9 ? p - 9 : p;
    peso = peso === 2 ? 1 : 2;
  }
  return (10 - (soma % 10)) % 10;
}

function somaMod11(digitos: string): number {
  let soma = 0, peso = 2;
  for (let i = digitos.length - 1; i >= 0; i--) {
    soma += Number(digitos[i]) * peso;
    peso = peso === 9 ? 2 : peso + 1;
  }
  return soma % 11;
}
/** Módulo 11 do código de barras bancário: resultado 0, 10 ou 11 vira 1. */
export function mod11Banco(digitos: string): number {
  const d = 11 - somaMod11(digitos);
  return d === 0 || d === 10 || d === 11 ? 1 : d;
}
/** Módulo 11 de convênio: resto 0 ou 1 vira 0. */
export function mod11Convenio(digitos: string): number {
  const r = somaMod11(digitos);
  return r <= 1 ? 0 : 11 - r;
}

// ---------- datas ----------

const BASE_FATOR = Date.UTC(1997, 9, 7); // 07/10/1997 = fator 0; vencimento = base + fator dias (fator 1000 = 03/07/2000)
const DIA = 86_400_000;
const iso = (ms: number) => new Date(ms).toISOString().slice(0, 10);
const isoParaMs = (s: string) => { const [y, m, d] = s.split("-").map(Number); return Date.UTC(y, m - 1, d); };

/**
 * Converte o "fator de vencimento" (dias desde 07/10/1997) em data.
 * Em 22/02/2025 o fator voltou para 1000; por isso cada fator tem duas datas possíveis (ciclos de 9.000 dias)
 * e escolhemos a mais próxima de hoje. Fator 0 = boleto sem data de vencimento.
 */
export function fatorParaData(fator: number, hoje: string): string | null {
  if (!Number.isInteger(fator) || fator < 1000 || fator > 9999) return null;
  const ref = isoParaMs(hoje);
  const base = BASE_FATOR + fator * DIA; // 1º ciclo
  let melhor = base;
  for (let ciclo = 1; ciclo <= 3; ciclo++) {
    const c = base + ciclo * 9000 * DIA;
    if (Math.abs(c - ref) < Math.abs(melhor - ref)) melhor = c;
  }
  return iso(melhor);
}

// ---------- conversões 44 <-> 47 ----------

/** Código de barras (44) -> linha digitável (47). */
export function barrasParaLinha(b: string): string {
  const c1 = b.slice(0, 4) + b.slice(19, 24);
  const c2 = b.slice(24, 34);
  const c3 = b.slice(34, 44);
  return c1 + mod10(c1) + c2 + mod10(c2) + c3 + mod10(c3) + b[4] + b.slice(5, 19);
}
/** Linha digitável (47) -> código de barras (44). Não valida. */
export function linhaParaBarras(l: string): string {
  return l.slice(0, 4) + l[32] + l.slice(33, 47) + l.slice(4, 9) + l.slice(10, 20) + l.slice(21, 31);
}

/** Código de barras bancário (44) válido? */
export function barrasBancoValido(b: string): boolean {
  return /^\d{44}$/.test(b) && b[0] !== "8" && Number(b[4]) === mod11Banco(b.slice(0, 4) + b.slice(5));
}
/** Linha digitável bancária (47) válida? (3 campos com módulo 10 + dígito geral módulo 11) */
export function linhaBancoValida(l: string): boolean {
  if (!/^\d{47}$/.test(l)) return false;
  const campos: Array<[number, number, number]> = [[0, 9, 9], [10, 20, 20], [21, 31, 31]];
  if (!campos.every(([a, b, dv]) => mod10(l.slice(a, b)) === Number(l[dv]))) return false;
  return barrasBancoValido(linhaParaBarras(l));
}

// ---------- convênio (48 dígitos, começa com 8) ----------

const moduloConvenio = (b: string) => (b[2] === "6" || b[2] === "7" ? mod10 : mod11Convenio);

/** Código de barras de convênio (44, começa com 8) válido? */
export function barrasConvenioValido(b: string): boolean {
  if (!/^8\d{43}$/.test(b) || !"6789".includes(b[2])) return false;
  return Number(b[3]) === moduloConvenio(b)(b.slice(0, 3) + b.slice(4));
}
/** Linha digitável de convênio (48 = 4 blocos de 11 + 1 dígito cada) válida? */
export function linhaConvenioValida(l: string): boolean {
  if (!/^8\d{47}$/.test(l) || !"6789".includes(l[2])) return false;
  const mod = moduloConvenio(l);
  for (let i = 0; i < 4; i++) {
    if (mod(l.slice(i * 12, i * 12 + 11)) !== Number(l[i * 12 + 11])) return false;
  }
  return barrasConvenioValido(convenioLinhaParaBarras(l));
}
export function convenioLinhaParaBarras(l: string): string {
  return [0, 1, 2, 3].map((i) => l.slice(i * 12, i * 12 + 11)).join("");
}
export function convenioBarrasParaLinha(b: string): string {
  const mod = moduloConvenio(b);
  return [0, 1, 2, 3].map((i) => { const bloco = b.slice(i * 11, i * 11 + 11); return bloco + mod(bloco); }).join("");
}

// ---------- interpretar ----------

function montar(tipo: TipoBoleto, barras: string, linha: string, hoje: string, corrigido: boolean): BoletoLido {
  if (tipo === "banco") {
    const fator = Number(barras.slice(5, 9));
    const valor = Number(barras.slice(9, 19));
    return { tipo, codigoBarras: barras, linhaDigitavel: linha, banco: barras.slice(0, 3), corrigido,
      vencimento: fatorParaData(fator, hoje), valorCentavos: valor > 0 ? valor : null };
  }
  // convênio: o valor só é dinheiro quando o 3º dígito é 6 ou 8; a data não tem posição fixa
  const valorEfetivo = barras[2] === "6" || barras[2] === "8";
  const valor = Number(barras.slice(4, 15));
  return { tipo, codigoBarras: barras, linhaDigitavel: linha, banco: null, corrigido, vencimento: null,
    valorCentavos: valorEfetivo && valor > 0 ? valor : null };
}

/**
 * Interpreta um número de boleto (44, 47 ou 48 dígitos; aceita pontos e espaços).
 * Devolve null se os dígitos verificadores não fecharem.
 */
export function interpretarCodigo(entrada: string, hoje: string): BoletoLido | null {
  const d = soDigitos(entrada);
  if (d.length === 44) {
    if (barrasBancoValido(d)) return montar("banco", d, barrasParaLinha(d), hoje, false);
    if (barrasConvenioValido(d)) return montar("convenio", d, convenioBarrasParaLinha(d), hoje, false);
    return null;
  }
  if (d.length === 47 && linhaBancoValida(d)) return montar("banco", linhaParaBarras(d), d, hoje, false);
  if (d.length === 48 && linhaConvenioValida(d)) return montar("convenio", convenioLinhaParaBarras(d), d, hoje, false);
  return null;
}

/**
 * Conserta UM dígito errado de uma linha digitável (erro comum de leitura de foto).
 * Só aceita quando existe exatamente uma correção possível; o resultado vem marcado como `corrigido`.
 */
export function corrigirUmDigito(entrada: string, hoje: string): BoletoLido | null {
  const d = soDigitos(entrada);
  if (d.length !== 47 && d.length !== 48) return null;
  const achados: string[] = [];
  for (let i = 0; i < d.length; i++) {
    for (let n = 0; n <= 9; n++) {
      if (String(n) === d[i]) continue;
      const t = d.slice(0, i) + n + d.slice(i + 1);
      if (d.length === 47 ? linhaBancoValida(t) : linhaConvenioValida(t)) achados.push(t);
    }
  }
  // Dois erros que se compensam também "fecham a conta"; por isso, ao consertar, exigimos o que é sempre
  // verdade num boleto de verdade: moeda = 9 (Real) e vencimento dentro de uma janela razoável.
  const plausiveis = achados.map((t) => interpretarCodigo(t, hoje)).filter((r): r is BoletoLido =>
    !!r && (r.tipo === "convenio" || (r.codigoBarras[3] === "9" && (r.vencimento === null || Math.abs(diasAte(r.vencimento, hoje)) <= 3 * 366))));
  return plausiveis.length === 1 ? { ...plausiveis[0], corrigido: true } : null;
}

// Linha digitável como costuma vir impressa: 5.5  5.6  5.6  1  14   (separadores: ponto/espaço)
const RE_LINHA_BANCO = /\d{5}[.\s]{0,2}\d{5}[\s]{1,3}\d{5}[.\s]{0,2}\d{6}[\s]{1,3}\d{5}[.\s]{0,2}\d{6}[\s]{1,3}\d[\s]{1,3}\d{14}/g;
const RE_LINHA_CONVENIO = /8\d{10}[\s-]{0,3}\d[\s]{1,3}\d{11}[\s-]{0,3}\d[\s]{1,3}\d{11}[\s-]{0,3}\d[\s]{1,3}\d{11}[\s-]{0,3}\d/g;

/**
 * Procura um boleto dentro de um texto lido por OCR (ou colado pelo usuário).
 * 1) qualquer trecho de 47/48 dígitos seguidos que feche a conta; 2) linha de 44 dígitos;
 * 3) como último recurso (e só se `corrigir`), conserta 1 dígito de um trecho que tem cara de linha digitável.
 */
export function extrairCodigoDeTexto(texto: string, hoje: string, corrigir = true): BoletoLido | null {
  const todos = soDigitos(texto);
  for (const tam of [47, 48]) {
    for (let i = 0; i + tam <= todos.length; i++) {
      const r = interpretarCodigo(todos.slice(i, i + tam), hoje);
      if (r) return r;
    }
  }
  const linhas = texto.split(/\r?\n/);
  for (const l of linhas) {
    const d = soDigitos(l);
    if (d.length === 44) { const r = interpretarCodigo(d, hoje); if (r) return r; }
  }
  if (!corrigir) return null;
  const candidatos = [
    ...(texto.match(RE_LINHA_BANCO) ?? []), ...(texto.match(RE_LINHA_CONVENIO) ?? []),
    ...linhas.map(soDigitos).filter((d) => d.length === 47 || d.length === 48),
  ];
  for (const c of candidatos) { const r = corrigirUmDigito(c, hoje); if (r) return r; }
  return null;
}

/** Procura "Vencimento 15/12/2026" no texto (útil para convênio, cujo código não traz a data). */
export function vencimentoDoTexto(texto: string): string | null {
  const m = /venc[a-zçã]*\D{0,30}?(\d{2})[/.\-](\d{2})[/.\-](\d{4})/i.exec(texto);
  if (!m) return null;
  const [, d, mo, y] = m;
  const t = Date.UTC(Number(y), Number(mo) - 1, Number(d));
  const dt = new Date(t);
  if (dt.getUTCDate() !== Number(d) || dt.getUTCMonth() !== Number(mo) - 1 || Number(y) < 2000 || Number(y) > 2100) return null;
  return iso(t);
}

// ---------- apresentação ----------

/** Linha digitável com os pontos e espaços de sempre (para ler e conferir com o boleto). */
export function formatarLinha(l: string): string {
  if (l.length === 47) return `${l.slice(0, 5)}.${l.slice(5, 10)} ${l.slice(10, 15)}.${l.slice(15, 21)} ${l.slice(21, 26)}.${l.slice(26, 32)} ${l[32]} ${l.slice(33)}`;
  if (l.length === 48) return [0, 1, 2, 3].map((i) => `${l.slice(i * 12, i * 12 + 11)}-${l[i * 12 + 11]}`).join(" ");
  return l;
}

/** Faltam quantos dias até o vencimento (negativo = vencido). */
export function diasAte(vencimento: string, hoje: string): number {
  return Math.round((isoParaMs(vencimento) - isoParaMs(hoje)) / DIA);
}
