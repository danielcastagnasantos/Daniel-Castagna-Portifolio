import React from 'react';
import { AbsoluteFill } from 'remotion';
import { Cheque, Martelo, Nilson, Objeto } from './characters/ElencoFiado';
import { Dra, Guarda, Juiza, Leleco, LelecoJuiz, Nil, Px } from './episodes/EP15/cenas/comum';
import { Calca, EtiquetaPreco, NotaDin, Pao } from './props/Fiado';
/** Folha de modelos do EP15, para conferir desenho e leitura. */
export const FolhaEP15: React.FC = () => <AbsoluteFill style={{ background: '#8FA6EE' }}><svg viewBox="0 0 1920 1480" width={1920} height={1480}>
  <Leleco T={1} mudo x={150} y={620} s={0.76} semPisca expr="calma" /><Leleco T={1} mudo x={400} y={620} s={0.76} semPisca expr="desespero" p={{ maoE: [-120, -60], maoD: [120, -60] }} /><LelecoJuiz T={1} mudo x={660} y={620} s={0.76} semPisca expr="decepcao" /><Guarda T={1} x={920} y={620} s={0.76} semPisca expr="desconfianca" /><Nil T={1.3} mudo x={1190} y={620} s={0.8} oculos={0} /><Nilson t={1.3} x={1440} y={620} s={0.6} capanga oculos={1} /><Nil T={1.3} fala={1} x={1720} y={620} s={0.8} asaE={100} asaD={130} bravo={1} palp={0.05} />
  <Dra T={1.3} x={230} y={1420} s={0.68} maoD={[330, -500]} dedoD /><Dra T={1.3} fala={0.8} x={680} y={1420} s={0.68} abre={1} /><Juiza T={1.3} x={1090} y={1420} s={0.75} itemD={<Martelo />} maoD={[330, -420]} /><Juiza T={1.3} fala={1} susto={1} x={1530} y={1420} s={0.75} mordidas={3} peruca={false} bracos={false} />
  <Px T={1.3} x={1800} y={1420} s={0.62} feliz={1} />{[0, 1, 2, 3, 4, 5].map((q) => <Objeto key={q} t={1.3} quem={q} x={90 + q * 130} y={760} s={0.42} />)}<Px T={1.3} corre={0.1} aquario={false} x={1330} y={900} s={0.4} /><Cheque x={1660} y={740} s={0.6} /><Calca x={960} y={690} s={0.35} v={20} /><EtiquetaPreco x={1130} y={730} s={0.5} l1="−70%" /><NotaDin x={1330} y={690} /><Pao x={1840} y={820} s={0.5} /><Pao lado={-1} x={1790} y={900} s={0.5} /><Pao lado={1} x={1850} y={900} s={0.5} />
</svg></AbsoluteFill>;
