import React from 'react';
import { eco, kf, kf2, mola, osc, ramp, rand } from '../../../animations/anim';
import { Camada, Palco } from '../../../camera/Camera';
import { Personagem } from '../../../characters/Personagem';
import { BARBEIRO, HOM1, HOM2, HOM3, NAM1, NAM2, NAM3 } from '../../../config/personagens';
import { COR } from '../../../config/tema';
import { Etiqueta, Foco, Fogo, Onomatopeia, Poeira, Raios, Tinta, Vinheta } from '../../../effects/Efeitos';
import { Torre } from '../../../environments/FideliaNoite';
import { Comodo } from '../../../environments/Vizinhanca';
import { BalaoFesta, Faixa, Txt } from '../../../props/Festa';
import { ChapeuPadeiro } from '../../../props/Fidelia';
import { Bolo3, Microfone, Notas, Plugs } from '../../../props/Sono';
import { FitaBoca, Lembranca, OndasSino, Paraquedas, Selo, Sino } from '../../../props/Verdade';
import { Frigideira } from '../../../props/Zeca';
import { b, desde, fim, pal, pulso, sino } from '../voz';
import { C, danca, Florista, Marina, Medico, Nando, Padeiro, PracaDia, Prefeito, S } from './comum';
/** 13 · o sino da praça, com um pedaço de avião e um paraquedas pendurados */
export const OSino: C = ({ T }) => { const a = b(65.2), v = pal(14, 6); return (
  <Palco t={T} cam={{ x: kf(T, [[a, 560], [v, 560]]), y: kf(T, [[a, 1240], [a + 0.7, 1200], [v + 0.1, 560, 'io'], [b(70.6), 540]]), z: kf(T, [[a, 1.3], [v + 0.1, 1.36, 'io'], [pal(14, 9), 1.44, 'lin'], [pal(14, 9) + 0.16, 1.62, 'back'], [b(70.6), 1.68]]), rot: kf(T, [[a, -2], [b(70.6), 1.4]]) }}>
    <Camada prof={0.3}><rect x={-900} y={-900} width={2900} height={3800} fill="#9BDCFA" />{[0, 1, 2, 3, 4].map((i) => <g key={i} transform={`translate(${-200 + i * 380 + T * 9} ${240 + rand(i) * 620})`}><ellipse rx={170} ry={54} fill="#fff" /><ellipse cx={-50} cy={-40} rx={90} ry={56} fill="#fff" /></g>)}</Camada><Foco x={560} y={560} r={520} cor="#FFF3B0" o={0.45} />
    <Camada><Torre x={560} y={1760} s={1.36} txt="09:00" T={T} sino={osc(T, 0.5, 2.4)} /><g transform="translate(330 1010) rotate(-30)"><path d="M-60 -50 L-130 -200 H-40 L50 -50 Z" fill="#F0483E" {...S} strokeWidth={9} /><path d="M-90 -40 H110 Q130 20 100 60 H-90 Z" fill="#fff" {...S} strokeWidth={9} /></g>
      <g transform={`translate(0 ${osc(T, 0.5, 6)})`}><Paraquedas T={T} x={800} y={1090} s={0.66} rot={-14} /><Nando T={T} x={800} y={1540} s={0.74} rot={osc(T, 0.5, 6)} expr={[[0, 'vergonha'], [v, 'neutro']]} olhar={kf2(T, [[v - 0.3, [0, 0]], [v, [-0.7, -0.9], 'out']])} conta sombra={false} p={{ peE: [-10, 6, 10], peD: [14, -8, -12], maoE: T > v ? [-190, -120] : [-150, 90], formaE: 'aponta', rotE: T > v ? 235 : undefined, maoD: [120, 80] }} /></g></Camada><Vinheta o={0.42} />
  </Palco>); };
/** 14 · o barbeiro conserta o que não está quebrado */
export const Defeito: C = ({ T }) => { const a = b(70.6), v = pal(15, 4), hits = [a + 0.06, a + 0.36], h = hits.reduce((s, x) => s + (T > x ? 26 * Math.exp(-(T - x) * 9) : 0), 0), up = Math.max(...hits.map((x) => (T < x && T > x - 0.3 ? 1 - (x - T) / 0.3 : 0))), cur = mola(T, v + 0.1, 3, 8); return (
  <Palco t={T} tremor={h * 0.2} cam={{ x: 590, y: 960, z: kf(T, [[a, 0.94], [v, 0.98], [v + 0.16, 1.07, 'back'], [b(74.6), 1.1]]), rot: kf(T, [[a, 1.6], [b(74.6), -1]]) }}>
    <Camada prof={0.3}><rect x={-900} y={-900} width={2900} height={3800} fill="#9BDCFA" />{[0, 1, 2].map((i) => <ellipse key={i} cx={-100 + i * 560} cy={400 + rand(i) * 500} rx={220} ry={64} fill="#fff" />)}</Camada><Foco x={440} y={900} r={540} o={0.5} />
    <Camada><path d="M-200 2200 V360 Q-200 -40 440 -40 Q1080 -40 1080 360 V2200" fill="none" stroke={COR.linha} strokeWidth={196} /><path d="M-200 2200 V360 Q-200 -40 440 -40 Q1080 -40 1080 360 V2200" fill="none" stroke="#B98A6A" strokeWidth={178} /><path d="M440 60 V330" {...S} strokeWidth={26} /><Sino x={440} y={330} s={5} ang={Math.cos((T - a) * 26) * h * 0.22} curativo={T > v ? cur : 0} />
      <path d="M730 2100 L800 1150 M1010 2100 L950 1150" {...S} strokeWidth={34} /><path d="M730 2100 L800 1150 M1010 2100 L950 1150" stroke="#E0B070" strokeWidth={20} />{[1300, 1480, 1660, 1840].map((y) => <path key={y} d={`M${786 - (y - 1200) * 0.07} ${y} H${962 + (y - 1200) * 0.055}`} {...S} strokeWidth={24} />)}
      <Personagem d={BARBEIRO} t={T} x={880} y={1560} s={0.98} vira={-0.6} expr={[[0, 'foco'], [v, 'orgulho']]} olhar={[-0.8, 0]} sombra={false} p={{ maoE: T > v ? [-150, 40] : [-150 - up * 20, -40 - up * 170 + h], maoD: [110, 160], cotE: -0.6, cabRot: h * 0.2 }} itemE={T > v ? undefined : <g transform={`rotate(${-30 - up * 50 + h})`}><path d="M0 40 V-110" {...S} strokeWidth={26} /><path d="M0 40 V-110" stroke="#B97A44" strokeWidth={14} /><rect x={-62} y={-160} width={124} height={62} rx={12} fill="#8C93A8" {...S} /></g>} />
      {hits.map((x, i) => <Poeira key={i} x={640} y={820} p={(T - x) / 0.35} s={0.5} cor="#FFF3B0" />)}<Etiqueta txt="EM MANUTENÇÃO" x={400} y={1240} t={T} t0={a + 0.2} tam={56} rot={-6} cor="#FFC933" /></Camada><Vinheta o={0.44} />
  </Palco>); };
const RUA = [{ d: HOM1, x: 150, y: 1330, s: 0.6 }, { d: NAM1, x: 330, y: 1310, s: 0.58 }, { d: HOM3, x: 760, y: 1310, s: 0.58 }, { d: NAM3, x: 950, y: 1330, s: 0.6 }];
/** 15a · o Nando passeia por uma cidade estranhamente muda */
export const Mudos: C = ({ T }) => { const a = b(74.6), v = pal(16, 2); return (
  <Palco t={T} cam={{ x: kf(T, [[a, 440], [b(78.3), 620]]), y: 1000, z: kf(T, [[a, 1.16], [b(78.3), 1.08]]) }}>
    <PracaDia T={T} torre={540} hora="08:00" desf={(T - a) * 60} /><Foco x={540} y={1080} r={560} o={0.4} />
    <Camada>{RUA.map((q, i) => <Personagem key={i} d={q.d} t={T} x={q.x} y={q.y} s={q.s} vista={i % 2 ? 'frente' : 'costas'} expr="susto" olhar={[0.6, 0]} chapeu={i % 2 ? <FitaBoca rot={i * 3 - 4} /> : undefined} />)}
      <Nando T={T} conta={false} x={kf(T, [[a, 170], [b(78.3), 500]])} y={1700 - Math.abs(osc(T, 0.98, 16))} s={1.04} vira={0.4} expr={[[0, 'feliz'], [v + 0.3, 'confusao']]} olhar={T > v ? [osc(T, 1.1, 0.9), 0] : [0.7, 0]} p={{ ...danca(T), maoD: T > v ? [130, 120] : [190, -170 + osc(T, 2, 30)], formaD: 'aberta', cotD: -0.9, maoE: [-120, 170] }} /></Camada>
    <Camada prof={1.1}><Personagem d={HOM2} t={T} x={kf(T, [[a, 1300], [b(78.3), 985]])} y={1960} s={1.1} vira={-0.5} expr="susto" olhar={[-0.8, 0]} chapeu={<FitaBoca rot={-4} />} p={{ maoE: [-130, 160], maoD: [130, 160] }} /></Camada><Vinheta o={0.42} />
  </Palco>); };
/** 15b · todos de fita, e todos olham para ele ao mesmo tempo */
export const BocaTapada: C = ({ T }) => { const a = b(78.3), v = pal(16, 8), o: [number, number] = T > v ? [0, 0.1] : [0.9, -0.2]; const g = (i: number) => ({ olhar: o, expr: (T > v ? 'susto' : 'desconfianca') as 'susto', semPisca: T > v, p: { cabRot: T > v ? eco(T, v, 3, 6) * 6 : 6, maoE: [-120, 170] as [number, number], maoD: [120, 170] as [number, number] }, chapeu: <FitaBoca rot={[-5, 4, -3, 6, -2, 3][i]} /> }); return (
  <Palco t={T} cam={{ x: 540, y: kf(T, [[a, 1040], [v, 1030], [b(81.6), 1020]]), z: kf(T, [[a, 1.0], [v, 1.08], [v + 0.14, 1.2, 'back'], [b(81.6), 1.26]]), rot: T > v ? 0 : 2 }}>
    <PracaDia T={T} torre={540} hora="08:00" bandeiras={false} arvores={false} postes={false} /><Foco x={540} y={1050} r={600} o={0.42} />
    <Camada><Medico T={T} x={250} y={1510} s={0.9} {...g(0)} /><Prefeito T={T} x={800} y={1510} s={0.9} {...g(1)} /><Personagem d={BARBEIRO} t={T} x={530} y={1470} s={0.84} {...g(2)} />
      <Florista T={T} x={150} y={1850} s={1.12} {...g(3)} /><Padeiro T={T} x={555} y={1860} s={1.14} {...g(4)} chapeu={<><ChapeuPadeiro /><FitaBoca rot={-2} /></>} /><Personagem d={NAM2} t={T} x={950} y={1850} s={1.12} {...g(5)} />
      <Onomatopeia txt="MMMF!" x={300} y={760} t={T} t0={v + 0.62} tam={110} dur={0.8} cor="#fff" /></Camada><Vinheta o={0.5} />
  </Palco>); };
/** A cozinha: janela grande dando para a torre. `fora` é o que passa do lado de fora. */
export const Casa: React.FC<{ T: number; fora?: React.ReactNode; escuro?: number; ang?: number }> = ({ T, fora, escuro = 0, ang }) => <><Camada prof={0.82}><Comodo parede="#FFE3C2" listra="#FFD9AE" roda="#C97F4A" chao="#E3B98A" /></Camada><Camada prof={0.9}><clipPath id="janelacasa"><rect x={270} y={330} width={560} height={620} rx={16} /></clipPath><g clipPath="url(#janelacasa)"><rect x={270} y={330} width={560} height={620} fill="#9BDCFA" /><ellipse cx={360 + T * 5} cy={470} rx={110} ry={36} fill="#fff" /><path d="M230 960 V830 Q420 760 560 830 T900 800 V960 Z" fill="#8CCBA0" /><Torre x={560} y={1130} s={0.68} txt="09:00" T={T} sino={ang ?? sino(T)} />{fora}</g><rect x={270} y={330} width={560} height={620} rx={16} fill="none" stroke={COR.linha} strokeWidth={34} /><rect x={270} y={330} width={560} height={620} rx={16} fill="none" stroke="#fff" strokeWidth={20} /><path d="M236 310 H400 Q380 560 236 700 Z M864 310 H700 Q720 560 864 700 Z" fill="#7A3FF2" {...S} strokeWidth={9} /><rect x={210} y={286} width={680} height={34} rx={16} fill="#8A5230" {...S} /><rect x={240} y={950} width={620} height={40} rx={10} fill="#fff" {...S} strokeWidth={9} /></Camada>{escuro > 0 && <Camada prof={0}><rect x={-900} y={-900} width={3000} height={3800} fill="#1A0B35" opacity={escuro} /></Camada>}</>;
/** 16 · "tem alguma coisa hoje?" */
export const Hoje: C = ({ T }) => { const a = b(81.6), v = pal(17, 4); return (
  <Palco t={T} cam={{ x: 555, y: 1000, z: kf(T, [[a, 0.98], [v, 1.04], [v + 0.16, 1.1, 'back'], [b(86), 1.12]]) }}>
    <Casa T={T} /><Foco x={330} y={980} r={540} o={0.4} />
    <Camada>{['#F0483E', '#FFD93B', '#3FC1C9', '#7A3FF2', '#4FBF67'].map((c, i) => <BalaoFesta key={c} x={640 + i * 78} y={850 - Math.abs(i - 2) * -40 - (i % 2) * 60} s={0.9} cor={c} t={T} seed={i} fio={330} />)}<Marina T={T} x={790} y={1720} s={1.1} vira={-0.3} expr={[[0, 'susto'], [a + 0.5, 'feliz']]} olhar={[-0.7, 0]} tremor={0.7} p={{ maoE: [-70, 120], maoD: [40, 130], cotE: 0.9, cotD: 1.2 }} /><Nando T={T} x={300} y={1720} s={1.14} vira={0.35} expr={[[0, 'neutro'], [v, 'desconfianca']]} olhar={kf2(T, [[a, [0.8, 0]], [v - 0.3, [0.9, -0.7]], [v, [0.8, 0]]])} p={{ maoD: kf2(T, [[a, [130, 170]], [pal(17, 1), [130, 170]], [pal(17, 1) + 0.2, [180, 20], 'back']]), formaD: 'aberta', maoE: [-120, 170] }} /></Camada><Vinheta o={0.42} />
  </Palco>); };
/** 17 · "Nada." O bolo passa atrás. O sino toca. */
export const Nada: C = ({ T }) => { const a = b(86), v = pal(18, 2), t = desde(T, 5), c = kf(T, [[pal(18, 1) - 0.1, 1100], [v + 0.4, 420, 'lin'], [desdeT + 0.02, 400]]); return (
  <Palco t={T} tremor={t > 0 ? 5 * Math.exp(-t * 6) : 0} cam={{ x: kf(T, [[a, 620], [v, 600], [desdeT, 590], [desdeT + 0.16, 540, 'back']]), y: kf(T, [[a, 1010], [desdeT, 960], [desdeT + 0.16, 930, 'back']]), z: kf(T, [[a, 1.3], [v, 1.34], [desdeT, 1.3], [desdeT + 0.16, 1.04, 'back'], [b(94.3), 1.12]]) }}>
    <Casa T={T} fora={<g>{[-1, 0].map((i) => <BalaoFesta key={i} x={c + 190 + i * 60} y={760} s={0.7} cor={i ? '#F0483E' : '#4FBF67'} t={T} seed={i + 2} />)}<g transform={`translate(${c} ${1010 - Math.abs(osc(T, 1.8, 10))}) scale(.62)`}><Bolo3 T={T} /></g><g transform={`translate(${c + 150} ${1040 - Math.abs(osc(T, 1.8, 12))}) scale(.62)`}><g transform="translate(0 -120)"><ChapeuPadeiro /></g></g></g>} /><Foco x={t > 0 ? 540 : 700} y={t > 0 ? 640 : 960} r={540} o={0.42} />
    <Camada><Marina T={T} x={770} y={1720} s={1.16} vira={t > 0.1 ? 0 : -0.2} semPisca={t > 0} expr={[[0, 'radiante'], [pal(18, 1), 'neutro'], [v, 'feliz'], [desdeT + 0.05, 'susto'], [desdeT + 1.1, 'vergonha']]} olhar={t > 0.05 ? (t > 1.1 ? [0.9, 0.2] : [-0.8, -0.8]) : [-0.8, 0]} p={{ maoE: T > v ? [-190, 40] : [-100, 120], maoD: T > v ? [170, 40] : [90, 130], formaE: 'aberta', formaD: 'aberta', cabRot: t > 0 ? -5 : osc(T, 1.4, 4) }} /><Nando T={T} x={270} y={1730} s={1.14} vira={0.2} semPisca={t > 0} expr={[[0, 'desconfianca'], [desdeT + 0.08, 'surpresa'], [desdeT + 1.0, 'confusao']]} olhar={t > 0.05 ? (t > 1.0 ? [0, 0] : [0.7, -0.8]) : [0.8, 0]} p={{ maoE: [-120, 170], maoD: [130, 150], cabRot: t > 0 ? 6 : 0 }} /></Camada><OndasSino x={545} y={560} u={t} s={0.9} /><Vinheta o={0.44} />{t > 0 && t < 1.0 && <g transform={`translate(560 330) scale(${mola(T, desdeT, 3.4, 9)}) rotate(-6)`} opacity={1 - ramp(t, 0.85, 1)}><Txt tam={170} cor="#FFD93B" borda={COR.linha}>BLEM!</Txt></g>}
  </Palco>); };
const desdeT = fim(18) + 0.13;
/** 18 · "essa não fui EU" */
export const NaoFuiEu: C = ({ T }) => { const a = b(94.3), v = pal(19, 4); return (
  <Palco t={T} cam={{ x: 540, y: kf(T, [[a, 1000], [b(99.9), 960]]), z: kf(T, [[a, 1.1], [v, 1.3, 'lin'], [v + 0.14, 1.52, 'back'], [b(99.9), 1.58]]), rot: kf(T, [[a, 0], [v, -2], [v + 0.14, 3, 'back']]) }}>
    <Casa T={T} escuro={ramp(T, a, v) * 0.5} /><Foco x={540} y={980} r={500} o={0.5} />
    <Camada><Nando T={T} x={540} y={1740} s={1.26} semPisca expr={[[0, 'confusao'], [pal(19, 1), 'desconfianca'], [v, 'susto']]} olhar={kf2(T, [[a, [0.8, -0.6]], [a + 0.6, [0, 0], 'out'], [pal(19, 1), [0.5, -0.4]], [v, [0, 0], 'out']])} p={{ cotD: T > v - 0.1 ? 1 : -0.9, maoD: kf2(T, [[a, [140, 170]], [a + 0.25, [176, -70], 'back'], [pal(19, 1) + 0.2, [170, -60]], [v, [40, 70], 'back']]), formaD: T > v - 0.1 ? 'aponta' : 'aberta', rotD: T > v - 0.1 ? 250 : undefined, maoE: T > v ? [-40, 80] : [-130, 170], formaE: T > v ? 'aberta' : 'relax', naFrente: true }} /></Camada><Vinheta o={0.5} />
  </Palco>); };
/** 19 · "A minha mulher… MENTE." */
export const ElaMente: C = ({ T }) => { const a = b(99.9), v = pal(20, 3), k = T >= v - 0.03; return (
  <Palco t={T} tremor={k ? 7 * Math.exp(-(T - v) * 4) : 0} cam={{ x: 540, y: kf(T, [[a, 1080], [v, 1060], [b(104.4), 1030]]), z: kf(T, [[a, 1.2], [v - 0.03, 1.34, 'lin'], [v + 0.1, 1.76, 'back'], [b(104.4), 1.9]]), rot: k ? -5 : 0 }}>
    {k ? <Camada prof={0}><Raios t={T} c1="#3B0A24" c2="#7E1638" cy={1000} n={14} vel={0.04} /></Camada> : <Casa T={T} escuro={0.72} />}<Foco x={540} y={1000} r={460} cor={k ? '#FF8A7A' : '#FFE9B0'} o={0.6} />
    <Camada><Marina T={T} x={540} y={1760} s={1.24} semPisca vira={k ? 0 : 0.5} expr={[[0, 'feliz'], [v - 0.03, 'maldade']]} olhar={k ? [0, 0] : [0.8, 0]} p={{ maoE: k ? [-60, 6] : [-120, 170], maoD: k ? [60, 6] : [120, 170], naFrente: true, cabRot: k ? 6 : osc(T, 0.5, 4) }} /></Camada>{k && <Tinta cor="#FF2B4E" modo="soft-light" o={0.35} />}<Vinheta o={0.78} cor="#12041C" />
  </Palco>); };
/** 20 · tudo gira */
export const MaisMentira: C = ({ T }) => { const a = b(104.4); return (
  <Palco t={T} cam={{ x: 540, y: 960, z: kf(T, [[a, 1.1], [b(108.3), 1.3, 'in']]) }}>
    <Camada prof={0}><Raios t={T} c1="#2A1A6E" c2="#4527A8" cy={960} n={12} vel={0.22} /></Camada><Foco x={540} y={1000} r={520} o={0.5} />
    <Camada>{Array.from({ length: 7 }, (_, i) => { const w = (i / 7) * 6.283 + (T - a) * 2.1, r = 470 - ramp(T, a, b(108.3), 'in') * 120; return <g key={i} transform={`translate(${540 + Math.cos(w) * r * 0.86} ${940 + Math.sin(w) * r * 1.25}) rotate(${osc(T, 0.4, 12, i * 0.2)}) scale(.8)`}><rect x={-120} y={-140} width={240} height={280} rx={16} fill="#fff" {...S} strokeWidth={9} /><clipPath id={`lemb${i}`}><rect x={-98} y={-118} width={196} height={196} /></clipPath><rect x={-98} y={-118} width={196} height={196} fill={['#FFD98A', '#BDEBFA', '#FFC2D6', '#C9F2D0'][i % 4]} /><g clipPath={`url(#lemb${i})`}><Marina T={T} x={0} y={370} s={0.66} fala={0} expr={(['feliz', 'radiante', 'orgulho', 'feliz', 'surpresa', 'radiante', 'feliz'] as const)[i]} olhar={[0, 0]} sombra={false} /></g><Txt y={122} tam={40} cor={COR.vermelho}>?</Txt></g>; })}
      <Nando T={T} x={540} y={1640} s={1.02} semPisca expr="desespero" olhar={[Math.cos(T * 7) * 0.8, Math.sin(T * 7) * 0.6]} p={{ maoE: [-150, -120], maoD: [150, -120], cotE: -0.9, cotD: -0.9, formaE: 'aberta', formaD: 'aberta', naFrente: true, cabRot: osc(T, 1, 7) }} /></Camada><Vinheta o={0.56} cor="#12083A" />
  </Palco>); };
/** 21 · o presente de casamento */
export const OPresente: C = ({ T }) => { const a = b(108.3), v = pal(22, 1), t = desde(T, 6); return (
  <Palco t={T} cam={{ x: 540, y: 990, z: kf(T, [[a, 1.02], [v, 1.12], [v + 0.16, 1.26, 'back'], [b(113.2), 1.3]]) }}>
    <Casa T={T} ang={sino(T)} /><Foco x={500} y={980} r={540} o={0.42} />
    <Camada><Nando T={T} x={930} y={1720} s={0.92} vira={-0.4} expr="radiante" olhar={[-0.8, 0]} p={{ maoE: [-60, 40], maoD: [60, 40], formaE: 'punho', formaD: 'punho', naFrente: true, quadril: pulso(T) * 14 }} /><Marina T={T} x={370} y={1720} s={1.12} semPisca={t > 0} expr={[[0, 'surpresa'], [a + 0.3, 'decepcao'], [v - 0.06, 'radiante'], [desde1 + 0.3, 'vergonha']]} olhar={t > 0.3 ? [-0.9, 0] : kf2(T, [[a, [0.3, 0.6]], [v, [0.8, 0], 'out']])} tremor={T > v ? 0.9 : 0} p={{ maoE: [-110, 110], maoD: kf2(T, [[a, [90, 90]], [a + 0.34, [205, 60], 'back']]), formaD: 'segura' }} itemD={<g><Frigideira s={0.86} rot={10} /><path d="M-10 0 q-50 -44 -56 -4 q8 30 56 8 q50 24 58 -6 q-4 -42 -58 2 Z" fill="#F0483E" {...S} /></g>} /><g transform="translate(300 1480)"><path d="M-150 -60 H150 V170 H-150 Z" fill="#FF8FB4" {...S} strokeWidth={9} /><path d="M-24 -60 H24 V170 H-24 Z" fill="#FFD93B" {...S} /></g></Camada><Lembranca txt="CASAMENTO" /><Selo u={t} />
  </Palco>); };
const desde1 = fim(22) + 0.13;
/** 22 · ele canta; ela, de protetor */
export const Canta: C = ({ T }) => { const a = b(113.2), v = pal(23, 3), t = desde(T, 7); return (
  <Palco t={T} tremor={T < v ? 5 : 0} cam={{ x: kf(T, [[a, 440], [v - 0.1, 470], [v + 0.12, 640, 'back']]), y: 990, z: kf(T, [[a, 1.18], [v - 0.1, 1.1], [v + 0.12, 1.3, 'back'], [b(118.2), 1.34]]), rot: kf(T, [[a, -3], [v, 2]]) }}>
    <Casa T={T} ang={sino(T)} /><Foco x={T < v ? 330 : 740} y={980} r={520} o={0.44} />
    <Camada><Nando T={T} x={290} y={1700} s={1.14} semPisca expr="esforco" fala={0.6 + 0.5 * Math.abs(osc(T, 1.3, 1))} rot={osc(T, 0.98, 4)} p={{ maoD: [96, 0], cotD: 0.8, maoE: [-210, -150 + osc(T, 0.98, 26)], formaE: 'aberta', cotE: -0.9, naFrente: true, cabRot: -8 + osc(T, 0.98, 7) }} itemD={<Microfone y={-60} s={1} rot={-20} />} /><Marina T={T} x={800} y={1720} s={1.12} vira={-0.15} semPisca={t > 0} expr={[[0, 'esforco'], [pal(23, 0), 'feliz'], [v, 'radiante'], [desde2 + 0.3, 'vergonha']]} olhar={t > 0.3 ? [0.9, 0.1] : [-0.7, 0]} chapeu={<Plugs />} p={{ maoE: [-60, 40], maoD: [60, 40], formaE: 'aberta', formaD: 'aberta', sq: 1 - Math.abs(osc(T, 2, 0.02)), naFrente: true }} /><Notas T={T} x={430} y={900} />
      <g transform="translate(560 1490)"><path d="M-46 -120 L-34 0 H34 L46 -120 Z" fill="#D8F3FB" fillOpacity={0.85} {...S} />{T > a + 0.6 && <path d="M-20 -116 l14 36 l-18 26 l22 24 l-10 28 M10 -116 l-10 30 l24 30" fill="none" {...S} strokeWidth={5} />}</g></Camada><Lembranca txt="NOSSO JANTAR" /><Selo u={t} x={330} y={520} />
  </Palco>); };
const desde2 = fim(23) + 0.13;
/** 23 · "Eu não tô BRAVA." */
export const Brava: C = ({ T }) => { const a = b(118.2), v = pal(24, 3), t = desde(T, 8), q = ramp(T, a, v); return (
  <Palco t={T} tremor={T > v ? 9 * Math.exp(-(T - v) * 2.4) + 2 : 2} cam={{ x: 540, y: kf(T, [[a, 1000], [v, 980], [v + 0.14, 960, 'back']]), z: kf(T, [[a, 1.04], [v, 1.16, 'lin'], [v + 0.14, 1.44, 'back'], [b(123.9), 1.36]]) }}>
    <Casa T={T} ang={sino(T)} escuro={0.3 * q} /><Foco x={540} y={980} r={560} cor="#FF9E4A" o={0.5} />
    <Camada>{[-250, -130, 0, 130, 250].map((x, i) => <Fogo key={x} x={540 + x} y={1720} s={(2.2 + (i % 2) * 0.9) * (0.5 + q * 0.9) * (T > v ? 1.25 : 1)} t={T + i * 0.2} />)}<Nando T={T} x={190} y={1640} s={0.84} expr="medo" olhar={[0.9, -0.2]} tremor={2} p={{ maoE: [-60, 60], maoD: [60, 60], naFrente: true }} itemD={<g><path d="M-70 -20 Q0 34 70 -20 L52 -10 L38 -28 L18 -8 L0 -30 L-22 -8 L-44 -26 Z" fill="#fff" {...S} /></g>} /><Marina T={T} x={570} y={1740} s={1.24} semPisca expr={[[0, 'raiva'], [a + 0.4, 'radiante'], [v, 'furia']]} olhar={T > v ? [0, 0] : [-0.6, 0]} tremor={2.4} p={{ maoE: [-110, 180], maoD: [110, 180], formaE: 'punho', formaD: 'punho' }} chapeu={<g>{[-90, 0, 90].map((x, i) => <Fogo key={x} x={x} y={-130 - (i === 1 ? 30 : 0)} s={1.1 + (T > v ? 0.6 : 0)} t={T + i * 0.3} />)}</g>} />{[0, 1, 2, 3].map((i) => <Fogo key={i} x={100 + i * 290} y={1900} s={2.6 * (0.4 + q)} t={T + i * 0.17} />)}</Camada><Lembranca txt="A LOUÇA" /><Selo u={t} />
  </Palco>); };
void HOM2; void Faixa;
