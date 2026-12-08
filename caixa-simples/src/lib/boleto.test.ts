import { describe, expect, it } from "vitest";
import {
  barrasParaLinha, convenioBarrasParaLinha, corrigirUmDigito, diasAte, extrairCodigoDeTexto, fatorParaData, formatarLinha,
  interpretarCodigo, linhaBancoValida, linhaConvenioValida, linhaParaBarras, mod10, mod11Banco, mod11Convenio, vencimentoDoTexto,
} from "./boleto";

const HOJE = "2026-12-08";

/** Monta um código de barras bancário do zero (independente do código testado): banco, fator, valor, campo livre. */
function barrasBanco(banco: string, fator: number, valorCent: number, livre: string): string {
  const sem = `${banco}9${String(fator).padStart(4, "0")}${String(valorCent).padStart(10, "0")}${livre}`;
  expect(sem).toHaveLength(43);
  // módulo 11 escrito "na mão" para não repetir a implementação
  let soma = 0, peso = 2;
  for (let i = sem.length - 1; i >= 0; i--) { soma += Number(sem[i]) * peso; peso = peso === 9 ? 2 : peso + 1; }
  let dv = 11 - (soma % 11);
  if (dv === 0 || dv === 10 || dv === 11) dv = 1;
  return sem.slice(0, 4) + dv + sem.slice(4);
}
const LIVRE = "0000101234567890123456789"; // 25 dígitos
// vencimento 15/12/2026: dias desde 07/10/1997 (fator 1000 = 07/10/1997 no 1º ciclo; hoje o fator está no 2º ciclo)
const diasEntre = (a: string, b: string) => Math.round((Date.parse(b) - Date.parse(a)) / 86_400_000);
const FATOR_15_12_2026 = diasEntre("1997-10-07", "2026-12-15") - 9000;

describe("dígitos verificadores", () => {
  it("módulo 10: pesos 2,1 da direita para a esquerda", () => {
    expect(mod10("123456789")).toBe(7);
    expect(mod10("0")).toBe(0);
  });
  it("módulo 10 do começo real de boletos do Banco do Brasil (00190.00009 -> DV 9)", () => {
    expect(mod10("001900000")).toBe(9);
  });
  it("módulo 11 do banco: 0, 10 e 11 viram 1", () => {
    expect(mod11Banco("00000000000000000000000000000000000000000000")).toBe(1);
    expect(mod11Banco("1")).toBe(9); // 1*2=2 -> 11-2
  });
  it("módulo 11 de convênio: resto 0 e 1 viram 0", () => {
    expect(mod11Convenio("0")).toBe(0);
    expect(mod11Convenio("5")).toBe(1);
    expect(mod11Convenio("0000000000000000000000000000000000000000000")).toBe(0);
  });
});

describe("fator de vencimento", () => {
  it("fator 1000 e 4789 (primeiro ciclo)", () => {
    expect(fatorParaData(1000, "2000-08-01")).toBe("2000-07-03");
    expect(fatorParaData(4789, "2010-06-01")).toBe("2010-11-17");
  });
  it("depois de 22/02/2025 o fator recomeça em 1000", () => {
    expect(fatorParaData(9999, "2025-02-21")).toBe("2025-02-21");
    expect(fatorParaData(1000, "2025-03-01")).toBe("2025-02-22");
    expect(fatorParaData(FATOR_15_12_2026, HOJE)).toBe("2026-12-15");
  });
  it("fator 0 ou inválido = sem vencimento", () => {
    expect(fatorParaData(0, HOJE)).toBeNull();
    expect(fatorParaData(999, HOJE)).toBeNull();
  });
});

describe("boleto bancário", () => {
  const barras = barrasBanco("341", FATOR_15_12_2026, 123456, LIVRE);
  const linha = barrasParaLinha(barras);

  it("a linha digitável tem 47 dígitos e converte de volta para as mesmas barras", () => {
    expect(linha).toHaveLength(47);
    expect(linhaParaBarras(linha)).toBe(barras);
    expect(linhaBancoValida(linha)).toBe(true);
  });
  it("lê vencimento, valor e banco a partir do código de barras (44)", () => {
    const r = interpretarCodigo(barras, HOJE)!;
    expect(r).toMatchObject({ tipo: "banco", banco: "341", valorCentavos: 123456, vencimento: "2026-12-15", codigoBarras: barras, linhaDigitavel: linha, corrigido: false });
  });
  it("lê a mesma coisa pela linha digitável (com pontos e espaços)", () => {
    const r = interpretarCodigo(formatarLinha(linha), HOJE)!;
    expect(r.codigoBarras).toBe(barras);
    expect(r.vencimento).toBe("2026-12-15");
    expect(r.valorCentavos).toBe(123456);
  });
  it("formata como no boleto", () => {
    expect(formatarLinha(linha)).toMatch(/^\d{5}\.\d{5} \d{5}\.\d{6} \d{5}\.\d{6} \d \d{14}$/);
  });
  it("rejeita número com um dígito errado", () => {
    const ruim = linha.slice(0, 20) + String((Number(linha[20]) + 1) % 10) + linha.slice(21);
    expect(interpretarCodigo(ruim, HOJE)).toBeNull();
    const ruimBarras = barras.slice(0, 30) + String((Number(barras[30]) + 1) % 10) + barras.slice(31);
    expect(interpretarCodigo(ruimBarras, HOJE)).toBeNull();
    expect(interpretarCodigo("123", HOJE)).toBeNull();
    expect(interpretarCodigo("", HOJE)).toBeNull();
  });
  it("valor zero significa 'qualquer valor' (null) e fator 0 = sem vencimento", () => {
    const r = interpretarCodigo(barrasBanco("001", 0, 0, LIVRE), HOJE)!;
    expect(r.valorCentavos).toBeNull();
    expect(r.vencimento).toBeNull();
  });
  it("vários bancos e valores grandes", () => {
    for (const [b, v] of [["001", 99_999_999], ["237", 1], ["104", 5_000_000_00], ["033", 15_050]] as const) {
      const r = interpretarCodigo(barrasBanco(b, FATOR_15_12_2026, v, LIVRE), HOJE)!;
      expect(r.valorCentavos).toBe(v);
      expect(r.banco).toBe(b);
    }
  });
});

describe("boleto de convênio (água, luz, imposto)", () => {
  /** Monta barras de convênio mod 10 (3º dígito 6 = valor efetivo): 8 + segmento + 6 + DV + valor(11) + empresa/livre(29). */
  function barrasConv(valorCent: number, mod: "10" | "11" = "10"): string {
    const tipo = mod === "10" ? "6" : "8";
    const sem = `82${tipo}${String(valorCent).padStart(11, "0")}${"12345678901234567890123456789".slice(0, 29)}`;
    const dv = mod === "10" ? mod10(sem) : mod11Convenio(sem);
    return sem.slice(0, 3) + dv + sem.slice(3);
  }
  it("módulo 10: linha de 48 dígitos fecha, lê o valor e não inventa vencimento", () => {
    const b = barrasConv(15_075);
    expect(b).toHaveLength(44);
    const linha = convenioBarrasParaLinha(b);
    expect(linha).toHaveLength(48);
    expect(linhaConvenioValida(linha)).toBe(true);
    expect(interpretarCodigo(linha, HOJE)).toMatchObject({ tipo: "convenio", valorCentavos: 15_075, vencimento: null, codigoBarras: b, linhaDigitavel: linha });
    expect(interpretarCodigo(b, HOJE)).toMatchObject({ tipo: "convenio", linhaDigitavel: linha });
  });
  it("módulo 11 também", () => {
    const b = barrasConv(2_000, "11");
    const linha = convenioBarrasParaLinha(b);
    expect(linhaConvenioValida(linha)).toBe(true);
    expect(interpretarCodigo(formatarLinha(linha), HOJE)?.valorCentavos).toBe(2_000);
  });
  it("rejeita dígito trocado", () => {
    const linha = convenioBarrasParaLinha(barrasConv(15_075));
    const ruim = linha.slice(0, 30) + String((Number(linha[30]) + 3) % 10) + linha.slice(31);
    expect(interpretarCodigo(ruim, HOJE)).toBeNull();
  });
});

describe("texto lido por OCR", () => {
  const barras = barrasBanco("341", FATOR_15_12_2026, 123456, LIVRE);
  const linha = barrasParaLinha(barras);
  const impressa = formatarLinha(linha);

  it("acha a linha digitável no meio do texto do boleto", () => {
    const texto = `Beneficiário: DISTRIBUIDORA X LTDA\nCNPJ 12.345.678/0001-90\nVencimento 15/12/2026\nPagável em qualquer banco\n${impressa}\nValor R$ 1.234,56`;
    const r = extrairCodigoDeTexto(texto, HOJE)!;
    expect(r.codigoBarras).toBe(barras);
    expect(r.vencimento).toBe("2026-12-15");
  });
  it("acha o código de barras puro de 44 dígitos numa linha", () => {
    expect(extrairCodigoDeTexto(`abc\n${barras}\nxyz`, HOJE)?.linhaDigitavel).toBe(linha);
  });
  it("conserta UM dígito mal lido, avisando que foi corrigido", () => {
    const errado = impressa.slice(0, 3) + String((Number(impressa[3]) + 4) % 10) + impressa.slice(4);
    expect(extrairCodigoDeTexto(`Pague\n${errado}\n`, HOJE)).toMatchObject({ codigoBarras: barras, corrigido: true });
    expect(corrigirUmDigito(errado, HOJE)?.corrigido).toBe(true);
  });
  it("com corrigir=false (número digitado) nunca adivinha dígito", () => {
    const errado = impressa.slice(0, 3) + String((Number(impressa[3]) + 4) % 10) + impressa.slice(4);
    expect(extrairCodigoDeTexto(errado, HOJE, false)).toBeNull();
    expect(extrairCodigoDeTexto(impressa, HOJE, false)?.corrigido).toBe(false);
  });
  it("não conserta quando há 2 dígitos errados (melhor pedir para conferir do que chutar)", () => {
    let t = impressa;
    t = t.slice(0, 3) + String((Number(t[3]) + 4) % 10) + t.slice(4);
    t = t.slice(0, 14) + String((Number(t[14]) + 5) % 10) + t.slice(15);
    expect(extrairCodigoDeTexto(t, HOJE)).toBeNull();
  });
  it("texto sem boleto devolve null", () => {
    expect(extrairCodigoDeTexto("Nota fiscal 12345\nTotal 100,00\nTelefone (11) 99999-0000", HOJE)).toBeNull();
    expect(extrairCodigoDeTexto("", HOJE)).toBeNull();
  });
  it("lê 'Vencimento dd/mm/aaaa' do texto", () => {
    expect(vencimentoDoTexto("Vencimento\n 05/01/2027")).toBe("2027-01-05");
    expect(vencimentoDoTexto("Data de vencimento: 31/12/2026")).toBe("2026-12-31");
    expect(vencimentoDoTexto("Vencimento 31/02/2026")).toBeNull();
    expect(vencimentoDoTexto("sem data")).toBeNull();
  });
});

describe("dias até o vencimento", () => {
  it("conta dias, negativo se vencido", () => {
    expect(diasAte("2026-12-15", HOJE)).toBe(7);
    expect(diasAte(HOJE, HOJE)).toBe(0);
    expect(diasAte("2026-12-01", HOJE)).toBe(-7);
  });
});
