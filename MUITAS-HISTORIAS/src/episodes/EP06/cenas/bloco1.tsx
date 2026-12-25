import React from 'react';
import { Camada, Palco } from '../../../camera/Camera';
import { caminhada, clamp, eco, kf, kf2, mix, mola, osc, ramp, rand, velocidade } from '../../../animations/anim';
import { poseAndar } from '../../../characters/Personagem';
import { ZECA_BANHO } from '../../../config/personagens';
import { Etiqueta, Foco, LinhasVel, Onomatopeia, Poeira, Poof, Raio, Raios, Tinta, Vinheta } from '../../../effects/Efeitos';
import { BanheiroZ } from '../../../environments/CasaVo';
import { Praca } from '../../../environments/Praca';
import { Txt } from '../../../props/Festa';
import { Banheira, Bigorna, Chamuscado, DentesPiano, Esqueleto, Foice, Pernocas, Passaros, Piano, SombraCai, Tubarao, Xicara } from '../../../props/Zeca';
import { b, fala, pal } from '../voz';
import { C, Morte, Riscos, S, Zeca } from './comum';
const HIT = b(1);
/** Rua do piano. Funciona com tempo negativo: é também o último plano (o fim emenda no começo). */
export const Abertura: C = ({ T }) => { const q = ramp(T, HIT - 1.5, HIT, 'in'), v = velocidade(1.1) * 0.98, xz = 540 + Math.min(0, T - HIT + 0.12) * v, on = pal(0, 5); return (
  <Palco t={T + 5} tremor={T > HIT ? 26 * Math.exp(-(T - HIT) * 5) : 0} cam={{ x: 540, y: kf(T, [[-1.6, 1010], [HIT, 990], [HIT + 0.12, 930, 'out'], [b(6), 1000]]), z: kf(T, [[-1.6, 1.12], [HIT, 1.06], [HIT + 0.1, 0.96, 'out'], [1.2, 1.0], [b(6), 1.1, 'lin']]) }}>
    <Praca t={T + 5} moveis={false} />
    <Camada><SombraCai x={mix(xz, 540, q)} y={1700} p={q} w={430} />
      {T < HIT ? <Zeca T={T + 5} vista="lado" x={xz} y={1700} s={1} expr={[[0, 'radiante'], [5 + HIT - 0.2, 'susto']]} olhar={T > HIT - 0.2 ? [0.2, -1] : [0.6, 0]} p={{ ...poseAndar(caminhada(T * 1.1 + 3)), ...(T > HIT - 0.2 ? { cabRot: -14 } : {}) }} /> : <Pernocas x={540} y={1700} t={T} />}
      <Piano x={540} y={kf(T, [[HIT - 0.42, -300], [HIT, 1690, 'in']]) + eco(T, HIT, 5, 7) * -30} rot={kf(T, [[HIT - 0.4, -12], [HIT, 0, 'in']]) + eco(T, HIT, 4, 6) * 4 - (T > HIT ? 3 : 0)} s={1.16} quebra={T > HIT ? 1 : 0} />
      {T > HIT && Array.from({ length: 8 }, (_, i) => { const u = T - HIT, vx = (rand(i) - 0.5) * 1300, y = -900 * u - rand(i + 4) * 700 * u + 2300 * u * u; return <rect key={i} x={-20} y={-44} width={40} height={88} rx={6} fill={i % 3 ? '#fff' : '#2A2044'} {...S} transform={`translate(${540 + vx * Math.min(u, 0.9)} ${Math.min(1760 + rand(i) * 40, 1450 + y)}) rotate(${Math.min(u, 0.9) * 500 * (rand(i + 2) - 0.5) + i * 30})`} />; })}
      <Poeira x={540} y={1720} p={ramp(T, HIT, HIT + 0.8, 'lin')} s={2.3} /></Camada>
    <Onomatopeia txt="PLÉÉÉM!" x={540} y={640} t={T} t0={HIT} dur={0.62} tam={190} />
    <Etiqueta txt="11 VEZES" x={540} y={520} t={T} t0={on} tam={112} rot={-6} />
    <Vinheta o={0.3} />
  </Palco>); };
/** a semana: segunda já foi cheia */
export const Terca: C = ({ T }) => { const D = ['SEG', 'TER', 'QUA', 'QUI', 'SEX', 'SÁB']; const t0 = b(6); return (
  <Palco t={T} cam={{ x: 540, y: 960, z: kf(T, [[t0, 1.16], [t0 + 0.3, 1.02, 'back'], [b(8.5), 1.07, 'lin']]) }}>
    <Camada><rect x={-100} y={-100} width={1300} height={2200} fill="#7A3FF2" /><Raios t={T} c1="#7436EC" c2="#8450F5" cx={540} cy={900} /><Foco x={540} y={840} r={760} o={0.5} />
      <g transform={`translate(540 880) rotate(${-2 + eco(T, t0, 3, 5) * 3})`}><rect x={-450} y={-440} width={920} height={900} rx={30} fill="#2A2044" opacity={0.4} /><rect x={-460} y={-460} width={920} height={900} rx={30} fill="#FFFDF2" {...S} strokeWidth={11} /><path d="M-460 -430 Q-460 -460 -430 -460 H430 Q460 -460 460 -430 V-310 H-460 Z" fill="#F0483E" {...S} strokeWidth={11} /><Txt y={-352} tam={84} cor="#fff">ESTA SEMANA</Txt>
        {D.map((d, i) => { const x = -300 + (i % 3) * 300, y = -130 + Math.floor(i / 3) * 360; return <g key={d} transform={`translate(${x} ${y})`}><rect x={-134} y={-150} width={268} height={330} rx={18} fill={i === 1 ? '#FFE28A' : '#F4EFFF'} {...S} /><Txt y={-84} tam={64}>{d}</Txt>{i < 2 && Array.from({ length: i ? 4 : 7 }, (_, k) => { const tk = t0 + 0.04 + (i * 7 + k) * 0.045, m = mola(T, tk, 4, 12); return T > tk ? <g key={k} transform={`translate(${-84 + (k % 4) * 56} ${-10 + Math.floor(k / 4) * 76}) scale(${m})`}><path d="M-18 -18 L18 18 M18 -18 L-18 18" stroke="#F0483E" strokeWidth={14} strokeLinecap="round" /></g> : null; })}</g>; })}
        {T > pal(1, 3) - 0.05 && <ellipse cx={0} cy={-130} rx={176} ry={204} fill="none" stroke="#F0483E" strokeWidth={17} strokeLinecap="round" pathLength={100} strokeDasharray={`${ramp(T, pal(1, 3) - 0.05, pal(1, 3) + 0.22) * 104} 200`} transform="rotate(-7 0 -130)" />}</g></Camada>
    <Vinheta o={0.36} />
  </Palco>); };
/** sai do piano com as teclas nos dentes */
export const ToBem1: C = ({ T }) => { const t0 = pal(2) - 0.12, s = mola(T, t0, 3, 7); return (
  <Palco t={T} cam={{ x: 540, y: kf(T, [[4.3, 1060], [6.1, 1010]]), z: kf(T, [[4.3, 1.1], [6.2, 1.24, 'lin']]) }} tremor={T > t0 ? 5 * Math.exp(-(T - t0) * 5) : 0}>
    <Praca t={T} moveis={false} desf={3} />
    <Camada><SombraCai x={540} y={1700} p={1} w={420} /><Zeca T={T} x={540} y={mix(1960, 1400, s)} s={1.05} rot={eco(T, t0, 2.2, 3) * 7} semPisca expr={[[0, 'radiante']]} p={{ maoD: [170, kf(T, [[t0 + 0.1, 160], [t0 + 0.35, -70, 'back']])], formaD: 'joinha', rotD: 0, sq: kf(T, [[t0, 1.25], [t0 + 0.3, 0.92], [t0 + 0.5, 1]]), cabRot: osc(T, 1.4, 5) }} chapeu={<DentesPiano abre={fala(T, 'z')} />} />
      <Piano x={540} y={1690} s={1.16} rot={-3} quebra={1} /><Pernocas x={540} y={1700} t={T} />{T > t0 + 0.4 && <Passaros t={T} x={540} y={640} />}<Poof x={540} y={1000} p={ramp(T, t0, t0 + 0.5, 'lin')} s={1.7} /></Camada>
    <Vinheta o={0.3} />
  </Palco>); };
export const ORaio: C = ({ T }) => { const h = b(13), dep = T > h + 0.3, cl = T > h && T < h + 0.3, v = Math.floor((T - h) * 20) % 2 === 0; return (
  <Palco t={T} tremor={cl ? 20 : 0} cam={{ x: 540, y: 980, z: kf(T, [[6.1, 1.0], [h, 1.1], [h + 0.06, 1.24, 'out'], [b(15), 1.16]]) }}>
    <Praca t={T} moveis={false} k={0.25} /><Tinta cor="#33306B" o={0.4} />
    <Camada>{[-60, 240, 540, 840, 1120].map((x, i) => <ellipse key={i} cx={x + osc(T, 0.2, 14, i * 0.2)} cy={210 + (i % 2) * 50} rx={260} ry={130} fill="#5B5678" {...S} strokeWidth={9} />)}</Camada>
    {cl && <Tinta cor={v ? '#FFFBE0' : '#3A1A7A'} o={0.9} />}
    <Camada>{cl && <Raio a={[620, 160]} b={[552, 860]} t={T} w={34} cor="#FFE14A" amp={90} />}
      {cl && v ? <g transform="translate(540 1690) scale(1.05)"><Esqueleto /></g> : <Zeca T={T} x={540} y={1690} s={1.05} semPisca={dep} expr={dep ? 'confusao' : [[0, 'feliz'], [h - 0.18, 'surpresa']]} olhar={T < h ? [0.2, -1] : [0, 0]} p={dep ? { maoE: [-150, 190], maoD: [150, 190], cabRot: osc(T, 9, 2) } : { maoD: [150, -60], maoE: [-150, 90], cabRot: -6 }} itemD={<g transform="scale(1.1)"><path d="M0 60 V-290" {...S} strokeWidth={17} />{!dep && <path d="M-230 -270 Q-190 -460 0 -470 Q190 -460 230 -270 Q190 -310 150 -270 Q110 -310 76 -270 Q40 -310 0 -270 Q-40 -310 -76 -270 Q-110 -310 -150 -270 Q-190 -310 -230 -270 Z" fill="#F0483E" {...S} strokeWidth={9} />}{dep && <path d="M0 -270 L-190 -330 M0 -270 L-90 -420 M0 -270 L90 -420 M0 -270 L190 -330" {...S} strokeWidth={9} />}</g>} chapeu={dep ? <Chamuscado t={T} /> : undefined} />}
      {dep && <Poof x={540} y={930} p={ramp(T, h + 0.3, h + 1.0, 'lin')} s={2} cor="#8A8699" />}</Camada>
    <Onomatopeia txt="ZÁÁÁS!" x={480} y={560} t={T} t0={h} dur={0.6} tam={170} />
    <Vinheta o={0.4} />
  </Palco>); };
export const ABigorna: C = ({ T }) => { const h = b(16.5), sq = kf(T, [[h - 0.02, 1], [h + 0.03, 0.12, 'out'], [h + 0.38, 0.14], [h + 0.47, 1.35, 'out'], [h + 0.62, 0.9], [h + 0.74, 1]]); return (
  <Palco t={T} tremor={T > h ? 24 * Math.exp(-(T - h) * 6) : 0} cam={{ x: 540, y: 1000, z: kf(T, [[7.6, 1.08], [h, 1.12], [h + 0.08, 1.0, 'out'], [b(18), 1.08]]) }}>
    <Praca t={T} moveis={false} seed={9} />
    <Camada><SombraCai x={540} y={1700} p={ramp(T, 7.6, h)} w={360} />
      <g transform={`translate(540 1700) scale(${1 + (1 - Math.min(1, sq)) * 0.9} ${sq})`}><Zeca T={T} x={0} y={0} s={1.02} semPisca expr={T < h - 0.1 ? 'feliz' : 'susto'} olhar={[0, T < h ? -0.8 : 0]} p={{ maoD: [120, -10], maoE: [-180, 150] }} itemD={<g transform="translate(0 -30)"><path d="M-34 0 L0 90 L34 0 Z" fill="#E0A05A" {...S} /><circle cy={-26} r={46} fill="#FF8FB4" {...S} /><circle cy={-78} r={34} fill="#FFF6E6" {...S} /></g>} /></g>
      <Bigorna x={540} y={T < h ? kf(T, [[h - 0.36, -200], [h, 1660, 'in']]) : kf(T, [[h, 1590], [h + 0.38, 1590], [h + 0.54, 300, 'out'], [h + 0.8, -300]])} s={1.25} rot={T > h + 0.38 ? (T - h - 0.38) * 90 : 0} />
      <Poeira x={540} y={1720} p={ramp(T, h, h + 0.7, 'lin')} s={2} /></Camada>
    <Onomatopeia txt="TÓIM!" x={430} y={700} t={T} t0={h} dur={0.6} tam={190} cor="#fff" />
    <Vinheta o={0.3} />
  </Palco>); };
/** a barbatana passa atrás; no "BANHEIRO" ele sobe */
export const OTubarao: C = ({ T }) => { const h = pal(5, 5), s = mola(T, h - 0.04, 2.4, 6), fx = kf(T, [[9.2, 900], [9.9, 180], [h - 0.05, 700]]); return (
  <Palco t={T} tremor={T > h ? 10 * Math.exp(-(T - h) * 4) : 0} cam={{ x: kf(T, [[9.2, 500], [h, 540]]), y: kf(T, [[9.2, 1050], [h, 1050], [h + 0.2, 960, 'out']]), z: kf(T, [[9.2, 1.18], [h, 1.24], [h + 0.2, 1.0, 'back'], [b(23), 1.06]]) }}>
    <BanheiroZ />
    <Camada>
      {T > h - 0.05 && <Tubarao x={700} y={mix(1700, 1290, s)} s={1.35} t={T} boca={kf(T, [[h, 0.3], [h + 0.2, 1, 'back'], [h + 1, 1], [h + 1.12, 0.2], [h + 1.24, 1]])} />}
      {T < h - 0.02 && <path d={`M${fx - 70} 1290 Q${fx} 1240 ${fx + 40} 1130 Q${fx + 74} 1230 ${fx + 70} 1290 Z`} fill="#6FA6C9" {...S} strokeWidth={9} />}
      <Zeca d={ZECA_BANHO} T={T} x={320} y={1560} s={1} sombra={false} expr={[[0, 'feliz'], [h + 0.16, 'neutro'], [h + 0.44, 'medo']]} olhar={kf2(T, [[h, [0, -0.3]], [h + 0.16, [0, 0]], [h + 0.44, [0.9, -0.7], 'out']])} vira={kf(T, [[h + 0.3, 0], [h + 0.44, 0.5, 'back']])} p={{ maoE: [-60, 60 + osc(T, 3, T < h ? 34 : 0)], maoD: [110, 130], cabRot: T < h ? osc(T, 1.96, 7) : 0, cotE: -0.6 }} itemE={<g transform="translate(-10 -30) rotate(-20)"><path d="M0 60 V-60" {...S} strokeWidth={25} /><path d="M0 60 V-60" stroke="#F59A3C" strokeWidth={13} strokeLinecap="round" /><rect x={-34} y={-120} width={68} height={64} rx={14} fill="#FFD93B" {...S} /></g>} chapeu={<path d="M-120 -120 C-150 -200 -60 -250 0 -214 C60 -260 150 -200 116 -122 Q0 -160 -120 -120 Z" fill="#EAF8FF" {...S} />} />
      <Banheira x={540} y={1330} s={1.18} t={T} />
      <g transform={`translate(880 ${1290 + osc(T, 0.8, 10)}) rotate(${osc(T, 0.6, 7)})`}><path d="M-56 0 C-60 -44 -20 -50 6 -34 C6 -76 66 -76 62 -34 C74 10 40 30 0 28 C-30 28 -52 20 -56 0 Z" fill="#FFD93B" {...S} /><path d="M60 -46 l26 8 l-24 12 Z" fill="#F59A3C" {...S} strokeWidth={5} /><circle cx={42} cy={-48} r={5} fill="#2A2044" /></g></Camada>
    <Onomatopeia txt="NHAAAC!" x={400} y={430} t={T} t0={h + 0.02} dur={0.75} tam={150} />
    <Vinheta o={0.3} />
  </Palco>); };
/** chegada solene que dá em nada */
export const ElaAparece: C = ({ T }) => { const h = b(24.5), s = mola(T, h, 2, 6); return (
  <Palco t={T} cam={{ x: 540, y: kf(T, [[11.7, 1100], [14, 930]]), z: kf(T, [[11.7, 1.0], [14.1, 1.17, 'lin']]) }} tremor={T > h ? 9 * Math.exp(-(T - h) * 3) : 4}>
    <Praca t={T} moveis={false} k={kf(T, [[11.75, 0.1], [h, 0.85]])} /><Tinta cor="#1B1650" o={ramp(T, 11.75, h) * 0.45} /><Foco x={540} y={1000} r={560} cor="#A98BFF" o={ramp(T, h - 0.3, h + 0.3) * 0.6} />
    <Camada>{T > h && <Morte T={T} x={540} y={mix(2300, 1700, s)} s={1.18} foice="" expr={[[0, 'maldade'], [h + 0.62, 'decepcao'], [13.1, 'dormindo'], [13.6, 'decepcao']]} semPisca olhar={T > h + 0.62 ? [0, 0.5] : [0, 0]} p={{ maoD: kf2(T, [[h, [230, 160]], [h + 0.55, [230, 160]], [h + 0.8, [120, 170], 'back'], [13.05, [40, 62], 'io'], [13.55, [120, 170]]]), cotD: 0.9, naFrente: T > h + 0.56, cabRot: kf(T, [[h + 0.5, 0], [h + 0.8, 6, 'back']]), inclina: kf(T, [[h + 0.5, 0], [h + 0.9, -3]]) }} itemD={T > h + 0.56 ? <Xicara t={T} s={0.9} y={40} /> : undefined} />}
      {[0, 1, 2, 3, 4].map((i) => <Poof key={i} x={200 + i * 170} y={1690 - (i % 2) * 60} p={ramp(T, h - 0.1 + i * 0.05, h + 1.0 + i * 0.05, 'lin')} s={2.2} cor={i % 2 ? '#7A5BD6' : '#A98BFF'} />)}</Camada>
    <Etiqueta txt="A MORTE" x={540} y={410} t={T} t0={h + 0.3} tam={106} rot={-4} />
    <Vinheta o={0.5} />
  </Palco>); };
export const DeNovo: C = ({ T }) => (
  <Palco t={T} cam={{ x: kf(T, [[14, 620], [15.85, 620], [16.0, 470, 'out']]), y: 1010, z: kf(T, [[14, 1.08], [15.85, 1.12], [16.0, 1.2, 'back'], [17, 1.22]]) }}>
    <Praca t={T} moveis={false} k={0.35} /><Tinta cor="#4A3F9A" o={0.2} />
    <Camada><Morte T={T} x={810} y={1690} s={1.05} foice="" vira={-0.4} expr={[[0, 'decepcao'], [15.95, 'dormindo']]} olhar={[-0.8, 0.4]} p={{ maoD: [110, 180], cabRot: osc(T, 0.4, 3), inclina: -3, maoE: [-180, 110], naFrente: true }} itemE={<Foice s={0.92} rot={0} />} itemD={<Xicara t={T} s={0.8} y={40} />} />
      <Zeca T={T} x={270} y={1700} s={1.02} semPisca expr={[[0, 'vergonha'], [15.9, 'confusao']]} vira={0.4} olhar={[0.8, -0.1]} chapeu={<Chamuscado t={T} />} p={{ sq: 0.94, maoE: [-150, 200], maoD: T > 15.85 ? [150, 60] : [130, 200], formaD: 'aberta', rotD: -30 }} />
      <Passaros t={T} x={290} y={840} /></Camada>
    <Vinheta o={0.36} />
  </Palco>);
const Visor: React.FC<{ T: number; txt: string; ruim: boolean; children?: React.ReactNode; t0: number }> = ({ T, txt, ruim, children, t0 }) => <g transform={`translate(${ruim ? osc(T, 16, 9) * Math.exp(-(T - t0) * 5) : 0} 0)`}><path d="M540 1300 V2100 M540 -100 V300" {...S} strokeWidth={112} /><path d="M540 1300 V2100 M540 -100 V300" stroke="#A9683C" strokeWidth={92} /><rect x={190} y={270} width={700} height={1080} rx={90} fill="#2A2044" {...S} strokeWidth={14} /><rect x={216} y={296} width={648} height={1028} rx={74} fill="#3E3468" /><rect x={262} y={350} width={556} height={330} rx={26} fill={ruim ? '#FF5B4E' : '#BFE8C4'} {...S} strokeWidth={11} /><Txt x={540} y={ruim ? 550 : 480} tam={ruim ? 86 : 62} cor={ruim ? '#fff' : '#1F5B3A'}>{txt}</Txt>{!ruim && [0, 1, 2].map((i) => <circle key={i} cx={470 + i * 70} cy={580 - Math.max(0, osc(T, 1.96, 24, -i * 0.15))} r={18} fill="#1F5B3A" />)}{Array.from({ length: 9 }, (_, i) => <rect key={i} x={282 + (i % 3) * 180} y={750 + Math.floor(i / 3) * 130} width={150} height={96} rx={22} fill="#CFC6EE" {...S} />)}<circle cx={810} cy={320} r={13} fill={ruim ? '#FF5B4E' : '#8FF0A8'} />{children}</g>;
/** a foice é uma maquininha */
export const Encosta: C = ({ T }) => { const r = pal(10) - 0.2, ruim = T > r, d = kf(T, [[17.2, 1], [17.75, 0, 'back'], [r + 0.06, 0], [r + 0.3, 0.5, 'out']]); return (
  <Palco t={T} cam={{ x: 540, y: kf(T, [[16.8, 1000], [19.5, 860]]), z: kf(T, [[16.8, 0.98], [r, 1.08], [r + 0.1, 1.2, 'back'], [19.5, 1.22]]) }} tremor={ruim ? 8 * Math.exp(-(T - r) * 6) : 0}>
    <Praca t={T} moveis={false} k={0.35} desf={9} /><Tinta cor={ruim ? '#8A1E3A' : '#4A3F9A'} o={0.3} />
    <Camada><Visor T={T} txt={ruim ? 'RECUSADO' : T > 17.75 ? 'LENDO ALMA' : 'ENCOSTE'} ruim={ruim} t0={r} />
      <g transform={`translate(${860 + d * 380} ${1130 + d * 420}) rotate(-142)`}><path d="M-60 0 H-900" {...S} strokeWidth={168} strokeLinecap="butt" /><path d="M-60 0 H-900" stroke="#FFC933" strokeWidth={152} /><g><path d="M0 0 H190" {...S} strokeWidth={82} /><path d="M0 0 H190" stroke="#D9986A" strokeWidth={67} strokeLinecap="round" /><circle r={104} fill="#D9986A" {...S} strokeWidth={9} /><path d="M20 0 H190" stroke="#D9986A" strokeWidth={67} strokeLinecap="round" /></g></g></Camada>
    <Riscos T={T} t0={r} x={540} y={800} r={640} cor="#FF9C92" />
    <Vinheta o={0.42} />
  </Palco>); };
/** testa a bochecha inteira */
export const Aproximacao: C = ({ T }) => { const h = b(41), g = kf(T, [[19.4, 0], [20.55, 0.2], [20.8, 1, 'back']]), ruim = T > h; return (
  <Palco t={T} cam={{ x: 540, y: 960, z: kf(T, [[19.4, 1.02], [h, 1.1], [h + 0.08, 1.18, 'back']]) }} tremor={ruim ? 8 * Math.exp(-(T - h) * 6) : 0}>
    <Praca t={T} moveis={false} k={0.35} desf={4} /><Tinta cor={ruim ? '#8A1E3A' : '#4A3F9A'} o={0.24} />
    <Camada><Morte T={T} x={930} y={1690} s={1.05} vira={-0.4} expr={[[0, 'decepcao'], [h + 0.05, 'raiva']]} olhar={[-0.8, 0.1]} p={{ maoE: [-300, 60], maoD: [130, 190], inclina: 3 }} itemE={<Foice tela={ruim ? 'RECUSADO' : 'ENCOSTE'} s={1.25} />} />
      <Zeca T={T} x={mix(180, 240, g)} y={1700} s={1.1} vira={mix(0.3, 0.75, g)} semPisca expr={[[0, 'feliz'], [20.7, 'esforco'], [h + 0.1, 'decepcao']]} olhar={[0.9, 0.2]} chapeu={<Chamuscado t={T} />} p={{ inclina: mix(-4, 13, g), cabX: g * 60, cabY: g * 20, maoE: [-140, 170], maoD: [150, 170 - Math.abs(osc(T, 1.5, 60)) * (1 - g)], formaD: 'aberta', cabRot: g * 12 }} /></Camada>
    <Onomatopeia txt="BÉÉÉ" x={560} y={560} t={T} t0={h} dur={0.42} tam={170} cor="#FF6B5E" />
    <Vinheta o={0.36} />
  </Palco>); };
export const Metas: C = ({ T }) => { const h = pal(12, 2), a = [40, 62, 81, 96, 99]; return (
  <Palco t={T} cam={{ x: 540, y: kf(T, [[21.4, 960], [h, 880, 'out']]), z: kf(T, [[21.4, 1.05], [h, 1.12], [h + 0.1, 1.34, 'back'], [23.5, 1.38]]) }} tremor={T > h ? 12 * Math.exp(-(T - h) * 2.2) : 0}>
    <Camada prof={0.8}><rect x={-300} y={-200} width={1700} height={2400} fill="#4A2F9A" /><Raios t={T * 2} c1="#4A2F9A" c2="#5E3FC0" cx={540} cy={1000} /><g transform="translate(540 480)"><rect x={-400} y={-250} width={800} height={560} rx={20} fill="#FFFDF2" {...S} strokeWidth={11} /><Txt y={-170} tam={58}>META: 1.000 · FALTA 1</Txt>{a.map((v, i) => <rect key={i} x={-330 + i * 140} y={250 - v * 3.3 * ramp(T, 21.4 + i * 0.06, 21.8 + i * 0.06, 'back')} width={96} height={Math.max(1, v * 3.3 * ramp(T, 21.4 + i * 0.06, 21.8 + i * 0.06, 'back'))} fill={i === 4 ? '#F0483E' : '#8FD8E8'} {...S} />)}<path d="M-370 -84 H370" stroke="#F0483E" strokeWidth={9} strokeDasharray="24 16" /></g></Camada>
    <Foco x={540} y={1150} r={600} cor="#C9B4FF" o={0.6} />
    <Camada><Morte T={T} x={540} y={1840} s={1.42} foice="RECUSADO" semPisca expr={[[0, 'raiva'], [h, 'furia']]} olhar={[0, 0]} p={{ maoE: [-300, 60], maoD: kf2(T, [[21.4, [170, 60]], [h, [210, -120], 'back']]), formaD: 'aberta', rotD: -80, cotD: -0.5, inclina: osc(T, 7, T > h ? 2.4 : 0), cabRot: osc(T, 8, T > h ? 3 : 0) }} /></Camada>
    <Vinheta o={0.42} />
  </Palco>); };
/** no telhado, com a tesoura na corda */
export const Apelou: C = ({ T }) => { const sn = T > b(47) ? 1 : 0; return (
  <Palco t={T} cam={{ x: 560, y: 920, z: kf(T, [[23.4, 1.06], [24.3, 1.2, 'lin']]) }}>
    <Praca t={T} moveis={false} k={0.35} arvores={false} desf={4} /><Tinta cor="#4A3F9A" o={0.24} />
    <Camada><path d="M-200 1420 H1300 V2100 H-200 Z" fill="#C96A4A" {...S} strokeWidth={11} />{[0, 1, 2, 3, 4, 5, 6, 7].map((i) => <path key={i} d={`M${-160 + i * 190} 1420 q95 90 190 0`} fill="#E08A62" {...S} />)}
      <path d="M850 -100 V1150" {...S} strokeWidth={26} /><path d="M850 -100 V1150" stroke="#E0B070" strokeWidth={14} /><path d={sn ? 'M850 1230 q40 60 0 200' : 'M850 1150 V1430'} fill="none" stroke="#E0B070" strokeWidth={16} strokeLinecap="round" />
      <Morte T={T} x={420} y={1440} s={1.12} vira={0.35} semPisca expr="maldade" olhar={[0.9, 0.3]} p={{ maoE: [-150, 190], maoD: [310, 90], cotD: 0.4, cabRot: osc(T, 1.96, 4), quadril: Math.abs(osc(T, 1.96, 8)) }} itemD={<g transform="translate(24 0) scale(1.3)">{[1, -1].map((k) => <g key={k} transform={`rotate(${k * (sn ? 2 : 20 + osc(T, 4, 6))})`}><path d="M0 0 L110 0" {...S} strokeWidth={24} /><path d="M0 0 L110 0" stroke="#DDE3F0" strokeWidth={13} strokeLinecap="round" /><circle cx={-34} cy={k * -6} r={26} fill="none" stroke="#F0483E" strokeWidth={14} /></g>)}</g>} /></Camada>
    <Onomatopeia txt="TIC!" x={860} y={820} t={T} t0={b(47)} dur={0.36} tam={150} />
    <Vinheta o={0.4} />
  </Palco>); };
export const DoisPianos: C = ({ T }) => { const h1 = b(50), h2 = b(50.5), im = T > h2 ? T - h2 : 9; return (
  <Palco t={T} tremor={T > h1 ? 30 * Math.exp(-(T > h2 ? T - h2 : T - h1) * 4) : 0} cam={{ x: 540, y: kf(T, [[24.2, 1060], [h1, 980], [h2 + 0.1, 960]]), z: kf(T, [[24.2, 1.16], [h1, 1.04], [h2 + 0.08, 0.94, 'out'], [26.6, 1.0]]) }}>
    <Praca t={T} moveis={false} /><LinhasVel t={T} ang={90} o={T < h2 ? 0.35 : 0} />
    <Camada><SombraCai x={540} y={1700} p={ramp(T, 24.2, h1)} w={520} />{T < h1 ? <Zeca T={T} x={540} y={1700} s={1} semPisca expr={[[0, 'feliz'], [24.7, 'surpresa'], [25.0, 'decepcao']]} olhar={T > 24.65 ? [0, -1] : [0.3, 0]} p={{ cabRot: T > 24.65 ? -5 : 4, maoE: [-150, 200], maoD: T > 25 ? [160, 40] : [150, 200], formaD: 'aberta' }} /> : <Pernocas x={540} y={1700} t={T} />}
      <Piano x={540} y={kf(T, [[h1 - 0.4, -200], [h1, 1690, 'in']]) - eco(T, h1, 5, 8) * 20} s={1.12} quebra={T > h1 ? 1 : 0} rot={T > h1 ? 2 : -8} /><Piano x={560} seed={5} y={kf(T, [[h2 - 0.4, -900], [h2, 1090, 'in']]) - eco(T, h2, 5, 7) * 30} s={1.0} quebra={T > h2 ? 1 : 0} rot={T > h2 ? -7 + eco(T, h2, 3, 4) * 5 : 10} />
      <Poeira x={540} y={1720} p={ramp(T, h1, h1 + 0.9, 'lin')} s={2.6} /></Camada>
    <Onomatopeia txt="PLÉM!" x={350} y={800} t={T} t0={h1} dur={0.28} tam={160} /><Onomatopeia txt="PLÉÉÉM!" x={620} y={440} t={T} t0={h2} dur={0.8} tam={190} rot={6} cor="#fff" />
    {im < 0.09 && <Tinta cor="#fff" o={0.5 * (1 - im / 0.09)} />}
    <Vinheta o={0.32} />
  </Palco>); };
export const ToBem2: C = ({ T }) => { const t0 = pal(15) - 0.16, s = clamp(mola(T, t0, 2.4, 6), 0, 1.3); return (
  <Palco t={T} cam={{ x: 540, y: kf(T, [[26.5, 1060], [28.4, 1000]]), z: kf(T, [[26.5, 1.1], [28.4, 1.2, 'lin']]) }}>
    <Praca t={T} moveis={false} desf={3} />
    <Camada><Morte T={T} x={820} y={1220} s={0.92} sombra={false} vira={-0.3} expr={[[0, 'decepcao'], [27.1, 'dormindo'], [27.7, 'decepcao']]} olhar={[-0.7, 0.8]} p={{ maoE: [-110, 40], cotE: 0.8, cabRot: -8, inclina: -5, maoD: [130, 250] }} />
      <Zeca T={T} x={310} y={mix(2000, 1450, s)} s={1.05} rot={-6 + eco(T, t0, 2, 3) * 5} semPisca expr="esforco" p={{ maoE: [-130, kf(T, [[t0 + 0.1, 160], [t0 + 0.4, -40, 'back']])], formaE: 'joinha', rotE: 0, cotE: -0.6, cabRot: osc(T, 2.2, 5), sq: 0.93 }} />
      <Piano x={540} y={1720} s={1.16} quebra={1} rot={3} seed={3} /><Pernocas x={620} y={1720} t={T} />{T > t0 + 0.3 && <Passaros t={T} x={310} y={640} />}</Camada>
    <Vinheta o={0.32} />
  </Palco>); };
