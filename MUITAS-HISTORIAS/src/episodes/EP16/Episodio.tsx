import React from 'react';
import { AbsoluteFill, Html5Audio, staticFile, useCurrentFrame } from 'remotion';
import { FPS } from '../../config/tema';
import { Grao } from '../../effects/Efeitos';
import { Legendas, montaBlocos, Palavra } from '../../subtitles/Legendas';
import { LinhaDoTempo } from '../../transitions/LinhaDoTempo';
import { PLANOS } from './planos';
import palavras from './palavras.json';
export const BLOCOS = montaBlocos(palavras as Palavra[], true);
/** Palavras que são a piada: a legenda só mostra quando a voz chega nelas. */
const SEGREDO = ['NADA.', 'Pão.', 'CUECA.', 'AQUI?', 'BOTÃO.', 'DÉBITO.', 'HELICÓPTERO.', 'FERROU.', 'COMI', 'AJUDOU.', 'BICICLETA,', 'LENDA!', 'AUTÓGRAFO?', 'COMIGO.', 'LUA.', 'LUMINÁRIA', 'CÉU…', 'POSTE', 'BAIRRO', 'ENTREGAR.', 'VOCÊ.', 'ESCONDEU.', 'PÃO,'];
/** Episódio 16. `som` liga o áudio já mixado (só no Studio; o render final junta com FFmpeg). */
export const EP16: React.FC<{ som?: boolean; legendas?: boolean }> = ({ som = false, legendas = true }) => {
  const f = useCurrentFrame(), T = f / FPS;
  return (
    <AbsoluteFill>
      <LinhaDoTempo planos={PLANOS} T={T} />
      <Grao f={f} />
      {legendas && <Legendas T={T} blocos={BLOCOS} segredo={SEGREDO} />}
      {som && <Html5Audio src={staticFile('audio/EP16_mix.wav')} />}
    </AbsoluteFill>
  );
};
