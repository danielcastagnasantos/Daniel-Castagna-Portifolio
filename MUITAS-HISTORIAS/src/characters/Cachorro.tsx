import React from 'react';
import { COR, TRACO } from '../config/tema';
import { caminhada, osc, pisca } from '../animations/anim';

/** Caramelo, o vira-lata. `corpo` = opacidade do corpo; a coleira continua visível. */
export const Cachorro: React.FC<{ x: number; y: number; s?: number; t: number; corpo?: number; flip?: boolean; fase?: number; feliz?: boolean; pulo?: number; coleiraLivre?: number }> = ({ x, y, s = 1, t, corpo = 1, flip, fase, feliz = true, pulo = 0, coleiraLivre = 0 }) => {
  const S = { stroke: COR.linha, strokeWidth: TRACO, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const };
  const c = '#E59A4B', c2 = '#FBE3C2', esc = '#B86F2C';
  const and = fase !== undefined;
  const w = and ? caminhada(fase!, 34, 24) : null;
  const w2 = and ? caminhada(fase! + 0.25, 34, 24) : null;
  const ab = pisca(t, 21);
  const bob = and ? w!.quadril * 0.6 : osc(t, 1.4, 3);
  const pata = (px: number, p: [number, number, number] | undefined, cor: string) => {
    const [dx, dy] = p ?? [0, 0];
    return <g><path d={`M${px} -96 Q${px + dx * 0.2 - 8} -46 ${px + dx} ${-18 + dy}`} fill="none" stroke={COR.linha} strokeWidth={48} strokeLinecap="round" /><path d={`M${px} -96 Q${px + dx * 0.2 - 8} -46 ${px + dx} ${-18 + dy}`} fill="none" stroke={cor} strokeWidth={34} strokeLinecap="round" /><ellipse cx={px + dx + 8} cy={-14 + dy} rx={28} ry={15} fill={c2} {...S} strokeWidth={6} /></g>;
  };
  return (
    <g transform={`translate(${x} ${y - pulo}) scale(${flip ? -s : s} ${s})`}>
      <g opacity={corpo}>
        <ellipse cx={0} cy={0 + pulo / s} rx={170} ry={18} fill={COR.linha} opacity={0.22} />
        <g transform={`rotate(${osc(t, feliz ? 3.4 : 1, 22)} -140 -150)`}><path d="M-128 -140 C-190 -160 -226 -210 -206 -252 C-184 -262 -172 -238 -172 -222 C-160 -190 -132 -184 -112 -170 Z" fill={c} {...S} /></g>
        {pata(-88, w?.peE, esc)}{pata(94, w2?.peE, esc)}
        <g transform={`translate(0 ${bob})`}>
          <path d="M-146 -138 C-150 -206 -80 -218 0 -206 C70 -222 146 -206 142 -132 C140 -76 60 -74 0 -74 C-70 -74 -142 -78 -146 -138 Z" fill={c} {...S} />
          <path d="M-90 -80 C-40 -98 50 -98 110 -84 C80 -72 -60 -72 -90 -80 Z" fill={c2} />
          <path d="M-60 -204 C-40 -180 -4 -180 14 -204 Z" fill={esc} opacity={0.6} />
        </g>
        {pata(-112, w?.peD, c)}{pata(116, w2?.peD, c)}
      </g>
      <g transform={`translate(${108} ${-214 + bob}) rotate(${osc(t, 0.8, 4)} 0 40)`}>
        <g opacity={corpo}>
          <path d="M-96 -70 C-150 -60 -162 20 -128 56 C-104 48 -84 10 -70 -30 Z" fill={esc} {...S} transform={`rotate(${osc(t, 1.4, 6)} -80 -60)`} />
          <path d="M0 -112 C70 -112 112 -70 112 -12 C150 -6 156 40 128 58 C96 84 -20 92 -66 64 C-120 30 -112 -112 0 -112 Z" fill={c} {...S} />
          <path d="M20 26 C40 4 120 -4 138 22 C146 60 90 76 50 72 C14 68 4 46 20 26 Z" fill={c2} />
          <path d="M96 -74 C150 -76 172 -10 146 34 C122 30 100 0 88 -36 Z" fill={esc} {...S} transform={`rotate(${-osc(t, 1.4, 6)} 100 -66)`} />
          {[[-22, 1], [58, 1]].map(([ex], i) => ab < 0.15 ? <path key={i} d={`M${ex - 22} -22 q22 18 44 0`} fill="none" {...S} /> : <g key={i}><ellipse cx={ex} cy={-24} rx={27} ry={30 * ab} fill="#fff" {...S} strokeWidth={6} /><circle cx={ex + 7} cy={-22} r={16 * ab} fill="#2A1A18" /><circle cx={ex + 2} cy={-29} r={6} fill="#fff" /></g>)}
          <path d="M66 16 C84 6 112 6 124 18 C118 40 78 42 66 16 Z" fill="#2A1A2A" /><ellipse cx={92} cy={16} rx={9} ry={4} fill="#fff" opacity={0.6} />
          <path d="M94 34 L94 46 M58 44 Q78 64 94 46 Q112 62 128 42" fill="none" {...S} strokeWidth={6} />
          {feliz && <path d="M74 54 C76 88 108 90 110 54 Q94 62 74 54 Z" fill={COR.lingua} {...S} strokeWidth={6} transform={`translate(0 ${osc(t, 3.4, 3)})`} />}
        </g>
      </g>
      {/* coleira: sempre visível */}
      <g transform={`translate(${66} ${-150 + bob - coleiraLivre}) rotate(${-22 + osc(t, 2.4, corpo < 0.5 ? 5 : 2)})`}>
        {corpo < 0.95 && <path d="M-62 -4 C-62 -30 62 -30 62 -4" fill="none" stroke="#9E1F2C" strokeWidth={24} opacity={1 - corpo} />}
        <path d="M-64 -4 C-52 34 52 34 64 -4" fill="none" stroke={COR.linha} strokeWidth={38} strokeLinecap="round" />
        <path d="M-64 -4 C-52 34 52 34 64 -4" fill="none" stroke="#E5364A" strokeWidth={24} strokeLinecap="round" />
        {[-38, 38].map((v) => <circle key={v} cx={v} cy={17 - Math.abs(v) * 0.1} r={6} fill={COR.amarelo} />)}
        <g transform={`translate(0 42) rotate(${osc(t, 3.1, 16)})`}><path d="M-20 6 a11 11 0 1 1 6 -14 L14 -8 a11 11 0 1 1 6 14 a11 11 0 1 1 -6 14 L-14 20 a11 11 0 1 1 -6 -14 Z" fill={COR.amareloForte} {...S} strokeWidth={6} /></g>
      </g>
    </g>
  );
};
