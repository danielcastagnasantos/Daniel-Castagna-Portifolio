// O que os planos do EP04 dividem: marcas da fala, a coroa que não sai, a grade que cai, a barreira do portão e as correntes do trono.
import React from 'react';
import T from './tempos.json';
import {Cam, camera, noChao, projeta} from '../../cenarios/camera';
import {Ator, AtorP, ancora} from '../../mundo';
import {PERTO, TELA, ator, fazEnv} from '../../plano';
import {Pose, TINTA, V, add, clamp, lerp, n2, passo, pose, respira, semente} from '../../rig/base';
import {Coroa} from '../../personagens/elenco';
import type {Luz} from '../../rig/Boneco';
import {COND} from '../../ui/fontes';
import {Corrente, NOITE, NaCabeca} from '../ep03/base';
export {JOELHO} from '../ep02/base';
export {Algema, Balao, CAIDA, Casca, Corrente, DEJOELHOS, DOURADA, DefsDor, FRIA, FioDor, Flecha, Impacto, NOCHAO, NOITE, NaCabeca, Raios, SUJO, Vento, abala, palma, palmaL} from '../ep03/base';
/** marcas da fala, em segundos do vídeo */
export const E = T.ev;
export const env = fazEnv(T.env);
/** a pancada na barreira cai entre "ela passou" e "eu, não" */
export const BATE = E.eu - .44;
/** a grade para nas costas do Ivo */
export const TRAVA = E.ivo + .16;
/** do lado de dentro: pedra fria com o sol entrando por trás */
export const DENTRO: Luz = {amb: [.66, .62, .88], rim: '#ffc47a', sombra: .55, forca: 1.1};
/** do lado de fora: sol nascendo */
export const SOL: Luz = {amb: [1.14, .98, .84], rim: '#ffd89a', sombra: .36, forca: 1.2};
/** quem virou morto do próprio exército */
export const MORTO: Luz = {amb: [.50, .50, .74], rim: '#b98aff', sombra: .6, forca: 1.2};

/** ator a `lado` metros do centro (positivo = direita da tela) e `fundo` metros à frente da câmera do cenário */
export const em = (id: AtorP['id'], c: string, t: number, p: Pose, lado: number, fundo: number, o: Partial<AtorP> = {}, s = 0, y = 0): AtorP => ator(id, t, respira(p, t, 1, s), noChao(camera(c), lado, fundo, y), c, {luz: NOITE, ...o});
export const perto = (id: AtorP['id'], t: number, p: Pose, x: number, z: number, y: number, o: Partial<AtorP> = {}, s = 0): AtorP => ator(id, t, respira(p, t, 1, s), [x, y, z], '', {cam: PERTO, luz: NOITE, ...o});
/** câmera neutra de corpo inteiro */
export const INTEIRO: Cam = {cam: [0, 1.15, 0], alvo: [0, 1.15, 5], fov: 44};

/** a coroa presa na cabeça de quem herdou o trono. treme 0..1 = ela resiste */
export const ComCoroa: React.FC<{a: AtorP; t: number; brilho?: number; treme?: number; sobe?: number; giro?: number; op?: number}> = ({a, t, brilho = 0, treme = 0, sobe = 0, giro = 0, op = 1}) => { const q = ancora(a); return <g>{brilho > 0 && <circle cx={q.topo[0]} cy={q.topo[1] + 60 * q.k} r={430 * q.k} fill="url(#brilhoOuro)" opacity={brilho} style={TELA} />}<Ator {...a} /><NaCabeca a={a}><g transform={`translate(${n2(treme * 5 * Math.sin(t * 70))} ${n2(-34 - sobe)}) rotate(${n2(giro + treme * 3 * Math.sin(t * 55))}) scale(1.1)`} opacity={op}><Coroa /></g></NaCabeca></g>; };
/** onde fica a coroa na tela */
export const noTopo = (a: AtorP): V => { const q = ancora(a); return q.px(add(q.e.cab, [0, -190])); };

/** contorno do vão do portão no plano z do mundo */
export const vao = (c: Cam, z = -5, folga = 0): string => { const p = (x: number, y: number) => { const q = projeta(c, [x, y, z]); return `${n2(q.x)} ${n2(q.y)}`; }; const R = 1.15 + folga; const pts = [p(-R, 0), p(-R, 1.65), ...Array.from({length: 17}, (_, i) => { const a = Math.PI - i * Math.PI / 16; return p(Math.cos(a) * R, 1.65 + Math.sin(a) * R); }), p(R, 1.65), p(R, 0)]; return `M${pts.join('L')}Z`; };
/** grade do portão. h = altura da ponta em metros; treme em metros; quebra 0..1 estoura as barras */
export const Grade: React.FC<{c: Cam; t: number; h: number; treme?: number; quebra?: number; uid?: string; z?: number}> = ({c, t, h, treme = 0, quebra = 0, uid = 'gr', z = -5.5}) => { const H = h + treme * Math.sin(t * 62); const P = (x: number, y: number) => projeta(c, [x, y, z]); const m = P(0, 1).m; if (H > 2.9) return null;
  const xs = [-4, -3, -2, -1, 0, 1, 2, 3, 4].map(i => i * .26); const barra = (x: number, i: number) => { const a = P(x, H), b = P(x, H + 2.9), w = .062 * m; const q = quebra, s = semente(i + 4), dir = x < 0 ? -1 : 1; const mv = q > 0 ? `translate(${n2(dir * q * (260 + 520 * s))} ${n2(-q * 420 * s + q * q * 900)}) rotate(${n2(dir * q * (70 + 160 * s))} ${n2(a.x)} ${n2(a.y - 300)})` : undefined; return <g key={'b' + i} transform={mv}><path d={`M${n2(a.x - w / 2)} ${n2(b.y)}V${n2(a.y - w)}L${n2(a.x)} ${n2(a.y + w * .9)}L${n2(a.x + w / 2)} ${n2(a.y - w)}V${n2(b.y)}Z`} fill="#4a4250" stroke={TINTA} strokeWidth={Math.max(3, .014 * m)} strokeLinejoin="round" /><path d={`M${n2(a.x + w * .22)} ${n2(b.y)}V${n2(a.y - w)}`} stroke="#c58a5a" strokeWidth={n2(w * .2)} opacity={.8} /></g>; };
  const trav = [.30, .92, 1.54, 2.16].map((y, i) => { const a = P(-1.2, H + y), b = P(1.2, H + y), w = .058 * m, x0 = Math.min(a.x, b.x), x1 = Math.max(a.x, b.x); return <g key={'t' + i} transform={quebra > 0 ? `translate(${n2((i % 2 ? 1 : -1) * 500 * quebra)} ${n2(-200 * quebra + 900 * quebra * quebra)}) rotate(${n2((i % 2 ? 60 : -50) * quebra)} 540 ${n2(a.y)})` : undefined}><rect x={n2(x0)} y={n2(a.y - w / 2)} width={n2(x1 - x0)} height={n2(w)} fill="#574d5c" stroke={TINTA} strokeWidth={Math.max(3, .014 * m)} /><path d={`M${n2(x0)} ${n2(a.y - w * .22)}H${n2(x1)}`} stroke="#d79a66" strokeWidth={n2(w * .18)} opacity={.7} />{xs.map(x => { const q = P(x, H + y); return <circle key={x} cx={n2(q.x)} cy={n2(q.y)} r={n2(.022 * m)} fill="#8c7a78" stroke={TINTA} strokeWidth={2.5} />; })}</g>; });
  const corpo = <g opacity={1 - passo(quebra, .6, 1)}>{xs.map(barra)}{trav}</g>; return quebra > 0 ? corpo : <g><defs><clipPath id={uid}><path d={vao(c, z)} /></clipPath></defs><g clipPath={`url(#${uid})`}>{corpo}</g></g>; };
/** parede invisível no vão: quase nada até alguém encostar. toques: [instante, x, y] em px */
export const Barreira: React.FC<{c: Cam; t: number; u: number; toques?: [number, number, number][]; z?: number; uid?: string}> = ({c, t, u, toques = [], z = -6.5, uid = 'ba'}) => { if (u <= 0) return null; const d = vao(c, z), f = Math.max(0, ...toques.map(([g]) => t < g ? 0 : Math.exp(-(t - g) * 3))); return <g style={TELA}><defs><clipPath id={uid}><path d={d} /></clipPath></defs><path d={d} fill="#ffcf5a" opacity={n2(u * (.05 + .22 * f))} /><path d={d} fill="none" stroke="#ffe28a" strokeWidth={n2(6 + 12 * f)} opacity={n2(u * (.4 + .6 * f))} />
  <g clipPath={`url(#${uid})`}>{toques.map(([g, x, y], i) => t < g ? null : <g key={i}>{[0, .13, .28].map((o, j) => { const v = (t - g - o) * 1.25; return v <= 0 || v >= 1 ? null : <circle key={j} cx={x} cy={y} r={n2(30 + 620 * Math.sqrt(v))} fill="none" stroke="#fff0b8" strokeWidth={n2(20 * (1 - v))} opacity={n2(u * (1 - v))} />; })}<circle cx={x} cy={y} r={260} fill="url(#brilhoOuro)" opacity={n2(u * Math.exp(-(t - g) * 2.4))} /></g>)}</g></g>; };
/** correntes de ouro que saem da coroa e puxam para dentro do castelo. tens 0..1 estica */
export const Presas: React.FC<{de: V; para: V[]; t: number; u: number; tens?: number; k?: number}> = ({de, para, t, u, tens = .5, k = .7}) => u <= 0 ? null : <g>{para.map((p, i) => { const b: V = [lerp(de[0], p[0], u), lerp(de[1], p[1], u)]; const s = tens * 5 * Math.sin(t * 66 + i * 2); return <g key={i}><path d={`M${n2(de[0])} ${n2(de[1])}L${n2(b[0])} ${n2(b[1])}`} stroke="#ffc244" strokeWidth={70 * k} opacity={.25} style={TELA} /><Corrente a={de} b={[b[0], b[1] + s]} k={k} folga={110 * (1 - tens)} /></g>; })}</g>;
/** olhos de alma acesos por cima de um rosto */
export const OlhosAlma: React.FC<{a: AtorP; u: number; t: number}> = ({a, u, t}) => { if (u <= 0) return null; const q = ancora(a), v = a.pose.vira * 20; return <g opacity={u} style={TELA}>{[-38, 46].map(o => { const p = q.px(add(q.e.cab, [o + v * .6, -92])); return <g key={o}><circle cx={p[0]} cy={p[1]} r={n2(q.k * (74 + 8 * Math.sin(t * 9)))} fill="url(#gVioleta)" /><ellipse cx={p[0]} cy={p[1]} rx={n2(q.k * 21)} ry={n2(q.k * 25)} fill="#f1e2ff" /></g>; })}</g>; };
/** cinzas douradas subindo: alguém que foi embora em paz */
export const Cinzas: React.FC<{x: number; y: number; t: number; op?: number; n?: number; larg?: number; cor?: string}> = ({x, y, t, op = 1, n = 34, larg = 420, cor = '#ffe9b0'}) => op <= 0 ? null : <g opacity={op} style={TELA}>{Array.from({length: n}, (_, i) => { const v = (semente(i + 7) + t * (.16 + .16 * semente(i + 31))) % 1; const px = x + (semente(i + 3) - .5) * larg + Math.sin(v * 6 + i) * 46, py = y - v * 1050; return <g key={i}><circle cx={n2(px)} cy={n2(py)} r={n2(26 * (1 - v * .5))} fill="url(#brilhoOuro)" opacity={n2(.7 * Math.sin(v * Math.PI))} /><circle cx={n2(px)} cy={n2(py)} r={n2(5 + 5 * semente(i))} fill={cor} opacity={n2(Math.sin(v * Math.PI))} /></g>; })}</g>;
/** interrogação que salta ao lado da cabeça */
export const Duvida: React.FC<{x: number; y: number; u: number; t: number; f?: number}> = ({x, y, u, t, f = 190}) => u <= 0 ? null : <text x={x} y={n2(y + 8 * Math.sin(t * 5))} textAnchor="middle" fontFamily={COND} fontWeight={800} fontSize={f * clamp(u)} fill="#fff" stroke="#14060a" strokeWidth={24} strokeLinejoin="round" style={{paintOrder: 'stroke'}} transform={`rotate(${n2(8 + 3 * Math.sin(t * 3))} ${x} ${y})`}>?</text>;
export const TRISTE = pose({vira: .2, olhar: [.3, 0], olho: .95, sob: 30, sobY: 1, boca: 'triste', choro: 1, cab: 3, bN: [12, 26], bL: [14, 26]});
