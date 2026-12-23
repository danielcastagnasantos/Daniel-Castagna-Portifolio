/**
 * Folha de contato para revisão: quadros de uma composição lado a lado.
 *   npm run quadros -- --id=TopBrasil-Thays-Emocional --t=0.5,1.2,3 --escala=0.5 --saida=out/revisao.png
 */
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { openBrowser, renderStill, selectComposition } from "@remotion/renderer";
import { empacotar, navegador, opcoes, RAIZ } from "./comum.mjs";

const o = opcoes({ id: "TopBrasil-Thays-Emocional", t: "1", escala: 0.5, colunas: 6, saida: "out/revisao.png", pasta: "placas", placas: true, abas: 3 });
const url = await empacotar(), b = await openBrowser("chrome", { ...navegador, logLevel: "error" });
const ts = o.t.split(",").map(Number), inputProps = { pasta: o.pasta, placas: o.placas }, saida = path.resolve(RAIZ, o.saida), dir = `${saida}.d`; fs.rmSync(dir, { recursive: true, force: true }); fs.mkdirSync(dir, { recursive: true });
const composition = await selectComposition({ serveUrl: url, id: o.id, inputProps, puppeteerInstance: b, ...navegador, logLevel: "error" }); let i = 0;
await Promise.all(Array.from({ length: o.abas }, async () => { while (i < ts.length) { const k = i++; await renderStill({ composition, serveUrl: url, inputProps, frame: Math.min(composition.durationInFrames - 1, Math.round(ts[k] * composition.fps)), output: path.join(dir, `${String(k).padStart(3, "0")}.png`), scale: o.escala, puppeteerInstance: b, ...navegador, logLevel: "error", timeoutInMilliseconds: 90000 }); } }));
await b.close({ silent: true });
execFileSync("ffmpeg", ["-v", "error", "-y", "-framerate", "1", "-i", path.join(dir, "%03d.png"), "-vf", `tile=${o.colunas}x${Math.ceil(ts.length / o.colunas)}:padding=6:color=0x444444`, "-frames:v", "1", "-update", "1", saida]);
console.log(saida); process.exit(0);
