// Laboratório: renderiza quadros da cena 3D direto no Chromium (sem Remotion) para revisão rápida.
// Uso: tsx scripts/3d/lab.ts <entrada.ts> <saida.png> <escala> <colunas> t1 t2 ...
import { build } from "esbuild";
import { createRequire } from "node:module";
import fs from "node:fs";
import http from "node:http";
import path from "node:path";
import { execFileSync } from "node:child_process";
const req = createRequire(import.meta.url);
const [, , entry, out, sc, cols, ...ts] = process.argv;
(async () => {
  const { chromium } = req("playwright");
  const js = (await build({ entryPoints: [entry], bundle: true, write: false, format: "iife", globalName: "LAB" })).outputFiles[0].text;
  const srv = http.createServer((q, r) => {
    const f = path.resolve("public", decodeURIComponent(q.url!.slice(1)));
    if (q.url === "/") { r.setHeader("content-type", "text/html"); r.end(`<body style="margin:0;background:#000"><canvas id=c></canvas><script src="/lab.js"></script>`); }
    else if (q.url === "/lab.js") r.end(js);
    else if (fs.existsSync(f)) r.end(fs.readFileSync(f)); else { r.statusCode = 404; r.end(); }
  }).listen(0);
  const port = (srv.address() as { port: number }).port;
  const br = await chromium.launch({ args: ["--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] });
  const pg = await br.newPage();
  pg.on("console", (m: { text(): string }) => { if (!/GPU stall/.test(m.text())) console.log("[pg]", m.text().slice(0, 600)); });
  pg.on("pageerror", (e: Error) => console.log("[err]", e.stack));
  await pg.goto(`http://localhost:${port}/`);
  await pg.evaluate(`LAB.init(document.getElementById('c'),${sc})`);
  const dir = fs.mkdtempSync("/tmp/lab-");
  const t0 = Date.now();
  for (let i = 0; i < ts.length; i++) {
    const u: string = await pg.evaluate(`(LAB.frame(${ts[i]}),document.getElementById('c').toDataURL('image/png'))`);
    fs.writeFileSync(`${dir}/${String(i).padStart(4, "0")}.png`, Buffer.from(u.split(",")[1], "base64"));
  }
  console.log("ms/quadro", ((Date.now() - t0) / ts.length).toFixed(0));
  execFileSync("ffmpeg", ["-v", "error", "-y", "-i", `${dir}/%04d.png`, "-vf", `tile=${cols}x${Math.ceil(ts.length / +cols)}`, "-frames:v", "1", out]);
  fs.rmSync(dir, { recursive: true });
  await br.close(); srv.close();
})();
