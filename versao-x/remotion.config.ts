import { Config } from "@remotion/cli/config";

// Imagem intermediária em JPEG de alta qualidade (mais rápido que PNG; sem transparência necessária)
Config.setVideoImageFormat("jpeg");
Config.setJpegQuality(95);
Config.setConcurrency(4);
// Em máquinas sem acesso ao download automático do Chrome Headless Shell,
// aponte REMOTION_BROWSER para um executável local.
if (process.env.REMOTION_BROWSER) {
  Config.setBrowserExecutable(process.env.REMOTION_BROWSER);
}
