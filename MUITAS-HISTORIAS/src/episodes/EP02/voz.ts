import env from './envelope.json';
/** abertura da boca 0..1 a partir da própria narração */
export const boca = (T: number, a: number, b: number) => (T < a || T > b ? 0 : (env as number[])[Math.round(T * 60)] ?? 0);
