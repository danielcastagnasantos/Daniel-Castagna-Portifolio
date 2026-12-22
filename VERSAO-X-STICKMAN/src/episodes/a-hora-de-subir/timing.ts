// Mesma narração do corte anterior; os tempos vivem em um lugar só.
export * from "../voce-tem-que-subir/timing";
import { DURATION, WORDS, wend, wt } from "../voce-tem-que-subir/timing";

/** [primeira, última palavra] de cada linha de legenda */
const LINES = [[0, 2], [3, 4], [5, 8], [9, 11], [12, 15], [16, 19], [20, 21], [22, 23], [24, 27], [28, 30], [31, 33], [34, 35], [36, 39], [40, 41], [42, 45], [46, 48], [49, 52], [53, 56], [57, 59], [60, 62], [63, 63], [64, 66], [67, 69], [70, 72], [73, 77], [78, 80], [81, 83], [84, 87], [88, 92], [93, 93], [94, 95], [96, 100]];
export const LEGENDA = LINES.map(([a, b], i) => ({ t0: wt(a) - 0.05, t1: Math.min(i + 1 < LINES.length ? wt(LINES[i + 1][0]) - 0.05 : DURATION, wend(b) + 0.8), big: a === b, tokens: WORDS.slice(a, b + 1) }));
