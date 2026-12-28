// Palco do episódio: fundo assado, câmera, tochas acesas, atores com luz e sombra ancorados em metros.
import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {Cam, camera, projeta, ALT, LARG} from './cenarios/camera';
import {Boneco, DefsRig, Esq, Luz, Vista, esqueleto} from './rig/Boneco';
import {Pose, V, add, clamp, lerp, n2, passo, rot} from './rig/base';
import {ELENCO, EscudoIvo, Id} from './personagens/elenco';
import {DefsFx, Fogo, Poeira} from './fx/efeitos';
export const LUZ = {
  salao: {amb: [.80, .70, .66], rim: '#ffb765', sombra: .58, forca: .9} as Luz,
  claro: {amb: [.96, .86, .78], rim: '#ffc883', sombra: .45, forca: .9} as Luz,
  cerimonia: {amb: [1.04, .92, .78], rim: '#ffe0a0', sombra: .36, forca: .9} as Luz,
  fundo: {amb: [.60, .48, .44], rim: '#d98a48', sombra: .5, forca: .7} as Luz,
  passagem: {amb: [.70, .74, .92], rim: '#8fd0ff', sombra: .55, forca: 1, lado: -1} as Luz,
  violeta: {amb: [.80, .76, .80], rim: '#b98aff', sombra: .58, forca: 1} as Luz,
  quarto: {amb: [1.0, .90, .80], rim: '#ffbe78', sombra: .42, forca: .85} as Luz,
  vortice: {amb: [.86, .74, 1.0], rim: '#e6c4ff', sombra: .45, forca: 1} as Luz,
  tunel: {amb: [.72, .78, .98], rim: '#7cc4ff', sombra: .5, forca: .95} as Luz,
  brasa: {amb: [1.0, .74, .58], rim: '#ffb04a', sombra: .46, forca: 1} as Luz,
  patio: {amb: [.84, .86, 1.02], rim: '#ffc27a', sombra: .5, forca: .95} as Luz,
  luar: {amb: [.70, .78, 1.06], rim: '#b4d2ff', sombra: .55, forca: .95, lado: -1} as Luz,
  fogueira: {amb: [1.08, .84, .66], rim: '#ffb43a', sombra: .5, forca: 1.1} as Luz,
  cripta: {amb: [.30, .34, .62], rim: '#5a78d8', sombra: .7, forca: .7} as Luz,
};
export type AtorP = {id: Id; pose: Pose; t: number; em: [number, number, number]; cam: Cam; espelha?: boolean; luz?: Luz; sem?: number; marca?: number; vista?: Vista; extra?: Record<string, number>; sol?: number; brilho?: number; sombra?: number; filtro?: boolean; escala?: number};
/** transforma ponto do esqueleto em pixel da tela */
export function ancora(a: Pick<AtorP, 'id' | 'pose' | 'em' | 'cam' | 'espelha' | 'vista' | 'escala'>) { const f = ELENCO[a.id], q = projeta(a.cam, a.em), k = q.m * f.altura / 1000 * (a.escala ?? 1); const e = esqueleto(a.pose, a.vista, f.largura ?? 1); const px = (v: V): V => [q.x + v[0] * k * (a.espelha ? -1 : 1), q.y + v[1] * k];
  return {k, e, px, topo: px(add(e.cab, rot([0, -250], e.angCab))), olhos: px(add(e.cab, rot([20, -92], e.angCab))), maoN: px(e.mN), maoL: px(e.mL), peito: px(add(e.quadril, rot([0, -130], a.pose.lean)))}; }
export const Ator: React.FC<AtorP> = p => { const f = ELENCO[p.id]; const q = projeta(p.cam, p.em), k = q.m * f.altura / 1000 * (p.escala ?? 1); const id = 'f' + React.useId().replace(/[^a-zA-Z0-9]/g, ''); const luz = p.luz ?? LUZ.salao;
  const c = <><Boneco f={f} p={p.pose} t={p.t} x={q.x} y={q.y} k={k} espelha={p.espelha} sem={p.sem} marca={p.marca} vista={p.vista} extra={p.extra} sombra={p.sombra} />{p.id === 'ivo' && !p.extra?.semEscudo && p.vista !== 'costas' && <g transform={`translate(${n2(q.x)} ${n2(q.y)}) scale(${p.espelha ? -k : k} ${k})`}><EscudoIvo p={p.pose} e={esqueleto(p.pose, p.vista, f.largura) as Esq} sol={p.sol} brilho={p.brilho} /></g>}</>;
  return p.filtro === false ? c : <g><DefsRig id={id} luz={luz} k={Math.max(.25, k)} /><g filter={`url(#${id})`}>{c}</g></g>; };
export type Mov = {zoom?: [number, number]; pan?: [V, V]; foco?: V; treme?: number; giro?: number};
/** imagem do cenário dentro do SVG, com espera de carregamento do Remotion */
export const Fundo: React.FC<{nome: string; ext?: string; x?: number; y?: number; w?: number; h?: number; estilo?: React.CSSProperties}> = ({nome, ext = 'jpg', x = 0, y = 0, w = LARG, h = ALT, estilo}) => <foreignObject x={x} y={y} width={w} height={h}><Img src={staticFile(`cenarios/${nome}.${ext}`)} style={{width: w, height: h, display: 'block', ...estilo}} /></foreignObject>;
/** Um plano. u = 0..1 dentro do plano. Treme é a amplitude em px. */
export const Palco: React.FC<{fundo: string; t: number; u: number; mov?: Mov; tochas?: boolean; escuro?: number; tom?: string; tomOp?: number; poeira?: boolean; limpo?: boolean; corPoeira?: string; children?: React.ReactNode; frente?: React.ReactNode; sobreFundo?: React.ReactNode}> = ({fundo, t, u, mov = {}, tochas = true, escuro = 0, tom, tomOp = .2, poeira = true, limpo, corPoeira, children, frente, sobreFundo}) => {
  const c = camera(fundo); const e = passo(u, 0, 1, 'lin'); const z0 = lerp(mov.zoom?.[0] ?? 1, mov.zoom?.[1] ?? 1.04, e), z = z0 + .012 * clamp(1 - (z0 - 1) / .04) /* perto de 1 abre uma folga: o balanço de 3 px não mostra a borda */; const p0 = mov.pan?.[0] ?? [0, 0], p1 = mov.pan?.[1] ?? [0, 0]; const tr = mov.treme ?? 0; const px = lerp(p0[0], p1[0], e) + Math.sin(t * 91) * tr + Math.sin(t * .9) * 3, py = lerp(p0[1], p1[1], e) + Math.cos(t * 77) * tr + Math.cos(t * .7) * 3; const f = mov.foco ?? [540, 900];
  const m = `translate(${n2(f[0] + px)} ${n2(f[1] + py)}) scale(${z.toFixed(5)}) rotate(${mov.giro ?? 0}) translate(${-f[0]} ${-f[1]})`;
  const luzes: React.ReactNode[] = []; if (tochas && !c.cena) for (let k = 3; k >= 0; k--) for (const s of [-1, 1]) { const w = [s * 2.23, 2.12, 1.6 + 3.4 * (k - 1)]; const q = projeta(c, w); if (q.z > .5 && q.x > -300 && q.x < 1380) luzes.push(<Fogo key={k + '' + s} x={q.x} y={q.y} k={q.m * .34} t={t} s={k * 2 + s} brilho={.8} />); }
  if (tochas && c.cena === 'tunel') { const v: {q: ReturnType<typeof projeta>; k: number}[] = []; for (let k = 0; k < 7; k++) for (const s of [-1, 1]) { if (c.cam[0] > 1.5 && s > 0) continue; const q = projeta(c, [s * 1.24, 1.57, 3.6 - 2 * k]); if (q.z > .45 && q.x > -260 && q.x < 1340) v.push({q, k: k * 2 + s}); }
    luzes.push(<g key="tunel" style={c.desfoque ? {filter: `blur(${c.desfoque}px)`} : undefined}>{v.sort((a, b) => b.q.z - a.q.z).map(({q, k}) => <Fogo key={k} x={q.x} y={q.y} k={q.m * .30} t={t} s={k} brilho={.75} cores={['#2b63f2', '#5cb8ff', '#ecfaff']} halo="gAzul" borda="#10245c" brasa="#a8dcff" />)}</g>); }
  if (tochas && c.cena === 'patio') { const v = [[-1.22, 4.52, 10.74, .42], [1.22, 4.52, 10.74, .42], [-1.80, 1.60, 6.6, .62], [1.80, 1.60, 6.6, .62], [-1.95, 1.60, 2.0, .62], [1.95, 1.60, 2.0, .62], [-1.72, 2.39, -4.78, .42], [1.72, 2.39, -4.78, .42]].map(([x, y, w, k], i) => ({q: projeta(c, [x, y, w]), k, i})).filter(({q}) => q.z > .5 && q.x > -300 && q.x < 1380).sort((a, b) => b.q.z - a.q.z);
    luzes.push(<g key="patio" style={c.desfoque ? {filter: `blur(${c.desfoque}px)`} : undefined}>{v.map(({q, k, i}) => <Fogo key={i} x={q.x} y={q.y} k={q.m * k} t={t} s={i * 3} brilho={.7} />)}</g>); }
  return <AbsoluteFill style={{background: '#0a0706', overflow: 'hidden'}}><svg width={LARG} height={ALT} viewBox={`0 0 ${LARG} ${ALT}`} style={{position: 'absolute', isolation: 'isolate'}}><DefsFx /><defs><radialGradient id="vinheta" cx=".5" cy=".46" r=".75"><stop offset=".45" stopColor="#060304" stopOpacity="0" /><stop offset="1" stopColor="#060304" stopOpacity=".86" /></radialGradient><linearGradient id="pe" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#050304" stopOpacity="0" /><stop offset="1" stopColor="#050304" stopOpacity=".72" /></linearGradient></defs>
    <g transform={m}><Fundo nome={fundo} />{escuro > 0 && <rect x={-60} y={-60} width={1200} height={2040} fill="#050309" opacity={escuro} />}{luzes}{sobreFundo}{children}</g>
    {tom && <rect width={LARG} height={ALT} fill={tom} opacity={tomOp} style={{mixBlendMode: 'soft-light'}} />}{poeira && <Poeira t={t} cor={corPoeira} />}
    <rect width={LARG} height={ALT} fill="url(#vinheta)" opacity={limpo ? .6 : 1} />{!limpo && <rect y={1250} width={LARG} height={670} fill="url(#pe)" />}{frente}</svg></AbsoluteFill>; };
/** redesenha o parapeito da sacada por cima de quem está atrás dele (cenário do pátio, porta 0 ou 1) */
export const Parapeito: React.FC<{fundo: string}> = ({fundo}) => { const c = camera(fundo), id = 'pp' + fundo; const v = [[-1.68, 3.75, 9.12], [1.68, 3.75, 9.12], [1.68, 2.72, 9.12], [-1.68, 2.72, 9.12]].map(p => { const q = projeta(c, p); return `${n2(q.x)} ${n2(q.y)}`; }); return <g><clipPath id={id}><path d={`M${v.join('L')}Z`} /></clipPath><g clipPath={`url(#${id})`}><Fundo nome={fundo} /></g></g>; };
