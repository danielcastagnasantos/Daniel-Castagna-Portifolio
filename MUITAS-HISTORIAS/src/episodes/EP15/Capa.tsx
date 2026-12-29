import React from 'react';
import { AbsoluteFill } from 'remotion';
import { Camada, Palco } from '../../camera/Camera';
import { COR } from '../../config/tema';
import { Foco, Tinta, Vinheta } from '../../effects/Efeitos';
import { Muro } from '../../environments/Fiado';
import { Leleco, Nil, S } from './cenas/comum';
/** Capa 1080×1920. O essencial fica dentro do recorte 3:4 da grade do perfil (y 240 a 1680). */
const B = (n: number) => ({ stroke: COR.linha, strokeWidth: n, strokeLinejoin: 'round' as const, paintOrder: 'stroke' as const });
export const CapaEP15: React.FC = () => (
  <AbsoluteFill><Palco t={0} cam={{ x: 540, y: 960, z: 1 }}>
    <Muro t={1} portao={-600} sombra={<><path d="M1130 1470 L330 420 V-200 H1500 V1470 Z" fill="#FFE27A" opacity={0.5} /><g style={{ filter: 'brightness(0)' }} opacity={0.62}><Nil T={0} mudo x={735} y={1450} s={1.3} sombra={false} asaE={150} asaD={150} /></g></>} />
    <Tinta cor="#2A1F78" o={0.18} modo="multiply" /><Foco x={560} y={1140} r={680} cor="#FFE9A8" o={0.6} />
    <Camada><Leleco T={1} mudo x={360} y={1690} s={1.12} semPisca vira={0.4} expr="desespero" olhar={[0.8, 0.35]} p={{ maoE: [-56, 200], maoD: [50, 204], cotE: 0.8, cotD: 0.8, peE: [22, 0, 0], peD: [-22, 0, 0], inclina: -4 }} />
      <g transform="translate(815 1700)"><path d="M-136 0 L-118 -76 H118 L136 0 Z" fill="#D9643A" {...S} /><rect x={-146} y={-100} width={292} height={34} rx={9} fill="#FF8A5B" {...S} /></g><Nil T={1} mudo x={815} y={1604} s={0.94} vira={-0.5} olhar={[-0.8, -0.2]} bravo={1} palp={0.34} asaE={28} asaD={28} /></Camada><Vinheta o={0.4} />
    <g fontFamily="Poppins" fontWeight={900} textAnchor="middle"><g transform="rotate(-3 540 400)"><rect x={90} y={272} width={936} height={208} rx={44} fill="#7A3FF2" stroke={COR.linha} strokeWidth={13} /><rect x={72} y={254} width={936} height={208} rx={44} fill={COR.amareloForte} stroke={COR.linha} strokeWidth={13} /><text x={540} y={408} fontSize={138} fill={COR.linha}>DEVO R$ 300</text><text x={540} y={602} fontSize={112} fill="#fff" {...B(42)}>PRA UM POMBO</text></g><g transform="translate(540 696) rotate(-3)"><rect x={-318} y={-52} width={636} height={104} rx={32} fill="#F0483E" stroke={COR.linha} strokeWidth={12} /><text y={18} fontSize={46} fill="#fff">ELE JÁ LEVOU A CALÇA</text></g></g>
  </Palco></AbsoluteFill>);
