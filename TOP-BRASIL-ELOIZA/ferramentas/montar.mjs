/**
 * Monta o comercial a 60 quadros por segundo, 1080x1920, H.264.
 *   npm run comercial                                 (vídeo)
 *   npm run comercial -- --quadros=20,104,195 --pasta=out/provas   (só imagens de conferência)
 *   npm run comercial -- --consultora=thays         (mesma peça, outra consultora)
 *   npm run comercial -- --consultora=thays --filme=Story --saida="../Vídeos finalizados/Top Brasil/Thays/TopBrasil_Thays_UltimoDia.mp4"
 *   ... --filme=FelizAnoNovo --consultora=eloiza --comum=1190 --de=thays    (reaproveita os quadros iguais já renderizados para outra consultora)
 *   ... --trecho=905,992,400,518   (refaz só esses quadros da última montagem; --trecho=0 só junta de novo)
 */
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { bundle } from "@remotion/bundler";
import { openBrowser, renderFrames, renderStill, selectComposition } from "@remotion/renderer";

const RAIZ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), ".."), o = { quadros: "", pasta: "out/provas", processos: "3", publico: "public", filme: "Comercial", saida: "", trecho: "", comum: "0", de: "thays", consultora: "eloiza" };
for (const a of process.argv.slice(2)) { const [k, v] = a.replace(/^--/, "").split("="); o[k] = v; }
const NOME = o.consultora[0].toUpperCase() + o.consultora.slice(1), SOM = o.filme === "Story" ? "anonovo" : o.filme === "FelizAnoNovo" ? `felizano-${o.consultora}` : o.consultora === "eloiza" ? "comercial" : `comercial-${o.consultora}`;
o.saida ||= `../Vídeos finalizados/Top Brasil/${NOME}/TopBrasil_${NOME}_Premium.mp4`;
const nav = { browserExecutable: process.env.TB_CHROMIUM || null, chromiumOptions: { gl: process.env.TB_GL || null } };
const serveUrl = await bundle({ entryPoint: path.join(RAIZ, "src/index.ts"), publicDir: path.resolve(RAIZ, o.publico), symlinkPublicDir: true }), puppeteerInstance = await openBrowser("chrome", { ...nav, logLevel: "error" });
const comum = { serveUrl, puppeteerInstance, inputProps: { som: false, consultora: o.consultora }, logLevel: "error", timeoutInMilliseconds: 120000, ...nav }, composition = await selectComposition({ ...comum, id: o.filme });
if (o.quadros) {
  fs.mkdirSync(path.join(RAIZ, o.pasta), { recursive: true });
  const fila = o.quadros.split(",").map(Number);
  await Promise.all([0, 1, 2].map(async () => { for (let frame; (frame = fila.shift()) !== undefined; ) await renderStill({ ...comum, composition, frame, imageFormat: "png", output: path.join(RAIZ, o.pasta, `${String(frame).padStart(4, "0")}.png`) }); }));
  await puppeteerInstance.close({ silent: true });
} else {
  const tmp = path.join(RAIZ, `out/${o.filme}-${o.consultora}`), alvo = path.resolve(RAIZ, o.saida); if (!o.trecho) fs.rmSync(tmp, { recursive: true, force: true }); fs.mkdirSync(tmp, { recursive: true }); fs.mkdirSync(path.dirname(alvo), { recursive: true });
  const igual = Number(o.comum); if (igual) for (const q of fs.readdirSync(path.join(RAIZ, `out/${o.filme}-${o.de}`))) if (Number(q.match(/\d+(?=\.png)/)?.[0] ?? 1e9) < igual) fs.linkSync(path.join(RAIZ, `out/${o.filme}-${o.de}`, q), path.join(tmp, q));
  const tr = o.trecho.split(",").map(Number), faixas = !o.trecho ? [igual ? [igual, composition.durationInFrames - 1] : null] : tr.length < 2 ? [] : tr.flatMap((a, i) => (i % 2 ? [] : [[a, tr[i + 1]]]));
  for (const frameRange of faixas) await renderFrames({ ...comum, composition, frameRange, outputDir: tmp, imageFormat: "png", concurrency: Number(o.processos), onStart: () => {}, onFrameUpdate: (n) => { if (n % 60 === 0) console.log(n, "quadros"); } });
  await puppeteerInstance.close({ silent: true });
  for (const q of fs.readdirSync(tmp)) { const n = q.replace(/\d+(?=\.png)/, (d) => d.padStart(String(composition.durationInFrames - 1).length, "0")); if (n !== q) fs.renameSync(path.join(tmp, q), path.join(tmp, n)); }      // um trecho sai numerado pelo próprio último quadro
  const nomes = fs.readdirSync(tmp).filter((q) => q.endsWith(".png")).sort(); if (nomes.length !== composition.durationInFrames) throw new Error(`faltam quadros: ${nomes.length}`);
  const padrao = nomes[0].replace(/\d+(?=\.png)/, (d) => `%0${d.length}d`);
  execFileSync("ffmpeg", ["-v", "error", "-y", "-framerate", "60", "-i", path.join(tmp, padrao), "-i", path.join(RAIZ, `public/audio/${SOM}.flac`), "-vf", "scale=out_color_matrix=bt709:out_range=tv,format=yuv420p", "-c:v", "libx264", "-preset", "slow", "-crf", "15", "-maxrate", "30M", "-bufsize", "40M", "-profile:v", "high", "-level", "4.2", "-g", "60", "-color_primaries", "bt709", "-color_trc", "bt709", "-colorspace", "bt709", "-color_range", "tv", "-c:a", "aac", "-b:a", "320k", "-ar", "48000", "-t", String(composition.durationInFrames / 60), "-movflags", "+faststart", alvo], { stdio: "inherit" });
  console.log(alvo);
}
