import React, { useId } from 'react';
import { Def } from '../config/personagens';
import { COR, TRACO } from '../config/tema';
import { EXPR, Expr, LinhaExpr, misturaExpr, NomeExpr } from '../config/expressoes';
import { P2, clamp, E, mix, osc, pisca as piscaFn, ruido } from '../animations/anim';
import { Cabeca, escurece } from './Cabeca';

export type FormaMao = 'relax' | 'punho' | 'aberta' | 'aponta' | 'joinha' | 'segura';
export interface Pose {
  /** inclinação do tronco em graus (gira no quadril) */
  inclina?: number;
  /** achatamento: >1 estica, <1 achata */
  sq?: number;
  cabRot?: number;
  cabX?: number;
  cabY?: number;
  /** mãos relativas ao centro dos ombros. E = lado esquerdo da tela */
  maoE?: P2;
  maoD?: P2;
  /** curvatura do cotovelo: + para fora, - para dentro */
  cotE?: number;
  cotD?: number;
  formaE?: FormaMao;
  formaD?: FormaMao;
  rotE?: number;
  rotD?: number;
  peE?: [number, number, number];
  peD?: [number, number, number];
  quadril?: number;
  atrasE?: boolean;
  atrasD?: boolean;
  /** mãos desenhadas na frente da cabeça */
  naFrente?: boolean;
}
export interface PropsPers {
  d: Def;
  t: number;
  x?: number;
  y?: number;
  s?: number;
  rot?: number;
  flip?: boolean;
  vista?: 'frente' | 'lado' | 'costas';
  p?: Pose;
  expr?: NomeExpr | LinhaExpr;
  olhar?: P2;
  vira?: number;
  fala?: number;
  semPisca?: boolean;
  sombra?: boolean;
  flutua?: boolean;
  itemE?: React.ReactNode;
  itemD?: React.ReactNode;
  brilhoOlhos?: number;
  lagrima?: number;
  luzRosto?: { cor: string; o: number };
  /** borda de luz atrás do personagem */
  contraluz?: string;
  opacidade?: number;
  tremor?: number;
  capa?: number; // 0..1 abertura da capa do vilão
  capaAlt?: number; // 1 = comprimento normal; menor quando está sentado no chão
  faixa?: string; // faixa com texto (ex.: MAIS INÚTIL)
  congelado?: boolean;
  /** acessório no espaço da cabeça (centro do rosto = 0,0; topo ≈ -160) */
  chapeu?: React.ReactNode;
  /** crachá, colar ou faixa no espaço do tronco (0,0 = meio do peito) */
  peito?: React.ReactNode;
}

export const resolveExpr = (expr: NomeExpr | LinhaExpr, t: number): Expr => {
  if (typeof expr === 'string') return EXPR[expr];
  let i = 0;
  while (i < expr.length - 1 && t >= expr[i + 1][0]) i++;
  if (i === 0) return EXPR[expr[0][1]];
  const u = clamp((t - expr[i][0]) / 0.15);
  return misturaExpr(EXPR[expr[i - 1][1]], EXPR[expr[i][1]], u >= 1 ? 1 : E.back(u));
};

/** membro flexível: contorno por baixo, cor por cima */
const Membro: React.FC<{ a: P2; b: P2; compr: number; dobra: number; w: number; cor: string; corPonta?: string; corte?: number }> = ({ a, b, compr, dobra, w, cor, corPonta, corte = 40 }) => {
  const dx = b[0] - a[0], dy = b[1] - a[1];
  const dist = Math.hypot(dx, dy) || 1;
  const falta = Math.sqrt(Math.max(0, compr * compr - dist * dist)) * 0.5;
  const nx = -dy / dist, ny = dx / dist;
  const h = falta * dobra * 1.5;
  const c: P2 = [(a[0] + b[0]) / 2 + nx * h, (a[1] + b[1]) / 2 + ny * h];
  const path = `M${a[0]} ${a[1]} Q${c[0]} ${c[1]} ${b[0]} ${b[1]}`;
  return (
    <g fill="none" strokeLinecap="round">
      <path d={path} stroke={COR.linha} strokeWidth={w + TRACO * 2} />
      <path d={path} stroke={corPonta ?? cor} strokeWidth={w} />
      {corPonta && <path d={path} stroke={COR.linha} strokeWidth={w} pathLength={100} strokeDasharray={`${corte + 2.6} 200`} strokeLinecap="butt" />}
      {corPonta && <path d={path} stroke={cor} strokeWidth={w} pathLength={100} strokeDasharray={`${corte} 200`} strokeLinecap="butt" />}
      {corPonta && <circle cx={a[0]} cy={a[1]} r={w / 2} fill={cor} />}
      <path d={path} stroke="#000" strokeOpacity={0.1} strokeWidth={w * 0.34} transform={`translate(${w * 0.24} 0)`} />
    </g>
  );
};
/** tangente final do membro, para orientar a mão */
const angMembro = (a: P2, b: P2, compr: number, dobra: number) => {
  const dx = b[0] - a[0], dy = b[1] - a[1], dist = Math.hypot(dx, dy) || 1;
  const h = Math.sqrt(Math.max(0, compr * compr - dist * dist)) * 0.75 * dobra;
  const c: P2 = [(a[0] + b[0]) / 2 - (dy / dist) * h, (a[1] + b[1]) / 2 + (dx / dist) * h];
  return (Math.atan2(b[1] - c[1], b[0] - c[0]) * 180) / Math.PI;
};
const limita = (a: P2, b: P2, compr: number): P2 => {
  const dx = b[0] - a[0], dy = b[1] - a[1], d = Math.hypot(dx, dy);
  return d <= compr ? b : [a[0] + (dx / d) * compr, a[1] + (dy / d) * compr];
};

/** Mão desenhada apontando para +x; lado espelha o polegar */
const Mao: React.FC<{ x: number; y: number; rot: number; forma: FormaMao; pele: string; lado: number; item?: React.ReactNode }> = ({ x, y, rot, forma, pele, lado, item }) => {
  const S = { fill: pele, stroke: COR.linha, strokeWidth: TRACO, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const };
  const dedo = (a: number, l: number, w = 21, ox = 10, oy = 0) => <g transform={`translate(${ox} ${oy}) rotate(${a})`}><path d={`M0 0 L${l} 0`} stroke={COR.linha} strokeWidth={w + TRACO * 1.7} strokeLinecap="round" /><path d={`M0 0 L${l} 0`} stroke={pele} strokeWidth={w} strokeLinecap="round" /></g>;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(1 ${lado})`}>
      {item && forma === 'segura' && <g transform={`scale(1 ${lado}) rotate(${-rot})`}>{item}</g>}
      {forma === 'aberta' && <>{dedo(-34, 36, 19, 12, -10)}{dedo(-10, 44, 19, 14, -3)}{dedo(14, 42, 19, 14, 5)}{dedo(74, 32, 20, 0, 12)}</>}
      {forma === 'aponta' && dedo(0, 54, 21, 12, -4)}
      {forma === 'joinha' && dedo(-90, 44, 23, 4, -6)}
      <circle cx={6} cy={0} r={34} {...S} />
      {forma === 'aberta' && <circle cx={7} cy={0} r={28} fill={pele} />}
      {(forma === 'relax' || forma === 'segura') && <path d="M16 -10 q14 10 0 22" fill="none" stroke={COR.linha} strokeOpacity={0.55} strokeWidth={5} strokeLinecap="round" />}
      {(forma === 'punho' || forma === 'aponta' || forma === 'joinha') && <path d="M20 -18 q10 6 2 12 M22 -4 q10 6 0 13 M18 11 q8 5 -2 11" fill="none" stroke={COR.linha} strokeOpacity={0.55} strokeWidth={5} strokeLinecap="round" />}
    </g>
  );
};

const Pe: React.FC<{ x: number; y: number; rot: number; cor: string; lado: boolean; s: number; esp: number; chinelo?: string }> = ({ x, y, rot, cor, lado, s, esp, chinelo }) => (
  <g transform={`translate(${x} ${y}) scale(${s * esp} ${s}) rotate(${rot} ${lado ? (rot > 0 ? 58 : -32) : 0} 0)`}>
    {chinelo ? (lado ? (
      <g stroke={COR.linha} strokeWidth={TRACO} strokeLinejoin="round" strokeLinecap="round"><path d="M-34 -12 C-40 -40 -24 -58 -4 -54 C16 -48 40 -36 66 -32 Q82 -24 74 -12 Z" fill={cor} /><path d="M-26 -18 q8 -12 18 -4 M34 -20 q10 -6 18 0" stroke="#7A4A2A" strokeWidth={9} /><path d="M52 -14 v-12 M64 -14 v-10" strokeWidth={4} /><rect x={-46} y={-14} width={130} height={17} rx={8} fill={chinelo} /><path d="M40 -14 Q30 -50 -2 -52" fill="none" strokeWidth={17} /><path d="M40 -14 Q30 -50 -2 -52" fill="none" stroke={chinelo} strokeWidth={8} /></g>
    ) : (
      <g stroke={COR.linha} strokeWidth={TRACO} strokeLinejoin="round" strokeLinecap="round"><path d="M-46 -6 C-50 -34 -28 -56 0 -56 C28 -56 50 -34 46 -6 Z" fill={cor} /><path d="M-32 -14 q10 -12 20 0 M12 -40 q12 -4 16 8 M22 -12 q8 -8 14 0" stroke="#7A4A2A" strokeWidth={9} fill="none" /><path d="M-26 -6 v-11 M-9 -6 v-13 M9 -6 v-13 M26 -6 v-11" strokeWidth={4} /><rect x={-56} y={-9} width={112} height={18} rx={9} fill={chinelo} /><path d="M0 -12 Q-8 -40 -38 -40 M0 -12 Q8 -40 38 -40" fill="none" strokeWidth={17} /><path d="M0 -12 Q-8 -40 -38 -40 M0 -12 Q8 -40 38 -40" fill="none" stroke={chinelo} strokeWidth={8} /></g>
    )) : lado ? (
      <><path d="M-38 0 C-44 -34 -34 -52 -6 -52 C16 -52 26 -44 40 -34 C66 -28 80 -20 78 0 Z" fill={cor} stroke={COR.linha} strokeWidth={TRACO} strokeLinejoin="round" /><path d="M-40 -9 L78 -9" stroke={COR.linha} strokeOpacity={0.35} strokeWidth={5} /><path d="M10 -44 l12 -8 M22 -38 l12 -8" stroke={COR.linha} strokeOpacity={0.5} strokeWidth={5} strokeLinecap="round" /></>
    ) : (
      <><path d="M-52 0 C-58 -34 -30 -54 0 -54 C30 -54 58 -34 52 0 Z" fill={cor} stroke={COR.linha} strokeWidth={TRACO} strokeLinejoin="round" /><path d="M-52 -10 L52 -10" stroke={COR.linha} strokeOpacity={0.35} strokeWidth={5} /><path d="M-16 -36 L16 -36 M-14 -25 L14 -25" stroke={COR.linha} strokeOpacity={0.4} strokeWidth={5} strokeLinecap="round" /></>
    )}
  </g>
);

const Roupa: React.FC<{ d: Def; H: number; ws: number; wb: number; costas: boolean; dx: number; cordao: number; id: string; faixa?: string; flip?: boolean }> = ({ d, H, ws, wb, costas, dx, cordao, id, faixa, flip }) => {
  const S = { stroke: COR.linha, strokeWidth: TRACO, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const };
  const e = escurece(d.cor, 0.82);
  const corpo = `M${-ws} ${-H + 44} C${-ws + 4} ${-H + 8} ${-ws + 26} ${-H} ${-ws + 52} ${-H} L${ws - 52} ${-H} C${ws - 26} ${-H} ${ws - 4} ${-H + 8} ${ws} ${-H + 44} L${wb} -20 Q${wb} 0 ${wb - 20} 0 L${-wb + 20} 0 Q${-wb} 0 ${-wb} -20 Z`;
  return (
    <g>
      <clipPath id={id + 'c'}><path d={corpo} /></clipPath>
      <path d={corpo} fill={d.cor} />
      <g clipPath={`url(#${id}c)`}>
        <path d={`M${ws * 0.52} ${-H - 10} L${wb * 0.62} 10 L${wb + 20} 10 L${ws + 20} ${-H - 10} Z`} fill={COR.linha} opacity={0.17} />
        <path d={`M${-ws - 6} ${-H} L${-ws + 26} ${-H} L${-wb + 22} 10 L${-wb - 8} 10 Z`} fill="#fff" opacity={0.16} />
        <ellipse cx={0} cy={-H + 6} rx={ws * 0.92} ry={44} fill={COR.linha} opacity={0.16} />
        {/* textura leve do tecido */}
        <path d={`M${-wb * 0.6} -46 q14 -10 26 0 M${wb * 0.3} ${-H * 0.62} q14 10 26 0 M${-wb * 0.72} ${-H * 0.5} q10 10 20 2`} stroke={COR.linha} strokeOpacity={0.2} strokeWidth={5} fill="none" strokeLinecap="round" />
        {d.roupa === 'moletom' && <rect x={-wb - 10} y={-26} width={wb * 2 + 20} height={30} fill={d.cor2} />}
        {d.roupa === 'moletom' && <path d={`M${-wb} -26 L${wb} -26`} {...S} strokeWidth={5} />}
        {d.roupa === 'camisa' && !costas && <path d={`M0 ${-H} L0 0`} stroke={COR.linha} strokeOpacity={0.35} strokeWidth={5} />}
        {(d.roupa === 'blazer' || d.roupa === 'cardigan') && !costas && <path d={`M${-ws * 0.42 + dx} ${-H} L${dx - 8} ${d.roupa === 'blazer' ? -H * 0.36 : -10} L${dx + 8} ${d.roupa === 'blazer' ? -H * 0.36 : -10} L${ws * 0.42 + dx} ${-H} Z`} fill={d.cor2} {...S} strokeWidth={5} />}
        {d.roupa === 'vilao' && !costas && <><path d={`M${-ws} ${-H * 0.52} L${dx} ${-H * 0.24} L${ws} ${-H * 0.52} L${ws} ${-H * 0.4} L${dx} ${-H * 0.1} L${-ws} ${-H * 0.4} Z`} fill={d.cor2} {...S} strokeWidth={5} /><rect x={-wb - 10} y={-44} width={wb * 2 + 20} height={50} fill="#171026" /></>}
        {d.roupa === 'vestido' && <g fill={d.cor2} opacity={0.8}>{[[-60, -150], [30, -170], [-10, -100], [70, -110], [-80, -60], [50, -40], [0, -200]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={9} />)}</g>}
        {d.id === 'nina' && [0, 1, 2].map((i) => <rect key={i} x={-wb - 10} y={-H + 74 + i * 48} width={wb * 2 + 20} height={18} fill="#fff" opacity={0.85} />)}
      </g>
      <path d={corpo} fill="none" {...S} />
      {d.roupa === 'moletom' && !costas && (
        <g>
          <path d={`M${dx * 0.8 - 62} -40 L${dx * 0.8 - 46} -106 L${dx * 0.8 + 46} -106 L${dx * 0.8 + 62} -40 Z`} fill={d.cor2} {...S} strokeWidth={6} />
          <path d={`M${dx - 26} ${-H + 34} q${cordao} 34 ${cordao * 1.4 - 4} 66`} fill="none" stroke="#fff" strokeWidth={9} strokeLinecap="round" />
          <path d={`M${dx + 26} ${-H + 34} q${cordao} 30 ${cordao * 1.5 + 4} 54`} fill="none" stroke="#fff" strokeWidth={9} strokeLinecap="round" />
          <circle cx={dx - 30 + cordao * 1.4} cy={-H + 102} r={8} fill={COR.linha} /><circle cx={dx + 30 + cordao * 1.5} cy={-H + 90} r={8} fill={COR.linha} />
        </g>
      )}
      {d.roupa === 'camisa' && !costas && <g><path d={`M${dx} ${-H + 34} L${dx - 62} ${-H - 2} L${dx - 78} ${-H + 34} L${dx - 30} ${-H + 66} Z M${dx} ${-H + 34} L${dx + 62} ${-H - 2} L${dx + 78} ${-H + 34} L${dx + 30} ${-H + 66} Z`} fill="#fff" {...S} strokeWidth={5} /></g>}
      {d.gravata && !costas && <g transform={`translate(${dx} ${-H + 38}) rotate(${-cordao * 2.2})`}><path d="M-17 0 L17 0 L12 26 L26 128 L0 158 L-26 128 L-12 26 Z" fill={d.gravata} {...S} strokeWidth={6} /><path d="M-14 26 L14 26" {...S} strokeWidth={5} /><path d="M-18 70 L22 50 M-22 100 L24 78" stroke="#fff" strokeOpacity={0.4} strokeWidth={8} /></g>}
      {(d.roupa === 'camiseta') && !costas && <g>
        <path d={`M${dx - 52} ${-H} Q${dx} ${-H + 44} ${dx + 52} ${-H}`} fill="none" stroke={COR.linha} strokeWidth={5} />
        {d.id === 'irmao' && <path d="M0 -44 L12 -14 L44 -12 L18 8 L28 40 L0 20 L-28 40 L-18 8 L-44 -12 L-12 -14 Z" transform={`translate(${dx} ${-H * 0.48}) scale(.9)`} fill={COR.amarelo} {...S} strokeWidth={6} />}
        {d.id === 'voador' && <path d="M-46 -40 L46 -40 L46 -8 C46 26 20 44 0 54 C-20 44 -46 26 -46 -8 Z M-14 -20 L10 -20 L0 -2 L16 -2 L-10 32 L-4 6 L-20 6 Z" transform={`translate(${dx} ${-H * 0.52})`} fill={d.cor2} fillRule="evenodd" {...S} strokeWidth={6} />}
        {d.id === 'forte' && <path d="M-60 0 h120 M-60 -24 v48 M-42 -32 v64 M60 -24 v48 M42 -32 v64" transform={`translate(${dx} ${-H * 0.52})`} stroke={d.cor2} strokeWidth={14} strokeLinecap="round" />}
        {d.id === 'seg' && <g><rect x={dx - 122} y={-H * 0.62} width={244} height={58} rx={8} fill="#FFD93B" {...S} strokeWidth={6} /><text x={flip ? -dx : dx} transform={flip ? 'scale(-1 1)' : undefined} y={-H * 0.62 + 41} textAnchor="middle" fontFamily="Poppins" fontWeight={900} fontSize={35} fill={COR.linha}>SEGURANÇA</text></g>}
        {d.id === 'thor' && <path d="M-60 0 h120 M-60 -24 v48 M-42 -32 v64 M60 -24 v48 M42 -32 v64" transform={`translate(${dx} ${-H * 0.5}) scale(.8)`} stroke={d.cor2} strokeWidth={14} strokeLinecap="round" />}
        {d.id === 'entregador' && <text x={dx} y={-H * 0.46} textAnchor="middle" fontFamily="Poppins" fontWeight={900} fontSize={36} fill="#fff">JÁ VAI!</text>}
        {d.id === 'bia' && <path d="M0 -34 C16 -10 38 -6 36 16 C34 40 10 42 0 30 C-10 42 -34 40 -36 16 C-38 -6 -16 -10 0 -34 Z" transform={`translate(${dx} ${-H * 0.5})`} fill={d.cor2} {...S} strokeWidth={5} />}
        {d.id === 'caio' && <><rect x={-wb * 0.98} y={-H * 0.5} width={wb * 1.96} height={34} fill="#fff" opacity={0.92} /><text x={dx} y={-H * 0.5 + 28} textAnchor="middle" fontFamily="Poppins" fontWeight={900} fontSize={30} fill={d.cor}>07</text></>}
      </g>}
      {d.roupa === 'vilao' && !costas && <g>
        <g transform={`translate(${dx} ${-H * 0.62})`}><circle r={40} fill="#171026" {...S} /><circle r={30} fill="none" stroke="#C79BFF" strokeWidth={7} /><path d="M0 -20 L0 14 M-13 3 L0 17 L13 3" fill="none" stroke="#C79BFF" strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" /></g>
        <rect x={dx - 34} y={-46} width={68} height={48} rx={8} fill="#C79BFF" {...S} />
      </g>}
      {faixa && <g clipPath={`url(#${id}c)`}><path d={`M${-ws - 10} ${-H + 10} L${-ws + 52} ${-H - 10} L${wb + 20} -44 L${wb + 20} 24 Z`} fill="#fff" {...S} strokeWidth={5} /><text transform={`translate(2 ${-H * 0.46}) rotate(${Math.atan2(H - 40, ws + wb) * 57.3})`} textAnchor="middle" fontFamily="Poppins" fontWeight={900} fontSize={29} fill={COR.vermelho}>{faixa}</text></g>}
      {costas && d.roupa === 'moletom' && <path d={`M${-wb * 0.7} ${-26} L${wb * 0.7} -26`} {...S} strokeWidth={5} />}
      {d.mochila && <><path d={`M${-ws + 36} ${-H + 8} L${-ws + 30} ${-H * 0.34} M${ws - 36} ${-H + 8} L${ws - 30} ${-H * 0.34}`} stroke={COR.linha} strokeWidth={34} strokeLinecap="round" /><path d={`M${-ws + 36} ${-H + 8} L${-ws + 30} ${-H * 0.34} M${ws - 36} ${-H + 8} L${ws - 30} ${-H * 0.34}`} stroke={d.mochila} strokeWidth={21} strokeLinecap="round" /></>}
    </g>
  );
};

export const Personagem: React.FC<PropsPers> = (q) => {
  const { d, t, x = 0, y = 0, s = 1, rot = 0, flip, vista = 'frente', p = {}, expr = 'neutro', olhar, fala = 0, sombra = true, flutua, itemE, itemD, brilhoOlhos, lagrima, luzRosto, contraluz, opacidade = 1, tremor = 0, capa = 0.5, faixa, congelado } = q;
  const id = 'p' + useId().replace(/[^a-zA-Z0-9]/g, '');
  const vida = congelado ? 0 : 1;
  const e = resolveExpr(expr, t);
  const lado = vista === 'lado', costas = vista === 'costas';
  const vira = q.vira ?? (lado ? 0.8 : 0);
  const H = d.tronco, W = d.larg * (lado ? 0.8 : 1);
  const ws = W * 0.46, wb = W * 0.5;
  const resp = osc(t, 0.36, 1, d.seed * 0.31) * vida;
  const trem = tremor * vida;
  const jx = ruido(t * 34, d.seed) * trem * 5, jy = ruido(t * 34, d.seed + 9) * trem * 4;
  const inclina = (p.inclina ?? 0) + ruido(t * 0.7, d.seed) * 0.8 * vida;
  const sq = (p.sq ?? 1) * (1 + resp * 0.008);
  const hipY = -d.pernas + (p.quadril ?? 0);
  const wPerna = Math.min(82, d.larg * 0.31), wBraco = Math.min(70, 40 + d.larg * 0.1);
  const cBraco = Math.max(H * 0.94, 150);
  const esp = d.pernas < 130 ? 0.8 : 1;

  // pernas
  const bx = lado ? 14 : W * 0.23;
  const peE = p.peE ?? (flutua ? [osc(t, 0.5, 14, d.seed), 14 + osc(t, 0.7, 10, d.seed * 0.7), osc(t, 0.6, 14, d.seed) + 18] : [0, 0, 0]);
  const peD = p.peD ?? (flutua ? [osc(t, 0.5, 14, d.seed + 0.4), -16 + osc(t, 0.7, 10, d.seed * 0.7 + 0.5), osc(t, 0.6, 14, d.seed + 0.5) - 18] : [0, 0, 0]);
  const perna = (base: number, pe: readonly number[], frente: boolean, k: string) => {
    const a: P2 = [base * 0.9, hipY - 6], b: P2 = [base + pe[0], pe[1] - 34 * esp - (lado && pe[2] > 0 ? Math.sin(pe[2] / 57.3) * 58 : 0)];
    const cal = lado && !frente ? escurece(d.calca, 0.78) : d.calca;
    const skin = d.saia ? (lado && !frente ? escurece(d.pele, 0.8) : d.pele) : undefined;
    return (
      <g key={k}>
        <Membro a={a} b={b} compr={d.pernas * 0.93} dobra={lado ? -1 : base > 0 ? -0.16 : 0.16} w={d.saia ? wPerna * 0.62 : wPerna} cor={d.saia ? skin! : cal} />
        <Pe x={base + pe[0] + (lado ? -4 : 0)} y={pe[1]} rot={pe[2]} cor={d.chinelo ? d.pele : d.sapato} chinelo={d.chinelo} lado={lado} s={esp} esp={lado ? 1 : wPerna / 82} />
      </g>
    );
  };
  // braços (coordenadas relativas ao centro dos ombros)
  const omb = -H + 48;
  const sx = lado ? 8 : ws - 20;
  const rest: P2 = [sx + 26, cBraco * 0.93];
  const mE0 = p.maoE ?? [-rest[0], rest[1] + resp * 3];
  const mD0 = p.maoD ?? [rest[0], rest[1] + resp * 3];
  const oE: P2 = [-sx, omb], oD: P2 = [sx, omb];
  const mE = limita(oE, [mE0[0], omb + mE0[1]], cBraco), mD = limita(oD, [mD0[0], omb + mD0[1]], cBraco);
  const cotE = p.cotE ?? 1, cotD = p.cotD ?? 1;
  const manga = d.mangaCurta ? d.pele : undefined;
  const corE = lado ? escurece(d.cor, 0.8) : d.cor;
  const capas = (ladoB: -1 | 1) => {
    const o = ladoB < 0 ? oE : oD, m = ladoB < 0 ? mE : mD;
    const c = ladoB < 0 ? cotE : -cotD;
    const forma = (ladoB < 0 ? p.formaE : p.formaD) ?? ((ladoB < 0 ? itemE : itemD) ? 'segura' : 'relax');
    const r = (ladoB < 0 ? p.rotE : p.rotD) ?? angMembro(o, m, cBraco, c);
    return (
      <g key={ladoB}>
        <Membro a={o} b={m} compr={cBraco} dobra={c} w={wBraco} cor={ladoB < 0 ? corE : d.cor} corPonta={manga && (ladoB < 0 && lado ? escurece(manga, 0.82) : manga)} corte={36} />
        <Mao x={m[0]} y={m[1]} rot={r} forma={forma} pele={ladoB < 0 && lado ? escurece(d.pele, 0.85) : d.pele} lado={ladoB < 0 ? 1 : -1} item={ladoB < 0 ? itemE : itemD} />
      </g>
    );
  };
  const atrasE = p.atrasE ?? lado, atrasD = p.atrasD ?? false;
  // cabeça
  const balanco = -inclina * 0.5 + osc(t, 0.4, 1.4, d.seed) * vida + jx * 0.6 - (p.cabRot ?? 0) * 0.18;
  const cabRot = (p.cabRot ?? 0) - inclina * 0.45 + ruido(t * 0.55, d.seed + 4) * 1.6 * vida;
  const cx = (p.cabX ?? 0) + (lado ? 16 : 0), cy = -H - 112 * d.cab + (p.cabY ?? 0) - resp * 2.4;
  const ol: P2 = olhar ?? [ruido(t * 0.8, d.seed + 6) * 0.25 * vida, ruido(t * 0.6, d.seed + 7) * 0.12 * vida];
  const pis = q.semPisca || congelado ? 1 : piscaFn(t, d.seed);
  const cordao = clamp(-inclina * 0.6 + osc(t, 0.7, 2, d.seed) * vida, -16, 16);
  const corpoT = `translate(0 ${hipY}) rotate(${inclina}) scale(${1 + (1 - sq) * 0.6} ${sq})`;
  const cabeca = (
    <g transform={`translate(${cx} ${cy}) rotate(${cabRot} 0 90) scale(${d.cab})`}>
      <Cabeca d={d} e={e} t={t} pisca={pis} olhar={ol} vira={vira} fala={fala} balanco={balanco} costas={costas} brilhoOlhos={brilhoOlhos} lagrima={lagrima} luz={luzRosto} />
      {q.chapeu && <g transform={`translate(${vira * 10} 0)`}>{q.chapeu}</g>}
    </g>
  );
  const onda = (k: number) => osc(t, 0.55, 1, k) * vida;
  return (
    <g transform={`translate(${x + jx * s} ${y + jy * s}) rotate(${rot}) scale(${flip ? -s : s} ${s})`} opacity={opacidade}>
      {sombra && !flutua && <ellipse cx={0} cy={2} rx={W * 0.72} ry={24} fill={COR.linha} opacity={0.24} />}
      {/* capa do vilão, atrás de tudo */}
      {d.roupa === 'vilao' && !costas && (
        <g transform={`translate(0 ${hipY - H * (1 - (q.capaAlt ?? 1))}) rotate(${inclina * 0.5}) scale(1 ${q.capaAlt ?? 1})`}>
          <path d={`M${-ws + 10} ${-H + 16} C${-ws - 60 - capa * 150} ${-H * 0.4 + onda(0) * 16} ${-ws - 70 - capa * 190 + onda(0.1) * 26} ${120} ${-ws - 40 - capa * 220 + onda(0.2) * 40} ${300 - capa * 50} L${-ws + 20 - capa * 90 + onda(0.3) * 30} ${250} L${-50 + onda(0.4) * 30} ${330} L${40 + onda(0.5) * 30} ${262} L${ws - 10 + capa * 90 + onda(0.6) * 30} ${322} L${ws + 40 + capa * 220 + onda(0.75) * 40} ${290 - capa * 50} C${ws + 70 + capa * 190 + onda(0.85) * 26} 120 ${ws + 60 + capa * 150} ${-H * 0.4 + onda(0.9) * 16} ${ws - 10} ${-H + 16} Z`} fill="#5A1FB8" stroke={COR.linha} strokeWidth={TRACO} strokeLinejoin="round" />
          <path d={`M${-ws - 20 - capa * 100} ${-H * 0.3} C${-ws - 30 - capa * 140} 60 ${-ws - 30 - capa * 150} 160 ${-ws - 20 - capa * 160 + onda(0.2) * 36} 262 M${ws + 20 + capa * 100} ${-H * 0.3} C${ws + 30 + capa * 140} 60 ${ws + 30 + capa * 150} 160 ${ws + 20 + capa * 160 + onda(0.75) * 36} 252`} fill="none" stroke={COR.linha} strokeOpacity={0.35} strokeWidth={6} strokeLinecap="round" />
        </g>
      )}
      {/* pernas */}
      {perna(-bx, peE, false, 'e')}
      {perna(bx, peD, true, 'd')}
      <g transform={corpoT}>
        {atrasE && capas(-1)}
        {atrasD && capas(1)}
        {d.mochila && lado && <rect x={-ws - 66} y={-H + 26} width={90} height={H * 0.7} rx={30} fill={d.mochila} stroke={COR.linha} strokeWidth={TRACO} />}
        {d.roupa === 'moletom' && !costas && <path d={`M${-ws * 0.98 + vira * 14} ${-H + 34} C${-ws * 1.08} ${-H - 64} ${-ws * 0.4} ${-H - 84} ${vira * -10} ${-H - 84} C${ws * 0.4} ${-H - 84} ${ws * 1.08} ${-H - 64} ${ws * 0.98 + vira * 14} ${-H + 34} C${ws * 0.4} ${-H + 66} ${-ws * 0.4} ${-H + 66} ${-ws * 0.98 + vira * 14} ${-H + 34} Z`} fill={d.cor2} stroke={COR.linha} strokeWidth={TRACO} />}
        {d.roupa === 'vilao' && !costas && <path d={`M${-ws * 0.86} ${-H + 24} L${-ws * 1.22} ${-H - 150} C${-ws * 0.7} ${-H - 96} ${ws * 0.7} ${-H - 96} ${ws * 1.22} ${-H - 150} L${ws * 0.86} ${-H + 24} Z`} fill="#8B3DFF" stroke={COR.linha} strokeWidth={TRACO} strokeLinejoin="round" />}
        {d.cueca && <g><path d={`M${-wb + 8} -24 L${wb - 8} -24 L${wb + 10} 92 Q${wb * 0.55} 104 14 94 L0 44 L-14 94 Q${-wb * 0.55} 104 ${-wb - 10} 92 Z`} fill={d.calca} stroke={COR.linha} strokeWidth={TRACO} strokeLinejoin="round" />{[[-76, 26], [-34, 62], [-88, 72], [34, 22], [82, 40], [46, 72], [-18, 20]].map(([hx, hy], i) => <path key={i} d="M0 12 C-5 6 -17 1 -17 -8 C-17 -17 -4 -18 0 -8 C4 -18 17 -17 17 -8 C17 1 5 6 0 12 Z" transform={`translate(${hx * wb / 113} ${hy}) rotate(${(i % 3) * 14 - 14})`} fill="#F0483E" />)}</g>}
        {d.saia && !d.cueca && <path d={`M${-wb + 6} -22 L${wb - 6} -22 L${wb + 22} 86 Q0 104 ${-wb - 22} 86 Z`} fill={d.calca} stroke={COR.linha} strokeWidth={TRACO} strokeLinejoin="round" />}
        <Roupa d={d} H={H} ws={ws} wb={wb} costas={costas} dx={vira * 22} cordao={cordao} id={id} faixa={faixa} flip={flip} />
        {q.peito && <g transform={`translate(${vira * 22} ${-H * 0.56}) scale(${flip ? -1 : 1} 1)`}>{q.peito}</g>}
        {d.roupa === 'vilao' && !costas && <g fill="#8B3DFF" stroke={COR.linha} strokeWidth={TRACO}><path d={`M${-ws + 58} ${-H + 4} C${-ws + 10} ${-H - 40} ${-ws - 60} ${-H - 10} ${-ws - 52} ${-H + 76} C${-ws - 20} ${-H + 50} ${-ws + 20} ${-H + 44} ${-ws + 58} ${-H + 52} Z`} /><path d={`M${ws - 58} ${-H + 4} C${ws - 10} ${-H - 40} ${ws + 60} ${-H - 10} ${ws + 52} ${-H + 76} C${ws + 20} ${-H + 50} ${ws - 20} ${-H + 44} ${ws - 58} ${-H + 52} Z`} /></g>}
        {d.mochila && costas && <g><rect x={-ws * 0.72} y={-H + 34} width={ws * 1.44} height={H * 0.74} rx={36} fill={d.mochila} stroke={COR.linha} strokeWidth={TRACO} /><rect x={-ws * 0.48} y={-H * 0.52} width={ws * 0.96} height={H * 0.3} rx={18} fill={escurece(d.mochila, 0.85)} stroke={COR.linha} strokeWidth={6} /></g>}
        {!p.naFrente && !atrasE && capas(-1)}
        {!p.naFrente && !atrasD && capas(1)}
        {costas && d.roupa === 'moletom' && <path d={`M${-ws * 0.8} ${-H + 14} C${-ws * 0.86} ${-H + 120} ${ws * 0.86} ${-H + 120} ${ws * 0.8} ${-H + 14} Z`} fill={d.cor2} stroke={COR.linha} strokeWidth={TRACO} />}
        {contraluz && <g opacity={0.9} transform={`translate(${cx} ${cy})`}><ellipse rx={196 * d.cab} ry={186 * d.cab} fill={contraluz} opacity={0.25} /></g>}
        {cabeca}
        {p.naFrente && !atrasE && capas(-1)}
        {p.naFrente && !atrasD && capas(1)}
      </g>
    </g>
  );
};

/** Estado de caminhada pronto para <Personagem vista="lado">. */
export const poseAndar = (c: { peD: [number, number, number]; peE: [number, number, number]; quadril: number; balanco: number; giro: number }, H = 250, amp = 1): Pose => ({
  peD: c.peD, peE: c.peE, quadril: c.quadril, inclina: 3 + c.giro * 1.2, cabRot: Math.abs(c.giro) * 2 - 1,
  maoE: [mix(0, 96 * c.balanco, amp), H * 0.8 - Math.abs(c.balanco) * 22], maoD: [mix(0, -96 * c.balanco, amp), H * 0.8 - Math.abs(c.balanco) * 22], cotE: 0.7, cotD: 0.7,
});
