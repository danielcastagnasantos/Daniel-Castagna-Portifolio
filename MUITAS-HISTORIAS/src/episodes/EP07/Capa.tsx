import React from 'react';
import { AbsoluteFill } from 'remotion';
import { Camada, Palco } from '../../camera/Camera';
import { Personagem } from '../../characters/Personagem';
import { BRUNO, LIA, TEO } from '../../config/personagens';
import { COR } from '../../config/tema';
import { Foco, Raios, Vinheta } from '../../effects/Efeitos';
import { Bebe, NotasVoam, Pensa, Presunto } from '../../props/Ipe';
import { TAPA } from './cenas/comum';
/** Capa 1080×1920. O essencial fica dentro do recorte 3:4 da grade do perfil (y 240 a 1680). */
export const CapaEP07: React.FC = () => { const B = (n: number) => ({ stroke: COR.linha, strokeWidth: n, strokeLinejoin: 'round' as const, paintOrder: 'stroke' as const }); return (
  <AbsoluteFill><Palco t={0} cam={{ x: 540, y: 960, z: 1 }}>
    <Camada><rect x={-100} y={-100} width={1300} height={2200} fill="#19A7A0" /><Raios t={1} c1="#149A94" c2="#27BDB2" cx={540} cy={1200} centro="#C9FFF4" /><Foco x={540} y={1200} r={640} cor="#FFF3C9" o={0.6} /></Camada>
    <Camada>
      <Personagem d={BRUNO} t={1} x={160} y={1745} s={0.98} semPisca expr="neutro" olhar={[0.5, 0.2]} vira={0.2} />
      <Personagem d={LIA} t={1} x={905} y={1745} s={1} semPisca expr="feliz" olhar={[-0.9, 0.1]} vira={-0.25} />
      <Personagem d={TEO} t={1} x={535} y={1850} s={1.32} semPisca expr="desespero" olhar={[0, 0]} p={TAPA} />
      <Pensa x={200} y={770} w={180} h={124} t={9} t0={0} de={[190, 960]} cor="#FFE3EE" k={2}><Personagem d={BRUNO} t={1} y={225} s={0.42} sombra={false} semPisca expr="radiante" chapeu={<Bebe t={1} />} /></Pensa>
      <Pensa x={540} y={745} w={142} h={98} t={9} t0={0} de={[540, 905]} cor="#FFF6E6" k={5}><Presunto s={0.52} brilho={1} /></Pensa>
      <Pensa x={880} y={770} w={176} h={122} t={9} t0={0} de={[890, 960]} cor="#FFC2DC" k={3}><NotasVoam x={0} y={110} t={1.3} n={5} r={110} alt={210} /></Pensa>
    </Camada>
    <Vinheta o={0.3} cor="#0B2F3A" />
    <g fontFamily="Poppins" fontWeight={900} textAnchor="middle"><g transform="rotate(-3 540 440)"><text x={540} y={360} fontSize={104} fill="#fff" {...B(38)}>O GAROTO QUE</text><rect x={62} y={412} width={976} height={206} rx={44} fill="#F0483E" stroke={COR.linha} strokeWidth={13} /><rect x={44} y={394} width={976} height={206} rx={44} fill={COR.amareloForte} stroke={COR.linha} strokeWidth={13} /><text x={532} y={528} fontSize={88} fill={COR.linha}>LÊ PENSAMENTOS</text></g></g>
  </Palco></AbsoluteFill>); };
