// EP04 · Ela me esqueceu. Abre no rei morrendo com um sorriso (voto C: encostar no rei) e termina com uma ordem só e três jeitos de perder.
import React from 'react';
import {AbsoluteFill, Audio, staticFile, useCurrentFrame} from 'remotion';
import T from './tempos.json';
import type {P} from '../../plano';
import {clamp} from '../../rig/base';
import {Grupo, Legenda} from '../../ui/Ui';
import {carregaFontes} from '../../ui/fontes';
import {E, TRAVA} from './base';
import {Castelo, Corre, Encosta, Esqueceu, Flechas, Mataram, Morre, Mortos, Pulou} from './PlanosCoroa';
import {Esquece, Final, Ivo, Moco, Ordem, Passou, Regra, Sorriso, Vem} from './PlanosPortao';
carregaFontes();
export const DUR = T.quadros;
export const PLANOS: [string, number, React.FC<P>][] = [
  ['morre', 0, Morre], ['esqueceu', E.irma - .08, Esqueceu], ['encosta', E.encostei - .12, Encosta], ['flechas', E.flechas - .06, Flechas], ['mataram', E.mataram - .08, Mataram], ['pulou', E.coroa - .08, Pulou], ['castelo', E.castelo - .10, Castelo], ['mortos', E.ate - .10, Mortos], ['corre', E.peguei - .10, Corre],
  ['passou', E.passou - .08, Passou], ['regra', E.rei - .10, Regra], ['esquece', E.quem - .08, Esquece], ['vem', E.vem - .12, Vem], ['moco', E.moco - .10, Moco], ['sorriso', E.ai - .12, Sorriso], ['ivo', TRAVA - .42, Ivo], ['ordem', E.tempo - .08, Ordem], ['final', E.a - .05, Final]];
export const Ep04: React.FC<{som?: boolean}> = ({som = true}) => { const t = useCurrentFrame() / 60; let i = 0; while (i + 1 < PLANOS.length && Math.round(PLANOS[i + 1][1] * 60) <= Math.round(t * 60)) i++; const t0 = Math.round(PLANOS[i][1] * 60) / 60, t1 = PLANOS[i + 1]?.[1] ?? T.dur; const Pl = PLANOS[i][2];
  return <AbsoluteFill style={{background: '#000'}}><Pl key={i} t={t} d={t - t0} u={clamp((t - t0) / (t1 - t0))} /><svg width={1080} height={1920} style={{position: 'absolute'}}><Legenda grupos={T.grupos as Grupo[]} t={t} ate={E.a - .05} /></svg>{som && <Audio src={staticFile('audio/ep04/mix.m4a')} />}</AbsoluteFill>; };
