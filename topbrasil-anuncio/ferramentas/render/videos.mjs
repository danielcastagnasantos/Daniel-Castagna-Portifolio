/**
 * Render final das três versões + capa em "Vídeos finalizados".
 * 1080 × 1920, 60 fps, H.264 High em duas passagens, AAC 320 kbps, início rápido.
 * Da cena 3 em diante as três versões são idênticas: esse trecho é renderizado uma vez e emendado em cada gancho.
 *
 *   npm run videos
 *   npm run videos -- --versoes=a --previa          (rápido, meia resolução, em out/)
 *   npm run videos -- --trabalho=out/blocos         (guarda os blocos: se for interrompido, continua de onde parou)
 */
import { execFileSync, fork, spawn } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { getCompositions, openBrowser, renderMedia, renderStill, selectComposition } from "@remotion/renderer";
import { empacotar, navegador, opcoes, RAIZ } from "./comum.mjs";

const EU = fileURLToPath(import.meta.url);
if (process.send) {
  // operário: um navegador próprio por processo, porque cada navegador só desenha em uma linha de execução
  const b = await openBrowser("chrome", { ...navegador, logLevel: "error" });
  process.on("message", async (m) => {
    if (m.fim) { await b.close({ silent: true }); process.exit(0); }
    try {
      const comum = { serveUrl: m.url, inputProps: m.inputProps, puppeteerInstance: b, ...navegador, logLevel: "error", timeoutInMilliseconds: 120000 }, composition = await selectComposition({ ...comum, id: m.id });
      await renderMedia({ ...comum, composition, frameRange: [m.a, m.b], codec: "h264", crf: m.previa ? 20 : 5, x264Preset: "veryfast", pixelFormat: "yuv420p", colorSpace: "bt709", imageFormat: m.previa ? "jpeg" : "png", scale: m.previa ? 0.5 : 1, muted: true, concurrency: 1, outputLocation: `${m.arq}.parcial.mp4`, overwrite: true, onProgress: () => process.send({ vivo: true }) });
      fs.renameSync(`${m.arq}.parcial.mp4`, m.arq); process.send({ livre: true, pronto: m.arq });
    } catch (e) { process.send({ erro: String(e?.stack ?? e).slice(0, 1200) }); }
  });
  process.send({ livre: true });
} else {
  const o = opcoes({ versoes: "a,b,c", taxa: 16, previa: false, pasta: "placas", capa: true, processos: 4, bloco: 144, trabalho: "", saida: "Vídeos finalizados" });
  const NOMES = { a: "TopBrasil_Thays_Emocional", b: "TopBrasil_Thays_Curiosidade", c: "TopBrasil_Thays_Identificacao" }, IDS = { a: "TopBrasil-Thays-Emocional", b: "TopBrasil-Thays-Curiosidade", c: "TopBrasil-Thays-Identificacao" };
  /** quadro em que começa a cena 3 de cada versão (gancho + conexão, em src/tempo.ts) */
  const CENA3 = { a: 360, b: 396, c: 432 };
  const saida = path.join(RAIZ, o.previa ? "out" : o.saida), tmp = o.trabalho ? path.resolve(RAIZ, o.trabalho) : fs.mkdtempSync(path.join(os.tmpdir(), "tb-")); fs.mkdirSync(saida, { recursive: true }); fs.mkdirSync(tmp, { recursive: true });
  const inputProps = { pasta: o.pasta, placas: true, audio: "nenhum" }, url = await empacotar(), b = await openBrowser("chrome", { ...navegador, logLevel: "error" });
  const comum = { serveUrl: url, inputProps, puppeteerInstance: b, ...navegador, logLevel: "error", timeoutInMilliseconds: 120000 }, todas = await getCompositions(url, { ...comum }), t0 = Date.now(), min = () => `${((Date.now() - t0) / 60000).toFixed(1)} min`;
  if (o.capa && !o.previa) { await renderStill({ ...comum, composition: todas.find((q) => q.id === "TopBrasil-Thays-Capa"), output: path.join(saida, "TopBrasil_Thays_Capa.png"), imageFormat: "png" }); console.log("capa pronta"); }
  await b.close({ silent: true });

  // 1. trechos: um gancho por versão e o corpo comum, em blocos
  const versoes = o.versoes.split(",").filter(Boolean), dur = Object.fromEntries(versoes.map((v) => [v, todas.find((c) => c.id === IDS[v]).durationInFrames])), corpo = versoes.reduce((m, v) => (dur[v] - CENA3[v] > dur[m] - CENA3[m] ? v : m), versoes[0]);
  const fila = [], partes = {}, corta = (nome, v, a, z) => { partes[nome] = []; for (let i = a; i < z; i += o.bloco) { const arq = path.join(tmp, `${nome}-${String(i).padStart(4, "0")}.mp4`), q = { id: IDS[v], a: i, b: Math.min(i + o.bloco, z) - 1, arq }, falta = !fs.existsSync(arq); q.espera = new Promise((ok) => { q.pronto = ok; if (!falta) ok(); }); partes[nome].push(q); if (falta) fila.push(q); } };
  corta("corpo", corpo, CENA3[corpo], dur[corpo]); for (const v of versoes) corta(v, v, 0, CENA3[v]);
  const total = fila.reduce((s, q) => s + q.b - q.a + 1, 0); let feitos = 0; console.log(`${total} quadros em ${fila.length} blocos`);
  const operario = () => new Promise((ok, nao) => {
    const w = fork(EU, [], { stdio: "inherit", detached: true }), mata = () => { try { process.kill(-w.pid, "SIGKILL"); } catch { /* já saiu */ } }; let atual = null, visto = Date.now();
    // navegador que para de responder por um minuto: encerra e refaz só aquele bloco
    const vigia = setInterval(() => { if (atual && Date.now() - visto > 60000) { console.log("bloco sem resposta, refazendo:", path.basename(atual.arq)); fila.unshift(atual); atual = null; clearInterval(vigia); w.removeAllListeners("exit"); mata(); operario().then(ok, nao); } }, 5000);
    w.on("message", (m) => {
      visto = Date.now(); if (m.vivo) return;
      if (m.erro) { console.error(m.erro); process.exitCode = 1; clearInterval(vigia); mata(); nao(new Error("operário falhou")); return; }
      if (m.pronto) { feitos += atual.b - atual.a + 1; console.log(`${feitos}/${total}  ${min()}`); atual.pronto(); }
      atual = fila.shift() ?? null; if (atual) w.send({ id: atual.id, a: atual.a, b: atual.b, arq: atual.arq, url, inputProps, previa: o.previa }); else w.send({ fim: true });
    });
    w.on("exit", (c) => { clearInterval(vigia); if (c) nao(new Error(`operário saiu com ${c}`)); else ok(); });
  });
  const blocos = Promise.all(Array.from({ length: Math.min(o.processos, fila.length) }, operario));

  // 2. emenda e compressão final, uma versão por processo
  const ffmpeg = (a) => new Promise((ok, nao) => spawn("ffmpeg", ["-v", "error", "-y", ...a], { stdio: "inherit", cwd: tmp }).on("exit", (c) => (c ? nao(new Error(`ffmpeg ${c}`)) : ok())));
  await Promise.all([blocos, ...versoes.map(async (v) => {
    await Promise.all([...partes[v], ...partes.corpo].map((q) => q.espera));
    const arqs = [...partes[v], ...partes.corpo].map((q) => q.arq), final = path.join(saida, `${NOMES[v]}.mp4`), som = path.join(RAIZ, "public/audio", `master-${v}.flac`);
    const entra = arqs.flatMap((q) => ["-i", q]), junta = ["-filter_complex", `${arqs.map((_, i) => `[${i}:v]`).join("")}concat=n=${arqs.length}:v=1:a=0,trim=end_frame=${dur[v]},setpts=N/60/TB[v]`, "-map", "[v]"];
    const video = ["-c:v", "libx264", "-preset", o.previa ? "veryfast" : "slow", "-profile:v", "high", "-level:v", "4.2", "-pix_fmt", "yuv420p", "-r", "60", "-g", "120", "-bf", "2", "-colorspace", "bt709", "-color_primaries", "bt709", "-color_trc", "bt709", "-color_range", "tv"];
    const audio = ["-map", `${arqs.length}:a:0`, "-c:a", "aac", "-b:a", "320k", "-ar", "48000", "-t", String(dur[v] / 60), "-movflags", "+faststart", "-metadata", "title=Top Brasil Proteção Veicular"];
    if (o.previa) await ffmpeg([...entra, "-i", som, ...junta, ...video, "-crf", "21", ...audio, final]);
    else {
      const taxa = ["-b:v", `${o.taxa}M`, "-minrate", "15M", "-maxrate", "25M", "-bufsize", "30M"], log = path.join(tmp, v);
      await ffmpeg([...entra, ...junta, ...video, ...taxa, "-pass", "1", "-passlogfile", log, "-an", "-f", "null", "/dev/null"]); await ffmpeg([...entra, "-i", som, ...junta, ...video, ...taxa, "-pass", "2", "-passlogfile", log, ...audio, final]);
    }
    const i = JSON.parse(execFileSync("ffprobe", ["-v", "error", "-count_packets", "-show_entries", "format=duration,size,bit_rate:stream=codec_name,profile,width,height,avg_frame_rate,bit_rate,pix_fmt,color_space,sample_rate,nb_read_packets", "-of", "json", final]));
    console.log(path.basename(final), `${Number(i.format.duration).toFixed(2)} s`, `${(i.format.size / 1e6).toFixed(1)} MB`, i.streams.map((s) => [s.codec_name, s.profile, s.width && `${s.width}x${s.height} ${s.nb_read_packets} quadros`, s.width && s.avg_frame_rate, s.pix_fmt, s.color_space, `${(s.bit_rate / 1e6).toFixed(2)} Mbps`].filter(Boolean).join(" ")).join(" | "), min());
  })]);
  if (!o.trabalho) fs.rmSync(tmp, { recursive: true, force: true }); console.log("pronto em", min()); process.exit(process.exitCode ?? 0);
}
