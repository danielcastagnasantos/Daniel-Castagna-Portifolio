import React from 'react';
import { AbsoluteFill } from 'remotion';
import { Camada, Palco } from '../../camera/Camera';
import { Craude } from '../../characters/Craude';
import { Gato } from '../../characters/Gato';
import { Sherex } from '../../characters/Sherex';
import { COR } from '../../config/tema';
import { Foco, Raios, Vinheta } from '../../effects/Efeitos';
import { JanErro } from '../../props/Computador';
/** Capa 1080×1920. O essencial fica dentro do recorte 3:4 da grade do perfil (y 240 a 1680). */
export const CapaEP04: React.FC = () => { const T = 1.2; const B = (n: number) => ({ stroke: COR.linha, strokeWidth: n, strokeLinejoin: 'round' as const, paintOrder: 'stroke' as const }); return (
  <AbsoluteFill><Palco t={0} cam={{ x: 540, y: 960, z: 1 }}>
    <Camada><rect x={-100} y={-100} width={1300} height={2200} fill="#5B2FD0" /><Raios t={T} c1="#5B2FD0" c2="#7243EC" cx={540} cy={1000} centro="#E3CCFF" /><Foco x={560} y={1060} r={680} cor="#FFE9A8" o={0.7} /></Camada>
    <Camada>
      <Sherex T={T} x={762} y={1540} s={1.18} boca={0.92} lingua={0.5} olhar={[-0.4, 0.3]} /><JanErro x={806} y={1062} s={0.54} rot={-9} skew={8} linhas={['Erro ao salvar', 'o print']} />
      <Craude T={T} x={186} y={1470} s={1.16} chifres={1} solta={0.75} olhos="doce" olhar={[0.2, 0]} semPisca />
      <Gato T={T} x={486} y={1500} s={1.3} expr="furia" fala={0.95} semPisca olhar={[0.1, -0.1]} pataE={[-236, -6]} pataD={[236, -6]} />
    </Camada>
    <Vinheta o={0.34} />
    <g fontFamily="Poppins" fontWeight={900} textAnchor="middle"><g transform="rotate(-4 540 420)"><text x={540} y={420} fontSize={236} fill={COR.amareloForte} {...B(52)}>8 MIL</text><rect x={62} y={472} width={968} height={222} rx={44} fill={COR.linha} /><rect x={50} y={458} width={968} height={222} rx={44} fill="#F0483E" stroke={COR.linha} strokeWidth={13} /><text x={534} y={630} fontSize={178} fill="#fff" {...B(32)}>PRINTS?!</text></g></g>
  </Palco></AbsoluteFill>); };
