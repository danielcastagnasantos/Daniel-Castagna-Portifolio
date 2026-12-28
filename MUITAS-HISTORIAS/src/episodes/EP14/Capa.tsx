import React from 'react';
import { AbsoluteFill } from 'remotion';
import { Camada, Palco } from '../../camera/Camera';
import { COR } from '../../config/tema';
import { Foco, Tinta, Vinheta } from '../../effects/Efeitos';
import { Apto } from '../../environments/Portas';
import { Amanha, Gil } from './cenas/comum';
/** Capa 1080×1920. O essencial fica dentro do recorte 3:4 da grade do perfil (y 240 a 1680). */
const B = (n: number) => ({ stroke: COR.linha, strokeWidth: n, strokeLinejoin: 'round' as const, paintOrder: 'stroke' as const });
export const CapaEP14: React.FC = () => (
  <AbsoluteFill><Palco t={0} cam={{ x: 540, y: 960, z: 1 }}>
    <Apto t={1} dx={10} micro={false} cal={false} quadro={false} bell={false} porta={{ sombra: 0, s: 0.8 }} /><Tinta cor="#2B2A7A" o={0.38} modo="multiply" /><Foco x={560} y={1060} r={660} cor="#FFF1B8" o={0.7} />
    <Camada><Gil T={1} mudo x={470} y={1700} s={1.24} rot={-9} vira={-0.2} semPisca expr="susto" olhar={[0.8, 0.1]} p={{ maoE: [-190, -165], cotE: 0.3, formaE: 'punho', maoD: [120, 176], naFrente: true }} />
      <Amanha T={1} nada x={850} y={1770} s={1.28} rot={7} vira={-0.35} semPisca expr="desespero" olhar={[-0.8, -0.05]} p={{ maoE: [-190, 66], cotE: 0.3, formaE: 'punho', naFrente: true }} /></Camada><Vinheta o={0.42} />
    <g fontFamily="Poppins" fontWeight={900} textAnchor="middle"><g transform="rotate(-3 540 400)"><rect x={90} y={272} width={936} height={208} rx={44} fill="#7A3FF2" stroke={COR.linha} strokeWidth={13} /><rect x={72} y={254} width={936} height={208} rx={44} fill={COR.amareloForte} stroke={COR.linha} strokeWidth={13} /><text x={540} y={410} fontSize={148} fill={COR.linha}>NÃO ABRE</text><text x={540} y={600} fontSize={122} fill="#fff" {...B(42)}>ESSA PORTA!</text></g><g transform="translate(540 692) rotate(-3)"><rect x={-256} y={-52} width={512} height={104} rx={32} fill="#F0483E" stroke={COR.linha} strokeWidth={12} /><text y={20} fontSize={48} fill="#fff">ASS.: EU, AMANHÃ</text></g></g>
  </Palco></AbsoluteFill>);
