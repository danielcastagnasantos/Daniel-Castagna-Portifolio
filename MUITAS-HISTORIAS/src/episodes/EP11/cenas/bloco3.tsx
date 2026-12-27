import React from 'react';
import { eco, kf, kf2, mola, osc, ramp, rand } from '../../../animations/anim';
import { Camada, Palco } from '../../../camera/Camera';
import { Personagem } from '../../../characters/Personagem';
import { BARBEIRO, HOM1, HOM2, HOM3, NAM1, NAM2, NAM3 } from '../../../config/personagens';
import { COR } from '../../../config/tema';
import { Anel, Confete, Foco, Poeira, Raios, Vinheta } from '../../../effects/Efeitos';
import { BalaoFesta, ChapeuFesta, Faixa, Txt } from '../../../props/Festa';
import { Bobes, ChapeuPadeiro, Coracoes } from '../../../props/Fidelia';
import { Bolo3 } from '../../../props/Sono';
import { BoloCara, FitaBoca, FitaMao, OndasSino, Pombo, Respingo, Selo, Sino } from '../../../props/Verdade';
import { b, desde, fim, pal, pulso } from '../voz';
import { Abertura, MesaSino } from './bloco1';
import { Casa } from './bloco2';
import { C, danca, Florista, Mae, Marina, Medico, Nando, NandoBolo, Padeiro, PracaDia, Prefeito, S } from './comum';
/** 24 · "Marina… você me AMA?" */
export const MeAma: C = ({ T }) => { const a = b(123.9), v = pal(25, 3); return (
  <Palco t={T} cam={{ x: kf(T, [[a, 540], [pal(25, 1), 480], [b(129.5), 440]]), y: kf(T, [[a, 1000], [b(129.5), 970]]), z: kf(T, [[a, 1.0], [pal(25, 1), 1.14], [v, 1.4, 'io'], [b(129.5), 1.48]]) }}>
    <Casa T={T} ang={0} escuro={0.16} /><Foco x={350} y={960} r={520} cor="#FFE1C2" o={0.5} />
    <Camada><Marina T={T} x={790} y={1720} s={1.12} semPisca vira={-0.4} expr={[[0, 'neutro'], [v, 'surpresa']]} olhar={[-0.8, 0]} p={{ maoE: [-110, 180], maoD: [110, 180] }} /><Nando T={T} x={320} y={1730} s={1.16} vira={0.3} expr={[[0, 'triste'], [v, 'medo']]} olhar={kf2(T, [[a, [0, 0.8]], [pal(25, 1) - 0.1, [0, 0.8]], [pal(25, 1) + 0.15, [0.8, 0], 'out']])} p={{ maoE: [-70, 100], maoD: [60, 96], formaE: 'relax', formaD: 'relax', naFrente: true, cabRot: 5 }} /></Camada><Vinheta o={0.56} />
  </Palco>); };
/** 25 · "Amo." */
export const Amo: C = ({ T }) => { const a = b(129.5); return (
  <Palco t={T} cam={{ x: 560, y: kf(T, [[a, 960], [b(131.8), 940]]), z: kf(T, [[a, 1.5], [b(131.8), 1.62, 'lin']]) }}>
    <Casa T={T} ang={0} escuro={0.2} /><Foco x={560} y={930} r={440} cor="#FFD9D2" o={0.6} />
    <Camada><Marina T={T} x={560} y={1720} s={1.2} semPisca vira={-0.2} expr={[[0, 'surpresa'], [pal(26), 'feliz']]} olhar={[-0.4, 0]} p={{ maoE: [-110, 180], maoD: kf2(T, [[a, [110, 180]], [pal(26) + 0.1, [24, 70], 'io']]), naFrente: true, cabRot: -5 }} /></Camada><Vinheta o={0.6} />
  </Palco>); };
/** 26 · e os dois olham para o sino */
export const Olham: C = ({ T }) => { const a = b(131.8); return (
  <Palco t={T} cam={{ x: 540, y: kf(T, [[a, 860], [b(134.2), 800]]), z: kf(T, [[a, 1.12], [b(134.2), 1.3, 'lin']]) }}>
    <Casa T={T} ang={0} /><Foco x={545} y={560} r={400} cor="#FFF3B0" o={0.6} />
    <Camada><Nando T={T} x={250} y={1760} s={1.16} vista="costas" p={{ cabRot: 9, maoE: [-120, 180], maoD: [120, 180] }} /><Marina T={T} x={830} y={1760} s={1.14} vista="costas" p={{ cabRot: -9, maoE: [-110, 180], maoD: [110, 180] }} /></Camada><Vinheta o={0.6} />
  </Palco>); };
/** 27 · um pombo pousa no sino */
export const OPombo: C = ({ T }) => { const a = b(134.2), p = a + 0.62, k = Math.cos((T - p) * 7) * 5 * Math.exp(-(T - p) * 2), ang = T > p ? k : 0; const x = kf(T, [[a, 1150], [p, 470, 'out']]), y = kf(T, [[a, 260], [p - 0.14, 600, 'out'], [p, 640]]); return (
  <Palco t={T} cam={{ x: 460, y: 900, z: kf(T, [[a, 1.06], [b(136.6), 1.22, 'lin']]) }}>
    <Camada prof={0.3}><rect x={-900} y={-900} width={2900} height={3800} fill="#A9DDF2" />{[0, 1, 2].map((i) => <ellipse key={i} cx={-100 + i * 520 + T * 6} cy={300 + rand(i + 1) * 800} rx={220} ry={60} fill="#fff" />)}</Camada><Foco x={460} y={900} r={520} cor="#FFF3B0" o={0.5} />
    <Camada><path d="M-220 2300 V400 Q-220 -60 460 -60 Q1140 -60 1140 400 V2300" fill="none" stroke={COR.linha} strokeWidth={196} /><path d="M-220 2300 V400 Q-220 -60 460 -60 Q1140 -60 1140 400 V2300" fill="none" stroke="#B98A6A" strokeWidth={178} /><path d="M460 40 V480" {...S} strokeWidth={26} /><Sino x={460} y={470} s={5} ang={ang} curativo={1} /><Pombo T={T} x={x + (T > p ? 60 : 0) + ang * -2} y={(T > p ? 612 : y) + Math.abs(ang)} s={1.25} olha={T > p + 0.7 ? 1 : -1} asa={T < p + 0.1 ? 1 : 0} /></Camada><Vinheta o={0.6} />
  </Palco>); };
/** 28 · a cidade prende a respiração */
export const Respiracao: C = ({ T }) => { const a = b(136.6); const G = [{ d: HOM1, x: 150, y: 1330 }, { d: NAM1, x: 540, y: 1290 }, { d: HOM3, x: 930, y: 1330 }]; return (
  <Palco t={T} cam={{ x: 540, y: 1010, z: kf(T, [[a, 1.3], [b(138.6), 1.46, 'lin']]) }}>
    <PracaDia T={T} torre={540} ang={0} arvores={false} postes={false} bandeiras={false} /><Foco x={540} y={1040} r={560} o={0.4} />
    <Camada>{G.map((q, i) => <Personagem key={i} d={q.d} t={T} x={q.x} y={q.y + 170} s={0.84} semPisca expr="medo" olhar={[0, -0.9]} chapeu={<FitaBoca rot={i * 4 - 4} />} />)}<Florista T={T} x={170} y={1820} s={1.08} semPisca expr="medo" olhar={[0.1, -0.95]} chapeu={<FitaBoca rot={3} />} p={{ maoE: [-50, 40], maoD: [50, 40], naFrente: true }} /><Padeiro T={T} x={560} y={1830} s={1.1} semPisca expr="medo" olhar={[0, -0.95]} chapeu={<><ChapeuPadeiro /><FitaBoca rot={-3} /></>} p={{ maoE: [-50, 40], maoD: [50, 40], naFrente: true }} /><Personagem d={NAM2} t={T} x={940} y={1820} s={1.08} semPisca expr="medo" olhar={[-0.1, -0.95]} chapeu={<FitaBoca rot={-5} />} p={{ maoE: [-50, 40], maoD: [50, 40], naFrente: true }} /></Camada><Vinheta o={0.58} />
  </Palco>); };
/** 29 · "Não TOCOU." */
export const NaoTocou: C = ({ T }) => { const a = b(138.6), v = pal(27, 1); return (
  <Palco t={T} cam={{ x: 460, y: kf(T, [[a, 1010], [b(141.9), 1000]]), z: kf(T, [[a, 1.32], [v, 1.4], [v + 0.2, 1.56, 'back'], [b(141.9), 1.6]]) }}>
    <Casa T={T} ang={0} /><Foco x={460} y={930} r={480} cor="#FFE1C2" o={0.55} />
    <Camada><Nando T={T} x={450} y={1730} s={1.18} expr={[[0, 'surpresa'], [v, 'radiante']]} olhar={[0.5, 0]} lagrima={T > v ? 1 : 0} p={{ maoE: [-60, 80], maoD: [60, 80], formaE: 'punho', formaD: 'punho', naFrente: true, sq: 1 + eco(T, v, 3, 6) * 0.05 }} />{T > v && <Coracoes T={T} x={620} y={840} n={7} r={330} />}</Camada><Vinheta o={0.48} />
  </Palco>); };
const FESTA = [{ d: HOM1, x: 90, y: 1340, s: 0.62 }, { d: NAM1, x: 330, y: 1310, s: 0.6 }, { d: HOM2, x: 750, y: 1310, s: 0.6 }, { d: NAM3, x: 990, y: 1340, s: 0.62 }];
const Chapeu = (c: string, c2 = '#FFD93B') => <ChapeuFesta y={-132} s={0.95} rot={7} cor={c} cor2={c2} />;
const Festa: React.FC<{ T: number; torre?: number; semSino?: boolean; ang?: number }> = ({ T, torre = 540, semSino, ang }) => <><PracaDia T={T} torre={torre} hora="17:00" semSino={semSino} ang={semSino ? 0 : ang ?? 0} postes={false} arvores={false} /></>;
/** 30 · SURPRESA! */
export const Surpresa: C = ({ T }) => { const a = b(141.9), v = pal(28), k = T > v - 0.06, u = T - v, f = 1 - ramp(T, v - 0.06, v + 0.12), pulo = (i: number) => (k ? Math.abs(Math.sin(u * 6.15 + i * 0.5)) * 60 * (u < 0.5 ? 1.5 : 1) : 0); const br = (i: number) => ({ maoE: k ? [-160, -190] as [number, number] : [-60, 60] as [number, number], maoD: k ? [160, -190] as [number, number] : [60, 60] as [number, number], cotE: -0.9, cotD: -0.9, formaE: 'aberta' as const, formaD: 'aberta' as const, cabRot: osc(T, 0.98, 5, i * 0.2), naFrente: !k }); return (
  <Palco t={T} tremor={k ? 11 * Math.exp(-u * 5) : 0} cam={{ x: 540, y: kf(T, [[a, 1060], [v - 0.06, 1060], [v + 0.14, 960, 'back'], [b(147), 980]]), z: kf(T, [[a, 1.5], [v - 0.06, 1.54], [v + 0.14, 0.98, 'back'], [b(147), 1.06]]), rot: k ? osc(T, 0.49, 1.6) : 0 }}>
    <Festa T={T} /><Camada prof={0.94}><Faixa y={600} t={T} txt="SURPRESA!" w={900} /></Camada><Foco x={540} y={1050} r={640} cor="#FFF3B0" o={0.5} />
    <Camada>{FESTA.map((q, i) => <Personagem key={i} d={q.d} t={T} x={q.x} y={q.y - pulo(i)} s={q.s} expr={k ? 'radiante' : 'susto'} fala={k && u < 0.8 ? 0.9 : 0} olhar={[0, 0.2]} chapeu={<>{Chapeu(['#7A3FF2', '#3FC1C9', '#F0483E', '#4FBF67'][i])}<FitaBoca k={f} /></>} p={br(i)} />)}
      <Medico T={T} x={160} y={1510 - pulo(5)} s={0.82} expr={k ? 'radiante' : 'susto'} chapeu={<>{Chapeu('#FF5FA2')}<FitaBoca k={f} /></>} p={br(5)} /><Prefeito T={T} x={910} y={1510 - pulo(6)} s={0.82} expr={k ? 'radiante' : 'susto'} chapeu={<>{Chapeu('#4FBF67')}<FitaBoca k={f} /></>} p={br(6)} /><Personagem d={BARBEIRO} t={T} x={540} y={1440 - pulo(7)} s={0.74} expr={k ? 'radiante' : 'susto'} fala={k && u < 0.8 ? 0.9 : 0} chapeu={<>{Chapeu('#F0483E')}<FitaBoca k={f} /></>} p={br(7)} />
      <Florista T={T} x={130} y={1800 - pulo(1)} s={1.02} vira={0.2} expr={k ? 'radiante' : 'susto'} chapeu={<>{Chapeu('#3FC1C9')}<FitaBoca k={f} /></>} p={br(1)} /><Padeiro T={T} x={950} y={1800 - pulo(2)} s={1.02} vira={-0.2} expr={k ? 'radiante' : 'susto'} chapeu={<><ChapeuPadeiro /><FitaBoca k={f} /></>} p={br(2)} />
      <Marina T={T} x={345} y={1690 - pulo(3)} s={0.88} vira={0.3} expr="radiante" chapeu={Chapeu('#FFD93B', '#F0483E')} p={{ ...br(3), naFrente: false }} />
      <Nando T={T} x={560} y={1850} s={1.08} fala={0} expr={[[0, 'susto'], [v + 0.7, 'radiante']]} olhar={[osc(T, 1.2, 0.8), -0.1]} p={{ maoE: k ? [-150, -120] : [-120, 170], maoD: k ? [150, -120] : [120, 170], cotE: -0.9, cotD: -0.9, formaE: 'aberta', formaD: 'aberta', naFrente: true, quadril: k ? -eco(T, v, 2.4, 4) * 40 : 0 }} />
      {k && [[130, 1160], [950, 1160], [160, 960], [910, 960]].map(([x, y], i) => <g key={i} transform={`translate(${x + (i % 2 ? 1 : -1) * 220 * u + 60} ${y - 520 * u + 900 * u * u}) rotate(${u * 500})`}><FitaMao /></g>)}</Camada>{k && <Confete t={T} t0={v - 0.7} n={70} />}<Vinheta o={0.36} />
  </Palco>); };
/** 31 · "Alguém tinha que guardar o SEGREDO!" */
export const Segredo: C = ({ T }) => { const a = b(147), v = pal(29, 5); return (
  <Palco t={T} cam={{ x: kf(T, [[a, 470], [v, 520], [b(152.3), 540]]), y: 1000, z: kf(T, [[a, 1.28], [v, 1.3], [v + 0.18, 1.12, 'back'], [b(152.3), 1.18]]) }}>
    <Festa T={T} torre={820} /><Foco x={470} y={960} r={540} o={0.45} />
    <Camada>{FESTA.map((q, i) => <Personagem key={i} d={q.d} t={T} x={q.x} y={q.y - pulso(T) * 16} s={q.s} expr="orgulho" olhar={[0, 0]} chapeu={Chapeu(['#7A3FF2', '#3FC1C9', '#F0483E', '#4FBF67'][i])} p={{ maoE: [-110, 170], maoD: T > v ? [130, -130] : [110, 170], cotD: -0.9 }} itemD={T > v ? <FitaMao rot={osc(T, 1, 14, i * 0.2)} /> : undefined} />)}
      <Padeiro T={T} x={960} y={1640 - pulso(T) * 14} s={0.92} expr="orgulho" olhar={[-0.6, 0]} p={{ maoE: T > v ? [-140, -120] : [-120, 170], cotE: -0.9, maoD: [120, 170] }} itemE={T > v ? <FitaMao rot={osc(T, 1, 14)} /> : undefined} />
      <Nando T={T} x={740} y={1740} s={1.1} vira={-0.3} expr={[[0, 'surpresa'], [a + 0.9, 'feliz']]} olhar={[-0.7, 0]} chapeu={Chapeu('#F0483E')} p={{ ...danca(T, 0.2, 0.6), maoE: [-130, 150], maoD: [130, 160] }} /><Marina T={T} x={350} y={1740} s={1.16} vira={0.2} expr={[[0, 'feliz'], [v, 'radiante']]} olhar={kf2(T, [[a, [0.7, 0]], [v, [0, 0], 'out']])} chapeu={Chapeu('#FFD93B', '#F0483E')} p={{ maoD: kf2(T, [[a, [130, 60]], [a + 0.3, [180, 0], 'back'], [v, [40, -10], 'back']]), formaD: T > v - 0.08 ? 'aponta' : 'aberta', rotD: T > v - 0.08 ? -90 : undefined, maoE: [-150, 90], formaE: 'aberta', naFrente: T > v - 0.08, cabRot: osc(T, 0.98, 4) }} /></Camada><Confete t={T} t0={pal(28) - 0.7} n={44} /><Vinheta o={0.4} />
  </Palco>); };
const MesaBolo: React.FC<{ T: number; x: number; y: number; s?: number }> = ({ T, x, y, s = 1 }) => <><MesaSino x={x} y={y} s={s} caido={false} /><Bolo3 T={T} x={x} y={y - 262 * s} s={0.94 * s} /></>;
/** 32 · "o menino mais LINDO do mundo!" */
export const MaisLindo: C = ({ T }) => { const a = b(152.3), v = pal(30, 4), e = kf(T, [[v - 0.1, 0], [v + 0.1, 1, 'back']]); return (
  <Palco t={T} cam={{ x: 430, y: kf(T, [[a, 1020], [b(159.2), 990]]), z: kf(T, [[a, 1.12], [v, 1.14], [v + 0.16, 1.27, 'back'], [pal(30, 6) + 0.5, 1.3], [b(159.2), 1.14, 'io']]) }}>
    <Festa T={T} torre={820} /><Camada prof={0.94}><Faixa y={560} t={T} txt="FELIZ ANIVERSÁRIO" x={440} w={760} /></Camada><Foco x={400} y={980} r={540} o={0.45} />
    <Camada><Marina T={T} x={690} y={1560} s={0.86} expr="feliz" olhar={[-0.6, 0]} chapeu={Chapeu('#FFD93B', '#F0483E')} p={{ maoE: [-30, 40], maoD: [30, 40], formaE: 'aberta', formaD: 'aberta', naFrente: true, quadril: pulso(T) * 12 }} /><MesaBolo T={T} x={860} y={1800} s={0.92} />
      <Nando T={T} x={530} y={1750} s={1.14} vira={-0.2} expr={[[0, 'feliz'], [v - 0.05, 'vergonha']]} olhar={T > v ? [0, 0.3] : [-0.7, 0]} chapeu={<>{e > 0.02 && <g><path d={`M-150 50 q${-60 * e} ${10 * e} ${-60 * e} 34 q${10 * e} 34 70 20 Z`} fill="#EDB98D" {...S} /><ellipse cx={-130} cy={76} rx={34} ry={22} fill="#FF7A8A" opacity={0.6} /></g>}{Chapeu('#F0483E')}</>} p={{ cabRot: -10 * e + osc(T, 3, 2 * e), maoE: [-110, 170], maoD: [120, 170] }} />
      <Mae T={T} x={185} y={1770} s={1.1} vira={0.3} expr={[[0, 'radiante'], [v, 'orgulho'], [pal(30, 6), 'radiante']]} olhar={[0.7, 0]} p={{ maoD: kf2(T, [[a, [170, -40]], [v - 0.15, [170, -40]], [v + 0.05, [215, -40], 'back']]), formaD: T > v - 0.1 ? 'punho' : 'aberta', maoE: kf2(T, [[a, [-150, -30]], [pal(30, 6), [-150, -30]], [pal(30, 6) + 0.2, [-210, -120], 'back']]), formaE: 'aberta', cotE: -0.8, naFrente: true, quadril: pulso(T) * 10, cotD: -0.5 }} /></Camada><Confete t={T} t0={pal(28) - 0.7} n={26} /><Vinheta o={0.42} />
  </Palco>); };
/** 33 · o sino toca tão forte que cai, em cima do bolo */
export const Cai: C = ({ T }) => { const t = desde(T, 9), solta = desde9 + 0.62, bate = b(161.3), q = ramp(T, solta, bate, 'in'), u = T - bate, alto = T < solta + 0.12; return alto ? (
  <Palco t={T} tremor={10 * Math.exp(-Math.max(0, t) * 1.5)} cam={{ x: 460, y: 880, z: kf(T, [[b(159), 1.0], [desde9, 0.98], [desde9 + 0.12, 1.1, 'back'], [solta, 1.2]]), rot: osc(T, 2, 1.4) }}>
    <Camada prof={0.3}><rect x={-900} y={-900} width={2900} height={3800} fill="#FFD9A0" /></Camada><Foco x={460} y={900} r={560} cor="#FFF3B0" o={0.6} /><Camada><path d="M-220 2300 V400 Q-220 -60 460 -60 Q1140 -60 1140 400 V2300" fill="none" stroke={COR.linha} strokeWidth={196} /><path d="M-220 2300 V400 Q-220 -60 460 -60 Q1140 -60 1140 400 V2300" fill="none" stroke="#B98A6A" strokeWidth={178} /><path d="M460 40 V480" {...S} strokeWidth={26} /><Sino x={460} y={470 + ramp(T, solta, solta + 0.16, 'in') * 900} s={5} ang={t > 0 ? Math.cos(t * 17) * 22 : 0} curativo={1} fenda={t > 0.3} /><OndasSino x={460} y={880} u={t} s={3} /><OndasSino x={460} y={880} u={t - 0.35} s={3} />{T > solta && <Poeira x={460} y={470} p={(T - solta) / 0.4} s={0.9} />}{t > 0 && <g transform={`translate(470 1440) scale(${mola(T, desde9, 3.4, 8)}) rotate(${-7 + osc(T, 6, 3)})`}><Txt tam={250} cor="#FFD93B" borda={COR.linha}>BLEM!</Txt></g>}</Camada><Vinheta o={0.5} />
  </Palco>) : (
  <Palco t={T} tremor={u > 0 ? 26 * Math.exp(-u * 5) : 0} cam={{ x: 600, y: kf(T, [[solta, 960], [bate, 1000, 'in']]), z: kf(T, [[solta, 1.0], [bate, 1.08], [bate + 0.1, 1.2, 'back'], [b(162.4), 1.16]]) }}>
    <Festa T={T} torre={250} semSino /><Foco x={760} y={1200} r={620} o={0.45} />
    <Camada>{u > 0 ? <NandoBolo T={T} esc={ramp(T, bate, bate + 1.4)} x={330} y={1760} s={1.16} expr="susto" semPisca p={{ maoE: [-190, -60], maoD: [190, -60], formaE: 'aberta', formaD: 'aberta' }} /> : <Nando T={T} x={330} y={1760} s={1.16} semPisca expr="susto" olhar={[0.6, -0.9]} chapeu={Chapeu('#F0483E')} p={{ maoE: [-120, 40], maoD: [120, 40], formaE: 'aberta', formaD: 'aberta', cabRot: 6 }} />}
      {u > 0 ? <MesaSino x={770} y={1800} s={0.92} pulo={Math.abs(eco(T, bate, 4, 6)) * 50} /> : <><MesaBolo T={T} x={770} y={1800} s={0.92} /><ellipse cx={770} cy={1000} rx={q * 260} ry={q * 40} fill={COR.linha} opacity={0.3 * q} /><Sino solto x={790} y={-300 + q * 1120} s={2.5} ang={8} fenda curativo={1} /></>}
      <Anel x={780} y={1500} p={u / 0.5} r={700} /><Respingo x={770} y={1420} u={u} n={46} /></Camada><Vinheta o={0.44} />
  </Palco>); };
const desde9 = fim(30) + 0.13;
/** 34 · "MÃE?!" */
export const MaeQ: C = ({ T }) => { const a = b(162.4), v = pal(31); return (
  <Palco t={T} cam={{ x: kf(T, [[a, 360], [v, 350]]), y: 1030, z: kf(T, [[a, 1.2], [v, 1.34, 'lin'], [v + 0.14, 1.6, 'back'], [b(167.4), 1.5]]), rot: kf(T, [[v, 0], [v + 0.14, -4, 'back'], [b(167.4), -1]]) }}>
    <Festa T={T} torre={820} semSino /><Foco x={340} y={1040} r={520} o={0.5} />
    <Camada>{[{ d: HOM1, x: 640, h: '#7A3FF2' }, { d: NAM3, x: 860, h: '#4FBF67' }].map((q, i) => <Personagem key={i} d={q.d} t={T} x={q.x} y={1480} s={0.76} semPisca expr="susto" olhar={[-0.8, 0]} chapeu={Chapeu(q.h)} p={{ maoE: [-50, -6], maoD: [50, -6], naFrente: true }} />)}<MesaSino x={860} y={1800} s={0.92} /><NandoBolo T={T} esc={ramp(T, b(161.3), b(166))} x={340} y={1760} s={1.18} semPisca expr={[[0, 'dormindo'], [a + 0.35, 'surpresa'], [v, 'desespero'], [fim(31) + 0.5, 'decepcao']]} olhar={kf2(T, [[a, [0, 0]], [v - 0.1, [-0.9, 0], 'out']])} p={{ maoE: T > v ? [-190, 10] : [-120, 190], maoD: T > v ? [190, 10] : [120, 190], formaE: 'aberta', formaD: 'aberta' }} /></Camada><Vinheta o={0.44} />
  </Palco>); };
/** 35 · a pechincha */
export const Pechincha: C = ({ T }) => { const a = b(167.4), r = b(172.7), c = b(176), n = T < r ? 0 : T < c ? 1 : 2, t0 = [a, r, c][n], v = [pal(32, 1), pal(33, 1), pal(34, 1)][n], z = [1.12, 1.4, 1.72][n], i = 10 + n, t = desde(T, i); return (
  <Palco t={T} tremor={t > 0 ? [6, 5, 0][n] * Math.exp(-t * 6) : 0} cam={{ x: [560, 600, 610][n], y: [1010, 1040, 1075][n], z: kf(T, [[t0, z], [v + 0.4, z + 0.06, 'lin'], [t0 + 3, z + 0.14]]), rot: [0, 2.4, -3][n] }}>
    <Festa T={T} torre={200} semSino /><Foco x={610} y={960} r={[560, 460, 380][n]} o={0.48} />
    <Camada>{[{ d: NAM1, x: 130, h: '#3FC1C9' }, { d: HOM2, x: 370, h: '#F0483E' }, { d: BARBEIRO, x: 860, h: '#7A3FF2' }].map((q, k) => <Personagem key={k} d={q.d} t={T} x={q.x} y={1460} s={0.74} semPisca expr={t > 0.05 ? 'susto' : 'desconfianca'} olhar={[(610 - q.x) / 500, 0]} chapeu={Chapeu(q.h)} />)}
      <Mae T={T} x={610} y={1760} s={1.24} semPisca={t > 0} expr={t > 0.06 && n < 2 ? [[0, 'susto'], [desdeN[n] + 0.4, 'vergonha']] : n === 2 && t > 0.05 ? 'vergonha' : (['feliz', 'esforco', 'medo'] as const)[n]} olhar={t > 0.06 ? [-0.9, 0.3] : kf2(T, [[t0, [0, 0]], [v - 0.12, [-0.7, 0.3]], [v, [0, 0], 'out']])} chapeu={<><Bobes /><g opacity={0.95}>{[[-120, -40], [98, 70]].map(([x, y], k) => <path key={k} d={`M${x - 24} ${y} q6 -30 30 -22 q30 0 22 26 q-4 34 -20 14 q-24 12 -32 -18 Z`} fill="#FFFDF6" {...S} strokeWidth={5} />)}</g></>} p={{ maoD: kf2(T, [[t0, [150, [40, 0, 60][n]]], [v, [[170, 150, 60][n], [-90, -60, 20][n]], 'back']]), formaD: n === 2 ? 'punho' : 'aponta', rotD: n === 2 ? undefined : -90, cotD: n === 2 ? 0.8 : -0.8, maoE: n === 2 ? [-60, 20] : [-130, 160], formaE: n === 2 ? 'punho' : 'relax', naFrente: true, inclina: [0, 3, -4][n], sq: 1 - n * 0.025 }} />
    </Camada><Vinheta o={0.44 + n * 0.08} /><Selo u={t} x={[290, 310, 320][n]} y={[430, 460, 520][n]} s={[1, 0.86, 0.5][n]} dur={0.75} />
  </Palco>); };
const desdeN = [32, 33].map((l) => fim(l) + 0.13);
void BoloCara; void Raios; void BalaoFesta; void Pombo;
export { Abertura };
