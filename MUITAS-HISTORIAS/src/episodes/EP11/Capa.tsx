import React from 'react';
import { AbsoluteFill } from 'remotion';
import { Camada, Palco } from '../../camera/Camera';
import { COR } from '../../config/tema';
import { Foco, Vinheta } from '../../effects/Efeitos';
import { OndasSino, Sino } from '../../props/Verdade';
import { Nando, PracaDia, S } from './cenas/comum';
/** Capa 1080×1920. O essencial fica dentro do recorte 3:4 da grade do perfil (y 240 a 1680). */
const B = (n: number) => ({ stroke: COR.linha, strokeWidth: n, strokeLinejoin: 'round' as const, paintOrder: 'stroke' as const });
export const CapaEP11: React.FC = () => (
  <AbsoluteFill><Palco t={0} cam={{ x: 540, y: 960, z: 1 }}>
    <PracaDia T={1} torre={200} ang={0} bandeiras={false} arvores={false} postes={false} /><Foco x={560} y={1230} r={620} cor="#FFE9B0" o={0.6} />
    <Camada><path d="M850 560 V790" {...S} strokeWidth={24} /><Sino x={850} y={790} s={3.5} ang={-16} /><OndasSino x={890} y={1060} u={0.22} s={2.1} />
      <Nando T={1} x={430} y={2170} s={1.82} semPisca expr="maldade" olhar={[0.75, -0.55]} p={{ maoE: [-130, 200], maoD: [158, -40], formaD: 'aberta', cotD: -0.9, naFrente: true, cabRot: -6 }} /></Camada>
    <Vinheta o={0.42} />
    <g fontFamily="Poppins" fontWeight={900} textAnchor="middle"><g transform="rotate(-3 540 400)"><text x={540} y={322} fontSize={92} fill="#fff" {...B(36)}>NESSA CIDADE</text><rect x={62} y={366} width={976} height={204} rx={44} fill="#7A3FF2" stroke={COR.linha} strokeWidth={13} /><rect x={44} y={348} width={976} height={204} rx={44} fill={COR.amareloForte} stroke={COR.linha} strokeWidth={13} /><text x={532} y={486} fontSize={97} fill={COR.linha}>NINGUÉM MENTE</text></g><g transform="translate(790 640) rotate(5)"><rect x={-216} y={-62} width={432} height={124} rx={34} fill="#F0483E" stroke={COR.linha} strokeWidth={12} /><text y={26} fontSize={74} fill="#fff">MENOS EU</text></g></g>
  </Palco></AbsoluteFill>);
