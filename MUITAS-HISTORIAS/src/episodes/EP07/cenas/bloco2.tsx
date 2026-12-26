import React from 'react';
import { Camada, Palco } from '../../../camera/Camera';
import { clamp, eco, kf, kf2, mix, mola, osc, ramp, rand } from '../../../animations/anim';
import { Foco, LinhasVel, Tinta, Vinheta } from '../../../effects/Efeitos';
import { Cabine, Predio } from '../../../environments/Ipe';
import { Buque } from '../../../props/Fidelia';
import { Txt } from '../../../props/Festa';
import { Balde, Fonezinho, Gelo, NotasVoam, Olhinhos, Ondas, Pensa, TelaSemWifi } from '../../../props/Ipe';
import { Celular } from '../../../props/Policia';
import { LIA } from '../../../config/personagens';
import { b, fala, pal, pulso } from '../voz';
import { Bruno, C, Cao, Claudio, Fundo, Joaquim, Lia, S, Teo } from './comum';
/** Cabine no apagão com a luz de emergência âmbar. */
export const Emerg: React.FC<{ T: number; k?: number; x?: number; y?: number }> = ({ T, k = 1, x = 540, y = 1000 }) => <><Cabine t={T} luz={0} /><Tinta cor="#1A1550" o={0.52} /><Camada opacity={k}><path d="M500 150 L-200 1900 H1280 L580 150 Z" fill="#FFB13B" opacity={0.13} /><rect x={470} y={120} width={140} height={54} rx={20} fill="#FFB13B" {...S} /><Foco x={x} y={y} r={620} cor="#FFB13B" o={0.5} /></Camada></>;
export const BomElevador: C = ({ T }) => { const v = pal(19, 1); return (
  <Palco t={T} cam={{ x: kf(T, [[44.4, 540], [v - 0.05, 540], [v + 0.2, 420, 'out']]), y: 1090, z: kf(T, [[44.4, 1.36], [v, 1.44], [46.5, 1.4]]) }}>
    <Cabine t={T} andar="2" seta={-1} musica={kf(T, [[44.8, 0.55], [v, 0]])} /><Foco x={430} y={1080} r={560} o={0.45} />
    <Camada><Joaquim T={T} x={545} y={1430} s={0.8} balde={0.8} semPisca expr={[[0, 'surpresa'], [v + 0.3, 'decepcao']]} olhar={[-0.7, 0.3]} p={{ maoD: [70, 60], maoE: [-60, 60], naFrente: true }} />
      <Teo T={T} x={330} y={1740} s={1} semPisca vira={kf(T, [[v - 0.25, 0.5], [v, -0.5, 'back']])} expr={[[0, 'surpresa'], [v - 0.3, 'medo'], [v, 'vergonha']]} olhar={T > v - 0.2 ? [-0.8, -0.2] : [0.9, 0]} p={{ maoE: kf2(T, [[v - 0.15, [-150, 90]], [v + 0.1, [-226, -30 + (T > v ? 16 * Math.abs(osc(T, 2.6)) : 0)], 'back']]), formaE: T > v - 0.1 ? 'aberta' : 'segura', rotE: T > v - 0.1 ? -100 : undefined, cotE: -0.3, cabRot: kf(T, [[v - 0.2, 4], [v, -7, 'back']]) }} itemE={T < v - 0.1 ? <Buque s={0.8} rot={-24} /> : undefined} />
      <Lia T={T} x={760} y={1740} s={1} semPisca vira={-0.4} expr={[[0, 'feliz'], [v + 0.15, 'confusao'], [v + 0.7, 'decepcao']]} olhar={[-0.9, 0]} p={{ cabRot: kf(T, [[v, -3], [v + 0.4, 6]]) }} /></Camada><Vinheta o={0.4} />
  </Palco>); };
/** vergonha coletiva, com a letra rindo dele */
export const VergonhaGeral: C = ({ T }) => { const t0 = b(91), q = clamp((T - t0) / 0.5); return (
  <Palco t={T} cam={{ x: kf(T, [[t0, 560], [b(93.4), 540], [b(94), 380, 'io']]), y: kf(T, [[t0, 980], [b(93.4), 980], [b(94), 1120, 'io']]), z: kf(T, [[t0, 1.18], [t0 + 0.3, 1.0, 'out'], [b(93.4), 1.04], [b(94), 1.42, 'io']]) }}>
    <Cabine t={T} andar="1" seta={-1} musica={0.3} /><Tinta cor="#3A4A9A" o={0.16} /><Foco x={300} y={1100} r={460} o={0.4} />
    <Camada><Bruno T={T} x={925} y={1455} s={0.84} semPisca expr="triste" p={{ maoE: [-60, 130], maoD: [60, 130], naFrente: true, cabRot: 6 + osc(T, 0.98, 5), cabY: 14 * q }} /><Claudio T={T} x={135} y={1445} s={0.82} semPisca expr="decepcao" olhar={[0.3, -0.9]} p={{ cabRot: osc(T, 0.98, 6) }} />
      <Joaquim T={T} x={545} y={1430} s={0.8} semPisca expr="decepcao" p={{ maoE: [-150, 80], maoD: [130, 150], cabRot: osc(T, 0.98, 6, 0.2) }} itemD={<Balde cheio={0} s={0.9} rot={kf(T, [[t0, 0], [t0 + 0.3, 128, 'back']])} />} />
      {Array.from({ length: 12 }, (_, i) => { const u = T - t0 - 0.12 - i * 0.03; return u > 0 ? <circle key={i} cx={650 + (rand(i) - 0.5) * 90 + u * 60 * (rand(i + 3) - 0.3)} cy={Math.min(1500 + rand(i) * 80, 1280 + 1500 * u * u)} r={17} fill={i % 3 ? '#FFFBEA' : '#FFE28A'} {...S} strokeWidth={5} /> : null; })}
      <Lia T={T} x={760} y={1740} s={1} semPisca expr={[[0, 'decepcao'], [b(92.6), 'feliz']]} olhar={T > b(92.6) ? [-0.8, 0.1] : [0, -0.8]} vira={T > b(92.6) ? -0.2 : 0.1} p={{ sq: kf(T, [[t0, 1.03], [t0 + 0.6, 0.97]]) }} />
      <Teo T={T} x={285} y={1740} s={1} rot={kf(T, [[t0, 0], [t0 + 0.35, -9, 'in']]) + eco(T, t0 + 0.35, 4, 6) * 2} semPisca vira={-0.5} expr={[[0, 'vergonha'], [t0 + 0.5, 'triste']]} olhar={[-0.4, 0.7]} p={{ maoE: [-110, 190], maoD: [100, 200], cabRot: -10 + (T > b(92) ? -5 * pulso(T) : 0) }} />
      <Cao T={T} x={520} y={1850} s={0.74} vista="barriga" expr="satisfeito" /></Camada><Vinheta o={0.42} />
  </Palco>); };
export const Apagao: C = ({ T }) => { const v = pal(20, 4), t0 = b(95.7); return (
  <Palco t={T} tremor={T > v ? 14 * Math.exp(-(T - v) * 5) : 0} cam={{ x: 540, y: kf(T, [[t0, 900], [v, 960], [b(99.2), 1000]]), z: kf(T, [[t0, 1.0], [v, 1.07], [v + 0.1, 1.02, 'out'], [b(99.2), 1.2]]) }}>
    <Predio t={T} noite={1} cab={T < v + 0.2 ? kf(T, [[t0, 0.7], [v + 0.2, 2.45, 'lin']]) : 2.45 + eco(T, v + 0.2, 5, 6) * 0.06} luzCab={T > v + 0.15 ? 0 : 1} ac={(i) => (T > v + 0.03 + Math.floor(i / 4) * 0.045 ? 0 : 0.95)} cabine={T < v + 0.15 ? <><Lia T={T} x={42} y={186} s={0.3} semPisca expr="feliz" /><Teo T={T} x={-40} y={186} s={0.3} semPisca expr="triste" /></> : <Olhinhos x={0} y={0} s={0.5} t={T} />} />
    <Tinta cor="#0E0B2C" o={T > v ? 0.5 : 0} /><Vinheta o={0.5} />
  </Palco>); };
/** as notas caem duras no chão */
export const MusicaParou: C = ({ T }) => { const v = pal(21, 3), dur = T > v; return (
  <Palco t={T} cam={{ x: 600, y: kf(T, [[b(99.2), 960], [v, 940], [v + 0.7, 1040]]), z: kf(T, [[b(99.2), 1.08], [v, 1.14], [b(104), 1.2]]) }}>
    <Emerg T={T} k={T > b(102.9) && (T > b(103.2) || Math.floor(T * 22) % 2 === 0) ? 1 : 0} x={640} />
    <Camada><g opacity={0.92}><Fundo T={T} c={{ expr: 'surpresa' }} j={{ expr: 'surpresa' }} r={{ expr: 'surpresa' }} /></g><Teo T={T} x={310} y={1740} s={1} semPisca vira={0.4} expr={[[0, 'surpresa'], [v, 'susto']]} olhar={kf2(T, [[v, [0.8, -0.7]], [v + 0.5, [0.8, 0.8]]])} /><Lia T={T} x={760} y={1740} s={1} semPisca expr={[[0, 'neutro'], [v + 0.1, 'confusao']]} olhar={[0, 0]} />
      {T < b(102.9) && <rect x={-200} y={-200} width={1500} height={2300} fill="#0E0B2C" opacity={0.42} />}
      <Pensa x={700} y={560} w={300} h={190} t={T} t0={-1} t1={v + 0.28} de={[740, 1010]} cor={dur ? '#8E86B8' : '#FFC2DC'} k={3}>{!dur && <NotasVoam x={0} y={130} t={T * 0.5} n={6} r={130} alt={260} />}</Pensa>
      {dur && [0, 1, 2, 3, 4].map((i) => { const u = T - v - 0.15 - i * 0.07; if (u < 0) return null; const y = Math.min(1790 + (i % 2) * 40, 560 + 2600 * u * u); return <g key={i} transform={`translate(${480 + i * 116} ${y}) rotate(${y > 1780 ? 80 + i * 20 : u * 260})`}><path d="M0 0 V-90 L62 -108 V-20" fill="none" stroke="#2A2044" strokeWidth={30} strokeLinejoin="round" strokeLinecap="round" /><path d="M0 0 V-90 L62 -108 V-20" fill="none" stroke="#8E86B8" strokeWidth={15} strokeLinejoin="round" strokeLinecap="round" /><ellipse cx={-18} cy={2} rx={27} ry={20} fill="#8E86B8" {...S} /><ellipse cx={44} cy={-16} rx={27} ry={20} fill="#8E86B8" {...S} /></g>; })}</Camada><Vinheta o={0.55} />
  </Palco>); };
export const Gelei: C = ({ T }) => { const v = pal(22, 4), g = T > v + 0.05; return (
  <Palco t={T} tremor={g ? 8 * Math.exp(-(T - v) * 5) : 0} cam={{ x: 500, y: 1080, z: kf(T, [[b(104), 1.3], [v, 1.44], [v + 0.12, 1.3, 'back'], [b(107.5), 1.36]]) }}>
    <Emerg T={T} x={470} /><Camada><Teo T={T} x={470} y={1780} s={1.12} semPisca congelado={g} tremor={T < v ? 1.2 : 0} expr={[[0, 'medo'], [v, 'susto']]} olhar={[0.8, 0]} vira={0.2} p={{ maoE: [-120, 110], maoD: [130, 60], formaE: 'aberta', formaD: 'aberta', sq: 1.02 }} /><Gelo x={470} y={1790} w={500} h={830} p={g ? Math.max(0, mola(T, v + 0.05, 4, 9)) : 0} />
      <Lia T={T} x={960} y={1740} s={1.02} semPisca vira={kf(T, [[v + 0.2, 0.2], [v + 0.7, -0.5]])} expr="desconfianca" olhar={T > v + 0.35 ? [-0.9, 0] : [0.3, 0]} /></Camada><Vinheta o={0.55} />
  </Palco>); };
export const UmFoneMao: C = ({ T }) => { const v = pal(23, 1), m = mola(T, b(107.6), 2.6, 7); return (
  <Palco t={T} cam={{ x: 560, y: 1000, z: kf(T, [[b(107.5), 1.12], [v, 1.16], [v + 0.14, 1.3, 'back'], [b(110.5), 1.34]]) }}>
    <Emerg T={T} x={640} y={820} /><Camada><Lia T={T} x={770} y={1880} s={1.35} fone={false} semPisca expr="decepcao" olhar={[-0.8, -0.1]} vira={-0.3} p={{ maoE: [-215, -10], cotE: 0.3, maoD: [130, 110], naFrente: true }} />
      <Teo T={T} x={200} y={1830} s={1.12} semPisca vira={0.5} expr={[[0, 'confusao'], [v, 'susto']]} olhar={[0.9, -0.5]} p={{ maoD: [70, 80] }} />
      <g transform={`translate(${470} ${mix(1300, 800, m)}) rotate(${osc(T, 0.8, 6) - 8})`}><Foco x={0} y={30} r={330} cor="#fff" o={0.6} /><Fonezinho s={2.5} luz={0} y={-60} /></g>
      <Celular x={850} y={1640} s={0.66} rot={8 + osc(T, 0.5, 2)}><TelaSemWifi t={T} /></Celular></Camada><Vinheta o={0.5} />
  </Palco>); };
export const NaoOuvir: C = ({ T }) => { const v = pal(24, 4); return (
  <Palco t={T} tremor={T > v ? 9 * Math.exp(-(T - v) * 5) : 0} cam={{ x: 540, y: kf(T, [[b(110.5), 1080], [v, 1060]]), z: kf(T, [[b(110.5), 1.2], [v - 0.04, 1.3], [v + 0.12, 1.5, 'back'], [b(115), 1.54]]) }}>
    <Emerg T={T} x={560} /><Camada><Fundo T={T} c={{ x: 130, expr: 'desconfianca' }} j={{ x: 340, expr: 'neutro', olhar: [0.6, 0.2] }} r={{ expr: 'neutro' }} />
      <Lia T={T} x={560} y={1760} s={1.16} fone={false} semPisca expr={[[0, 'decepcao'], [v, 'raiva']]} olhar={T > v ? [0, 0.05] : kf2(T, [[56.6, [-0.7, 0]], [57.6, [0, -0.7]]])} p={{ maoD: kf2(T, [[v - 0.12, [130, 120]], [v + 0.08, [120, 40], 'back']]), formaD: 'punho', maoE: [-222, 10], cotE: 0.4, naFrente: true, cabRot: T > v ? 3 : osc(T, 0.5, 5), inclina: T > v ? 3 : 0 }} itemE={<Fonezinho s={0.62} />} itemD={T > v - 0.05 ? <g transform={`rotate(8) scale(${Math.max(0.2, mola(T, v - 0.05, 3, 8)) * 1.5})`}><circle r={44} fill={LIA.pele} {...S} /><path d="M-26 26 q26 18 52 0 M-30 8 h12 M18 8 h12" fill="none" {...S} strokeWidth={5} /><ellipse cy={-12} rx={25} ry={29} fill={LIA.pele} {...S} /><path d="M-12 -22 Q0 -36 12 -22" fill="none" {...S} strokeWidth={5} /></g> : undefined} /></Camada><Vinheta o={0.52} />
  </Palco>); };
export const Eu: C = ({ T }) => (
  <Palco t={T} cam={{ x: 540, y: 1000, z: kf(T, [[b(115), 1.0], [b(116.5), 1.08]]) }}>
    <Emerg T={T} /><Camada><Fundo T={T} c={{ expr: 'decepcao', olhar: [0.9, 0.3] }} j={{ y: 1420, x: 330, expr: 'decepcao', olhar: [0.9, 0.3] }} r={{ expr: 'decepcao', olhar: [-0.9, 0.5] }} /><Cao T={T} x={815} y={1800} s={0.85} semPisca expr="desconfiado" olhar={[-1, -0.2]} /><Teo T={T} x={560} y={1740} s={0.94} semPisca expr="confusao" olhar={[0, 0]} p={{ maoD: kf2(T, [[b(115), [120, 120]], [b(115.4), [34, 60], 'back']]), formaD: 'aponta', rotD: 190, naFrente: true, sq: 0.97 }} /></Camada><Vinheta o={0.55} />
  </Palco>);
export const Narra: C = ({ T }) => { const v = pal(25, 1); return (
  <Palco t={T} tremor={T > v ? 7 : 0} cam={{ x: 540, y: 1010, z: kf(T, [[b(116.5), 1.1], [v, 1.12], [v + 0.12, 1.22, 'back'], [b(119.5), 1.26]]) }}>
    <Emerg T={T} x={300} /><Camada>{T > v - 0.05 && <Ondas x={300} y={1170} t={T} r={760} n={5} o={0.9} />}<Teo T={T} x={300} y={1740} s={1} semPisca expr={[[0, 'confusao'], [v, 'surpresa']]} olhar={[0.9, 0]} vira={0.3} p={{ cabRot: T > v ? osc(T, 8, 2) : 0 }} />
      <Lia T={T} x={760} y={1760} s={1.08} fone={false} semPisca vira={-0.4} expr={[[0, 'raiva'], [v, 'furia']]} olhar={[-0.9, 0]} p={{ maoE: T > v ? [-190, -70 + osc(T, 4, 30)] : [-150, 60], maoD: T > v ? [190, -70 - osc(T, 4, 30)] : [150, 60], formaE: 'aberta', formaD: 'aberta', cotE: -0.4, cotD: -0.4, inclina: -5 }} /></Camada><Vinheta o={0.5} />
  </Palco>); };
/** instante em que o Téo cutuca a legenda (usado também pela legenda) */
export const CUTUCA = [62.95, 63.32];
export const TemLegenda: C = ({ T }) => { const v = pal(26, 4), o = pal(26, 1), k = CUTUCA.reduce((s, c) => s + Math.exp(-(((T - c) / 0.09) ** 2)), 0), ve = T > v + 0.1; return (
  <Palco t={T} cam={{ x: 540, y: kf(T, [[b(119.5), 1010], [v, 1010], [v + 0.25, 1120, 'io']]), z: kf(T, [[b(119.5), 1.16], [v, 1.1], [v + 0.25, 1.2, 'io'], [b(125), 1.24]]) }}>
    <Emerg T={T} x={540} y={1300} /><Camada><Fundo T={T} c={{ expr: 'neutro', olhar: ve ? [0.5, 1] : [0.8, 0], p: { cabRot: ve ? 8 : 0 } }} j={{ balde: 0.5, expr: ve ? 'feliz' : 'neutro', olhar: ve ? [0, 1] : [0.6, 0], p: { maoD: [70, 60], naFrente: true } }} r={{ expr: ve ? 'surpresa' : 'neutro', olhar: ve ? [-0.5, 1] : [-0.6, 0], p: { cabRot: ve ? -8 : 0 } }} />
      <Teo T={T} x={260} y={1760} s={1.04} semPisca vira={ve ? 0.2 : 0.3} expr={[[0, 'confusao'], [v + 0.1, 'surpresa'], [CUTUCA[0], 'susto']]} olhar={ve ? [0.5, 1] : [0.8, 0]} p={{ inclina: kf(T, [[v, 0], [v + 0.35, 8]]), cabRot: kf(T, [[v, 0], [v + 0.35, 8]]), maoD: kf2(T, [[v + 0.3, [120, 130]], [v + 0.5, [150, 60 + 60 * k]]]), formaD: T > v + 0.25 ? 'aponta' : 'relax', rotD: T > v + 0.25 ? 78 : undefined, cotD: -0.5, naFrente: true }} />
      <Lia T={T} x={790} y={1760} s={1.04} fone={false} semPisca vira={-0.2} expr={[[0, 'raiva'], [v, 'orgulho']]} olhar={ve ? [-0.4, 0.9] : [-0.8, 0.2]} p={{ maoE: kf2(T, [[o - 0.2, [-130, 60]], [o, [-170, 90], 'back']]), formaE: 'aponta', rotE: 112 + eco(T, v, 4, 4) * 10, cotE: -0.5, maoD: [120, 60], formaD: 'relax', cotD: 1, naFrente: true }} /></Camada><Vinheta o={0.46} />
  </Palco>); };
export const TaoAlto: C = ({ T }) => { const a = fala(T, 'n'), v = pal(27, 3); return (
  <Palco t={T} tremor={3 + a * 9} cam={{ x: 540, y: 1040, z: kf(T, [[b(125), 1.06], [v, 1.14], [v + 0.14, 1.28, 'back'], [b(130), 1.32]]) }}>
    <Emerg T={T} /><Camada><Ondas x={540} y={1130} t={T * 1.3} r={900} n={6} o={0.35 + a * 0.65} w={34} />
      <Fundo T={T} c={{ x: 120, expr: 'esforco', p: { inclina: -9 - a * 6, cabRot: -8 } }} j={{ x: 320, y: 1420, expr: 'feliz', p: { inclina: -6, cabRot: osc(T, 2, 6) } }} r={{ x: 930, expr: 'esforco', p: { inclina: 8 + a * 6, cabRot: 8 } }} />
      <Teo T={T} x={540} y={1760} s={1.08} semPisca expr={[[0, 'susto'], [64.8, 'desespero']]} olhar={[osc(T, 1.2, 0.9), 0]} p={{ maoE: [-34, -84], maoD: [34, -70], cotE: 1, cotD: 1, rotE: -20, rotD: 200, naFrente: true, sq: 1 + a * 0.05 }} /></Camada><LinhasVel t={T} o={a * 0.25} /><Vinheta o={0.5} />
  </Palco>); };
export const Pensa1: C = ({ T }) => { const v = pal(28); return <Palco t={T} cam={{ x: 540, y: 1000, z: kf(T, [[v - 0.1, 1.0], [v + 0.1, 1.1, 'out'], [67.3, 1.14]]) }}><Emerg T={T} /><Camada><Claudio T={T} x={540} y={2060} s={1.9} semPisca expr="decepcao" olhar={[0, 0]} p={{ cabRot: kf(T, [[v, 0], [v + 0.14, 5], [v + 0.4, 0]]), cabY: kf(T, [[v, 0], [v + 0.14, 22], [v + 0.4, 0]]) }} /></Camada><Vinheta o={0.5} /></Palco>; };
export const Pensa2: C = ({ T }) => { const v = pal(29); return <Palco t={T} cam={{ x: 540, y: 1000, z: kf(T, [[v - 0.1, 1.0], [v + 0.1, 1.1, 'out'], [68.3, 1.16]]) }}><Emerg T={T} /><Camada><Cao T={T} x={540} y={1890} s={2.3} semPisca expr="desconfiado" olhar={[0, 0]} cabY={kf(T, [[v, 0], [v + 0.14, 16], [v + 0.4, 0]])} /></Camada><Vinheta o={0.5} /></Palco>; };
export const NuncaFalei: C = ({ T }) => { const v = pal(30, 2); return (
  <Palco t={T} cam={{ x: 540, y: 1030, z: kf(T, [[b(133.5), 1.1], [b(136.4), 1.24]]) }}>
    <Emerg T={T} /><Camada><Fundo T={T} c={{ expr: 'neutro' }} j={{ expr: 'neutro', x: 330, y: 1420 }} r={{ expr: 'neutro' }} /><Teo T={T} x={550} y={1750} s={1.06} semPisca expr="desespero" olhar={[osc(T, 1, 0.8), 0]} p={{ maoE: kf2(T, [[v - 0.1, [-90, 60]], [v + 0.15, [-230, -40], 'back']]), maoD: kf2(T, [[v - 0.1, [90, 60]], [v + 0.15, [230, -40], 'back']]), formaE: 'aberta', formaD: 'aberta', cotE: -0.4, cotD: -0.4, cabRot: osc(T, 3, 6), sq: 1 + 0.03 * osc(T, 3) }} /></Camada><Vinheta o={0.48} />
  </Palco>); };
export const Novela: C = ({ T }) => { const v = pal(31, 3); return (
  <Palco t={T} tremor={T > v ? 6 * Math.exp(-(T - v) * 4) : 0} cam={{ x: 540, y: 1000, z: kf(T, [[b(136.4), 1.2], [v, 1.06], [v + 0.14, 1.18, 'back'], [b(140.3), 1.22]]) }}>
    <Emerg T={T} /><Camada>{[[150, 0], [150, 1], [150, 2], [150, 3], [330, 0], [330, 1], [900, 0], [900, 1], [900, 2], [900, 3], [900, 4], [770, 0], [770, 1]].map(([x, n], i) => <Balde key={i} x={x + osc(T, 0.7, n * 3, i * 0.2)} y={1690 - n * 116} cheio={0} s={1.1} rot={osc(T, 0.7, n * 1.6, i * 0.2)} />)}
      <Joaquim T={T} x={540} y={1770} s={1.24} semPisca expr={[[0, 'raiva'], [v, 'furia']]} olhar={[-0.4, 0]} p={{ maoD: kf2(T, [[b(136.4), [120, 60]], [v, [200, -150], 'back']]), maoE: [-150, 90], formaE: 'aberta', cotD: -0.3, cabRot: osc(T, 3, 4), naFrente: true }} itemD={<Balde cheio={0} s={0.95} rot={160 + osc(T, 3, 14)} />} />
      <g transform={`translate(540 480) rotate(-4) scale(${Math.max(0, mola(T, 70.2, 3, 8))})`}><rect x={-376} y={-86} width={776} height={190} rx={30} fill="#7A3FF2" {...S} /><rect x={-390} y={-100} width={776} height={190} rx={30} fill="#FFC933" {...S} strokeWidth={11} /><Txt y={32} tam={96}>CAPÍTULO 90</Txt></g></Camada><Vinheta o={0.48} />
  </Palco>); };
export const Torci: C = ({ T }) => { const v = pal(32, 2); return (
  <Palco t={T} cam={{ x: 540, y: 960, z: kf(T, [[b(140.3), 1.0], [v, 1.08], [v + 0.14, 1.18, 'back'], [b(145.7), 1.22]]) }}>
    <Emerg T={T} /><Camada><Claudio T={T} x={165} y={1720} s={0.96} vira={0.4} semPisca expr="vergonha" olhar={[0.8, -0.5]} p={{ maoD: [190, -20], cotD: 0.4 }} itemD={<path d="M-60 -70 H50 L62 50 Q0 70 -56 46 Z" fill="#fff" {...S} />} />
      <Bruno T={T} x={620} y={1810} s={1.22} semPisca tremor={1.6} expr={[[0, 'triste'], [v, 'desespero']]} lagrima={1} olhar={[0, -0.3]} p={{ maoE: [-90, 120], maoD: [90, 130], naFrente: true, cabRot: osc(T, 2.4, 5), sq: 1 + 0.025 * osc(T, 2.4) }} />
      {[-1, 1].map((l) => <g key={l}>{Array.from({ length: 7 }, (_, i) => { const p = (T * 1.7 + i / 7) % 1; return <path key={i} transform={`translate(${620 + l * (70 + p * 260)} ${990 - Math.sin(p * 2.6) * 170 + p * 520}) rotate(${l * (60 - p * 130)}) scale(${0.8 + rand(i) * 0.5})`} d="M0 -30 C20 0 24 12 0 24 C-24 12 -20 0 0 -30 Z" fill="#8FE3FF" {...S} strokeWidth={5} />; })}</g>)}
      <Cao T={T} x={620} y={1700} s={0.84} sombra={false} semPisca expr="hipnotizado" olhar={[0, -0.7]} rot={osc(T, 2.4, 3)} /></Camada><Vinheta o={0.48} />
  </Palco>); };
