import React from 'react';
import { AbsoluteFill } from 'remotion';
import { Camada, Palco } from '../../camera/Camera';
import { Personagem } from '../../characters/Personagem';
import { COR } from '../../config/tema';
import { BARBEIRO, NAM2, NAM3, NANDO, PADEIRO } from '../../config/personagens';
import { Foco, Raios, Vinheta } from '../../effects/Efeitos';
import { ChapeuPadeiro, Cora, Rosa } from '../../props/Fidelia';
/** Capa 1080×1920. O essencial fica dentro do recorte 3:4 da grade do perfil (y 240 a 1680). */
export const CapaEP05: React.FC = () => { const B = (n: number) => ({ stroke: COR.linha, strokeWidth: n, strokeLinejoin: 'round' as const, paintOrder: 'stroke' as const }); return (
  <AbsoluteFill><Palco t={0} cam={{ x: 540, y: 960, z: 1 }}>
    <Camada><rect x={-100} y={-100} width={1300} height={2200} fill="#FF5FA2" /><Raios t={1} c1="#F2478F" c2="#FF77B2" cx={540} cy={1150} centro="#FFE3EE" /><Foco x={540} y={1180} r={620} cor="#FFF3C9" o={0.75} /></Camada>
    <Camada>
      <Personagem d={NAM3} t={1} x={-30} y={1560} s={0.86} vira={0.5} semPisca expr="radiante" /><Personagem d={NAM2} t={1} x={1110} y={1560} s={0.86} vira={-0.5} semPisca expr="radiante" />
      <Personagem d={PADEIRO} t={1} x={170} y={1600} s={0.94} semPisca expr="orgulho" olhar={[0.8, 0]} vira={0.3} chapeu={<ChapeuPadeiro />} p={{ maoE: [-170, 60], maoD: [150, 100] }} /><Personagem d={BARBEIRO} t={1} x={900} y={1600} s={0.94} semPisca expr="maldade" olhar={[-0.8, 0]} vira={-0.3} p={{ maoE: [-150, 100], maoD: [170, 60] }} />
      <Personagem d={NANDO} t={1} x={540} y={1730} s={1.24} semPisca expr="vergonha" olhar={[0, 0]} p={{ maoD: [204, 70], maoE: [-200, 90], formaE: 'aberta', rotE: -60, cabRot: -5 }} itemD={<Rosa y={-10} s={1.25} rot={10} />} />
      <Cora x={330} y={770} s={0.9} rot={-14} /><Cora x={770} y={776} s={0.8} rot={12} cor="#FF8FB4" />
    </Camada>
    <Vinheta o={0.3} cor="#5A0F3E" />
    <g fontFamily="Poppins" fontWeight={900} textAnchor="middle"><g transform="rotate(-3 540 480)"><text x={540} y={404} fontSize={100} fill="#fff" {...B(38)}>TODO MUNDO TRAI</text><rect x={112} y={470} width={880} height={232} rx={44} fill="#7A3FF2" stroke={COR.linha} strokeWidth={13} /><rect x={94} y={450} width={880} height={232} rx={44} fill={COR.amareloForte} stroke={COR.linha} strokeWidth={13} /><text x={534} y={618} fontSize={146} fill={COR.linha}>MENOS EU</text></g></g>
  </Palco></AbsoluteFill>); };
