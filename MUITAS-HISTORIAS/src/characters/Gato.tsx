import React, { useId } from 'react';
import { COR } from '../config/tema';
import { clamp, E, mix, osc, P2, pisca, ruido } from '../animations/anim';
/** Gato: cinza, focinho branco, headset lima com uma orelha pra fora da espuma. Origem = centro da cabeça; cabe num busto de ±330 × (-330..420). */
const S = { stroke: COR.linha, strokeWidth: 8, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const };
const PELO = '#8E93A8', PELO2 = '#6E7389', CLARO = '#FFFDF6', LIMA = '#B6F03C', LIMA2 = '#7FBE1C', IRIS = '#FFD23B';
interface Ex { ab: number; pup: number; palp: number; sob: number; rot: number; boca: number }
const EX = {
  furia: { ab: 1.02, pup: 0.55, palp: 0.16, sob: -6, rot: -24, boca: 1 }, choque: { ab: 1.25, pup: 0.42, palp: 0, sob: 26, rot: 8, boca: 0.5 }, mandao: { ab: 0.92, pup: 0.8, palp: 0.32, sob: -2, rot: -14, boca: 0.4 },
  esnobe: { ab: 0.9, pup: 0.85, palp: 0.5, sob: 10, rot: -4, boca: 0 }, vazio: { ab: 1.12, pup: 0.5, palp: 0, sob: 6, rot: 0, boca: 0 }, magoado: { ab: 1.12, pup: 1.35, palp: 0.05, sob: 14, rot: 20, boca: 0 }, rindo: { ab: 0.08, pup: 1, palp: 0, sob: 16, rot: 0, boca: 0.6 },
} satisfies Record<string, Ex>;
export type ExprGato = keyof typeof EX;
export interface PropsGato { T: number; x?: number; y?: number; s?: number; rot?: number; expr?: ExprGato | [number, ExprGato][]; fala?: number; olhar?: P2; oculos?: number; pataE?: P2; pataD?: P2; semPisca?: boolean; corpo?: boolean; cab?: number; aponta?: boolean }
const Pata: React.FC<{ rot?: number; aponta?: boolean }> = ({ rot = 0 }) => <g transform={`rotate(${rot})`}><path d="M-50 10 C-60 -40 -34 -58 0 -58 C34 -58 60 -40 50 10 C40 46 -40 46 -50 10 Z" fill={CLARO} {...S} strokeWidth={7} /><path d="M-17 -54 v24 M17 -54 v24" stroke={COR.linha} strokeOpacity={0.7} strokeWidth={6} strokeLinecap="round" /></g>;
export { Pata };
export const Gato: React.FC<PropsGato> = (q) => {
  const { T, x = 0, y = 0, s = 1, rot = 0, expr = 'mandao', fala = 0, olhar = [0, 0], oculos = 0, corpo = true, cab = 0 } = q;
  const id = useId().replace(/[^a-zA-Z0-9]/g, '');
  let e: Ex; if (typeof expr === 'string') e = EX[expr]; else { let i = 0; while (i < expr.length - 1 && T >= expr[i + 1][0]) i++; const a = EX[expr[Math.max(0, i - 1)][1]], b = EX[expr[i][1]], u = i ? E.back(clamp((T - expr[i][0]) / 0.16)) : 1; e = Object.fromEntries(Object.keys(b).map((k) => [k, mix(a[k as keyof Ex], b[k as keyof Ex], u)])) as unknown as Ex; }
  const pi = q.semPisca ? 1 : pisca(T, 77), grita = fala * e.boca, ab = Math.max(0.04, e.ab * pi), RY = 62 * ab, dx = olhar[0] * 18, dy = olhar[1] * 14;
  const hx = ruido(T * 30, 5) * grita * 7, hy = ruido(T * 30, 6) * grita * 6 - grita * 14, orelha = osc(T, 1.1, 3) + ruido(T * 14, 8) * (4 + grita * 14), arr = grita * 9;
  const bh = 12 + fala * (52 + e.boca * 78), bw = 46 + fala * (22 + e.boca * 40);
  const boca = `M${-bw} 74 Q${-bw * 0.5} ${66 - grita * 8} 0 78 Q${bw * 0.5} ${66 - grita * 8} ${bw} 74 C${bw * 1.05} ${74 + bh * 0.9} ${bw * 0.5} ${80 + bh} 0 ${80 + bh} C${-bw * 0.5} ${80 + bh} ${-bw * 1.05} ${74 + bh * 0.9} ${-bw} 74 Z`;
  const pe = q.pataE, pd = q.pataD;
  const braco = (l: number, p: P2, ap?: boolean) => { const a: P2 = [l * 178, 330]; const c: P2 = [(a[0] + p[0]) / 2 + l * 70, (a[1] + p[1]) / 2 + 60]; const d = `M${a} Q${c} ${p}`; return <g key={l}><path d={d} fill="none" stroke={COR.linha} strokeWidth={92} strokeLinecap="round" /><path d={d} fill="none" stroke={PELO} strokeWidth={76} strokeLinecap="round" /><g transform={`translate(${p})`}><Pata rot={(Math.atan2(p[1] - c[1], p[0] - c[0]) * 180) / Math.PI + 90} aponta={ap} /></g></g>; };
  // haste do microfone: no grito, dobra pra longe da boca
  const mic: P2 = [-86 - grita * 116, 118 + grita * 66 + ruido(T * 34, 9) * grita * 14]; const haste = `M-176 30 C-206 ${90 + grita * 10} ${-190 - grita * 70} ${150 - grita * 10} ${mic}`;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      {corpo && <g><path d="M-250 430 C-268 250 -190 176 0 176 C190 176 268 250 250 430 L260 700 H-260 Z" fill={PELO} {...S} strokeWidth={9} /><path d="M-92 190 C-110 300 -70 400 0 400 C70 400 110 300 92 190 Z" fill={CLARO} /><path d="M-60 250 l14 22 M0 262 v26 M60 250 l-14 22" stroke={COR.linha} strokeOpacity={0.3} strokeWidth={6} strokeLinecap="round" /><path d="M-228 300 h64 M-236 350 h54 M228 300 h-64 M236 350 h-54" stroke={PELO2} strokeWidth={17} strokeLinecap="round" /></g>}
      <g transform={`translate(${hx} ${hy}) rotate(${cab + ruido(T * 0.7, 3) * 1.5})`}>
        {/* orelha presa: só a ponta escapa por cima da espuma */}
        <g transform={`translate(-122 -118) rotate(${-14 - orelha * 0.2})`}><path d="M-62 30 C-60 -50 -44 -104 -20 -128 C14 -100 48 -40 60 10 Z" fill={PELO} {...S} /><path d="M-30 6 C-30 -44 -24 -74 -15 -88 C6 -64 24 -30 30 0 Z" fill="#F2A7B8" /></g>
        {/* orelha rebelde: dobrada pra fora do fone */}
        <g transform={`translate(150 -78) rotate(${58 + orelha - grita * 26})`}><path d="M-58 24 C-60 -56 -36 -120 -2 -142 C28 -110 58 -46 60 16 Z" fill={PELO} {...S} /><path d="M-30 6 C-30 -50 -16 -84 -2 -100 C14 -76 30 -36 32 4 Z" fill="#F2A7B8" /></g>
        <path d={`M0 -158 C118 -158 190 -92 190 6 C190 ${100 + bh * 0.3} 106 ${156 + bh * 0.62} 0 ${156 + bh * 0.62} C-106 ${156 + bh * 0.62} -190 ${100 + bh * 0.3} -190 6 C-190 -92 -118 -158 0 -158 Z`} fill={PELO} {...S} strokeWidth={9} />
        <path d="M-34 -154 L-24 -98 M0 -158 V-90 M34 -154 L24 -98" stroke={PELO2} strokeWidth={19} strokeLinecap="round" /><path d="M-184 34 h44 M-176 66 h36 M184 34 h-44 M176 66 h-36" stroke={PELO2} strokeWidth={15} strokeLinecap="round" />
        {/* olhos */}
        {[-1, 1].map((l) => <g key={`o${l}`} transform={`translate(${l * 76} -22)`}><clipPath id={`ga${l}${id}`}><ellipse rx={56} ry={RY} /></clipPath><ellipse rx={56} ry={RY} fill="#fff" /><g clipPath={`url(#ga${l}${id})`}><circle cx={dx} cy={dy} r={42} fill={IRIS} stroke={COR.linha} strokeWidth={5} /><ellipse cx={dx} cy={dy} rx={19 * e.pup} ry={36 * Math.min(1.05, 0.55 + e.pup * 0.5)} fill={COR.linha} /><circle cx={dx - 13} cy={dy - 16} r={11} fill="#fff" />{e.palp > 0.02 && <rect x={-70} y={-RY - 6} width={140} height={RY * 2 * e.palp + 6} fill={PELO2} transform={`rotate(${l * e.rot * -0.35})`} />}</g><ellipse rx={56} ry={RY} fill="none" stroke={COR.linha} strokeWidth={8} /></g>)}
        {[-1, 1].map((l) => <path key={`s${l}`} d="M-46 6 Q0 -20 46 6" transform={`translate(${l * 78} ${-104 - e.sob - grita * 8}) rotate(${-l * e.rot})`} fill="none" stroke={COR.linha} strokeWidth={17} strokeLinecap="round" />)}
        {/* focinho e boca */}
        <path d={`M0 34 C46 22 98 46 94 88 C90 ${124 + bh * 0.5} 40 ${134 + bh * 0.62} 0 ${134 + bh * 0.62} C-40 ${134 + bh * 0.62} -90 ${124 + bh * 0.5} -94 88 C-98 46 -46 22 0 34 Z`} fill={CLARO} />
        {fala > 0.05 ? <g><clipPath id={`gb${id}`}><path d={boca} /></clipPath><path d={boca} fill="#7A1E3A" /><g clipPath={`url(#gb${id})`}><ellipse cy={92 + bh} rx={bw * 0.66} ry={bh * 0.44} fill="#FF7F9E" /></g>{fala > 0.18 && [-1, 1].map((l) => <path key={l} d={`M${l * bw * 0.72 - 11} 70 h22 l${-11} ${16 + grita * 20} Z`} fill="#fff" stroke={COR.linha} strokeWidth={4} strokeLinejoin="round" />)}<path d={boca} fill="none" {...S} strokeWidth={7} /></g>
          : <path d={e.boca === 0.6 || (e.boca === 0 && e.palp >= 0.4) ? 'M-36 82 Q-18 100 0 82 Q18 100 36 82' : e.boca === 0 && e.rot === 0 ? 'M0 66 V88 M-34 90 H34' : 'M0 66 V84 M-40 104 Q-22 78 0 86 Q22 78 40 104'} fill="none" {...S} />}
        <path d="M-20 38 Q0 28 20 38 Q14 58 0 62 Q-14 58 -20 38 Z" fill="#F28AA0" {...S} strokeWidth={6} /><path d="M0 62 V78" {...S} strokeWidth={6} />
        {[-1, 1].map((l) => [0, 1, 2].map((i) => <path key={`${l}${i}`} d={`M${l * 100} ${76 + i * 15} Q${l * 160} ${62 + i * 20 - arr} ${l * 216} ${52 + i * 30 - arr * 2 + osc(T, 1.3, 3, i * 0.2)}`} fill="none" stroke="#fff" strokeWidth={5} strokeLinecap="round" />))}
        {/* óculos: descem quando ele grita, sobem quando ajeita */}
        <g transform={`translate(0 ${12 - oculos * 14 + grita * 13}) rotate(${(1 - oculos) * -3 + grita * 3})`} fill="#CFF6FF" fillOpacity={0.14} stroke="#D8344A" strokeWidth={12}><rect x={-142} y={-72} width={126} height={96} rx={26} /><rect x={16} y={-72} width={126} height={96} rx={26} /><path d="M-16 -36 Q0 -48 16 -36 M-142 -40 L-184 -52 M142 -40 L184 -52" fill="none" />{oculos > 0.1 && <path d="M-118 -10 L-82 -58 M40 -10 L76 -58" stroke="#fff" strokeOpacity={0.9 * oculos} strokeWidth={11} strokeLinecap="round" />}</g>
        {/* headset */}
        <path d="M-186 -30 C-206 -196 -110 -236 0 -236 C110 -236 206 -196 186 -30" fill="none" stroke={COR.linha} strokeWidth={46} strokeLinecap="round" /><path d="M-186 -30 C-206 -196 -110 -236 0 -236 C110 -236 206 -196 186 -30" fill="none" stroke={LIMA} strokeWidth={30} strokeLinecap="round" /><path d="M-120 -196 C-84 -220 -44 -228 0 -228" fill="none" stroke="#fff" strokeOpacity={0.75} strokeWidth={8} strokeLinecap="round" />
        {[-1, 1].map((l) => <g key={`f${l}`} transform={`translate(${l * 194} 0) rotate(${l * -4})`}><rect x={-34} y={-72} width={68} height={136} rx={32} fill="#3C3560" {...S} /><rect x={l > 0 ? -4 : -40} y={-58} width={44} height={108} rx={22} fill={LIMA} {...S} strokeWidth={7} /><circle cx={l * 18} cy={-4} r={12} fill={LIMA2} /></g>)}
        <path d={haste} fill="none" stroke={COR.linha} strokeWidth={21} strokeLinecap="round" /><path d={haste} fill="none" stroke={LIMA2} strokeWidth={9} strokeLinecap="round" /><ellipse cx={mic[0]} cy={mic[1]} rx={27} ry={20} fill="#3C3560" {...S} strokeWidth={6} transform={`rotate(${grita * 40} ${mic})`} />
      </g>
      {pe && braco(-1, pe)}{pd && braco(1, pd, q.aponta)}
    </g>
  );
};
