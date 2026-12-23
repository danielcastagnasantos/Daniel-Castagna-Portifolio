/**
 * Render final das três versões + capa em "Vídeos finalizados".
 * 1080 × 1920, 60 fps, H.264 High em duas passagens, AAC 320 kbps, início rápido.
 *
 *   npm run videos
 *   npm run videos -- --versoes=a --previa          (rápido, meia resolução, em out/)
 */
import { execFileSync, spawn } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { getCompositions, openBrowser, renderMedia, renderStill } from "@remotion/renderer";
import { empacotar, navegador, opcoes, RAIZ } from "./comum.mjs";

const o = opcoes({ versoes: "a,b,c", taxa: 16, previa: false, pasta: "placas", capa: true, abas: 4, saida: "Vídeos finalizados" });
const NOMES = { a: "TopBrasil_Thays_Emocional", b: "TopBrasil_Thays_Curiosidade", c: "TopBrasil_Thays_Identificacao" }, IDS = { a: "TopBrasil-Thays-Emocional", b: "TopBrasil-Thays-Curiosidade", c: "TopBrasil-Thays-Identificacao" };
const saida = path.join(RAIZ, o.previa ? "out" : o.saida), tmp = fs.mkdtempSync(path.join(os.tmpdir(), "tb-")); fs.mkdirSync(saida, { recursive: true });
const inputProps = { pasta: o.pasta, placas: true, audio: "nenhum" }, url = await empacotar(), b = await openBrowser("chrome", { ...navegador, logLevel: "error" });
const comum = { serveUrl: url, inputProps, puppeteerInstance: b, ...navegador, logLevel: "error", timeoutInMilliseconds: 120000 }, todas = await getCompositions(url, { ...comum }), t0 = Date.now(), ffmpeg = (a) => new Promise((ok, nao) => spawn("ffmpeg", ["-v", "error", "-y", ...a], { stdio: "inherit", cwd: tmp }).on("exit", (c) => (c ? nao(new Error(`ffmpeg ${c}`)) : ok())));
for (const v of o.versoes.split(",").filter(Boolean)) {
  const composition = todas.find((c) => c.id === IDS[v]), bruto = path.join(tmp, `${v}.mp4`), final = path.join(saida, `${NOMES[v]}.mp4`), som = path.join(RAIZ, "public/audio", `master-${v}.flac`); let dito = 0;
  await renderMedia({ ...comum, composition, codec: "h264", crf: o.previa ? 20 : 5, x264Preset: "veryfast", pixelFormat: "yuv420p", colorSpace: "bt709", imageFormat: o.previa ? "jpeg" : "png", scale: o.previa ? 0.5 : 1, muted: true, concurrency: o.abas, outputLocation: bruto, overwrite: true, onProgress: ({ progress }) => { if (progress - dito > 0.2) { dito = progress; console.log(`${v} ${(progress * 100).toFixed(0)}%  ${((Date.now() - t0) / 60000).toFixed(1)} min`); } } });
  const video = ["-c:v", "libx264", "-preset", o.previa ? "veryfast" : "slow", "-profile:v", "high", "-level:v", "4.2", "-pix_fmt", "yuv420p", "-r", "60", "-g", "120", "-bf", "2", "-colorspace", "bt709", "-color_primaries", "bt709", "-color_trc", "bt709", "-color_range", "tv"], audio = ["-map", "0:v:0", "-map", "1:a:0", "-c:a", "aac", "-b:a", "320k", "-ar", "48000", "-shortest", "-movflags", "+faststart", "-metadata", "title=Top Brasil Proteção Veicular"];
  if (o.previa) await ffmpeg(["-i", bruto, "-i", som, "-c:v", "copy", ...audio, final]);
  else {
    const taxa = ["-b:v", `${o.taxa}M`, "-minrate", "15M", "-maxrate", "25M", "-bufsize", "30M"], log = path.join(tmp, v);
    await ffmpeg(["-i", bruto, ...video, ...taxa, "-pass", "1", "-passlogfile", log, "-an", "-f", "null", "/dev/null"]); await ffmpeg(["-i", bruto, "-i", som, ...video, ...taxa, "-pass", "2", "-passlogfile", log, ...audio, final]);
  }
  fs.rmSync(bruto); const i = JSON.parse(execFileSync("ffprobe", ["-v", "error", "-show_entries", "format=duration,size,bit_rate:stream=codec_name,profile,width,height,avg_frame_rate,bit_rate,pix_fmt,color_space,sample_rate", "-of", "json", final]));
  console.log(path.basename(final), `${Number(i.format.duration).toFixed(2)} s`, `${(i.format.size / 1e6).toFixed(1)} MB`, i.streams.map((s) => [s.codec_name, s.profile, s.width && `${s.width}x${s.height}`, s.avg_frame_rate, s.pix_fmt, s.color_space, `${(s.bit_rate / 1e6).toFixed(2)} Mbps`].filter(Boolean).join(" ")).join(" | "));
}
if (o.capa && !o.previa) { const c = todas.find((q) => q.id === "TopBrasil-Thays-Capa"); await renderStill({ ...comum, composition: c, output: path.join(saida, "TopBrasil_Thays_Capa.png"), imageFormat: "png" }); console.log("capa pronta"); }
await b.close({ silent: true }); fs.rmSync(tmp, { recursive: true, force: true }); console.log("pronto em", ((Date.now() - t0) / 60000).toFixed(1), "min"); process.exit(0);
