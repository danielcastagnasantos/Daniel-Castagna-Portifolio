/**
 * Render final do anúncio do Daniel: vídeo em alta para o Instagram, versão leve para o WhatsApp e capa.
 *   npm run daniel
 *   npm run daniel -- --trabalho=out/blocos-daniel --refazer=0,5     (refaz só esses blocos)
 */
import { execFileSync, fork } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { openBrowser, renderStill, selectComposition } from "@remotion/renderer";
import { empacotar, navegador, opcoes, RAIZ } from "./comum.mjs";

const o = opcoes({ processos: 4, bloco: 108, trabalho: "out/blocos-daniel", saida: "Anúncio Daniel Castagna", refazer: "", so: "" });
const tmp = path.resolve(RAIZ, o.trabalho), saida = path.join(RAIZ, o.saida), t0 = Date.now(), min = () => `${((Date.now() - t0) / 60000).toFixed(1)} min`; fs.mkdirSync(tmp, { recursive: true }); fs.mkdirSync(saida, { recursive: true });
// a malha é desenhada no dobro do tamanho e reduzida aqui, para o traço sair fino e sem serrilhado
const malha = path.join(RAIZ, "public/placas/malha"), fina = path.join(RAIZ, "public/placas/malha-p"), nomes = fs.readdirSync(malha).filter((q) => q.endsWith(".png")).sort(); fs.mkdirSync(fina, { recursive: true });
if (nomes.some((q) => !fs.existsSync(path.join(fina, q)))) execFileSync("ffmpeg", ["-v", "error", "-y", "-start_number", String(parseInt(nomes[0])), "-i", path.join(malha, "%04d.png"), "-vf", "scale=1080:1920:flags=area,curves=all='0/0 0.25/0.42 0.6/0.85 1/1'", "-start_number", String(parseInt(nomes[0])), path.join(fina, "%04d.png")], { stdio: "inherit" });
const url = await empacotar(), b = await openBrowser("chrome", { ...navegador, logLevel: "error" }), inputProps = { som: false }, comum = { serveUrl: url, inputProps, puppeteerInstance: b, ...navegador, logLevel: "error", timeoutInMilliseconds: 120000 };
const dur = (await selectComposition({ ...comum, id: "Daniel-Videos" })).durationInFrames;
await renderStill({ ...comum, composition: await selectComposition({ ...comum, id: "Daniel-Videos-Capa" }), output: path.join(saida, "Daniel_Castagna_Capa.png"), imageFormat: "png" }); await b.close({ silent: true }); console.log("capa pronta");

const refaz = String(o.refazer).split(",").filter(Boolean).map(Number), blocos = Array.from({ length: Math.ceil(dur / o.bloco) }, (_, i) => ({ i, a: i * o.bloco, b: Math.min(dur, (i + 1) * o.bloco) - 1, arq: path.join(tmp, `${String(i).padStart(2, "0")}.mp4`) }));
const fila = blocos.filter((q) => refaz.includes(q.i) || !fs.existsSync(q.arq)); console.log(`${dur} quadros, ${fila.length} blocos a fazer`);
// o operário é o mesmo de videos.mjs; se parar de responder por um minuto, só aquele bloco é refeito
const operario = () => new Promise((ok, nao) => {
  const w = fork(path.join(RAIZ, "ferramentas/render/videos.mjs"), [], { stdio: "inherit", detached: true }), mata = () => { try { process.kill(-w.pid, "SIGKILL"); } catch { /* já saiu */ } }; let atual = null, visto = Date.now();
  const vigia = setInterval(() => { if (atual && Date.now() - visto > 60000) { console.log("refazendo bloco", atual.i); fila.unshift(atual); atual = null; clearInterval(vigia); w.removeAllListeners("exit"); mata(); operario().then(ok, nao); } }, 5000);
  w.on("message", (m) => {
    visto = Date.now(); if (m.vivo) return;
    if (m.erro) { console.error(m.erro); clearInterval(vigia); mata(); nao(new Error("operário falhou")); return; }
    if (m.pronto) console.log("bloco", atual.i, min());
    atual = fila.shift() ?? null; if (atual) w.send({ id: "Daniel-Videos", a: atual.a, b: atual.b, arq: atual.arq, url, inputProps }); else w.send({ fim: true });
  });
  w.on("exit", (c) => { clearInterval(vigia); if (c) nao(new Error(`operário saiu com ${c}`)); else ok(); });
});
await Promise.all(Array.from({ length: Math.min(o.processos, fila.length) }, operario));

const ff = (a) => execFileSync("ffmpeg", ["-v", "error", "-y", ...a], { stdio: "inherit", cwd: tmp }), som = path.join(RAIZ, "public/audio/daniel-master.flac"), entra = blocos.flatMap((q) => ["-i", q.arq]), n = blocos.length;
const cor = ["-pix_fmt", "yuv420p", "-colorspace", "bt709", "-color_primaries", "bt709", "-color_trc", "bt709", "-color_range", "tv"], junta = (fim) => ["-filter_complex", `${blocos.map((_, i) => `[${i}:v]`).join("")}concat=n=${n}:v=1:a=0,setpts=N/60/TB${fim}[v]`, "-map", "[v]"];
const audio = (taxa) => ["-map", `${n}:a:0`, "-c:a", "aac", "-b:a", taxa, "-ar", "48000", "-t", String(dur / 60), "-movflags", "+faststart", "-metadata", "title=Daniel Castagna | Vídeos de anúncio"];
const duas = (nome, fim, video, som_) => { ff([...entra, ...junta(fim), ...video, "-pass", "1", "-passlogfile", nome, "-an", "-f", "null", "/dev/null"]); ff([...entra, "-i", som, ...junta(fim), ...video, "-pass", "2", "-passlogfile", nome, ...audio(som_), path.join(saida, `${nome}.mp4`)]); console.log(nome, `${(fs.statSync(path.join(saida, `${nome}.mp4`)).size / 1e6).toFixed(1)} MB`, min()); };
duas("Daniel_Castagna_Instagram", "", ["-c:v", "libx264", "-preset", "medium", "-profile:v", "high", "-level:v", "4.2", "-r", "60", "-g", "120", "-bf", "2", ...cor, "-b:v", "16M", "-minrate", "15M", "-maxrate", "25M", "-bufsize", "30M"], "320k");
duas("Daniel_Castagna_WhatsApp", ",fps=30", ["-c:v", "libx264", "-preset", "slow", "-profile:v", "high", "-level:v", "4.1", "-g", "60", ...cor, "-b:v", "4900k", "-maxrate", "8M", "-bufsize", "12M"], "160k");
process.exit(0);
