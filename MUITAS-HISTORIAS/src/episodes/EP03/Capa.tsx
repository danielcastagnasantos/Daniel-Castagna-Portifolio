import React from 'react';
import { AbsoluteFill } from 'remotion';
import { Camada, Palco } from '../../camera/Camera';
import { Personagem } from '../../characters/Personagem';
import { CRIANCA, Def, DONATHOR, JOAQUIM, LEO, MARCIA, VET } from '../../config/personagens';
import { COR } from '../../config/tema';
import { Foco, Raios, Vinheta } from '../../effects/Efeitos';
import { Cacho, Comodo, CORES } from '../../environments/Vizinhanca';
import { Bolo, Cadeira, ChapeuFesta } from '../../props/Festa';
import { S, Social } from './cenas/comum';

type Br = [number, number, number, number, number?];
/** braço reto que aponta para o Orelha, sem passar na frente de nenhum rosto */
const Braco: React.FC<{ d: Def; b: Br }> = ({ d, b: [x0, y0, x1, y1, a] }) => { const ang = a ?? (Math.atan2(y1 - y0, x1 - x0) * 180) / Math.PI; const p = `M${x0} ${y0} L${x1} ${y1}`; return <g fill="none" strokeLinecap="round"><path d={p} stroke={COR.linha} strokeWidth={66} /><path d={p} stroke={d.mangaCurta ? d.pele : d.cor} strokeWidth={50} /><g transform={`translate(${x1} ${y1}) rotate(${ang})`}><path d="M18 -6 H92" stroke={COR.linha} strokeWidth={40} /><path d="M18 -6 H92" stroke={d.pele} strokeWidth={26} /><circle cx={12} r={43} fill={d.pele} {...S} /></g></g>; };
/** Capa 1080×1920. O essencial fica dentro do recorte 3:4 da grade do perfil (y 240 a 1680). */
export const CapaEP03: React.FC = () => {
  const t = 1.02; const B = (n: number) => ({ stroke: COR.linha, strokeWidth: n, strokeLinejoin: 'round' as const, paintOrder: 'stroke' as const });
  const F: [Def, number, number, number, number, Br | null][] = [[VET, 318, 1256, 0.64, 0.5, null], [DONATHOR, 768, 1256, 0.64, -0.5, null], [MARCIA, 122, 1480, 0.78, 0.6, [200, 1246, 290, 1286]], [JOAQUIM, 958, 1480, 0.78, -0.6, [880, 1246, 792, 1286]], [CRIANCA, 926, 1850, 0.86, -0.6, [842, 1664, 752, 1606, -140]]];
  return (
    <AbsoluteFill>
      <Palco t={0} cam={{ x: 540, y: 960, z: 1 }}>
        <Camada><Comodo parede="#7A3FF2" listra="#8750F7" roda="#5A2BC0" chao="#D9A866" /><g opacity={0.6}><Raios t={t} c1="#7A3FF200" c2="#B79BFF" cx={540} cy={1150} n={22} vel={0} /></g><Cacho x={20} y={760} t={t} s={0.9} /><Cacho x={1060} y={760} t={t} s={0.9} seed={2} /></Camada>
        <Camada>
          <Foco x={540} y={1200} r={640} cor="#FFF3B8" o={0.95} />
          {F.map(([d, x, y, s, v], i) => <Personagem key={i} d={d} t={t} x={x} y={y} s={s} vira={v} semPisca expr={i % 2 ? 'furia' : 'susto'} fala={0.6} olhar={[Math.sign(v) * 0.9, 0.4]} p={{ inclina: v * 6 }} chapeu={<ChapeuFesta y={-140} s={0.74} rot={(i - 2) * 6} cor={CORES[i]} />} />)}
          <g transform="translate(540 1610)"><Cadeira s={1.06} /><Social t={t} y={-10} s={1.24} sombra={false} semPisca expr="inocente" olhar={[0, 0]} rabo={0} /></g>
          <Braco d={VET} b={[322, 1000, 296, 1092, 6]} /><Braco d={DONATHOR} b={[764, 1000, 786, 1092, 174]} />
          {F.map(([d, , , , , b], i) => b && <Braco key={i} d={d} b={b} />)}
          <g transform="translate(560 1740)"><path d="M-250 -60 H250 L270 420 H-270 Z" fill="#fff" {...S} strokeWidth={10} /><Bolo y={-64} t={t} s={0.74} velas={5} /></g>
          <Personagem d={LEO} t={t} x={176} y={2080} s={1.14} semPisca vira={0.35} expr="furia" fala={0.9} olhar={[0.7, -0.4]} p={{ maoD: [225, -60], formaD: 'aponta', rotD: -20, cotD: 0.6, maoE: [-120, 120] }} />
        </Camada>
        <Vinheta o={0.32} />
        <g fontFamily="Poppins" fontWeight={900} textAnchor="middle">
          <g transform="rotate(-3 540 400)"><text x={540} y={352} fontSize={112} fill="#fff" {...B(38)}>MEU CACHORRO</text><text x={540} y={486} fontSize={132} fill={COR.amareloForte} {...B(42)}>TEM 5</text></g>
          <g transform="translate(540 580) rotate(-3)"><rect x={-446} y={-76} width={908} height={172} rx={36} fill={COR.linha} /><rect x={-456} y={-88} width={908} height={172} rx={36} fill="#F0483E" stroke={COR.linha} strokeWidth={12} /><text x={-2} y={42} fontSize={124} fill="#fff" {...B(26)}>FAMÍLIAS?!</text></g>
        </g>
      </Palco>
    </AbsoluteFill>
  );
};
