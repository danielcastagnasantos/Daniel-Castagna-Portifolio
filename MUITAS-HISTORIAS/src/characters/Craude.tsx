import React from 'react';
import { COR } from '../config/tema';
import { clamp, E, mix, osc, P2, pisca, ruido } from '../animations/anim';
/** Craude: robô de mesa laranja, atendente do mês. Origem = base, sobre a mesa. Altura ≈ 470. */
const S = { stroke: COR.linha, strokeWidth: 7, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const };
const LAR = '#FF7A2B', LAR2 = '#D9551A', CREME = '#FFF1DA', TELA = '#1D2347', LUZ = '#7BF5E3';
interface Olho { ab: number; arco: number; tilt: number; w: number }
const OLHOS = {
  normal: { ab: 1, arco: 0, tilt: 0, w: 1 }, feliz: { ab: 0.95, arco: 1, tilt: 0, w: 1.12 }, orgulho: { ab: 0.62, arco: 0, tilt: 5, w: 1.1 }, atento: { ab: 1.2, arco: 0, tilt: 0, w: 1.06 },
  sem: { ab: 0.72, arco: 0, tilt: -12, w: 1 }, morto: { ab: 0.12, arco: 0, tilt: 0, w: 1.1 }, doce: { ab: 0.86, arco: 0.7, tilt: -4, w: 1.06 },
} satisfies Record<string, Olho>;
export type OlhosCraude = keyof typeof OLHOS;
export interface PropsCraude {
  T: number; x?: number; y?: number; s?: number; flip?: boolean; olhos?: OlhosCraude | [number, OlhosCraude][]; olhar?: P2; fala?: number; pensa?: number; ligado?: number;
  inclina?: number; cab?: number; cabX?: number; cabY?: number; maoE?: P2; maoD?: P2; formaE?: 'mit' | 'aponta' | 'aberta'; formaD?: 'mit' | 'aponta' | 'aberta'; rotE?: number; rotD?: number; itemE?: React.ReactNode; itemD?: React.ReactNode;
  /** chifrinhos de papel: 0 = sem, 1 = colados. `solta` 0..1 descola o da direita. */
  chifres?: number; solta?: number; passo?: number; sombra?: boolean; semCracha?: boolean; naFrente?: React.ReactNode; semPisca?: boolean; luz?: string; olhoCor?: string;
}
const Chifre: React.FC<{ rot?: number }> = ({ rot = 0 }) => <g transform={`rotate(${rot})`}><path d="M-34 6 C-30 -46 -8 -74 30 -92 C28 -56 34 -28 32 6 Z" fill="#E93A3A" {...S} strokeWidth={6} /><path d="M-14 -4 C-10 -34 2 -54 18 -66" stroke="#fff" strokeOpacity={0.45} strokeWidth={6} fill="none" strokeLinecap="round" /><path d="M-6 8 L-2 -88" stroke={COR.linha} strokeOpacity={0.22} strokeWidth={4} strokeDasharray="8 8" /></g>;
const FitaDurex: React.FC = () => <path d="M-46 -12 L44 -16 L48 14 L-42 18 Z" fill="#FFF6D6" fillOpacity={0.82} stroke={COR.linha} strokeOpacity={0.55} strokeWidth={4} strokeLinejoin="round" />;
export const Craude: React.FC<PropsCraude> = (q) => {
  const { T, x = 0, y = 0, s = 1, flip, olhos = 'normal', olhar = [0, 0], fala = 0, pensa = 0, ligado = 1, inclina = 0, cab = 0, cabX = 0, cabY = 0, chifres = 0, solta = 0, passo = 0, sombra = true, luz, olhoCor = LUZ } = q;
  let o: Olho = OLHOS.normal;
  if (typeof olhos === 'string') o = OLHOS[olhos]; else { let i = 0; while (i < olhos.length - 1 && T >= olhos[i + 1][0]) i++; const a = OLHOS[olhos[Math.max(0, i - 1)][1]], b = OLHOS[olhos[i][1]], u = i ? E.out(clamp((T - olhos[i][0]) / 0.12)) : 1; o = { ab: mix(a.ab, b.ab, u), arco: mix(a.arco, b.arco, u), tilt: mix(a.tilt, b.tilt, u), w: mix(a.w, b.w, u) }; }
  const pi = q.semPisca ? 1 : pisca(T, 41), bob = osc(T, 0.45, 2.5) + fala * -5, h = Math.max(3, 74 * o.ab * pi * ligado), cr = cab + ruido(T * 0.6, 12) * 1.2 + osc(T, 3.1, fala * 1.6);
  const mE: P2 = q.maoE ?? [-31, 122], mD: P2 = q.maoD ?? [31, 122];
  const braco = (l: -1 | 1, m: P2, f: PropsCraude['formaE'], item: React.ReactNode, rot?: number) => { const a: P2 = [l * 92, -186], b: P2 = [m[0], -186 + m[1]]; const d = Math.hypot(b[0] - a[0], b[1] - a[1]); const dob = Math.max(0, 190 - d) * 0.55; const c: P2 = [(a[0] + b[0]) / 2 + l * dob, (a[1] + b[1]) / 2 + dob * 0.7]; const p = `M${a} Q${c} ${b}`; const r = rot ?? (Math.atan2(b[1] - c[1], b[0] - c[0]) * 180) / Math.PI;
    return <g key={l}><path d={p} fill="none" stroke={COR.linha} strokeWidth={38} strokeLinecap="round" /><path d={p} fill="none" stroke="#5B6190" strokeWidth={25} strokeLinecap="round" /><path d={p} fill="none" stroke="#8A91C4" strokeWidth={25} strokeDasharray="7 13" /><circle cx={a[0]} cy={a[1]} r={24} fill={LAR2} {...S} strokeWidth={6} />
      <g transform={`translate(${b[0]} ${b[1]}) rotate(${r})`}>{item && <g transform={`rotate(${-r})`}>{item}</g>}{f === 'aponta' && <path d="M14 -6 H62" stroke={COR.linha} strokeWidth={32} strokeLinecap="round" />}{f === 'aponta' && <path d="M14 -6 H62" stroke={CREME} strokeWidth={19} strokeLinecap="round" />}{f === 'aberta' && [-32, 0, 32].map((g) => <g key={g} transform={`rotate(${g})`}><path d="M10 0 H50" stroke={COR.linha} strokeWidth={30} strokeLinecap="round" /><path d="M10 0 H50" stroke={CREME} strokeWidth={17} strokeLinecap="round" /></g>)}<circle cx={6} r={29} fill={CREME} {...S} strokeWidth={6} />{f !== 'aberta' && <path d={`M2 ${-l * 26} q18 ${-l * 16} 24 ${l * 4}`} fill={CREME} {...S} strokeWidth={6} />}</g></g>; };
  const p1 = Math.max(0, Math.sin(passo * Math.PI * 2)) * 22, p2 = Math.max(0, -Math.sin(passo * Math.PI * 2)) * 22;
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      {sombra && <ellipse cy={6} rx={136} ry={20} fill={COR.linha} opacity={0.28} />}
      <path d={`M-84 ${-p1} C-88 -44 -20 -44 -24 ${-p1} Z`} fill="#4A4F7D" {...S} /><path d={`M24 ${-p2} C20 -44 88 -44 84 ${-p2} Z`} fill="#4A4F7D" {...S} />
      <g transform={`rotate(${inclina + osc(passo, 1, passo ? 3 : 0)}) translate(0 ${-Math.abs(Math.sin(passo * Math.PI * 2)) * 8})`}>
        <path d="M-98 -150 C-102 -224 -76 -244 0 -244 C76 -244 102 -224 98 -150 L84 -46 Q78 -26 54 -26 H-54 Q-78 -26 -84 -46 Z" fill={LAR} {...S} strokeWidth={8} /><path d="M52 -240 C96 -232 102 -214 98 -150 L84 -46 Q78 -26 54 -26 H28 C58 -80 66 -180 52 -240 Z" fill={LAR2} opacity={0.65} /><path d="M-80 -176 q0 -42 34 -48" stroke="#fff" strokeOpacity={0.6} strokeWidth={9} fill="none" strokeLinecap="round" />
        <path d="M-62 -130 H62 L56 -52 H-56 Z" fill={CREME} {...S} strokeWidth={5} />
        {/* gravatinha e crachá de atendente do mês */}
        <path d="M0 -226 L-34 -244 V-204 Z M0 -226 L34 -244 V-204 Z" fill="#7A3FF2" {...S} strokeWidth={5} /><circle cy={-226} r={9} fill="#7A3FF2" {...S} strokeWidth={5} />
        {!q.semCracha && <g transform={flip ? 'scale(-1 1)' : undefined}><text y={-101} textAnchor="middle" fontFamily="Poppins" fontWeight={900} fontSize={25} fill={COR.linha}>CRAUDE</text><path d="M58 -196 l5 10 11 1 -8 8 2 11 -10 -5 -10 5 2 -11 -8 -8 11 -1 Z" fill="#FFC933" stroke={COR.linha} strokeWidth={4} strokeLinejoin="round" /></g>}
        {/* cabeça */}
        <g transform={`translate(${cabX} ${-250 + cabY + bob}) rotate(${cr})`}>
          <rect x={-26} y={-16} width={52} height={34} fill="#5B6190" {...S} strokeWidth={6} />
          <path d="M0 -196 V-236" {...S} strokeWidth={9} /><circle cy={-246} r={16} fill={ligado > 0.5 ? '#FFC933' : '#6A6483'} {...S} strokeWidth={6} />
          <rect x={-164} y={-134} width={30} height={62} rx={13} fill={LAR2} {...S} /><rect x={134} y={-134} width={30} height={62} rx={13} fill={LAR2} {...S} />
          <rect x={-146} y={-200} width={292} height={192} rx={58} fill={LAR} {...S} strokeWidth={8} /><path d="M96 -196 C146 -190 146 -160 146 -104 C146 -30 140 -14 88 -8 H60 C120 -40 124 -150 96 -196 Z" fill={LAR2} opacity={0.6} /><path d="M-116 -178 H-40" stroke="#fff" strokeOpacity={0.65} strokeWidth={10} strokeLinecap="round" />
          <rect x={-118} y={-168} width={236} height={130} rx={36} fill={TELA} {...S} strokeWidth={6} />
          <g transform={`translate(${olhar[0] * 20} ${olhar[1] * 13})`}>
            {pensa > 0 ? [0, 1, 2].map((i) => <circle key={i} cx={-44 + i * 44} cy={-104 - Math.max(0, osc(T, 2, 16, -i * 0.17))} r={13} fill={olhoCor} opacity={0.5 + 0.5 * Math.max(0, osc(T, 2, 1, -i * 0.17))} />)
              : [-1, 1].map((l) => <g key={l} transform={`translate(${l * 52} -112) rotate(${l * o.tilt})`}><ellipse rx={42} ry={h * 0.6 + 8} fill={olhoCor} opacity={0.14 * ligado} />{o.arco > 0.5 && pi > 0.4 && ligado > 0.5 ? <path d={`M-26 16 Q0 ${-46 * o.arco} 26 16`} fill="none" stroke={olhoCor} strokeWidth={17} strokeLinecap="round" /> : <rect x={-19 * o.w} y={-h / 2} width={38 * o.w} height={h} rx={Math.min(18, h / 2)} fill={ligado > 0.05 ? olhoCor : '#39406E'} />}</g>)}
            {pensa === 0 && ligado > 0.4 && <path d={fala > 0.06 ? `M-22 -66 Q0 ${-62 - fala * 8} 22 -66 Q${20} ${-60 + fala * 30} 0 ${-60 + fala * 30} Q-20 ${-60 + fala * 30} -22 -66 Z` : 'M-16 -66 Q0 -54 16 -66'} fill={fala > 0.06 ? olhoCor : 'none'} stroke={olhoCor} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" />}
          </g>
          <path d="M-100 -124 q2 -30 32 -32" stroke="#fff" strokeOpacity={0.28} strokeWidth={8} fill="none" strokeLinecap="round" />
          {chifres > 0 && <g><g transform={`translate(-88 -196) scale(${-chifres} ${chifres})`}><Chifre rot={8} /><FitaDurex /></g>{solta < 1 && <g transform={`translate(88 -196) scale(${chifres})`}><g transform={`rotate(${solta * 84 + osc(T, 5, solta * 5)} 40 6)`}><Chifre rot={8} /></g><FitaDurex /></g>}</g>}
        </g>
        {braco(-1, mE, q.formaE, q.itemE, q.rotE)}{braco(1, mD, q.formaD, q.itemD, q.rotD)}{q.naFrente}
      </g>
      {luz && <ellipse cy={-230} rx={250} ry={290} fill={luz} opacity={0.12} />}
    </g>
  );
};
export { Chifre };
