// "Agora é a hora de subir" — tempos da narração (alinhamento do ElevenLabs), legendas e cenas.
export const FPS = 60;
export const NARR_AT = 0.3;
/** respiro extra depois do "SUBIR!" (o áudio também é partido aqui) */
export const GAP = 1.25;
export const GAP_WORD = 94;
export const DURATION = 41.2;
export const DURATION_FRAMES = Math.round(DURATION * FPS);
/** quadros da abertura renderizada no Blender (public/volta/abertura.mp4) */
export const OPEN_END = 6.46;

const RAW = `Se 0 .16|uma .24 .32|bola .4 .64|de .72 .76|demolição .8 1.44|cair 1.52 1.76|numa 1.84 2|cama 2.08 2.24|elástica 2.32 2.8|que 2.88 2.96|nunca 3.2 3.52|rasga... 3.6 4.56|ela 4.68 4.8|sobe 4.96 5.2|de 5.24 5.28|novo? 5.36 5.96|Mas 6.24 6.4|a 6.44 6.48|pergunta 6.56 6.96|certa 7.04 7.44|é 7.52 7.6|outra: 7.68 8.32|e 8.4 8.48|você? 8.52 8.96|Toda 9.36 9.6|segunda 9.68 10.16|você 10.2 10.48|jurava 10.56 11.04|que 11.12 11.2|ia 11.28 11.36|recomeçar. 11.44 12.08|E 12.32 12.4|as 12.44 12.48|segundas 12.56 13.12|foram 13.2 13.36|passando. 13.44 14|O 14.24 14.32|treino 14.4 14.72|que 14.76 14.8|durou 14.88 15.12|duas 15.28 15.52|semanas. 15.6 16.28|O 16.4 16.44|negócio 16.48 16.96|que 17.04 17.2|nunca 17.28 17.6|saiu 17.68 17.92|do 17.96 18|papel. 18.04 18.52|A 18.64 18.72|viagem 18.8 19.28|que 19.32 19.36|você 19.44 19.6|prometeu 19.68 20.16|pra 20.24 20.32|sua 20.36 20.48|mãe. 20.56 20.8|E 21.04 21.12|você 21.16 21.44|aí... 21.52 22.08|afundado 22.2 22.8|no 22.88 22.96|celular! 23.04 23.64|Chega! 23.84 24.32|Ninguém 24.56 24.96|vai 25.04 25.12|levantar 25.28 25.52|no 25.56 25.6|seu 25.68 25.787|lugar. 25.813 26.16|Lembra 26.48 26.72|da 26.76 26.8|bola? 26.88 27.2|Quanto 27.44 27.68|mais 27.76 28|fundo 28.08 28.32|ela 28.4 28.48|desce, 28.64 29.12|mais 29.2 29.44|força 29.52 29.84|ela 29.92 30|junta 30.08 30.32|pra 30.4 30.48|subir. 30.56 31.04|Você 31.2 31.6|já 31.64 31.76|desceu 31.84 32.08|demais. 32.2 32.72|Agora 32.96 33.52|é 33.6 33.627|a 33.653 33.68|hora 33.76 33.92|de 33.96 34|SUBIR! 34.16 34.76|Comenta 34.96 35.28|aqui: 35.36 35.76|o 35.8 35.84|que 35.92 36|você 36.08 36.32|começa 36.4 36.8|hoje? 36.88 37.52`;
export const WORDS = RAW.split("|").map((s, i) => { const [text, a, b] = s.split(" "); const o = NARR_AT + (i >= GAP_WORD ? GAP : 0); return { text, t0: +a + o, t1: +b + o }; });
export const wt = (i: number) => WORDS[i].t0;
export const wend = (i: number) => WORDS[i].t1;

/** [primeira, última, destaque?] — uma linha curta por vez, como no formato de referência */
const LINES: [number, number, boolean?][] = [
  [0, 2], [3, 4], [5, 6], [7, 8], [9, 11], [12, 13], [14, 15, true],
  [16, 18], [19, 21], [22, 23, true],
  [24, 25], [26, 27], [28, 30, true], [31, 33], [34, 35], [36, 37, true], [38, 41], [42, 43, true], [44, 46], [47, 48],
  [49, 50, true], [51, 53], [54, 56, true], [57, 59], [60, 62, true], [63, 63, true], [64, 66], [67, 69],
  [70, 72], [73, 75], [76, 77, true], [78, 79, true], [80, 81], [82, 83, true], [84, 85], [86, 87], [88, 90], [91, 92], [93, 93, true],
  [94, 95, true], [96, 99], [100, 100, true],
];
export type CapLine = { t0: number; t1: number; text: string; accent: boolean; first: number };
export const CAPTIONS: CapLine[] = LINES.map(([a, b, accent], i) => {
  const n = LINES[i + 1];
  return { t0: wt(a) - 0.04, t1: Math.min(n ? wt(n[0]) - 0.04 : DURATION, wend(b) + (b === GAP_WORD - 1 ? 1.1 : 0.9)), text: WORDS.slice(a, b + 1).map((w) => w.text).join(" "), accent: !!accent, first: a };
});

export const S = {
  black: OPEN_END, monday: wt(24) - 0.1, passing: wt(31) - 0.05, train: wt(36) - 0.08, shop: wt(42) - 0.06, trip: wt(49) - 0.08, phone: wt(57) - 0.08,
  chega: wt(63) - 0.03, ball: wt(70) - 0.08, hit: wt(73) - 0.05, low: wt(84) - 0.12, up: wt(93), end: wt(94) - 0.02,
};
