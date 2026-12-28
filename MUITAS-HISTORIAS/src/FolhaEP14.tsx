import React from 'react';
import { AbsoluteFill } from 'remotion';
import { Cadeirinha } from './environments/Portas';
import { Amanha, Gil, Nina, NinaVelha, Noivo, Pai, Velho, VelhoSentado } from './episodes/EP14/cenas/comum';
import { Aranha, CaixaEntrega, Campainha, Caneta, Flor, Mamadeira, Mamute, Mariposa, MicroOndas, Nota, Painel, Pipoca } from './props/MicroOndas';
/** Folha de modelos do EP14, para conferir desenho e leitura. */
export const FolhaEP14: React.FC = () => <AbsoluteFill style={{ background: '#8FA6EE' }}><svg viewBox="0 0 1920 1480" width={1920} height={1480}>
  <Gil T={1} x={140} y={620} s={0.72} semPisca expr="surpresa" /><Amanha T={1} x={380} y={620} s={0.72} semPisca expr="desespero" /><Noivo T={1} x={620} y={620} s={0.72} semPisca expr="furia" /><Pai T={1} x={860} y={620} s={0.72} semPisca expr="decepcao" p={{ maoE: [-120, 60], formaE: 'segura' }} itemE={<Mamadeira s={0.7} />} /><Velho T={1} x={1100} y={620} s={0.72} semPisca expr="comovida" p={{ maoD: [70, 120], formaD: 'segura' }} itemD={<Flor s={0.9} />} /><Nina T={1} x={1340} y={620} s={0.72} semPisca expr="confusao" /><NinaVelha T={1} x={1580} y={620} s={0.72} semPisca expr="feliz" p={{ maoD: [60, 110], formaD: 'segura' }} itemD={<Pipoca s={0.7} />} /><g transform="translate(1790 620) scale(.72)"><Cadeirinha /><VelhoSentado T={1} expr="calma" /></g>
  <MicroOndas t={1} x={230} y={1010} s={0.8} visor="AMANHÃ" /><MicroOndas t={1} x={680} y={1010} s={0.8} visor="50 ANOS" abre={1} luz={1} id="m2" /><MicroOndas t={1.2} x={1080} y={1010} s={0.8} visor="--:--" gelo={1} id="m3" /><MicroOndas t={1} x={1500} y={1010} s={0.8} visor="1 ANO" abre={0.4} luz={1} id="m4" /><Painel x={1790} y={860} s={0.2} visor="−1 MIN" aperta={3} />
  <Campainha x={150} y={1200} t={0.3} toca={1} s={0.8} /><Campainha x={430} y={1200} t={0.3} teia={1} s={0.8} /><Aranha t={1} x={620} y={1150} mala /><CaixaEntrega x={840} y={1330} s={0.8} /><Nota x={1040} y={1140} /><Mariposa x={1040} y={1240} t={0.1} /><Caneta x={1140} y={1330} /><Mamute x={1560} y={1420} s={0.6} t={1} tromba={0.4} />
</svg></AbsoluteFill>;
