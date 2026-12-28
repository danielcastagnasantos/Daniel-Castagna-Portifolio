// Esqueleto 2D reutilizável. Unidade: boneco com 1000 de altura, origem no chão entre os pés, olhando para a direita.
// N = lado próximo (braço direito do personagem quando ele olha para a direita) · L = lado longe.
import React from 'react';
import {Pose, TINTA, V, add, clamp, ik, lerp, mix, n2, rot, tubo, Tubo} from './base';
import {MaoSvg} from './Maos';
import {Cara, Rosto} from './Rosto';

export type Mat = {b: string; s: string; l: string};
export type Vista = 'tq' | 'frente' | 'perfil' | 'costas';
export type Esq = {quadril: V; ombro: V; oN: V; oL: V; cN: V; cL: V; mN: V; mL: V; aN: number; aL: number; jN: V; jL: V; pN: V; pL: V; cab: V; angCab: number; lean: number};
export type ArteProps = {p: Pose; t: number; e: Esq; vista: Vista; extra?: Record<string, number>};
export type Ficha = {
  id: string; nome: string; nivel?: number; altura: number; // altura em metros
  cara: Cara; manga: Mat; punho?: Mat; perna: Mat; bota: Mat; torso: Mat; barra?: Mat; cinto?: Mat; luva?: Mat;
  largura?: number; saia?: number; mangaLarga?: number; armadura?: boolean; robe?: boolean;
  CabeloTras?: React.FC<ArteProps>; CabeloFrente?: React.FC<ArteProps>; CabelCostas?: React.FC<ArteProps>; Cabeca?: React.FC<ArteProps>;
  Peito?: React.FC<ArteProps>; Tras?: React.FC<ArteProps>; Frente?: React.FC<ArteProps>; Sobre?: React.FC<ArteProps>;
  ArmaN?: React.FC<ArteProps>; ArmaL?: React.FC<ArteProps>;
};
export const LB = 122, LP = 209;
/** direção do osso: 0 = para baixo, 90 = para a frente, 180 = para cima */
export const dir = (a: number, l: number): V => [Math.sin(a * Math.PI / 180) * l, Math.cos(a * Math.PI / 180) * l];
/** resolve todas as juntas. Exportado para ancorar UI, luz e objetos na mão ou na cabeça. */
export function esqueleto(p: Pose, vista: Vista = 'tq', largura = 1): Esq {
  const quadril: V = [p.hx, -490 + p.hy];
  const emT = (v: V): V => add(quadril, rot(v, p.lean));
  const w = vista === 'perfil' ? [10, 14] : vista === 'tq' ? [-74 * largura, 62 * largura] : [-84 * largura, 84 * largura];
  const ombro = emT([0, -205]), oN = emT([w[0], -190]), oL = emT([w[1], -186]);
  const br = (o: V, b: V, r: number) => { const a1 = b[0] + p.lean * -0.35, c = add(o, dir(a1, LB)), a2 = a1 + b[1], m = add(c, dir(a2, LB)); return {c, m, a: a2 + r}; };
  const N = br(oN, p.bN, p.rN), L = br(oL, p.bL, p.rL);
  const bx = vista === 'perfil' ? 14 : 38;
  const pN: V = [p.pN[0], p.pN[1] - 58], pL: V = [p.pL[0], p.pL[1] - 58];
  const qN = add(quadril, [-bx, 18]), qL = add(quadril, [bx - 4, 18]); const db = vista === 'frente' || vista === 'costas' ? -1 : 1;
  return {quadril, ombro, oN, oL, cN: N.c, cL: L.c, mN: N.m, mL: L.m, aN: N.a, aL: L.a, jN: ik(qN, pN, LP, LP, db), jL: ik(qL, pL, LP, LP, 1), pN, pL, cab: emT([vista === 'tq' ? 6 : vista === 'perfil' ? 8 : 0, -250]), angCab: p.lean * 0.45 + p.cab, lean: p.lean};
}
export const Trecho: React.FC<{d: string; m: Mat; g?: number; children?: React.ReactNode}> = ({d, m, g = 8, children}) => <g><path d={d} fill={m.b} stroke={TINTA} strokeWidth={g} strokeLinejoin="round" style={{paintOrder: 'stroke'}} />{children}</g>;
export const Membro: React.FC<{tb: Tubo; m: Mat}> = ({tb, m}) => <g><path d={tb.d} fill={m.b} stroke={TINTA} strokeWidth={8} strokeLinejoin="round" style={{paintOrder: 'stroke'}} />{tb.sombra.map((s, i) => <path key={i} d={s} fill={m.s} opacity={0.3} />)}<path d={tb.luz} fill={m.l} opacity={0.45} /></g>;
/** anel perpendicular ao membro (barra da manga, dobra, armadura) */
export const Anel: React.FC<{tb: Tubo; a: number; b: number; m: Mat; f?: number}> = ({tb, a, b, m, f = 1.12}) => { const N = tb.pts.length - 1; const pt = (u: number, s: number): V => { const i = clamp(Math.round(u * N), 0, N); return [tb.pts[i][0] + tb.nor[i][0] * tb.w[i] * f * s, tb.pts[i][1] + tb.nor[i][1] * tb.w[i] * f * s]; };
  const s = (v: V) => `${n2(v[0])} ${n2(v[1])}`; const d = `M${s(pt(a, 1))}L${s(pt(b, 1))}L${s(pt(b, -1))}L${s(pt(a, -1))}Z`; return <g><path d={d} fill={m.b} stroke={TINTA} strokeWidth={6} strokeLinejoin="round" style={{paintOrder: 'stroke'}} /><path d={`M${s(pt(a, .5))}L${s(pt(b, .5))}L${s(pt(b, 1))}L${s(pt(a, 1))}Z`} fill={m.s} opacity={.45} /></g>; };
const Bota: React.FC<{p: V; ang: number; m: Mat; frente?: number; armadura?: boolean}> = ({p, ang, m, frente = 0, armadura}) => <g transform={`translate(${n2(p[0])} ${n2(p[1])}) rotate(${n2(ang)})`}>
  {frente ? <g transform={`scale(${frente} 1)`}><Trecho d="M-33 -76Q0 -84 33 -76Q32 -30 36 0Q62 30 52 50Q44 58 14 58L-20 58Q-42 58 -40 36Q-42 10 -36 0Q-34 -30 -33 -76Z" m={m}><path d="M-33 -76Q-20 -20 -30 50L-6 56Q-20 0 -10 -79Z" fill={m.s} opacity={.45} /></Trecho><path d="M-38 47H52" stroke="#1d1110" strokeWidth={5} /><path d="M-30 -46Q0 -36 30 -48M-32 2Q4 14 36 2" fill="none" stroke={TINTA} strokeWidth={3.5} opacity={.7} /></g> :
    <><Trecho d="M-37 -78Q0 -88 36 -76Q34 -30 38 -4Q80 6 94 34Q98 58 82 58L-36 58Q-44 56 -41 20Q-40 -30 -37 -78Z" m={m}>
      <path d="M-38 -76Q-22 -20 -40 40L-36 58L6 58Q-14 10 -6 -80Z" fill={m.s} opacity={.45} /><path d="M40 2Q70 10 84 28Q60 18 30 20Z" fill={m.l} opacity={.5} /></Trecho>
      <path d="M-40 47H92" stroke="#1d1110" strokeWidth={5} /><path d={armadura ? 'M-36 -40Q0 -30 34 -42M-38 0Q0 14 38 -4M30 20Q50 34 60 56' : 'M-32 -46Q0 -36 32 -48M-30 -8Q4 6 36 -6'} fill="none" stroke={TINTA} strokeWidth={3.5} opacity={.7} strokeLinecap="round" /></>}
</g>;
const Orelha: React.FC<{x: number; c: Cara; k?: number}> = ({x, c, k = 1}) => <g transform={`translate(${x} -78) scale(${k} 1)`}><ellipse rx={19} ry={25} fill={c.pele} stroke={TINTA} strokeWidth={7} style={{paintOrder: 'stroke'}} /><path d="M7 -11Q-10 -10 -4 9" fill="none" stroke={c.sombra} strokeWidth={4.5} strokeLinecap="round" /></g>;

export type BonecoProps = {f: Ficha; p: Pose; t: number; vista?: Vista; x?: number; y?: number; k?: number; espelha?: boolean; sem?: number; marca?: number; extra?: Record<string, number>; sombra?: number};
export const Boneco: React.FC<BonecoProps> = ({f, p, t, vista = 'tq', x = 0, y = 0, k = 1, espelha, sem = 0, marca = 0, extra, sombra = 0.55}) => {
  const lg = f.largura ?? 1; const e = esqueleto(p, vista, lg); const a: ArteProps = {p, t, e, vista, extra};
  const fr = vista === 'frente' || vista === 'costas';
  const ml = f.mangaLarga ?? 1;
  const tN = tubo(e.oN, e.cN, mix(e.cN, e.mN, .96), 66 * lg, 54, 52 * ml, false), tL = tubo(e.oL, e.cL, mix(e.cL, e.mL, .96), 62 * lg, 52, 50 * ml, false);
  const bx = vista === 'perfil' ? 14 : 38; const qN = add(e.quadril, [-bx, 10]), qL = add(e.quadril, [bx - 4, 10]);
  const pnN = tubo(qN, e.jN, e.pN, 88 * lg, 68, 56), pnL = tubo(qL, e.jL, e.pL, 84 * lg, 66, 54);
  const Mao: React.FC<{lado: 'N' | 'L'}> = ({lado}) => { const m = lado === 'N' ? e.mN : e.mL, an = lado === 'N' ? e.aN : e.aL, Arma = lado === 'N' ? f.ArmaN : f.ArmaL;
    const flip = fr && lado === 'L' ? 1 : fr ? 1 : 1; const pele = f.luva?.b ?? f.cara.pele, so = f.luva?.s ?? f.cara.sombra;
    if ((lado === 'N' ? p.mN : p.mL) === 'nada') return null; return <>{Arma && <Arma {...a} />}<g transform={`translate(${n2(m[0])} ${n2(m[1])}) rotate(${n2(-an)}) scale(${1.1 * flip * (fr && lado === 'L' ? -1 : 1)} 1.1)`}><MaoSvg tipo={lado === 'N' ? p.mN : p.mL} pele={pele} sombra={so} marca={lado === 'N' ? marca : 0} /></g></>; };
  const Braco: React.FC<{lado: 'N' | 'L'}> = ({lado}) => { const tb = lado === 'N' ? tN : tL; return <g>
    <Mao lado={lado} /><Membro tb={tb} m={f.manga} />
    {f.armadura ? <><Anel tb={tb} a={.62} b={.96} m={f.punho ?? f.manga} f={1.16} /><Anel tb={tb} a={.42} b={.56} m={f.punho ?? f.manga} f={1.2} /></> : f.punho && <Anel tb={tb} a={.88} b={1} m={f.punho} f={1.14} />}
    {f.armadura && (() => { const o = lado === 'N' ? e.oN : e.oL; return <g transform={`translate(${n2(o[0])} ${n2(o[1])}) rotate(${n2(p.lean - (lado === 'N' ? p.bN : p.bL)[0] * .3)})`}><Trecho d="M-48 26Q-54 -36 0 -42Q54 -36 48 26Q0 42 -48 26Z" m={f.punho ?? f.manga}><path d="M-44 4Q0 22 44 4" fill="none" stroke={TINTA} strokeWidth={4} /><path d="M4 -34Q40 -28 40 2Q24 -16 4 -34Z" fill={(f.punho ?? f.manga).l} opacity={.55} /></Trecho></g>; })()}
  </g>; };
  const Perna: React.FC<{lado: 'N' | 'L'}> = ({lado}) => { const tb = lado === 'N' ? pnN : pnL, pe = lado === 'N' ? e.pN : e.pL; const ang = (lado === 'N' ? p.pN : p.pL)[2]; return <g>
    <Membro tb={tb} m={f.perna} />{f.armadura && <Anel tb={tb} a={.44} b={.56} m={f.punho ?? f.perna} f={1.16} />}
    <Bota p={pe} ang={ang} m={f.bota} frente={fr ? (lado === 'N' ? -1 : 1) : 0} armadura={f.armadura} /></g>; };
  // tronco em coordenadas locais (origem no quadril)
  const wP = vista === 'perfil' ? .74 : 1; const T = (n: number) => n * lg * wP;
  const torsoD = `M${T(-60)} -214Q${T(-96)} -206 ${T(-100)} -160Q${T(-92)} -100 ${T(-80)} -46L${T(-80)} -32L${T(76)} -32L${T(76)} -46Q${T(90)} -110 ${T(88)} -158Q${T(84)} -204 ${T(56)} -214Q0 -226 ${T(-60)} -214Z`;
  // saia: a barra acompanha os joelhos e a inércia
  const L = (f.saia ?? 190) * (extra?.saia ?? 1); /* extra.saia < 1 recolhe a túnica de quem está no chão */ const Saia = () => { if (!L) return null; const c = f.cinto ? -44 : -40; const q0 = add(e.quadril, rot([T(-80), c], p.lean)), q1 = add(e.quadril, rot([T(76), c], p.lean));
    const xs = [e.jN[0], e.jL[0], e.pN[0], e.pL[0]]; const kf = clamp((L - 60) / 330); const mn = lerp(Math.min(xs[0], xs[1]), Math.min(xs[2], xs[3]), kf * .6), mx = lerp(Math.max(xs[0], xs[1]), Math.max(xs[2], xs[3]), kf * .6);
    const yb = e.quadril[1] + L - (L < 60 ? 0 : Math.abs(mx - mn) * .1); const curta = L < 60; /* barra de moletom: não acompanha os joelhos */ const xa = curta ? q0[0] - 9 : Math.min(q0[0] - 16 - L * .09, mn - 52) + p.saia * .6, xb = curta ? q1[0] + 9 : Math.max(q1[0] + 14 + L * .08, mx + 48) + p.saia * .8; const m = f.torso;
    const cv = (u: number, v: number): V => { const top = mix(q0, q1, u); const bt: V = [lerp(xa, xb, u), yb + Math.sin(u * Math.PI) * 16 + Math.sin(u * 9 + t * 2.4) * 3]; const q = mix(top, bt, v); return [q[0] + Math.sin(v * 2.6) * p.saia * .14, q[1]]; };
    const linha = (us: number[], v: number) => us.map(u => cv(u, v)).map(q => `${n2(q[0])} ${n2(q[1])}`).join('L'); const us = Array.from({length: 13}, (_, i) => i / 12), vs = [0, .25, .5, .75, 1];
    const lado = (u: number) => vs.map(v => cv(u, v)).map(q => `${n2(q[0])} ${n2(q[1])}`); const dd = `M${lado(0).join('L')}L${linha(us, 1)}L${lado(1).reverse().join('L')}Z`;
    const bv = 1 - 24 / L; const barra = `M${linha(us, bv)}L${linha([...us].reverse(), 1)}Z`;
    return <Trecho d={dd} m={m}>
      <path d={`M${lado(0).join('L')}L${linha([0, .1, .2], 1)}L${lado(.16).reverse().join('L')}Z`} fill={m.s} opacity={.55} />
      {[.3, .47, .68].map((u, i) => <path key={i} d={`M${n2(cv(u, .16)[0])} ${n2(cv(u, .16)[1])}L${lado(u + (i - 1) * .03).slice(1).join('L')}L${n2(cv(u + .085, 1)[0])} ${n2(cv(u + .085, 1)[1])}Z`} fill={m.s} opacity={.6} />)}
      {[.4, .8].map((u, i) => <path key={'l' + i} d={`M${n2(cv(u, .2)[0])} ${n2(cv(u, .2)[1])}L${lado(u + .03).slice(1).join('L')}L${n2(cv(u + .08, 1)[0])} ${n2(cv(u + .08, 1)[1])}Z`} fill={m.l} opacity={.28} />)}
      {f.barra && <path d={barra} fill={f.barra.b} stroke={TINTA} strokeWidth={3} />}
    </Trecho>; };
  const c = f.cara, v = p.vira;
  const cranio = `M-88 -112Q-92 -196 0 -200Q92 -196 90 -108Q88 -52 60 -24Q34 0 8 0Q-28 0 -58 -26Q-86 -54 -88 -112Z`;
  const Cabeca = <g transform={`translate(${n2(e.cab[0])} ${n2(e.cab[1])}) rotate(${n2(e.angCab)})`}>
    {f.Cabeca ? <f.Cabeca {...a} /> : <>
      {f.CabeloTras && <f.CabeloTras {...a} />}
      {vista === 'costas' ? <><path d={cranio} fill={c.pele} stroke={TINTA} strokeWidth={8} style={{paintOrder: 'stroke'}} /><Orelha x={-88} c={c} /><Orelha x={88} c={c} k={-1} /></> : <>
        {v < .45 && <Orelha x={88 - 14 * Math.max(0, v)} c={c} k={-1} />}
        <path d={cranio} fill={c.pele} stroke={TINTA} strokeWidth={8} style={{paintOrder: 'stroke'}} />
        <path d="M-88 -112Q-92 -190 -10 -200Q-66 -170 -62 -104Q-56 -40 0 -4Q-34 -4 -58 -26Q-86 -54 -88 -112Z" fill={c.sombra} opacity={.45} /><path d="M-52 -30Q8 8 62 -28Q36 2 8 0Q-28 0 -52 -30Z" fill={c.sombra} opacity={.35} />
        <path d="M58 -170Q92 -130 80 -66Q74 -120 58 -170Z" fill={c.luz} opacity={.5} />
        <Orelha x={-86 + 17 * Math.max(0, v)} c={c} />
        <Rosto p={p} c={c} t={t} sem={sem} /></>}
      {vista === 'costas' ? f.CabelCostas && <f.CabelCostas {...a} /> : f.CabeloFrente && <f.CabeloFrente {...a} />}</>}
  </g>;
  const quad = `translate(${n2(e.quadril[0])} ${n2(e.quadril[1])}) rotate(${n2(p.lean)})`;
  const costas = vista === 'costas';
  return <g transform={`translate(${n2(x)} ${n2(y)}) scale(${espelha ? -k : k} ${k})`}>
    {sombra > 0 && <ellipse cx={(e.pN[0] + e.pL[0]) / 2 + 20} cy={2} rx={150 + Math.abs(e.pL[0] - e.pN[0]) * .4} ry={30} fill="url(#sombraChao)" opacity={sombra} />}
    {!costas && f.Tras && <f.Tras {...a} />}
    {!p.frenteL && <Braco lado="L" />}{p.trasN && !costas && <Braco lado="N" />}
    <Perna lado="L" /><Perna lado="N" />
    <Saia />
    <g transform={quad}><path d="M-36 -274L40 -274L46 -204Q4 -180 -44 -204Z" fill={c.pele} stroke={TINTA} strokeWidth={8} style={{paintOrder: 'stroke'}} /><path d="M-36 -274L40 -274L42 -236Q0 -212 -40 -230Z" fill={c.sombra} opacity={.7} />
      <Trecho d={torsoD} m={f.torso}><path d={`M${T(-60)} -214Q${T(-96)} -206 ${T(-100)} -160Q${T(-92)} -100 ${T(-80)} -46L${T(-80)} -32L${T(-50)} -32Q${T(-56)} -90 ${T(-34)} -212Z`} fill={f.torso.s} opacity={.6} /><path d={`M${T(56)} -206Q${T(84)} -200 ${T(82)} -156Q${T(82)} -100 ${T(70)} -50Q${T(66)} -130 ${T(40)} -204Z`} fill={f.torso.l} opacity={.4} /></Trecho>
      {f.Peito && <f.Peito {...a} />}
      {f.cinto && <g><path d={`M${T(-84)} -58Q0 -40 ${T(80)} -58L${T(82)} -24Q0 -6 ${T(-86)} -24Z`} fill={f.cinto.b} stroke={TINTA} strokeWidth={6} style={{paintOrder: 'stroke'}} /><path d={`M${T(-86)} -34Q0 -16 ${T(82)} -34L${T(82)} -24Q0 -6 ${T(-86)} -24Z`} fill={f.cinto.s} opacity={.7} />{!costas && <g transform={`translate(${vista === 'frente' ? 0 : 22} -31)`}><rect x={-21} y={-20} width={42} height={40} rx={7} fill="none" stroke={TINTA} strokeWidth={13} /><rect x={-21} y={-20} width={42} height={40} rx={7} fill="none" stroke="#d9a84a" strokeWidth={7} /><path d="M-4 0H20" stroke="#d9a84a" strokeWidth={6} /></g>}</g>}
    </g>
    {costas && f.Tras && <f.Tras {...a} />}
    {costas ? <><Braco lado="N" />{Cabeca}</> : <>{Cabeca}{f.Frente && <f.Frente {...a} />}{!p.trasN && <Braco lado="N" />}{f.Sobre && <f.Sobre {...a} />}</>}
    {p.frenteL && <Braco lado="L" />}
  </g>;
};
/** Definições e filtro de luz do plano. amb: multiplicador RGB; rim: cor da luz de borda; lado: 1 luz vem da direita, -1 da esquerda. */
export type Luz = {amb: [number, number, number]; rim: string; lado?: number; forca?: number; sombra?: number};
export const DefsRig: React.FC<{id: string; luz: Luz; k: number}> = ({id, luz, k}) => { const l = luz.lado ?? 1, [r, g, b] = luz.amb; return <defs>
  <radialGradient id="sombraChao"><stop offset="0" stopColor="#060304" stopOpacity=".95" /><stop offset=".55" stopColor="#060304" stopOpacity=".6" /><stop offset="1" stopColor="#060304" stopOpacity="0" /></radialGradient>
  <radialGradient id="brilhoVioleta"><stop offset="0" stopColor="#c79bff" stopOpacity=".95" /><stop offset=".5" stopColor="#8a3bff" stopOpacity=".5" /><stop offset="1" stopColor="#6a1bff" stopOpacity="0" /></radialGradient>
  <filter id={id} x="-10%" y="-10%" width="120%" height="120%" colorInterpolationFilters="sRGB">
    <feColorMatrix in="SourceGraphic" type="matrix" values={`${r} 0 0 0 0 0 ${g} 0 0 0 0 0 ${b} 0 0 0 0 0 1 0`} result="base" />
    <feGaussianBlur in="SourceAlpha" stdDeviation={26 * k} result="b1" /><feOffset in="b1" dx={30 * k * l} dy={-22 * k} result="o1" /><feComposite in="SourceAlpha" in2="o1" operator="out" result="s1" /><feFlood floodColor="#08040c" floodOpacity={luz.sombra ?? .62} /><feComposite in2="s1" operator="in" result="somb" />
    <feGaussianBlur in="SourceAlpha" stdDeviation={3.4 * k} result="b2" /><feOffset in="b2" dx={-9 * k * l} dy={6 * k} result="o2" /><feComposite in="SourceAlpha" in2="o2" operator="out" result="s2" /><feFlood floodColor={luz.rim} floodOpacity={luz.forca ?? .95} /><feComposite in2="s2" operator="in" result="borda" />
    <feMerge><feMergeNode in="base" /><feMergeNode in="somb" /><feMergeNode in="borda" /></feMerge>
  </filter></defs>; };
