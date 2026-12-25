import React from 'react';
import { AbsoluteFill } from 'remotion';
import { clamp, E } from '../animations/anim';
import { L } from '../config/tema';

export type Entrada = 'corte' | 'chicote' | 'chicoteE' | 'flash';
export interface Plano { id: string; a: number; C: React.FC<{ T: number }>; entra?: Entrada }
const MEIO = 0.14; // metade da duração do chicote, em segundos

const Borrado: React.FC<{ x: number; b: number; children: React.ReactNode }> = ({ x, b, children }) => (
  <div style={{ position: 'absolute', inset: 0, transform: `translateX(${x}px)`, filter: b > 1.5 ? `url(#borraX${Math.min(6, Math.ceil(b / 9))})` : undefined }}>{children}</div>
);
/** Monta os planos em sequência. Tempo absoluto do episódio em segundos. */
export const LinhaDoTempo: React.FC<{ planos: Plano[]; T: number }> = ({ planos, T }) => {
  let i = 0;
  while (i < planos.length - 1 && T >= planos[i + 1].a) i++;
  const at = planos[i], prox = planos[i + 1];
  const chic = (p?: Plano) => p && (p.entra === 'chicote' || p.entra === 'chicoteE');
  let saindo: Plano | undefined, entrando: Plano | undefined, corte = 0;
  if (chic(prox) && T > prox.a - MEIO) { saindo = at; entrando = prox; corte = prox.a; }
  else if (chic(at) && i > 0 && T < at.a + MEIO) { saindo = planos[i - 1]; entrando = at; corte = at.a; }
  let miolo: React.ReactNode;
  if (saindo && entrando) {
    const u = clamp((T - corte + MEIO) / (2 * MEIO));
    const q = E.io(u), dir = entrando.entra === 'chicote' ? -1 : 1;
    const v = (E.io(clamp(u + 0.03)) - E.io(clamp(u - 0.03))) / 0.06; // velocidade define o borrão
    const W = L + 40, b = v * 19;
    miolo = <><Borrado x={dir * q * W} b={b}><saindo.C T={T} /></Borrado><Borrado x={dir * (q - 1) * W} b={b}><entrando.C T={T} /></Borrado></>;
  } else miolo = <at.C T={T} />;
  const fl = at.entra === 'flash' ? 1 - clamp((T - at.a) / 0.2) : 0;
  return (
    <AbsoluteFill style={{ background: '#120E28', overflow: 'hidden' }}>
      <svg width={0} height={0} style={{ position: 'absolute' }}>{[1, 2, 3, 4, 5, 6].map((k) => <filter key={k} id={`borraX${k}`} x="-10%" width="120%" y="0" height="100%"><feGaussianBlur stdDeviation={`${k * 9} 0`} /></filter>)}</svg>
      {miolo}
      {fl > 0 && <AbsoluteFill style={{ background: '#FFFDF2', opacity: fl * fl }} />}
    </AbsoluteFill>
  );
};
