// Bastidor do Versão X — Método VIRA: tempos de narração, seções e legendas.
// Os tempos das palavras vêm do alinhamento devolvido pelo ElevenLabs para
// public/bastidor/narracao.mp3 (tempo dentro do arquivo de narração).

export const FPS = 60;
export const DURATION = 43.5;
export const DURATION_FRAMES = Math.round(DURATION * FPS);

/** Palavras da narração: [texto, início, fim] no arquivo de áudio. */
export const RAW_WORDS: [string, number, number][] = [
  ["Esses", 0, 0.32], ["vídeos", 0.4, 0.64], ["aqui?", 0.72, 1.2], ["Eu", 1.36, 1.44], ["não", 1.467, 1.52],
  ["gravo", 1.6, 1.84], ["nenhum", 1.96, 2.24], ["deles.", 2.32, 2.72], ["O", 2.96, 3.04], ["roteiro", 3.2, 3.52],
  ["sai", 3.6, 3.76], ["de", 3.8, 3.84], ["um", 3.88, 3.92], ["processo", 4.16, 4.44], ["com", 4.48, 4.64],
  ["IA.", 4.72, 5.04], ["Eu", 5.28, 5.36], ["escolho", 5.44, 5.68], ["o", 5.72, 5.76], ["tema,", 5.88, 6.32],
  ["o", 6.36, 6.4], ["resto", 6.48, 6.747], ["é", 6.773, 6.8], ["sistema.", 6.84, 7.48], ["A", 7.6, 7.68],
  ["montagem", 7.76, 8.32], ["é", 8.36, 8.4], ["automatizada.", 8.56, 9.4], ["Legenda,", 9.52, 10.32],
  ["corte,", 10.36, 10.96], ["ritmo...", 11.12, 11.76], ["tudo", 11.84, 12], ["padronizado.", 12.08, 12.88],
  ["Eu", 13.04, 13.12], ["juntei", 13.2, 13.44], ["esse", 13.52, 13.6], ["processo", 13.68, 14.08],
  ["inteiro", 14.24, 14.48], ["num", 14.56, 14.64], ["material:", 14.72, 15.52], ["o", 15.56, 15.6],
  ["Método", 15.68, 16.08], ["VIRA.", 16.16, 16.64], ["Quarenta", 16.8, 17.2], ["páginas,", 17.28, 17.92],
  ["nove", 17.96, 18.16], ["módulos,", 18.32, 18.96], ["vinte", 19, 19.2], ["e", 19.24, 19.28], ["três", 19.36, 19.52],
  ["prompts", 19.6, 20], ["prontos", 20.08, 20.56], ["e", 20.64, 20.68], ["um", 20.72, 20.8], ["plano", 20.88, 21.12],
  ["de", 21.16, 21.2], ["trinta", 21.36, 21.68], ["dias", 21.84, 22.08], ["pra", 22.12, 22.16], ["você", 22.24, 22.48],
  ["montar", 22.6, 22.8], ["o", 22.827, 22.853], ["seu", 22.88, 23.04], ["canal", 23.12, 23.36], ["sem", 23.52, 23.68],
  ["aparecer.", 23.76, 24.36], ["Tá", 24.48, 24.72], ["vinte", 24.76, 24.96], ["e", 25, 25.04], ["sete", 25.12, 25.32],
  ["reais", 25.36, 25.6], ["no", 25.68, 25.76], ["lançamento,", 25.84, 26.48], ["link", 26.6, 26.72], ["na", 26.8, 26.88],
  ["bio.", 27, 27.36], ["Sem", 27.44, 27.6], ["promessa", 27.72, 28], ["de", 28.08, 28.16], ["viralizar.", 28.24, 28.96],
  ["É", 29, 29.04], ["o", 29.08, 29.12], ["processo.", 29.4, 30], ["Quem", 30.027, 30.08], ["executa", 30.16, 30.72],
  ["é", 30.96, 31.04], ["você.", 31.08, 31.68],
];

/**
 * Frases da narração reposicionadas no vídeo, uma por seção do roteiro.
 * src: trecho do arquivo de narração; at: instante do vídeo onde começa.
 */
export const PHRASES = [
  { w0: 0, w1: 7, src: [0, 2.84], at: 0.25 },
  { w0: 8, w1: 23, src: [2.84, 7.54], at: 4.3 - 0.12 },
  { w0: 24, w1: 32, src: [7.54, 12.96], at: 10.3 - 0.06 },
  { w0: 33, w1: 42, src: [12.96, 16.72], at: 18.6 - 0.08 },
  { w0: 43, w1: 65, src: [16.72, 24.42], at: 25.8 - 0.08 },
  { w0: 66, w1: 86, src: [24.42, 31.634], at: 34.8 - 0.06 },
] as const;

const phraseOf = (i: number) => PHRASES.find((p) => i >= p.w0 && i <= p.w1)!;
/** Instante de vídeo de um tempo do arquivo de narração, dentro da frase da palavra i. */
const toVideo = (i: number, s: number) => {
  const p = phraseOf(i);
  return p.at + (s - p.src[0]);
};

export type Word = { i: number; text: string; t0: number; t1: number };
export const WORDS: Word[] = RAW_WORDS.map(([text, a, b], i) => ({ i, text, t0: toVideo(i, a), t1: toVideo(i, b) }));
/** instante (vídeo) em que a palavra i começa */
export const wt = (i: number) => WORDS[i].t0;
export const wend = (i: number) => WORDS[i].t1;

// ------------------------------------------------------------- legendas ---
// Cada linha agrupa palavras faladas; "show" troca a grafia (números, preço)
// sem mudar o que é dito.
export type CapToken = { text: string; t0: number; t1: number };
export type CapLine = { t0: number; t1: number; tokens: CapToken[] };

const LINES: [number, number][] = [
  [0, 2], [3, 7], [8, 10], [11, 15], [16, 19], [20, 23], [24, 27], [28, 30], [31, 32],
  [33, 37], [38, 39], [40, 42], [43, 46], [47, 51], [52, 57], [58, 63], [64, 65],
  [66, 72], [73, 75], [76, 79], [80, 82], [83, 86],
];
/** grafias especiais: [primeira palavra, última palavra, texto] */
const SHOW: [number, number, string][] = [
  [43, 43, "40"],
  [45, 45, "9"],
  [47, 49, "23"],
  [56, 56, "30"],
  [67, 70, "R$ 27"],
  [30, 30, "ritmo…"],
];

export const CAPTIONS: CapLine[] = LINES.map(([a, b], li) => {
  const tokens: CapToken[] = [];
  for (let i = a; i <= b; i++) {
    const sp = SHOW.find(([s]) => s === i);
    if (sp) {
      tokens.push({ text: sp[2], t0: wt(sp[0]), t1: wend(sp[1]) });
      i = sp[1];
      continue;
    }
    tokens.push({ text: WORDS[i].text, t0: wt(i), t1: wend(i) });
  }
  const next = LINES[li + 1];
  const t0 = wt(a) - 0.05;
  // a linha fica até a próxima começar (no máximo 0,9 s depois da última palavra)
  const t1 = Math.min(next ? wt(next[0]) - 0.05 : DURATION, wend(b) + 0.9);
  return { t0, t1, tokens };
});

// ---------------------------------------------------------------- seções ---
export const S = {
  hook: 0,
  freeze: 3.0,
  roteiro: 4.0,
  montagem: 10.0,
  material: 18.0,
  capaIn: wt(40) - 0.35, // "o Método VIRA"
  paginas: 25.4,
  oferta: 34.2,
  end: DURATION,
};

/** trecho do episódio exibido em cada seção (tempo do episódio) */
export const EP = {
  hookStart: 16.85, // explosão dourada cai em ~0,4 s do vídeo
  montagemStart: 1.0,
  phoneStart: 21.0,
  finalStill: 27.95,
};
