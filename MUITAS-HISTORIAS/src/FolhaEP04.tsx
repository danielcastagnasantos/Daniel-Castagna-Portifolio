import React from 'react';
import { AbsoluteFill } from 'remotion';
import { Craude } from './characters/Craude';
import { Gato } from './characters/Gato';
import { Personagem } from './characters/Personagem';
import { Sherex } from './characters/Sherex';
import { NARRADOR } from './config/personagens';
import { Chamada, Contador, Contrato, Disco, JanErro, Webcam, Print } from './props/Computador';
/** Folha de modelos do EP04. */
export const FolhaEP04: React.FC = () => <AbsoluteFill style={{ background: '#CFC6EE' }}><svg viewBox="0 0 1920 1480" width={1920} height={1480}>
  <Craude T={1.2} x={170} y={480} s={0.8} semPisca /><Craude T={1.2} x={430} y={480} s={0.8} olhos="feliz" fala={0.5} semPisca maoD={[120, -60]} formaD="aponta" /><Craude T={1.2} x={690} y={480} s={0.8} olhos="orgulho" chifres={1} solta={0.8} semPisca /><Craude T={1.3} x={950} y={480} s={0.8} pensa={1} />
  <Gato T={1.2} x={1240} y={240} s={0.68} expr="mandao" semPisca /><Gato T={1.23} x={1660} y={240} s={0.68} expr="furia" fala={1} semPisca pataD={[230, 120]} />
  <Sherex T={1.2} x={200} y={980} s={0.6} /><Sherex T={1.2} x={640} y={980} s={0.6} boca={1} lingua={0.7} babador maoE={[-300, -420]} maoD={[300, -420]} /><Sherex T={1.2} x={940} y={980} s={0.2} opaco={0.5} />
  <Personagem d={NARRADOR} t={1} x={1180} y={1400} s={0.9} semPisca expr="orgulho" />
  <Chamada T={1.2} x={1610} y={800} s={0.6}><Gato T={1.2} y={-30} s={0.9} expr="esnobe" oculos={1} semPisca /></Chamada>
  <Contador T={2} n={8000} trava={1} x={200} y={1120} s={0.7} /><Disco T={1} p={0.98} txt="28 GB" x={300} y={1260} s={0.6} /><JanErro x={300} y={1400} s={0.4} linhas={['Erro ao salvar', 'o print']} /><Webcam x={620} y={1150} s={1} /><Print x={620} y={1300} tipo="conversa" /><Contrato x={1740} y={1090} s={0.45} h={1230} T={1} grifo={1} />
</svg></AbsoluteFill>;
