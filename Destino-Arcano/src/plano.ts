// O que todo episódio usa para montar planos: envelope da voz, ator ancorado e poses recorrentes.
import {camera} from './cenarios/camera';
import type {AtorP} from './mundo';
import type {Luz} from './rig/Boneco';
import type {Pose, V} from './rig/base';
import {clamp, lerp} from './rig/base';
/** tempo global, 0..1 dentro do plano, segundos desde o corte */
export type P = {t: number; u: number; d: number};
/** abertura da boca acompanhando a voz: média de três quadros do envelope */
export const fazEnv = (env: number[]) => (t: number) => { const f = Math.round(t * 60); return ((env[f] ?? 0) + (env[f - 1] ?? 0) + (env[f + 1] ?? 0)) / 3; };
export const ator = (id: AtorP['id'], t: number, pose: Pose, em: [number, number, number], cam: string, o: Partial<AtorP> = {}): AtorP => ({id, t, pose, em, cam: camera(cam), ...o});
/** câmera neutra para planos fechados: em[1] sobe o ator, em[2] é a distância */
export const PERTO = {cam: [0, 1.3, 0], alvo: [0, 1.3, 5], fov: 44};
export const ASSUSTA: Partial<Pose> = {olho: 1.25, sob: 16, sobY: .9, boca: 'o', suor: 1};
export const TELA = {mixBlendMode: 'screen' as const};
/** enquadramento [dx, dy, zoom] que põe o ponto g na coluna 540 e na linha y sem mostrar a borda do cenário */
export const alvo = (g: V, z: number, y: number): [number, number, number] => [clamp(540 - z * g[0], 1080 - 1080 * z, 0), clamp(y - z * g[1], 1920 - 1920 * z, 0), z];
export const entre = (a: [number, number, number], b: [number, number, number], u: number): [number, number, number] => [lerp(a[0], b[0], u), lerp(a[1], b[1], u), lerp(a[2], b[2], u)];
const canal = (h: string) => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
/** passa de uma luz para outra sem salto de cor */
export const misturaLuz = (a: Luz, b: Luz, u: number): Luz => { const p = canal(a.rim), q = canal(b.rim); return {amb: [0, 1, 2].map(i => lerp(a.amb[i], b.amb[i], u)) as [number, number, number], rim: '#' + p.map((v, i) => Math.round(lerp(v, q[i], u)).toString(16).padStart(2, '0')).join(''), lado: u < .5 ? a.lado : b.lado, sombra: lerp(a.sombra ?? .5, b.sombra ?? .5, u), forca: lerp(a.forca ?? 1, b.forca ?? 1, u)}; };
