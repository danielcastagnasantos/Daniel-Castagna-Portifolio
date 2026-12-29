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
const SEGREDO = ['POMBO.', 'CALÇA.', 'CUECA.', 'PEIXE.', 'PÉ,', 'PROMOÇÃO.', 'PROCESSOU.', 'GELADEIRA.', 'IDIOTA.', 'COXINHA.', 'juíza!', 'VIRA', 'CULPADO!', 'PUTA!', 'EMBORA.', 'DIVIDIU.', 'GUARDA.', 'TREZENTOS.', 'PAGO.'];
/** O palavrão fica na voz; na tela vai com asterisco. */
const CENSURA: Record<string, string> = { 'porra!': 'p*rra!', 'caralho!': 'car*lho!', 'CARALHO.': 'CAR*LHO.', Puta: 'P*ta', 'PUTA!': 'P*TA!' };
/** Episódio 15. `som` liga o áudio já mixado (só no Studio; o render final junta com FFmpeg). */
export const EP15: React.FC<{ som?: boolean; legendas?: boolean }> = ({ som = false, legendas = true }) => {
  const f = useCurrentFrame(), T = f / FPS;
  return (
    <AbsoluteFill>
      <LinhaDoTempo planos={PLANOS} T={T} />
      <Grao f={f} />
      {legendas && <Legendas T={T} blocos={BLOCOS} segredo={SEGREDO} troca={CENSURA} />}
      {som && <Html5Audio src={staticFile('audio/EP15_mix.wav')} />}
    </AbsoluteFill>
  );
};
