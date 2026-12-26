// EP01 · A escolha proibida. Abre no golpe, volta uma hora no tempo e termina na votação.
import React from 'react';
import {AbsoluteFill, Audio, staticFile, useCurrentFrame} from 'remotion';
import T from './tempos.json';
import {clamp, ease, lerp, n2, passo, semente} from '../../rig/base';
import {Grupo, Legenda} from '../../ui/Ui';
import {COND, carregaFontes} from '../../ui/fontes';
import {A10, A2, A3, A4, A5, A6, A7, A8, A9, CHAO} from './PlanosCasa';
import {P, P10, P11, P12, P13, P15, P16, P17, P18, P2, P20, P22, P3, P5, P6, P7, P8, P9, botao, contato, legiao} from './PlanosCastelo';
import {Alma1, Escolha, Porta, Preco} from './PlanosPerda';
carregaFontes();
const E = T.ev, FIM = T.dur; export const DUR = T.quadros;
/** volta no tempo: os planos do gancho passam de trás para a frente antes de "uma hora antes" */
const REB = {de: E.hora - .42, ate: E.hora - .06};
export const PLANOS: [string, number, React.FC<P>][] = [
  ['contato', 0, contato(.28)], ['quatro', E.quatro - .05, P15], ['legiao', E.tres - .06, legiao(E.tres)], ['ordem', E.soque - .06, botao(E.soque - .02, E.ordem - .1)], ['amigo', E.amigo0 - .06, Alma1],
  // uma hora antes
  ['aniversario', REB.ate, A2], ['etiqueta', E.remetente - .3, A3], ['mesa', E.fui - .06, A4], ['dado', E.joguei - .2, A5], ['puxao', E.mesa - .06, A6], ['tunel', E.praDentro + .04, A7], ['queda', CHAO - .1, A8], ['missao', E.volta - .12, A9], ['uma-vida', E.quem - .08, A10],
  // as classes
  ['cerimonia', E.cada1 - .08, P5], ['ivo', E.ivo - .05, P6], ['lia', E.lia - .05, P7], ['rachadura', E.vez - .08, P8], ['classe', E.classe - .1, P9], ['habilidade', E.cada - .06, P10], ['rei-reage', E.problema - .05, P12], ['mural', E.ultimo - .05, P11],
  // a luta
  ['rei', E.rei - .06, P2], ['laminas', E.mandou - .06, P3], ['doze', E.doze - .1, P13], ['golpe', E.um - .12, contato(E.golpe + .16)], ['quatro-de-novo', E.quatro2 - .05, P15], ['bloqueio', E.segundo - .05, P16], ['passagem', E.passagem - .06, P17], ['porta', E.porta - .06, Porta],
  // o botão e o preço
  ['olhar', E.mao - .05, P18], ['botao', E.botao - .35, botao(E.botao - .1, E.despertar + .3)], ['olhos', E.tres2 - .1, P20], ['exercito', E.tres2 + .75, legiao(E.tres2 + .75)], ['pes', E.bem - .05, P22], ['preco', E.preco - .12, Preco], ['escolha', E.a - .06, Escolha]];
/** o comando está escrito no botão e o menu tem o texto das letras: a legenda não repete */
const LEG_TELA = (T.grupos as Grupo[]).filter(g => g.p[0].p !== 'Despertar');
const Rebobina: React.FC<{t: number}> = ({t}) => { const u = passo(t, REB.de, REB.de + .05) * (1 - passo(t, REB.ate, REB.ate + .1)); if (u <= 0) return null; return <g opacity={u}><rect width={1080} height={1920} fill="#3a1684" opacity={.38} />{Array.from({length: 16}, (_, i) => <rect key={i} x={0} y={n2((semente(i) * 1920 + t * 5200 * (.4 + semente(i + 5))) % 1920)} width={1080} height={n2(4 + semente(i + 3) * 26)} fill={i % 2 ? '#fff' : '#d9b8ff'} opacity={.16 + .2 * semente(i + 8)} />)}<g transform="translate(540 900)" fill="#fff" stroke="#1c0a3c" strokeWidth={14} strokeLinejoin="round" style={{paintOrder: 'stroke'}}><path d="M-10 -110V110L-190 0Z" /><path d="M180 -110V110L0 0Z" /></g></g>; };
const Titulo: React.FC<{t: number}> = ({t}) => { const a = t - REB.ate; if (a < 0 || a > 1.75) return null; const e = ease.back(clamp(a / .25)); return <g opacity={1 - passo(a, 1.5, 1.75)} transform={`translate(540 268) scale(${n2(lerp(.6, 1, e))})`}><text textAnchor="middle" fontFamily={COND} fontWeight={800} fontSize={150} fill="#ffe27a" stroke="#1c0a3c" strokeWidth={24} strokeLinejoin="round" style={{paintOrder: 'stroke', filter: 'drop-shadow(0 9px 0 #3a1684)'}}>1 HORA ANTES</text></g>; };
export const Ep01: React.FC<{som?: boolean}> = ({som = true}) => { const t = useCurrentFrame() / 60; const volta = t >= REB.de && t < REB.ate; const v = volta ? (REB.de - .1) * (1 - (t - REB.de) / (REB.ate - REB.de)) : t; let i = 0; while (i + 1 < PLANOS.length && Math.round(PLANOS[i + 1][1] * 60) <= Math.round(v * 60)) i++; const t0 = Math.round(PLANOS[i][1] * 60) / 60, t1 = PLANOS[i + 1]?.[1] ?? FIM; const Pl = PLANOS[i][2];
  return <AbsoluteFill style={{background: '#000'}}><Pl key={i} t={v} d={v - t0} u={clamp((v - t0) / (t1 - t0))} /><svg width={1080} height={1920} style={{position: 'absolute'}}><Rebobina t={t} /><Titulo t={t} />{!(t >= REB.de && t < E.hora - .005) && <Legenda grupos={LEG_TELA} t={t} ate={E.a - .05} />}</svg>{som && <Audio src={staticFile('audio/ep01/mix.m4a')} />}</AbsoluteFill>; };
