import React from 'react';
import { Camada, Palco } from '../../../camera/Camera';
import { clamp, eco, kf, kf2, mola, osc, ramp } from '../../../animations/anim';
import { Personagem } from '../../../characters/Personagem';
import { HOM1, HOM2, HOM3, MEDICO, NAM1, NAM2, NAM3, PEDRA1, PEDRA2 } from '../../../config/personagens';
import { Foco, Raios, Tinta, Vinheta } from '../../../effects/Efeitos';
import { Estatua } from '../../../environments/Fidelia';
import { Praca } from '../../../environments/Praca';
import { Coracoes, Maquininha, Prancheta, Renovacao } from '../../../props/Fidelia';
import { Txt } from '../../../props/Festa';
import { pulso } from '../voz';
import { C, ConfeteFesta, danca, Mae, Marina, Nando, Prefeito, Riscos, S } from './comum';
/** 69,73 – 71,0 · "A sua mãe." */
export const SuaMae: C = ({ T }) => (
  <Palco t={T} cam={{ x: 540, y: 850, z: kf(T, [[69.7, 1.36], [70.95, 1.48, 'lin']]) }}>
    <Praca t={T} moveis={false} k={0.55} arvores={false} desf={6} /><Tinta cor="#171434" o={0.42} />
    <Camada><Marina T={T} x={540} y={1610} s={1.22} cracha={1} semPisca expr={[[0, 'neutro'], [70.75, 'vergonha']]} olhar={kf2(T, [[69.7, [0, 0]], [70.6, [0, 0]], [70.78, [0.9, 0], 'out']])} p={{ maoE: [-60, 130] }} itemE={<Prancheta s={0.9} />} /></Camada>
    <Foco x={540} y={800} r={400} o={0.28} /><Vinheta o={0.68} r={0.6} />
  </Palco>
);
/** 71,0 – 72,03 · holofote na mãe */
export const Holofote: C = ({ T }) => (
  <Palco t={T} cam={{ x: 540, y: 1000, z: kf(T, [[70.9, 0.9], [71.2, 1.1, 'back'], [72.1, 1.16, 'lin']]) }}>
    <Praca t={T} moveis={false} k={0.5} arvores={false} /><Tinta cor="#171434" o={0.5} />
    <Camada prof={0.92}>{[[HOM1, 90, 0.4], [NAM2, 990, -0.4]].map(([d, x, v]: any, i) => <Personagem key={i} d={d} t={T} x={x} y={1620} s={0.84} vira={v} expr="susto" olhar={[v * 2, 0]} />)}</Camada>
    <Camada prof={0}><path d="M430 -300 H650 L1010 1800 H70 Z" fill="#FFF3C9" opacity={0.42 * ramp(T, 70.98, 71.08)} /></Camada><Foco x={540} y={1150} r={560} cor="#FFF3C9" o={0.7} />
    <Camada><Mae T={T} x={540} y={1690} s={1.2} expr="radiante" p={{ ...danca(T, 0, 1.4), maoD: [196 + osc(T, 3.92, 26), -120], formaD: 'aberta', rotD: osc(T, 3.92, 16), maoE: [-130, 60] }} itemE={<g transform="translate(0 40)"><path d="M-54 -40 H54 L70 60 H-70 Z" fill="#7A3FF2" {...S} /><path d="M-30 -40 q30 -70 60 0" fill="none" {...S} /></g>} /></Camada>
    <Riscos T={T} t0={71.0} x={540} y={1000} r={420} n={18} cor="#FFD93B" /><Vinheta o={0.56} />
  </Palco>
);
/** 72,03 – 74,58 · queria ver se alguém te AGUENTAVA */
export const Aguentava: C = ({ T }) => { const g = 73.18; return (
  <Palco t={T} cam={{ x: kf(T, [[72, 520], [74.6, 560]]), y: 980, z: kf(T, [[72, 1.06], [g, 1.14, 'lin'], [g + 0.14, 1.34, 'back'], [74.0, 1.3], [74.6, 1.34, 'lin']]) }} tremor={T > g ? 12 * Math.exp(-4 * (T - g)) : 0}>
    <Praca t={T} moveis={false} k={0.24} arvores={false} />
    <Camada><Nando T={T} x={870} y={1710} s={1.02} medalha={1} vira={-0.5} expr={[[0, 'confusao'], [g, 'vergonha']]} olhar={[-0.7, 0]} p={{ sq: 1 - ramp(T, g, g + 0.12) * 0.07 + eco(T, g, 3, 5) * 0.04, cabRot: ramp(T, g, g + 0.15) * 10 }} />
      <Mae T={T} x={400} y={1750} s={1.26} vira={0.35} expr={[[0, 'feliz'], [g, 'furia'], [74.05, 'feliz']]} olhar={[0.7, 0]} p={{ maoE: [-150, 90], maoD: kf2(T, [[72, [150, 70]], [g - 0.1, [130, -40], 'io'], [g + 0.08, [236, -60], 'back'], [74.0, [236, -60]], [74.2, [180, 60], 'back']]), formaD: 'aberta', inclina: kf(T, [[72, 0], [g - 0.1, -5, 'io'], [g + 0.1, 9, 'back'], [74.1, 9], [74.3, 0, 'back']]) }} /></Camada>
    <Riscos T={T} t0={g} x={470} y={960} r={340} n={14} /><Vinheta o={0.4} />
  </Palco>
); };
/** 74,58 – 76,88 · a gente nunca namorou? */
export const NuncaNamorou: C = ({ T }) => (
  <Palco t={T} cam={{ x: 540, y: kf(T, [[74.5, 900], [76.9, 850, 'lin']]), z: kf(T, [[74.5, 1.2], [76.9, 1.4, 'lin']]) }}>
    <Praca t={T} moveis={false} k={0.46} arvores={false} desf={4} /><Tinta cor="#2A2060" o={0.34} />
    <Camada><Nando T={T} x={540} y={1580} s={1.18} medalha={1} expr={[[0, 'decepcao'], [75.5, 'triste']]} olhar={kf2(T, [[74.5, [0, 0.7]], [75.4, [0, 0.7]], [75.65, [0.5, 0], 'io']])} lagrima={ramp(T, 75.9, 76.7)} p={{ cabRot: -6, sq: 0.97, maoE: [-60, 130], maoD: [60, 130], formaE: 'punho', formaD: 'punho' }} /></Camada>
    <Foco x={540} y={800} r={400} o={0.3} /><Vinheta o={0.6} r={0.64} cor="#171434" />
  </Palco>
);
/** 76,88 – 78,67 · o contrato acaba hoje */
export const AcabaHoje: C = ({ T }) => (
  <Palco t={T} cam={{ x: 540, y: 920, z: kf(T, [[76.8, 1.12], [78.7, 1.24, 'lin']]) }}>
    <Praca t={T} moveis={false} k={0.46} arvores={false} desf={4} /><Tinta cor="#2A2060" o={0.3} />
    <Camada><Nando T={T} x={200} y={1700} s={1.0} medalha={1} vira={0.5} expr="triste" olhar={[0.7, 0.2]} p={{ cabRot: 5 }} /><Marina T={T} x={680} y={1660} s={1.16} cracha={1} vira={-0.2} expr={[[0, 'decepcao'], [78.0, 'vergonha']]} olhar={kf2(T, [[76.8, [0, 0.8]], [77.9, [0, 0.8]], [78.15, [-0.8, 0], 'io']])} p={{ maoE: [-30, 110], maoD: [50, 120], cabRot: kf(T, [[76.8, 5], [78.0, 5], [78.3, -4, 'io']]) }} itemE={<Prancheta s={1.0} costas={T > 77.7} />} /></Camada>
    <Vinheta o={0.54} />
  </Palco>
);
/** 78,67 – 80,96 · mas dá pra renovar */
export const Renovar: C = ({ T }) => { const v = ramp(T, 79.22, 79.56, 'back'); return (
  <Palco t={T} cam={{ x: 540, y: 960, z: kf(T, [[78.6, 1.0], [79.2, 1.03], [79.5, 1.08, 'back'], [81, 1.12, 'lin']]) }}>
    <Praca t={T} moveis={false} k={0.3} arvores={false} desf={6} /><Tinta cor="#FF8FB4" o={0.16 * v} /><Foco x={540} y={760} r={640} cor="#FFE9F2" o={0.55 * v} />
    <Camada><Marina T={T} x={540} y={1900 + v * 130} s={1.12} cracha={1} expr={[[0, 'vergonha'], [79.4, 'feliz']]} olhar={[0, 0]} p={{ maoE: kf2(T, [[78.6, [-70, 90]], [79.2, [-70, 110]], [79.5, [-216, -40], 'back']]), maoD: kf2(T, [[78.6, [70, 90]], [79.2, [70, 110]], [79.5, [216, -40], 'back']]) }} />
      <g transform={`translate(540 ${1300 - v * 610}) scale(${Math.max(0.03, Math.abs(Math.cos((1 - v) * Math.PI))) * (0.5 + v * 0.37)} ${0.5 + v * 0.37})`}>{v > 0.5 ? <Renovacao T={T} t0={79.4} /> : <Prancheta w={760} h={1000} costas />}</g></Camada>
    <Vinheta o={0.34} cor="#8A2A5C" />
  </Palco>
); };
/** 80,96 – 81,73 · e quanto custa? */
export const Custa: C = ({ T }) => (
  <Palco t={T} cam={{ x: 540, y: 920, z: kf(T, [[80.9, 1.2], [81.8, 1.3, 'lin']]) }}>
    <Praca t={T} moveis={false} k={0.24} arvores={false} />
    <Camada><Nando T={T} x={540} y={1620} s={1.18} medalha={1} expr={[[0, 'surpresa'], [81.4, 'medo']]} olhar={[0.4, 0]} p={{ maoE: kf2(T, [[80.9, [-120, 190]], [81.2, [-40, 40], 'back']]), maoD: kf2(T, [[80.9, [120, 190]], [81.2, [40, 40], 'back']]), formaE: 'punho', formaD: 'punho' }} /></Camada><Vinheta o={0.42} />
  </Palco>
);
/** 81,73 – 83,0 · JÁ PAGUEI! */
export const JaPaguei: C = ({ T }) => { const e = ramp(T, 81.74, 81.96, 'back'); return (
  <Palco t={T} cam={{ x: 540, y: 960, z: kf(T, [[81.7, 1.0], [82.0, 1.16, 'back'], [83.1, 1.22, 'lin']]) }} tremor={T > 82.2 ? 10 * Math.exp(-4 * (T - 82.2)) : 0}>
    <Raios t={T * 1.6} c1="#FF5FA2" c2="#FF86B9" cy={860} n={18} />
    <Camada><Mae T={T} x={540} y={1720 + (1 - e) * 900} s={1.32} expr={[[0, 'radiante'], [82.2, 'feliz']]} olhar={[0, 0]} p={{ maoD: [218, -90], formaD: 'segura', maoE: [-200, -60 - pulso(T) * 30], formaE: 'punho', sq: 1 + eco(T, 81.96, 3, 5) * 0.1 }} itemD={<Maquininha y={-60} s={1.25} rot={8} sai={ramp(T, 82.1, 82.6, 'out')} />} /></Camada>
    <Riscos T={T} t0={82.24} x={540} y={900} r={440} n={20} cor="#FFF3B0" /><Vinheta o={0.34} />
  </Palco>
); };
/** 83,0 – 84,8 · o abraço */
export const Abraco: C = ({ T }) => { const j = ramp(T, 83.0, 83.42, 'in'), k = mola(T, 83.42, 3.2, 7); return (
  <Palco t={T} cam={{ x: 540, y: kf(T, [[83, 1020], [84.9, 960]]), z: kf(T, [[83, 1.02], [83.42, 1.04], [83.6, 1.24, 'back'], [84.9, 1.32, 'lin']]) }}>
    <Praca t={T} moveis={false} /><Tinta cor="#FF8FB4" o={0.16} /><Foco x={540} y={1050} r={600} cor="#FFF9E3" o={0.6} />
    <Coracoes T={T * 1.4} x={540} y={1300} n={16} r={480} o={ramp(T, 83.42, 83.7)} />
    <Camada><Marina T={T} x={930 - j * 250} y={1700} s={1.1} cracha={1} vira={-0.5} expr="radiante" p={{ maoE: T > 83.4 ? [-150, 40] : [-190, -30], maoD: [40 - 80 * clamp(k), 90], inclina: -6 * clamp(k), sq: 1 + eco(T, 83.44, 4, 5) * 0.08, cabRot: -8 * clamp(k) }} /><Nando T={T} x={150 + j * 250} y={1700} s={1.1} medalha={1} bal={eco(T, 83.44, 2, 2) * 30} vira={0.5} expr="radiante" p={{ maoD: T > 83.4 ? [170, 70] : [190, -30], inclina: 6 * clamp(k), sq: 1 + eco(T, 83.44, 4, 5) * 0.08, cabRot: 8 * clamp(k) }} /></Camada>
    <ConfeteFesta T={T} t0={83.42} n={60} /><Vinheta o={0.3} cor="#8A2A5C" />
  </Palco>
); };
/** 84,8 – 86,33 · a praça comemora; as primeiras-damas largam a estátua */
export const Comemora: C = ({ T }) => { const w = ramp(T, 85.0, 86.3, 'lin'); return (
  <Palco t={T} cam={{ x: 540, y: kf(T, [[84.8, 960], [86.4, 1000]]), z: kf(T, [[84.8, 1.12], [86.4, 1.0, 'out']]) }}>
    <Praca t={T} moveis={false} arvores={false} />
    <Camada prof={0.92}><Estatua T={T} x={540} y={1330} s={0.8} sozinho expr={[[0, 'orgulho'], [85.0, 'desespero']]} />{[[PEDRA1, -1], [PEDRA2, 1]].map(([d, l]: any) => <Personagem key={l} d={d} t={T} x={540 + l * (190 + w * 330)} y={1090 + ramp(T, 85.0, 85.3, 'in') * 330 - Math.abs(Math.sin((T - 85) * 6.15)) * 26} s={0.72} vira={l * 0.7} expr="raiva" p={{ cabRot: -l * 6, inclina: l * 6 * w }} />)}</Camada>
    <Camada>{[[HOM1, 60, 1640, 0.8], [NAM3, 1020, 1640, 0.8]].map(([d, x, y, s]: any, i) => <Personagem key={i} d={d} t={T} x={x} y={y} s={s} expr={i ? 'radiante' : 'vergonha'} p={danca(T, i * 0.4)} />)}
      <Prefeito T={T} x={250} y={1800} s={0.92} expr="triste" olhar={[0.6, 0]} p={{ ...danca(T, 0.2, 0.4), maoE: [-34, 40], maoD: [34, 40], formaE: 'aberta', formaD: 'aberta' }} /><Personagem d={NAM2} t={T} x={840} y={1800} s={0.92} expr="radiante" p={{ ...danca(T, 0.6), maoE: [-170, -150], maoD: [170, -150], formaE: 'aberta', formaD: 'aberta' }} /><Personagem d={HOM2} t={T} x={540} y={1890} s={0.9} vista="costas" p={{ maoE: [-160, -160 - pulso(T) * 40], maoD: [160, -160 - pulso(T) * 40], formaE: 'aberta', formaD: 'aberta' }} /></Camada>
    <ConfeteFesta T={T} t0={83.42} n={80} /><Vinheta o={0.32} />
  </Palco>
); };
/** 86,33 – 91,4 · banco ao pôr do sol: "tá no contrato" */
export const Final: C = ({ T }) => { const m = mola(T, 90.06, 3.4, 8), ct = ramp(T, 89.16, 89.46, 'back'); return (
  <Palco t={T} cam={{ x: kf(T, [[86.3, 540], [88.1, 540], [88.35, 470, 'back'], [89.1, 470], [89.36, 540, 'back']]), y: kf(T, [[86.3, 960], [88.1, 1000], [88.35, 1010, 'back']]), z: kf(T, [[86.3, 0.98], [88.1, 1.06, 'lin'], [88.35, 1.26, 'back'], [89.1, 1.28], [89.36, 1.08, 'back'], [91.4, 1.12, 'lin']]) }}>
    <Praca t={T} moveis={false} k={0.3} /><Tinta cor="#FF7A3D" o={0.27} /><Foco x={540} y={820} r={760} cor="#FFD98A" o={0.42} />
    <Camada prof={0.92}>{[[HOM3, 60, 0], [NAM1, -60, 0], [MEDICO, 1010, 1]].map(([d, x, i]: any, k) => <Personagem key={k} d={d} t={T} x={x} y={1500} s={0.6} vira={i ? -0.4 : 0.4} expr={i ? 'desconfianca' : 'feliz'} />)}</Camada>
    <Coracoes T={T} x={540} y={1120} n={8} r={420} />
    <Camada><path d="M200 1500 V1760 M880 1500 V1760" {...S} strokeWidth={34} /><rect x={120} y={1180} width={840} height={64} rx={20} fill="#C97F4A" {...S} strokeWidth={9} /><rect x={120} y={1270} width={840} height={64} rx={20} fill="#C97F4A" {...S} strokeWidth={9} />
      <clipPath id="atrasBanco"><rect x={-200} y={-400} width={1500} height={1870} /></clipPath>{T > 89.95 && <g clipPath="url(#atrasBanco)"><g transform={`translate(0 ${(1 - m) * 560})`}><Mae T={T} x={548} y={1330} s={0.92} expr="radiante" fala={0} p={{ maoE: [-150, -120], maoD: [150, -120], formaE: 'joinha', formaD: 'joinha', cabRot: osc(T, 0.98, 5) }} /></g></g>}
      <Marina T={T} x={790} y={1660} s={1.0} cracha={1} vira={-0.35} expr={[[0, 'feliz'], [89.3, 'orgulho'], [90.2, 'surpresa']]} olhar={T > 90.15 ? [-0.6, -0.5] : [-0.6, 0]} p={{ inclina: -5, cabRot: -7, maoE: [-110, 150] }} />
      <Nando T={T} conta x={290} y={1660} s={1.02} medalha={1} bal={osc(T, 0.49, 4)} vira={kf(T, [[86.3, 0.4], [88.0, 0.4], [88.2, 0, 'back'], [90.12, 0], [90.3, 0.5, 'back']])} expr={[[0, 'feliz'], [88.15, 'orgulho'], [89.2, 'radiante'], [90.15, 'susto']]} olhar={T > 90.12 ? [0.8, -0.4] : T > 88 ? [0, 0] : [0.6, 0]} p={{ cabRot: kf(T, [[86.3, 6], [88.0, 6], [88.25, -4, 'back']]), maoD: [120, 160], maoE: kf2(T, [[86.3, [-120, 190]], [89.14, [-120, 190]], [89.42, [-70, 30], 'back']]) }} />
      <rect x={100} y={1450} width={880} height={70} rx={22} fill="#D9935A" {...S} strokeWidth={9} />
      {ct > 0.01 && <g transform={`translate(292 ${1650 - ct * 278}) rotate(${-6 + eco(T, 89.42, 2.4, 4) * 5}) scale(${ct * 0.86})`}><rect x={-200} y={-140} width={400} height={270} rx={14} fill="#FFFDF2" {...S} strokeWidth={9} /><Txt y={-78} tam={46}>CONTRATO</Txt><path d="M-160 -52 H160" stroke="#C9C4E0" strokeWidth={7} /><Txt y={14} tam={50} cor="#F0483E">pra sempre*</Txt><Txt y={82} tam={27} peso={800}>*sogra inclusa</Txt></g>}</Camada>
    <Vinheta o={0.42} cor="#5A1F3E" />
  </Palco>
); };
