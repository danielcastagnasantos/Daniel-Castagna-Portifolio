import React from 'react';
import { AbsoluteFill } from 'remotion';
import { Camada, Palco } from '../../camera/Camera';
import { COR } from '../../config/tema';
import { Foco, Tinta, Vinheta } from '../../effects/Efeitos';
import { Laboratorio } from '../../environments/Garantia';
import { EtiquetaIvo, GotaOleo, Jorro, OLEO, Tubo } from '../../props/Garantia';
import { Cafe } from '../../props/Sono';
import { Ivo, Mae } from './cenas/comum';
/** Capa 1080×1920. O essencial fica dentro do recorte 3:4 da grade do perfil (y 240 a 1680). */
const B = (n: number) => ({ stroke: COR.linha, strokeWidth: n, strokeLinejoin: 'round' as const, paintOrder: 'stroke' as const });
export const CapaEP13: React.FC = () => (
  <AbsoluteFill><Palco t={0} cam={{ x: 540, y: 960, z: 1 }}>
    <Laboratorio t={1} cartaz={false} letreiro={[1600, 250]} relogio={[1700, 250, 0.9]} /><Tinta cor="#14365C" o={0.34} modo="multiply" /><Foco x={470} y={1160} r={700} cor="#F2FEFF" o={0.6} />
    <Camada><Mae T={1} x={908} y={1626} s={1.22} semPisca expr="calma" olhar={[-0.8, 0.15]} p={{ maoE: [-50, 100], maoD: [66, 84], cotE: 0.9, cotD: 0.9, formaD: 'segura', cabRot: 5 }} itemD={<Cafe s={0.7} x={-6} y={10} cor="#7A3FF2" />} />
      <Ivo T={1} voz="nada" x={408} y={2230} s={1.94} semPisca expr="desespero" olhar={[-0.62, -0.1]} mancha={1} p={{ maoE: [-176, -40], cotE: -0.7, formaE: 'segura', maoD: [128, 200], cabRot: 6, naFrente: true }} />
      <g transform="rotate(-7 92 1190)"><Jorro x={92} y={1330} u={0.2} alt={760} /></g><Tubo x={92} y={1190} s={1.12} rot={-9} nivel={1.02} cor={OLEO} claro="#8F88C4" nome="IVO" t={1} tampa={5200} />
      <EtiquetaIvo x={842} y={1296} s={0.86} rot={7} /></Camada>
    <Camada prof={0}><g transform="translate(286 686) rotate(27)"><rect x={-80} y={-46} width={160} height={92} rx={22} fill="#F0483E" stroke={COR.linha} strokeWidth={13} />{[-42, -14, 14, 42].map((x) => <path key={x} d={`M${x} -26 V26`} stroke={COR.linha} strokeOpacity={0.45} strokeWidth={9} strokeLinecap="round" />)}</g>{[[176, 706, 1.1], [410, 700, 0.9], [986, 1180, 1.2]].map(([x, y, s], i) => <GotaOleo key={i} x={x} y={y} s={s} />)}</Camada><Vinheta o={0.42} />
    <g fontFamily="Poppins" fontWeight={900} textAnchor="middle"><g transform="rotate(-3 540 400)"><text x={540} y={330} fontSize={98} fill="#fff" {...B(38)}>FUI TIRAR SANGUE</text><rect x={72} y={374} width={972} height={212} rx={44} fill="#7A3FF2" stroke={COR.linha} strokeWidth={13} /><rect x={54} y={356} width={972} height={212} rx={44} fill={COR.amareloForte} stroke={COR.linha} strokeWidth={13} /><text x={540} y={508} fontSize={132} fill={COR.linha}>E SAIU ÓLEO</text></g><g transform="translate(748 668) rotate(4)"><rect x={-296} y={-60} width={592} height={120} rx={34} fill="#F0483E" stroke={COR.linha} strokeWidth={12} /><text y={23} fontSize={60} fill="#fff">MINHA MÃE SABIA</text></g></g>
  </Palco></AbsoluteFill>);
