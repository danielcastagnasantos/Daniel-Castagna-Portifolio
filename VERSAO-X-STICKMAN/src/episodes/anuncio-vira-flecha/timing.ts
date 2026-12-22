// Anúncio do Método VIRA — "A flecha": tempos da narração, legendas e cenas.
// Tempos das palavras: alinhamento devolvido pelo ElevenLabs para
// public/flecha/narracao.mp3 (deslocado por NARR_AT no vídeo).

export const FPS = 60;
export const NARR_AT = 0.35;
export const DURATION = 37.8;
export const DURATION_FRAMES = Math.round(DURATION * FPS);

const RAW: [string, number, number][] = [
  ["Uma", 0, 0.16], ["flecha", 0.32, 0.72], ["só", 0.8, 0.96], ["voa", 1.04, 1.28], ["longe", 1.44, 1.68],
  ["depois", 1.8, 2.08], ["de", 2.16, 2.24], ["ser", 2.32, 2.4], ["puxada", 2.48, 2.8], ["pra", 2.88, 2.96],
  ["trás.", 3.04, 3.72], ["E", 3.92, 4], ["você?", 4.04, 4.6], ["Tá", 4.8, 4.96], ["sendo", 5.04, 5.16],
  ["puxado", 5.2, 5.52], ["pra", 5.6, 5.68], ["trás", 5.76, 6], ["faz", 6.04, 6.32], ["quanto", 6.36, 6.64],
  ["tempo?", 6.8, 7.32], ["Todo", 7.6, 7.84], ["mês", 7.92, 8.16], ["você", 8.24, 8.4], ["diz:", 8.48, 9.04],
  ["esse", 9.2, 9.52], ["mês", 9.6, 9.84], ["eu", 9.92, 10], ["começo", 10.16, 10.4], ["o", 10.44, 10.48],
  ["canal.", 10.56, 11.08], ["E", 11.28, 11.36], ["os", 11.44, 11.52], ["meses", 11.6, 11.84],
  ["passaram.", 12, 12.56], ["O", 12.72, 12.8], ["roteiro", 12.96, 13.28], ["que", 13.32, 13.36],
  ["ficou", 13.44, 13.6], ["no", 13.68, 13.76], ["rascunho.", 13.867, 14.4], ["A", 14.64, 14.72],
  ["ideia", 14.88, 15.12], ["que", 15.2, 15.28], ["você", 15.32, 15.52], ["contou", 15.64, 15.84],
  ["pra", 15.92, 16], ["todo", 16.16, 16.4], ["mundo.", 16.48, 16.96], ["E", 17.12, 17.2], ["a", 17.24, 17.28],
  ["vergonha", 17.36, 17.84], ["de", 17.92, 18], ["aparecer", 18.04, 18.4], ["na", 18.48, 18.64],
  ["câmera...", 18.72, 19.6], ["segurando", 19.72, 20.16], ["tudo.", 20.4, 21], ["Chega", 21.28, 21.6],
  ["de", 21.64, 21.68], ["esperar", 21.8, 22], ["o", 22.04, 22.08], ["momento", 22.24, 22.48],
  ["certo.", 22.64, 23], ["O", 23.12, 23.16], ["recuo", 23.2, 23.68], ["já", 23.76, 23.92],
  ["aconteceu.", 24.04, 24.64], ["Agora", 24.88, 25.52], ["é", 25.56, 25.6], ["hora", 25.68, 25.84],
  ["de", 25.92, 26], ["soltar.", 26.08, 26.72], ["O", 26.88, 26.96], ["Método", 27.04, 27.36],
  ["VIRA", 27.44, 27.68], ["te", 27.76, 27.84], ["mostra", 27.92, 28.16], ["o", 28.2, 28.24],
  ["processo", 28.48, 28.8], ["pra", 28.88, 28.96], ["montar", 29.08, 29.28], ["o", 29.32, 29.36],
  ["seu", 29.4, 29.52], ["canal", 29.6, 29.84], ["com", 29.92, 30.08], ["IA,", 30.16, 30.64],
  ["sem", 30.72, 30.88], ["aparecer.", 30.96, 31.6], ["Link", 31.76, 31.92], ["na", 32, 32.08],
  ["bio.", 32.16, 32.52], ["É", 32.64, 32.72], ["a", 32.8, 32.88], ["sua", 32.96, 33.2], ["vez", 33.28, 33.52],
  ["de", 33.6, 33.68], ["soltar", 33.76, 34], ["a", 34.04, 34.08], ["flecha.", 34.16, 34.8],
];

export type Word = { text: string; t0: number; t1: number };
export const WORDS: Word[] = RAW.map(([text, a, b]) => ({ text, t0: a + NARR_AT, t1: b + NARR_AT }));
export const wt = (i: number) => WORDS[i].t0;
export const wend = (i: number) => WORDS[i].t1;

// ------------------------------------------------------------- legendas ---
const LINES: [number, number][] = [
  [0, 1], [2, 4], [5, 8], [9, 10],
  [11, 12],
  [13, 15], [16, 17], [18, 20],
  [21, 24], [25, 26], [27, 30],
  [31, 33], [34, 34],
  [35, 36], [37, 40],
  [41, 42], [43, 45], [46, 48],
  [49, 51], [52, 55], [56, 57],
  [58, 60], [61, 63],
  [64, 65], [66, 67],
  [68, 70], [71, 72],
  [73, 75], [76, 79], [80, 84], [85, 86], [87, 88],
  [89, 91],
  [92, 95], [96, 99],
];
/** palavras destacadas em verde-limão */
const ACCENT = new Set([1, 4, 10, 12, 17, 20, 30, 34, 40, 47, 48, 55, 57, 58, 63, 65, 72, 74, 75, 79, 86, 88, 89, 90, 91, 95, 97, 99]);

export type CapToken = { text: string; t0: number; t1: number; accent: boolean };
export type CapLine = { t0: number; t1: number; tokens: CapToken[]; big?: boolean };

export const CAPTIONS: CapLine[] = LINES.map(([a, b], li) => {
  const tokens: CapToken[] = [];
  for (let i = a; i <= b; i++) tokens.push({ text: WORDS[i].text, t0: wt(i), t1: wend(i), accent: ACCENT.has(i) });
  const next = LINES[li + 1];
  const t0 = wt(a) - 0.06;
  const t1 = Math.min(next ? wt(next[0]) - 0.06 : DURATION, wend(b) + 0.8);
  return { t0, t1, tokens, big: a === 11 };
});

// ---------------------------------------------------------------- cenas ---
export const S = {
  bow: 0,
  release: wend(10) - 0.12,
  voce: wt(11) - 0.06,
  pulled: wt(13) - 0.08,
  months: wt(21) - 0.1,
  passaram: wt(34),
  draft: wt(35) - 0.1,
  idea: wt(41) - 0.1,
  camera: wt(49) - 0.1,
  hold: wt(56),
  chega: wt(58) - 0.05,
  launch: wt(64) - 0.1,
  soltar: wt(72),
  cta: wt(73) - 0.1,
  link: wt(89) - 0.05,
  arrow: wt(97),
  end: DURATION,
};
