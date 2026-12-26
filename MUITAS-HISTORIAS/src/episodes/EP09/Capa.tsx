import React from 'react';
import { AbsoluteFill } from 'remotion';
import { Camada, Palco } from '../../camera/Camera';
import { Personagem } from '../../characters/Personagem';
import { BARBEIRO, HOM1, MEDICO, NAM1, NAM3 } from '../../config/personagens';
import { COR } from '../../config/tema';
import { Foco, Vinheta } from '../../effects/Efeitos';
import { PracaNoite } from '../../environments/FideliaNoite';
import { BolhaNariz, Zs } from '../../props/Sono';
import { NandoP } from './cenas/comum';
/** Capa 1080×1920. O essencial fica dentro do recorte 3:4 da grade do perfil (y 240 a 1680). */
const B = (n: number) => ({ stroke: COR.linha, strokeWidth: n, strokeLinejoin: 'round' as const, paintOrder: 'stroke' as const });
export const Titulo: React.FC<{ parte: string; cor?: string }> = ({ parte, cor = '#F0483E' }) => <g fontFamily="Poppins" fontWeight={900} textAnchor="middle"><g transform="rotate(-3 540 400)"><text x={540} y={322} fontSize={92} fill="#fff" {...B(36)}>NESSA CIDADE</text><rect x={62} y={366} width={976} height={204} rx={44} fill={cor} stroke={COR.linha} strokeWidth={13} /><rect x={44} y={348} width={976} height={204} rx={44} fill={COR.amareloForte} stroke={COR.linha} strokeWidth={13} /><text x={532} y={486} fontSize={104} fill={COR.linha}>TODOS APAGAM</text></g><g transform="translate(800 640) rotate(5)"><rect x={-196} y={-62} width={392} height={124} rx={34} fill={cor} stroke={COR.linha} strokeWidth={12} /><text y={26} fontSize={74} fill="#fff">{parte}</text></g></g>;
export const CapaEP09: React.FC = () => (
  <AbsoluteFill><Palco t={0} cam={{ x: 540, y: 960, z: 1 }}>
    <PracaNoite T={1} hora="22:00" torre={250} som={1} bandeiras={false} /><Foco x={560} y={1230} r={560} cor="#FFE9B0" o={0.5} />
    <Camada>{[{ d: BARBEIRO, x: -150, y: 1370, s: 0.62, r: 90 }, { d: NAM3, x: 1230, y: 1370, s: 0.62, r: -90 }, { d: MEDICO, x: -260, y: 1680, s: 0.8, r: 90 }, { d: NAM1, x: 1340, y: 1680, s: 0.8, r: -90 }].map((g, i) => <Personagem key={i} d={g.d} t={1} x={g.x} y={g.y - 40} s={g.s} rot={g.r} semPisca sombra={false} expr="dormindo" chapeu={<BolhaNariz T={1 + i} />} p={{ maoE: [-150, 120], maoD: [130, 110] }} />)}
      <Zs T={1.2} x={170} y={1170} s={1} /><Zs T={0.9} x={910} y={1170} s={1} lado={-1} />
      <NandoP T={1} grav arroz={10} x={545} y={1960} s={1.4} semPisca expr="susto" olhar={[0, 0]} p={{ maoE: [-150, -160], maoD: [150, -160], cotE: -0.9, cotD: -0.9, formaE: 'aberta', formaD: 'aberta', naFrente: true }} /></Camada>
    <Vinheta o={0.4} cor="#1A0B45" /><Titulo parte="PARTE 1" />
  </Palco></AbsoluteFill>);
void HOM1;
