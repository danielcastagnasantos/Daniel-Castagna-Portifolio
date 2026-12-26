import React from 'react';
import { eco, kf, kf2, mix, mola, osc, ramp } from '../../../animations/anim';
import { Camada, Palco } from '../../../camera/Camera';
import { Personagem } from '../../../characters/Personagem';
import { BRUNO, CHEFE, CLI1, CLI2, Def, JOAQUIM, LIA, PASTEL, TEO } from '../../../config/personagens';
import { COR } from '../../../config/tema';
import { Confete, Foco, Onomatopeia, Raios, Tinta, Vinheta } from '../../../effects/Efeitos';
import { SalaVo } from '../../../environments/CasaVo';
import { Ceu, Predios } from '../../../environments/Cidade';
import { Praca } from '../../../environments/Praca';
import { CaixaDomino, Coelho, Colchao, Fita, Data, Digital, Filmando, flash, Lupa, PastelP, Alface, Torre } from '../../../props/Data';
import { Txt } from '../../../props/Festa';
import { Foice } from '../../../props/Zeca';
import { b, fala, pal, pulso } from '../voz';
import { DataVoce } from './bloco1';
import { Armado, C, Cida, danca, Juca, Morte, Rolinho, S, SalaFofa, Vito } from './comum';
/** Lente com a letra miúda ampliada. */
const Lente: React.FC<{ x: number; y: number; r: number; txt: string; cor: string; corTxt: string; tam: number; rot?: number }> = ({ x, y, r, txt, cor, corTxt, tam, rot = 0 }) => { const id = `ln${Math.round(r)}${txt.length}`; return <g transform={`translate(${x} ${y}) rotate(${rot})`}><clipPath id={id}><circle r={r} /></clipPath><g clipPath={`url(#${id})`} transform={`rotate(${-rot})`}><rect x={-r} y={-r} width={2 * r} height={2 * r} fill={cor} /><Txt y={tam * 0.32} tam={tam} cor={corTxt} borda={corTxt === '#fff' ? COR.linha : undefined}>{txt}</Txt></g><Lupa r={r} vidro={0.08} /></g>; };
export const LetraMiuda: C = ({ T }) => { const v = pal(32, 1), q = ramp(T, v - 0.32, v - 0.02, 'out'); return (
  <Palco t={T} cam={{ x: 540, y: 960, z: kf(T, [[b(145.7), 1], [v - 0.1, 1.08], [v + 0.14, 1.14, 'back'], [b(150.3), 1.16]]) }}>
    <SalaFofa T={T} porta={false} cortina={false} relogio={false} luz={0.62} /><Foco x={540} y={800} r={640} cor="#FF8A7A" o={0.5} />
    <Camada><Rolinho T={T} x={540} y={2330} s={1.5} semPisca expr="confusao" olhar={[0, -0.95]} /><Data x={540} y={1000} t={T} txt="HOJE" letra="de rir" cor="hoje" s={2.9} flut={0.4} />
      <Lente x={mix(1330, 545, q) + osc(T, 0.5, 8)} y={mix(1300, 850, q)} r={300} txt="de rir" cor="#F0483E" corTxt="#fff" tam={190} rot={-24} /></Camada><Vinheta o={0.6} />
  </Palco>); };
/** o que o Juca vê: a armadura, de baixo para cima */
export const Armadura: C = ({ T }) => (
  <Palco t={T} cam={{ x: 540, y: kf(T, [[b(150.3), 1500], [b(150.6), 1480], [b(151.7), 900, 'io'], [b(152.4), 880]]), z: 1.44 }}>
    <SalaFofa T={T} hora="23:59" porta={false} relogio={false} luz={0.16} /><Foco x={540} y={1050} r={660} o={0.5} />
    <Camada><Armado T={T} x={540} y={1840} s={1.34} semPisca expr="confusao" olhar={[-0.5, -0.8]} p={{ maoE: [-190, 90], maoD: [190, 40], cotE: 0.7, cabRot: 5 }} itemD={<Lupa r={62} y={-128} />} /></Camada><Vinheta o={0.4} />
  </Palco>);
export const RiA: C = ({ T }) => (
  <Palco t={T} tremor={T > b(153) ? 5 : 1} cam={{ x: 540, y: 960, z: kf(T, [[b(152.4), 1], [b(153), 1.06], [b(153.3), 1.24, 'back'], [b(156.4), 1.34]]) }}>
    <SalaFofa T={T} porta={false} cortina={false} relogio={false} luz={0.14} />{T > b(153) && <Raios t={T} c1="#FFD93B" c2="#FFC22E" cx={540} cy={880} vel={0.14} />}<Foco x={540} y={880} r={620} o={0.45} />
    <Camada><Rolinho T={T} x={540} y={1850} s={1.42} semPisca lagrima={1} estoura={ramp(T, b(153), b(158), 'lin') * 0.5} expr={[[0, 'surpresa'], [b(153), 'radiante']]} olhar={[T < b(153) ? -0.4 : 0, 0]} p={{ inclina: T > b(153) ? osc(T, 3.9, 6) : 0, sq: T > b(153) ? 1 + osc(T, 7.8, 0.03) : 0.98, cabRot: T > b(153) ? -8 + osc(T, 3.9, 6) : 0 }} />
      {[0, 1, 2, 3, 4, 5].map((i) => <Onomatopeia key={i} txt="HA!" x={[290, 795, 295, 790, 290, 795][i]} y={[600, 550, 660, 640, 520, 500][i]} t={T} t0={b(153.2 + i * 0.5)} dur={0.55} tam={124} rot={i % 2 ? 12 : -12} cor="#fff" />)}</Camada><Vinheta o={0.3} />
  </Palco>);
export const RiB: C = ({ T }) => { const m = pal(33, 2), r = T < m ? osc(T, 0.98, 22) : mix(osc(T, 0.98, 22), 0, 1), hora = T > m + 0.1; return (
  <Palco t={T} tremor={T > m ? 12 * Math.exp(-(T - m) * 3) : 3} cam={{ x: 540, y: kf(T, [[b(156.4), 1080], [m, 1060], [m + 0.2, 960, 'out']]), z: kf(T, [[b(156.4), 1.16], [m - 0.05, 1.1], [m + 0.15, 1, 'back']]) }}>
    <SalaFofa T={T} hora={hora ? '00:00' : '23:59'} porta={false} luz={0.1} /><Foco x={540} y={1200} r={640} o={0.45} />
    <Camada><Armado T={T} x={880} y={1640} s={0.86} vira={-0.3} semPisca expr={[[0, 'susto'], [m + 0.2, 'surpresa']]} olhar={[-0.7, 0.7]} p={{ maoE: [-150, -30], maoD: [150, -30], formaE: 'aberta', formaD: 'aberta' }} />
      <Morte T={T} x={190} y={1620} s={0.88} expr="neutro" olhar={[0.7, 0.6]} p={{ maoE: [-240, 100], maoD: [210, 170] }} itemE={<Foice s={0.8} />} />
      <Rolinho T={T} x={520} y={1840 - Math.abs(osc(T, 3.9, 14))} s={1.08} rot={T > m ? kf(T, [[m, osc(m, 0.98, 22)], [m + 0.25, -8, 'back']]) : r} semPisca lagrima={1} estoura={0.4 + 0.6 * ramp(T, b(156.4), m + 0.1, 'lin')} expr={[[0, 'radiante'], [m, 'susto'], [m + 0.3, 'radiante']]} p={{ cabRot: osc(T, 3.9, 8), peE: [-50, -30 + osc(T, 5, 30), 10], peD: [50, -30 + osc(T, 5, 30, 0.5), -10] }} />
      {T < m + 0.18 && <Data x={520} y={990} t={T} txt="HOJE" letra="de rir" cor="hoje" s={1.2} risca={m} />}
      {[0, 1, 2, 3, 4].map((i) => <Onomatopeia key={i} txt="ploc!" x={[330, 760, 260, 800, 540][i]} y={[1190, 1130, 1010, 980, 880][i]} t={T} t0={b(156.6 + i * 0.5)} dur={0.4} tam={78} cor="#CFEFFF" />)}
      {T > m + 0.18 && Array.from({ length: 14 }, (_, i) => { const u = T - m - 0.18, a = i * 0.449; return <rect key={i} x={-26} y={-16} width={52} height={32} rx={8} fill={i % 3 ? '#F0483E' : '#fff'} {...S} strokeWidth={5} transform={`translate(${520 + Math.cos(a) * 620 * u} ${900 + Math.sin(a) * 420 * u + 900 * u * u}) rotate(${u * 500 + i * 40})`} />; })}</Camada><Vinheta o={0.4} />
  </Palco>); };
/** "Things just really aren't that bad" */
export const TaTudoBem: C = ({ T }) => { const P = pulso(T), k = Math.floor(T / b(1)) % 2 ? 1 : -1; return (
  <Palco t={T} tremor={2 * P} cam={{ x: kf(T, [[b(160.7), 540], [b(164.3), 540], [b(164.31), 470, 'lin'], [b(168), 610]]), y: T < b(164.3) ? 980 : 1040, z: (T < b(164.3) ? kf(T, [[b(160.7), 1.24], [b(161.5), 1.02, 'out'], [b(164.3), 1.08]]) : kf(T, [[b(164.3), 1.36], [b(168), 1.26]])) + 0.02 * P }}>
    <SalaFofa T={T} hora="00:00" porta={false} luz={0} /><Tinta cor={['#7A3FF2', '#FF5FA2', '#3FC1C9', '#FFC933'][Math.floor(T / b(1)) % 4]} o={0.2} /><Foco x={540} y={1050} r={680} o={0.5} />
    <Camada><Morte T={T} x={185} y={1640} s={0.98} expr="orgulho" semPisca olhar={[0.4, 0]} p={{ ...danca(T, 0.2, 1.6), maoE: [-250, 60 + k * 50 * P], maoD: [250, 60 - k * 50 * P] }} itemD={<CaixaDomino s={0.66} y={-20} />} />
      <Armado T={T} x={885} y={1690} s={0.98} expr="feliz" olhar={[-0.4, 0]} p={{ ...danca(T, 0.6, 1.8), maoE: [-200, k > 0 ? -130 : 60], maoD: [200, k > 0 ? 60 : -130], formaE: 'punho', formaD: 'punho', cotE: 0.4, cotD: 0.4 }} />
      <Juca T={T} x={535} y={1790 - P * 30} s={1.08} expr="radiante" semPisca p={{ ...danca(T, 0, 2), maoE: [-215, k > 0 ? -150 : -40], maoD: [215, k > 0 ? -40 : -150], formaE: 'aberta', formaD: 'aberta', cotE: 0.4, cotD: 0.4, peE: [k > 0 ? -34 : 0, k > 0 ? -24 : 0, 0], peD: [k > 0 ? 0 : 34, k > 0 ? 0 : -24, 0] }} />
      {[0, 1, 2].map((i) => <path key={i} d="M-90 0 Q-60 -60 0 -40 Q70 -60 100 0 L70 60 Q0 30 -70 66 Z" fill="#CFEFFF" {...S} strokeWidth={6} transform={`translate(${[330, 700, 560][i]} ${1810 + i * 16}) scale(.8)`} />)}</Camada><Confete t={T} t0={b(160.7)} n={40} /><Vinheta o={0.34} />
  </Palco>); };
/** todo mundo tinha letra miúda */
export const TodoMundo: C = ({ T }) => { const i = T < b(170) ? 0 : 1, t0 = b(168 + i * 2), q = ramp(T, t0 + 0.12, t0 + 0.4, 'out'); return (
  <Palco t={T} cam={{ x: 540, y: 960, z: kf(T, [[t0, 1.12], [t0 + 0.3, 1.02, 'out'], [t0 + b(2), 1.08]]) }}>
    <Praca t={T} moveis={false} /><Foco x={540} y={900} r={700} o={0.45} />
    <Camada><Personagem d={i ? BRUNO : PASTEL} t={T} x={540} y={i ? 1890 : 1800} s={1.12} semPisca expr={i ? 'desespero' : 'feliz'} olhar={[0, i ? 0.6 : 0.4]} fala={(T * 1.96) % 1 < 0.5 ? 0.5 : 0} p={{ maoD: [90, 20 + osc(T, 1.96, 8)], maoE: [-190, 60], cotD: 0.6, naFrente: true, cabRot: osc(T, 1.96, 4) }} itemD={i ? <Alface s={0.7} /> : <PastelP s={0.84} rot={-20} mordida={1} />} itemE={i ? <Alface s={0.6} /> : <PastelP s={0.7} rot={14} />} />
      <Data x={540} y={i ? 860 : 910} t={T} txt="2090" letra={i ? 'de fome' : 'de sede'} s={1.9} flut={0.4} />
      <Lente x={mix(i ? -300 : 1380, 540, q)} y={mix(900, i ? 730 : 780, q)} r={250} txt={i ? 'de fome' : 'de sede'} cor="#FFFDF6" corTxt={COR.linha} tam={98} rot={i ? 28 : -28} /></Camada><Vinheta o={0.34} />
  </Palco>); };
export const CidaSete: C = ({ T }) => { const v = pal(35, 6), t = (i: number) => v + i * 0.085; return (
  <Palco t={T} tremor={T > v && T < v + 0.7 ? 5 : 1.5} cam={{ x: 540, y: kf(T, [[b(172), 1130], [v - 0.25, 1090], [v + 0.05, 830, 'io'], [b(177.2), 800]]), z: kf(T, [[b(172), 1.36], [v - 0.25, 1.3], [v + 0.05, 1, 'io'], [b(177.2), 1.03]]) }}>
    <SalaVo t={T} /><Foco x={540} y={950} r={700} o={0.42} />
    <Camada><Cida T={T} x={540} y={1760} s={1.0} semPisca lagrima={1} expr="radiante" fala={0.6 + 0.4 * osc(T, 7.8, 1)} p={{ inclina: osc(T, 3.9, 5), sq: 1 + osc(T, 7.8, 0.03), cabRot: osc(T, 3.9, 8), maoE: [-60, 130], maoD: [160, 40 + osc(T, 3.9, 30)], formaD: 'aberta' }} />
      <Torre x={540} y={1112} t={T} s={0.98} risca={t} />{[0, 1, 2, 3].map((i) => <Onomatopeia key={i} txt="HA!" x={[262, 822, 262, 822][i]} y={[1010, 960, 1150, 1130][i]} t={T} t0={b(172.4 + i * 0.75)} dur={0.55} tam={104} rot={i % 2 ? 12 : -12} />)}</Camada><Vinheta o={0.38} />
  </Palco>); };
/** o chefe, sexta, de câmera ligada */
export const ChefeSexta: C = ({ T }) => { const p = pal(36, 4), v = pal(36, 5), F: [Def, number, number][] = [[CLI1, 60, 1010], [CLI2, 310, 1010], [LIA, 560, 1010], [JOAQUIM, 810, 1010]]; return (
  <Palco t={T} tremor={T > v ? 7 * Math.exp(-(T - v) * 3) : 0} cam={{ x: 540, y: kf(T, [[b(177.2), 900], [p, 880], [p + 0.2, 760, 'out'], [b(183), 740]]), z: kf(T, [[b(177.2), 1.02], [p, 1.06], [p + 0.2, 1.22, 'back'], [b(183), 1.28]]) }}>
    <Camada prof={0.9}><rect x={-600} y={-600} width={2400} height={3200} fill="#2A2150" /><rect x={20} y={180} width={1040} height={1180} rx={40} fill="#171230" {...S} strokeWidth={16} /></Camada><Foco x={540} y={760} r={640} o={0.25} />
    <Camada><clipPath id="cam8"><rect x={56} y={290} width={968} height={680} rx={24} /></clipPath><g clipPath="url(#cam8)"><rect x={56} y={290} width={968} height={680} fill="#FFD9A0" /><Raios t={T} c1="#FFCE86" c2="#FFE1B0" cx={540} cy={700} /><rect x={90} y={330} width={200} height={260} fill="#9BDCFA" {...S} strokeWidth={9} /><path d="M790 970 V640 h190 v330" fill="#8A5230" {...S} strokeWidth={9} />
      <Personagem d={{ ...CHEFE, id: 'coelho', roupa: 'camiseta', cor: '#FFC2DC', cor2: '#fff', calca: '#FFC2DC', sapato: '#FF8FB4', gravata: undefined }} t={T} x={540 + (T < p ? osc(T, 0.98, 60) : 0)} y={1190} s={0.92} semPisca chapeu={<Coelho t={T < p ? T : p} />} peito={<ellipse cy={36} rx={78} ry={92} fill="#fff" {...S} strokeWidth={6} />} expr={[[0, 'radiante'], [p, 'susto'], [v, 'vergonha']]} olhar={[0, 0]} p={T < p ? { ...danca(T, 0, 2.4), maoE: [-190, osc(T, 1.96, 110) - 40], maoD: [190, -osc(T, 1.96, 110) - 40], formaE: 'aberta', formaD: 'aberta', cotE: 0.4, cotD: 0.4 } : { maoE: [-150, 90], maoD: [150, 90] }} /></g><rect x={56} y={290} width={968} height={680} rx={24} fill="none" {...S} strokeWidth={11} />
      <g transform={`translate(270 238) scale(${1 + 0.06 * pulso(T)})`}><circle cx={-150} r={17} fill="#F0483E" /><Txt x={30} y={18} tam={50} cor="#fff">AO VIVO</Txt></g><Txt x={840} y={256} tam={46} cor="#CFC6EE">REUNIÃO</Txt>
      {F.map(([d, x, y], i) => <g key={i}><clipPath id={`fc${i}`}><rect x={x} y={y} width={214} height={230} rx={20} /></clipPath><rect x={x} y={y} width={214} height={230} rx={20} fill={['#BFE6EE', '#FFE3EE', '#D8F7C9', '#FFF1B8'][i]} {...S} /><g clipPath={`url(#fc${i})`}><Personagem d={d} t={T} x={x + 107} y={y + 420} s={0.48} sombra={false} semPisca expr={T > p - 0.2 ? 'radiante' : i % 2 ? 'susto' : 'surpresa'} fala={T > p - 0.2 ? 0.5 + 0.5 * osc(T, 6 + i, 1) : 0} p={{ cabRot: T > p ? osc(T, 3.9, 7, i * 0.2) : 0 }} /></g><rect x={x} y={y} width={214} height={230} rx={20} fill="none" {...S} /></g>)}
      <Data x={540} y={528} t={T} t0={v - 0.05} txt="SEXTA" letra="de vergonha" cor="breve" s={1.28} /></Camada><Vinheta o={0.4} />
  </Palco>); };
/** e eu? */
export const EEu: C = ({ T }) => { const t = pal(38), a = pal(38, 1), m = T > t - 0.25; return (
  <Palco t={T} tremor={T > a ? 9 * Math.exp(-(T - a) * 4) : 0} cam={{ x: m ? kf(T, [[t - 0.25, 400], [a, 560, 'io'], [b(190.2), 600]]) : kf(T, [[b(183), 590], [t - 0.25, 620]]), y: m ? 920 : 1010, z: m ? kf(T, [[t - 0.25, 1.22], [a, 1.08], [a + 0.14, 1.16, 'back'], [b(190.2), 1.18]]) : kf(T, [[b(183), 1.1], [t - 0.25, 1.24]]) }}>
    <SalaFofa T={T} hora="00:07" porta={false} luz={0.12} /><Foco x={m ? 500 : 720} y={940} r={620} o={0.45} />
    <Camada><Morte T={T} x={260} y={1640 + osc(T, 0.35, 6)} s={1.04} vira={0.25} semPisca expr={[[0, 'neutro'], [t - 0.2, 'desconfianca'], [a, 'orgulho']]} olhar={T > t - 0.3 && T < a + 0.4 ? [0.8, -0.85] : [0.8, 0]} p={{ maoE: [-240, 130], maoD: [230, 190] }} itemE={<Foice s={0.88} />} />
      <Armado T={T} x={770} y={1780} s={1.04} vira={-0.25} panela={false} semPisca expr={[[0, 'surpresa'], [pal(37, 2), 'medo'], [a + 0.1, 'susto']]} olhar={T > a ? [0, -0.95] : [-0.9, -0.1]} p={{ maoE: T < t - 0.25 ? [-90, 60] : [-160, 150], maoD: [150, 170], formaE: 'aberta', cotE: 0.7, cabRot: osc(T, 0.8, 4), naFrente: T < t - 0.25 }} />
      <Data x={770} y={945} t={T} t0={a - 0.05} txt="HOJE" letra="de vergonha" cor="hoje" s={1.4} /></Camada><Vinheta o={0.46} />
  </Palco>); };
export const DeQue: C = ({ T }) => { const v = pal(39, 1); return (
  <Palco t={T} tremor={T > v ? 10 * Math.exp(-(T - v) * 2.5) : 2} cam={{ x: 540, y: kf(T, [[b(190.2), 1000], [v, 990]]), z: kf(T, [[b(190.2), 1.04], [v - 0.04, 1.1], [v + 0.13, 1.3, 'back'], [b(192.8), 1.36]]) }}>
    <SalaFofa T={T} porta={false} relogio={false} cortina={false} luz={0.2} />{T > v && <Raios t={T} c1="#F0483E" c2="#D93A3A" cx={540} cy={1000} vel={0.2} />}<Foco x={540} y={1000} r={600} o={0.45} />
    <Camada><Armado T={T} x={540} y={1930} s={1.4} panela={false} semPisca tremor={2.4} expr={[[0, 'susto'], [v, 'desespero']]} olhar={[osc(T, 4, 0.5), -0.2]} p={{ maoE: [-205, -120], maoD: [205, -120], cotE: -0.4, cotD: -0.4, naFrente: true, formaE: 'aberta', formaD: 'aberta', cabRot: osc(T, 6, 4) }} /><Data x={540} y={850} t={T} txt="HOJE" letra="de vergonha" cor="hoje" s={1.7} /></Camada><Vinheta o={0.46} />
  </Palco>); };
export const OlhaTras: C = ({ T }) => { const v = pal(40, 2), q = ramp(T, v + 0.25, v + 0.55, 'io'); return (
  <Palco t={T} cam={{ x: kf(T, [[b(192.8), 380], [v, 400], [v + 0.5, 560, 'io']]), y: 1010, z: kf(T, [[b(192.8), 1.24], [v, 1.28], [v + 0.5, 1.06, 'io'], [b(196), 1.04]]) }}>
    <SalaFofa T={T} hora="00:07" porta={false} luz={0.1} /><Foco x={T < v + 0.3 ? 330 : 760} y={1000} r={620} o={0.45} />
    <Camada><Juca T={T} x={310} y={1720} s={1.04} vira={0.2} semPisca expr={[[0, 'orgulho'], [v, 'feliz']]} olhar={[0.9, T > v ? -0.4 : 0]} p={{ maoD: kf2(T, [[pal(40) - 0.05, [150, 150]], [pal(40) + 0.15, [240, -60], 'back']]), formaD: 'aponta', rotD: -18, cotD: 0.3, maoE: [-60, 120], cabRot: osc(T, 2, 3) }} />
      <Armado T={T} x={790} y={1790} s={1.02} panela={false} vista={q > 0.5 ? 'costas' : 'frente'} vira={q > 0.5 ? 0 : -0.3 + q} semPisca expr={[[0, 'confusao'], [v, 'medo']]} olhar={[-0.9, 0]} p={{ sq: 1 + 0.05 * Math.sin(q * 3.14), maoE: [-150, 150], maoD: [150, 150] }} /><Data x={790} y={965} t={T} txt="HOJE" letra="de vergonha" cor="hoje" s={1.2} /></Camada><Vinheta o={0.42} />
  </Palco>); };
/** a rua inteira na janela */
const FLS = [197.4, 198.6, 200.4, 202, 203.2].map(b);
const Plateia: React.FC<{ T: number }> = ({ T }) => { const L: [Def, number, number, number, any][] = [[LIA, 150, 1210, 0.62, 'radiante'], [CLI2, 330, 1230, 0.64, 'radiante'], [TEO, 540, 1210, 0.62, 'radiante'], [CLI1, 750, 1230, 0.64, 'surpresa'], [JOAQUIM, 940, 1210, 0.62, 'radiante']]; const F: [Def, number, number, number, any][] = [[PASTEL, 215, 1430, 0.78, 'radiante'], [BRUNO, 860, 1510, 0.8, 'radiante']]; return <>
  {[[245, 640, '#C98A5E', '#FFD93B'], [445, 610, '#F2C29B', '#6FE9FF'], [650, 640, '#8A5A3C', '#FF8FB4'], [850, 615, '#F2C29B', '#8ED16F']].map(([x, y, pele, cor], i) => <g key={`b${i}`} transform={`translate(${x} ${(y as number) - Math.abs(osc(T, 1.96, 14, i * 0.23))}) rotate(${osc(T, 1.1, 5, i * 0.3)})`}><path d="M0 60 V330" {...S} strokeWidth={52} /><path d="M0 60 V330" stroke={pele as string} strokeWidth={34} strokeLinecap="round" /><Filmando t={T} k={i} cor={cor as string} s={1.05} /><path d="M-52 34 Q0 62 52 34 L46 78 Q0 98 -46 78 Z" fill={pele as string} {...S} strokeWidth={7} /></g>)}
  {L.map(([d, x, y, s, e], i) => <Personagem key={i} d={d} t={T} x={x} y={y - Math.abs(osc(T, 1.96, 14, i * 0.2))} s={s} sombra={false} semPisca expr={e} fala={0.4 + 0.5 * osc(T, 5 + i * 0.7, 1)} olhar={[0, 0.5]} p={{ cabRot: osc(T, 2.4, 7, i * 0.3), maoD: [150, -190], maoE: [-90, 40], formaD: 'segura', cotD: 0.4 }} itemD={<Filmando t={T} k={i} s={1.3} y={-50} cor={['#FFD93B', '#6FE9FF', '#FF8FB4', '#FFFFFF', '#8ED16F'][i]} />} />)}
  {F.map(([d, x, y, s, e], i) => <Personagem key={i} d={d} t={T} x={x} y={y - Math.abs(osc(T, 1.96, 16, i * 0.5))} s={s} sombra={false} semPisca expr={e} fala={0.5 + 0.5 * osc(T, 6 + i, 1)} olhar={[i ? -0.5 : 0.5, 0.4]} p={{ cabRot: osc(T, 3, 8, i * 0.4), maoE: [-120, 0], maoD: i ? [-165, -200] : [140, -30], cotD: 0.6 }} itemD={i ? <Filmando t={T} k={4} cor="#F0483E" s={1.2} y={-50} /> : <PastelP s={0.6} rot={-20} mordida={1} />} />)}
  <Cida T={T} x={545} y={1430 - Math.abs(osc(T, 1.96, 14))} s={0.88} sombra={false} semPisca lagrima={1} expr="radiante" fala={0.5 + 0.5 * osc(T, 6.4, 1)} p={{ cabRot: osc(T, 3.9, 8), maoD: [176, -150], cotD: 0.4, maoE: [-110, 60] }} itemD={<Filmando t={T} k={2} cor="#FFFFFF" s={1.2} y={-46} />} />{FLS.map((f, i) => { const u = (T - f) / 0.22; return u > 0 && u < 1 ? <path key={i} d="M0 -120 L18 -18 L120 0 L18 18 L0 120 L-18 18 L-120 0 L-18 -18 Z" fill="#fff" opacity={1 - u} transform={`translate(${[240, 850, 430, 690, 150][i]} ${[800, 780, 820, 1010, 790][i]}) rotate(${u * 30}) scale(${0.8 + u})`} /> : null; })}</>; };
export const Janelona: C = ({ T }) => { const c = b(196.5), u = Math.max(0, T - c), cai = u * u * 5200; return (
  <Palco t={T} tremor={T > c ? 6 * Math.exp(-(T - c) * 2) : 0} cam={{ x: 540, y: kf(T, [[b(196), 1000], [b(199.6), 960]]), z: kf(T, [[b(196), 1.16], [c + 0.25, 1.0, 'out'], [b(199.6), 1.06]]) }}>
    <Camada prof={0.5}><Ceu t={T} noite /><Predios seed={5} y={1100} n={9} w={230} hMin={380} hMax={620} lojas x0={-460} /></Camada>
    <Camada><Foco x={540} y={800} r={700} cor="#FFE9A8" o={0.55} /><Plateia T={T} /></Camada>
    <Camada><path fillRule="evenodd" d="M-600 -600 H1700 V2600 H-600 Z M50 250 V1270 H1030 V250 Z" fill="#4A3F86" /><Colchao x={40} y={-330} w={480} h={500} cor="#F7D9E8" rot={-1} /><Colchao x={570} y={-320} w={470} h={490} cor="#D9ECF7" rot={1} /><Fita x={545} y={60} rot={-12} w={170} /><rect x={50} y={250} width={980} height={1020} rx={8} fill="none" {...S} strokeWidth={20} /><path d="M20 1290 H1060" {...S} strokeWidth={56} /><path d="M20 1290 H1060" stroke="#E0A060" strokeWidth={36} strokeLinecap="round" /><path d="M-600 1560 H1700 V2600 H-600 Z" fill="#7A5C9A" {...S} strokeWidth={9} />
      {cai < 2200 && <g transform={`translate(0 ${cai}) rotate(${u * 14} 540 200)`}><path d="M-40 206 H1120" {...S} strokeWidth={34} />{Array.from({ length: 11 }, (_, i) => <path key={i} d={`M${-10 + i * 100} 210 h100 v1110 q-50 ${36 + osc(T, 0.4, 5, i * 0.2)} -100 0 Z`} fill={i % 2 ? '#D93F5E' : '#F0506E'} {...S} strokeWidth={8} />)}</g>}
      <Armado T={T} x={540} y={1960} s={1.02} vista="costas" panela={false} semPisca tremor={T > c + 0.3 ? 2 : 0} p={{ maoE: T > c + 0.35 ? [-190, -110] : [-150, 160], maoD: T > c + 0.35 ? [190, -110] : [150, 160], formaE: 'aberta', formaD: 'aberta', cotE: 0.3, cotD: 0.3, naFrente: true }} /></Camada>
    <Tinta cor="#FFFFFF" o={0.26 * flash(T, FLS)} /><Vinheta o={0.4} />
  </Palco>); };
export const DeVergonha: C = ({ T }) => { const z = b(201), q = ramp(T, z - 0.3, z, 'out'), n = b(202.6); return (
  <Palco t={T} tremor={1.5} cam={{ x: 540, y: kf(T, [[b(199.6), 1000], [z, 900, 'io'], [b(204), 880]]), z: kf(T, [[b(199.6), 1.22], [z, 1.06, 'io'], [z + 0.15, 1.12, 'back'], [b(204), 1.16]]) }}>
    <SalaFofa T={T} porta={false} relogio={false} cortina={false} luz={0.1} /><Tinta cor="#FF5FA2" o={0.22} /><Foco x={540} y={1000} r={640} o={0.5} />
    <Camada><Armado T={T} x={540} y={1860} s={1.24} panela={false} murcha={ramp(T, n, n + 0.5, 'io')} semPisca tremor={1.2} luzRosto={{ cor: '#F0483E', o: 0.45 }} expr="vergonha" olhar={[osc(T, 1.2, 0.9), 0.3]} p={{ maoE: [-90, 225], maoD: [90, 225], cotE: 0.9, cotD: 0.9, inclina: 0, peE: [20, 0, 14], peD: [-20, 0, -14], cabRot: osc(T, 1.2, 5) }} />
      <Data x={540} y={870} t={T} txt="HOJE" letra="de vergonha" cor="hoje" s={2} flut={0.4} /><Lente x={mix(1400, 545, q)} y={mix(900, 748, q)} r={285} txt="de vergonha" cor="#F0483E" corTxt="#fff" tam={70} rot={-28} /></Camada>
    <Tinta cor="#FFFFFF" o={0.2 * flash(T, FLS)} /><Vinheta o={0.42} />
  </Palco>); };
/** agora ele lê tudo: a rua de novo, com a lupa */
export const Leio: C = ({ T }) => { const v = pal(41, 3); return (
  <Palco t={T} cam={{ x: kf(T, [[b(204), 480], [b(207.7), 580]]), y: 980, z: kf(T, [[b(204), 1.16], [b(204.6), 1.02, 'out'], [v, 1.05], [v + 0.14, 1.14, 'back'], [b(207.7), 1.18]]) }}>
    <Praca t={T} moveis={false} /><Foco x={500} y={980} r={660} o={0.42} />
    <Camada><Personagem d={JOAQUIM} t={T} x={860} y={1690} s={1.0} vira={-0.3} semPisca expr="confusao" olhar={[-0.8, -0.3]} p={{ cabRot: 6 }} /><Data x={860} y={940} t={T} txt="2042" letra="de saudade" s={1.2} k={3} />
      <Vito T={T} x={370} y={1770} s={1.12} semPisca vira={0.25} expr={[[0, 'foco'], [v, 'orgulho']]} olhar={T < v ? [0.9, -0.8] : [0, 0]} p={{ inclina: T < v ? 9 : 0, maoD: kf2(T, [[v, [225, -40]], [v + 0.2, [190, 70], 'back']]), maoE: [-150, 160] }} itemD={<Lupa r={104} y={-212} vidro={0.2} />} /></Camada><Vinheta o={0.36} />
  </Palco>); };
/** "A sua, por exemplo…": termina no primeiro quadro do vídeo */
export const Sua: C = ({ T }) => { const v = pal(42), q = ramp(T, b(207.7), v + 0.3, 'io'), f = b(211), d = ramp(T, v + 0.25, v + 0.62, 'back'); return (
  <Palco t={T} cam={{ x: 540, y: 960, z: kf(T, [[b(207.7), 1.1], [v + 0.4, 1, 'out'], [f, 1]]) }}>
    <Praca t={T} desf={5 * q} moveis={false} /><Tinta cor="#2A1A6A" o={0.3 * q} /><Foco x={540} y={980} r={700} o={0.5} />
    <Camada><Vito T={T} x={mix(430, 500, q)} y={mix(1800, 2010, q)} s={mix(1.2, 1.8, q)} sombra={false} semPisca expr={[[0, 'neutro'], [v, 'desconfianca']]} olhar={kf2(T, [[v - 0.1, [0, 0]], [v + 0.3, [0, -0.9], 'out']])} p={{ inclina: 3, cabRot: -6 * q, maoD: [150, 210] }} /></Camada>
    <Camada prof={1.25}>{T > v + 0.2 && <DataVoce t={T} x={540} y={mix(-160, 470, d)} s={1.5} />}</Camada><Vinheta o={0.4} />
  </Palco>); };
export { Digital, mola, eco, fala };
