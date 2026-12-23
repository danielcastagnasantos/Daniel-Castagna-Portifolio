import { bundle } from "@remotion/bundler";
import path from "node:path";
import { fileURLToPath } from "node:url";

export const RAIZ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
/**
 * Navegador e modo gráfico.
 * Com placa de vídeo não é preciso configurar nada. Em servidor sem GPU (Mesa/llvmpipe):
 *   TB_GL=angle-egl EGL_PLATFORM=surfaceless LIBGL_ALWAYS_SOFTWARE=1 GALLIUM_DRIVER=llvmpipe
 */
export const navegador = { browserExecutable: process.env.TB_CHROMIUM || null, chromiumOptions: { gl: process.env.TB_GL || "angle" } };
export const empacotar = () => bundle({ entryPoint: path.join(RAIZ, "src/index.ts"), publicDir: path.join(RAIZ, "public"), symlinkPublicDir: true, onProgress: () => {} });
export const opcoes = (padrao) => {
  const o = { ...padrao };
  for (const a of process.argv.slice(2)) { const [k, v = "true"] = a.replace(/^--/, "").split("="); o[k] = typeof padrao[k] === "number" ? Number(v) : typeof padrao[k] === "boolean" ? v !== "false" : v; }
  return o;
};
