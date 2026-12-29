// Assinatura sonora da série: dado na mesa, quatro notas de sino e a batida. Uso: node scripts/assinatura.mjs
// Fontes no flow da série (config/audio.json › assinatura). O resultado fica em fontes-audio/serie/, fora do git como os outros efeitos; rode de novo se faltar.
import fs from 'node:fs'; import path from 'node:path'; import {RAIZ, roda} from './comum.mjs';
const f = n => path.join(RAIZ, 'fontes-audio', n), S = path.join(RAIZ, 'fontes-audio/serie'); fs.mkdirSync(S, {recursive: true});
// o sino original toca dó6; cada nota é ele mesmo mais lento ou mais rápido. lá, mi, dó, sol sustenido: sobe e termina em pergunta
const notas = [[-3, .40, .8], [4, .60, .75], [0, .80, .8], [8, 1.04, 1]];
roda('ffmpeg', ['-y', '-v', 'error', '-i', f('ep02/dado.mp3'), '-i', f('ep03/sino.mp3'), '-i', f('ep02/selo.mp3'), '-filter_complex',
  `[0:a]aresample=48000,atrim=0:0.62,afade=t=out:st=0.42:d=0.2,volume=0.8[d];[1:a]aresample=48000,atrim=0.26:2.4,asetpts=PTS-STARTPTS,afade=t=in:d=0.004,highpass=f=300,asplit=${notas.length}${notas.map((_, i) => `[s${i}]`).join('')};`
  + notas.map(([n, t, v], i) => `[s${i}]asetrate=${Math.round(48000 * 2 ** (n / 12))},aresample=48000,volume=${v},aecho=0.8:0.5:90|170:0.22|0.12,adelay=${Math.round(t * 1000)}:all=1[n${i}]`).join(';')
  + `;[2:a]aresample=48000,volume=0.8,adelay=1040:all=1[b];[d]${notas.map((_, i) => `[n${i}]`).join('')}[b]amix=inputs=${notas.length + 2}:normalize=0:duration=longest,atrim=0:3,afade=t=out:st=2.2:d=0.8,loudnorm=I=-16:TP=-1.5,aresample=48000[o]`, '-map', '[o]', '-ac', '2', '-b:a', '256k', path.join(S, 'assinatura.mp3')]);
console.log('fontes-audio/serie/assinatura.mp3');
