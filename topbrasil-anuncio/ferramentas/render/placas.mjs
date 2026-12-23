/**
 * Renderiza os planos 3D como sequências PNG, uma vez, para as três versões reutilizarem.
 * Continua de onde parou: quadros prontos não são refeitos (use --refazer para isso).
 *
 *   npm run placas
 *   npm run placas -- --planos=detalhes,rodas --amostras=14 --processos=4
 *   npm run placas -- --escala=0.5 --amostras=3 --saida=placas-previa
 *   npm run placas -- --planos=juntos --quadros=180,216 --refazer
 */
import { fork } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { openBrowser, renderFrames, selectComposition } from "@remotion/renderer";
import { empacotar, navegador, opcoes, RAIZ } from "./comum.mjs";

const EU = fileURLToPath(import.meta.url);
if (process.send) {
  // operário: um navegador próprio, porque cada navegador só desenha em uma linha de execução
  const b = await openBrowser("chrome", { ...navegador, logLevel: "error" });
  process.on("message", async (m) => {
    if (m.fim) { await b.close({ silent: true }); process.exit(0); }
    try {
      const comum = { serveUrl: m.url, inputProps: { plano: m.plano, amostras: m.amostras, escala: m.escala }, puppeteerInstance: b, ...navegador, timeoutInMilliseconds: 240000, logLevel: "error" };
      const composition = await selectComposition({ ...comum, id: `Plano-${m.plano}` });
      const t0 = Date.now();
      await renderFrames({ ...comum, composition, frameRange: [m.a, m.b], outputDir: null, imageFormat: "png", concurrency: 1, muted: true, onStart: () => {}, onFrameUpdate: () => {}, onBrowserLog: (l) => { if (l.type === "error") console.log("[navegador]", l.text.slice(0, 400)); },
        onFrameBuffer: (buf, f) => { const p = path.join(m.pasta, `${String(f).padStart(4, "0")}.png`); fs.writeFileSync(`${p}.tmp`, buf); fs.renameSync(`${p}.tmp`, p); process.send({ quadro: f }); } });
      process.send({ livre: true, ms: Date.now() - t0 });
    } catch (e) { process.send({ erro: String(e?.stack ?? e).slice(0, 1200) }); }
  });
  process.send({ livre: true });
} else {
  const o = opcoes({ planos: "", amostras: 10, escala: 1, saida: "placas", processos: 4, bloco: 24, refazer: false, de: 0, ate: 1e9, quadros: "" });
  const so = o.quadros ? new Set(String(o.quadros).split(",").map(Number)) : null;
  const url = await empacotar();
  const b = await openBrowser("chrome", { ...navegador, logLevel: "error" }), { getCompositions } = await import("@remotion/renderer");
  const todas = (await getCompositions(url, { puppeteerInstance: b, ...navegador, logLevel: "error" })).filter((c) => c.id.startsWith("Plano-")); await b.close({ silent: true });
  const fila = []; let total = 0;
  for (const c of todas) {
    const plano = c.id.slice(6); if (o.planos && !o.planos.split(",").includes(plano)) continue;
    const pasta = path.join(RAIZ, "public", o.saida, plano); fs.mkdirSync(pasta, { recursive: true });
    const falta = Array.from({ length: c.durationInFrames }, (_, i) => i).filter((i) => i >= o.de && i <= o.ate && (!so || so.has(i)) && (o.refazer || !fs.existsSync(path.join(pasta, `${String(i).padStart(4, "0")}.png`)))); total += falta.length;
    for (let i = 0; i < falta.length;) { let j = i; while (j + 1 < falta.length && falta[j + 1] === falta[j] + 1 && j - i + 1 < o.bloco) j++; fila.push({ plano, pasta, a: falta[i], b: falta[j] }); i = j + 1; }
  }
  console.log(`${total} quadros em ${fila.length} blocos`); const t0 = Date.now(); let feitos = 0, ultimo = 0;
  if (fila.length) await Promise.all(Array.from({ length: Math.min(o.processos, fila.length) }, () => new Promise((ok, nao) => {
    const w = fork(EU, [], { stdio: "inherit" });
    w.on("message", (m) => {
      if (m.erro) { console.error(m.erro); process.exitCode = 1; w.kill(); nao(new Error("operário falhou")); return; }
      if (m.quadro !== undefined) { feitos++; const s = (Date.now() - t0) / 1000; if (s - ultimo > 20 || feitos === total) { ultimo = s; console.log(`${feitos}/${total}  ${(s / feitos).toFixed(2)} s/quadro  faltam ${((total - feitos) * s / feitos / 60).toFixed(1)} min`); } return; }
      const f = fila.shift(); if (f) w.send({ ...f, url, amostras: o.amostras, escala: o.escala }); else w.send({ fim: true });
    });
    w.on("exit", (c) => (c ? nao(new Error(`operário saiu com ${c}`)) : ok()));
  })));
  console.log("placas prontas em", ((Date.now() - t0) / 60000).toFixed(1), "min"); process.exit(process.exitCode ?? 0);
}
