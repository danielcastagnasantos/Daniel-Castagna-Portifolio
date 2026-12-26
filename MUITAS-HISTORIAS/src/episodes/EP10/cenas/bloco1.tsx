import React from 'react';
import { caminhada, eco, kf, kf2, mola, osc, ramp } from '../../../animations/anim';
import { Camada, Palco } from '../../../camera/Camera';
import { Personagem, poseAndar } from '../../../characters/Personagem';
import { BARBEIRO, HOM1, HOM3, MEDICO, NAM1, NAM2, NAM3 } from '../../../config/personagens';
import { COR } from '../../../config/tema';
import { Foco, LinhasVel, Raios, Vinheta } from '../../../effects/Efeitos';
import { Cama, Chuvisco, PalcoPraca, PracaNoite, QuartoNando, VisaoNoturna } from '../../../environments/FideliaNoite';
import { Txt } from '../../../props/Festa';
import { Buque, Rosa } from '../../../props/Fidelia';
import { Arroz, BaldeGelo, Bolo3, Cafe, FitaOlhos, Plugs, Veu } from '../../../props/Sono';
import { b, pal, pulso } from '../voz';
import { badala, C, Florista, fundoPalco, Marina, NandoP, Padeiro, Prefeito, S } from './comum';
/** A cidade dorme e obedece: ele rege de olho fechado */
export const Abertura: C = ({ T }) => { const v = pal(0, 8), o = pal(0, 11), h = kf(T, [[o - 0.2, 0], [o, 1, 'back']]), L = [{ d: MEDICO, x: 130, y: 1330, s: 0.66 }, { d: NAM2, x: 410, y: 1310, s: 0.64 }, { d: HOM1, x: 690, y: 1310, s: 0.64 }, { d: NAM3, x: 960, y: 1330, s: 0.66 }, { d: BARBEIRO, x: 210, y: 1560, s: 0.84 }, { d: NAM1, x: 880, y: 1570, s: 0.84 }]; return (
  <Palco t={T} tremor={T > o ? 6 * Math.exp(-(T - o) * 5) : 0} cam={{ x: 540, y: kf(T, [[0, 1000], [b(4), 990, 'io'], [b(7.7), 1000]]), z: kf(T, [[0, 1.42], [b(4.4), 1.04, 'io'], [b(7.7), 1.0]]) }}>
    <PracaNoite T={T} hora="22:00" sino={badala(T, 0)} som={1} seed={5} /><Foco x={540} y={1250} r={560} cor="#FFE9B0" o={0.42} />
    <Camada>{L.map((q, i) => { const t0 = v - 0.1 + i * 0.05, c = T > t0, e = kf(T, [[o - 0.12 + i * 0.02, 0], [o + 0.1 + i * 0.02, 1, 'back']]); return <Personagem key={i} d={q.d} t={T} x={q.x} y={q.y} s={q.s} semPisca={c} expr={c ? 'dormindo' : 'confusao'} olhar={[(540 - q.x) / 500, 0.2]} p={{ cabRot: c ? (i % 2 ? 14 : -14) * (1 + eco(T, t0, 3, 6) * 0.5) * (1 - e * 0.6) : 0, maoE: [-150 - e * 90, 190 - e * 300], maoD: [150 + e * 90, 190 - e * 300], cotE: 1 - e * 0.7, cotD: 1 - e * 0.7, formaE: 'aberta', formaD: 'aberta' }} />; })}
      <NandoP T={T} grav mudo arroz={8} x={540} y={1760} s={1.12} semPisca expr="dormindo" p={{ cabRot: osc(T, 0.4, 6), maoE: [-160 - h * 80, 170 - h * 280], maoD: [160 + h * 80, 170 - h * 280], cotE: 1 - h * 0.7, cotD: 1 - h * 0.7, formaE: 'aberta', formaD: 'aberta' }} /></Camada><Vinheta o={0.46} />
  </Palco>); };
const Mini: React.FC<{ T: number }> = ({ T }) => <g><rect x={-200} y={200} width={1500} height={1300} fill="#1B3A4A" /><PalcoPraca T={T} txt="" /><NandoP T={T} grav mudo arroz={8} x={540} y={1182} s={0.8} semPisca expr="dormindo" p={{ maoE: [-170, -40 + osc(T, 0.8, 60)], maoD: [170, -40 + osc(T, 0.8, 60, 0.5)], formaE: 'aberta', formaD: 'aberta' }} /></g>;
/** assiste o resto */
export const Resto: C = ({ T }) => (
  <Palco t={T} cam={{ x: 540, y: 930, z: kf(T, [[b(7.7), 1.02], [pal(1, 5), 1.12], [b(10.7), 1.9, 'in']]) }}>
    <QuartoNando T={T} noite={1} /><Foco x={540} y={820} r={620} cor="#8FE3C4" o={0.6} />
    <Camada><g transform="translate(540 850)"><path d="M-430 300 H430 L480 366 H-480 Z" fill="#8C93A8" {...S} strokeWidth={9} /><rect x={-420} y={-290} width={840} height={590} rx={26} fill="#2A2044" {...S} strokeWidth={13} /><clipPath id="telaR"><rect x={-386} y={-258} width={772} height={520} rx={8} /></clipPath><g clipPath="url(#telaR)"><g transform="translate(-378 -470) scale(.7)"><Mini T={T} /></g><rect x={-386} y={-258} width={772} height={520} fill="#1FBF7A" opacity={0.45} style={{ mixBlendMode: 'color' }} />{Array.from({ length: 14 }, (_, i) => <rect key={i} x={-386} y={-258 + ((i * 38 + T * 40) % 520)} width={772} height={6} fill="#03140D" opacity={0.2} />)}<circle cx={-340} cy={-214} r={13} fill="#FF3B3B" /></g></g></Camada>
    <Camada prof={1.12}><NandoP T={T} mudo vista="costas" x={540} y={2050} s={1.3} arroz={0} p={{ inclina: osc(T, 0.5, 2), maoE: [-150, 100], maoD: [150, 100] }} /></Camada><Vinheta o={0.5} />
  </Palco>);
const Camera: React.FC<{ T: number; hora: string; bat: number; falha?: number }> = (q) => <><VisaoNoturna {...q} o={0.55} /><Vinheta o={0.46} /></>;
/** Padeiro, o BOLO! */
export const OBolo: C = ({ T }) => { const v = pal(2, 2), a = b(10.7), x = kf(T, [[a, 1300], [v + 0.25, 780, 'out']]), w = poseAndar(caminhada(T * 1.1, 64, 36)), an = T < v + 0.25; return (
  <Palco t={T} cam={{ x: 540, y: 960, z: kf(T, [[a, 1.06], [v, 1.1], [v + 0.2, 1.18, 'back']]) }}>
    {fundoPalco(T, 0)}<Foco x={540} y={900} r={560} cor="#fff" o={0.36} />
    <Camada><NandoP T={T} grav arroz={8} x={300} y={1188} s={0.92} semPisca expr="dormindo" vira={0.5} p={{ maoD: kf2(T, [[a, [150, 160]], [pal(2, 0), [235, -30], 'back']]), formaD: 'aponta', maoE: [-140, 170], cabRot: osc(T, 0.5, 5) }} />
      <Padeiro T={-9} vista="lado" flip x={x} y={1330} s={0.98} semPisca expr="dormindo" p={{ ...(an ? w : { inclina: osc(T, 0.5, 5) }), maoE: [80, -190], maoD: [130, -190], cotE: 0.2, cotD: 0.2 }} /><Bolo3 T={T * 2} x={x - 100} y={572 + 180} s={0.78} rot={eco(T, v + 0.25, 1.6, 2.4) * 11} /></Camada>
    <Camera T={T} hora="22:14" bat={0.24} />
  </Palco>); };
/** Florista, as FLORES! */
export const AsFlores: C = ({ T }) => { const a = b(13.4), v = pal(3, 2); return (
  <Palco t={T} cam={{ x: 540, y: 930, z: kf(T, [[a, 1.14], [v, 1.08], [v + 0.2, 1.0, 'back'], [b(16.5), 1.02]]) }}>
    {fundoPalco(T, 0, 0)}<Camada>{T > v - 0.1 && <g transform={`translate(540 1180) scale(${mola(T, v - 0.1, 2.6, 7)}) translate(-540 -1180)`}><g>{Array.from({ length: 17 }, (_, i) => { const q = Math.PI + (i / 16) * Math.PI; return <g key={i} transform={`translate(${540 + Math.cos(q) * 330} ${1030 + Math.sin(q) * 450}) rotate(${i * 40 + osc(T, 0.6, 9, i * 0.1)})`}><Rosa s={0.95} /></g>; })}</g></g>}</Camada><Foco x={540} y={900} r={560} cor="#fff" o={0.36} />
    <Camada><NandoP T={T} grav arroz={8} x={300} y={1188} s={0.92} semPisca expr="dormindo" vira={0.5} p={{ maoE: [-140, 170], maoD: kf2(T, [[a, [170, 60]], [pal(3, 0), [225, -90], 'back']]), formaD: 'aponta', cabRot: osc(T, 0.5, 5) }} />
      <Florista T={-9} x={790} y={1370} s={0.98} semPisca expr="dormindo" p={{ maoE: kf2(T, [[v - 0.4, [-130, 60]], [v, [-215, -120], 'back']]), maoD: kf2(T, [[v - 0.4, [130, 60]], [v, [215, -120], 'back']]), cabRot: -12 }} itemE={<Buque y={-30} s={0.86} />} itemD={<Buque y={-30} s={0.86} cor="#7A3FF2" />} />
      {T > v && Array.from({ length: 26 }, (_, i) => { const u = (T - v) * 0.9 + i * 0.04, x = 540 + Math.sin(i * 7.3) * 520, y = 240 + ((u * 620 + i * 97) % 1250); return <path key={i} d="M0 -18 C24 -16 24 16 0 18 C-16 9 -16 -9 0 -18 Z" fill={i % 2 ? '#FF8FB4' : '#fff'} {...S} strokeWidth={5} transform={`translate(${x} ${y}) rotate(${T * 140 + i * 50})`} />; })}</Camada>
    <Camera T={T} hora="22:16" bat={0.18} />
  </Palco>); };
/** Prefeito… mais ARROZ! */
export const MaisArroz: C = ({ T }) => { const a = b(16.5), v = pal(4, 2), q = ramp(T, v - 0.22, v + 0.04, 'back'); return (
  <Palco t={T} tremor={T > v ? 5 * Math.exp(-(T - v) * 3) : 0} cam={{ x: 540, y: 900, z: kf(T, [[a, 1.02], [v - 0.1, 1.12], [v + 0.14, 1.26, 'back'], [b(20.7), 1.3]]) }}>
    {fundoPalco(T, 0, 1)}<Foco x={540} y={860} r={560} cor="#fff" o={0.4} />
    <Camada><NandoP T={T} grav arroz={T > v ? 26 : 8} x={400} y={1230} s={1.0} semPisca expr="dormindo" vira={0.4} p={{ maoE: [-140, 170], maoD: kf2(T, [[a, [130, 140]], [pal(4, 0), [225, 10], 'back'], [pal(4, 1), [225, -20]]]), formaD: 'aberta', cabRot: osc(T, 0.5, 5) }} />
      <Prefeito T={-9} x={800} y={1330} s={1.02} semPisca expr="dormindo" p={{ cabRot: -14, maoE: [-130 - q * 60, 60 - q * 250], maoD: [130, 60 - q * 210], naFrente: true }} />
      <g transform={`translate(${760 - q * 90} ${1080 - q * 340}) rotate(${-q * 118})`}><path d="M-110 120 C-150 20 -120 -80 -80 -104 H80 C120 -80 150 20 110 120 Q0 150 -110 120 Z" fill="#F3E3B8" {...S} strokeWidth={9} /><path d="M-86 -104 H86 L66 -134 H-66 Z" fill="#E0C98C" {...S} /><Txt y={36} tam={62}>ARROZ</Txt></g>
      <Arroz T={T} t0={v} x={430} y={560} n={150} raio={240} s={1.5} laco queda={1000} /></Camada>
    <Camera T={T} hora="22:17" bat={0.14} />
  </Palco>); };
const Costas: React.FC<{ T: number; y?: number }> = ({ T, y = 1720 }) => <>{[HOM1, NAM2, HOM3, NAM1, MEDICO].map((d, i) => <Personagem key={i} d={d} t={T} vista="costas" x={40 + i * 250} y={y + (i % 2) * 60} s={0.7} p={{ cabRot: 12 * (i % 2 ? 1 : -1) }} />)}</>;
/** ensaiando… um CASAMENTO */
export const Casamento: C = ({ T }) => { const a = b(20.7), v = pal(5, 4); return (
  <Palco t={T} cam={{ x: 540, y: kf(T, [[a, 820], [v, 880], [b(25), 960]]), z: kf(T, [[a, 1.75], [v - 0.12, 1.6], [v + 0.25, 1.0, 'outExpo'], [b(25), 0.98]]) }}>
    {fundoPalco(T, 0, 1)}<Foco x={540} y={820} r={500} cor="#fff" o={0.46} />
    <Camada><Bolo3 T={T} x={790} y={1184} s={0.6} /><NandoP T={T} grav arroz={14} mudo x={470} y={1188} s={0.8} semPisca expr="dormindo" p={{ maoE: [-50, 60], maoD: [50, 60], naFrente: true, cabRot: osc(T, 0.4, 5) }} />{[180, 880].map((x, i) => <g key={x} transform={`translate(${x} 1300)`}><path d="M-46 0 L-62 -110 H62 L46 0 Z" fill="#fff" {...S} /><Buque y={-120} s={0.9} cor={i ? '#7A3FF2' : undefined} /></g>)}</Camada>
    <Camada prof={1.06}><path d="M430 1960 L486 1370 H594 L650 1960 Z" fill="#F0483E" {...S} strokeWidth={8} /><Costas T={T} /></Camada>
    <Camera T={T} hora="22:19" bat={0.1} />
  </Palco>); };
/** aí a noiva chegou */
export const ANoiva: C = ({ T }) => { const a = b(25), x = kf(T, [[a, 1230], [b(28), 700, 'out']]), w = poseAndar(caminhada((T - a) * 0.85, 40, 20)); return (
  <Palco t={T} cam={{ x: 540, y: 960, z: kf(T, [[a, 1.1], [b(28), 1.22]]) }}>
    {fundoPalco(T, 5, 1)}<Foco x={x} y={900} r={480} cor="#fff" o={0.66} />
    <Camada><NandoP T={T} grav arroz={14} mudo x={210} y={1300} s={1.0} semPisca expr="dormindo" vira={0.6} p={{ maoE: [-50, 60], maoD: [50, 60], naFrente: true, cabRot: osc(T, 0.4, 5) }} />
      <Marina T={-9} cracha={1} vista="lado" flip x={x} y={1330} s={1.12} semPisca expr="neutro" e={0} d={0} p={{ ...w, maoE: [70, 40], maoD: [80, 50] }} chapeu={<Veu T={T} frente={1} />} itemD={<Buque y={-20} s={0.7} />} /></Camada>
    <Camera T={T} hora="22:20" bat={0.05} />
  </Palco>); };
/** e a bateria… ACABOU */
export const Bateria: C = ({ T }) => { const a = b(28), v = pal(7, 3); return T > v ? <Palco t={T}><Camada><rect x={-100} y={-100} width={1400} height={2200} fill="#0B1218" /></Camada><g opacity={Math.max(0, 1 - (T - v) * 5)}><Chuvisco T={T} /></g><Camada><g transform={`translate(540 860) scale(${mola(T, v + 0.06, 3, 7)})`}><rect x={-210} y={-105} width={390} height={210} rx={34} fill="none" stroke="#EFFFF6" strokeWidth={22} /><rect x={190} y={-44} width={34} height={88} rx={10} fill="#EFFFF6" /><rect x={-176} y={-72} width={46} height={144} rx={8} fill="#FF3B3B" opacity={(T * 3) % 1 < 0.55 ? 1 : 0.15} /></g></Camada><Vinheta o={0.5} /></Palco> : (
  <Palco t={T} cam={{ x: 700, y: 820, z: kf(T, [[a, 1.35], [v, 1.75, 'in']]) }}>
    {fundoPalco(T, 5, 1)}<Foco x={700} y={820} r={420} cor="#fff" o={0.6} />
    <Camada><Marina T={-9} cracha={1} x={700} y={1330} s={1.12} semPisca expr="neutro" e={0} d={0} p={{ maoE: kf2(T, [[a, [-60, 60]], [v, [-130, -40], 'io']]), maoD: kf2(T, [[a, [60, 60]], [v, [130, -40], 'io']]), naFrente: true }} chapeu={<Veu T={T} frente={1} />} /></Camada>
    <VisaoNoturna T={T} hora="22:20" bat={(T * 4) % 1 < 0.5 ? 0.04 : 0} o={0.55} falha={kf(T, [[a, 0], [v - 0.5, 0], [v, 1]])} /><Vinheta o={0.46} />
  </Palco>); };
/** NÃO! Quem é a NOIVA?! */
export const Nao: C = ({ T }) => { const a = b(31.6), v = pal(8, 4), sh = osc(T, 5, T < pal(8, 1) ? 12 : 3); return (
  <Palco t={T} tremor={5 * Math.exp(-(T - a) * 2)} cam={{ x: 540, y: 960, z: kf(T, [[a, 1.3], [a + 0.3, 1.08, 'out'], [v, 1.14], [v + 0.15, 1.32, 'back'], [b(35.7), 1.36]]) }}>
    <QuartoNando T={T} noite={0.7} /><Foco x={540} y={880} r={560} o={0.5} />
    <Camada><Cama parte="fundo" /><NandoP T={T} grav olheira arroz={10} x={540} y={1760} s={1.26} semPisca expr={[[0, 'desespero'], [pal(8, 1), 'susto'], [v, 'desespero']]} olhar={[0, kf(T, [[a, 0.8], [v - 0.1, 0.8], [v, 0, 'out']])]} p={{ maoE: [-150, 90], maoD: [150, 90], naFrente: false, cabRot: sh * 0.5 }} /><g transform={`translate(540 1450) rotate(${sh})`}><rect x={-240} y={-170} width={480} height={300} rx={22} fill="#C9CEDB" {...S} strokeWidth={11} /><path d="M-26 -58 L46 -16 L-26 26 Z" fill="#fff" {...S} />{[-1, 1].map((k) => <g key={k} transform={`translate(${k * 236} 0)`}><rect x={-34} y={-50} width={68} height={100} rx={32} fill="#EDB98D" {...S} /><path d={`M${-k * 30} -18 h${k * 34} M${-k * 30} 14 h${k * 34}`} {...S} strokeWidth={5} /></g>)}</g></Camada>{T > v && <LinhasVel t={T} o={0.26} />}<Vinheta o={0.4} />
  </Palco>); };
/** Prova do véu ("I don't know what to do, I don't know what to say"): florista, prefeito, padeiro… e Marina, que ele descarta */
export const ProvaVeu: C = ({ T }) => { const a = b(35.7), D = b(2.1), i = Math.min(3, Math.floor((T - a) / D)), t0 = a + i * D, u = T - t0, ve = ramp(T, t0 + 0.12, t0 + 0.32, 'bounce'), x = t0 + 0.62, V = <g transform={`translate(0 ${-(1 - ve) * 330})`} opacity={u > 0.1 ? 1 : 0}><Veu T={T} /></g>, q = { T, x: 700, y: 1660, s: 1.08, semPisca: true, chapeu: V }; const cor = [['#FFC2D9', '#FFD5E5'], ['#BFD8FF', '#D3E4FF'], ['#FFE3A6', '#FFEDC4'], ['#D9C6FF', '#E8DCFF']][i]; return (
  <Palco t={T} cam={{ x: 540, y: 980, z: kf(T, [[t0, 1.16], [t0 + 0.2, 1.02, 'out'], [t0 + D, 1.08]]), rot: [-2, 2, -2, 0][i] }}>
    <Camada><rect x={-600} y={-600} width={2400} height={3200} fill={cor[0]} /><Raios t={T} c1={cor[0]} c2={cor[1]} cx={700} cy={1000} vel={0.16} /></Camada><Foco x={690} y={1100} r={560} o={0.4} />
    <Camada><ellipse cx={540} cy={1690} rx={620} ry={70} fill={COR.linha} opacity={0.13} />
      {i === 0 && <Florista {...q} expr={[[0, 'confusao'], [t0 + 0.3, 'radiante']]} p={{ maoE: [-60, 30], maoD: [60, 30], naFrente: true, quadril: pulso(T) * 14 }} />}
      {i === 1 && <Prefeito {...q} expr={[[0, 'surpresa'], [t0 + 0.3, 'orgulho']]} p={{ maoE: [-190, 60], maoD: [190, 60], quadril: pulso(T) * 14 }} />}
      {i === 2 && <Padeiro {...q} expr={[[0, 'confusao'], [t0 + 0.3, 'vergonha']]} p={{ maoE: [-60, -60], maoD: [60, -60], naFrente: true, quadril: pulso(T) * 14 }} />}
      {i === 3 && <Marina {...q} chapeu={V} expr={[[0, 'surpresa'], [t0 + 0.32, 'radiante'], [x + 0.2, 'decepcao']]} olhar={[-0.7, 0]} p={{ maoE: [-60, 30], maoD: [60, 30], naFrente: true, quadril: pulso(T) * 14 }} />}
      <NandoP T={T} mudo olheira x={240} y={1720} s={1.0} semPisca expr={i === 3 ? [[0, 'desconfianca'], [x, 'confusao']] : 'desconfianca'} olhar={[0.9, 0]} vira={0.45} p={{ maoD: u < 0.35 ? [230, -90] : i === 3 ? kf2(T, [[t0 + 0.35, [230, -90]], [x, [40, -60], 'io']]) : [150, 160], maoE: [-120, 170], formaD: 'aberta', cabRot: T > x ? osc(T, 2.4, 9) : 0, naFrente: true }} />
      {i < 3 && T > x && <g transform={`translate(700 1010) rotate(-9) scale(${mola(T, x, 3.4, 9) * 1.1})`}><path d="M-190 -190 L190 190 M190 -190 L-190 190" {...S} strokeWidth={98} /><path d="M-190 -190 L190 190 M190 -190 L-190 190" stroke="#F0483E" strokeWidth={66} strokeLinecap="round" /></g>}
      {i === 3 && T > x + 0.1 && <g transform={`translate(240 830) scale(${mola(T, x + 0.1, 3, 8)}) rotate(-6)`}><rect x={-160} y={-80} width={320} height={160} rx={50} fill="#fff" {...S} strokeWidth={10} /><path d="M-20 70 L10 130 L44 70 Z" fill="#fff" {...S} /><rect x={-26} y={62} width={90} height={14} fill="#fff" /><Txt y={36} tam={100}>NAH</Txt></g>}</Camada><Vinheta o={0.26} />
  </Palco>); };
/** precisava ficar ACORDADO */
export const Acordado: C = ({ T }) => { const v = pal(9, 3), h = [b(45), b(45.5), v].reduce((s, q) => s + (T > q ? Math.exp(-(T - q) * 9) : 0), 0); return (
  <Palco t={T} tremor={h * 5} cam={{ x: 540, y: 960, z: kf(T, [[b(44.2), 1.0], [v, 1.12], [v + 0.14, 1.34, 'back'], [b(48.2), 1.4]]) }}>
    <QuartoNando T={T} noite={0.75} hora="21:30" /><Foco x={540} y={900} r={560} cor="#FFE2A8" o={0.5} />
    <Camada><Cama parte="fundo" /><NandoP T={T} mudo olheira x={540} y={1840} s={1.34} semPisca expr={T > v ? 'susto' : [[0, 'dormindo'], [b(45), 'foco']]} olhar={[0, 0]} p={{ maoE: [-160 + h * 44, -120], maoD: [160 - h * 44, -120], cotE: -0.9, cotD: -0.9, formaE: 'aberta', formaD: 'aberta', naFrente: true, cabRot: h * 6 }} /><Cama parte="frente" y={1500} /></Camada><Vinheta o={0.44} />
  </Palco>); };
/** dez CAFÉS, balde de GELO, fita adesiva */
export const Kit: C = ({ T }) => { const g = pal(10, 2) - 0.06, f = pal(10, 6) - 0.04, k = T < g ? 0 : T < f ? 1 : 2, a = [b(48.2), g, f][k], cor = [['#FFB36B', '#FFC48A'], ['#9BE0F5', '#B9ECFA'], ['#FFE28A', '#FFEDB0']][k], cf = pal(10, 0); return (
  <Palco t={T} tremor={k === 1 ? 4 : 0} cam={{ x: 540, y: 960, z: kf(T, [[a, 1.18], [a + 0.18, 1.02, 'out'], [a + 1.4, 1.1]]), rot: [-2, 2, 0][k] }}>
    <Camada><rect x={-600} y={-600} width={2400} height={3200} fill={cor[0]} /><Raios t={T} c1={cor[0]} c2={cor[1]} cx={540} cy={1000} vel={0.2} /></Camada><Foco x={540} y={960} r={580} o={0.4} />
    <Camada>{k === 0 && <><NandoP T={T} mudo olheira x={400} y={1840} s={1.24} semPisca expr={[[0, 'foco'], [pal(10, 1), 'desespero']]} olhar={[0.7, -0.5]} tremor={T > pal(10, 1) ? 1.6 : 0.4} p={{ maoE: [-140, 190], maoD: [70, -40], formaD: 'segura', cotD: 1 }} itemD={<Cafe s={0.9} y={10} cor="#fff" />} />{Array.from({ length: 10 }, (_, i) => { const t0 = cf - 0.1 + i * 0.06, q = ramp(T, t0, t0 + 0.12, 'in'); return T > t0 && <Cafe key={i} x={830 + osc(T, 0.9, 1.6 * i) + (i % 2 ? 8 : -8)} y={1380 - i * 92 - (1 - q) * 260} s={1.04} cor={['#F0483E', '#7A3FF2', '#3FC1C9', '#4FBF67', '#F08A24'][i % 5]} />; })}<path d="M690 1384 H980 V1410 H690 Z" fill="#A9683C" {...S} /><path d="M720 1410 V1900 M950 1410 V1900" {...S} strokeWidth={22} /></>}
      {k === 1 && <><BaldeGelo parte="fundo" x={540} y={1560} s={2.0} /><NandoP T={T} mudo olheira x={540} y={1540 - ramp(T, pal(10, 5), pal(10, 5) + 0.1, 'out') * 60} s={1.12} semPisca expr={[[0, 'medo'], [pal(10, 5) - 0.03, 'susto']]} olhar={[0, 0]} tremor={3} p={{ maoE: [-190, -60], maoD: [190, -60], formaE: 'aberta', formaD: 'aberta' }} chapeu={<g fill="#D8F6FF" {...S} strokeWidth={5}><path d="M-60 -150 l10 50 l12 -50 Z M0 -160 l10 44 l12 -44 Z M50 -150 l10 50 l12 -50 Z" /></g>} /><BaldeGelo x={540} y={1560} s={2.0} /></>}
      {k === 2 && <><NandoP T={T} mudo x={540} y={1980} s={1.66} semPisca expr="susto" olhar={[osc(T, 1.4, 0.6), 0]} tremor={1.4} p={{ maoE: [-150, 170], maoD: [150, 170], cabRot: osc(T, 1.96, 4) }} chapeu={<g transform={`scale(${1 + Math.max(0, eco(T, f + 0.12, 3, 7)) * 0.1})`}><FitaOlhos /></g>} /></>}</Camada><Vinheta o={0.28} />
  </Palco>); };
void Plugs;
