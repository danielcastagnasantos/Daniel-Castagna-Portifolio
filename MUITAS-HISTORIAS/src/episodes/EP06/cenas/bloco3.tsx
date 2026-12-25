import React from 'react';
import { Camada, Palco } from '../../../camera/Camera';
import { eco, kf, kf2, mix, mola, osc, ramp } from '../../../animations/anim';
import { Personagem } from '../../../characters/Personagem';
import { FLORISTA, HOM1, HOM2, NAM1, ZECA } from '../../../config/personagens';
import { Etiqueta, Foco, Onomatopeia, Poof, Raios, Tinta, Vinheta } from '../../../effects/Efeitos';
import { FachadaVo, SalaVo } from '../../../environments/CasaVo';
import { Praca } from '../../../environments/Praca';
import { Rosa } from '../../../props/Fidelia';
import { Txt } from '../../../props/Festa';
import { Bolo, Fatia, Frigideira, Mao6, Pedra, Piano, Xicara } from '../../../props/Zeca';
import { b, pal } from '../voz';
import { Abertura } from './bloco1';
import { C, danca, MesaPosta, Morte, Riscos, S, Vo, Zeca } from './comum';
const Q = '#3A1206';
export const VouBuscar: C = ({ T }) => { const t0 = b(126), sai = ramp(T, 65.15, 65.95, 'in'); return (
  <Palco t={T} cam={{ x: 540, y: 1000, z: kf(T, [[t0, 1.0], [66, 1.08, 'lin']]) }}>
    <SalaVo t={T} />
    <Camada><Zeca T={T} x={535} y={1500} s={0.94} expr="feliz" vira={-0.4} olhar={[-0.8, 0]} p={{ maoE: [-110, 230], maoD: [110, 230] }} /><Vo T={T} x={mix(165, -480, sai)} y={kf(T, [[t0, 1470], [t0 + 0.2, 1390, 'back']]) - Math.abs(osc(T, 3, 16)) * (sai > 0 ? 1 : 0)} s={1.08} vira={sai > 0 ? -0.8 : 0.3} expr="radiante" p={{ maoE: [-130, -100], formaE: 'aponta', rotE: -90, cotE: -0.4, maoD: [150, 60] }} /><Morte T={T} x={918} y={1500} s={0.95} vira={-0.35} semPisca expr={[[0, 'neutro'], [65.4, 'feliz']]} olhar={[-0.9, 0]} p={{ maoE: [-90, 220], maoD: [100, 220] }} /><MesaPosta T={T} n={6} /></Camada>
    <Vinheta o={0.42} cor={Q} />
  </Palco>); };
/** por cima do ombro dela: a 6|6 cabia o tempo todo */
export const AsPedras: C = ({ T }) => { const h = b(131.5), g = ramp(T, h, h + 0.4, 'back'); return (
  <Palco t={T} cam={{ x: kf(T, [[65.9, 640], [h, 500, 'io'], [68, 480]]), y: kf(T, [[65.9, 900], [h, 1090, 'io']]), z: kf(T, [[65.9, 1.0], [h, 1.14, 'io'], [68, 1.24]]) }}>
    <Camada prof={0.9}><rect x={-300} y={-200} width={1700} height={2400} fill="#FF7B6B" />{Array.from({ length: 24 }, (_, i) => <circle key={i} cx={-60 + (i % 6) * 240} cy={-20 + Math.floor(i / 6) * 420} r={26} fill="#FF9C8E" />)}<Foco x={480} y={860} r={760} cor="#FFE9A8" o={0.5} /></Camada>
    <Camada><g transform="translate(470 560) scale(1.75)">{([[2, 5, -330], [5, 1, -186], [1, 4, -42], [4, 6, 102]] as [number, number, number][]).map(([a, c, x], i) => <Pedra key={i} a={c} b={a} x={x} deitada />)}</g>
      <g transform={`translate(${mix(790, 835, Math.abs(osc(T, 1.2)))} 560)`} opacity={g}><path d="M60 0 H-10 M20 -34 L-16 0 L20 34" fill="none" stroke="#fff" strokeWidth={34} strokeLinecap="round" strokeLinejoin="round" /><path d="M60 0 H-10 M20 -34 L-16 0 L20 34" fill="none" stroke="#7A3FF2" strokeWidth={18} strokeLinecap="round" strokeLinejoin="round" /></g>
      <g transform={`translate(490 ${1180 + osc(T, 0.5, 5)}) rotate(-3)`}>{g > 0 && <g transform="translate(-218 -60)"><circle r={250 * g} fill="#FFF6C0" opacity={0.75} />{Array.from({ length: 10 }, (_, i) => <path key={i} d="M190 0 H260" transform={`rotate(${i * 36 + T * 30})`} stroke="#fff" strokeWidth={16} strokeLinecap="round" opacity={g} />)}</g>}<Mao6 pedras={[[6, 6], [3, 0], [2, 2]]} s={2.65} destaque={0} sobe={g * 0.6} />
        <path d="M-420 470 C-360 210 -260 160 -190 210 M430 470 C380 220 280 150 200 210" fill="none" {...S} strokeWidth={150} strokeLinecap="round" /><path d="M-420 470 C-360 210 -260 160 -190 210 M430 470 C380 220 280 150 200 210" fill="none" stroke="#E9E4F7" strokeWidth={134} strokeLinecap="round" /><path d="M-700 760 L-420 470 M700 760 L430 470" {...S} strokeWidth={260} /><path d="M-700 760 L-420 470 M700 760 L430 470" stroke="#3A2F6B" strokeWidth={242} strokeLinecap="round" /></g></Camada>
    <Vinheta o={0.46} cor={Q} />
  </Palco>); };
/** cochicho a dois; a música abaixa e fica lenta */
const Dupla: React.FC<{ T: number; children?: React.ReactNode; zx: Omit<React.ComponentProps<typeof Zeca>, 'T'>; mx: Omit<React.ComponentProps<typeof Morte>, 'T'>; cam: { x?: number; y?: number; z?: number } }> = ({ T, zx, mx, cam, children }) => <Palco t={T} cam={cam}><SalaVo t={T} /><Tinta cor="#2A1240" o={0.3} /><Foco x={560} y={960} r={560} cor="#FFE9A8" o={0.42} /><Camada><Morte T={T} x={790} y={1500} s={1.12} semPisca {...mx} /><Zeca T={T} x={320} y={1500} s={1.12} semPisca {...zx} /><MesaPosta T={T} n={6} cafe={false} />{children}</Camada><Vinheta o={0.5} cor={Q} /></Palco>;
export const PecaBoa: C = ({ T }) => { const h = pal(35, 5); return <Dupla T={T} cam={{ x: 560, y: 1010, z: kf(T, [[67.9, 1.04], [h, 1.1], [h + 0.15, 1.18, 'back'], [70.5, 1.22]]) }} zx={{ vira: 0.5, expr: [[0, 'desconfianca'], [h, 'surpresa']], olhar: T < h ? [0.7, 0.8] : [0.9, -0.1], p: { inclina: 7, maoD: kf2(T, [[68.1, [140, 220]], [h - 0.1, [230, 120], 'back']]), formaD: 'aponta', rotD: 14, maoE: [-110, 230] } }} mx={{ vira: -0.45, expr: [[0, 'neutro'], [69.2, 'medo']], olhar: kf2(T, [[69.0, [-0.6, 0.7]], [69.2, [-0.9, 0], 'out'], [70.0, [-0.9, 0]], [70.1, [0.9, -0.1], 'out']]), p: { maoE: [-60, 180], maoD: [50, 180], cotE: 1, cotD: 1, inclina: 4 } }}><Mao6 x={794} y={1220} s={0.72} costas pedras={[[6, 6], [3, 0], [2, 2]]} /></Dupla>; };
export const Shhh: C = ({ T }) => { const t0 = b(138); return <Dupla T={T} cam={{ x: 600, y: 960, z: kf(T, [[t0, 1.24], [t0 + 0.12, 1.42, 'back'], [71.3, 1.45]]) }} zx={{ vira: 0.5, expr: 'susto', olhar: [0.8, -0.1], p: { inclina: -3, maoE: [-110, 230], maoD: [90, 230] } }} mx={{ vira: -0.35, expr: 'medo', olhar: kf2(T, [[t0 + 0.3, [-0.9, 0]], [t0 + 0.45, [0.2, -0.6], 'out']]), p: { naFrente: true, inclina: -6, maoE: kf2(T, [[t0 - 0.05, [-120, 160]], [t0 + 0.12, [-16, 0], 'back']]), formaE: 'aponta', rotE: -88, cotE: 0.9, maoD: [80, 200] } }} />; };
export const Proposito: C = ({ T }) => { const h = pal(37, 3); return (
  <Palco t={T} cam={{ x: 540, y: 960, z: kf(T, [[71.2, 1.2], [h, 1.26], [h + 0.2, 1.36, 'back'], [73.6, 1.4]]) }}>
    <SalaVo t={T} /><Tinta cor="#2A1240" o={0.34} /><Foco x={540} y={920} r={520} cor="#FFE9A8" o={0.5} />
    <Camada><Zeca T={T} x={540} y={1640} s={1.24} vira={0.4} semPisca expr={[[0, 'surpresa'], [h + 0.5, 'confusao']]} olhar={[0.8, 0]} p={{ inclina: 5, maoD: [96, -10], formaD: 'aberta', rotD: -100, cotD: 0.9, maoE: [-140, 220], cabRot: 3 }} /></Camada>
    <Vinheta o={0.52} cor={Q} />
  </Palco>); };
export const QuandoEuChego: C = ({ T }) => (
  <Palco t={T} cam={{ x: 540, y: kf(T, [[73.5, 980], [75.2, 940]]), z: kf(T, [[73.5, 1.2], [75.2, 1.34, 'io']]) }}>
    <SalaVo t={T} /><Tinta cor="#1E1244" o={0.42} /><Foco x={540} y={920} r={480} cor="#FFE9A8" o={0.45} />
    <Camada><Morte T={T} x={540} y={1660} s={1.26} semPisca expr={[[0, 'neutro'], [74.5, 'triste']]} olhar={kf2(T, [[73.6, [-0.7, 0]], [74.3, [-0.2, 0.9]]])} vira={-0.15} p={{ maoE: [-60, 150], maoD: [60, 150], cotE: 1, cotD: 1, cabRot: kf(T, [[73.6, 0], [74.6, 7]]), cabY: kf(T, [[73.6, 0], [74.6, 12]]) }} /></Camada>
    <Vinheta o={0.56} cor="#1B0F33" />
  </Palco>);
/** a lembrança dela: chega com uma flor e a sala inteira chora */
export const TodoMundoChora: C = ({ T }) => { const t0 = b(147); return (
  <Palco t={T} cam={{ x: 540, y: 1000, z: kf(T, [[t0, 1.16], [b(151), 1.0, 'out']]) }}>
    <SalaVo t={T} luz={0} placar="…" /><Tinta cor="#22306E" o={0.72} /><Foco x={540} y={820} r={520} cor="#8FB4FF" o={0.3} />
    <Camada>{[[HOM1, 190, 1330], [FLORISTA, 420, 1290], [NAM1, 650, 1290], [HOM2, 890, 1330]].map(([d, x, y], i) => <Personagem key={i} d={d as typeof HOM1} t={T + i} x={x as number} y={(y as number) + osc(T, 3.2, 5, i * 0.3)} s={0.78} expr="desespero" lagrima={1} fala={0.4 + 0.3 * Math.sin(T * 9 + i)} p={{ inclina: osc(T, 1.1, 3, i * 0.2), maoE: i % 2 ? [-70, 60] : undefined, maoD: i % 2 ? undefined : [70, 60] }} />)}<Tinta cor="#22306E" o={0.38} />
      <Morte T={T} x={540} y={1840} s={1.1} vista="costas" p={{ maoE: [-60, 250], maoD: [58, kf(T, [[t0 + 0.3, 190], [t0 + 1.2, 270]])], cotE: 1.2, cotD: 1.2, cabRot: kf(T, [[t0 + 0.3, 0], [t0 + 1.1, 9]]), sq: kf(T, [[t0 + 0.3, 1], [t0 + 1.1, 0.95]]) }} itemD={<Rosa s={1.2} y={10} rot={kf(T, [[t0 + 0.3, -8], [t0 + 1.3, 74]])} />} /></Camada>
    <Vinheta o={0.6} cor="#0C1236" />
  </Palco>); };
export const TemBolo: C = ({ T }) => { const s = pal(39, 1); return (
  <Palco t={T} cam={{ x: 540, y: kf(T, [[77, 1040], [79.7, 980]]), z: kf(T, [[77, 1.16], [79.7, 1.34, 'io']]) }}>
    <SalaVo t={T} /><Tinta cor="#3A1206" o={0.16} /><Foco x={540} y={980} r={560} cor="#FFE9A8" o={0.65} />
    <Camada><Morte T={T} x={540} y={1560} s={1.24} semPisca expr={[[0, 'triste'], [s, 'feliz']]} olhar={kf2(T, [[77.1, [0.1, 0.9]], [s + 0.1, [0.1, 0.9]], [s + 0.4, [-0.3, 0], 'out']])} p={{ maoE: [-96, 206], maoD: [70, 190], cotE: 0.8, cotD: 1, cabRot: kf(T, [[77, 7], [s + 0.4, -5, 'back']]) }} /><g transform="translate(0 40)"><MesaPosta T={T} n={0} cafe={false} /><g transform="translate(610 1330)"><Xicara s={1.45} t={T} /><Txt x={0} y={-34} tam={44} cor="#7A3FF2">ELA</Txt></g></g></Camada>
    <Vinheta o={0.5} cor={Q} />
  </Palco>); };
export const DeCenoura: C = ({ T }) => { const t0 = b(156), e = kf(T, [[t0, -500], [t0 + 0.32, 430, 'back']]); return (
  <Palco t={T} cam={{ x: 500, y: 1010, z: kf(T, [[t0, 1.0], [t0 + 0.35, 1.16, 'back'], [81.1, 1.22]]) }}>
    <SalaVo t={T} /><Foco x={500} y={1040} r={560} o={0.5} />
    <Camada><Vo T={T} x={e} y={1640 - Math.abs(osc(T, 1.96, 14))} s={1.22} rot={eco(T, t0 + 0.2, 2.4, 5) * -7} semPisca expr="radiante" olhar={[0.3, 0]} p={{ maoE: [-168, 128], maoD: [168, 128], cotE: 0.8, cotD: 0.8, cabRot: osc(T, 0.98, 6) }} /><Bolo x={e} y={1446 - Math.abs(osc(T, 1.96, 14))} s={1.02} rot={eco(T, t0 + 0.24, 3, 5) * 9} /></Camada>
    <Vinheta o={0.36} cor={Q} />
  </Palco>); };
export const Cobertura: C = ({ T }) => { const h = pal(41, 1); return (
  <Palco t={T} cam={{ x: 540, y: 940, z: kf(T, [[80.9, 1.2], [h, 1.26], [h + 0.12, 1.5, 'back'], [82.3, 1.54]]) }} tremor={T > h ? 7 * Math.exp(-(T - h) * 2) : 0}>
    <Camada prof={0.6}><rect x={-300} y={-200} width={1700} height={2400} fill="#F59A3C" /><Raios t={T * 2} c1="#F59A3C" c2="#FFB55E" cx={540} cy={900} centro="#FFE9A8" /></Camada>
    <Camada prof={0.85}>{T > h && [[150, 420], [930, 500], [120, 980], [980, 1050], [300, 230], [800, 220]].map(([x, y], i) => <Fatia key={i} x={x} y={y + osc(T, 0.8, 22, i * 0.17)} rot={osc(T, 0.6, 14, i * 0.3)} s={mola(T, h + i * 0.05, 3, 7) * 1.05} />)}</Camada>
    <Camada><Morte T={T} x={540} y={1640} s={1.24} semPisca expr={[[0, 'surpresa'], [h, 'radiante']]} olhar={[-0.3, 0.1]} brilhoOlhos={0} p={{ maoE: [-46, kf(T, [[80.9, 160], [h, 24, 'back']])], maoD: [46, kf(T, [[80.9, 160], [h, 24, 'back']])], formaE: 'punho', formaD: 'punho', cotE: 0.9, cotD: 0.9, cabRot: osc(T, 3.9, T > h ? 5 : 0), quadril: T > h ? -Math.abs(osc(T, 3.9, 26)) : 0 }} /></Camada>
    <Vinheta o={0.3} cor="#7A2A06" />
  </Palco>); };
/** música na frente: bolo */
export const Comendo: C = ({ T }) => { const t0 = b(161), m = T > b(162) ? (T > b(163) ? 1 : 0.5) : 0, ch = Math.max(0, osc(T, 1.96)); return (
  <Palco t={T} cam={{ x: 540, y: 1000, z: kf(T, [[t0, 1.02], [b(164), 1.12]]) }}>
    <SalaVo t={T} /><Foco x={540} y={1000} r={640} o={0.45} />
    <Camada><Vo T={T} x={165} y={1470} s={1} vira={0.3} expr="orgulho" olhar={[0.8, 0.1]} p={{ ...danca(T), maoE: [-90, 200], maoD: [96, 200] }} /><Zeca T={T} x={520} y={1490} s={0.94} expr="feliz" vira={0.3} olhar={[0.7, 0]} fala={ch * 0.5} p={{ ...danca(T, 0.4), maoE: [-80, 230], maoD: [90, 230] }} /><Morte T={T} x={905} y={1510} s={1} vira={-0.2} expr={m === 1 ? 'dormindo' : 'radiante'} fala={ch * 0.7} p={{ ...danca(T, 0.2), maoE: [-40, 96], cotE: 1, maoD: [100, 220] }} itemE={<Fatia s={0.95} mordida={m} y={-10} x={20} />} /><MesaPosta T={T} n={0} /><Bolo x={500} y={1360} s={0.92} rot={0} /></Camada>
    <Vinheta o={0.36} cor={Q} />
  </Palco>); };
export const Danca: C = ({ T }) => (
  <Palco t={T} cam={{ x: 540 + osc(T, 0.489, 30), y: 1010, z: 1.06, rot: osc(T, 0.489, 1.6) }}>
    <SalaVo t={T} /><Foco x={540} y={1000} r={700} o={0.4} /><Tinta cor={['#FF8FB4', '#8FD8E8', '#FFD93B'][Math.floor(T / b(1)) % 3]} o={0.14} />
    <Camada><Vo T={T} x={215} y={1690} s={0.88} expr="radiante" p={{ ...danca(T, 0, 2), maoE: [-150, -90 + osc(T, 1.96, 50)], maoD: [150, -40 - osc(T, 1.96, 50)], cotE: -0.4, cotD: -0.4, inclina: osc(T, 0.979, 9) }} /><Zeca T={T} x={525} y={1730} s={0.84} expr="radiante" p={{ ...danca(T, 0.5, 2), maoE: [-170, -60 - osc(T, 1.96, 60)], maoD: [170, -60 + osc(T, 1.96, 60)], cotE: -0.4, cotD: -0.4, inclina: osc(T, 0.979, 8) }} /><Morte T={T} x={862} y={1690 - Math.abs(osc(T, 0.979, 50))} s={0.88} expr="radiante" p={{ ...danca(T, 0.2, 2), maoE: [-60, 150 + osc(T, 1.96, 60)], maoD: [300, -90 - osc(T, 1.96, 60)], cotE: 1, cotD: -0.4, inclina: osc(T, 0.979, 11) }} /></Camada>
    <Vinheta o={0.32} cor={Q} />
  </Palco>);
/** a foto que vai para a parede */
export const AFoto: C = ({ T }) => { const t0 = b(167), u = ramp(T, t0, t0 + 0.35, 'back'); return (
  <Palco t={T} cam={{ x: 540, y: 960, z: kf(T, [[t0, 1.05], [b(170), 1.14, 'lin']]) }}>
    <Camada><rect x={-200} y={-200} width={1500} height={2400} fill="#F3C79A" />{Array.from({ length: 30 }, (_, i) => <circle key={i} cx={-60 + (i % 6) * 240} cy={60 + Math.floor(i / 6) * 420} r={26} fill="#EFBB88" />)}<Foco x={540} y={880} r={700} o={0.5} />
      <g transform={`translate(540 880) rotate(${-3 + eco(T, t0, 2, 3) * 5}) scale(${mix(1.3, 1, u)})`}><path d="M-120 -520 L0 -660 L120 -520" fill="none" {...S} strokeWidth={9} /><rect x={-440} y={-520} width={880} height={1000} rx={20} fill="#E0A020" {...S} strokeWidth={13} /><clipPath id="fotofam"><rect x={-380} y={-460} width={760} height={880} /></clipPath><g clipPath="url(#fotofam)"><rect x={-380} y={-460} width={760} height={880} fill="#8FD8E8" /><g transform="translate(-540 -860)"><Vo T={1} congelado x={318} y={1340} s={0.96} vira={0.2} expr="radiante" p={{ cabRot: 6, maoE: [-110, 190] }} /><Morte T={1} congelado x={780} y={1370} s={0.96} vira={-0.2} expr="radiante" p={{ cabRot: -7, maoD: [170, -90], cotD: -0.4, formaD: 'joinha', rotD: 0 }} /><Personagem d={ZECA} t={1} congelado x={545} y={1500} s={0.94} expr="radiante" chapeu={<g><ellipse cx={-66} cy={88} rx={17} ry={12} fill="#5A2E1C" /><ellipse cx={-90} cy={62} rx={9} ry={7} fill="#5A2E1C" /></g>} /></g></g><rect x={-380} y={-460} width={760} height={880} fill="none" {...S} strokeWidth={9} /><path d="M-340 -420 L-120 -420 L-340 -160 Z" fill="#fff" opacity={0.22} /></g></Camada>
    {T - t0 < 0.22 && <Tinta cor="#fff" o={1 - (T - t0) / 0.22} />}
    <Vinheta o={0.38} cor={Q} />
  </Palco>); };
/** ele na porta comendo bolo; o piano vem; a vó resolve */
const Porta: React.FC<{ T: number; cam: { x?: number; y?: number; z?: number }; tremor?: number; children?: React.ReactNode; expr?: React.ComponentProps<typeof Zeca>['expr'] }> = ({ T, cam, tremor, children, expr = 'feliz' }) => <Palco t={T} cam={cam} tremor={tremor}><Praca t={T} moveis={false} arvores={false} /><Camada><FachadaVo x={560} y={1500} s={1.35} /><Zeca T={T} x={390} y={1700} s={1.02} semPisca expr={expr} olhar={[0, 0.1]} p={{ maoE: [-60, 120], cotE: 0.8, maoD: [90, 210], cabRot: osc(T, 0.49, 4) }} itemE={<Fatia s={0.85} mordida={0.5} y={-6} />} />{children}</Camada><Vinheta o={0.3} /></Palco>;
export const NaoConsigo: C = ({ T }) => <Porta T={T} cam={{ x: 500, y: kf(T, [[86.8, 1080], [88, 1000]]), z: kf(T, [[86.8, 1.2], [88, 1.02, 'io']]) }}><g transform={`translate(${kf(T, [[86.8, 640], [88.05, 470]])} ${kf(T, [[87.2, -200], [88.1, 640, 'in']])}) rotate(${-14 + (T - 87) * 12}) scale(.72)`}><Piano /></g></Porta>;
export const AVoNaoDeixa: C = ({ T }) => { const h = b(173.5), fora = T > h; return <Porta T={T} tremor={fora ? 16 * Math.exp(-(T - h) * 6) : 0} cam={{ x: 540, y: 1000, z: kf(T, [[88, 1.0], [h, 1.02], [h + 0.08, 1.1, 'back'], [89.4, 1.12]]) }}>
  <Vo T={T} x={kf(T, [[88, 1300], [h - 0.2, 760, 'back']])} y={1700} s={1.05} vira={-0.3} semPisca expr={[[0, 'furia'], [h + 0.2, 'orgulho']]} olhar={fora ? [0.6, -0.8] : [-0.4, -0.9]} p={{ maoE: kf2(T, [[h - 0.25, [130, -40]], [h, [-150, -150], 'in'], [h + 0.3, [-90, -130]]]), cotE: -0.5, maoD: [150, 130], cotD: 1.4, inclina: kf(T, [[h - 0.25, 9], [h, -10, 'in'], [h + 0.4, 0]]) }} itemE={<Frigideira s={1.3} rot={kf(T, [[h - 0.25, 70], [h, -28, 'in'], [h + 0.35, -8, 'back']])} />} />
  <g transform={`translate(${fora ? kf(T, [[h, 440], [h + 0.62, 930, 'out']]) : 440} ${fora ? kf(T, [[h, 860], [h + 0.62, 270, 'out']]) : kf(T, [[88, 380], [h, 860, 'in']])}) rotate(${fora ? (T - h) * 900 : -8}) scale(${fora ? kf(T, [[h, 0.72], [h + 0.62, 0.04]]) : 0.72})`}><Piano quebra={fora ? 1 : 0} /></g>
  {T > h + 0.6 && <g transform={`translate(930 270) rotate(${(T - h) * 200}) scale(${Math.sin(Math.min(1, (T - h - 0.6) / 0.3) * Math.PI) * 1.3})`}><path d="M0 -90 L16 -16 L90 0 L16 16 L0 90 L-16 16 L-90 0 L-16 -16 Z" fill="#fff" {...S} /></g>}
  <Riscos T={T} t0={h} x={500} y={840} r={180} /><Onomatopeia txt="BLÉIM!" x={420} y={560} t={T} t0={h} dur={0.6} tam={160} />
</Porta>; };
export const Bati: C = ({ T }) => { const h = pal(44) - 0.12, pu = T > h ? Math.exp(-(T - h) * 6) : 0; return (
  <Palco t={T} cam={{ x: kf(T, [[89.1, 560], [h, 640, 'out']]), y: 1000, z: kf(T, [[89.1, 1.1], [h, 1.16], [h + 0.1, 1.27, 'back'], [90.7, 1.29]]) }} tremor={pu * 18}>
    <SalaVo t={T} />
    <Camada><Zeca T={T} x={350} y={1500} s={0.94} expr="feliz" vira={0.4} olhar={[0.8, 0]} p={{ maoE: [-110, 230], maoD: [110, 230] }} /><Morte T={T} x={770} y={1510} s={1.08} semPisca expr={[[0, 'foco'], [h - 0.05, 'radiante']]} olhar={T < h ? [-0.5, 0.8] : [0, 0]} p={{ maoE: kf2(T, [[89.1, [-90, 60]], [h - 0.12, [-130, -190], 'out'], [h, [-150, 236], 'in'], [h + 0.22, [-150, 236]]]), maoD: kf2(T, [[h + 0.22, [120, 200]], [h + 0.42, [300, -90], 'back']]), cotE: T > h - 0.08 ? 0.5 : -0.4, cotD: T > h + 0.25 ? -0.4 : 0.8, formaE: T < h ? undefined : 'punho', formaD: T > h + 0.25 ? 'punho' : 'relax', quadril: T > h + 0.3 ? -Math.abs(osc(T, 3, 24)) : 0 }} itemE={T < h ? <Pedra a={6} b={6} s={0.85} /> : undefined} /><MesaPosta T={T} n={6} pulo={pu} /></Camada>
    <Riscos T={T} t0={h} x={640} y={1330} r={170} /><Onomatopeia txt="PÁ!" x={250} y={620} t={T} t0={h} dur={0.55} tam={210} />
    <Vinheta o={0.4} cor={Q} />
  </Palco>); };
/** ninguém se mexe. só a luminária e um grilo */
export const Silencio: C = ({ T }) => { const t0 = b(177.5), q = T > 91.35; return (
  <Palco t={T} cam={{ x: 540, y: 1000, z: kf(T, [[t0, 1.0], [92.2, 1.05, 'lin']]) }}>
    <SalaVo t={T} placar="9.125 × 1?" /><Tinta cor="#1B1650" o={0.16} />
    <Camada><Vo T={T} x={165} y={1470} s={1} semPisca vira={0.5} expr="neutro" olhar={[0.9, 0]} p={{ maoE: [-90, 200], maoD: [96, 200] }} /><Zeca T={T} x={510} y={1490} s={0.94} semPisca vira={0.5} expr="neutro" olhar={q ? [0.1, 0] : [0.9, 0]} p={{ maoE: [-80, 230], maoD: [90, 230] }} /><Morte T={T} x={880} y={1510} s={0.98} semPisca vira={-0.1} expr={q ? 'medo' : 'radiante'} olhar={q ? [-0.9, 0] : [0, 0]} p={{ maoE: [-140, 236], maoD: [300, -90], cotE: 0.5, cotD: -0.4, formaE: 'punho', formaD: 'punho' }} /><MesaPosta T={T} n={6} /></Camada>
    <Vinheta o={0.5} />
  </Palco>); };
export const NaoValeu: C = ({ T }) => { const u = kf(T, [[92.75, 0], [93.4, 1, 'io']]); return (
  <Palco t={T} cam={{ x: 560, y: 1000, z: kf(T, [[92.1, 1.22], [93.6, 1.32, 'lin']]) }}>
    <SalaVo t={T} placar="9.126 × 0" /><Foco x={560} y={960} r={520} cor="#FFE9A8" o={0.4} />
    <Camada><Morte T={T} x={580} y={1520} s={1.2} semPisca expr="vergonha" vira={-0.15} olhar={kf2(T, [[92.3, [-0.9, 0]], [92.7, [-0.9, 0]], [92.9, [0, 0.9]]])} p={{ maoE: [mix(-150, -20, u), mix(222, 206, u)], cotE: 0.7, maoD: [96, 200], cabRot: 6, cabY: 12, sq: 0.95 }} /><MesaPosta T={T} n={0} cafe={false} /><Pedra a={6} b={6} s={0.95} x={mix(400, 556, u)} y={1322} rot={u * 40} /></Camada>
    <Vinheta o={0.46} cor={Q} />
  </Palco>); };
export const MelhorDeTres: C = ({ T }) => { const t0 = b(183), g = 1 - ramp(T, t0, t0 + 0.4); return (
  <Palco t={T} cam={{ x: 540, y: 1000, z: kf(T, [[t0, 1.16], [95.1, 1.3, 'lin']]) }}>
    <SalaVo t={T} placar="9.126 × 0" /><Foco x={540} y={960} r={560} cor="#FFE9A8" o={0.45} />
    <Camada><Vo T={T} x={540} y={1490} s={1.2} semPisca expr="maldade" olhar={[0.6 - g, 0.05]} vira={0.2} p={{ maoE: [-150 + osc(T, 3.4, 50), 196 + osc(T, 3.4, 14, 0.25)], maoD: [150 + osc(T, 3.4, 50, 0.5), 196 + osc(T, 3.4, 14, 0.7)], cabRot: osc(T, 0.98, 5) }} /><MesaPosta T={T} n={0} cafe={false} />{Array.from({ length: 9 }, (_, i) => <Pedra key={i} a={i % 7} b={(i * 3) % 7} costas={i % 2 === 0} s={0.72} x={300 + (i % 5) * 120 + osc(T, 3.4, 34, i * 0.17)} y={1310 + Math.floor(i / 5) * 56 + osc(T, 3.4, 14, i * 0.23)} rot={i * 47 + osc(T, 1.7, 40, i * 0.2)} />)}</Camada>
    <Vinheta o={0.44} cor={Q} />
  </Palco>); };
/** dia seguinte: emenda no primeiro quadro do vídeo */
export const Emenda: C = ({ T }) => { const t0 = b(186); return <><Abertura T={T - b(189)} /><svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{ position: 'absolute', inset: 0 }}><Etiqueta txt="QUARTA" x={540} y={470} t={T} t0={t0 + 0.12} fim={b(188.2)} tam={104} rot={-5} /><Poof x={-300} y={0} p={0} /></svg></>; };
