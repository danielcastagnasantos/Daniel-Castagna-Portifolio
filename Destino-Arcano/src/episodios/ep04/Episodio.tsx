// EP04 · Ela me esqueceu. Abre na irmã perguntando por que ele chora, mostra o voto C (encostar no rei) e termina com uma ordem só: puxar ou deixar ir.
import React from 'react';
import {AbsoluteFill, Audio, staticFile, useCurrentFrame} from 'remotion';
import T from './tempos.json';
import type {P} from '../../plano';
import {clamp} from '../../rig/base';
import {Grupo, Legenda} from '../../ui/Ui';
import {carregaFontes} from '../../ui/fontes';
import {E, TRAVA} from './base';
import {Baixinho, Capitao, Castelo, Cocam, Corre, Encosta, Esqueceu, Flechas, Morre, Nariz, Pulou, Puxa, SemCabeca} from './PlanosCoroa';
import {Abriu, Casa, Culpa, Enigma, Escreve, Fecha, Meio, Moco, Nome, Puxei, Tenta} from './PlanosLembra';
import {Final, Gancho, Ivo, Niver, Ordem, Passou, Regra, Sai} from './PlanosPortao';
carregaFontes();
export const DUR = T.quadros;
export const PLANOS: [string, number, React.FC<P>][] = [
  ['gancho', 0, Gancho], ['esqueceu', E.brinc - .10, Esqueceu], ['culpa', E.culpa - .08, Culpa], ['encosta', E.voces - .10, Encosta], ['flechas', E.flechas - .06, Flechas], ['morre', E.mataram - .10, Morre], ['baixinho', E.falou - .10, Baixinho], ['pulou', E.coroa - .08, Pulou], ['puxa', E.ivoPux - .08, Puxa],
  ['castelo', E.castelo - .10, Castelo], ['capitao', E.capitao - .08, Capitao], ['nariz', E.cocei - .10, Nariz], ['cocam', E.tres - .10, Cocam], ['semcabeca', E.semcab - .08, SemCabeca], ['corre', E.peguei - .10, Corre], ['passou', E.passou - .08, Passou], ['tenta', E.t1 - .08, Tenta],
  ['regra', E.rei - .08, Regra], ['sai', E.quem - .08, Sai], ['niver', E.m1 - .10, Niver], ['casa', E.m2 - .10, Casa], ['nome', E.m3 - .12, Nome], ['escreve', E.escrevi - .12, Escreve], ['puxei', E.puxeiM - .10, Puxei], ['moco', E.moco2 - .12, Moco], ['meio', E.aqui - .10, Meio],
  ['abriu', E.porta - .10, Abriu], ['fecha', E.ja - .08, Fecha], ['ivo', TRAVA - .42, Ivo], ['ordem', E.tempo - .08, Ordem], ['final', E.a - .05, Final], ['enigma', E.enigma - .10, Enigma], ['chamada', E.comenta - .12, Final]];
/** sem legenda com o menu na tela */
const GRUPOS = (T.grupos as Grupo[]).filter(g => g.i < E.a - .05 || g.i > E.enigma - .1 && g.i < E.comenta - .05);
export const Ep04: React.FC<{som?: boolean}> = ({som = true}) => { const t = useCurrentFrame() / 60; let i = 0; while (i + 1 < PLANOS.length && Math.round(PLANOS[i + 1][1] * 60) <= Math.round(t * 60)) i++; const t0 = Math.round(PLANOS[i][1] * 60) / 60, t1 = PLANOS[i + 1]?.[1] ?? T.dur; const Pl = PLANOS[i][2];
  return <AbsoluteFill style={{background: '#000'}}><Pl key={i} t={t} d={t - t0} u={clamp((t - t0) / (t1 - t0))} /><svg width={1080} height={1920} style={{position: 'absolute'}}><Legenda grupos={GRUPOS} t={t} /></svg>{som && <Audio src={staticFile('audio/ep04/mix.m4a')} />}</AbsoluteFill>; };
