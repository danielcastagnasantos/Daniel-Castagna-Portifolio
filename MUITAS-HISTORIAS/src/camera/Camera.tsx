import React, { createContext, useContext } from 'react';
import { A, L } from '../config/tema';
import { ruido } from '../animations/anim';

export interface Cam { x: number; y: number; z: number; rot?: number }
const Ctx = createContext<Cam>({ x: L / 2, y: A / 2, z: 1 });
/** Palco com câmera. `tremor` em px. Coordenadas do mundo = tela em zoom 1. */
export const Palco: React.FC<{ cam?: Partial<Cam>; tremor?: number; t?: number; fundo?: string; children: React.ReactNode; filtro?: string }> = ({ cam, tremor = 0, t = 0, fundo = '#171434', children, filtro }) => {
  const c = { x: L / 2, y: A / 2, z: 1, rot: 0, ...cam };
  // respiração de câmera na mão, quase imperceptível
  c.x += ruido(t * 0.5, 71) * 3 + ruido(t * 26, 72) * tremor;
  c.y += ruido(t * 0.45, 73) * 3 + ruido(t * 26, 74) * tremor;
  c.rot = (c.rot ?? 0) + ruido(t * 22, 75) * tremor * 0.03;
  return (
    <Ctx.Provider value={c}>
      <svg viewBox={`0 0 ${L} ${A}`} width={L} height={A} style={{ position: 'absolute', inset: 0, background: fundo, filter: filtro }}>{children}</svg>
    </Ctx.Provider>
  );
};
/** Camada com profundidade: 0 = infinito (não mexe), 1 = plano do personagem, >1 = primeiro plano. */
export const Camada: React.FC<{ prof?: number; desf?: number; children: React.ReactNode; opacity?: number }> = ({ prof = 1, desf = 0, children, opacity }) => {
  const c = useContext(Ctx);
  const z = 1 + (c.z - 1) * (prof < 1 ? 0.35 + prof * 0.65 : prof);
  const x = L / 2 + (c.x - L / 2) * prof, y = A / 2 + (c.y - A / 2) * prof;
  return (
    <g transform={`translate(${L / 2} ${A / 2}) rotate(${c.rot ?? 0}) scale(${z}) translate(${-x} ${-y})`} opacity={opacity} style={desf > 0.3 ? { filter: `blur(${desf}px)` } : undefined}>
      {children}
    </g>
  );
};
