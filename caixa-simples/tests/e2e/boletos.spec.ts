import { expect, test, type Page } from "@playwright/test";
import { criarBoleto, fotoDoBoleto, type Boleto, type OpcoesFoto } from "./boleto-fixture";

const FAKE = "http://127.0.0.1:54400";
const hojeISO = () => new Date().toLocaleDateString("en-CA", { timeZone: "America/Sao_Paulo" });
const emDias = (n: number) => { const d = new Date(`${hojeISO()}T12:00:00Z`); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10); };
const br = (iso: string) => iso.split("-").reverse().join("/");
const diaSemana = (iso: string) => new Date(`${iso}T12:00:00Z`).toLocaleDateString("pt-BR", { weekday: "long", timeZone: "UTC" });

test.use({ permissions: ["clipboard-read", "clipboard-write"] });
test.beforeEach(async ({ request }) => { await request.post(`${FAKE}/__reset`); });

async function entrar(page: Page) {
  await page.goto("/");
  await page.getByLabel("E-mail").fill("dono@teste.com");
  await page.getByLabel("Senha").fill("senha12345");
  await page.getByRole("button", { name: "Entrar" }).click();
  await expect(page.getByTestId("saldo-dinheiro")).toBeVisible();
}
const abaBoletos = (page: Page) => page.getByRole("button", { name: /^Boletos/ }).click();

/** Abre o "Novo boleto" e joga a foto. */
async function jogarFoto(page: Page, b: Boleto, o?: OpcoesFoto) {
  const png = await fotoDoBoleto(page, b, o);
  await page.getByRole("button", { name: "+ Foto do boleto" }).click();
  await page.getByLabel("Escolher foto do boleto").setInputFiles({ name: "boleto.png", mimeType: "image/png", buffer: png });
}
async function conferir(page: Page) {
  const d = page.getByRole("dialog");
  await expect(d.getByRole("heading", { name: "Confira o boleto" })).toBeVisible({ timeout: 40_000 });
  return d;
}
async function guardar(page: Page, quem = "") {
  const d = page.getByRole("dialog");
  if (quem) await d.getByLabel(/Quem cobra/).fill(quem);
  await d.getByRole("button", { name: "Guardar boleto" }).click();
  await expect(d).toBeHidden();
  await expect(page.getByRole("status").filter({ hasText: "Boleto guardado" })).toBeVisible();
}
const caixaCom = async (page: Page, valor: string) => {
  await page.getByRole("button", { name: "+ Entrou" }).click();
  const d = page.getByRole("dialog");
  await d.getByLabel("Quanto foi? (R$)").fill(valor);
  await d.getByRole("button", { name: "Salvar" }).click();
  await expect(d).toBeHidden();
};

test("FOTO NÍTIDA: lê vencimento (dia da semana + data), valor e código; copia; guarda com a foto", async ({ page, request }) => {
  const b = criarBoleto(emDias(7), 123456, 1);
  await entrar(page);
  await abaBoletos(page);
  await expect(page.getByText("Nenhum boleto ainda.")).toBeVisible();
  await jogarFoto(page, b);

  const d = await conferir(page);
  await expect(d.getByText("Li o código de barras do boleto.")).toBeVisible();
  await expect(d.getByTestId("venc-lido")).toHaveText(new RegExp(`${diaSemana(b.vencimento)}, ${br(b.vencimento)}`, "i"));
  await expect(d.getByLabel("Valor (R$)")).toHaveValue("1234,56");
  await expect(d.getByTestId("linha-digitavel")).toHaveText(b.linhaFormatada);

  await d.getByRole("button", { name: "Copiar código" }).click();
  await expect(d.getByRole("button", { name: "Código copiado!" })).toBeVisible();
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(b.linha);
  await d.getByRole("button", { name: /Copiar só os números das barras/ }).click();
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(b.barras);

  await guardar(page, "Ambev");
  const card = page.getByTestId("boleto");
  await expect(card).toHaveCount(1);
  await expect(card).toContainText(br(b.vencimento));
  await expect(card).toContainText("Ambev");
  await expect(card).toContainText("R$");
  await expect(card).toContainText("Vence em 7 dias");

  const salvo = (await (await request.get(`${FAKE}/__boletos`)).json())[0];
  expect(salvo).toMatchObject({ vencimento: b.vencimento, valor_centavos: 123456, codigo_barras: b.barras, linha_digitavel: b.linha, beneficiario: "Ambev" });
  const fotos = await (await request.get(`${FAKE}/__fotos`)).json();
  expect(fotos).toHaveLength(1);
  expect(fotos[0].nome).toBe(`u1/${salvo.id}.jpg`);
  expect(fotos[0].bytes).toBeGreaterThan(1000);
  expect(salvo.foto_path).toBe(fotos[0].nome);

  // abrir o boleto: dá para copiar o código de novo e ver a foto guardada
  await card.getByRole("button", { name: /Tocar para abrir/ }).click();
  const det = page.getByRole("dialog");
  await expect(det.getByTestId("valor-boleto")).toHaveText(/R\$\s*1\.234,56/);
  await det.getByText("Ver a foto do boleto").click();
  await expect(det.getByRole("img", { name: "Foto do boleto" })).toBeVisible();
  await det.getByRole("button", { name: "Copiar código" }).click();
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(b.linha);
});

test("foto 'tirada de longe', torta e um pouco borrada também é lida", async ({ page }) => {
  const b = criarBoleto(emDias(3), 98765, 2, "001");
  await entrar(page); await abaBoletos(page);
  await jogarFoto(page, b, { largura: 2800, escala: 0.7, girar: -4, borrar: 1.5, ruido: 0.12, texto: false }); // tamanho de foto de celular
  const d = await conferir(page);
  await expect(d.getByTestId("venc-lido")).toContainText(br(b.vencimento));
  await expect(d.getByLabel("Valor (R$)")).toHaveValue("987,65");
  await expect(d.getByTestId("linha-digitavel")).toHaveText(b.linhaFormatada);
});

for (const [graus, nome] of [[90, "de lado (90°)"], [180, "de cabeça para baixo"], [270, "de lado (270°)"]] as const) {
  test(`foto ${nome} também é lida`, async ({ page }) => {
    const b = criarBoleto(emDias(12), 45050, 6);
    await entrar(page); await abaBoletos(page);
    await jogarFoto(page, b, { girar: graus, texto: false, largura: 2800, escala: graus === 180 ? 0.94 : 0.62 });
    const d = await conferir(page);
    await expect(d.getByTestId("venc-lido")).toContainText(br(b.vencimento));
    await expect(d.getByTestId("linha-digitavel")).toHaveText(b.linhaFormatada);
  });
}

test("sem código de barras legível na foto: lê os NÚMEROS impressos (OCR) e confere os dígitos", async ({ page }) => {
  test.setTimeout(120_000);
  const b = criarBoleto(emDias(10), 55000, 3);
  await entrar(page); await abaBoletos(page);
  await jogarFoto(page, b, { barras: false });
  const d = await conferir(page);
  await expect(d.getByText(/Li os números impressos|Um número da foto/)).toBeVisible();
  await expect(d.getByTestId("venc-lido")).toContainText(br(b.vencimento));
  await expect(d.getByTestId("linha-digitavel")).toHaveText(b.linhaFormatada);
});

test("foto que não é boleto: avisa com carinho, não inventa nada e oferece digitar o número", async ({ page, request }) => {
  test.setTimeout(120_000);
  const b = criarBoleto(emDias(5), 1000, 4);
  await entrar(page); await abaBoletos(page);
  await jogarFoto(page, b, { vazio: true });
  const d = page.getByRole("dialog");
  await expect(d.getByRole("alert")).toContainText("Não consegui ler esse boleto com segurança", { timeout: 90_000 });
  await expect(d.getByRole("heading", { name: "Confira o boleto" })).toHaveCount(0);
  expect(await (await request.get(`${FAKE}/__boletos`)).json()).toHaveLength(0);

  // digitar: número errado é recusado; o certo (com pontos e espaços) é aceito
  await d.getByRole("button", { name: /digitar ou colar/ }).click();
  await d.getByLabel(/Digite ou cole o número/).fill(b.linha.slice(0, 20) + "9" + b.linha.slice(21));
  await d.getByRole("button", { name: "Continuar" }).click();
  await expect(d.getByRole("alert")).toContainText("não confere");
  await d.getByLabel(/Digite ou cole o número/).fill(`Boleto: ${b.linhaFormatada}`);
  await d.getByRole("button", { name: "Continuar" }).click();
  await expect(d.getByTestId("venc-lido")).toContainText(br(b.vencimento));
  await expect(d.getByLabel("Valor (R$)")).toHaveValue("10,00");
  await guardar(page);
  expect((await (await request.get(`${FAKE}/__fotos`)).json())).toHaveLength(1); // a foto enviada fica guardada mesmo com número digitado
});

test("o mesmo boleto não entra duas vezes", async ({ page, request }) => {
  const b = criarBoleto(emDias(2), 4000, 5);
  await entrar(page); await abaBoletos(page);
  await jogarFoto(page, b); await conferir(page); await guardar(page);
  await jogarFoto(page, b);
  const d = await conferir(page);
  await expect(d.getByText("Este boleto já está na lista.")).toBeVisible();
  await expect(d.getByRole("button", { name: "Guardar boleto" })).toBeDisabled();
  expect(await (await request.get(`${FAKE}/__boletos`)).json()).toHaveLength(1);
});

test("lista por data: vencidos, hoje e próximos, com contagem e o aviso no menu", async ({ page, request }) => {
  const lista = [criarBoleto(emDias(20), 30000, 10), criarBoleto(emDias(-3), 10000, 11), criarBoleto(emDias(0), 20000, 12), criarBoleto(emDias(1), 5000, 13)];
  await entrar(page); await abaBoletos(page);
  for (const b of lista) {
    await page.getByRole("button", { name: "+ Foto do boleto" }).click();
    const d = page.getByRole("dialog");
    await d.getByRole("button", { name: /digitar ou colar/ }).click();
    await d.getByLabel(/Digite ou cole o número/).fill(b.linha);
    await d.getByRole("button", { name: "Continuar" }).click();
    await expect(d.getByTestId("venc-lido")).toContainText(br(b.vencimento));
    await guardar(page);
  }
  await expect(page.getByTestId("boletos-abertos")).toHaveText("4 boletos");
  await expect(page.getByTestId("boletos-total")).toHaveText(/R\$\s*650,00/);
  await expect(page.getByTestId("boletos-vencidos")).toHaveText("1");
  await expect(page.getByRole("region", { name: "Vencidos" }).getByTestId("boleto")).toHaveCount(1);
  await expect(page.getByRole("region", { name: "Vencidos" })).toContainText("Venceu há 3 dias");
  await expect(page.getByRole("region", { name: "Vencem hoje" })).toContainText("Vence hoje");
  const proximos = page.getByRole("region", { name: "Próximos" }).getByTestId("boleto");
  await expect(proximos).toHaveCount(2);
  await expect(proximos.nth(0)).toContainText(br(emDias(1)));      // em ordem de data
  await expect(proximos.nth(1)).toContainText(br(emDias(20)));
  await expect(page.getByLabel("2 boletos vencidos ou vencendo hoje")).toBeVisible();
  expect((await (await request.get(`${FAKE}/__boletos`)).json())).toHaveLength(4);
});

test("PAGAR: sai do dinheiro do caixa como 'Boleto'; desfazer devolve", async ({ page }) => {
  const b = criarBoleto(emDias(2), 80000, 20);
  await entrar(page);
  await caixaCom(page, "1000");
  await expect(page.getByTestId("saldo-dinheiro")).toHaveText(/R\$\s*1\.000,00/);

  await abaBoletos(page);
  await jogarFoto(page, b); await conferir(page); await guardar(page, "Fornecedor Bebidas");
  await page.getByTestId("boleto").getByRole("button", { name: /Tocar para abrir/ }).click();
  let d = page.getByRole("dialog");
  await d.getByRole("button", { name: "Paguei este boleto" }).click();
  await expect(d.getByLabel("Valor pago")).toHaveValue("800,00");
  await d.getByRole("button", { name: "Confirmar pagamento" }).click();
  await expect(page.getByRole("status").filter({ hasText: "lançado como saída" })).toBeVisible();

  // já aparece em "Já pagos" e saiu do "a pagar"
  await expect(page.getByTestId("boletos-abertos")).toHaveText("0 boletos");
  await page.getByRole("button", { name: /Já pagos/ }).click();
  await expect(page.getByRole("region", { name: "Pagos" })).toContainText("Fornecedor Bebidas");

  // no caixa: dinheiro 1.000 - 800 = 200, e a saída "Boleto" aparece
  await page.getByRole("button", { name: /^Caixa/ }).click();
  await expect(page.getByTestId("saldo-dinheiro")).toHaveText(/R\$\s*200,00/);
  await expect(page.getByRole("button", { name: /Saiu R\$\s*800,00, Boleto/ })).toBeVisible();

  // desfazer: tudo volta
  await abaBoletos(page);
  await page.getByRole("button", { name: /Já pagos/ }).click();
  await page.getByRole("region", { name: "Pagos" }).getByRole("button", { name: /Tocar para abrir/ }).click();
  d = page.getByRole("dialog");
  await expect(d.getByRole("status")).toContainText("Pago em");
  await d.getByRole("button", { name: "Desfazer pagamento" }).click();
  await d.getByRole("button", { name: /Sim, desfazer/ }).click();
  await expect(page.getByTestId("boletos-abertos")).toHaveText("1 boleto");
  await page.getByRole("button", { name: /^Caixa/ }).click();
  await expect(page.getByTestId("saldo-dinheiro")).toHaveText(/R\$\s*1\.000,00/);
});

test("pagar pelo banco/Pix não mexe no caixa", async ({ page }) => {
  const b = criarBoleto(emDias(4), 15000, 21);
  await entrar(page); await caixaCom(page, "500");
  await abaBoletos(page);
  await jogarFoto(page, b); await conferir(page); await guardar(page);
  await page.getByTestId("boleto").getByRole("button", { name: /Tocar para abrir/ }).click();
  const d = page.getByRole("dialog");
  await d.getByRole("button", { name: "Paguei este boleto" }).click();
  await d.getByRole("button", { name: /Banco \/ Pix/ }).click();
  await d.getByRole("button", { name: "Confirmar pagamento" }).click();
  await expect(page.getByRole("status").filter({ hasText: "marcado como pago" })).toBeVisible();
  await page.getByRole("button", { name: /^Caixa/ }).click();
  await expect(page.getByTestId("saldo-dinheiro")).toHaveText(/R\$\s*500,00/);
});

test("mudar vencimento/valor/nome e excluir (com confirmação)", async ({ page, request }) => {
  const b = criarBoleto(emDias(6), 20000, 22);
  await entrar(page); await abaBoletos(page);
  await jogarFoto(page, b); await conferir(page); await guardar(page);
  await page.getByTestId("boleto").getByRole("button", { name: /Tocar para abrir/ }).click();
  let d = page.getByRole("dialog");
  await d.getByRole("button", { name: /Mudar/ }).click();
  await d.getByLabel("Vence em").fill(emDias(9));
  await d.getByLabel("Valor (R$)").fill("250,50");
  await d.getByLabel("Quem cobra").fill("Aluguel");
  await d.getByRole("button", { name: "Salvar mudanças" }).click();
  await expect(page.getByTestId("boleto")).toContainText("Aluguel");
  await expect(page.getByTestId("boleto")).toContainText(br(emDias(9)));
  expect((await (await request.get(`${FAKE}/__boletos`)).json())[0]).toMatchObject({ valor_centavos: 25050, beneficiario: "Aluguel", vencimento: emDias(9) });

  await page.getByTestId("boleto").getByRole("button", { name: /Tocar para abrir/ }).click();
  d = page.getByRole("dialog");
  await d.getByRole("button", { name: "Excluir" }).click();
  await expect(page.getByTestId("boleto")).toHaveCount(1);          // ainda não: pede confirmação
  await d.getByRole("button", { name: "Sim, excluir" }).click();
  await expect(page.getByText("Nenhum boleto ainda.")).toBeVisible();
});

test("sem conexão ao guardar: não confirma e, ao tentar de novo, grava UMA vez", async ({ page, request }) => {
  const b = criarBoleto(emDias(8), 9900, 23);
  await entrar(page); await abaBoletos(page);
  await jogarFoto(page, b); const d = await conferir(page);
  await page.route("**/rest/v1/boletos", (r) => r.request().method() === "POST" ? r.abort("failed") : r.continue());
  await d.getByRole("button", { name: "Guardar boleto" }).click();
  await expect(d.getByRole("alert")).toContainText("Nada foi salvo");
  expect(await (await request.get(`${FAKE}/__boletos`)).json()).toHaveLength(0);
  await page.unroute("**/rest/v1/boletos");
  await d.getByRole("button", { name: "Guardar boleto" }).click();
  await expect(d).toBeHidden();
  expect(await (await request.get(`${FAKE}/__boletos`)).json()).toHaveLength(1);
  expect(await (await request.get(`${FAKE}/__fotos`)).json()).toHaveLength(1);
});

test("se o banco ainda não tem os boletos (boletos.sql não rodou), o caixa segue funcionando e o aviso é claro", async ({ page, request }) => {
  await request.post(`${FAKE}/__boletos-off`);
  await entrar(page);
  await caixaCom(page, "100");
  await expect(page.getByTestId("saldo-dinheiro")).toHaveText(/R\$\s*100,00/);
  await abaBoletos(page);
  await expect(page.locator("main").getByRole("alert")).toContainText("boletos.sql");
  await expect(page.getByRole("button", { name: "+ Foto do boleto" })).toBeDisabled();
});

test("telefone: sem rolagem horizontal e botões grandes na tela de boletos", async ({ browser }) => {
  const ctx = await browser.newContext({ viewport: { width: 360, height: 740 }, hasTouch: true, isMobile: true, permissions: ["clipboard-read", "clipboard-write"] });
  const page = await ctx.newPage();
  const b = criarBoleto(emDias(1), 12345, 30);
  await entrar(page); await abaBoletos(page);
  await jogarFoto(page, b); await conferir(page); await guardar(page, "Nome muito comprido de fornecedor de bebidas e outros produtos");
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
  const alturas = await page.getByRole("button", { name: /Copiar código|\+ Foto do boleto/ }).evaluateAll((els) => els.map((e) => e.getBoundingClientRect().height));
  expect(Math.min(...alturas)).toBeGreaterThanOrEqual(44);
  await ctx.close();
});
