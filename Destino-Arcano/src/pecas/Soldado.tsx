// Soldado vinculado: guarda morto de olhos violeta. A cabeça é só um elmo, e ele perde.
import React from 'react';
import {Ator, AtorP, ancora} from '../mundo';
import {ator} from '../plano';
import {DefsRig} from '../rig/Boneco';
import type {Luz} from '../rig/Boneco';
import {Pose, V, n2, pose} from '../rig/base';
import {Elmo} from '../personagens/elenco';
export const ALMA: Luz = {amb: [.80, .72, .84], rim: '#c79bff', sombra: .55, forca: 1};
export const VIVO = {olhos: 1, semEspada: 1}, OCO = {olhos: 1, semEspada: 1, semCabeca: 1};
/** o elmo fora do corpo; (x, y) é o meio da cabeça e k px por unidade do boneco */
export const Cabeca: React.FC<{x: number; y: number; k: number; giro?: number; t: number; olho?: number; olhar?: V; vira?: number; luz?: Luz; olhos?: number}> = ({x, y, k, giro = 0, t, olho = 1, olhar = [0, 0], vira = .5, luz = ALMA, olhos = 1}) => { const id = 'cb' + React.useId().replace(/[^a-zA-Z0-9]/g, ''); const p = pose({vira, olho, olhar}); return <g><DefsRig id={id} luz={luz} k={Math.max(.25, k)} /><g filter={`url(#${id})`}><g transform={`translate(${n2(x)} ${n2(y)}) rotate(${n2(giro)}) scale(${n2(k)}) translate(0 106)`}><Elmo p={p} t={t} vista="tq" e={{} as never} extra={{olhos}} /></g></g></g>; };
/** onde a mão de trás segura a cabeça */
export const naMao = (a: AtorP, l: 'N' | 'L' = 'L', sobe = 40): V => { const q = ancora(a), m = l === 'L' ? q.e.mL : q.e.mN; return q.px([m[0] - 4, m[1] - sobe]); };
/** corpo sem cabeça com a cabeça debaixo do braço */
export const Decapitado: React.FC<{t: number; p: Pose; em: [number, number, number]; cam: string; luz?: Luz; espelha?: boolean; giro?: number; olhar?: V; olho?: number; vira?: number; mao?: 'N' | 'L'; escala?: number}> = ({t, p, em, cam, luz = ALMA, espelha, giro = 0, olhar, olho = 1.1, vira = .2, mao = 'L', escala}) => { const a = ator('guarda', t, p, em, cam, {luz, espelha, extra: OCO, escala}); const m = naMao(a, mao); return <g><Ator {...a} /><Cabeca x={m[0]} y={m[1]} k={ancora(a).k * .94} giro={giro} t={t} olhar={olhar} olho={olho} vira={vira} luz={luz} /></g>; };
