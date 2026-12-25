import React from 'react';
import { AbsoluteFill } from 'remotion';
import { Camada, Palco } from '../../camera/Camera';
import { Personagem } from '../../characters/Personagem';
import { COR } from '../../config/tema';
import { MORTE, ZECA } from '../../config/personagens';
import { Foco, Raios, Vinheta } from '../../effects/Efeitos';
import { Txt } from '../../props/Festa';
import { Capuz, Chamuscado, CrachaMorte, Piano } from '../../props/Zeca';
/** Capa 1080×1920. O essencial fica dentro do recorte 3:4 da grade do perfil (y 240 a 1680). */
export const CapaEP06: React.FC = () => { const B = (n: number) => ({ stroke: COR.linha, strokeWidth: n, strokeLinejoin: 'round' as const, paintOrder: 'stroke' as const }); return (
  <AbsoluteFill><Palco t={0} cam={{ x: 540, y: 960, z: 1 }}>
    <Camada><rect x={-100} y={-100} width={1300} height={2200} fill="#7A3FF2" /><Raios t={1} c1="#6C33E0" c2="#8B55F8" cx={540} cy={1150} centro="#C9B4FF" /><Foco x={400} y={1180} r={620} cor="#FFF3C9" o={0.6} /></Camada>
    <Camada>
      <g transform="translate(905 980) rotate(16) scale(.62)"><Piano /></g>
      <Personagem d={MORTE} t={1} x={760} y={1760} s={1.3} semPisca expr="decepcao" olhar={[-0.9, 0.1]} vira={-0.3} chapeu={<Capuz />} peito={<CrachaMorte y={34} s={0.8} />} p={{ maoE: [-230, 100], cotE: 0.5, maoD: [130, 230] }} />
      <Personagem d={ZECA} t={1} x={285} y={1770} s={1.26} semPisca expr="radiante" olhar={[0, 0]} chapeu={<Chamuscado t={1} />} p={{ maoE: [-150, 60], formaE: 'joinha', rotE: 0, cotE: -0.4, maoD: [120, 200], cabRot: -5 }} />
      <g transform="translate(560 1500) rotate(-4)"><rect x={-150} y={-190} width={300} height={360} rx={40} fill="#2A2044" stroke={COR.linha} strokeWidth={10} /><rect x={-124} y={-160} width={248} height={130} rx={16} fill="#FF5B4E" stroke={COR.linha} strokeWidth={8} /><Txt y={-80} tam={38} cor="#fff">RECUSADO</Txt>{Array.from({ length: 6 }, (_, i) => <rect key={i} x={-112 + (i % 3) * 80} y={0 + Math.floor(i / 3) * 74} width={64} height={52} rx={12} fill="#CFC6EE" />)}</g>
    </Camada>
    <Vinheta o={0.3} cor="#1B0F4A" />
    <g fontFamily="Poppins" fontWeight={900} textAnchor="middle"><g transform="rotate(-3 540 480)"><text x={540} y={400} fontSize={92} fill="#fff" {...B(38)}>O GAROTO QUE NÃO</text><rect x={62} y={462} width={976} height={216} rx={44} fill="#F0483E" stroke={COR.linha} strokeWidth={13} /><rect x={44} y={444} width={976} height={216} rx={44} fill={COR.amareloForte} stroke={COR.linha} strokeWidth={13} /><text x={532} y={584} fontSize={90} fill={COR.linha}>CONSEGUE MORRER</text></g></g>
  </Palco></AbsoluteFill>); };
