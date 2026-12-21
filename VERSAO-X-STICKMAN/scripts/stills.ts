// Renderiza quadros específicos (para revisão visual) com um único bundle.
// Uso: tsx scripts/stills.ts <pasta-saida> <t1> <t2> ...   (tempos em segundos)
import { bundle } from "@remotion/bundler";
import { renderStill, selectComposition, ensureBrowser } from "@remotion/renderer";
import path from "node:path";
import fs from "node:fs";

const [, , outDir, ...rest] = process.argv;
const compId = rest[0] && !/^[\d.]+$/.test(rest[0]) ? rest.shift()! : "TransformeAsCriticas";
const times = rest;
const BROWSER = process.env.REMOTION_BROWSER;

(async () => {
  fs.mkdirSync(outDir, { recursive: true });
  if (!BROWSER) await ensureBrowser();
  const serveUrl = await bundle({ entryPoint: path.resolve("src/index.ts") });
  const inputProps = { withAudio: false };
  const composition = await selectComposition({ serveUrl, id: compId, inputProps, browserExecutable: BROWSER });
  for (const ts of times) {
    const frame = Math.min(composition.durationInFrames - 1, Math.round(parseFloat(ts) * 60));
    const output = path.join(outDir, `t_${parseFloat(ts).toFixed(2).padStart(6, "0")}.png`);
    await renderStill({ composition, serveUrl, output, frame, inputProps, browserExecutable: BROWSER, scale: 0.5 });
    console.log("ok", ts, output);
  }
})();
