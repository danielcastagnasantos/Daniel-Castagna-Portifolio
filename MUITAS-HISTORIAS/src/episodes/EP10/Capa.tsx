import React from 'react';
import { AbsoluteFill } from 'remotion';
import { Camada, Palco } from '../../camera/Camera';
import { Personagem } from '../../characters/Personagem';
import { BARBEIRO, NAM3 } from '../../config/personagens';
import { Foco, Vinheta } from '../../effects/Efeitos';
import { PracaNoite } from '../../environments/FideliaNoite';
import { Alianca, Arroz, BolhaNariz, Veu, Zs } from '../../props/Sono';
import { Titulo } from '../EP09/Capa';
import { Marina, NandoP } from './cenas/comum';
/** Capa da Parte 2, irmã da capa do EP09. */
export const CapaEP10: React.FC = () => (
  <AbsoluteFill><Palco t={0} cam={{ x: 540, y: 960, z: 1 }}>
    <PracaNoite T={1} hora="22:00" torre={250} som={1} bandeiras={false} /><Foco x={600} y={1230} r={600} cor="#FFD5E5" o={0.55} />
    <Camada>{[{ d: BARBEIRO, x: 40, y: 1330, s: 0.55, r: 90 }, { d: NAM3, x: 1040, y: 1330, s: 0.55, r: -90 }].map((g, i) => <Personagem key={i} d={g.d} t={1} x={g.x} y={g.y - 40} s={g.s} rot={g.r} semPisca sombra={false} expr="dormindo" p={{ maoE: [-150, 120], maoD: [130, 110] }} />)}
      <Marina T={1} x={765} y={1890} s={1.24} semPisca expr="surpresa" olhar={[-0.8, 0.1]} vira={-0.3} p={{ maoE: [-56, -6], maoD: [56, -6], naFrente: true }} chapeu={<Veu T={1} />} />
      <NandoP T={1} grav mudo arroz={10} x={290} y={1890} s={1.24} semPisca expr="dormindo" vira={0.3} rot={-5} p={{ maoD: [205, 20], maoE: [-140, 170], formaD: 'aberta', cabRot: -14 }} chapeu={<BolhaNariz T={1.5} />} /><Alianca T={1} x={535} y={1440} s={1.2} /><Zs T={1.1} x={130} y={1080} s={1.2} /><Arroz T={2} t0={0} x={540} y={700} n={36} raio={560} s={1.3} laco queda={900} /></Camada>
    <Vinheta o={0.4} cor="#1A0B45" /><Titulo parte="PARTE 2" cor="#7A3FF2" />
  </Palco></AbsoluteFill>);
