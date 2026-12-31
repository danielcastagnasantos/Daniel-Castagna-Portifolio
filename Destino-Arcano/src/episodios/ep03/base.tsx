// O que os planos do EP03 dividem: marcas da fala, a vida da Lia que cai a cada golpe, o fio da dor, armas e luzes da noite no pátio.
import React from 'react';
import T from './tempos.json';
import {Ator, AtorP, ancora} from '../../mundo';
import {PERTO, TELA, ator, fazEnv} from '../../plano';
import {Pose, TINTA, V, add, atuar, clamp, ease, lerp, misturaPose, n2, passo, pose, respira, semente} from '../../rig/base';
import {dir} from '../../rig/Boneco';
import type {Luz} from '../../rig/Boneco';
import {Espada} from '../../personagens/elenco';
import {M} from '../../personagens/paleta';
import {Vida} from '../../ui/Ui';
import {COND} from '../../ui/fontes';
import {DEJOELHOS, abala, palma} from '../ep02/base';
export {Algema, Corrente, NaCabeca, Portao} from '../ep02/PlanosDado';
export {Cascalho, DEJOELHOS, Impacto, NOCHAO, Raios, Tonto, Vento, abala, palma, palmaL} from '../ep02/base';
/** marcas da fala, em segundos do vídeo */
export const E = T.ev;
export const env = fazEnv(T.env);
export const NOITE: Luz = {amb: [1.0, .86, .80], rim: '#ffb43a', sombra: .46, forca: 1.05};
/** quem está protegido pelo dado do rei: ouro em volta */
export const DOURADA: Luz = {amb: [1.12, 1.0, .80], rim: '#ffe28a', sombra: .36, forca: 1.35};
export const FRIA: Luz = {amb: [.62, .68, .98], rim: '#9cc6ff', sombra: .55, forca: 1};
export const SUJO = {fuligem: 1, torta: 14};

/** todo golpe no Nilo, na ordem da história, e quanto sobra de vida na Lia. O das doze espadas abre o vídeo */
export const DOZE = E.zero + .10;
export const GOLPES: [number, number][] = [[E.machadada + .38, 66], [E.bate + .56, 48], [E.batiam + .06, 39], [E.batiam + .44, 31], [E.dancavaN - .04, 22], [E.dancavaN + .31, 13], [E.dancavaN + .63, 7], [E.lia + .56, 1]];
export const MACHADO = GOLPES[0][0], TAPA = GOLPES[1][0], ULTIMO = GOLPES[7][0];
export const vidaLia = (t: number) => { let v = t < DOZE ? 100 : 88, r = lerp(100, 88, passo(t, DOZE + .2, DOZE + .6)); if (t > 8 && t < MACHADO) v = r = 88; for (const [g, n] of GOLPES) if (t >= g) { r = lerp(v, n, passo(t, g + .15, g + .5)); v = n; } return {v, r: Math.max(v, r)}; };
/** 0..1: o quanto a Lia está sentindo a última pancada agora */
export const doi = (t: number) => Math.max(0, ...[DOZE, ...GOLPES.map(g => g[0]), E.mim2, E.nela].map(g => t < g ? 0 : Math.exp(-(t - g) * 4.5)));
const DE_PE = pose({vira: -.3, olhar: [-.6, 0], sob: 18, sobY: .5, olho: 1, boca: 'neutra', bN: [16, 40], bL: [18, 30]});
const CURVADA = pose({vira: -.2, olhar: [-.4, .2], sob: 24, sobY: .6, olho: .8, boca: 'dentes', lean: 12, hy: 34, bN: [24, 104], mN: 'plana', bL: [30, 40], pN: [-70, 0, 0], pL: [70, 0, 0], cab: 6});
export const CAIDA = pose({...DEJOELHOS, vira: 0, olhar: [0, .5], sob: 28, sobY: .5, olho: .6, boca: 'triste', lean: 13, bN: [30, 96], mN: 'plana', bL: [14, 14], mL: 'aberta', cab: 13});
export const poseLia = (t: number): Pose => { const {r} = vidaLia(t), d = doi(t); const p = r > 60 ? misturaPose(DE_PE, CURVADA, clamp((90 - r) / 30)) : misturaPose(CURVADA, CAIDA, clamp((52 - r) / 32)); return {...p, saia: 0, lean: p.lean + 13 * d, cab: p.cab - 12 * d, hx: p.hx + 16 * d, olho: d > .3 ? .12 : p.olho, boca: d > .22 ? 'grito' : p.boca, sob: p.sob + 6 * d}; };
/** a Lia no fundo da cena, com a barra que ninguém repara na primeira vez */
export const LiaAoFundo: React.FC<{t: number; em: [number, number, number]; cam?: string; k?: number; espelha?: boolean; luz?: Luz}> = ({t, em, cam, k = .74, espelha, luz = NOITE}) => { const d = doi(t), {v, r} = vidaLia(t); const a = ator('lia', t, respira(poseLia(t), t, 1.2, 3), em, cam ?? '', {...(cam ? {} : {cam: PERTO}), espelha, luz: {...luz, amb: [luz.amb[0] + .5 * d, luz.amb[1] * (1 - .35 * d), luz.amb[2] * (1 - .35 * d)]}, extra: {saia: lerp(1, .62, clamp((40 - r) / 30))}}); const q = ancora(a);
  return <g><circle cx={q.peito[0]} cy={q.peito[1]} r={q.k * 420} fill="url(#dorVerm)" opacity={.9 * d} style={TELA} /><Ator {...a} /><Vida em={[q.topo[0], q.topo[1] - 46 * k]} vida={v} rastro={r} max={100} w={230} k={k} treme={d} /></g>; };
export const DefsDor: React.FC = () => <defs><radialGradient id="dorVerm"><stop offset="0" stopColor="#ff8a7a" stopOpacity=".95" /><stop offset=".4" stopColor="#ff2a1a" stopOpacity=".5" /><stop offset="1" stopColor="#c00808" stopOpacity="0" /></radialGradient></defs>;
/** a dor correndo de quem apanha para quem foi tocado por último */
export const FioDor: React.FC<{a: V; b: V; t: number; u?: number; pulsos?: number[]; w?: number}> = ({a, b, t, u = 1, pulsos = [], w = 1}) => { if (u <= 0) return null; const N = 26, dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy) || 1, nx = -dy / L, ny = dx / L; const p = (v: number): V => { const s = Math.sin(v * Math.PI), o = (Math.sin(v * 11 - t * 8) * 16 + Math.sin(v * 23 + t * 13) * 7) * s * w; return [a[0] + dx * v + nx * o, a[1] + dy * v + ny * o]; }; const d = 'M' + Array.from({length: N + 1}, (_, i) => p(i / N * u).map(n2).join(' ')).join('L');
  return <g fill="none" strokeLinecap="round" strokeLinejoin="round"><path d={d} stroke="#ff2a1a" strokeWidth={46 * w} opacity={.28} style={TELA} /><path d={d} stroke="#2a0406" strokeWidth={17 * w} /><path d={d} stroke="#ff3b2c" strokeWidth={11 * w} /><path d={d} stroke="#ffd0c4" strokeWidth={4 * w} />{pulsos.map((g, i) => { const v = (t - g) / .22; if (v < 0 || v > 1) return null; const q = p(v); return <g key={i}><circle cx={q[0]} cy={q[1]} r={120 * w} fill="url(#dorVerm)" style={TELA} /><circle cx={q[0]} cy={q[1]} r={24 * w} fill="#fff0ea" /></g>; })}</g>; };
/** casca dourada que aparece quando algo bate no Nilo */
export const Casca: React.FC<{x: number; y: number; rx: number; ry: number; t: number; golpes: number[]; base?: number}> = ({x, y, rx, ry, t, golpes, base = .16}) => { const f = Math.max(0, ...golpes.map(g => t < g ? 0 : Math.exp(-(t - g) * 5))); return <g><ellipse cx={x} cy={y} rx={rx * 1.5} ry={ry * 1.4} fill="url(#brilhoOuro)" opacity={base + .5 * f} style={TELA} /><ellipse cx={x} cy={y} rx={rx * (1 + .05 * f)} ry={ry * (1 + .05 * f)} fill="none" stroke="#ffe28a" strokeWidth={5 + 16 * f} opacity={.25 + .7 * f} style={TELA} /><ellipse cx={x} cy={y} rx={rx * (1 + .22 * (1 - f))} ry={ry * (1 + .22 * (1 - f))} fill="none" stroke="#fff6d0" strokeWidth={7 * f} opacity={f} style={TELA} /></g>; };
/** machado do capitão: origem na mão, cabo para +y */
export const Machado: React.FC<{comp?: number}> = ({comp = 330}) => <g stroke={TINTA} strokeLinejoin="round"><rect x={-11} y={-70} width={22} height={comp + 70} rx={9} fill="#7a4a2c" strokeWidth={8} /><path d={`M-4 -60V${comp - 10}`} stroke="#b07a4c" strokeWidth={5} /><path d={`M12 ${comp - 118}Q60 ${comp - 104} 118 ${comp - 176}Q176 ${comp - 60} 118 ${comp + 56}Q60 ${comp - 16} 12 ${comp - 2}Z`} fill={M.aco.l} strokeWidth={9} /><path d={`M100 ${comp - 156}Q160 ${comp - 60} 100 ${comp + 36}Q128 ${comp - 60} 100 ${comp - 156}Z`} fill="#f3f7ff" stroke="none" /><path d={`M-14 ${comp - 104}L-74 ${comp - 60}L-14 ${comp - 16}Z`} fill={M.aco.b} strokeWidth={8} /><rect x={-19} y={comp - 118} width={40} height={118} rx={7} fill={M.ouro.b} strokeWidth={8} /></g>;
/** desenha uma arma presa na mão de um ator; ang segue a convenção do braço (0 = para baixo, 90 = para a frente) */
export const NaMao: React.FC<{a: AtorP; ang: number; lado?: 'N' | 'L'; d?: number; k?: number; children: React.ReactNode}> = ({a, ang, lado = 'N', d = 24, k = 1, children}) => { const q = ancora(a), m = q.px(add(lado === 'N' ? q.e.mN : q.e.mL, dir(lado === 'N' ? q.e.aN : q.e.aL, d))); return <g transform={`translate(${n2(m[0])} ${n2(m[1])}) scale(${n2((a.espelha ? -1 : 1) * q.k * k)} ${n2(q.k * k)}) rotate(${n2(-ang)})`}>{children}</g>; };
/** espada solta que aponta para c vindo de fora no ângulo g (graus na tela); fora = px de distância da ponta até c */
export const EspadaEm: React.FC<{c: V; g: number; fora: number; k: number; comp?: number; giro?: number}> = ({c, g, fora, k, comp = 330, giro = 0}) => { const r = g * Math.PI / 180, x = c[0] + Math.cos(r) * (fora + comp * k), y = c[1] + Math.sin(r) * (fora + comp * k); return <g transform={`translate(${n2(x)} ${n2(y)}) rotate(${n2(g + 90 + giro)}) scale(${n2(k)})`}><path d="M-34 -250L-30 -40H30L34 -250Z" fill={M.acoEscuro.b} stroke={TINTA} strokeWidth={9} /><path d="M-26 -120H26L30 -48H-30Z" fill={M.aco.b} stroke={TINTA} strokeWidth={8} /><Espada comp={comp} /><rect x={-27} y={-34} width={54} height={50} rx={18} fill={M.aco.l} stroke={TINTA} strokeWidth={8} /><path d="M-10 -32V12M8 -32V12" stroke={TINTA} strokeWidth={4} /></g>; };
/** flecha com a ponta em (x, y); g = direção do voo em graus na tela */
export const Flecha: React.FC<{x: number; y: number; g: number; k?: number; op?: number}> = ({x, y, g, k = 1, op = 1}) => <g transform={`translate(${n2(x)} ${n2(y)}) rotate(${n2(g)}) scale(${n2(k)})`} opacity={op} stroke={TINTA} strokeLinejoin="round"><path d="M-300 0H-30" stroke={TINTA} strokeWidth={17} /><path d="M-300 0H-30" stroke="#b07a4c" strokeWidth={9} /><path d="M0 0L-52 -20L-40 0L-52 20Z" fill="#dfe6f0" strokeWidth={6} /><path d="M-300 0L-336 -26H-268L-236 0L-268 26H-336Z" fill="#c94c58" strokeWidth={6} /><path d="M-318 0H-240" strokeWidth={5} /></g>;
/** arco de madeira na mão da frente, com a corda puxada até a outra */
export const Arco: React.FC<{a: AtorP; puxa: number; flecha?: boolean}> = ({a, puxa, flecha}) => { const q = ancora(a), s = a.espelha ? -1 : 1, m = q.px(add(q.e.mL, dir(q.e.aL, 26))), n = palma(a, 20), g = Math.atan2(m[1] - n[1], (m[0] - n[0]) * s) * 180 / Math.PI, k = q.k; const pt = (x: number, y: number): V => { const r = g * Math.PI / 180; return [m[0] + s * k * (x * Math.cos(r) - y * Math.sin(r)), m[1] + k * (x * Math.sin(r) + y * Math.cos(r))]; }; const c = pt(-46, -214), b = pt(-46, 214), h: V = [lerp((c[0] + b[0]) / 2, n[0], puxa), lerp((c[1] + b[1]) / 2, n[1], puxa)], z1 = pt(26, -120), z2 = pt(26, 120), o = pt(14, 0); const d = `M${c.map(n2)}Q${z1.map(n2)} ${o.map(n2)}Q${z2.map(n2)} ${b.map(n2)}`; const pf = pt(66, 0);
  return <g fill="none" strokeLinecap="round" strokeLinejoin="round"><path d={`M${c.map(n2)}L${h.map(n2)}L${b.map(n2)}`} stroke="#efe6cd" strokeWidth={5 * k + 1.5} /><path d={d} stroke={TINTA} strokeWidth={36 * k} /><path d={d} stroke="#8a5530" strokeWidth={21 * k} />{flecha && <Flecha x={pf[0]} y={pf[1]} g={Math.atan2(pf[1] - h[1], pf[0] - h[0]) * 180 / Math.PI} k={k * 1.05} />}</g>; };
/** nota musical que sobe em volta de quem dança */
export const Notas: React.FC<{x: number; y: number; t: number; n?: number; k?: number}> = ({x, y, t, n = 7, k = 1}) => <g>{Array.from({length: n}, (_, i) => { const u = (t * .8 + i / n) % 1, s = i % 2 ? 1 : -1; const px = x + s * (200 + 150 * semente(i + 2)) * k + Math.sin(u * 7 + i) * 30, py = y + (240 - 640 * u) * k; return <g key={i} transform={`translate(${n2(px)} ${n2(py)}) rotate(${n2(14 * Math.sin(t * 6 + i))}) scale(${n2(k * (.8 + .5 * semente(i + 9)))})`} opacity={n2(Math.sin(u * Math.PI))} fill={['#ffd23c', '#8fe3ff', '#ff9ad0'][i % 3]} stroke={TINTA} strokeWidth={8} strokeLinejoin="round" style={{paintOrder: 'stroke'}}>{i % 2 ? <path d="M-14 24A17 13 -20 1 1 8 14V-52L52 -64V8A17 13 -20 1 1 38 14V-40L20 -35V20A17 13 -20 1 1 -14 24Z" /> : <path d="M-20 26A19 14 -20 1 1 8 16V-56Q40 -44 34 -10Q26 -30 20 -30V20A19 14 -20 1 1 -20 26Z" />}</g>; })}</g>;
/** o Nilo de perto; y abaixo de zero desce o boneco */
export const nilo = (t: number, p: Pose, x = 0, z = 1.8, y = -.08, o: Partial<AtorP> = {}): AtorP => ator('nilo', t, respira(p, t, 1), [x, y, z], '', {cam: PERTO, luz: NOITE, ...o});
export const lia = (t: number, p: Pose, x = 0, z = 1.8, y = .02, o: Partial<AtorP> = {}): AtorP => ator('lia', t, respira(p, t, 1, 3), [x, y, z], '', {cam: PERTO, luz: NOITE, ...o});
/** no pátio visto pela porta o eixo x é invertido: aqui x positivo é a direita da TELA */
export const PORTA = 'patioportafogo';
export const lado = (id: AtorP['id'], t: number, p: Pose, [x, y, z]: [number, number, number], o: Partial<AtorP> = {}, s = 0) => ator(id, t, respira(p, t, 1, s), [.25 - x, y, z], PORTA, {luz: NOITE, ...o});
/** balão de fala; a ponta sai na direção de `boca` */
export const Balao: React.FC<{x: number; y: number; linhas: string[]; u: number; boca: V; f?: number; cor?: string; grito?: boolean; t: number}> = ({x, y, linhas, u, boca, f = 74, cor = '#fff', grito, t}) => { if (u <= 0) return null; const e = ease.back(clamp(u)), w = Math.max(...linhas.map(l => l.length)) * f * .47 + 90, h = linhas.length * f * 1.04 + 56; const g = Math.atan2(boca[1] - y, boca[0] - x), px = Math.cos(g), py = Math.sin(g); const treme = grito ? Math.sin(t * 60) * 3 : 0;
  return <g transform={`translate(${n2(x + treme)} ${n2(y)}) scale(${n2(e)})`} opacity={clamp(u * 3)}><path d={`M${n2(-py * 34)} ${n2(px * 34)}L${n2(boca[0] - x)} ${n2(boca[1] - y)}L${n2(py * 34)} ${n2(-px * 34)}Z`} fill={cor} stroke="#120a10" strokeWidth={14} strokeLinejoin="round" /><rect x={-w / 2} y={-h / 2} width={w} height={h} rx={grito ? 16 : 44} fill={cor} stroke="#120a10" strokeWidth={7} /><path d={`M${n2(-py * 30)} ${n2(px * 30)}L${n2((boca[0] - x) * .92)} ${n2((boca[1] - y) * .92)}L${n2(py * 30)} ${n2(-px * 30)}Z`} fill={cor} />{linhas.map((l, i) => <text key={i} y={n2(-h / 2 + 28 + f * (.82 + i * 1.04))} textAnchor="middle" fontFamily={COND} fontWeight={800} fontSize={f} fill="#1b1012">{l}</text>)}</g>; };
export {atuar};
