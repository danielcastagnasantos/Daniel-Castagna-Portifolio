// SERVIDOR DE TESTE: imita o formato do Supabase (login + tabela `lancamentos`) em memória.
// Serve só para os testes de navegador. As regras reais de segurança são testadas no PostgreSQL (tests/db).
import { createServer } from "node:http";

const PORT = Number(process.env.FAKE_PORT ?? 54400);
const USERS = { "dono@teste.com": { id: "u1", senha: "senha12345", acesso: true }, "intruso@teste.com": { id: "u2", senha: "senha12345", acesso: false } };
let rows = [];
let boletos = [];
let fotos = new Map();
let boletosAtivos = true;                       // false imita "boletos.sql ainda não foi rodado"
const PNG = Buffer.from("iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR4nGP4z8DwHwAFAAH/q842iQAAAABJRU5ErkJggg==", "base64");

const b64 = (o) => Buffer.from(JSON.stringify(o)).toString("base64url");
const jwt = (email) => `${b64({ alg: "HS256", typ: "JWT" })}.${b64({ sub: USERS[email].id, email, role: "authenticated", exp: Math.floor(Date.now() / 1000) + 3600 })}.sig`;
const emailOf = (req) => { try { return JSON.parse(Buffer.from(String(req.headers.authorization).replace("Bearer ", "").split(".")[1], "base64url").toString()).email; } catch { return null; } };

createServer(async (req, res) => {
  const cors = { "access-control-allow-origin": "*", "access-control-allow-headers": req.headers["access-control-request-headers"] ?? "*", "access-control-allow-methods": "GET,POST,PATCH,DELETE,OPTIONS", "access-control-expose-headers": "content-range" };
  const send = (status, body, extra = {}) => { res.writeHead(status, { "content-type": "application/json", ...cors, ...extra }); res.end(body === undefined ? "" : JSON.stringify(body)); };
  if (req.method === "OPTIONS") { res.writeHead(204, cors); return res.end(); }
  const url = new URL(req.url, `http://${req.headers.host}`);
  const chunks = []; for await (const c of req) chunks.push(c);
  const buf = Buffer.concat(chunks);
  const body = buf.length && String(req.headers["content-type"] ?? "").includes("json") ? JSON.parse(buf.toString()) : {};

  if (url.pathname === "/health") return send(200, { ok: true });
  if (url.pathname === "/__reset") { rows = []; boletos = []; fotos = new Map(); boletosAtivos = true; return send(200, { ok: true }); }
  if (url.pathname === "/__rows") return send(200, rows);
  if (url.pathname === "/__boletos") return send(200, boletos);
  if (url.pathname === "/__fotos") return send(200, [...fotos].map(([nome, b]) => ({ nome, bytes: b.length })));
  if (url.pathname === "/__boletos-off") { boletosAtivos = false; return send(200, { ok: true }); }

  if (url.pathname === "/auth/v1/token") {
    const u = USERS[body.email];
    if (!u || u.senha !== body.password) return send(400, { error: "invalid_grant", error_description: "Invalid login credentials", code: "invalid_credentials", msg: "Invalid login credentials" });
    const exp = Math.floor(Date.now() / 1000) + 3600;
    return send(200, { access_token: jwt(body.email), token_type: "bearer", expires_in: 3600, expires_at: exp, refresh_token: "r", user: { id: u.id, aud: "authenticated", role: "authenticated", email: body.email, app_metadata: {}, user_metadata: {}, created_at: new Date().toISOString() } });
  }
  if (url.pathname === "/auth/v1/logout") return send(204);
  if (url.pathname === "/auth/v1/user") { const e = emailOf(req); return e ? send(200, { id: USERS[e].id, email: e, aud: "authenticated" }) : send(401, { msg: "invalid" }); }

  const email = emailOf(req);
  const allowed = email && USERS[email]?.acesso;
  if (url.pathname === "/rest/v1/acesso") return send(200, allowed && url.searchParams.get("email") === `eq.${email}` ? [{ email }] : []);

  if (url.pathname === "/rest/v1/lancamentos") {
    if (req.method === "GET") {
      if (!allowed) return send(200, []);
      let out = rows.filter((r) => r.excluido_em == null).sort((a, b) => b.data.localeCompare(a.data) || b.criado_em.localeCompare(a.criado_em));
      const off = Number(url.searchParams.get("offset") ?? 0), lim = Number(url.searchParams.get("limit") ?? 1000);
      out = out.slice(off, off + lim);
      return send(200, out.map((r) => { const c = { ...r }; delete c.excluido_em; return c; }));
    }
    if (req.method === "POST") {
      if (!allowed) return send(403, { code: "42501", message: "new row violates row-level security policy" });
      const r = body;
      if (!(r.valor_centavos > 0) || !["entrada", "saida"].includes(r.tipo) || !["dinheiro", "cartao"].includes(r.forma) || !String(r.categoria ?? "").trim())
        return send(400, { code: "23514", message: "check constraint" });
      if (rows.some((x) => x.id === r.id)) return send(409, { code: "23505", message: "duplicate key value" });
      rows.push({ ...r, descricao: r.descricao ?? null, criado_em: new Date().toISOString(), excluido_em: null });
      return send(201);
    }
    if (req.method === "PATCH") {
      if (!allowed) return send(403, { code: "42501", message: "permission denied" });
      const id = (url.searchParams.get("id") ?? "").replace("eq.", "");
      const hit = rows.filter((r) => r.id === id);
      hit.forEach((r) => Object.assign(r, body));
      return send(200, hit.map((r) => ({ id: r.id })));
    }
  }
  // ---------------------------------------------------------------- boletos
  const faltando = () => send(404, { code: "PGRST205", message: "Could not find the table 'public.boletos' in the schema cache" });
  const hojeSP = new Date().toLocaleDateString("en-CA", { timeZone: "America/Sao_Paulo" });
  const publico = (r) => { const c = { ...r }; delete c.excluido_em; return c; };

  if (url.pathname === "/rest/v1/boletos") {
    if (!boletosAtivos) return faltando();
    if (req.method === "GET") {
      if (!allowed) return send(200, []);
      return send(200, boletos.filter((r) => r.excluido_em == null).sort((a, b) => a.vencimento.localeCompare(b.vencimento) || a.criado_em.localeCompare(b.criado_em)).map(publico));
    }
    if (!allowed) return send(403, { code: "42501", message: "new row violates row-level security policy" });
    if (req.method === "POST") {
      const r = body;
      if (!/^\d{44}$/.test(r.codigo_barras ?? "") || !/^(\d{47}|\d{48})$/.test(r.linha_digitavel ?? "") || !/^\d{4}-\d{2}-\d{2}$/.test(r.vencimento ?? "") || (r.valor_centavos != null && !(r.valor_centavos > 0)))
        return send(400, { code: "23514", message: "check constraint" });
      if (boletos.some((x) => x.id === r.id)) return send(409, { code: "23505", message: 'duplicate key value violates unique constraint "boletos_pkey"' });
      if (boletos.some((x) => x.excluido_em == null && x.linha_digitavel === r.linha_digitavel)) return send(409, { code: "23505", message: 'duplicate key value violates unique constraint "boletos_linha_unica"' });
      boletos.push({ pago_em: null, pago_forma: null, pago_valor_centavos: null, lancamento_id: null, beneficiario: null, foto_path: null, valor_centavos: null, ...r, criado_em: new Date().toISOString(), excluido_em: null });
      return send(201);
    }
    if (req.method === "PATCH") {
      const id = (url.searchParams.get("id") ?? "").replace("eq.", "");
      const hit = boletos.filter((r) => r.id === id);
      hit.forEach((r) => Object.assign(r, body));
      return send(200, hit.map((r) => ({ id: r.id })));
    }
  }
  if (url.pathname === "/rest/v1/rpc/pagar_boleto" || url.pathname === "/rest/v1/rpc/desfazer_pagamento_boleto") {
    if (!boletosAtivos) return faltando();
    if (!allowed) return send(403, { code: "42501", message: "sem acesso" });
    const b = boletos.find((x) => x.id === body.p_id && x.excluido_em == null);
    if (!b) return send(404, { code: "P0002", message: "boleto não encontrado" });
    if (url.pathname.endsWith("desfazer_pagamento_boleto")) {
      if (b.lancamento_id) rows.filter((r) => r.id === b.lancamento_id).forEach((r) => { r.excluido_em = new Date().toISOString(); });
      Object.assign(b, { pago_em: null, pago_forma: null, pago_valor_centavos: null, lancamento_id: null });
      return send(204);
    }
    if (b.pago_em) {
      if (body.p_forma !== "banco" && b.lancamento_id === body.p_lancamento_id) return send(204);
      return send(409, { code: "23505", message: "este boleto já foi pago" });
    }
    if (!(body.p_valor_centavos > 0) || !["dinheiro", "cartao", "banco"].includes(body.p_forma) || body.p_data > hojeSP) return send(400, { code: "22023", message: "valor inválido" });
    if (body.p_forma !== "banco") rows.push({ id: body.p_lancamento_id, data: body.p_data, tipo: "saida", forma: body.p_forma, valor_centavos: body.p_valor_centavos, categoria: "Boleto", descricao: b.beneficiario || null, criado_em: new Date().toISOString(), excluido_em: null });
    Object.assign(b, { pago_em: body.p_data, pago_forma: body.p_forma, pago_valor_centavos: body.p_valor_centavos, lancamento_id: body.p_forma === "banco" ? null : body.p_lancamento_id });
    return send(204);
  }
  // ---------------------------------------------------------------- fotos (storage)
  const objeto = /^\/storage\/v1\/object\/(sign\/)?boletos\/(.+)$/.exec(url.pathname);
  if (objeto) {
    const nome = decodeURIComponent(objeto[2]);
    if (!allowed && !(req.method === "GET" && url.searchParams.has("token"))) return send(403, { statusCode: "403", error: "Unauthorized", message: "new row violates row-level security policy" });
    if (req.method === "POST" && !objeto[1]) {
      if (fotos.has(nome)) return send(400, { statusCode: "409", error: "Duplicate", message: "The resource already exists" });
      fotos.set(nome, buf); return send(200, { Key: `boletos/${nome}` });
    }
    if (req.method === "POST" && objeto[1]) return send(200, { signedURL: `/object/sign/boletos/${nome}?token=teste` });
    if (req.method === "GET" && fotos.has(nome)) { res.writeHead(200, { "content-type": "image/png", ...cors }); return res.end(PNG); }
  }
  send(404, { message: "não implementado no fake" });
}).listen(PORT, "127.0.0.1", () => console.log(`fake supabase em http://127.0.0.1:${PORT}`));
