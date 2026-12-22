// Gera a trilha + efeitos do episódio em public/audio (WAV 48 kHz estéreo).
import fs from "node:fs";
import path from "node:path";
import { Bus, filter, master, toWav } from "../src/audio/dsp";
import { renderSoundtrack } from "../src/episodes/transforme-as-criticas/soundtrack";

const t0 = Date.now();
const { music, sfx, mix } = renderSoundtrack();
const dir = path.resolve("public/audio");
fs.mkdirSync(dir, { recursive: true });
fs.writeFileSync(path.join(dir, "transforme-as-criticas.wav"), toWav(mix));
// versão só com efeitos sonoros (sem música), mesmo tratamento de master da mixagem
const fxOnly = new Bus(sfx.seconds);
fxOnly.addStereo(sfx, 1);
for (const ch of [fxOnly.L, fxOnly.R]) {
  filter(ch, "lp", 9000, 0.6);
  filter(ch, "lp", 14000, 0.5);
}
master(fxOnly, 0.93);
fs.writeFileSync(path.join(dir, "transforme-as-criticas-efeitos.wav"), toWav(fxOnly));
master(music, 0.9);
master(sfx, 0.9);
fs.mkdirSync(path.resolve("audio-stems"), { recursive: true });
fs.writeFileSync(path.resolve("audio-stems/musica.wav"), toWav(music));
fs.writeFileSync(path.resolve("audio-stems/efeitos.wav"), toWav(sfx));
console.log(`áudio gerado em ${((Date.now() - t0) / 1000).toFixed(1)} s`);
