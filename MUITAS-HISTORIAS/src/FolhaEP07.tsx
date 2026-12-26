import React from 'react';
import { AbsoluteFill } from 'remotion';
import { Orelha } from './characters/Orelha';
import { Personagem } from './characters/Personagem';
import * as P from './config/personagens';
import { Balde, Bandana, Bebe, CorteRuim, Encontro, Fonezinho, FoneNaOrelha, Gelo, LivroDente, Pensa, Presunto, TelaSemWifi, Vaga } from './props/Ipe';
import { Celular } from './props/Policia';
/** Folha de modelos do EP07. */
export const FolhaEP07: React.FC = () => { const E = (d: P.Def, x: number, expr: any, q: any = {}, y = 440) => <Personagem d={d} t={1} x={x} y={y} s={0.46} semPisca expr={expr} {...q} />; return <AbsoluteFill style={{ background: '#CFC6EE' }}><svg viewBox="0 0 1920 1480" width={1920} height={1480}>
  {E(P.TEO, 130, 'feliz')}{E(P.TEO, 340, 'vergonha', { chapeu: <CorteRuim pele={P.TEO.pele} cabelo={P.TEO.cabelo} /> })}{E(P.LIA, 560, 'feliz', { chapeu: <FoneNaOrelha /> })}{E(P.CLAUDIO, 790, 'desconfianca')}{E(P.BRUNO, 1040, 'neutro')}{E(P.JOAQUIM, 1290, 'orgulho', { itemD: <Balde /> })}<Orelha t={1} x={1520} y={440} s={0.7} semPisca expr="inocente" />{E(P.CHEFE, 1770, 'radiante')}
  {E(P.BARBEIRO7, 130, 'feliz', {}, 860)}{E(P.DENTISTA, 350, 'medo', {}, 860)}{E(P.BRUNO, 620, 'feliz', { chapeu: <Bebe t={1} /> }, 860)}{E(P.JOAQUIM, 880, 'raiva', { chapeu: <Bandana t={1} /> }, 860)}
  <Pensa x={1220} y={660} t={1} de={[1100, 900]} cor="#FFE3EE"><Encontro t={1} /></Pensa><Pensa x={1680} y={660} t={1} de={[1600, 900]} k={1}><Presunto s={0.8} brilho={1} /></Pensa>
  <Vaga x={230} y={1180} t={1} /><LivroDente x={640} y={1180} /><Celular x={960} y={1200} s={0.9}><TelaSemWifi t={1} /></Celular><Fonezinho x={1220} y={1130} s={2} /><Gelo x={1600} y={1420} w={380} h={420} p={1} />
</svg></AbsoluteFill>; };
