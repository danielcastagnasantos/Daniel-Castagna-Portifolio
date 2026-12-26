import React from 'react';
import { eco, kf, kf2, mola, osc, ramp } from '../../../animations/anim';
import { Camada, Palco } from '../../../camera/Camera';
import { Apaga } from '../../../characters/ElencoFidelia';
import { Personagem } from '../../../characters/Personagem';
import { BARBEIRO, FLORISTA, HOM1, HOM3, MEDICO, NAM1, NAM2, NAM3, PADEIRO } from '../../../config/personagens';
import { COR } from '../../../config/tema';
import { Foco, LinhasVel, Raios, Tinta, Vinheta } from '../../../effects/Efeitos';
import { Corneta, PracaNoite, Torre } from '../../../environments/FideliaNoite';
import { Txt } from '../../../props/Festa';
import { Coracoes, Prancheta } from '../../../props/Fidelia';
import { Alianca, BolhaNariz, FitaOlhos, Microfone, Notas, Plug, Plugs, Tracinhos, Veu, Zs } from '../../../props/Sono';
import { b, fim, pal, pulso } from '../voz';
import { badala, C, Mae, Marina, NandoP, S } from './comum';
/** gente dormindo no chão da praça */
const Caidos: React.FC<{ T: number; k?: number }> = ({ T, k = 0 }) => <>{[{ d: BARBEIRO, x: -110, y: 1330, s: 0.5, r: 90 }, { d: NAM3, x: 1190, y: 1330, s: 0.5, r: -90 }, { d: HOM3, x: -230, y: 1460, s: 0.6, r: 90 }, { d: NAM2, x: 1310, y: 1470, s: 0.6, r: -90 }].slice(k).map((g, i) => <Personagem key={i} d={g.d} t={T} x={g.x} y={g.y - 40} s={g.s} rot={g.r} semPisca sombra={false} expr="dormindo" chapeu={<BolhaNariz T={T} k={i * 0.2} />} p={{ maoE: [-150, 120], maoD: [130, 110] }} />)}</>;
/** 22:00 de novo, com fita no olho */
export const DezHoras: C = ({ T }) => { const d = b(57); return (
  <Palco t={T} tremor={T > d ? 7 * Math.exp(-(T - d) * 4) : 0} cam={{ x: 540, y: 960, z: kf(T, [[b(54.5), 1.0], [d, 1.08], [b(57.8), 1.14]]) }}>
    <PracaNoite T={T} hora={T < d ? '21:59' : '22:00'} sino={badala(T, d)} som={T > d ? 1 : 0} seed={4} /><Foco x={540} y={1100} r={560} cor="#FFE9B0" o={0.4} />
    <Camada>{[{ d: BARBEIRO, x: 170, y: 1400, s: 0.6 }, { d: NAM3, x: 910, y: 1400, s: 0.6 }].map((q, i) => <Apaga key={i} T={T} {...q} t0={d + 0.06 + i * 0.08} dir={i ? 1 : -1} p={{ maoE: [-150, -40], maoD: [150, 60] }} />)}<NandoP T={T} mudo x={540} y={1760} s={1.24} semPisca expr="susto" olhar={[0, -0.7]} tremor={0.8} p={{ maoE: [-60, -10], maoD: [60, -10], naFrente: true }} chapeu={<FitaOlhos />} /></Camada><Vinheta o={0.46} />
  </Palco>); };
/** Nana, neném: a corneta cantando */
export const Nana: C = ({ T }) => { const a = b(57.8); return (
  <Palco t={T} cam={{ x: 540, y: 900, z: kf(T, [[a, 0.96], [b(62.3), 1.18]]), rot: osc(T, 0.24, 2.4) }}>
    <PracaNoite T={T} hora="22:00" torre={-300} seed={6} postes={false} bandeiras={false} desf={5} /><Foco x={520} y={800} r={620} cor="#FFE9B0" o={0.46} />
    <Camada><path d="M330 2100 V820" {...S} strokeWidth={92} /><path d="M330 2100 V820" stroke="#4A5578" strokeWidth={66} /><Corneta x={340} y={830} s={4.1 + pulso(T) * 0.14} rot={-6 + osc(T, 0.5, 3)} T={T * 0.7} som={1} /><Notas T={T} x={680} y={760} n={7} dx={420} dy={-330} s={1.25} /></Camada><Vinheta o={0.42} />
  </Palco>); };
/** foi aí que eu OUVI */
export const Ouvi: C = ({ T }) => { const v = pal(13, 4); return (
  <Palco t={T} cam={{ x: 540, y: 960, z: kf(T, [[b(62.3), 1.06], [v, 1.14], [v + 0.14, 1.32, 'back'], [b(65.3), 1.36]]) }}>
    <PracaNoite T={T} hora="22:01" torre={860} som={1} seed={4} desf={2} /><Foco x={500} y={900} r={560} cor="#FFE9B0" o={0.46} />
    <Camada><NandoP T={T} mudo x={470} y={1880} s={1.42} semPisca expr={[[0, 'confusao'], [v, 'surpresa']]} olhar={kf2(T, [[b(62.3), [0, 0]], [v - 0.1, [0.4, -0.2]], [v + 0.05, [0.95, -0.7], 'out']])} vira={0.2} p={{ maoD: kf2(T, [[b(62.3), [150, 170]], [v - 0.1, [175, -100], 'back']]), cotD: -0.7, formaD: 'aberta', maoE: [-130, 190], naFrente: true, cabRot: kf(T, [[v - 0.1, 0], [v + 0.1, 10, 'back']]) }} chapeu={<FitaOlhos solta={0.4 + 0.3 * osc(T, 0.5)} />} /><Notas T={T} x={1000} y={700} n={6} dx={-300} dy={260} s={1.1} /></Camada><Vinheta o={0.44} />
  </Palco>); };
/** alguém enfiou o dedo no meu ouvido */
export const Dedo: C = ({ T }) => { const v = pal(14, 2) + 0.04, q = ramp(T, v - 0.34, v, 'in'), r = kf(T, [[b(65.3), 6], [v, 22, 'in'], [v + 0.14, -9, 'out'], [v + 0.5, 0, 'io']]), o = T < v ? 'dormindo' : 'susto', y = kf(T, [[b(65.3), 1880], [v, 1960, 'in'], [v + 0.16, 1850, 'out'], [v + 0.4, 1880]]); return (
  <Palco t={T} tremor={T > v ? 9 * Math.exp(-(T - v) * 5) : 0} cam={{ x: 540, y: 960, z: kf(T, [[b(65.3), 1.04], [v, 1.1], [v + 0.12, 1.24, 'back'], [b(70.6), 1.1, 'io']]) }}>
    <PracaNoite T={T} hora="22:01" torre={200} som={T < v ? 1 : 0.35} seed={4} desf={3} />{T > v && T < v + 0.8 && <Camada><g opacity={0.8 * (1 - ramp(T, v + 0.4, v + 0.8))}><Raios t={T} c1="#3A2F86" c2="#FFB36B" cx={700} cy={960} vel={0.3} /></g></Camada>}<Foco x={500} y={900} r={560} cor="#FFE9B0" o={0.46} />
    <Camada><NandoP T={T} mudo x={440} y={y} s={1.42} rot={r * 0.6} semPisca expr={T < b(65.9) ? 'decepcao' : o} olhar={kf2(T, [[v, [0, 0]], [v + 0.5, [0.2, 0]], [v + 0.7, [1, 0], 'out']])} p={{ maoE: [-150, T > v ? 60 : 190], maoD: [140, T > v ? 90 : 190], cabRot: r * 0.5, formaE: 'aberta', formaD: 'aberta' }} chapeu={<><Plugs e={0} d={T > v ? 1 : 0} />{T < v && <FitaOlhos solta={1} />}</>} />
      {[-1, 1].map((k) => T > v && T < v + 0.9 && <g key={k} transform={`translate(${440 + k * 90 + k * (T - v) * 700} ${1080 - (T - v) * 500 + (T - v) * (T - v) * 1500}) rotate(${(T - v) * 500 * k})`}><rect x={-22} y={-60} width={44} height={120} fill="#EFE6C8" {...S} strokeWidth={5} /></g>)}
      {(() => { const w = T > v + 1.0 ? ramp(T, v + 1.0, v + 1.5, 'io') : 0, x = 1240 - q * 530 + w * 300, yy = 1170 - (y - 1880) * -0.6 - 70; return <g transform={`translate(${x} ${yy}) rotate(${-4 + osc(T, 6, T > v && T < v + 0.5 ? 5 : 0)})`}><path d="M150 0 H900" {...S} strokeWidth={118} /><path d="M150 0 H900" stroke="#7A3FF2" strokeWidth={102} /><path d="M10 0 H130" {...S} strokeWidth={56} strokeLinecap="round" /><path d="M10 0 H130" stroke="#D79A6C" strokeWidth={42} strokeLinecap="round" /><path d="M116 -58 H190 Q210 0 190 62 H116 Q84 62 88 30 Q70 0 88 -28 Q88 -58 116 -58 Z" fill="#D79A6C" {...S} /><path d="M92 4 H146 M94 34 H146" {...S} strokeWidth={5} />{T < v && <Plug x={-34} y={0} s={0.9} rot={180} />}</g>; })()}</Camada><Vinheta o={0.42} />
  </Palco>); };
/** Você tá ACORDADA?! */
export const Acordada: C = ({ T }) => { const a = b(70.6), v = pal(15, 2); return (
  <Palco t={T} cam={{ x: 540, y: kf(T, [[a, 1040], [v, 1060]]), z: kf(T, [[a, 1.0], [v, 1.06], [v + 0.14, 1.2, 'back'], [b(73.4), 1.22]]) }}>
    <PracaNoite T={T} hora="22:02" som={0.6} seed={4} /><Foco x={540} y={1150} r={560} cor="#FFE9B0" o={0.46} />
    <Camada><NandoP T={T} x={300} y={1700} s={1.1} semPisca expr={[[0, 'surpresa'], [v, 'susto']]} olhar={[1, 0]} vira={0.5} chapeu={<Plugs e={0} />} p={{ maoD: kf2(T, [[a, [150, 90]], [v, [215, -40], 'back']]), formaD: 'aponta', maoE: [-150, 60], formaE: 'aberta', cabRot: osc(T, 2.4, 4) }} /><Marina T={T} x={780} y={1700} s={1.08} semPisca expr={[[0, 'surpresa'], [v + 0.1, 'vergonha']]} olhar={[-0.9, 0]} vira={-0.4} p={{ maoE: [-120, 150], maoD: [60, 10], naFrente: true, formaE: 'relax' }} /></Camada><Vinheta o={0.44} />
  </Palco>); };
/** Shhh. Protetor de ouvido. Desde o primeiro DIA. */
export const Protetor: C = ({ T }) => { const a = b(73.4), p1 = pal(16, 1), p2 = pal(16, 4), v = pal(16, 7), m = T < p1 - 0.05 ? 0 : 1; return (
  <Palco t={T} cam={{ x: 540, y: 940, z: kf(T, [[a, 1.1], [p1 - 0.05, 1.14], [p1 + 0.1, 1.28, 'back'], [p2, 1.24], [v, 1.3], [b(79.2), 1.36]]) }}>
    <PracaNoite T={T} hora="22:02" torre={150} som={0.6} seed={4} desf={4} /><Foco x={540} y={880} r={560} cor="#FFE9B0" o={0.52} />
    <Camada><Marina T={T} x={500} y={1900} s={1.46} semPisca expr={[[0, 'foco'], [p1, 'orgulho'], [p2, 'feliz'], [v, 'radiante']]} olhar={kf2(T, [[a, [-0.6, 0]], [p1, [0, 0]], [p2, [0.6, 0]]])} p={m === 0 ? { maoD: [22, -48], formaD: 'aponta', rotD: -90, maoE: [-140, 180], naFrente: true } : { maoD: kf2(T, [[p1 - 0.05, [22, -48]], [p1 + 0.12, [205, -110], 'back'], [p2, [205, -110]], [p2 + 0.15, [225, 20], 'back']]), cotD: -0.6, formaD: T < p2 ? 'aponta' : 'aberta', rotD: T < p2 ? -140 : undefined, maoE: [-140, 180], naFrente: true }} />
      {T > p1 && T < p2 && [0, 1, 2].map((i) => <path key={i} d="M30 0 H86" stroke="#FFD93B" strokeWidth={15} strokeLinecap="round" transform={`translate(712 1086) rotate(${-50 + i * 38}) scale(${1 + 0.3 * eco(T, p1, 2.4, 3)})`} />)}
      {T > p2 && <g transform={`translate(850 1110) scale(${mola(T, p2, 3, 8)}) rotate(6)`}><rect x={-150} y={-130} width={300} height={270} rx={24} fill="#FFFDF2" {...S} strokeWidth={10} /><path d="M-150 -106 Q-150 -130 -126 -130 H126 Q150 -130 150 -106 V-70 H-150 Z" fill="#F0483E" {...S} /><Txt y={-84} tam={38} cor="#fff">DIA</Txt><Txt y={98} tam={170}>1</Txt></g>}</Camada><Vinheta o={0.42} />
  </Palco>); };
/** Protetor de QUÊ? */
export const DeQue: C = ({ T }) => { const v = pal(17, 2); return (
  <Palco t={T} cam={{ x: 540, y: 960, z: kf(T, [[b(79.2), 1.1], [v, 1.16], [v + 0.14, 1.32, 'back'], [b(81.8), 1.34]]) }}>
    <PracaNoite T={T} hora="22:02" torre={860} som={0.6} seed={4} desf={4} /><Foco x={540} y={900} r={560} cor="#FFE9B0" o={0.5} />
    <Camada><NandoP T={T} x={540} y={1900} s={1.46} semPisca expr={[[0, 'confusao'], [v, 'susto']]} olhar={[0.5, 0]} chapeu={<Plugs e={0} />} p={{ maoD: [190, -120], cotD: -0.7, formaD: 'aponta', rotD: -150, maoE: [-150, 180], naFrente: true, cabRot: osc(T, 1.2, 6) }} /></Camada><Vinheta o={0.42} />
  </Palco>); };
/** Da sua MÃE. (aponta, chicote para a torre) */
export const DaMae: C = ({ T }) => { const a = b(81.8), v = pal(18, 2), q = ramp(T, fim(18) + 0.05, b(85), 'io'); return (
  <Palco t={T} cam={{ x: kf(T, [[a, 600], [b(85), 540]]), y: 1000 - q * 1250, z: kf(T, [[a, 1.08], [v, 1.2, 'back'], [b(85), 1.1]]), rot: q * 3 }}>
    <PracaNoite T={T} hora="22:02" torre={540} som={0.6} seed={4} /><Foco x={600} y={940} r={560} cor="#FFE9B0" o={0.44} />
    <Camada><Marina T={T} x={640} y={1800} s={1.3} semPisca expr={[[0, 'neutro'], [v, 'desconfianca']]} olhar={[kf(T, [[v - 0.3, 0], [v, -0.6]]), kf(T, [[v - 0.3, 0], [v, -0.9]])]} p={{ maoD: [130, 180], maoE: kf2(T, [[a, [-140, 160]], [v - 0.25, [-140, 160]], [v, [-150, -190], 'back']]), formaE: 'aponta', cotE: -0.4, naFrente: true, cabRot: -5 }} /></Camada><Vinheta o={0.42} />
  </Palco>); };
const Sacada: React.FC<{ T: number; children?: React.ReactNode }> = ({ T, children }) => <><Camada prof={0.5}><rect x={-600} y={-600} width={2400} height={3200} fill="#231C58" /><circle cx={860} cy={360} r={300} fill="#FFF1B8" opacity={0.14} /><circle cx={860} cy={360} r={130} fill="#FFF3C4" />{Array.from({ length: 26 }, (_, i) => <circle key={i} cx={(i * 197) % 1200} cy={(i * 131) % 1100} r={4 + (i % 3) * 2} fill="#FFF6D0" opacity={0.7} />)}</Camada>
  <Camada><path d="M150 2300 V560 Q150 250 540 250 Q930 250 930 560 V2300 Z" fill="#8A6350" {...S} strokeWidth={13} /><path d="M210 2300 V580 Q210 310 540 310 Q870 310 870 580 V2300 Z" fill="#2B1F4A" {...S} strokeWidth={9} /><g transform={`translate(540 330) rotate(${osc(T, 0.4, 4)}) scale(1.35)`}><path d="M-60 0 H60 C80 40 90 70 120 100 H-120 C-90 70 -80 40 -60 0 Z" fill="#FFC933" {...S} /><circle cy={116} r={17} fill="#8A5A1E" {...S} /></g><Corneta x={120} y={760} s={1.9} flip T={T} som={1} /><Corneta x={960} y={760} s={1.9} T={T} som={1} /></Camada><Foco x={540} y={960} r={480} cor="#FFE2A8" o={0.6} />
  {children}<Camada><rect x={60} y={1390} width={960} height={64} rx={20} fill="#E6C79A" {...S} strokeWidth={11} />{Array.from({ length: 9 }, (_, i) => <path key={i} d={`M${120 + i * 105} 1454 q28 90 0 190`} {...S} strokeWidth={34} />)}{Array.from({ length: 9 }, (_, i) => <path key={i} d={`M${120 + i * 105} 1454 q28 90 0 190`} stroke="#E6C79A" strokeWidth={20} fill="none" />)}<rect x={40} y={1640} width={1000} height={900} fill="#B98A6A" {...S} strokeWidth={11} /></Camada></>;
/** a mãe na torre */
export const MaeCanta: C = ({ T }) => { const a = b(85); return (
  <Palco t={T} cam={{ x: 540, y: kf(T, [[a, 1500], [a + 0.3, 960, 'out']]), z: kf(T, [[a, 1.1], [b(90), 1.2]]), rot: osc(T, 0.36, 1.6) }}>
    <Sacada T={T}><Camada><Mae T={T} x={540 + osc(T, 0.36, 26)} y={1720} s={1.24} semPisca expr={[[0, 'dormindo'], [pal(19, 1), 'radiante'], [b(88.8), 'dormindo']]} rot={osc(T, 0.36, 4)} p={{ maoD: [56, -6], maoE: [-200, -90 + osc(T, 0.36, 50)], cotE: -0.5, formaE: 'aberta', naFrente: true, cabRot: osc(T, 0.36, 8, 0.2) }} itemD={<Microfone y={-26} s={0.95} rot={-16} />} /></Camada></Sacada><Notas T={T} x={620} y={900} n={7} dx={420} dy={-420} s={1.2} /><Vinheta o={0.4} />
  </Palco>); };
/** MÃE?! */
export const MaeQ: C = ({ T }) => { const v = pal(20, 0); return (
  <Palco t={T} tremor={5 * Math.exp(-Math.max(0, T - v) * 3)} cam={{ x: 540, y: 960, z: kf(T, [[b(90), 1.04], [v + 0.12, 1.24, 'back'], [b(91.9), 1.28]]) }}>
    <PracaNoite T={T} hora="22:03" torre={-300} seed={4} desf={2} /><Foco x={420} y={900} r={560} cor="#FFE9B0" o={0.5} />
    <Camada><Marina T={T} x={850} y={1800} s={1.1} semPisca expr="neutro" olhar={[-0.3, -0.9]} p={{ cabRot: -8, maoE: [-120, 170] }} /><NandoP T={T} x={390} y={1880} s={1.4} semPisca expr="susto" olhar={[0.1, -1]} chapeu={<Plugs e={0} />} p={{ maoE: [-150, -140], maoD: [150, -140], cotE: -0.9, cotD: -0.9, formaE: 'aberta', formaD: 'aberta', naFrente: true, cabRot: -6 }} /></Camada><LinhasVel t={T} o={0.22} /><Vinheta o={0.42} />
  </Palco>); };
/** É pra você dormir CEDO, filho! */
export const Cedo: C = ({ T }) => { const v = pal(21, 4), f = pal(21, 5); return (
  <Palco t={T} cam={{ x: 540, y: 960, z: kf(T, [[b(91.9), 1.1], [v, 1.2], [v + 0.14, 1.42, 'back'], [f, 1.36], [b(97.4), 1.4]]) }}>
    <Sacada T={T}><Camada><Mae T={T} x={540} y={1760} s={1.3} semPisca expr={[[0, 'raiva'], [f - 0.1, 'feliz']]} olhar={[-0.2, 0.7]} p={{ maoD: [70, 10], maoE: T < f ? [-160 + osc(T, 3, 14), -150 + osc(T, 3, 22)] : kf2(T, [[f, [-160, -150]], [f + 0.15, [-210, -60], 'back']]), formaE: T < f ? 'aponta' : 'aberta', rotE: T < f ? -80 : undefined, cotE: -0.5, naFrente: true, cabRot: osc(T, 1.6, 5) }} itemD={<Microfone y={-20} s={0.95} rot={-20} />} /></Camada></Sacada><Vinheta o={0.4} />
  </Palco>); };
/** "I got a nice mom" */
export const MaeLegal: C = ({ T }) => (
  <Palco t={T} cam={{ x: 540, y: 960, z: 1.02 + pulso(T) * 0.03, rot: osc(T, 0.979, 2.4) }}>
    <Camada><rect x={-600} y={-600} width={2400} height={3200} fill="#FFB3CF" /><Raios t={T} c1="#FFB3CF" c2="#FFCBDF" cx={540} cy={960} vel={0.4} /></Camada><Camada><path transform="translate(540 1010) scale(9.6)" d="M0 74 C-34 40 -86 14 -86 -34 C-86 -84 -22 -92 0 -44 C22 -92 86 -84 86 -34 C86 14 34 40 0 74 Z" fill="#FF4F7B" {...S} strokeWidth={1.5} /></Camada><Foco x={540} y={940} r={560} o={0.46} />
    <Camada><Mae T={-9} x={540 + osc(T, 0.979, 50)} y={1620 - pulso(T) * 24} s={1.2} semPisca expr="radiante" rot={osc(T, 0.979, 7)} p={{ maoE: [-200, -110 + osc(T, 0.979, 90)], maoD: [200, -110 - osc(T, 0.979, 90)], formaE: 'aberta', sq: 1 - pulso(T) * 0.05, cabRot: osc(T, 0.979, 9, 0.2) }} itemD={<Microfone y={-14} s={0.9} rot={14} />} /><Coracoes T={T} x={540} y={820} /></Camada><Vinheta o={0.2} cor="#A3224F" />
  </Palco>);
/** Ela canta pra MIM… e cai a cidade INTEIRA. */
export const CaiCidade: C = ({ T }) => { const a = b(100.3), v = pal(22, 3), c = pal(22, 5); const L = [{ d: BARBEIRO, x: 170, y: 1370, s: 0.62 }, { d: FLORISTA, x: 910, y: 1370, s: 0.62 }, { d: MEDICO, x: 340, y: 1330, s: 0.58 }, { d: NAM1, x: 740, y: 1330, s: 0.58 }, { d: HOM1, x: 150, y: 1620, s: 0.78 }, { d: PADEIRO, x: 930, y: 1620, s: 0.78 }]; return (
  <Palco t={T} tremor={T > c + 0.5 ? 8 * Math.exp(-(T - c - 0.5) * 3) : 0} cam={{ x: 540, y: kf(T, [[a, 760], [c - 0.1, 900, 'io'], [b(105.8), 980]]), z: kf(T, [[a, 1.2], [v, 1.14], [c, 1.0, 'io']]) }}>
    <Camada prof={0.4}><rect x={-600} y={-600} width={2400} height={3200} fill="#231C58" /></Camada><PracaNoite T={T} hora="22:00" torre={540} som={T > c ? 1 : 0.2} seed={7} bandeiras={false} /><Foco x={540} y={1150} r={600} cor="#FFE9B0" o={0.36} />
    <Camada>{T < c + 0.1 && <g opacity={1 - ramp(T, c - 0.1, c + 0.1)}><path d={`M540 640 V${640 + 420 * ramp(T, v - 0.35, v, 'out')}`} stroke="#FFD93B" strokeWidth={22} strokeDasharray="34 26" strokeLinecap="round" /></g>}{[0, 1, 2].map((i) => { const q = (T - c - i * 0.16) / 0.9; return q > 0 && q < 1 && <ellipse key={i} cx={540} cy={640 + q * 420} rx={120 + q * 1100} ry={60 + q * 640} fill="none" stroke="#FFE28A" strokeWidth={22} opacity={1 - q} />; })}
      {L.map((q, i) => <Apaga key={i} T={T} {...q} t0={c + 0.1 + i * 0.1} dir={q.x < 540 ? -1 : 1} expr={i % 2 ? 'feliz' : 'radiante'} k={i * 0.2} p={{ maoE: [-150, 40 + osc(T, 1.96, 40, i * 0.2)], maoD: [150, 40 - osc(T, 1.96, 40, i * 0.2)] }} />)}
      <NandoP T={T} mudo x={540} y={1660} s={1.0} semPisca expr={[[0, 'feliz'], [v, 'dormindo']]} rot={kf(T, [[v, 0], [v + 0.4, 5]])} p={{ maoE: [-120, 170], maoD: [120, 170], cabRot: T > v ? 20 : 0 }} chapeu={T > v + 0.3 ? <BolhaNariz T={T} /> : undefined} />{T > c + 1.1 && <Zs T={T} x={760} y={1180} s={0.9} />}</Camada><Vinheta o={0.44} />
  </Palco>); };
/** Tá. Mas e a noiva? (atrás dele, ela põe o véu) */
export const ENoiva: C = ({ T }) => { const a = b(105.8), v = pal(23, 4), q = ramp(T, v - 0.2, v + 0.12, 'out'); return (
  <Palco t={T} cam={{ x: kf(T, [[a, 480], [v, 560]]), y: 960, z: kf(T, [[a, 1.2], [v - 0.1, 1.22], [v + 0.2, 1.08, 'back']]) }}>
    <PracaNoite T={T} hora="22:06" torre={150} som={0.5} seed={4} desf={2} /><Foco x={kf(T, [[v, 380], [v + 0.2, 640]])} y={940} r={560} cor="#FFE9B0" o={0.5} />
    <Camada><Marina T={T} x={820} y={1640} s={1.04} semPisca expr={[[0, 'neutro'], [v, 'feliz']]} olhar={[-0.8, 0]} p={{ maoE: q > 0 && q < 1 ? [-120, -190] : [-60, 40], maoD: q > 0 && q < 1 ? [120, -190] : [60, 40], naFrente: true }} chapeu={q > 0 && <g transform={`translate(0 ${-(1 - q) * 240})`} opacity={q}><Veu T={T} /></g>} /><NandoP T={T} x={330} y={1840} s={1.34} semPisca expr={[[0, 'desconfianca'], [v, 'confusao']]} olhar={[0, 0]} chapeu={<Plugs e={0} />} p={{ maoE: [-70, 40], maoD: kf2(T, [[a, [60, 30]], [v, [205, 0], 'back']]), formaD: 'aberta', naFrente: true, cabRot: osc(T, 0.8, 5) }} /></Camada><Vinheta o={0.42} />
  </Palco>); };
/** trinta e OITO vezes. Dormindo. */
export const Pediu: C = ({ T }) => { const a = b(109.3), t0 = pal(24, 5) - 0.1, v = pal(24, 7), d = pal(24, 9), n = Math.floor(kf(T, [[t0, 0], [v, 38, 'out']])); return T < t0 ? (
  <Palco t={T} cam={{ x: 540, y: 960, z: kf(T, [[a, 1.06], [t0, 1.16]]) }}>
    <PracaNoite T={T} hora="22:06" torre={880} som={0.5} seed={4} desf={3} /><Foco x={540} y={920} r={560} cor="#FFC2D9" o={0.52} /><Camada><Marina T={T} x={540} y={1840} s={1.36} semPisca expr="feliz" olhar={[-0.3, 0]} p={{ maoE: [-58, 10], maoD: [58, 10], naFrente: true, cabRot: osc(T, 0.5, 5) }} chapeu={<Veu T={T} />} /></Camada><Vinheta o={0.4} />
  </Palco>) : (
  <Palco t={T} tremor={T < v ? 3 : 0} cam={{ x: 540, y: 940, z: kf(T, [[t0, 1.12], [v, 1.02], [v + 0.14, 1.12, 'back'], [d, 1.08], [b(117), 1.12]]), rot: kf(T, [[t0, -3], [v, 2]]) }}>
    <PracaNoite T={T} hora="22:06" torre={880} som={0.3} seed={4} desf={6} /><Tinta cor="#7A3FF2" o={0.2} /><Foco x={540} y={820} r={600} o={0.5} />
    <Camada><g transform="translate(540 800)"><rect x={-400} y={-450} width={800} height={1010} rx={40} fill="#B77743" {...S} strokeWidth={14} /><rect x={-350} y={-380} width={700} height={900} rx={14} fill="#FFFDF6" {...S} strokeWidth={9} /><rect x={-120} y={-500} width={240} height={110} rx={26} fill="#C9CEDB" {...S} strokeWidth={10} /><Txt y={-280} tam={74}>PEDIDOS</Txt><Tracinhos n={n} x={-290} y={-220} s={1.02} /><g transform={`scale(${1 + Math.max(0, eco(T, v, 2.6, 5)) * 0.24})`}><Txt x={-110 * ramp(T, d - 0.2, d, 'io')} y={420} tam={T < v ? 250 : 300} cor="#F0483E" borda="#fff">{n}</Txt></g>
      {T > d - 0.05 && <g transform={`translate(212 350) rotate(-8) scale(${0.86 * mola(T, d - 0.05, 3, 8)})`}><circle r={150} fill="#7FB0E8" {...S} strokeWidth={9} /><g transform="translate(0 250) scale(.56)"><NandoP T={T} mudo grav arroz={8} x={0} y={0} s={1} semPisca expr="dormindo" p={{ maoE: [-70, 60], maoD: [70, 60], naFrente: true }} /></g></g>}</g></Camada><Vinheta o={0.36} />
  </Palco>); };
void Torre; void Alianca; void Prancheta; void COR;
