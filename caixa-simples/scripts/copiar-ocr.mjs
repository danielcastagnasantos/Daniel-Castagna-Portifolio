// Copia o leitor de texto (OCR) para public/ocr, para o app NÃO depender de nenhum site externo.
// Roda sozinho antes do `dev` e do `build` (veja package.json). Os arquivos copiados não vão para o Git.
import { copyFileSync, existsSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { createRequire } from "node:module";

const raiz = join(dirname(fileURLToPath(import.meta.url)), "..");
const require = createRequire(join(raiz, "package.json"));
const pasta = (pacote) => dirname(require.resolve(`${pacote}/package.json`));
const destino = join(raiz, "public", "ocr");
mkdirSync(join(destino, "lang"), { recursive: true });

const arquivos = [
  [join(pasta("tesseract.js"), "dist", "worker.min.js"), "worker.min.js"],
  ...["tesseract-core-lstm.wasm.js", "tesseract-core-simd-lstm.wasm.js", "tesseract-core-relaxedsimd-lstm.wasm.js"]
    .map((f) => [join(pasta("tesseract.js-core"), f), f]),
  [join(pasta("@tesseract.js-data/por"), "4.0.0_best_int", "por.traineddata.gz"), join("lang", "por.traineddata.gz")],
];
for (const [de, para] of arquivos) {
  if (!existsSync(de)) throw new Error(`Arquivo do OCR não encontrado: ${de}`);
  copyFileSync(de, join(destino, para));
}
console.log(`OCR copiado para public/ocr (${arquivos.length} arquivos)`);
