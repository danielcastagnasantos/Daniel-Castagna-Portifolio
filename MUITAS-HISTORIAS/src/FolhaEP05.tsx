import React from 'react';
import { AbsoluteFill } from 'remotion';
import { Personagem } from './characters/Personagem';
import * as P from './config/personagens';
import { Estatua } from './environments/Fidelia';
import { Buque, ChapeuPadeiro, CoracaoRX, CrachaMarina, Ficha, Fone, Jornal, Maquininha, MedalhaOuro, Mensagem, PaoCora, PlacaCidade, Prancheta, Renovacao, Rosa } from './props/Fidelia';
/** Folha de modelos do EP05. */
export const FolhaEP05: React.FC = () => <AbsoluteFill style={{ background: '#CFC6EE' }}><svg viewBox="0 0 1920 1480" width={1920} height={1480}>
  <Personagem d={P.NANDO} t={1} x={110} y={440} s={0.46} semPisca expr="feliz" itemD={<Buque s={0.9} />} p={{ maoD: [130, 40] }} /><Personagem d={P.MARINA} t={1} x={330} y={440} s={0.46} semPisca expr="orgulho" p={{ maoE: [-60, 120] }} itemE={<Prancheta />} peito={<CrachaMarina s={0.6} y={10} />} />
  <Personagem d={P.PADEIRO} t={1} x={560} y={440} s={0.46} semPisca expr="feliz" chapeu={<ChapeuPadeiro />} /><Personagem d={P.BARBEIRO} t={1} x={770} y={440} s={0.46} semPisca /><Personagem d={P.MEDICO} t={1} x={970} y={440} s={0.46} semPisca /><Personagem d={P.PREFEITO} t={1} x={1190} y={440} s={0.46} semPisca faixa="PREFEITO" expr="orgulho" /><Personagem d={P.FLORISTA} t={1} x={1410} y={440} s={0.46} semPisca expr="feliz" /><Personagem d={P.MAMAE} t={1} x={1620} y={440} s={0.46} semPisca expr="radiante" />
  <Personagem d={P.NAM1} t={1} x={1800} y={440} s={0.4} semPisca /><Personagem d={P.NAM2} t={1} x={1760} y={820} s={0.4} semPisca /><Personagem d={P.NAM3} t={1} x={1870} y={820} s={0.4} semPisca />
  <Personagem d={P.HOM1} t={1} x={1500} y={820} s={0.4} semPisca /><Personagem d={P.HOM2} t={1} x={1620} y={820} s={0.4} semPisca /><Personagem d={P.HOM3} t={1} x={1380} y={820} s={0.4} semPisca />
  <Estatua T={1} x={250} y={1000} s={0.5} pisca={1} fone={1} /><PlacaCidade x={740} y={860} s={0.7} /><Jornal x={1140} y={700} s={0.38} /><Mensagem T={3} t0={1} x={180} y={1250} s={0.36} /><CoracaoRX x={500} y={1180} s={0.6} nomes={['MARINA']} /><Ficha x={840} y={1200} s={0.46} nome="PADEIRO"><Personagem d={P.PADEIRO} t={1} semPisca y={560} s={1.1} /></Ficha><Renovacao x={1200} y={1200} s={0.46} T={4} t0={1} />
  <Maquininha x={1480} y={1200} /><MedalhaOuro x={1660} y={1100} /><Fone x={1820} y={1100} /><Rosa x={1650} y={1320} /><PaoCora x={1800} y={1320} /><Buque x={1480} y={1420} s={0.8} tag="x2" />
</svg></AbsoluteFill>;
