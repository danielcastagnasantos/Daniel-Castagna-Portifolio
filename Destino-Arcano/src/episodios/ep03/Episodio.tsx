// EP03 · Com a minha boca. Abre no resultado do dado (voto C) e termina na nova votação, em pouco mais de um minuto.
import React from 'react';
import {AbsoluteFill, Audio, staticFile, useCurrentFrame} from 'remotion';
import T from './tempos.json';
import type {P} from '../../plano';
import {clamp} from '../../rig/base';
import {Grupo, Legenda} from '../../ui/Ui';
import {carregaFontes} from '../../ui/fontes';
import {E} from './base';
import {Abraca, Ajoelha, Boca, Chama, Coroado, Corre, Costas, Dado, Desconfia, Dezoito, Memorias, Minha, Segredo, SouEu, Troca, UmDeVida, VozRei} from './PlanosTroca';
import {Acaba, Cochicho, Final, Fogo3, Mata, NaoSabia, Segundo, Trono} from './PlanosVoto';
carregaFontes();
export const DUR = T.quadros;
export const PLANOS: [string, number, React.FC<P>][] = [
  ['dado', 0, Dado], ['boca', E.rei - .06, Boca], ['minha', E.com - .04, Minha], ['troca', E.gente - .08, Troca], ['dezoito', E.ficou - .08, Dezoito], ['coroado', E.eufiquei - .02, Coroado], ['costas', E.dor - .08, Costas], ['um', E.um - .22, UmDeVida],
  ['corre', E.irma - .10, Corre], ['abraca', E.abracou - .08, Abraca], ['sou-eu', E.lia - .08, SouEu], ['voz-rei', E.saiu - .10, VozRei], ['desconfia', E.reiN + .10, Desconfia], ['segredo', E.contei - .08, Segredo], ['memorias', E.tava - .08, Memorias],
  ['chama', E.chamei - .08, Chama], ['ajoelha', E.eleaj - .08, Ajoelha], ['cochicho', E.falou - .10, Cochicho], ['acaba', E.lia2 - .12, Acaba], ['mata', E.mata - .10, Mata], ['trono', E.lugar - .06, Trono], ['nao-sabia', E.naosabia - .10, NaoSabia], ['fogo', E.fogo - .10, Fogo3], ['segundo', E.tinha - .08, Segundo], ['final', E.a - .05, Final]];
export const Ep03: React.FC<{som?: boolean}> = ({som = true}) => { const t = useCurrentFrame() / 60; let i = 0; while (i + 1 < PLANOS.length && Math.round(PLANOS[i + 1][1] * 60) <= Math.round(t * 60)) i++; const t0 = Math.round(PLANOS[i][1] * 60) / 60, t1 = PLANOS[i + 1]?.[1] ?? T.dur; const Pl = PLANOS[i][2];
  return <AbsoluteFill style={{background: '#000'}}><Pl key={i} t={t} d={t - t0} u={clamp((t - t0) / (t1 - t0))} /><svg width={1080} height={1920} style={{position: 'absolute'}}><Legenda grupos={T.grupos as Grupo[]} t={t} ate={E.a - .05} /></svg>{som && <Audio src={staticFile('audio/ep03/mix.m4a')} />}</AbsoluteFill>; };
