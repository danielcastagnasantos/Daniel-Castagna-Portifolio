import React from 'react';
import { AbsoluteFill } from 'remotion';
import { Camada, Palco } from '../../camera/Camera';
import { Personagem } from '../../characters/Personagem';
import { CHEFE, PASTEL } from '../../config/personagens';
import { COR } from '../../config/tema';
import { Foco, Raios, Vinheta } from '../../effects/Efeitos';
import { Data } from '../../props/Data';
import { DataVoce, DedoLente } from './cenas/bloco1';
import { Vito } from './cenas/comum';
/** Capa 1080×1920. O essencial fica dentro do recorte 3:4 da grade do perfil (y 240 a 1680). */
export const CapaEP08: React.FC = () => { const B = (n: number) => ({ stroke: COR.linha, strokeWidth: n, strokeLinejoin: 'round' as const, paintOrder: 'stroke' as const }); return (
  <AbsoluteFill><Palco t={0} cam={{ x: 540, y: 960, z: 1 }}>
    <Camada><rect x={-100} y={-100} width={1300} height={2200} fill="#5B2FB8" /><Raios t={1} c1="#4F27A6" c2="#6A3BD0" cx={540} cy={1200} centro="#C9A8FF" /><Foco x={540} y={1200} r={640} cor="#E9D8FF" o={0.55} /></Camada>
    <Camada>
      <Personagem d={PASTEL} t={1} x={175} y={1700} s={0.92} semPisca expr="medo" olhar={[0.5, -0.8]} vira={0.2} /><Data x={175} y={985} t={1} txt="2090" letra="de sede" s={0.98} />
      <Personagem d={CHEFE} t={1} x={905} y={1700} s={0.94} semPisca expr="susto" olhar={[-0.4, -0.9]} vira={-0.2} /><Data x={905} y={985} t={1} txt="SEXTA" letra="de vergonha" cor="breve" s={0.95} />
      <Vito T={1} x={530} y={1985} s={1.42} semPisca expr="desconfianca" olhar={[0, 0]} p={{ cabRot: -4, maoD: [190, 50], maoE: [-160, 170] }} />
      <DataVoce t={1} x={530} y={865} s={0.94} /><DedoLente t={1} x={800} y={1560} s={0.95} />
    </Camada>
    <Vinheta o={0.3} cor="#1A0B45" />
    <g fontFamily="Poppins" fontWeight={900} textAnchor="middle"><g transform="rotate(-3 540 400)"><text x={540} y={330} fontSize={86} fill="#fff" {...B(36)}>O GAROTO QUE SABE</text><rect x={62} y={372} width={976} height={196} rx={44} fill="#F0483E" stroke={COR.linha} strokeWidth={13} /><rect x={44} y={354} width={976} height={196} rx={44} fill={COR.amareloForte} stroke={COR.linha} strokeWidth={13} /><text x={532} y={482} fontSize={82} fill={COR.linha}>QUEM MORRE HOJE</text></g></g>
  </Palco></AbsoluteFill>); };
