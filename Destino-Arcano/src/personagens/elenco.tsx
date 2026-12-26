// Desenho de cada personagem. Nomes vêm de config/personagens.json; trocar lá muda placas e legendas.
import React from 'react';
import nomes from '../../config/personagens.json';
import {ArteProps, Ficha, Mat, Trecho, dir} from '../rig/Boneco';
import {TINTA, V, add, n2, rot} from '../rig/base';
import {M} from './paleta';
const tr = {stroke: TINTA, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const};
/** nuvem de cachos: contorno único, miolo pintado e arcos de luz */
const Cachos: React.FC<{l: [number, number, number][]; b: string; s: string; h: string; arcos?: boolean; t?: number}> = ({l, b, s, h, arcos = true, t = 0}) => { const m = (i: number) => Math.sin(t * 2.1 + i * 1.3) * 1.1;
  return <g>{l.map(([x, y, r], i) => <circle key={i} cx={x + m(i)} cy={y} r={r + 4} fill={TINTA} />)}{l.map(([x, y, r], i) => <circle key={i} cx={x + m(i)} cy={y} r={r} fill={i % 3 === 1 ? s : b} />)}{arcos && l.map(([x, y, r], i) => <path key={i} d={`M${x + m(i) - r * .55} ${y + r * .1}A${r * .6} ${r * .6} 0 0 1 ${x + m(i) + r * .5} ${y - r * .25}`} fill="none" stroke={h} strokeWidth={r * .2} strokeLinecap="round" opacity={.55} />)}</g>; };

// ───── NILO
const CN = {b: '#2c2020', s: '#1f1617', h: '#6a4c42'};
const Nilo: Ficha = {...nomes.nilo, id: 'nilo', altura: 1.62, manga: M.petroleo, punho: M.petroleoClaro, mangaLarga: 1.22, perna: M.calca, bota: M.couro, torso: M.petroleo, barra: M.petroleoClaro, cinto: M.cintoN, saia: 188,
  cara: {pele: '#b8764a', sombra: '#7d4428', luz: '#e8ab78', sobr: '#241817', iris: '#3a1f14'},
  CabeloTras: ({t, vista}) => <Cachos t={t} b={CN.s} s={CN.s} h={CN.h} arcos={false} l={vista === 'costas' ? [] : [[-94, -60, 28], [-104, -100, 32], [-100, -146, 34], [-72, -190, 36], [-20, -212, 38], [38, -210, 36], [80, -180, 32], [98, -140, 24], [-80, -34, 20]]} />,
  CabeloFrente: ({t, p}) => { const d = p.vira * 6; return <g><Cachos t={t} b={CN.b} s={CN.s} h={CN.h} l={[[-92, -128, 26], [-86, -92, 18], [-84, -166, 30], [-56, -196, 32], [-14, -210, 33], [30, -206, 32], [68, -186, 28], [90, -158, 22], [-58, -164, 24], [-26, -174, 24], [58, -166, 20], [84, -140, 12]]} />
    <g transform={`translate(${d} 0)`}><path d="M2 -200Q-10 -176 8 -166Q26 -156 12 -140Q34 -146 32 -166Q30 -180 40 -196Q22 -210 2 -200Z" fill="#f0dfb8" {...tr} strokeWidth={5} /><path d="M16 -196Q10 -178 22 -164" fill="none" stroke="#b89b6c" strokeWidth={3.5} /></g></g>; },
  CabelCostas: ({t}) => <Cachos t={t} b={CN.b} s={CN.s} h={CN.h} l={[[0, -110, 66], [-70, -40, 24], [-30, -30, 26], [16, -28, 26], [58, -38, 24], [-92, -84, 30], [92, -84, 30], [-94, -132, 32], [94, -132, 32], [-70, -180, 34], [72, -180, 34], [-22, -206, 36], [28, -206, 36], [-44, -140, 34], [8, -150, 36], [50, -134, 32], [-46, -84, 32], [4, -80, 32], [48, -80, 30]]} />,
  Peito: ({vista}) => vista === 'costas' ? <path d="M-58 -216Q0 -198 58 -216L54 -192Q0 -176 -54 -192Z" fill={M.petroleoClaro.b} {...tr} strokeWidth={5} /> : <g transform={`translate(${vista === 'frente' ? -6 : 8} 0)`}><path d="M-50 -222Q-44 -196 0 -150L8 -118L20 -150Q50 -194 52 -222L30 -226Q30 -196 12 -170Q-20 -196 -26 -228Z" fill={M.petroleoClaro.b} {...tr} strokeWidth={5} /><path d="M-26 -226Q-20 -196 12 -170Q30 -196 30 -226Z" fill="#7d4428" /><path d="M-60 -100Q-30 -84 -10 -92M54 -112Q36 -92 26 -92" fill="none" stroke={M.petroleo.s} strokeWidth={5} strokeLinecap="round" /></g>,
};

// ───── LIA
const CL = {b: '#33211f', s: '#231516', h: '#7a4f3c'};
const Tranca: React.FC<ArteProps & {atras?: boolean}> = ({p, t, e, vista, atras}) => { const o = add(e.cab, atras ? [0, -30] : [-66, -30]); const bal = -p.saia * .5 - p.lean * 1.4 + Math.sin(t * 2.1) * 2.5; const n = 7; let q: V = o, a = atras ? 0 : -6; const pts: V[] = [];
  for (let i = 0; i < n; i++) { pts.push(q); q = add(q, dir(a, 33)); a += bal * .16 + (atras ? 0 : 1.4); }
  return <g>{pts.map((v, i) => <g key={i} transform={`translate(${n2(v[0])} ${n2(v[1])}) rotate(${-a * .4})`}><path d={`M${-24 + i} -8Q-30 22 0 38Q30 22 ${24 - i} -8Q0 -20 ${-24 + i} -8Z`} fill={CL.b} {...tr} strokeWidth={7} style={{paintOrder: 'stroke'}} /><path d="M-14 -4Q-12 16 0 30M8 -6Q12 8 6 22" fill="none" stroke={CL.h} strokeWidth={4} opacity={.55} strokeLinecap="round" /></g>)}
    <g transform={`translate(${n2(q[0])} ${n2(q[1])}) rotate(${-a})`}><rect x={-15} y={-8} width={30} height={15} rx={6} fill="#e2aa3c" {...tr} strokeWidth={6} style={{paintOrder: 'stroke'}} /><path d="M-13 9Q-16 36 2 52Q16 34 13 9Z" fill={CL.b} {...tr} strokeWidth={6} style={{paintOrder: 'stroke'}} /></g></g>; };
const Lia: Ficha = {...nomes.lia, id: 'lia', altura: 1.55, largura: .9, manga: M.creme, punho: M.vinho, perna: M.vinho, bota: M.couro, torso: M.vinho, barra: M.ouro, cinto: M.cintoN, luva: M.luva, saia: 230,
  cara: {pele: '#b8764a', sombra: '#7d4428', luz: '#e8ab78', sobr: '#2a1917', iris: '#4a2412', cilios: true, sardas: true},
  CabeloTras: ({vista}) => vista === 'costas' ? null : <path d="M-104 -110Q-108 -222 4 -224Q108 -220 104 -108Q102 -70 84 -52L-84 -40Q-106 -66 -104 -110Z" fill={CL.s} {...tr} strokeWidth={8} style={{paintOrder: 'stroke'}} />,
  CabeloFrente: ({p}) => { const d = p.vira * 8; return <g><path d={`M-102 -92Q-116 -224 6 -228Q112 -222 102 -112Q98 -92 92 -84Q92 -140 ${46 + d} -176Q${20 + d} -190 ${6 + d} -196Q-20 -150 -66 -132Q-78 -112 -74 -76Q-80 -58 -90 -50Q-104 -66 -102 -92Z`} fill={CL.b} {...tr} strokeWidth={7} style={{paintOrder: 'stroke'}} /><path d={`M${4 + d} -196Q-28 -166 -78 -150M${4 + d} -210Q-50 -204 -88 -160M${22 + d} -200Q66 -190 88 -142M${16 + d} -214Q64 -212 92 -170`} fill="none" stroke={CL.h} strokeWidth={5} opacity={.6} strokeLinecap="round" /><path d="M-84 -70Q-96 -40 -72 -18" fill="none" stroke={TINTA} strokeWidth={9} strokeLinecap="round" /></g>; },
  CabelCostas: () => <g><path d="M-104 -100Q-112 -226 0 -228Q112 -226 104 -100Q98 -40 40 -22L-40 -22Q-98 -40 -104 -100Z" fill={CL.b} {...tr} strokeWidth={8} style={{paintOrder: 'stroke'}} /><path d="M0 -224V-60M-20 -210Q-84 -170 -76 -80M20 -210Q84 -170 76 -80M-10 -150Q-46 -100 -30 -40M10 -150Q46 -100 30 -40" fill="none" stroke={CL.h} strokeWidth={5} opacity={.5} strokeLinecap="round" /></g>,
  Tras: a => a.vista === 'costas' ? <><Capa {...a} m={M.cobre} comp={400} abre={1.05} /><Tranca {...a} atras /></> : <Capa {...a} m={M.cobre} comp={400} abre={1} />,
  Peito: ({vista}) => vista === 'costas' ? null : <g transform={`translate(${vista === 'frente' ? -6 : 4} 0)`}><path d="M-40 -214Q2 -150 44 -214L30 -216Q2 -178 -26 -216Z" fill={M.creme.b} {...tr} strokeWidth={4} /><path d="M2 -160V-70M-14 -146L18 -130M-14 -118L18 -102M18 -146L-14 -130M18 -118L-14 -102" stroke="#e2aa3c" strokeWidth={4.5} strokeLinecap="round" /></g>,
  Frente: a => <Gola {...a} m={M.cobre} />,
  Sobre: a => <Tranca {...a} />,
};
/** Capa presa aos ombros, com inércia pela variável `saia` */
const Capa: React.FC<ArteProps & {m: Mat; comp: number; abre: number; forro?: string}> = ({p, t, e, m, comp, abre, vista}) => { const c = vista === 'costas'; const oN = add(e.ombro, rot([-90, 12], p.lean)), oL = add(e.ombro, rot([82, 14], p.lean)); const s = p.saia; const on = (i: number) => Math.sin(t * 2 + i * 1.4) * 5; const y = e.ombro[1] + comp; const x0 = e.quadril[0];
  const L0 = x0 - 150 * abre + s * 1.6 - p.lean * 2, R0 = x0 + 130 * abre + s * 1.1;
  const d = `M${n2(oN[0])} ${n2(oN[1])}C${n2(oN[0] - 30)} ${n2(oN[1] + 120)} ${n2(L0 + 22)} ${n2(y - 150)} ${n2(L0 + on(0))} ${n2(y)}Q${n2(L0 + 40)} ${n2(y + 22 + on(1))} ${n2(L0 + 80)} ${n2(y + 2)}Q${n2((L0 + R0) / 2)} ${n2(y + 26 + on(2))} ${n2(R0 - 70)} ${n2(y + 2)}Q${n2(R0 - 30)} ${n2(y + 20)} ${n2(R0 + on(3))} ${n2(y - 6)}C${n2(R0 - 10)} ${n2(y - 160)} ${n2(oL[0] + 30)} ${n2(oL[1] + 110)} ${n2(oL[0])} ${n2(oL[1])}Q${n2(e.ombro[0])} ${n2(e.ombro[1] - 26)} ${n2(oN[0])} ${n2(oN[1])}Z`;
  const dobra = (u: number, w: number, cor: string, o: number) => { const a = oN[0] + (oL[0] - oN[0]) * u, b = L0 + (R0 - L0) * u; return <path d={`M${n2(a)} ${n2(e.ombro[1] + 40)}Q${n2((a + b) / 2 + s * .3)} ${n2(y - 180)} ${n2(b)} ${n2(y + 6)}L${n2(b + w)} ${n2(y + 8)}Q${n2((a + b) / 2 + w * .7 + s * .3)} ${n2(y - 180)} ${n2(a)} ${n2(e.ombro[1] + 40)}Z`} fill={cor} opacity={o} />; };
  return <Trecho d={d} m={c ? m : {...m, b: m.s}}>{dobra(.12, 34, c ? m.s : TINTA, c ? .6 : .3)}{dobra(.42, 40, c ? m.s : TINTA, c ? .55 : .25)}{dobra(.7, 36, c ? m.s : TINTA, c ? .6 : .25)}{dobra(.28, 22, m.l, c ? .4 : .12)}{dobra(.86, 20, m.l, c ? .5 : .25)}</Trecho>; };
/** Gola/ombreira de tecido por cima do peito */
const Gola: React.FC<ArteProps & {m: Mat; broche?: string}> = ({p, e, m, broche = '#e2aa3c', vista}) => <g transform={`translate(${n2(e.ombro[0])} ${n2(e.ombro[1])}) rotate(${n2(p.lean)})`}>
  <Trecho d="M-52 -26Q-110 -10 -112 48Q-60 62 -14 36L8 22L30 38Q66 58 104 44Q100 -10 54 -24Q4 14 -52 -26Z" m={m}><path d="M-52 -26Q-110 -10 -112 48Q-84 56 -58 52Q-74 10 -36 -14Z" fill={m.s} opacity={.6} /><path d="M54 -18Q92 -4 96 36Q80 6 50 -4Z" fill={m.l} opacity={.6} /></Trecho>
  {vista !== 'costas' && <><circle cx={8} cy={22} r={13} fill={broche} {...tr} strokeWidth={6} style={{paintOrder: 'stroke'}} /><circle cx={11} cy={18} r={4} fill="#fff3c4" /></>}</g>;

// ───── IVO
const CI = {b: '#6b4024', s: '#43271a', h: '#b3784a'};
export const EscudoSol: React.FC<{sol?: number; brilho?: number}> = ({sol = 1, brilho = 0}) => <g>
  {brilho > 0 && <circle r={170} fill="url(#brilhoOuro)" opacity={brilho} />}
  <path d="M-84 -112Q0 -140 84 -112Q94 30 0 138Q-94 30 -84 -112Z" fill={M.ouro.b} {...tr} strokeWidth={9} style={{paintOrder: 'stroke'}} /><path d="M-66 -94Q0 -118 66 -94Q74 24 0 112Q-74 24 -66 -94Z" fill="#f1e6cc" stroke={M.ouro.s} strokeWidth={5} /><path d="M-66 -94Q-30 -108 0 -110L0 112Q-74 24 -66 -94Z" fill="#b8a27c" opacity={.35} />
  <g opacity={sol}><g>{Array.from({length: 12}, (_, i) => <path key={i} transform={`translate(0 -16) rotate(${i * 30})`} d={i % 2 ? 'M-7 -35L0 -52L7 -35Z' : 'M-9 -34L0 -64L9 -34Z'} fill="#e49a22" stroke="#7a4710" strokeWidth={2.5} />)}</g><circle cy={-16} r={29} fill="#f6c03f" stroke="#7a4710" strokeWidth={4} /><path d="M-14 -30A20 20 0 0 1 12 -32" fill="none" stroke="#fff0b0" strokeWidth={5} strokeLinecap="round" /></g>
  {[[-72, -100], [72, -100], [0, 122]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={6} fill="#ffe9a8" stroke={TINTA} strokeWidth={3} />)}</g>;
const Ivo: Ficha = {...nomes.ivo, id: 'ivo', altura: 1.7, largura: 1.1, manga: M.azul, punho: M.prata, perna: M.calca, bota: M.couro, torso: M.prata, barra: M.ouro, cinto: M.cintoN, luva: M.luva, saia: 150,
  cara: {pele: '#e2a97e', sombra: '#a8694a', luz: '#ffd9b3', sobr: '#4a2a18', iris: '#2f4a3a'},
  CabeloTras: ({vista}) => vista === 'costas' ? null : <path d="M-96 -100Q-100 -160 -80 -190L70 -196Q98 -160 94 -110Q80 -70 60 -60L-80 -50Z" fill="#8a5a3c" {...tr} strokeWidth={7} style={{paintOrder: 'stroke'}} />,
  CabeloFrente: ({p}) => { const d = p.vira * 6; return <g><path d="M-90 -112Q-90 -150 -76 -176L-52 -168Q-62 -120 -58 -88Q-74 -84 -86 -92Z" fill="#8a5a3c" opacity={.9} /><path d={`M-82 -160Q-96 -214 -40 -226Q10 -250 62 -224Q104 -206 ${96 + d} -158Q80 -176 ${62 + d} -172Q${40 + d} -160 ${20 + d} -174Q-10 -156 -34 -170Q-56 -150 -82 -160Z`} fill={CI.b} {...tr} strokeWidth={7} style={{paintOrder: 'stroke'}} /><path d="M-64 -180Q-40 -214 10 -218M-28 -184Q0 -210 44 -208M24 -186Q50 -200 78 -186" fill="none" stroke={CI.h} strokeWidth={6} opacity={.65} strokeLinecap="round" /></g>; },
  CabelCostas: () => <g><path d="M-90 -110Q-90 -60 -60 -30L60 -30Q90 -60 90 -110Z" fill="#8a5a3c" /><path d="M-88 -120Q-104 -220 0 -240Q104 -220 88 -120Q40 -98 0 -112Q-40 -98 -88 -120Z" fill={CI.b} {...tr} strokeWidth={7} /><path d="M-50 -130Q-56 -190 -10 -220M10 -124Q8 -180 0 -220M54 -134Q56 -190 20 -218" fill="none" stroke={CI.h} strokeWidth={6} opacity={.5} strokeLinecap="round" /></g>,
  Tras: a => <Capa {...a} m={M.marfim} comp={440} abre={1.05} />,
  Peito: ({vista}) => vista === 'costas' ? null : <g><path d="M-20 -206Q4 -120 0 -56M-84 -120Q-40 -98 0 -104Q50 -100 82 -124" fill="none" stroke={M.prata.s} strokeWidth={6} /><path d="M20 -180Q56 -170 62 -132" fill="none" stroke="#fff" strokeWidth={8} opacity={.6} strokeLinecap="round" /></g>,
  Frente: a => <Gola {...a} m={M.marfim} />,
  ArmaL: ({p, e, extra}) => { if (extra?.semEscudo) return null; const v = add(e.mL, dir(e.aL, 10)); return <g />; },
};
/** O escudo fica por cima da mão: desenhado à parte para o contato ser visível */
export const EscudoIvo: React.FC<{p: ArteProps['p']; e: ArteProps['e']; sol?: number; brilho?: number; k?: number}> = ({p, e, sol, brilho, k = 1}) => { const v = add(e.mL, dir(e.aL, 18)); return <g transform={`translate(${n2(v[0])} ${n2(v[1])}) rotate(${n2(p.escudo + p.lean * .5)}) scale(${.86 * k} ${1.02 * k})`}><EscudoSol sol={sol} brilho={brilho} /></g>; };

// ───── GUARDA REAL
export const Espada: React.FC<{comp?: number; m?: Mat; guarda?: string}> = ({comp = 330, m = M.prata, guarda = '#c08a36'}) => <g><path d={`M-13 34L-11 ${comp - 34}L0 ${comp}L11 ${comp - 34}L13 34Z`} fill={m.b} {...tr} strokeWidth={7} style={{paintOrder: 'stroke'}} /><path d={`M0 36L0 ${comp - 6}L11 ${comp - 34}L13 34Z`} fill={m.l} /><path d={`M0 40V${comp - 60}`} stroke={m.s} strokeWidth={3} /><path d="M-46 22H46V38H-46Z" fill={guarda} {...tr} strokeWidth={7} style={{paintOrder: 'stroke'}} /><path d="M-8 -34H8V24H-8Z" fill="#3a2018" {...tr} strokeWidth={6} style={{paintOrder: 'stroke'}} /><circle cy={-40} r={13} fill={guarda} {...tr} strokeWidth={6} style={{paintOrder: 'stroke'}} /></g>;
const Elmo: React.FC<ArteProps> = ({p, t, vista}) => { const v = vista === 'costas' ? 0 : p.vira, b = Math.sin(t * 2.6) * 4 - p.saia * .35; const m = M.aco; return <g>
  <path d={`M-20 -214Q${-50 + b} -262 ${-96 + b} -246Q${-128 + b} -230 ${-138 + b * 1.4} -186Q-104 -214 -80 -200Q-50 -190 -10 -198Z`} fill={M.grena.b} {...tr} strokeWidth={7} style={{paintOrder: 'stroke'}} /><path d={`M-30 -210Q${-64 + b} -238 ${-116 + b} -212M-30 -204Q${-60 + b} -214 ${-96 + b} -210`} fill="none" stroke={M.grena.l} strokeWidth={5} opacity={.7} />
  <Trecho d="M-94 -96Q-98 -212 4 -218Q102 -210 98 -100L92 -30Q60 14 14 10Q-50 10 -84 -26Z" m={m}><path d="M-94 -96Q-98 -200 -10 -216Q-62 -170 -58 -90L-44 0Q-70 -8 -84 -26Z" fill={m.s} opacity={.7} /><path d="M40 -204Q90 -180 86 -100Q74 -160 40 -204Z" fill={m.l} opacity={.75} /></Trecho>
  {vista !== 'costas' && <g transform={`translate(${v * 26} 0)`}><path d="M-66 -108Q0 -86 68 -108L64 -78Q0 -56 -62 -78Z" fill="#0b0a10" {...tr} strokeWidth={5} /><path d="M-6 -214L6 -214L10 -92L0 -84L-10 -92Z" fill={M.ouro.b} {...tr} strokeWidth={4} />{[-34, -16, 18, 36].map(x => <path key={x} d={`M${x} -48L${x * .95} -14`} stroke="#0b0a10" strokeWidth={7} strokeLinecap="round" />)}<g fill="#ffcf8a" opacity={.8}><ellipse cx={-26} cy={-88} rx={7} ry={4} /><ellipse cx={30} cy={-88} rx={6} ry={4} /></g></g>}
  <path d="M-92 -122Q0 -98 98 -122" fill="none" stroke={TINTA} strokeWidth={4} opacity={.6} /></g>; };
const Guarda: Ficha = {...nomes.guarda, id: 'guarda', altura: 1.82, largura: 1.16, armadura: true, manga: M.acoEscuro, punho: M.aco, perna: M.acoEscuro, bota: M.aco, torso: M.aco, barra: M.ouro, cinto: M.cintoN, luva: M.acoEscuro, saia: 120,
  cara: {pele: '#2a2d38', sombra: '#15171f', luz: '#444', sobr: '#000'}, Cabeca: Elmo,
  Peito: ({vista}) => vista === 'costas' ? null : <g><path d="M4 -204V-60M-92 -128Q-40 -96 4 -104Q56 -98 88 -132" fill="none" stroke={M.aco.s} strokeWidth={6} /><g transform="translate(6 -148) scale(.62)"><path d="M-40 28L-46 -22L-20 0L0 -36L20 0L46 -22L40 28Z" fill="#d9a03a" {...tr} strokeWidth={8} /></g><path d="M34 -190Q68 -178 72 -140" fill="none" stroke="#c6d2e6" strokeWidth={7} opacity={.6} strokeLinecap="round" /></g>,
  ArmaN: ({p, e, extra}) => { if (extra?.semEspada) return null; const v = add(e.mN, dir(e.aN, 24)); return <g transform={`translate(${n2(v[0])} ${n2(v[1])}) rotate(${n2(-p.arma)})`}><Espada /></g>; },
};

// ───── REI
const Rei: Ficha = {...nomes.rei, id: 'rei', altura: 1.8, largura: 1.18, manga: M.real, punho: M.arminho, mangaLarga: 1.35, perna: M.calca, bota: M.couro, torso: M.real, barra: M.arminho, cinto: M.ouro, saia: 400,
  cara: {pele: '#d9a37c', sombra: '#955c42', luz: '#f7cda6', sobr: '#cfc6ba', iris: '#24303a', barba: null},
  CabeloTras: () => <path d="M-100 -110Q-104 -200 0 -206Q104 -200 100 -108Q104 -40 84 6L-90 14Q-112 -40 -100 -110Z" fill="#8f8a86" {...tr} strokeWidth={7} style={{paintOrder: 'stroke'}} />,
  CabeloFrente: ({p}) => { const d = p.vira * 20; return <g><path d={`M-86 -84Q-70 -56 ${-34 + d} -52Q${-10 + d} -66 ${6 + d} -56Q${22 + d} -66 ${44 + d} -52Q80 -58 90 -90Q94 -10 ${52 + d * .6} 44Q${20 + d * .6} 78 ${8 + d * .6} 80Q-58 60 -84 -10Q-94 -50 -86 -84Z`} fill="#cfc8c0" {...tr} strokeWidth={6} style={{paintOrder: 'stroke'}} /><path d={`M-70 -40Q-50 20 0 60M-44 -34Q-26 16 10 56M${70 + d * .3} -40Q56 10 22 54`} fill="none" stroke="#8f8a86" strokeWidth={5} strokeLinecap="round" />
    <g transform={`translate(${d * 1.3 + 4} -40)`}>{p.fala > .1 || p.boca === 'grito' ? <path d={`M-18 -5Q0 -12 18 -5Q18 ${8 + p.fala * 20} 0 ${10 + p.fala * 22}Q-18 ${8 + p.fala * 20} -18 -5Z`} fill="#4a1519" {...tr} strokeWidth={4} /> : <path d="M-16 4Q0 -6 16 4" fill="none" {...tr} strokeWidth={5} />}<path d="M-34 -4Q-14 -22 0 -12Q14 -22 34 -4Q14 -4 0 -8Q-14 -4 -34 -4Z" fill="#dcd6ce" {...tr} strokeWidth={4} /></g>
    <path d="M-92 -120Q-90 -160 -76 -176L-56 -160Q-70 -120 -66 -86Q-82 -84 -90 -96Z" fill="#a9a29b" {...tr} strokeWidth={5} />
    <path d="M-86 -152L-104 -240L-58 -204L-34 -262L6 -210L46 -262L66 -204L110 -238L90 -152Q0 -128 -86 -152Z" fill={M.ouro.b} {...tr} strokeWidth={7} style={{paintOrder: 'stroke'}} /><path d="M-86 -152L-104 -240L-58 -204L-34 -262L-20 -142Q-60 -144 -86 -152Z" fill={M.ouro.s} opacity={.55} /><path d="M-86 -170Q0 -146 92 -170" fill="none" stroke="#fff0b4" strokeWidth={5} opacity={.7} />{[[-50, -166, '#b32a3c'], [4, -158, '#3a6ab8'], [58, -166, '#b32a3c']].map(([x, y, c], i) => <ellipse key={i} cx={x as number} cy={y as number} rx={11} ry={9} fill={c as string} {...tr} strokeWidth={4} />)}</g>; },
  CabelCostas: () => <g><path d="M-100 -110Q-104 -200 0 -206Q104 -200 100 -108Q104 -40 84 6Q0 26 -90 14Q-112 -40 -100 -110Z" fill="#a9a29b" {...tr} strokeWidth={7} /><path d="M-50 -140Q-60 -60 -40 6M0 -140V12M50 -140Q60 -60 40 6" fill="none" stroke="#7d7773" strokeWidth={6} /><path d="M-92 -150L-104 -236L-58 -204L-34 -258L0 -210L36 -258L60 -204L104 -236L92 -150Q0 -124 -92 -150Z" fill={M.ouro.b} {...tr} strokeWidth={7} /></g>,
  Tras: a => <Capa {...a} m={M.real} comp={600} abre={1.3} />,
  Frente: a => <g><Gola {...a} m={M.arminho} />{[[-78, 22], [-50, 34], [-88, 2], [70, 24], [84, 4], [46, 30]].map(([x, y], i) => { const v = add(a.e.ombro, rot([x, y], a.p.lean)); return <path key={i} d={`M${n2(v[0] - 5)} ${n2(v[1] - 7)}L${n2(v[0] + 5)} ${n2(v[1] - 7)}L${n2(v[0])} ${n2(v[1] + 9)}Z`} fill={TINTA} />; })}</g>,
};
Rei.cara.barba = undefined;

// ───── GUERREIRO MORTO
const Caveira: React.FC<ArteProps> = ({p, extra, vista}) => { const o = vista === 'costas' ? 0 : extra?.olhos ?? 0, v = p.vira * 20; return <g>{vista !== 'costas' && <><Trecho d="M-72 -110Q-74 -186 4 -190Q80 -186 78 -106Q74 -60 54 -44L48 -6Q8 14 -34 -4L-44 -42Q-70 -60 -72 -110Z" m={M.osso}><path d="M-72 -110Q-74 -180 -10 -190Q-50 -150 -44 -100L-34 -4L-44 -42Q-70 -60 -72 -110Z" fill={M.osso.s} opacity={.6} /></Trecho>
  <ellipse cx={-26 + v} cy={-88} rx={21} ry={23} fill="#0c0812" /><ellipse cx={34 + v * .8} cy={-88} rx={18} ry={22} fill="#0c0812" /><path d={`M${2 + v} -64L${-6 + v} -48L${12 + v} -48Z`} fill="#0c0812" /><path d={`M${-20 + v} -30H${38 + v * .6}M${-10 + v} -38V-20M${4 + v} -38V-18M${18 + v * .9} -38V-20`} stroke="#0c0812" strokeWidth={4} /></>}
  <Trecho d={vista === 'costas' ? 'M-88 -106Q-94 -216 4 -224Q102 -216 94 -106L80 -30Q0 0 -76 -30Z' : "M-88 -106Q-94 -216 4 -224Q102 -216 94 -106L80 -112Q76 -146 40 -148L14 -118L-10 -118L-30 -148Q-66 -146 -70 -96Z"} m={M.ferro}><path d="M-88 -106Q-94 -206 -14 -222Q-60 -176 -70 -96Z" fill={M.ferro.s} opacity={.8} /><path d="M50 -204Q90 -180 86 -118" fill="none" stroke={M.ferro.l} strokeWidth={6} opacity={.7} /></Trecho><path d="M4 -224L22 -196L2 -178L18 -156" fill="none" stroke={TINTA} strokeWidth={5} />
  {o > 0 && <g opacity={o}><circle cx={-26 + v} cy={-88} r={46} fill="url(#brilhoVioleta)" /><circle cx={34 + v * .8} cy={-88} r={46} fill="url(#brilhoVioleta)" /><ellipse cx={-26 + v} cy={-88} rx={10} ry={11} fill="#f2e2ff" /><ellipse cx={34 + v * .8} cy={-88} rx={9} ry={11} fill="#f2e2ff" /></g>}</g>; };
const Morto: Ficha = {...nomes.morto, id: 'morto', altura: 1.8, largura: 1.02, armadura: true, manga: M.trapo, punho: M.ferro, perna: M.trapo, bota: M.ferro, torso: M.ferro, cinto: M.luva, luva: M.osso, saia: 160, barra: undefined, cara: {pele: '#a99f88', sombra: '#5f5648', luz: '#ddd', sobr: '#000'}, Cabeca: Caveira,
  Peito: () => <path d="M-80 -130Q-20 -96 4 -104Q50 -98 82 -130M4 -200L-10 -160L10 -130L-4 -92M40 -90L56 -70" fill="none" stroke={M.ferro.s} strokeWidth={6} strokeLinecap="round" />,
  ArmaN: ({p, e, extra}) => { if (extra?.semEspada) return null; const v = add(e.mN, dir(e.aN, 24)); return <g transform={`translate(${n2(v[0])} ${n2(v[1])}) rotate(${n2(-p.arma)})`}><Espada comp={300} m={M.ferro} guarda="#5a5262" /></g>; },
};
export const ELENCO = {nilo: Nilo, lia: Lia, ivo: Ivo, guarda: Guarda, rei: Rei, morto: Morto};
export type Id = keyof typeof ELENCO;
