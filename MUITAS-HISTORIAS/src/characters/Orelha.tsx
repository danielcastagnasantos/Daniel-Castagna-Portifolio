import React, { useId } from 'react';
import { COR, TRACO } from '../config/tema';
import { EXPR_O, ExprO, LinhaExprO, NomeExprO } from '../config/expressoesOrelha';
import { clamp, E, eco, mix, osc, P2, pisca, ruido, TAU } from '../animations/anim';

/**
 * ORELHA — o vira-lata caramelo do Léo. Personagem recorrente.
 * Uma orelha em pé, outra caída; olhos enormes; coleira vermelha com medalha dourada.
 * PODER: fica invisível (`corpo` 0..1). O que ele usa ou carrega NUNCA some: coleira, óculos, coroa e `item` ficam fora do grupo invisível.
 * Vistas: 'sentado' (frente), 'lado' (quatro patas, olha para +x), 'empe' (pose de gente), 'barriga' (de barriga pra cima).
 * Origem = chão no centro do corpo. Altura ≈ 460 unidades sentado.
 */
const C1 = '#E59A4B', C2 = '#FBE3C2', C3 = '#B86F2C', C4 = '#F0B06A';
const S = { stroke: COR.linha, strokeWidth: TRACO, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const };

export interface PropsOrelha {
  t: number; x?: number; y?: number; s?: number; rot?: number; flip?: boolean;
  vista?: 'sentado' | 'lado' | 'empe' | 'barriga';
  /** opacidade do corpo; coleira e objetos continuam */
  corpo?: number;
  expr?: NomeExprO | LinhaExprO; olhar?: P2; vira?: number; cabRot?: number; cabX?: number; cabY?: number;
  /** achatamento/estica: >1 estica na vertical */
  sq?: number;
  /** ciclo de passada (vista lado); galope usa corpo elástico */
  fase?: number; galope?: number;
  /** altura do salto */
  pulo?: number;
  /** patas da frente (sentado/empe): deslocamento do ponto de repouso */
  pataE?: P2; pataD?: P2; pernaE?: P2; pernaD?: P2;
  rabo?: number; // velocidade do rabo
  barriga?: number; // 0..1 cheio
  item?: React.ReactNode; itemPata?: React.ReactNode;
  pupila?: React.ReactNode;
  oculos?: number; // 0 = nos olhos, >0 = levantado (px); undefined = sem óculos
  coroa?: boolean; capa?: number; capaCor?: string;
  semPisca?: boolean; sombra?: boolean; coleiraSolta?: number; mastiga?: number; /** abertura da boca 0..1 quando fala */ fala?: number; tremor?: number; luz?: { cor: string; o: number };
  /** chapéu, touca, óculos de natação: espaço da cabeça, nunca some */
  acess?: React.ReactNode;
  /** gravata, roupão: presa à coleira (0,0 = medalha), nunca some */
  pescoco?: React.ReactNode;
}
const misturaO = (a: ExprO, b: ExprO, u: number): ExprO => {
  const m = (p: number | undefined, q: number | undefined, d = 0) => mix(p ?? d, q ?? d, u);
  return { abre: m(a.abre, b.abre), abreD: a.abreD === undefined && b.abreD === undefined ? undefined : mix(a.abreD ?? a.abre, b.abreD ?? b.abre, u), pup: m(a.pup, b.pup), sE: [m(a.sE[0], b.sE[0]), m(a.sE[1], b.sE[1])], sD: [m(a.sD[0], b.sD[0]), m(a.sD[1], b.sD[1])], boca: u > 0.4 ? b.boca : a.boca, lingua: m(a.lingua, b.lingua), orelhaE: m(a.orelhaE, b.orelhaE), orelhaD: m(a.orelhaD, b.orelhaD), rubor: m(a.rubor, b.rubor), brilho: m(a.brilho, b.brilho, 1), baba: m(a.baba, b.baba), palp: m(a.palp, b.palp) };
};
const resolve = (e: NomeExprO | LinhaExprO, t: number): ExprO => {
  if (typeof e === 'string') return EXPR_O[e];
  let i = 0; while (i < e.length - 1 && t >= e[i + 1][0]) i++;
  if (!i) return EXPR_O[e[0][1]];
  const u = clamp((t - e[i][0]) / 0.14);
  return misturaO(EXPR_O[e[i - 1][1]], EXPR_O[e[i][1]], u >= 1 ? 1 : E.back(u));
};

/** Cabeça em duas camadas: `parte="corpo"` (some) e `parte="objetos"` (nunca some). */
const Cabeca: React.FC<{ q: PropsOrelha; e: ExprO; parte: 'corpo' | 'objetos'; vira: number }> = ({ q, e, parte, vira }) => {
  const { t } = q; const id = 'o' + useId().replace(/[^a-zA-Z0-9]/g, '');
  const pis = q.semPisca ? 1 : pisca(t, 21);
  const ol: P2 = q.olhar ?? [ruido(t * 0.7, 81) * 0.3, ruido(t * 0.6, 82) * 0.15];
  const v = vira, mx = v * 52, my = 44 + (q.mastiga ? osc(t, 5.2, 5 * q.mastiga) : 0), ex = v * 24;
  if (parte === 'objetos') return (
    <g>
      {q.oculos !== undefined && <g transform={`translate(${ex} ${-24 - q.oculos}) rotate(${-q.oculos * 0.05})`}><path d="M-112 -8 L112 -8" {...S} strokeWidth={13} /><path d="M-104 -26 L-6 -26 C-2 22 -18 40 -56 40 C-96 40 -108 14 -104 -26 Z M104 -26 L6 -26 C2 22 18 40 56 40 C96 40 108 14 104 -26 Z" fill="#1B1630" {...S} strokeWidth={8} /><path d="M-88 -12 L-60 22 M-70 -14 L-48 12 M24 -12 L52 22 M42 -14 L64 12" stroke="#fff" strokeOpacity={0.5} strokeWidth={8} strokeLinecap="round" /></g>}
      {q.coroa && <g transform={`translate(${ex * 0.4 + 8} -112) rotate(${6 + osc(t, 0.8, 3)})`}><path d="M-78 0 L-92 -92 L-44 -46 L0 -118 L44 -46 L92 -92 L78 0 Q0 22 -78 0 Z" fill={COR.amareloForte} {...S} strokeWidth={8} /><path d="M-72 -14 Q0 8 72 -14" fill="none" stroke="#E0A020" strokeWidth={9} />{[[-92, -96], [0, -122], [92, -96]].map(([a, b], i) => <circle key={i} cx={a} cy={b} r={13} fill={i === 1 ? COR.vermelho : COR.ciano} {...S} strokeWidth={6} />)}<path d="M-14 -34 q14 -24 28 0 q-6 20 -14 24 q-8 -4 -14 -24 Z" fill={COR.vermelho} {...S} strokeWidth={5} /></g>}
      {q.acess && <g transform={`translate(${ex * 0.6} 0)`}>{q.acess}</g>}
      {q.item && <g transform={`translate(${mx * 1.1} ${my + 74})`}>{q.item}</g>}
    </g>
  );
  const oreE = mix(-78, 0, clamp(e.orelhaE, -0.2, 1.3)), oreD = -mix(0, 62, clamp(e.orelhaD, -0.2, 1));
  const olho = (lado: -1 | 1) => {
    const ab0 = lado > 0 && e.abreD !== undefined ? e.abreD : e.abre; const ab = ab0 * pis;
    const cx = lado * 52 + ex + (v > 0 ? (lado > 0 ? 6 * v : 8 * v) : 0), cy = -26; const rx = 40 * (v * lado > 0 ? 1 - Math.abs(v) * 0.14 : 1), ry = Math.max(0.1, 45 * ab);
    if (ab < 0.16) return <path key={`f${lado}`} d={`M${cx - 34} ${cy + 6} q34 ${ab0 < 0.1 ? -30 : 22} 68 0`} fill="none" {...S} strokeWidth={9} />;
    const px = cx + ol[0] * 17, py = cy + ol[1] * 16 * Math.min(1, ab), rp = 27 * Math.min(1.36, e.pup);
    return (
      <g key={`o${lado}`}>
        <clipPath id={`${id}${lado + 1}`}><ellipse cx={cx} cy={cy} rx={rx} ry={ry} /></clipPath>
        <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill="#fff" />
        <g clipPath={`url(#${id}${lado + 1})`}>
          {!q.pupila && <><circle cx={px} cy={py} r={rp} fill="#5A2E14" /><circle cx={px} cy={py + 2} r={rp * 0.76} fill="#1E0F12" /></>}
          {q.pupila ? <g transform={`translate(${px} ${py}) scale(${rp / 27})`}>{q.pupila}</g> : <><circle cx={px - rp * 0.32} cy={py - rp * 0.36} r={rp * 0.32 * Math.min(1.5, e.brilho ?? 1)} fill="#fff" /><circle cx={px + rp * 0.34} cy={py + rp * 0.34} r={rp * 0.17 * (e.brilho ?? 1)} fill="#fff" opacity={0.9} /></>}
          <ellipse cx={cx} cy={cy - ry * 0.92} rx={rx * 1.2} ry={ry * (0.34 + (e.palp ?? 0) * 2)} fill={COR.linha} opacity={0.16} />
          {(e.palp ?? 0) > 0.02 && <rect x={cx - rx} y={cy - ry} width={rx * 2} height={ry * 2 * e.palp!} fill={C1} stroke={COR.linha} strokeWidth={6} />}
        </g>
        <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill="none" {...S} strokeWidth={8} />
      </g>
    );
  };
  const sob = (lado: -1 | 1) => { const [h, a] = lado < 0 ? e.sE : e.sD; const cx = lado * 52 + ex; return <path key={`s${lado}`} d="M-26 0 Q0 -13 26 0" fill="none" stroke={C3} strokeWidth={15} strokeLinecap="round" transform={`translate(${cx} ${-86 - h}) rotate(${-lado * a})`} />; };
  const ling = clamp(e.lingua ?? 0, 0, 1.2);
  const lingua = (yy: number, w = 24) => ling > 0.05 && <g transform={`translate(${mx + 2} ${my + yy}) rotate(${osc(t, 2.2, 4)})`}><path d={`M${-w} 0 L${-w} ${46 * ling} a${w} ${w} 0 0 0 ${w * 2} 0 L${w} 0 Z`} fill={COR.lingua} {...S} strokeWidth={6} /><path d={`M0 4 L0 ${44 * ling}`} stroke="#C94A52" strokeWidth={5} strokeLinecap="round" /></g>;
  const fech = `M${mx} ${my - 14} L${mx} ${my} M${mx - 34} ${my - 2} Q${mx - 16} ${my + 20} ${mx} ${my} Q${mx + 16} ${my + 20} ${mx + 34} ${my - 2}`;
  let boca: React.ReactNode;
  if (q.fala !== undefined) { const h = 10 + clamp(q.fala) * 74, w = 40 + clamp(q.fala) * 18; boca = <><path d={`M${mx - w} ${my - 2} Q${mx} ${my - 14} ${mx + w} ${my - 2} C${mx + w} ${my + h} ${mx - w} ${my + h} ${mx - w} ${my - 2} Z`} fill={COR.boca} {...S} />{h > 34 && <path d={`M${mx - w * 0.6} ${my + h * 0.56} Q${mx} ${my + h * 0.26} ${mx + w * 0.6} ${my + h * 0.56} Q${mx} ${my + h * 0.82} ${mx - w * 0.6} ${my + h * 0.56} Z`} fill={COR.lingua} />}</>; } else switch (e.boca) {
    case 'sorriso': boca = <>{lingua(12)}<path d={`M${mx} ${my - 14} L${mx} ${my} M${mx - 58} ${my - 12} Q${mx - 26} ${my + 26} ${mx} ${my} Q${mx + 26} ${my + 26} ${mx + 58} ${my - 12}`} fill="none" {...S} /></>; break;
    case 'aberta': boca = <><path d={`M${mx - 44} ${my - 2} Q${mx} ${my - 14} ${mx + 44} ${my - 2} C${mx + 40} ${my + 62} ${mx - 40} ${my + 62} ${mx - 44} ${my - 2} Z`} fill={COR.boca} {...S} />{ling > 0.05 ? lingua(18, 22) : <path d={`M${mx - 26} ${my + 36} Q${mx} ${my + 14} ${mx + 26} ${my + 36} Q${mx} ${my + 50} ${mx - 26} ${my + 36} Z`} fill={COR.lingua} />}<path d={`M${mx - 30} ${my + 1} l8 15 l10 -16 M${mx + 30} ${my + 1} l-8 15 l-10 -16`} fill="#fff" {...S} strokeWidth={4} /></>; break;
    case 'sapeca': boca = <><path d={`M${mx} ${my - 14} L${mx - 2} ${my + 2} M${mx - 40} ${my + 2} Q${mx - 18} ${my + 22} ${mx - 2} ${my + 2} Q${mx + 34} ${my + 30} ${mx + 68} ${my - 24}`} fill="none" {...S} /><path d={`M${mx + 24} ${my + 13} l7 17 l12 -22`} fill="#fff" {...S} strokeWidth={5} /></>; break;
    case 'dentes': boca = <><path d={`M${mx - 60} ${my - 14} Q${mx} ${my + 20} ${mx + 72} ${my - 26} C${mx + 62} ${my + 42} ${mx - 44} ${my + 50} ${mx - 60} ${my - 14} Z`} fill="#fff" {...S} /><path d={`M${mx - 50} ${my + 10} Q${mx + 6} ${my + 34} ${mx + 62} ${my}`} fill="none" {...S} strokeWidth={5} />{[-34, -14, 8, 30, 50].map((k) => <path key={k} d={`M${mx + k} ${my - 2 + (k > 20 ? -8 : 4)} l1 ${28}`} {...S} strokeWidth={4} />)}</>; break;
    case 'triste': boca = <path d={`M${mx} ${my - 14} L${mx} ${my + 2} M${mx - 34} ${my + 20} Q${mx - 14} ${my - 4} ${mx} ${my + 6} Q${mx + 14} ${my - 4} ${mx + 34} ${my + 20}`} fill="none" {...S} />; break;
    case 'cheia': boca = <><circle cx={mx - 62} cy={my + 4 + osc(t, 5.2, 5)} r={34} fill={C2} {...S} /><circle cx={mx + 62} cy={my + 4 - osc(t, 5.2, 5)} r={34} fill={C2} {...S} /><path d={`M${mx - 74} ${my - 14} h148 v36 h-148 Z`} fill={C2} /><path d={`M${mx} ${my - 14} L${mx} ${my} M${mx - 24} ${my + 4} Q${mx} ${my + 18} ${mx + 24} ${my + 4}`} fill="none" {...S} /></>; break;
    case 'o': boca = <><path d={`M${mx} ${my - 14} L${mx} ${my - 4}`} {...S} /><ellipse cx={mx} cy={my + 16} rx={15} ry={19} fill={COR.boca} {...S} /></>; break;
    default: boca = <>{ling > 0.05 && lingua(8, 20)}<path d={fech} fill="none" {...S} /></>;
  }
  return (
    <g>
      {/* orelha caída (direita) por trás */}
      <g transform={`rotate(${oreD + osc(t, 1.3, 3) + ruido(t * 1.4, 8) * 2} 88 -84)`}><path d="M46 -106 C104 -146 172 -104 182 -22 C186 24 154 46 134 20 C118 -6 108 -44 92 -62 Z" fill={C3} {...S} /><path d="M112 -86 C146 -70 160 -30 156 6" fill="none" stroke="#8F4F1B" strokeWidth={9} strokeLinecap="round" opacity={0.6} /></g>
      {/* orelha em pé (esquerda) */}
      <g transform={`rotate(${oreE + osc(t, 1.1, 2.4, 0.3) + eco((t * 0.37) % 1 * 2.7, 0, 5, 7) * 5} -78 -86)`}><path d="M-112 -58 C-160 -130 -166 -206 -140 -250 C-94 -224 -42 -166 -26 -108 Z" fill={C3} {...S} /><path d="M-104 -92 C-130 -140 -138 -186 -128 -212 C-102 -190 -72 -156 -58 -122 Z" fill="#F2A08C" /></g>
      <path d="M0 -122 C80 -122 128 -72 128 -6 C154 8 154 62 122 80 C86 108 -86 108 -122 80 C-154 62 -154 8 -128 -6 C-128 -72 -80 -122 0 -122 Z" fill={C1} {...S} />
      <path d="M-104 -50 C-92 -98 -40 -114 4 -114 C-40 -96 -76 -70 -88 -34 Z" fill={C4} opacity={0.85} />
      <path d={`M${ex - 20} -118 Q${ex} -60 ${mx - 8} -4 L${mx + 10} -4 Q${ex + 10} -60 ${ex + 22} -118 Z`} fill={C2} opacity={0.9} />
      <ellipse cx={52 + ex} cy={-28} rx={58} ry={60} fill={C3} opacity={0.42} />
      <path d="M-122 78 C-86 106 86 106 122 78 C112 100 60 104 0 104 C-60 104 -112 100 -122 78 Z" fill={COR.linha} opacity={0.14} />
      <path d={`M${mx - 86} 34 C${mx - 88} -10 ${mx - 40} -14 ${mx} -2 C${mx + 40} -14 ${mx + 88 + v * 14} -10 ${mx + 86 + v * 16} 34 C${mx + 84 + v * 10} 84 ${mx + 40} 98 ${mx} 98 C${mx - 40} 98 ${mx - 84} 84 ${mx - 86} 34 Z`} fill={C2} />
      {[-1, 1].map((l) => <g key={l} fill={C3} opacity={0.75}>{[[46, 30], [60, 44], [40, 50]].map(([a, b], i) => <circle key={i} cx={mx + l * a} cy={b} r={3.6} />)}</g>)}
      {(e.rubor ?? 0) > 0.05 && [-1, 1].map((l) => <ellipse key={l} cx={l * 98 + ex * 0.5} cy={34} rx={24} ry={15} fill="#F2735E" opacity={0.42 * e.rubor!} />)}
      {olho(-1)}{olho(1)}{sob(-1)}{sob(1)}
      {boca}
      <path d={`M${mx - 30} 4 C${mx - 26} -14 ${mx + 26} -14 ${mx + 30} 4 C${mx + 28} 26 ${mx + 10} 34 ${mx} 34 C${mx - 10} 34 ${mx - 28} 26 ${mx - 30} 4 Z`} fill="#2A1A2A" /><ellipse cx={mx - 8} cy={2} rx={11} ry={5} fill="#fff" opacity={0.65} />
      {(e.baba ?? 0) > 0.1 && [0, 1].map((k) => { const p = (t * 0.7 + k * 0.5) % 1; return <path key={k} d={`M${mx + (k ? 40 : -38)} ${my + 18 + p * p * 190} q-10 ${22 + p * 10} 0 ${28 + p * 14} q10 -8 0 ${-28 - p * 14}`} fill="#BFEBFF" {...S} strokeWidth={4} opacity={e.baba! * (1 - p)} />; })}
      {q.luz && q.luz.o > 0.01 && <path d="M0 -122 C80 -122 128 -72 128 -6 C154 8 154 62 122 80 C86 108 -86 108 -122 80 C-154 62 -154 8 -128 -6 C-128 -72 -80 -122 0 -122 Z" fill={q.luz.cor} opacity={q.luz.o} style={{ mixBlendMode: 'soft-light' }} />}
    </g>
  );
};
const Tubo: React.FC<{ a: P2; b: P2; c: P2; w: number; cor: string }> = ({ a, b, c, w, cor }) => { const p = `M${a[0]} ${a[1]} Q${c[0]} ${c[1]} ${b[0]} ${b[1]}`; return <g fill="none" strokeLinecap="round"><path d={p} stroke={COR.linha} strokeWidth={w + 14} /><path d={p} stroke={cor} strokeWidth={w} /></g>; };
const Patinha: React.FC<{ x: number; y: number; r?: number; s?: number }> = ({ x, y, r = 0, s = 1 }) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}><path d="M-34 0 C-38 -30 -16 -38 4 -38 C28 -38 44 -24 42 0 C40 10 -30 10 -34 0 Z" fill={C2} {...S} strokeWidth={6} /><path d="M6 -10 L6 2 M22 -10 L22 1" {...S} strokeWidth={5} /></g>;
const Coleira: React.FC<{ t: number; w?: number; visivel: number; bal?: number; extra?: React.ReactNode }> = ({ t, w = 78, visivel, bal = 0, extra }) => (
  <g>
    {visivel < 0.95 && <path d={`M${-w} -6 C${-w} -34 ${w} -34 ${w} -6`} fill="none" stroke={COR.linha} strokeWidth={34} opacity={1 - visivel} strokeLinecap="round" />}
    {visivel < 0.95 && <path d={`M${-w} -6 C${-w} -34 ${w} -34 ${w} -6`} fill="none" stroke="#9E1F2C" strokeWidth={22} opacity={1 - visivel} strokeLinecap="round" />}
    <path d={`M${-w} -4 C${-w * 0.8} 34 ${w * 0.8} 34 ${w} -4`} fill="none" stroke={COR.linha} strokeWidth={38} strokeLinecap="round" />
    <path d={`M${-w} -4 C${-w * 0.8} 34 ${w * 0.8} 34 ${w} -4`} fill="none" stroke="#E5364A" strokeWidth={24} strokeLinecap="round" />
    {[-0.6, 0.6].map((k) => <circle key={k} cx={k * w} cy={16} r={6} fill={COR.amarelo} />)}
    {extra && <g transform={`translate(0 34) rotate(${bal})`}>{extra}</g>}
    {!extra && <g transform={`translate(0 40) rotate(${osc(t, 2.6, 9) + bal})`}><circle cy={22} r={27} fill={COR.amareloForte} {...S} /><text y={34} textAnchor="middle" fontFamily="Poppins" fontWeight={900} fontSize={34} fill="#B8741A">O</text><path d="M-14 8 q8 -10 18 -8" stroke="#fff" strokeWidth={6} fill="none" strokeLinecap="round" /></g>}
  </g>
);
/** Só a cabeça (para montagens como o Orelha musculoso). */
export const CabecaOrelha: React.FC<PropsOrelha> = (q) => { const e = resolve(q.expr ?? 'neutro', q.t); const tr = `translate(${q.x ?? 0} ${q.y ?? 0}) rotate(${(q.cabRot ?? 0) + ruido(q.t * 0.6, 33) * 2}) scale(${q.s ?? 1})`; return <g transform={tr}><g opacity={q.corpo ?? 1}><Cabeca q={q} e={e} parte="corpo" vira={q.vira ?? 0} /></g><Cabeca q={q} e={e} parte="objetos" vira={q.vira ?? 0} /></g>; };

export const Orelha: React.FC<PropsOrelha> = (q) => {
  const { t, x = 0, y = 0, s = 1, rot = 0, flip, vista = 'sentado', corpo = 1, pulo = 0, sombra = true, tremor = 0, barriga = 0 } = q;
  const e = resolve(q.expr ?? 'neutro', t);
  const resp = osc(t, 0.5, 1); const sq = (q.sq ?? 1) * (1 + resp * 0.012), sx = 1 + (1 - sq) * 0.7;
  const jx = ruido(t * 32, 5) * tremor * 6, jy = ruido(t * 32, 6) * tremor * 4;
  const rabo = osc(t, 1.2 + (q.rabo ?? 1) * 1.6, 20 * Math.min(1.4, q.rabo ?? 1));
  const cab = (cx: number, cy: number, r: number, es: number, vira: number) => {
    const tr = `translate(${cx + (q.cabX ?? 0)} ${cy + (q.cabY ?? 0) - resp * 2}) rotate(${r + (q.cabRot ?? 0) + ruido(t * 0.6, 33) * 2}) scale(${es})`;
    return [<g key="c" transform={tr} opacity={corpo}><Cabeca q={q} e={e} parte="corpo" vira={vira} /></g>, <g key="o" transform={tr}><Cabeca q={q} e={e} parte="objetos" vira={vira} /></g>];
  };
  const cs = q.coleiraSolta ?? 0;
  let miolo: React.ReactNode;
  if (vista === 'lado') {
    const f = q.fase, g = q.galope ?? 0, anda = f !== undefined;
    const pe = (fa: number): [number, number, number] => {
      if (!anda) return [0, 0, 0];
      const u = (((f! + fa) % 1) + 1) % 1, a = mix(40, 118, g), h = mix(28, 66, g);
      return u < 0.5 ? [a * (1 - 4 * u), 0, 0] : [mix(-a, a, E.io((u - 0.5) * 2)), -Math.sin((u - 0.5) * TAU) * h, mix(38, -20, (u - 0.5) * 2)];
    };
    const p = g > 0.5 ? [pe(0), pe(0.12), pe(0.5), pe(0.62)] : [pe(0), pe(0.5), pe(0.75), pe(0.25)];
    const ph = anda ? f! * TAU : 0;
    const bob = anda ? -Math.abs(Math.sin(ph)) * mix(9, 30, g) : resp * 2, pitch = anda ? Math.sin(ph + 0.6) * mix(1.5, 9, g) : 0, est = anda ? 1 + Math.sin(ph * 1) * 0.13 * g : 1;
    const perna = (bx: number, pp: [number, number, number], cor: string, tras: boolean) => <g><Tubo a={[bx, -112 + bob]} b={[bx + pp[0], -30 + pp[1]]} c={[bx + pp[0] * 0.3 + (tras ? -26 : 12), -62 + pp[1] * 0.4 + bob * 0.5]} w={38} cor={cor} /><Patinha x={bx + pp[0] + 2} y={-4 + pp[1]} r={pp[2]} s={0.86} /></g>;
    const bar = 1 + barriga * 0.7;
    miolo = (
      <>
        <g opacity={corpo}>
          {perna(-96, p[0], C3, true)}{perna(96, p[2], C3, false)}
          <g transform={`translate(0 ${bob}) rotate(${pitch} 0 -140)`}>
            <g transform={`rotate(${rabo - g * 18} -140 -168)`}><path d="M-122 -156 C-178 -166 -224 -214 -214 -268 C-190 -290 -170 -262 -174 -236 C-160 -204 -130 -198 -104 -188 Z" fill={C1} {...S} /><path d="M-214 -268 C-190 -290 -170 -262 -174 -236 C-190 -232 -208 -244 -214 -268 Z" fill={C2} {...S} strokeWidth={5} /></g>
            <g transform={`translate(0 -140) scale(${est} ${sq / Math.sqrt(est)}) translate(0 140)`}>
              <path d={`M-150 -146 C-156 -218 -82 -228 0 -216 C72 -232 152 -218 150 -138 C148 ${-78 + 30 * (bar - 1)} 64 ${-72 + 50 * (bar - 1)} 0 ${-72 + 50 * (bar - 1)} C-72 ${-72 + 50 * (bar - 1)} -146 -80 -150 -146 Z`} fill={C1} {...S} />
              <path d="M-120 -84 C-60 -106 70 -106 128 -92 C100 -70 -80 -66 -120 -84 Z" fill={C2} /><path d="M-96 -214 C-60 -226 -20 -220 10 -216 C-14 -190 -70 -186 -96 -214 Z" fill={C3} opacity={0.5} />
            </g>
          </g>
          {perna(-118, p[1], C1, true)}{perna(118, p[3], C1, false)}
        </g>
        <g transform={`translate(0 ${bob}) rotate(${pitch} 0 -140)`}>
          <g transform={`translate(134 ${-178 - cs}) rotate(6) scale(.92)`}><Coleira t={t} w={78} visivel={corpo} extra={q.pescoco} bal={anda ? -g * 30 : 0} /></g>
          {cab(158, -270 - g * 6, g * 4, 0.94, q.vira ?? 0.82)}
        </g>
      </>
    );
  } else if (vista === 'barriga') {
    const R = mix(120, 205, barriga); const bal = osc(t, 0.45, 3);
    miolo = (
      <>
        <g opacity={corpo}>
          <g transform={`rotate(${rabo * 0.5} ${R * 0.9} -40)`}><path d={`M${R * 0.86} -50 C${R + 60} -30 ${R + 110} -46 ${R + 120} -84 C${R + 96} -100 ${R + 80} -84 ${R + 60} -76 L${R * 0.8} -100 Z`} fill={C1} {...S} /></g>
          <Tubo a={[-R * 0.5, -R * 1.2]} b={[-R * 0.66 + bal, -R * 1.72]} c={[-R * 0.7, -R * 1.5]} w={38} cor={C3} /><Patinha x={-R * 0.7 + bal} y={-R * 1.76} r={-70} s={0.82} />
          <Tubo a={[R * 0.6, -R * 1.1]} b={[R * 0.86 - bal, -R * 1.56]} c={[R * 0.72, -R * 1.4]} w={40} cor={C3} /><Patinha x={R * 0.88 - bal} y={-R * 1.6} r={-30} s={0.86} />
          <g transform={`translate(0 ${-R * 0.72}) scale(${1 + resp * 0.012} ${1 + resp * 0.03}) translate(0 ${R * 0.72})`}>
            <path d={`M${-R * 1.24} -6 C${-R * 1.5} ${-R * 0.9} ${-R * 0.8} ${-R * 1.55} 0 ${-R * 1.55} C${R * 0.8} ${-R * 1.55} ${R * 1.5} ${-R * 0.9} ${R * 1.2} -6 Z`} fill={C1} {...S} strokeWidth={8} />
            <path d={`M${-R * 0.9} -${R * 0.3} C${-R * 1.1} ${-R * 1} ${-R * 0.6} ${-R * 1.48} 0 ${-R * 1.48} C${R * 0.6} ${-R * 1.48} ${R * 1.1} ${-R * 1} ${R * 0.86} -${R * 0.3} C${R * 0.5} -4 ${-R * 0.5} -4 ${-R * 0.9} -${R * 0.3} Z`} fill={C2} />
            <path d={`M-10 ${-R * 0.98} l20 14 M10 ${-R * 0.98} l-20 14`} {...S} strokeWidth={6} /><path d={`M${-R * 0.5} ${-R * 1.24} Q${-R * 0.2} ${-R * 1.42} ${R * 0.1} ${-R * 1.4}`} stroke="#fff" strokeWidth={14} strokeLinecap="round" fill="none" opacity={0.7} />
          </g>
          <Tubo a={[-R * 0.72, -R * 0.9]} b={[-R * 0.36, -R * 1.02 + resp * 6]} c={[-R * 0.7, -R * 1.2]} w={38} cor={C1} /><Patinha x={-R * 0.3} y={-R * 0.96 + resp * 6} r={6} s={0.86} />
          <Tubo a={[R * 0.84, -R * 0.6]} b={[R * 1.26 + bal, -R * 0.92]} c={[R * 1.14, -R * 0.56]} w={42} cor={C1} /><Patinha x={R * 1.3 + bal} y={-R * 0.98} r={-50} s={0.95} />
        </g>
        <g transform={`translate(${-R * 1.0} -96) rotate(-34) scale(.95)`}><Coleira t={t} w={80} visivel={corpo} extra={q.pescoco} /></g>
        {cab(-R * 1.36, -138, -20, 0.98, q.vira ?? 0.1)}
      </>
    );
  } else if (vista === 'empe') {
    const pE = q.pataE ?? [0, 0], pD = q.pataD ?? [0, 0], lE = q.pernaE ?? [0, 0], lD = q.pernaD ?? [0, 0]; const w = 1 + barriga * 0.6, cp = q.capa;
    const mE: P2 = [-112 + pE[0], -178 + pE[1]], mD: P2 = [112 + pD[0], -178 + pD[1]];
    const o = (k: number) => osc(t, 1.7, 1, k);
    miolo = (
      <>
        {cp !== undefined && <path d={`M-60 -300 C${-120 - cp * 60} -240 ${-190 - cp * 170} ${-150 + o(0) * 20} ${-150 - cp * 330} ${-30 - cp * 60 + o(0.2) * 44} C${-110 - cp * 240} ${-10 + o(0.35) * 40} ${-60 - cp * 160} ${-40 + o(0.5) * 30} -40 -20 L70 -30 L66 -300 Z`} fill={q.capaCor ?? COR.vermelho} {...S} strokeWidth={8} />}
        <g opacity={corpo}>
          <g transform={`rotate(${rabo} 60 -90)`}><path d="M50 -84 C110 -60 168 -86 176 -138 C152 -160 134 -138 132 -122 C112 -100 84 -112 60 -122 Z" fill={C1} {...S} /></g>
          {([[-1, lE], [1, lD]] as [number, P2][]).map(([l, d]) => <g key={l}><Tubo a={[l * 44, -84]} b={[l * 56 + d[0], -30 + d[1]]} c={[l * 58 + d[0] * 0.3, -56 + d[1] * 0.6]} w={48} cor={C1} /><Patinha x={l * 58 + d[0]} y={-2 + d[1]} r={d[1] < -20 ? -l * 40 : 0} s={1.06} /></g>)}
          <g transform={`translate(0 -60) scale(${sx * w} ${sq}) translate(0 60)`}><path d="M-84 -90 C-100 -180 -70 -286 0 -286 C70 -286 100 -180 84 -90 C78 -46 -78 -46 -84 -90 Z" fill={C1} {...S} /><path d="M-52 -92 C-64 -170 -40 -262 0 -262 C40 -262 64 -170 52 -92 C44 -60 -44 -60 -52 -92 Z" fill={C2} /></g>
        </g>
        {cab(0, -372 - (sq - 1) * 160, 0, 0.98, q.vira ?? 0)}
        <g transform={`translate(0 ${-276 - (sq - 1) * 110 - cs}) scale(.86)`}><Coleira t={t} w={76} visivel={corpo} extra={q.pescoco} /></g>
        <g opacity={corpo}>
          <Tubo a={[-66, -246]} b={mE} c={[(-66 + mE[0]) / 2 - 46, (-246 + mE[1]) / 2 + 14]} w={38} cor={C1} /><Patinha x={mE[0]} y={mE[1] + 14} s={0.84} />
          <Tubo a={[66, -246]} b={mD} c={[(66 + mD[0]) / 2 + 46, (-246 + mD[1]) / 2 + 14]} w={38} cor={C1} /><g transform={`translate(${mD[0]} ${mD[1] + 14}) scale(-1 1)`}><Patinha x={0} y={0} s={0.84} /></g>
        </g>
        {q.itemPata && <g transform={`translate(${mD[0]} ${mD[1]})`}>{q.itemPata}</g>}
      </>
    );
  } else {
    const pE = q.pataE ?? [0, 0], pD = q.pataD ?? [0, 0]; const w = 1 + barriga * 0.55;
    const pata = (l: -1 | 1, d: P2) => { const b: P2 = [l * 42 + d[0], -30 + d[1]]; const alta = d[1] < -14; return <g key={l}><Tubo a={[l * 46, -168]} b={b} c={[l * (52 + (alta ? 54 : 0)) + d[0] * 0.2, -92 + d[1] * 0.35]} w={44} cor={C1} /><g transform={`translate(${b[0]} ${b[1] + 26}) scale(${l} 1)`}><Patinha x={0} y={0} r={alta ? -24 : 0} s={0.98} /></g></g>; };
    miolo = (
      <>
        <g opacity={corpo}>
          <g transform={`rotate(${rabo} 92 -52)`}><path d="M84 -40 C142 -18 206 -50 212 -112 C186 -136 164 -112 164 -92 C142 -66 112 -76 90 -86 Z" fill={C1} {...S} /><path d="M212 -112 C186 -136 164 -112 164 -92 C178 -84 200 -92 212 -112 Z" fill={C2} {...S} strokeWidth={5} /></g>
          <g transform={`scale(${sx} ${sq})`}>
            {[-1, 1].map((l) => <g key={l} transform={`scale(${l} 1)`}><path d={`M${58 * w} -6 C${50} -90 ${84 * w} -120 ${118 * w} -92 C${146 * w} -66 ${142 * w} -18 ${126 * w} -4 Z`} fill={C1} {...S} /><Patinha x={118 * w} y={2} s={1.02} /></g>)}
            <path d={`M${-74 * w} -40 C${-112 * w} -130 -84 -262 0 -262 C84 -262 ${112 * w} -130 ${74 * w} -40 C${60 * w} -8 ${-60 * w} -8 ${-74 * w} -40 Z`} fill={C1} {...S} /><path d={`M${-48 * w} -60 C${-72 * w} -130 -50 -236 0 -236 C50 -236 ${72 * w} -130 ${48 * w} -60 C${36 * w} -34 ${-36 * w} -34 ${-48 * w} -60 Z`} fill={C2} />
          </g>
          {pata(-1, pE)}
          {pD[1] > -60 && pata(1, pD)}
        </g>
        {/* com objeto na boca, a coleira passa para trás da cabeça */}
        {q.item && <g transform={`translate(0 ${-246 * sq - cs}) scale(.95)`}><Coleira t={t} w={80} visivel={corpo} extra={q.pescoco} /></g>}
        {cab(0, -346 * sq, 0, 1, q.vira ?? 0)}
        {!q.item && <g transform={`translate(0 ${-246 * sq - cs}) scale(.95)`}><Coleira t={t} w={80} visivel={corpo} extra={q.pescoco} /></g>}
        {pD[1] <= -60 && <g opacity={corpo}>{pata(1, pD)}</g>}
        {q.itemPata && <g transform={`translate(${42 + pD[0]} ${-30 + pD[1]})`}>{q.itemPata}</g>}
      </>
    );
  }
  return (
    <g>
      {sombra && corpo > 0.02 && <ellipse cx={x} cy={y + 2} rx={(vista === 'barriga' ? 330 : vista === 'lado' ? 180 : 170) * s * (1 - clamp(pulo / 900))} ry={20 * s} fill={COR.linha} opacity={0.22 * corpo} />}
      <g transform={`translate(${x + jx} ${y - pulo + jy}) rotate(${rot}) scale(${flip ? -s : s} ${s})`}>{miolo}</g>
    </g>
  );
};
