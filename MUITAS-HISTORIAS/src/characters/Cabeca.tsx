import React, { useId } from 'react';
import { Def } from '../config/personagens';
import { COR, TRACO } from '../config/tema';
import { Expr } from '../config/expressoes';
import { clamp, osc, ruido } from '../animations/anim';
import { CabeloCostas, CabeloFrente, CabeloTras } from './Cabelo';

const FACE = 'M0 -156 C112 -156 176 -90 176 6 C176 96 102 158 0 158 C-102 158 -176 96 -176 6 C-176 -90 -112 -156 0 -156 Z';
export const escurece = (hex: string, f = 0.8) => {
  const n = parseInt(hex.slice(1), 16);
  const c = [n >> 16, (n >> 8) & 255, n & 255].map((v) => Math.round(clamp(v * f, 0, 255)));
  return `rgb(${c.join(',')})`;
};
export interface PropsCabeca {
  d: Def;
  e: Expr;
  t: number;
  pisca: number;
  olhar: [number, number];
  vira: number; // -1..1 (3/4), ±1 perfil
  fala: number;
  balanco: number;
  costas?: boolean;
  brilhoOlhos?: number; // vilão com poder ativo
  lagrima?: number;
  /** luz colorida no rosto (TV) */
  luz?: { cor: string; o: number };
}

const Olho: React.FC<{ x: number; y: number; lado: number; e: Expr; ab: number; olhar: [number, number]; iris: string; pele: string; ex: number; id: string; brilho: number; t: number; chap?: boolean }> = ({ x, y, lado, e, ab, olhar, iris, pele, ex, id, brilho, t, chap }) => {
  const rx = 51, ry = 55;
  const k = e.olho * ab;
  if (k < 0.12) {
    const feliz = e.palpB > 0.05 || e.bb > 40 || e.sob > 10;
    return <path d={feliz ? `M${x - 42 * ex} ${y + 12} Q${x} ${y - 30} ${x + 42 * ex} ${y + 12}` : `M${x - 42 * ex} ${y} Q${x} ${y + 24} ${x + 42 * ex} ${y}`} fill="none" stroke={COR.linha} strokeWidth={8.5} strokeLinecap="round" />;
  }
  const sy = k > 1 ? 1 + (k - 1) * 0.8 : k;
  const sx = k > 1 ? 1 + (k - 1) * 0.55 : 1;
  const w = rx * sx * ex, h = ry * sy;
  const r = 30 * e.pup;
  const px = x + clamp(olhar[0] - lado * e.vesgo, -1, 1) * (w - r * 0.86), py = y + clamp(olhar[1], -1, 1) * (h - r * 0.86) * (k < 1 ? 0.6 : 1);
  const cai = -h - 6 + e.palp * h * 2;
  return (
    <g>
      <clipPath id={id}><ellipse cx={x} cy={y} rx={w} ry={h} /></clipPath>
      <ellipse cx={x} cy={y} rx={w} ry={h} fill={brilho > 0.02 ? '#F3E2FF' : chap ? '#FFE4DE' : '#FFFFFF'} />
      <g clipPath={`url(#${id})`}>
        <ellipse cx={x} cy={y - h * 0.86} rx={w * 1.1} ry={h * 0.5} fill={COR.linha} opacity={0.12} />
        {chap && <path d={`M${x - w} ${y + 14} q18 -10 26 2 q8 10 18 4 M${x + w} ${y + 8} q-16 -12 -26 0 q-6 12 -18 6 M${x - w + 6} ${y + 34} q14 -4 22 4`} fill="none" stroke="#F0645A" strokeOpacity={0.75} strokeWidth={4} strokeLinecap="round" />}
        <circle cx={px} cy={py} r={r} fill={iris} stroke={escurece(iris, 0.55)} strokeWidth={5} />
        <path d={`M${px - r * 0.7} ${py + r * 0.36} A${r * 0.8} ${r * 0.8} 0 0 0 ${px + r * 0.7} ${py + r * 0.36} Z`} fill="#fff" opacity={0.28} />
        <circle cx={px} cy={py} r={r * 0.53} fill="#1A1230" />
        <circle cx={px - r * 0.34} cy={py - r * 0.4} r={r * 0.31} fill="#fff" />
        <circle cx={px + r * 0.38} cy={py + r * 0.3} r={r * 0.14} fill="#fff" opacity={0.95} />
        {brilho > 0.02 && <ellipse cx={x} cy={y} rx={w} ry={h} fill="#C98BFF" opacity={brilho * (0.72 + osc(t, 5, 0.12))} />}
        {brilho > 0.02 && <circle cx={px} cy={py} r={r * 0.62} fill="#fff" opacity={brilho} />}
        {e.palp > 0.02 && <><rect x={x - w - 8} y={y - h - 40} width={w * 2 + 16} height={40 + cai + h} fill={escurece(pele, 0.93)} transform={`rotate(${-e.sobRot * 0.5 * lado * -1} ${x} ${y})`} /><path d={`M${x - w - 8} ${y + cai} L${x + w + 8} ${y + cai}`} stroke={COR.linha} strokeWidth={8} transform={`rotate(${-e.sobRot * 0.5 * lado * -1} ${x} ${y})`} /></>}
        {e.palpB > 0.02 && <><ellipse cx={x} cy={y + h * (1.95 - e.palpB * 2)} rx={w * 1.3} ry={h} fill={pele} /><ellipse cx={x} cy={y + h * (1.95 - e.palpB * 2)} rx={w * 1.3} ry={h} fill="none" stroke={COR.linha} strokeOpacity={0.45} strokeWidth={4} /></>}
      </g>
      <ellipse cx={x} cy={y} rx={w} ry={h} fill="none" stroke={COR.linha} strokeWidth={TRACO} />
    </g>
  );
};

export const Cabeca: React.FC<PropsCabeca> = ({ d, e: e0, t, pisca, olhar, vira, fala, balanco, costas, brilhoOlhos = 0, lagrima = 0, luz }) => {
  const e: Expr = d.chapado && e0.olho > 0.2 ? { ...e0, palp: Math.max(e0.palp, e0.olho > 1.1 ? 0.14 : 0.32), palpB: Math.max(e0.palpB, 0.06) } : e0;
  const id = 'h' + useId().replace(/[^a-zA-Z0-9]/g, '');
  const esc = escurece(d.pele, 0.86);
  if (costas)
    return (
      <g>
        <ellipse cx={-172} cy={24} rx={27} ry={33} fill={d.pele} stroke={COR.linha} strokeWidth={TRACO} />
        <ellipse cx={172} cy={24} rx={27} ry={33} fill={d.pele} stroke={COR.linha} strokeWidth={TRACO} />
        <path d={FACE} fill={d.pele} stroke={COR.linha} strokeWidth={TRACO} />
        <CabeloTras d={d} b={balanco} />
        <CabeloCostas d={d} b={balanco} />
      </g>
    );
  const perfil = Math.abs(vira) > 0.94;
  const s = Math.sign(vira) || 1;
  const dx = vira * 44;
  const ab = pisca;
  // boca
  const f = fala;
  const bw = e.bw * (1 - f * 0.16) + (f > 0 ? ruido(t * 9, 3) * 9 * f : 0);
  const bt = e.bt - f * 10, bb = Math.max(e.bb, e.bb > 34 ? e.bb * (0.45 + 0.55 * f) + 10 * f : e.bb) + f * 50 * (e.bb > 34 ? 0.35 : 1);
  const mx = dx * 1.12 + e.bx * s + (perfil ? s * 34 : 0), my = 96 + (e.bt < -20 ? 6 : 0);
  const aberta = bb - bt > 9;
  const k = 0.42;
  const bocaPath = `M${-bw / 2} 0 C${-bw * k} ${bt * 1.33} ${bw * k} ${bt * 1.33} ${bw / 2} 0 C${bw * k} ${bb * 1.33} ${-bw * k} ${bb * 1.33} ${-bw / 2} 0 Z`;
  const w1 = e.onda * 9 * (1 + osc(t, 7, 0.35));
  const linhaBoca = e.onda > 0.1
    ? `M${-bw / 2} ${bt * 0.3} Q${-bw * 0.36} ${-w1 + bt} ${-bw * 0.2} ${bt * 0.7} T${bw * 0.1} ${bt * 0.7} T${bw * 0.36} ${bt * 0.7} T${bw / 2} ${bt * 0.3}`
    : `M${-bw / 2} 0 Q0 ${bt * 1.8} ${bw / 2} 0`;
  const eyL = -70 + dx * 0.9, eyR = 70 + dx * 0.9;
  const exL = vira < 0 ? 1 - Math.abs(vira) * 0.2 : 1, exR = vira > 0 ? 1 - Math.abs(vira) * 0.2 : 1;
  const sobY = -56 - e.sob * 0.8;
  const sob = (x: number, lado: number, mostra: boolean) => {
    if (!mostra) return null;
    const asy = lado > 0 ? e.sobAss : -e.sobAss * 0.4;
    // sobRot > 0: ponta interna sobe
    const r = lado * e.sobRot;
    return <path d="M-38 7 Q-4 -15 38 5" transform={`translate(${x} ${sobY - asy}) rotate(${r})`} fill="none" stroke={d.estilo === 'careca' ? escurece(d.cabelo, 0.7) : d.estilo === 'bone' ? '#2B1B1E' : escurece(d.cabelo, 0.5)} strokeWidth={14} strokeLinecap="round" />;
  };
  return (
    <g>
      <CabeloTras d={d} b={balanco} />
      {/* orelhas */}
      {!(perfil && s > 0) && <g><ellipse cx={-172 + Math.max(0, dx) * 0.6} cy={26} rx={28} ry={34} fill={d.pele} stroke={COR.linha} strokeWidth={TRACO} /><path d={`M${-184 + Math.max(0, dx) * 0.6} 16 q12 4 6 20`} fill="none" stroke={COR.linha} strokeOpacity={0.5} strokeWidth={5} strokeLinecap="round" /></g>}
      {!(perfil && s < 0) && <g><ellipse cx={172 + Math.min(0, dx) * 0.6} cy={26} rx={28} ry={34} fill={d.pele} stroke={COR.linha} strokeWidth={TRACO} /><path d={`M${184 + Math.min(0, dx) * 0.6} 16 q-12 4 -6 20`} fill="none" stroke={COR.linha} strokeOpacity={0.5} strokeWidth={5} strokeLinecap="round" /></g>}
      {d.brinco && <><circle cx={-178} cy={64} r={9} fill={COR.amarelo} stroke={COR.linha} strokeWidth={4} /><circle cx={178} cy={64} r={9} fill={COR.amarelo} stroke={COR.linha} strokeWidth={4} /></>}
      <clipPath id={id + 'f'}><path d={FACE} /></clipPath>
      <path d={FACE} fill={d.pele} />
      <g clipPath={`url(#${id}f)`}>
        <path d="M176 -160 L176 170 L-40 170 C90 150 140 60 128 -60 Z" fill={esc} opacity={0.55} />
        <path d="M-180 80 C-120 150 120 150 180 80 L180 180 L-180 180 Z" fill={esc} opacity={0.35} />
        <ellipse cx={-116 + dx} cy={74} rx={38} ry={24} fill="#FF7A6B" opacity={0.42 * e.corar} />
        <ellipse cx={116 + dx} cy={74} rx={38} ry={24} fill="#FF7A6B" opacity={0.42 * e.corar} />
        {d.barba && d.estilo !== 'vilao' && <path d="M-180 20 C-150 70 -110 72 -70 70 C-30 60 30 60 70 70 C110 72 150 70 180 20 L180 180 L-180 180 Z" fill={d.barba} opacity={0.92} transform={`translate(${dx * 0.5} 8)`} />}
      </g>
      <path d={FACE} fill="none" stroke={COR.linha} strokeWidth={TRACO} />
      {perfil && <path d={`M${s * 170} 34 q${s * 30} 6 ${s * 22} 26 q${-s * 8} 12 ${-s * 26} 6`} fill={d.pele} stroke={COR.linha} strokeWidth={TRACO} strokeLinejoin="round" />}
      {/* olhos */}
      {!(perfil && s > 0) && <Olho id={id + 'l'} x={eyL + (perfil ? s * -12 : 0)} y={18} lado={-1} e={e} ab={ab} olhar={olhar} iris={d.iris} pele={d.pele} ex={exL} brilho={brilhoOlhos} t={t} chap={d.chapado} />}
      {!(perfil && s < 0) && <Olho id={id + 'r'} x={eyR + (perfil ? s * 12 : 0)} y={18} lado={1} e={e} ab={ab} olhar={olhar} iris={d.iris} pele={d.pele} ex={exR} brilho={brilhoOlhos} t={t} chap={d.chapado} />}
      {/* nariz */}
      {!perfil && <path d={`M${dx * 1.35 - 11} 60 q11 ${12} 22 0`} fill="none" stroke={escurece(d.pele, 0.55)} strokeWidth={6.5} strokeLinecap="round" />}
      {/* boca */}
      <g transform={`translate(${mx} ${my})`}>
        {aberta ? (
          <g>
            <clipPath id={id + 'm'}><path d={bocaPath} /></clipPath>
            <path d={bocaPath} fill={COR.boca} />
            <g clipPath={`url(#${id}m)`}>
              <ellipse cx={0} cy={bb + 4} rx={bw * 0.32} ry={Math.max(8, (bb - bt) * 0.34)} fill={COR.lingua} />
              {e.dentes > 0.4 && <rect x={-bw / 2} y={bt - 6} width={bw} height={(bb - bt) * 0.24 + 12} rx={6} fill="#fff" />}
            </g>
            <path d={bocaPath} fill="none" stroke={COR.linha} strokeWidth={6.5} strokeLinejoin="round" />
          </g>
        ) : (
          <path d={linhaBoca} fill="none" stroke={COR.linha} strokeWidth={7.5} strokeLinecap="round" strokeLinejoin="round" />
        )}
      </g>
      {d.bigode && <path d="M0 -8 C22 -26 62 -22 80 6 C54 12 26 12 0 4 C-26 12 -54 12 -80 6 C-62 -22 -22 -26 0 -8 Z" transform={`translate(${dx * 1.15} 82)`} fill={d.bigode} stroke={COR.linha} strokeWidth={5} strokeLinejoin="round" />}
      {d.estilo === 'vilao' && <path d={`M-30 0 C-18 -8 18 -8 30 0 L0 54 Z`} transform={`translate(${dx * 1.1} ${134 + (aberta ? clamp(bb * 0.4, 0, 26) : 0)})`} fill={d.barba} stroke={COR.linha} strokeWidth={5} strokeLinejoin="round" />}
      <CabeloFrente d={d} b={balanco} />
      {sob(eyL + (perfil ? -s * 12 : 0), -1, !(perfil && s > 0))}
      {sob(eyR + (perfil ? s * 12 : 0), 1, !(perfil && s < 0))}
      {d.oculos && !perfil && (
        <g fill="#fff" fillOpacity={0.12} stroke={d.oculos} strokeWidth={10}>
          <circle cx={eyL} cy={18} r={64} /><circle cx={eyR} cy={18} r={64} />
          <path d={`M${eyL + 62} 8 Q${dx} -8 ${eyR - 62} 8 M${eyL - 62} 8 L-172 14 M${eyR + 62} 8 L172 14`} fill="none" />
        </g>
      )}
      {/* suor em gotas que escorrem */}
      {e.suor > 0.3 && [0, 1].map((i) => {
        const p = ((t * 0.85 + i * 0.5) % 1);
        const lado = i ? 1 : -1;
        return <path key={i} d="M0 -26 C14 -4 17 6 17 13 A17 17 0 0 1 -17 13 C-17 6 -14 -4 0 -26 Z" transform={`translate(${lado * (150 + p * 14)} ${-70 + p * p * 130}) scale(${Math.min(1, p * 5) * 0.95})`} opacity={(1 - p * p) * e.suor} fill="#8EDCFF" stroke={COR.linha} strokeWidth={5} />;
      })}
      {lagrima > 0 && [-1, 1].map((l) => <path key={l} d="M0 -26 C14 -4 17 6 17 13 A17 17 0 0 1 -17 13 C-17 6 -14 -4 0 -26 Z" transform={`translate(${l * 92 + dx} ${84}) scale(${lagrima})`} fill="#8EDCFF" stroke={COR.linha} strokeWidth={5} />)}
      {luz && <path d={FACE} fill={luz.cor} opacity={luz.o} style={{ mixBlendMode: 'soft-light' }} />}
    </g>
  );
};
