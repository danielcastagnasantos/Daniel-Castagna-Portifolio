import React from 'react';
import { AbsoluteFill } from 'remotion';
import { Camada, Palco } from '../../camera/Camera';
import { COR } from '../../config/tema';
import { Tinta, Vinheta } from '../../effects/Efeitos';
import { Giroflex } from '../../props/Fiado';
import { Leleco, Luz, Queijo } from './cenas/comum';
import { Heli, Mira } from './cenas/lugares';
/** Capa 1080×1920. O essencial fica dentro do recorte 3:4 da grade do perfil (y 240 a 1680). */
const B = (n: number) => ({ stroke: COR.linha, strokeWidth: n, strokeLinejoin: 'round' as const, paintOrder: 'stroke' as const });
export const CapaEP16: React.FC = () => (
  <AbsoluteFill><Palco t={0} cam={{ x: 540, y: 960, z: 1 }}>
    <Mira T={0.1}><path d="M520 300 L150 1720 H930 L600 300 Z" fill="#FFF6C9" opacity={0.42} /><Camada><Heli T={0.1} x={600} y={170} s={0.5} luz={0} /><Leleco T={1} mudo x={540} y={1640} s={1.2} semPisca expr="desespero" olhar={[0, 0]} p={{ maoE: [-236, -70], maoD: [236, -76], cotE: -0.4, cotD: -0.4, formaE: 'aberta', formaD: 'segura' }} itemD={<Queijo s={1.1} brilha={0.8} />} /></Camada></Mira>
    <Tinta cor="#2A1F78" o={0.14} modo="multiply" /><Luz x={540} y={1180} r={620} cor="#FFF3C0" o={0.6} /><Giroflex t={0.1} o={0.26} /><Vinheta o={0.45} />
    <g fontFamily="Poppins" fontWeight={900} textAnchor="middle"><g transform="rotate(-3 540 400)"><text x={540} y={372} fontSize={106} fill="#fff" {...B(40)}>FUI COMPRAR PÃO</text><rect x={74} y={424} width={960} height={200} rx={44} fill="#7A3FF2" stroke={COR.linha} strokeWidth={13} /><rect x={56} y={406} width={960} height={200} rx={44} fill={COR.amareloForte} stroke={COR.linha} strokeWidth={13} /><text x={536} y={538} fontSize={90} fill={COR.linha}>VOLTEI PROCURADO</text><g transform="translate(846 656) rotate(7)"><rect x={-150} y={-52} width={300} height={104} rx={30} fill="#FF2F8F" stroke={COR.linha} strokeWidth={12} /><text y={22} fontSize={62} fill="#fff">PARTE 1</text></g></g></g>
  </Palco></AbsoluteFill>);
