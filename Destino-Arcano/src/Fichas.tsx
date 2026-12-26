import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {Boneco, DefsRig, Vista, esqueleto} from './rig/Boneco';
import {pose, respira} from './rig/base';
import {ELENCO, EscudoIvo, Id} from './personagens/elenco';
/** Folha de poses: frente, três quartos, perfil e costas */
export const Folha: React.FC<{id: Id}> = ({id}) => { const t = useCurrentFrame() / 60; const f = ELENCO[id]; const vs: Vista[] = ['frente', 'tq', 'perfil', 'costas'];
  return <AbsoluteFill style={{background: '#77706c'}}><svg width={1920} height={1080} viewBox="0 0 1920 1080"><DefsRig id="luz" k={.92} luz={{amb: [1, 1, 1], rim: '#ffc27a', sombra: .4, forca: .7}} />
    {vs.map((v, i) => { const fr = v === 'frente' || v === 'costas'; const p = respira(pose(fr ? {vira: 0, olhar: [0, 0], bN: [-16, 6], bL: [16, -6], pN: [-46, 0, 0], pL: [46, 0, 0]} : v === 'perfil' ? {vira: 1.75, bN: [-4, 14], bL: [14, 14], pN: [-16, 0, 0], pL: [18, -4, 0]} : {}), t); const lg = f.largura ?? 1;
      return <g key={v} filter="url(#luz)"><g transform={`translate(${270 + i * 460} 1010) scale(.92)`}><Boneco f={f} p={p} t={t + 1} vista={v} marca={id === 'nilo' && v === 'frente' ? 0 : 0} />{id === 'ivo' && v !== 'costas' && <EscudoIvo p={p} e={esqueleto(p, v, lg)} k={v === 'perfil' ? .8 : 1} />}</g></g>; })}
  </svg></AbsoluteFill>; };
