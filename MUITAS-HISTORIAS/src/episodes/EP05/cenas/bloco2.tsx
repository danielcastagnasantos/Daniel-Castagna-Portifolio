import React from 'react';
import { Camada, Palco } from '../../../camera/Camera';
import { clamp, eco, kf, kf2, mola, osc, ramp } from '../../../animations/anim';
import { Personagem } from '../../../characters/Personagem';
import { BARBEIRO, FLORISTA, HOM1, HOM2, HOM3, MEDICO, NAM1, NAM2 } from '../../../config/personagens';
import { Etiqueta, Foco, Poof, Tinta, Vinheta } from '../../../effects/Efeitos';
import { Palanque, Restaurante } from '../../../environments/Fidelia';
import { Praca } from '../../../environments/Praca';
import { Txt } from '../../../props/Festa';
import { Caneta, Coracoes, Cronometro, MedalhaOuro, Prancheta, Rosa } from '../../../props/Fidelia';
import { fala, pulso } from '../voz';
import { C, ConfeteFesta, danca, Marina, Nando, Padeiro, Prefeito, Riscos, S } from './comum';
const Banco: React.FC = () => <g><path d="M200 1500 V1760 M880 1500 V1760" {...S} strokeWidth={34} /><rect x={120} y={1180} width={840} height={64} rx={20} fill="#C97F4A" {...S} strokeWidth={9} /><rect x={120} y={1270} width={840} height={64} rx={20} fill="#C97F4A" {...S} strokeWidth={9} /></g>;
const BancoFrente: React.FC = () => <rect x={100} y={1450} width={880} height={70} rx={22} fill="#D9935A" {...S} strokeWidth={9} />;
/** 22,98 – 24,52 · dois anos de namoro */
export const DoisAnos: C = ({ T }) => (
  <Palco t={T} cam={{ x: 540, y: kf(T, [[22.9, 1020], [24.6, 990]]), z: kf(T, [[22.9, 1.0], [23.4, 1.06, 'back'], [24.6, 1.12, 'lin']]) }}>
    <Praca t={T} moveis={false} />
    <Coracoes T={T} x={540} y={1150} n={9} r={420} />
    <Camada><Banco /><Nando T={T} x={350} y={1660} s={1.02} vira={0.45} expr="radiante" p={{ ...danca(T, 0.1), inclina: 7, cabRot: 10, maoD: [170, 60] }} /><Marina T={T} x={730} y={1660} s={1.02} vira={-0.2} expr={[[0, 'feliz'], [23.75, 'neutro']]} olhar={kf2(T, [[22.9, [-0.7, 0]], [23.7, [-0.7, 0]], [23.85, [0.4, 0.9], 'out']])} p={{ maoD: [70, 100], cabRot: kf(T, [[23.7, -4], [23.9, 6, 'back']]), maoE: [-120, 180] }} itemD={<Cronometro t={T} y={-50} />} /><BancoFrente /></Camada>
    <Etiqueta txt="2 ANOS" x={540} y={430} t={T} t0={23.12} tam={104} rot={-4} />
    <Vinheta o={0.3} />
  </Palco>
);
/** 24,52 – 26,05 · a prancheta, por cima do ombro */
export const Anota: C = ({ T }) => { const L = [[24.62, 'Disse que me ama.', 24.98], [25.2, 'Disse de novo.', 25.56]] as [number, string, number][]; const esc = T < 25.2 ? clamp((T - 24.62) / 0.34) : clamp((T - 25.2) / 0.32), li = T < 25.2 ? 0 : 1; return (
  <Palco t={T} cam={{ x: 540, y: 960, z: kf(T, [[24.5, 1.0], [26.1, 1.08, 'lin']]) }}>
    <Praca t={T} moveis={false} desf={7} />
    <Camada prof={0.9}><Nando T={T} x={540} y={1010} s={0.98} expr="radiante" p={{ ...danca(T), maoE: [-190, -10], maoD: [190, -10], formaE: 'aberta', formaD: 'aberta' }} /></Camada>
    <Camada prof={1.05}><g transform={`translate(540 1130) rotate(${-3 + osc(T, 0.5, 0.8)})`}><Prancheta w={860} h={1000} linhas={0}><g><Txt y={-360} tam={62} cor="#5C5487">NANDO · 2º ANO</Txt><path d="M-360 -324 H360" stroke="#C9C4E0" strokeWidth={8} />{L.map(([t0, txt, t1], i) => { const n = Math.floor(clamp((T - t0) / 0.34) * txt.length); return <g key={i} transform={`translate(-360 ${-216 + i * 156})`}><rect y={-52} width={70} height={70} rx={12} fill="#fff" {...S} /><Txt x={98} y={10} tam={62} meio={false}>{txt.slice(0, n)}</Txt>{T > t1 && <path d="M12 -20 L30 2 L66 -56" fill="none" stroke="#2F9E4F" strokeWidth={17} strokeLinecap="round" strokeLinejoin="round" transform={`scale(${mola(T, t1, 4, 10)})`} />}</g>; })}</g></Prancheta><Caneta x={-240 + esc * 520} y={-216 + li * 156 + osc(T, 11, 8)} rot={28} s={1.35} /></g></Camada>
    <Vinheta o={0.34} />
  </Palco>
); };
/** 26,05 – 27,58 · eu achava romântico */
export const Romantico: C = ({ T }) => (
  <Palco t={T} cam={{ x: kf(T, [[26, 420], [27.6, 440]]), y: 1000, z: kf(T, [[26, 1.2], [27.6, 1.32, 'lin']]) }}>
    <Praca t={T} moveis={false} /><Tinta cor="#FF8FB4" o={0.2} />
    <Coracoes T={T} x={380} y={960} n={9} r={300} />
    <Camada><Marina T={T} x={790} y={1640} s={0.98} vira={-0.45} expr="foco" olhar={[-0.4, 0.8]} p={{ maoE: [-90, 90], maoD: [20 + osc(T, 5, 10), 96 + osc(T, 7, 5)], cotD: 0.7, cabRot: osc(T, 0.98, 2) }} itemE={<Prancheta s={1.05} y={-10} />} itemD={<Caneta y={-6} rot={24} />} /><Nando T={T} x={360} y={1720} s={1.16} vira={0.25} expr={[[0, 'feliz'], [26.7, 'radiante']]} olhar={[0.7, 0]} p={{ maoE: [-46, 26], maoD: [46, 26], formaE: 'punho', formaD: 'punho', cotE: 0.8, cotD: 0.8, inclina: osc(T, 0.489, 4), cabRot: 9 + osc(T, 0.489, 5), sq: 1 - pulso(T) * 0.03 }} /></Camada>
    <Vinheta o={0.3} cor="#8A2A5C" />
  </Palco>
);
const MesaJantar: React.FC<{ T: number }> = ({ T }) => <g transform="translate(540 1400)"><path d="M-330 0 H330 L360 520 H-360 Z" fill="#F7EFE4" {...S} strokeWidth={9} /><ellipse rx={344} ry={54} fill="#fff" {...S} strokeWidth={9} /><path d="M-300 40 L-320 500 M-120 58 L-124 510 M80 60 L90 510 M260 44 L286 504" stroke={'#D9C7B4'} strokeWidth={9} /><g transform="translate(0 -14)"><rect x={-13} y={-120} width={26} height={120} fill="#FFFDF6" {...S} strokeWidth={6} /><path d={`M0 ${-184 + osc(T, 5, 5)} Q22 -146 0 -128 Q-22 -146 0 ${-184 + osc(T, 5, 5)} Z`} fill="#FFD93B" {...S} strokeWidth={5} /></g><ellipse cx={210} cy={-4} rx={86} ry={20} fill="#fff" {...S} /><ellipse cx={-210} cy={-4} rx={86} ry={20} fill="#fff" {...S} /></g>;
/** 27,58 – 30,14 · toda sexta: o par troca, ela é a mesma */
export const TodaSexta: C = ({ T }) => { const q = T < 29.1 ? 0 : T < 29.62 ? 1 : 2, t0 = [27.6, 29.12, 29.63][q]; const pop = 1 - mola(T, t0, 3.2, 9); const pose = { sq: 1 + eco(T, t0, 3.4, 6) * 0.1 }; return (
  <Palco t={T} cam={{ x: kf(T, [[27.5, 520], [29.1, 560]]), y: 980, z: kf(T, [[27.5, 1.02], [29.1, 1.1, 'lin'], [30.2, 1.16, 'lin']]) }}>
    <Restaurante t={T} />
    <Camada>
      <Marina T={T} x={270} y={1720} s={1.06} vira={0.4} expr={[[0, 'orgulho'], [28.4, 'foco'], [29.12, 'orgulho'], [29.4, 'foco'], [29.63, 'orgulho'], [29.95, 'foco']]} olhar={[0.7, 0.2]} p={{ maoE: [-30, 110], maoD: [70 + osc(T, 5, 8), 110 + osc(T, 7, 6)], cotD: 0.6 }} itemE={<Prancheta s={0.9} />} itemD={<Caneta rot={-20} y={-4} />} />
      <g transform={`translate(0 ${pop * 260})`}>
        {q === 0 && <Padeiro T={T} x={810} y={1720} s={1.02} vira={-0.4} expr="orgulho" olhar={[-0.7, 0]} p={{ ...pose, maoE: kf2(T, [[27.6, [-60, 60]], [28.6, [-46, -40]], [28.8, [-200, 10], 'back']]), formaE: 'aberta', cotE: 0.7 }} />}
        {q === 1 && <Personagem d={BARBEIRO} t={T} x={810} y={1720} s={1.04} vira={-0.4} expr="maldade" olhar={[-0.7, 0]} p={{ ...pose, maoD: [96, -190], naFrente: true, cotD: -0.5 }} />}
        {q === 2 && <Personagem d={MEDICO} t={T} x={810} y={1720} s={1.04} vira={-0.4} expr="feliz" olhar={[-0.7, 0]} p={{ ...pose, maoE: [-210, 40] }} itemE={<Rosa y={-20} s={1.1} rot={-14} />} />}
      </g>
      <Coracoes T={T} x={860} y={900} n={5} r={120} />
    </Camada>
    <Foco x={540} y={1240} r={620} cor="#FFD98A" o={0.32} /><Camada><MesaJantar T={T} /></Camada>
    <Poof x={810} y={1150} p={clamp((T - 29.1) / 0.32)} s={T > 29.1 && T < 29.42 ? 1.5 : 0} /><Poof x={810} y={1150} p={clamp((T - 29.61) / 0.32)} s={T > 29.61 && T < 29.93 ? 1.5 : 0} />
    <Etiqueta txt="SEXTA" x={270} y={450} t={T} t0={27.75} tam={80} rot={-6} /><Vinheta o={0.5} />
  </Palco>
); };
/** 30,14 – 31,67 · a trabalho, né? — ele do lado de fora do vidro */
export const ATrabalho: C = ({ T }) => (
  <Palco t={T} cam={{ x: 540, y: 960, z: kf(T, [[30.1, 1.0], [30.8, 1.04, 'lin'], [31.0, 1.16, 'back'], [31.7, 1.2, 'lin']]) }}>
    <Camada prof={0.7}><rect x={-600} y={-600} width={2400} height={3200} fill="#1B1840" />{[[120, 240], [330, 130], [610, 210], [860, 120], [980, 330]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={7} fill="#fff" opacity={0.6 + osc(T, 0.7, 0.4, i * 0.2)} />)}<rect x={-600} y={1180} width={2400} height={900} fill="#2B2658" /></Camada>
    <Camada><Nando T={T} x={540} y={1600} s={1.24} conta={false} fala={fala(T, 'n')} expr={[[0, 'feliz'], [30.92, 'confusao'], [31.35, 'feliz']]} olhar={kf2(T, [[30.1, [-0.7, 0.3]], [30.8, [-0.7, 0.3]], [30.95, [0, 0], 'out']])} p={{ maoE: [-196, 30], formaE: 'aberta', rotE: -90, maoD: [200 + osc(T, 1.96, 30), -60], formaD: 'aberta', rotD: -84 + osc(T, 1.96, 16), cotD: 0.4, cabRot: kf(T, [[30.8, 0], [31.0, 9, 'back']]) }} /></Camada>
    <Camada prof={1.1}><rect x={-300} y={-300} width={1700} height={2600} fill="#9BDCFA" opacity={0.1} /><path d="M140 1500 L640 260 H800 L300 1500 Z M760 1500 L1000 880 V1100 L850 1500 Z" fill="#fff" opacity={0.13} /><path d="M-300 -300 H1400 V2400 H-300 Z M70 170 V1440 H1010 V170 Z" fillRule="evenodd" fill="#5B2447" {...S} strokeWidth={12} /><path d="M540 170 V430 M70 430 H1010" {...S} strokeWidth={20} /><path d="M540 170 V430 M70 430 H1010" stroke="#8A5230" strokeWidth={9} /></Camada>
    <Camada prof={1.25}><g opacity={0.96}><Marina T={T} vista="costas" x={170} y={2230} s={1.24} p={{ inclina: 2 }} cracha={0} peito={<g />} /><Personagem d={MEDICO} t={T} vista="costas" x={930} y={2230} s={1.22} p={{ inclina: -3 }} /></g></Camada>
    <Vinheta o={0.52} />
  </Palco>
);
/** Plateia de costas, em primeiro plano. */
export const Plateia: React.FC<{ T: number; y?: number; festa?: number }> = ({ T, y = 1960, festa = 1 }) => <g>{([[HOM1, -20], [NAM2, 190], [HOM2, 420], [FLORISTA, 650], [HOM3, 870], [NAM1, 1090]] as const).map(([d, x], i) => <Personagem key={i} d={d} t={T} vista="costas" x={x} y={y + (i % 2) * 34 - pulso(T + (i % 2) * 0.25) * 26 * festa} s={0.86} sombra={false} p={{ maoE: festa > 0.5 && i % 2 ? [-150, -190] : undefined, maoD: festa > 0.5 && i % 3 === 0 ? [150, -190] : undefined, formaE: 'aberta', formaD: 'aberta' }} />)}</g>;
/** 31,67 – 33,71 · a cerimônia */
export const Cerimonia: C = ({ T }) => (
  <Palco t={T} cam={{ x: 540, y: kf(T, [[31.6, 640], [32.5, 940, 'out'], [33.8, 960]]), z: kf(T, [[31.6, 1.2], [32.5, 1.0, 'out'], [33.8, 1.08, 'lin']]) }}>
    <Praca t={T} moveis={false} k={0.12} arvores={false} />
    <Camada><Palanque t={T} /><Prefeito T={T} x={400} y={1486} s={0.8} vira={0.4} expr="orgulho" olhar={[0.7, 0]} p={{ ...danca(T, 0.2), maoD: kf2(T, [[31.6, [120, 170]], [32.6, [120, 170]], [32.85, [210, -20], 'back']]) }} itemD={<MedalhaOuro y={90} s={0.8} bal={osc(T, 1, 10)} />} /><Nando T={T} x={720} y={1486} s={0.8} vira={-0.3} expr={[[0, 'surpresa'], [32.8, 'radiante']]} olhar={[-0.5, 0]} p={{ ...danca(T, 0.6), maoE: [-46, 26], maoD: [46, 26], formaE: 'punho', formaD: 'punho', cotE: 0.8, cotD: 0.8 }} /></Camada>
    <Camada prof={1.15}><Plateia T={T} y={2060} /></Camada><Vinheta o={0.34} />
  </Palco>
);
/** 33,71 – 36,77 · ao único homem fiel */
export const UnicoFiel: C = ({ T }) => (
  <Palco t={T} cam={{ x: kf(T, [[33.7, 470], [34.7, 480], [34.95, 600, 'back'], [36.8, 610]]), y: kf(T, [[33.7, 900], [36.8, 880]]), z: kf(T, [[33.7, 1.14], [34.7, 1.2, 'lin'], [34.95, 1.08, 'back'], [36.8, 1.18, 'lin']]) }}>
    <Praca t={T} moveis={false} k={0.16} arvores={false} />
    <Camada><g transform="translate(0 -60)"><Palanque t={T} /></g>
      <Nando T={T} x={890} y={1450} s={0.98} medalha={T > 35.4 ? mola(T, 35.4, 3, 8) : 0} bal={eco(T, 35.5, 1.6, 2.4) * 26} vira={-0.35} expr={[[0, 'feliz'], [35.0, 'vergonha'], [36.1, 'radiante']]} olhar={[-0.6, 0]} p={{ ...danca(T, 0.4), maoE: [-110, 190] }} />
      <Prefeito T={T} x={400} y={1460} s={1.06} vira={0.15} expr={[[0, 'orgulho'], [34.7, 'desconfianca'], [35.35, 'orgulho'], [36.0, 'feliz']]} olhar={kf2(T, [[33.7, [0, 0]], [34.7, [0, 0]], [34.86, [0.9, 0], 'out'], [35.3, [0, 0], 'out']])} p={{ maoD: kf2(T, [[33.7, [150, 60]], [34.05, [190, -120], 'back'], [34.6, [190, -110]], [34.86, [250, 40], 'back'], [35.4, [250, 40]], [36.0, [230, -140], 'back']]), formaD: 'aberta', maoE: [-150, 60], inclina: osc(T, 0.98, 1.6) }} /><g transform="translate(-140 -20)"><Palanque t={T} parte="pulpito" /></g></Camada>
    <ConfeteFesta T={T} t0={36.05} n={44} /><Vinheta o={0.36} />
  </Palco>
);
/** 36,77 – 39,59 · eu dedico à minha namorada… MARINA! */
export const Dedico: C = ({ T }) => { const g = T > 39.0; return (
  <Palco t={T} cam={{ x: 540, y: kf(T, [[36.7, 900], [38.9, 860, 'lin'], [39.1, 830, 'back']]), z: kf(T, [[36.7, 1.1], [38.85, 1.3, 'lin'], [39.08, 1.04, 'back'], [39.7, 1.08, 'lin']]) }} tremor={g ? 10 * Math.exp(-6 * (T - 39.0)) : 0}>
    <Praca t={T} moveis={false} k={0.2} arvores={false} />
    <Camada><g transform="translate(0 -60)"><Palanque t={T} /></g>
      <Coracoes T={T} x={540} y={900} n={8} r={440} />
      <Prefeito T={T} x={150} y={1450} s={0.86} vira={0.5} expr={[[0, 'orgulho'], [39.35, 'susto']]} olhar={[0.8, 0]} p={{ ...danca(T, 0.3, g ? 0 : 1) }} />
      <Nando T={T} x={590} y={1500} s={1.12} medalha={1} bal={osc(T, 0.98, 5) + eco(T, 39.0, 2, 3) * 30} expr={[[0, 'feliz'], [37.9, 'orgulho'], [38.95, 'radiante']]} olhar={[0, 0]} p={{ maoE: kf2(T, [[36.7, [-130, 130]], [38.8, [-70, 90], 'io'], [39.04, [-226, -170], 'back']]), maoD: kf2(T, [[36.7, [80, 60]], [38.8, [60, 80]], [39.04, [226, -170], 'back']]), formaE: g ? 'aberta' : 'relax', formaD: g ? 'aberta' : 'relax', sq: 1 + eco(T, 39.02, 3, 5) * 0.1 }} /><g transform="translate(-20 60)"><Palanque t={T} parte="pulpito" x={330} /></g></Camada>
    <Riscos T={T} t0={39.03} x={590} y={820} r={350} n={18} cor="#FFD93B" /><Vinheta o={0.38} />
  </Palco>
); };
/** 39,59 – 40,1 · todo mundo para de bater palma */
export const Congelou: C = ({ T }) => { const g = 39.75; const e = T > g ? 'medo' : 'feliz'; return (
  <Palco t={T} cam={{ x: 540, y: 1000, z: kf(T, [[39.5, 1.04], [g, 1.04], [g + 0.14, 1.16, 'back']]) }}>
    <Praca t={T} moveis={false} k={0.26} arvores={false} /><Tinta cor="#171434" o={T > g ? 0.26 : 0.05} />
    <Camada prof={0.92}><Personagem d={HOM1} t={T} x={130} y={1560} s={0.86} expr={e} semPisca p={{ maoE: [-30, 40], maoD: [30, 40], formaE: 'aberta', formaD: 'aberta' }} /><Personagem d={MEDICO} t={T} x={950} y={1560} s={0.86} expr={e} semPisca p={{ maoE: [-30, 40], maoD: [30, 40], formaE: 'aberta', formaD: 'aberta' }} /></Camada>
    <Camada><Padeiro T={T} x={360} y={1740} s={1} expr={e} semPisca p={{ maoE: [-34, 40], maoD: [34, 40], formaE: 'aberta', formaD: 'aberta' }} /><Personagem d={BARBEIRO} t={T} x={740} y={1740} s={1} expr={e} semPisca p={{ maoE: [-34, 40], maoD: [34, 40], formaE: 'aberta', formaD: 'aberta' }} /></Camada><Vinheta o={0.46} />
  </Palco>
); };
/** 40,1 – 42,4 · "Marina… da prancheta?" */
export const DaPrancheta: C = ({ T }) => (
  <Palco t={T} cam={{ x: kf(T, [[40, 470], [42.5, 490]]), y: kf(T, [[40, 840], [42.5, 850]]), z: kf(T, [[40, 1.34], [42.5, 1.56, 'lin']]) }}>
    <Praca t={T} moveis={false} k={0.36} arvores={false} desf={4} /><Tinta cor="#171434" o={0.26} />
    <Camada><Nando T={T} x={880} y={1480} s={0.9} medalha={1} vira={-0.4} expr={[[0, 'radiante'], [41.0, 'feliz']]} olhar={[-0.7, 0]} p={{ maoE: [-120, 180] }} />
      <Prefeito T={T} x={430} y={1540} s={1.24} vira={0.1} expr={[[0, 'medo'], [41.3, 'vergonha']]} olhar={kf2(T, [[40, [0, 0]], [40.8, [0, 0]], [40.95, [-0.8, 0.1], 'out'], [41.25, [-0.8, 0.1]], [41.4, [0.8, 0], 'out']])} p={{ maoD: kf2(T, [[40, [150, 170]], [40.9, [150, 170]], [41.15, [70, 34], 'back']]), formaD: 'punho', cotD: 0.8, maoE: [-150, 200], cabRot: osc(T, 0.5, 2) }} tremor={0.35} /></Camada>
    <Foco x={450} y={760} r={420} o={0.3} /><Vinheta o={0.6} r={0.66} />
  </Palco>
);
/** 42,4 – 43,42 · "É…" */
export const Ehh: C = ({ T }) => (
  <Palco t={T} cam={{ x: 540, y: 900, z: kf(T, [[42.4, 1.3], [43.5, 1.42, 'lin']]) }}>
    <Praca t={T} moveis={false} k={0.46} arvores={false} desf={5} /><Tinta cor="#171434" o={0.36} />
    <Camada><Nando T={T} x={540} y={1560} s={1.2} medalha={1} expr={[[0, 'feliz'], [42.6, 'confusao'], [43.1, 'desconfianca']]} olhar={kf2(T, [[42.4, [-0.7, 0]], [42.95, [-0.7, 0]], [43.1, [0, 0], 'out']])} p={{ cabRot: kf(T, [[42.4, 0], [42.8, 8, 'back']]) }} /></Camada>
    <Foco x={540} y={800} r={380} o={0.32} /><Vinheta o={0.66} r={0.62} />
  </Palco>
);
