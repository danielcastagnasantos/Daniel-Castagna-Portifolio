import { randomBytes, randomUUID } from "node:crypto";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import pg from "pg";
import { afterAll, beforeAll, describe, expect, it } from "vitest";

const BASE = process.env.TEST_DATABASE_URL ?? "postgres://postgres:postgres@127.0.0.1:5432/postgres";
const name = `cs_b_${randomBytes(4).toString("hex")}`;
let pool: pg.Pool;
type U = { id: string; email: string };
const users = { dono: { id: randomUUID(), email: "dono@teste.com" } as U, pai: { id: randomUUID(), email: "pai@teste.com" } as U, intruso: { id: randomUUID(), email: "intruso@teste.com" } as U };
const dir = join(__dirname, "../..");

async function as(u: U | null, sql: string, params: unknown[] = []) {
  const c = await pool.connect();
  try {
    await c.query("begin");
    await c.query(`set local role ${u ? "authenticated" : "anon"}`);
    await c.query("select set_config('request.jwt.claim.sub', $1, true), set_config('request.jwt.claim.email', $2, true)", [u?.id ?? "", u?.email ?? ""]);
    const r = await c.query(sql, params);
    await c.query("commit");
    return r.rows as any[];
  } catch (e) { await c.query("rollback").catch(() => {}); throw e; } finally { c.release(); }
}

let seq = 0;
/** Gera uma linha digitável "única" (o banco só confere o formato; a conferência dos dígitos é do app). */
const linha = () => String(++seq).padStart(47, "3");
const barras = () => String(seq).padStart(44, "3");
const novoBoleto = (u: U, o: { id?: string; venc?: string; valor?: number | null; benef?: string; linha?: string; foto?: string } = {}) => {
  const id = o.id ?? randomUUID();
  return as(u, "insert into boletos (id, vencimento, valor_centavos, codigo_barras, linha_digitavel, beneficiario, foto_path) values ($1,$2,$3,$4,$5,$6,$7) returning id",
    [id, o.venc ?? "2026-12-15", o.valor === undefined ? 123456 : o.valor, barras(), o.linha ?? linha(), o.benef ?? "Distribuidora X", o.foto ?? `${u.id}/${id}.jpg`]);
};
const pagar = (u: U, id: string, o: { forma?: string; valor?: number; lanc?: string | null; data?: string } = {}) =>
  as(u, "select pagar_boleto($1,$2,$3,$4,$5)", [id, o.data ?? "2026-12-01", o.forma ?? "dinheiro", o.valor ?? 123456, o.lanc === undefined ? randomUUID() : o.lanc]);

beforeAll(async () => {
  const a = new pg.Client({ connectionString: BASE }); await a.connect(); await a.query(`create database ${name}`); await a.end();
  const u = new URL(BASE); u.pathname = `/${name}`;
  pool = new pg.Pool({ connectionString: u.toString(), max: 5 });
  for (const f of ["tests/db/stub.sql", "supabase/setup.sql", "supabase/boletos.sql"]) await pool.query(readFileSync(join(dir, f), "utf8"));
  for (const x of Object.values(users)) await pool.query("insert into auth.users (id, email) values ($1,$2)", [x.id, x.email]);
  await pool.query("insert into acesso (email) values ('dono@teste.com'), ('pai@teste.com')");
});
afterAll(async () => { await pool.end(); const a = new pg.Client({ connectionString: BASE }); await a.connect(); await a.query(`drop database if exists ${name} with (force)`); await a.end(); });

describe("boletos.sql — tabela", () => {
  it("quem tem acesso cadastra e os dois enxergam; intruso e visitante não veem nada", async () => {
    const [b] = await novoBoleto(users.dono);
    expect((await as(users.pai, "select id from boletos where id=$1", [b.id])).length).toBe(1);
    expect((await as(users.intruso, "select id from boletos")).length).toBe(0);
    await expect(novoBoleto(users.intruso)).rejects.toThrow(/row-level security/);
    await expect(as(null, "select 1 from boletos")).rejects.toThrow(/permission denied/);
  });

  it("o mesmo boleto (mesma linha digitável) não entra duas vezes — mas pode de novo se o anterior foi excluído", async () => {
    const l = linha();
    const [b1] = await novoBoleto(users.dono, { linha: l });
    await expect(novoBoleto(users.pai, { linha: l })).rejects.toThrow(/duplicate key|boletos_linha_unica/);
    await as(users.dono, "update boletos set excluido_em = now() where id=$1", [b1.id]);
    await novoBoleto(users.pai, { linha: l });
  });

  it("recusa dados inválidos (código com tamanho errado, valor zero, texto enorme)", async () => {
    const id = randomUUID();
    const ins = (barras: string, lin: string, valor: number | null, benef = "x") =>
      as(users.dono, "insert into boletos (id, vencimento, valor_centavos, codigo_barras, linha_digitavel, beneficiario) values ($1,'2026-12-15',$2,$3,$4,$5)", [id, valor, barras, lin, benef]);
    await expect(ins("123", linha(), 100)).rejects.toThrow(/check constraint/);
    await expect(ins(barras(), "123", 100)).rejects.toThrow(/check constraint/);
    await expect(ins(barras(), "a".repeat(47), 100)).rejects.toThrow(/check constraint/);
    await expect(ins(barras(), linha(), 0)).rejects.toThrow(/check constraint/);
    await expect(ins(barras(), linha(), 100, "x".repeat(101))).rejects.toThrow(/check constraint/);
    await ins(barras(), linha(), null);                                   // valor em aberto é permitido
  });

  it("não dá para apagar de verdade, trocar autor, nem marcar como pago por fora das funções", async () => {
    const [b] = await novoBoleto(users.dono);
    await expect(as(users.dono, "delete from boletos")).rejects.toThrow(/permission denied/);
    await expect(as(users.dono, "update boletos set criado_por=$1", [users.pai.id])).rejects.toThrow(/permission denied/);
    await expect(as(users.dono, "update boletos set pago_em='2026-12-01', pago_forma='banco' where id=$1", [b.id])).rejects.toThrow(/permission denied/);
    await expect(as(users.dono, "update boletos set codigo_barras='1' where id=$1", [b.id])).rejects.toThrow(/permission denied/);
    await as(users.dono, "update boletos set vencimento='2026-12-20', valor_centavos=999 where id=$1", [b.id]);
  });

  it("em nome de outro? não: criado_por tem que ser quem está logado", async () => {
    await expect(as(users.dono, "insert into boletos (vencimento, codigo_barras, linha_digitavel, criado_por) values ('2026-12-15',$1,$2,$3)", [barras(), linha(), users.pai.id])).rejects.toThrow(/permission denied/);
  });
});

describe("pagar_boleto / desfazer_pagamento_boleto", () => {
  const saldoDinheiro = async () => (await pool.query(`select coalesce(sum(case when tipo='entrada' then valor_centavos else -valor_centavos end),0)::int s from lancamentos where forma='dinheiro' and excluido_em is null`)).rows[0].s as number;

  it("pagar em dinheiro: marca pago E lança a saída 'Boleto' no caixa (tudo junto)", async () => {
    await pool.query("insert into lancamentos (data,tipo,forma,valor_centavos,categoria,criado_por) values ('2026-11-30','entrada','dinheiro',500000,'Venda',$1)", [users.dono.id]);
    const antes = await saldoDinheiro();
    const [b] = await novoBoleto(users.dono, { benef: "Ambev", valor: 123456 });
    const lanc = randomUUID();
    await pagar(users.pai, b.id, { forma: "dinheiro", valor: 123456, lanc });
    const [x] = (await pool.query("select * from boletos where id=$1", [b.id])).rows;
    expect(x).toMatchObject({ pago_forma: "dinheiro", pago_valor_centavos: "123456", lancamento_id: lanc });
    const [l] = (await pool.query("select * from lancamentos where id=$1", [lanc])).rows;
    expect(l).toMatchObject({ tipo: "saida", forma: "dinheiro", valor_centavos: "123456", categoria: "Boleto", descricao: "Ambev", criado_por: users.pai.id });
    expect(await saldoDinheiro()).toBe(antes - 123456);
  });

  it("pagar pelo cartão sai do cartão; pagar pelo banco/Pix não mexe no caixa", async () => {
    const [c] = await novoBoleto(users.dono); const [d] = await novoBoleto(users.dono);
    const antes = (await pool.query("select count(*)::int n from lancamentos")).rows[0].n;
    await pagar(users.dono, c.id, { forma: "cartao" });
    expect((await pool.query("select forma from lancamentos where categoria='Boleto' order by criado_em desc limit 1")).rows[0].forma).toBe("cartao");
    await pagar(users.dono, d.id, { forma: "banco", lanc: null });
    expect((await pool.query("select count(*)::int n from lancamentos")).rows[0].n).toBe(antes + 1);
    expect((await pool.query("select pago_forma, lancamento_id from boletos where id=$1", [d.id])).rows[0]).toEqual({ pago_forma: "banco", lancamento_id: null });
  });

  it("repetir o MESMO envio não duplica; pagar de novo com outro envio é recusado", async () => {
    const [b] = await novoBoleto(users.dono);
    const lanc = randomUUID();
    await pagar(users.dono, b.id, { lanc });
    await pagar(users.dono, b.id, { lanc });
    expect((await pool.query("select count(*)::int n from lancamentos where id=$1", [lanc])).rows[0].n).toBe(1);
    await expect(pagar(users.pai, b.id, { lanc: randomUUID() })).rejects.toThrow(/já foi pago/);
  });

  it("dois cliques ao mesmo tempo: só um pagamento acontece", async () => {
    const [b] = await novoBoleto(users.dono);
    const r = await Promise.allSettled([pagar(users.dono, b.id), pagar(users.pai, b.id), pagar(users.dono, b.id)]);
    expect(r.filter((x) => x.status === "fulfilled").length).toBe(1);
    expect((await pool.query("select count(*)::int n from lancamentos where id=(select lancamento_id from boletos where id=$1)", [b.id])).rows[0].n).toBe(1);
  });

  it("falha no meio não deixa pela metade (valor inválido: nada muda)", async () => {
    const [b] = await novoBoleto(users.dono);
    await expect(pagar(users.dono, b.id, { valor: 0 })).rejects.toThrow(/valor inválido/);
    await expect(pagar(users.dono, b.id, { forma: "pix" })).rejects.toThrow(/forma inválida/);
    await expect(pagar(users.dono, b.id, { data: "2999-01-01" })).rejects.toThrow(/data inválida/);
    await expect(pagar(users.dono, b.id, { lanc: null })).rejects.toThrow(/identificador/);
    expect((await pool.query("select pago_em from boletos where id=$1", [b.id])).rows[0].pago_em).toBeNull();
  });

  it("intruso, visitante e boleto inexistente/excluído são recusados", async () => {
    const [b] = await novoBoleto(users.dono);
    await expect(pagar(users.intruso, b.id)).rejects.toThrow(/sem acesso/);
    await expect(as(null, "select pagar_boleto($1,'2026-12-01','dinheiro',100,$2)", [b.id, randomUUID()])).rejects.toThrow(/permission denied/);
    await expect(pagar(users.dono, randomUUID())).rejects.toThrow(/não encontrado/);
    await as(users.dono, "update boletos set excluido_em=now() where id=$1", [b.id]);
    await expect(pagar(users.dono, b.id)).rejects.toThrow(/não encontrado/);
  });

  it("desfazer: volta para 'a pagar' e a saída sai do caixa (fica guardada como excluída)", async () => {
    const [b] = await novoBoleto(users.dono);
    const lanc = randomUUID();
    const antes = await saldoDinheiro();
    await pagar(users.dono, b.id, { lanc, valor: 7777 });
    expect(await saldoDinheiro()).toBe(antes - 7777);
    await as(users.pai, "select desfazer_pagamento_boleto($1)", [b.id]);
    expect(await saldoDinheiro()).toBe(antes);
    expect((await pool.query("select excluido_em from lancamentos where id=$1", [lanc])).rows[0].excluido_em).not.toBeNull();
    expect((await pool.query("select pago_em, lancamento_id from boletos where id=$1", [b.id])).rows[0]).toEqual({ pago_em: null, lancamento_id: null });
    await as(users.pai, "select desfazer_pagamento_boleto($1)", [b.id]);               // repetir é inofensivo
    await pagar(users.dono, b.id, { lanc: randomUUID() });                              // e dá para pagar de novo
  });
});

describe("bucket de fotos", () => {
  it("é privado, só aceita JPEG e tem limite de tamanho", async () => {
    const [b] = (await pool.query("select * from storage.buckets where id='boletos'")).rows;
    expect(b).toMatchObject({ public: false, allowed_mime_types: ["image/jpeg"] });
    expect(Number(b.file_size_limit)).toBeLessThanOrEqual(10 * 1024 * 1024);
  });
  it("grava só na própria pasta e só quem tem acesso; ninguém troca nem apaga", async () => {
    const put = (u: U, path: string) => as(u, "insert into storage.objects (bucket_id, name) values ('boletos', $1) returning id", [path]);
    const [o] = await put(users.dono, `${users.dono.id}/${randomUUID()}.jpg`);
    await expect(put(users.dono, `${users.pai.id}/${randomUUID()}.jpg`)).rejects.toThrow(/row-level security/);
    await expect(put(users.intruso, `${users.intruso.id}/${randomUUID()}.jpg`)).rejects.toThrow(/row-level security/);
    expect((await as(users.pai, "select 1 from storage.objects where id=$1", [o.id])).length).toBe(1);   // o outro usuário liberado vê
    expect((await as(users.intruso, "select 1 from storage.objects")).length).toBe(0);
    expect((await as(users.dono, "update storage.objects set name='x' where id=$1 returning id", [o.id])).length).toBe(0);
    expect((await as(users.dono, "delete from storage.objects where id=$1 returning id", [o.id])).length).toBe(0);
    expect((await pool.query("select count(*)::int n from storage.objects where id=$1", [o.id])).rows[0].n).toBe(1);
  });
});
