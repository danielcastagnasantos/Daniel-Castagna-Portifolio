// EP02 · Uma pedrinha. Começa com a consequência do voto B, com o relógio andando, e vai sem voltar no tempo até a nova votação.
import React from 'react';
import {AbsoluteFill, Audio, staticFile, useCurrentFrame} from 'remotion';
import T from './tempos.json';
import type {P} from '../../plano';
import {clamp} from '../../rig/base';
import {Grupo, Legenda} from '../../ui/Ui';
import {carregaFontes} from '../../ui/fontes';
import {E} from './base';
import {Abre, Arma, Arremesso, Culpa, Duro, Duzentos, Gancho, Implora, Laje, Levanta, Pancada, Presa, Quatro, QuisFogo, Regra, Tic, Ultimo, Voo} from './PlanosPedra';
import {Balanca, Cabecada, ChegaCapitao, Cochicho, Corre, Escolta, Mudo, SaoEsses} from './PlanosFarsa';
import {Acende, Arranca, Chegada, Cobre, Dedos, FogoPega, Maga, Ouvi, ReiOlha, ReiSorri, ReiVe, Risada, Taca, Tarde, Um} from './PlanosFogo';
import {Adivinha, Dois, Final, Igual, JaFui, Lugar, Pedra2, Poupar, ReiAbre, Susto, TemDado} from './PlanosDado';
carregaFontes();
export const DUR = T.quadros;
export const PLANOS: [string, number, React.FC<P>][] = [
  ['gancho', 0, Gancho], ['presa', 1.42, Presa], ['arma', E.earma - .10, Arma], ['abre', E.pedrinha - .24, Abre], ['culpa', E.culpa - .10, Culpa], ['laje', E.mandaram - .05, Laje],
  ['implora', E.implorou - .10, Implora], ['quis-fogo', E.quis - .10, QuisFogo], ['duzentos', E.caminho - .12, Duzentos], ['quatro', E.eutinha - .06, Quatro], ['regra', E.mato - .08, Regra], ['ultimo', E.basta - .08, Ultimo],
  ['pancada', E.ivo - .08, Pancada], ['arremesso', E.eeu - .06, Arremesso], ['voo', E.pedra2 - .12, Voo], ['tic', E.dano - .42, Tic], ['duro', E.ele - .06, Duro], ['levanta', E.levantou - .06, Levanta],
  ['escolta', E.desconfia - .08, Escolta], ['capitao', E.capitao - .02, ChegaCapitao], ['sao-esses', E.saoesses - .10, SaoEsses], ['mudo', E.morto - .08, Mudo], ['cochicho', E.cochichei - .10, Cochicho], ['balanca', E.balancou - .08, Balanca],
  ['cabecada', E.pegou - .06, Cabecada], ['corre', E.corre - .04, Corre],
  ['chegada', E.patio - .06, Chegada], ['rei-olha', E.olhou - .08, ReiOlha], ['rei-sorri', E.sorriu - .06, ReiSorri], ['acende', E.acende - .12, Acende], ['fogo-pega', E.acende + .47, FogoPega], ['cobre', E.cobriu - .06, Cobre], ['tarde', E.tarde - .06, Tarde],
  ['ouvi', E.ai - .02, Ouvi], ['risada', E.risada - .38, Risada], ['dedos', E.tudo2 - .05, Dedos], ['maga', E.maga - .10, Maga], ['arranca', E.ergue - .06, Arranca], ['rei-ve', E.inteira2 + .26, ReiVe], ['taca', E.tacou2 - .22, Taca], ['um', E.dezmil - .04, Um],
  ['adivinha', E.adivinha - .06, Adivinha], ['pedra2', E.mao - .08, Pedra2], ['rei-abre', E.abriu - .06, ReiAbre], ['tem-dado', E.dado - .12, TemDado], ['igual', E.igual - .06, Igual], ['susto', E.ca + .08, Susto], ['ja-fui', E.jafui - .06, JaFui], ['lugar', E.quemmata - .06, Lugar],
  ['poupar', E.poupar - .08, Poupar], ['dois', E.dois - .10, Dois], ['final', E.a - .05, Final]];
export const Ep02: React.FC<{som?: boolean}> = ({som = true}) => { const t = useCurrentFrame() / 60; let i = 0; while (i + 1 < PLANOS.length && Math.round(PLANOS[i + 1][1] * 60) <= Math.round(t * 60)) i++; const t0 = Math.round(PLANOS[i][1] * 60) / 60, t1 = PLANOS[i + 1]?.[1] ?? T.dur; const Pl = PLANOS[i][2];
  return <AbsoluteFill style={{background: '#000'}}><Pl key={i} t={t} d={t - t0} u={clamp((t - t0) / (t1 - t0))} /><svg width={1080} height={1920} style={{position: 'absolute'}}><Legenda grupos={T.grupos as Grupo[]} t={t} ate={E.a - .05} /></svg>{som && <Audio src={staticFile('audio/ep02/mix.m4a')} />}</AbsoluteFill>; };
