import React from 'react';
import { AbsoluteFill, Html5Audio, staticFile, useCurrentFrame } from 'remotion';
import { kf } from '../../animations/anim';
import { FPS } from '../../config/tema';
import { Grao } from '../../effects/Efeitos';
import { Legendas, montaBlocos, Palavra } from '../../subtitles/Legendas';
import { LinhaDoTempo } from '../../transitions/LinhaDoTempo';
import { CUTUCA } from './cenas/bloco2';
import { PLANOS } from './planos';
import palavras from './palavras.json';
import { b, pal } from './voz';

export const BLOCOS = montaBlocos(palavras as Palavra[]);
// "Tem até LEGENDA!": a legenda fica na tela até o Téo cutucar
const LEG = BLOCOS.filter((q) => q.ws[0].l === 26).pop()!; LEG.b = b(125) - 0.05;
/** A legenda faz parte da história: balança quando o Téo cutuca e encolhe em "pensar BAIXO". */
const jeito = (T: number): React.CSSProperties => {
  const k = CUTUCA.filter((c) => T > c && T < b(125)).pop(), u = k === undefined ? 9 : T - k, e = Math.exp(-u * 6) * Math.sin(u * 32);
  const s = kf(T, [[pal(41, 4) - 0.05, 1], [pal(41, 6), 0.56, 'out'], [b(187.7) - 0.02, 0.56], [b(187.7), 1, 'lin'], [pal(42) + 0.1, 1.16, 'back']]);
  return { transformOrigin: '50% 78.5%', transform: `translateY(${k === undefined ? 0 : Math.abs(e) * 30}px) rotate(${k === undefined ? 0 : e * 5}deg) scale(${s})` };
};
/** Episódio 07. `som` liga o áudio já mixado (só no Studio; o render final junta com FFmpeg). */
export const EP07: React.FC<{ som?: boolean; legendas?: boolean }> = ({ som = false, legendas = true }) => {
  const f = useCurrentFrame(), T = f / FPS;
  return (
    <AbsoluteFill>
      <LinhaDoTempo planos={PLANOS} T={T} />
      <Grao f={f} />
      {legendas && <AbsoluteFill style={jeito(T)}><Legendas T={T} blocos={BLOCOS} /></AbsoluteFill>}
      {som && <Html5Audio src={staticFile('audio/EP07_mix.wav')} />}
    </AbsoluteFill>
  );
};
