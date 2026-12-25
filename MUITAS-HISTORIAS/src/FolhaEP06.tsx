import React from 'react';
import { AbsoluteFill } from 'remotion';
import { Personagem } from './characters/Personagem';
import * as P from './config/personagens';
import { FachadaVo } from './environments/CasaVo';
import { Banheira, Bigorna, Bolo, Capuz, Chamuscado, CrachaMorte, FichaZeca, Foice, Mao6, MesaVo, Partida, Piano, Tubarao, Xicara } from './props/Zeca';
/** Folha de modelos do EP06. */
export const FolhaEP06: React.FC = () => <AbsoluteFill style={{ background: '#CFC6EE' }}><svg viewBox="0 0 1920 1480" width={1920} height={1480}>
  <Personagem d={P.ZECA} t={1} x={130} y={440} s={0.46} semPisca expr="feliz" /><Personagem d={P.ZECA} t={1} x={360} y={440} s={0.46} semPisca expr="confusao" chapeu={<Chamuscado t={1} />} />
  <Personagem d={P.MORTE} t={1} x={640} y={440} s={0.46} semPisca expr="decepcao" chapeu={<Capuz />} peito={<CrachaMorte y={-20} s={0.8} />} itemE={<Foice tela="RECUSADO" />} p={{ maoE: [-190, 60], formaE: 'segura' }} /><Personagem d={P.VOCIDA} t={1} x={900} y={440} s={0.46} semPisca expr="orgulho" />
  <Personagem d={P.ZECA_CRIANCA} t={1} x={1090} y={440} s={0.46} semPisca expr="feliz" /><Personagem d={P.ZECA_JOVEM} t={1} x={1270} y={440} s={0.46} semPisca expr="decepcao" /><Piano x={1610} y={420} s={0.7} quebra={1} />
  <Bigorna x={180} y={720} s={0.8} /><g transform="translate(560 800) scale(.6)"><Tubarao t={1} /><Banheira t={1} /></g><FichaZeca x={960} y={780} s={0.48} carimbo={1} nome={1} foto={<Personagem d={P.ZECA} t={1} semPisca x={-170} y={330} s={0.66} />} /><FachadaVo x={1500} y={960} s={0.6} />
  <MesaVo x={420} y={1160} s={0.9} /><Partida x={400} y={1150} s={0.8} /><Mao6 x={1000} y={1220} pedras={[[6, 6], [6, 3], [2, 0]]} destaque={0} sobe={1} /><Mao6 x={1000} y={1400} costas pedras={[[6, 6], [6, 3], [2, 0]]} /><Bolo x={1420} y={1300} /><Xicara x={1740} y={1300} t={1} />
</svg></AbsoluteFill>;
