// EP03 · Nem doeu. Abre com doze espadas quicando no Nilo (voto C: jogar o dado do rei) e termina na nova votação, em pouco mais de um minuto.
import React from 'react';
import {AbsoluteFill, Audio, staticFile, useCurrentFrame} from 'remotion';
import T from './tempos.json';
import type {P} from '../../plano';
import {clamp} from '../../rig/base';
import {Grupo, Legenda} from '../../ui/Ui';
import {carregaFontes} from '../../ui/fontes';
import {E} from './base';
import {Abraco, Abre, Bochecha, Capitao, Cocega, Dancava, Guardas, Imortal, Joga, Nada, Preso, Vendo} from './PlanosImortal';
import {Arqueiros, Cada, Final, Ganhando, Gritou, Silencio, Todas, Toque, UmDeVida, UmaMao} from './PlanosDor';
carregaFontes();
export const DUR = T.quadros;
export const PLANOS: [string, number, React.FC<P>][] = [
  ['doze', 0, Abre], ['nada', E.nao - .06, Nada], ['preso', E.preso - .10, Preso], ['abraco', E.abracado - .08, Abraco], ['joga', E.joguei - .10, Joga], ['imortal', E.virei - .06, Imortal], ['capitao', E.capitao - .12, Capitao], ['cocega', E.cocega - .50, Cocega], ['bochecha', E.ofereci - .08, Bochecha],
  ['guardas', E.guardas - .10, Guardas], ['dancava', E.dancavaN - .12, Dancava], ['vendo', E.vendo - .06, Vendo], ['silencio', E.ela - .14, Silencio], ['um', E.tavade - .06, UmDeVida], ['cada', E.cada - .10, Cada], ['toque', E.dor - .08, Toque],
  ['gritou', E.porque - .14, Gritou], ['ganhando', E.porque2 - .10, Ganhando], ['arqueiros', E.ai - .08, Arqueiros], ['todas', E.todas - .10, Todas], ['mao', E.tempo - .02, UmaMao], ['final', E.a - .05, Final]];
export const Ep03: React.FC<{som?: boolean}> = ({som = true}) => { const t = useCurrentFrame() / 60; let i = 0; while (i + 1 < PLANOS.length && Math.round(PLANOS[i + 1][1] * 60) <= Math.round(t * 60)) i++; const t0 = Math.round(PLANOS[i][1] * 60) / 60, t1 = PLANOS[i + 1]?.[1] ?? T.dur; const Pl = PLANOS[i][2];
  return <AbsoluteFill style={{background: '#000'}}><Pl key={i} t={t} d={t - t0} u={clamp((t - t0) / (t1 - t0))} /><svg width={1080} height={1920} style={{position: 'absolute'}}><Legenda grupos={T.grupos as Grupo[]} t={t} ate={E.a - .05} /></svg>{som && <Audio src={staticFile('audio/ep03/mix.m4a')} />}</AbsoluteFill>; };
