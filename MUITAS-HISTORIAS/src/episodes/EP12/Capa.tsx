import React from 'react';
import { AbsoluteFill } from 'remotion';
import { Camada, Palco } from '../../camera/Camera';
import { COR } from '../../config/tema';
import { Foco, Vinheta } from '../../effects/Efeitos';
import { QuartoD } from '../../environments/CasaDuda';
import { Bilhete, PAPEIS } from '../../props/Bilhetes';
import { Duda } from './cenas/comum';
/** Capa 1080×1920. O essencial fica dentro do recorte 3:4 da grade do perfil (y 240 a 1680). */
const B = (n: number) => ({ stroke: COR.linha, strokeWidth: n, strokeLinejoin: 'round' as const, paintOrder: 'stroke' as const });
const N: [number, number, number, number, string[], number, number][] = [[110, 800, 1.1, -9, ['CALMA'], 50, 1], [960, 790, 1.15, 8, ['DE', 'NOVO?'], 50, 3], [92, 1130, 1.1, 6, ['CAFÉ', 'NÃO!'], 40, 2], [1010, 1120, 1.1, -7, ['RESPIRA'], 36, 4], [95, 1480, 1.2, -6, ['OUTRO', 'DIA'], 42, 3], [1000, 1700, 1.2, 7, ['NÃO', 'RI'], 50, 1], [90, 1810, 1.2, 8, ['LEIA', 'TUDO'], 46, 4]];
export const CapaEP12: React.FC = () => (
  <AbsoluteFill><Palco t={0} cam={{ x: 540, y: 960, z: 1 }}>
    <QuartoD /><Foco x={540} y={1200} r={640} cor="#FFF3C9" o={0.65} />
    <Camada>{N.map(([x, y, s, r, l, t, c], i) => <Bilhete key={i} x={x} y={y} s={s} rot={r} l={l} tam={t} cor={PAPEIS[c]} fita />)}
      <Duda T={1} x={540} y={2150} s={1.86} semPisca expr="susto" olhar={[0.75, 0.55]} testa={['LEIA!']} p={{ maoE: [-120, 210], maoD: [140, 190], cabRot: -5 }} /><Bilhete x={800} y={1500} s={1.75} rot={8} l={['NÃO', 'CONFIA', 'NELE']} tam={45} corTxt="#D8203A" solta={0.3} /></Camada>
    <Vinheta o={0.42} />
    <g fontFamily="Poppins" fontWeight={900} textAnchor="middle"><g transform="rotate(-3 540 400)"><text x={540} y={322} fontSize={92} fill="#fff" {...B(36)}>TODO DIA ELA</text><rect x={62} y={366} width={976} height={204} rx={44} fill="#7A3FF2" stroke={COR.linha} strokeWidth={13} /><rect x={44} y={348} width={976} height={204} rx={44} fill={COR.amareloForte} stroke={COR.linha} strokeWidth={13} /><text x={532} y={491} fontSize={112} fill={COR.linha}>ESQUECE TUDO</text></g><g transform="translate(800 645) rotate(5)"><rect x={-236} y={-62} width={472} height={124} rx={34} fill="#F0483E" stroke={COR.linha} strokeWidth={12} /><text y={26} fontSize={66} fill="#fff">E ELE SABE…</text></g></g>
  </Palco></AbsoluteFill>);
