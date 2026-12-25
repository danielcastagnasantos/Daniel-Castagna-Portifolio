import React from 'react';
import { AbsoluteFill } from 'remotion';
import { osc } from '../../animations/anim';
import { Camada, Palco } from '../../camera/Camera';
import { Personagem } from '../../characters/Personagem';
import { FAISCA, FORTE, GRAVITUS, LEO, VOADOR } from '../../config/personagens';
import { COR } from '../../config/tema';
import { Foco, Fogo, Raio, Vinheta } from '../../effects/Efeitos';
import { Praca } from '../../environments/Praca';
import { Carro } from '../../props/Objetos';
import { Solto } from './cenas/bloco1';

/** Capa 1080×1920. Os elementos importantes ficam dentro do recorte 3:4 da grade do perfil. */
export const CapaEP01: React.FC = () => {
  const t = 1.02;
  const S = (n: number) => ({ stroke: COR.linha, strokeWidth: n, strokeLinejoin: 'round' as const, paintOrder: 'stroke' as const });
  return (
    <AbsoluteFill>
      <Palco t={0} cam={{ x: 540, y: 960, z: 1.06 }}>
        <Praca t={t} bandeiras={false} />
        <Camada prof={0.95}><Foco x={540} y={760} r={520} cor="#D79BFF" o={0.7} />
          <Solto d={GRAVITUS} t={t} cx={540} cy={820} s={0.52} flutua capa={1.1} brilhoOlhos={1} semPisca expr="maldade" p={{ maoE: [-360, 20], maoD: [360, 20], formaE: 'aberta', formaD: 'aberta' }} />
          <Solto d={VOADOR} t={t} cx={925} cy={740} s={0.52} giro={-60} flip vista="lado" vira={0.5} expr="radiante" p={{ cabRot: -44, maoD: [16, -228], formaD: 'punho', atrasD: true, maoE: [-70, 190] }} />
        </Camada>
        <Camada>
          <Personagem d={FORTE} t={t} x={175} y={1500} s={0.72} expr="feliz" vira={0.2} olhar={[0.7, 0.2]} semPisca p={{ maoE: [-150, -190], maoD: [150, -190], cotE: 0.7, cotD: 0.7, formaE: 'aberta', formaD: 'aberta', rotE: -90, rotD: -90, cabY: 8 }} />
          <Carro x={185} y={962} s={0.92} rot={-5} />
          <Personagem d={FAISCA} t={t} x={905} y={1530} s={0.8} expr="feliz" vira={-0.3} olhar={[-0.8, 0.2]} semPisca luzRosto={{ cor: '#FFB04A', o: 0.35 }} p={{ maoE: [-176, -170], maoD: [200, 60], cotE: -0.4, formaE: 'aberta', formaD: 'aberta', rotE: -90, rotD: -90 }} />
          <Fogo x={756} y={1072} s={1.0} t={t} /><Fogo x={1046} y={1250} s={0.8} t={t + 0.4} />
          <Raio a={[300, 1010]} b={[415, 720]} t={t} w={13} />
          <Foco x={540} y={1300} r={430} o={0.55} />
          <Personagem d={LEO} t={t} x={540} y={1985} s={1.27} semPisca expr="desespero" olhar={[0, 0.05]} sombra={false} p={{ maoE: [-172, 40], maoD: [172, 40], formaE: 'aberta', formaD: 'aberta', rotE: -110, rotD: -70, naFrente: true, cabRot: osc(t, 0, 0) - 4 }} />
        </Camada>
        <Vinheta o={0.42} />
        <g fontFamily="Poppins" fontWeight={900} textAnchor="middle">
          <g transform="rotate(-4 540 330)"><text x={540} y={300} fontSize={148} fill="#fff" {...S(40)}>TODOS TÊM</text><text x={540} y={462} fontSize={178} fill={COR.amareloForte} {...S(44)}>PODERES…</text></g>
          <g transform="translate(540 1650) rotate(-3)"><rect x={-448} y={-98} width={912} height={206} rx={44} fill={COR.roxo} stroke={COR.linha} strokeWidth={12} /><rect x={-460} y={-112} width={912} height={206} rx={44} fill="#F0483E" stroke={COR.linha} strokeWidth={12} /><text x={-4} y={48} fontSize={150} fill="#fff" {...S(26)}>MENOS EU!</text></g>
        </g>
      </Palco>
    </AbsoluteFill>
  );
};
