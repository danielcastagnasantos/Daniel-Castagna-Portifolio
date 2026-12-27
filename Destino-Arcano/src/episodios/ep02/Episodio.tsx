// EP02 · Quem é Lia? Começa com a consequência do voto B e segue sem voltar no tempo até a nova votação.
import React from 'react';
import {AbsoluteFill, Audio, staticFile, useCurrentFrame} from 'remotion';
import T from './tempos.json';
import type {P} from '../../plano';
import {clamp} from '../../rig/base';
import {Grupo, Legenda} from '../../ui/Ui';
import {carregaFontes} from '../../ui/fontes';
import {E} from './base';
import {Aceita, Cobra, Esconde, Fecha, Grito, Le, Maos, Morreria, Parede, PorQue, Tropa} from './PlanosFuga';
import {Ajoelha, Apaga, Gira, Ideia, Leva, Percebe, Quem, Racha, Vem, Vivo} from './PlanosOrdem';
import {Armadura, Casa, Contra, Derrete, Era, Escolha, Olham, Pede, Pulso, Viva, Vulto} from './PlanosPorta';
carregaFontes();
export const DUR = T.quadros;
export const PLANOS: [string, number, React.FC<P>][] = [
  ['maos', 0, Maos], ['fecha', E.porta - .06, Fecha], ['grito', E.gritou - .06, Grito], ['parede', E.ivo - .1, Parede], ['cobra', E.voce - .08, Cobra], ['tropa', E.tres - .06, Tropa], ['por-que', E.porque - .08, PorQue],
  ['esconde', E.escondi - .1, Esconde], ['le', E.preco - .1, Le], ['aceita', E.engoliu - .12, Aceita], ['morreria', E.morrer - .2, Morreria],
  ['ideia', E.tentei - .12, Ideia], ['gira', E.emvez + .05, Gira], ['leva', E.apertei + .42, Leva], ['racha', E.parede2 - .12, Racha], ['ajoelha', E.ajoelha - .16, Ajoelha], ['vivo', E.eoivo - .12, Vivo], ['vem', E.vem - .1, Vem], ['quem', E.perguntou - .02, Quem],
  ['apaga', E.cada - .06, Apaga], ['percebe', E.apagar + .62, Percebe],
  ['derrete', E.porta2 - .1, Derrete], ['olham', E.so + .3, Olham], ['vulto', E.castelo + .62, Vulto], ['era', E.era - .08, Era], ['viva', E.viva - .08, Viva], ['armadura', E.viva + .62, Armadura],
  ['contra', E.levantou - .06, Contra], ['pede', E.meda - .08, Pede], ['casa', E.orei - .1, Casa], ['pulso', E.soque - .08, Pulso], ['escolha', E.a - .05, Escolha]];
export const Ep02: React.FC<{som?: boolean}> = ({som = true}) => { const t = useCurrentFrame() / 60; let i = 0; while (i + 1 < PLANOS.length && Math.round(PLANOS[i + 1][1] * 60) <= Math.round(t * 60)) i++; const t0 = Math.round(PLANOS[i][1] * 60) / 60, t1 = PLANOS[i + 1]?.[1] ?? T.dur; const Pl = PLANOS[i][2];
  return <AbsoluteFill style={{background: '#000'}}><Pl key={i} t={t} d={t - t0} u={clamp((t - t0) / (t1 - t0))} /><svg width={1080} height={1920} style={{position: 'absolute'}}><Legenda grupos={T.grupos as Grupo[]} t={t} ate={E.a - .05} /></svg>{som && <Audio src={staticFile('audio/ep02/mix.m4a')} />}</AbsoluteFill>; };
