import React from 'react';
import { Camada, Palco } from '../../../camera/Camera';
import { clamp, eco, kf, kf2, mix, mola, osc, ramp, rand } from '../../../animations/anim';
import { Personagem } from '../../../characters/Personagem';
import { BARBEIRO7, BRUNO, CHEFE, CLAUDIO, CLI1, CLI2, CLI4, DENTISTA, JOAQUIM, LIA, TEO } from '../../../config/personagens';
import { Confete, Foco, Raios, Tinta, Vinheta } from '../../../effects/Efeitos';
import { CabinePorta, cabY, HallTerreo, Predio } from '../../../environments/Ipe';
import { Buque } from '../../../props/Fidelia';
import { Encontro, Fonezinho, NotasVoam, Ondas, Pensa } from '../../../props/Ipe';
import { b, fala, pal, pulso } from '../voz';
import { Emerg } from './bloco2';
import { Bruno, C, Cao, Claudio, danca, Fundo, Joaquim, Lia, S, TAPA, Teo } from './comum';
export const Aguentou: C = ({ T }) => { const v = pal(34); return (
  <Palco t={T} cam={{ x: kf(T, [[b(145.7), 540], [v, 470]]), y: 1060, z: kf(T, [[b(145.7), 1.16], [b(152.4), 1.42, 'lin']]) }}>
    <Emerg T={T} x={500} /><Camada><Teo T={T} x={320} y={1750} s={1.04} semPisca vira={0.45} expr={[[0, 'surpresa'], [v - 0.1, 'triste']]} olhar={[0.9, 0]} p={{ maoD: [70, 80], maoE: [-120, 170], inclina: 3, cabRot: kf(T, [[v - 0.1, 0], [v + 0.3, 7]]) }} /><Lia T={T} x={780} y={1750} s={1.04} fone={false} semPisca vira={-0.2} expr={[[0, 'neutro'], [v, 'vergonha']]} olhar={T > v ? [0.6, 0.6] : [-0.8, 0]} p={{ maoE: [-30, 110], maoD: [40, 116], naFrente: true }} /></Camada><Vinheta o={0.52} />
  </Palco>); };
/** cabelo para trás: a outra orelha está livre */
export const SoUm: C = ({ T }) => { const v = pal(35, 3), h = ramp(T, b(152.6), b(153.8), 'io'); return (
  <Palco t={T} cam={{ x: 540, y: kf(T, [[b(152.4), 960], [b(157), 940]]), z: kf(T, [[b(152.4), 1.0], [b(157), 1.12, 'lin']]) }}>
    <Emerg T={T} y={860} /><Camada><Lia T={T} x={540} y={1980} s={1.62} fone={false} chapeu={h > 0.1 ? <g transform="translate(-172 34)" opacity={h}><ellipse rx={34} ry={42} fill={LIA.pele} {...S} /><path d="M10 -18 Q-20 -14 -8 6 Q0 14 8 20" fill="none" {...S} strokeWidth={5} /></g> : undefined} semPisca expr={[[0, 'vergonha'], [v, 'neutro']]} olhar={kf2(T, [[b(153), [0.7, 0.6]], [v, [0, 0.1]]])} vira={0.1} p={{ maoE: [mix(-120, -236, h), mix(120, -70, h)], cotE: -0.5, maoD: [212, -40], cotD: -0.3, naFrente: true, cabRot: 6 }} itemD={<Fonezinho s={0.95} luz={1} y={-46} />} />
      {T > v - 0.05 && <g transform={`translate(842 760) scale(${mola(T, v - 0.05, 3, 7)})`}><path d="M0 -44 L10 -10 L44 0 L10 10 L0 44 L-10 10 L-44 0 L-10 -10 Z" fill="#FFF15C" {...S} /></g>}</Camada><Vinheta o={0.5} />
  </Palco>); };
export const PerderOFinal: C = ({ T }) => { const v = pal(36, 4); return (
  <Palco t={T} cam={{ x: 560, y: 930, z: kf(T, [[b(157), 1.04], [b(161.5), 1.2, 'lin']]) }}>
    <Emerg T={T} x={560} y={860} /><Foco x={560} y={820} r={520} cor="#FF9DC2" o={0.35} /><Camada><Lia T={T} x={560} y={2050} s={1.76} fone={false} expr={[[0, 'vergonha'], [v + 0.25, 'feliz']]} olhar={kf2(T, [[80.4, [0.7, 0.5]], [v, [0.7, 0.5]], [v + 0.25, [-0.5, 0.05], 'out']])} vira={kf(T, [[v, 0.3], [v + 0.25, -0.1]])} p={{ maoE: [-34, 70], maoD: [44, 78], naFrente: true, cabRot: kf(T, [[80, 7], [82.4, 3]]) }} /></Camada><Vinheta o={0.52} />
  </Palco>); };
export const MeChama: C = ({ T }) => { const t0 = pal(37) - 0.15; return (
  <Palco t={T} cam={{ x: 540, y: kf(T, [[b(161.5), 1000], [b(166), 960]]), z: kf(T, [[b(161.5), 1.1], [b(166), 1.2, 'lin']]) }}>
    <Emerg T={T} k={0.4} x={640} /><Tinta cor="#1A1550" o={0.2} />{T > t0 && <Foco x={640} y={560} r={620} cor="#FFC2DC" o={0.75 * ramp(T, t0, t0 + 0.4)} />}
    <Camada><Fundo T={T} c={{ expr: 'surpresa', olhar: [0.8, -0.8] }} j={{ expr: 'surpresa', olhar: [0.2, -1], x: 535 }} r={{ expr: 'feliz', olhar: [-0.8, -0.8], p: { maoE: [-40, 40], maoD: [40, 40], naFrente: true } }} />
      <Teo T={T} x={310} y={1750} s={1.02} semPisca vira={0.4} expr={[[0, 'surpresa'], [84.1, 'orgulho'], [84.4, 'surpresa']]} olhar={[0.7, -0.9]} luzRosto={{ cor: '#FF9DC2', o: 0.35 * ramp(T, t0, t0 + 0.4) }} /><Lia T={T} x={770} y={1750} s={1.02} fone={false} semPisca expr="vergonha" olhar={[0.6, 0.6]} vira={0.2} p={{ maoE: [-34, 100], maoD: [44, 106], naFrente: true }} />
      <Pensa x={650} y={560} w={290} h={200} t={T} t0={t0} de={[770, 1000]} cor="#FFE3EE" k={3}><g transform="scale(1.35)"><Encontro t={T} /></g></Pensa></Camada><Vinheta o={0.55} />
  </Palco>); };
export const QuerSair: C = ({ T }) => { const v = pal(38, 1); return (
  <Palco t={T} cam={{ x: 540, y: 1030, z: kf(T, [[b(166), 1.1], [v, 1.14], [v + 0.14, 1.26, 'back'], [b(169.2), 1.3]]) }}>
    <Emerg T={T} x={540} /><Camada><Fundo T={T} c={{ x: 190, expr: 'surpresa', p: { inclina: 10 } }} j={{ expr: 'surpresa', p: { maoE: [-40, 20], maoD: [40, 20], naFrente: true } }} r={{ x: 890, expr: 'surpresa', p: { inclina: -9, maoE: [-40, 20], maoD: [40, 20], naFrente: true } }} />
      <Lia T={T} x={800} y={1750} s={1.02} fone={false} semPisca vira={-0.4} expr={[[0, 'vergonha'], [v, 'surpresa']]} olhar={[-0.8, 0.1]} p={{ maoE: [-34, 100], maoD: [44, 106], naFrente: true }} />
      <Teo T={T} x={290} y={1750} s={1.02} semPisca vira={0.45} expr={[[0, 'medo'], [v, 'esforco'], [85.75, 'medo']]} olhar={[0.9, 0]} p={{ maoD: kf2(T, [[84.9, [40, 130]], [v, [205, 20], 'back']]), cotD: 0.3, maoE: [-120, 170], inclina: kf(T, [[84.9, -4], [v, 9, 'back']]) }} itemD={<Buque s={0.92} rot={8 + osc(T, 6, 2)} />} /></Camada><Vinheta o={0.5} />
  </Palco>); };
export const Preso: C = ({ T }) => { const v = pal(39, 3); return (
  <Palco t={T} cam={{ x: 560, y: 960, z: kf(T, [[b(169.2), 1.04], [v, 1.08], [b(172), 1.14]]) }}><Emerg T={T} x={560} /><Camada><Lia T={T} x={560} y={2000} s={1.66} fone={false} semPisca expr={[[0, 'neutro'], [v, 'decepcao']]} olhar={[0, 0]} p={{ maoD: kf2(T, [[86.7, [130, 160]], [87.0, [200, -20], 'back']]), formaD: 'aberta', cotD: 0.6, cabRot: kf(T, [[v, 0], [v + 0.2, 6, 'back']]) }} /></Camada><Vinheta o={0.5} /></Palco>); };
/** entre o segundo e o terceiro andar */
export const Preso2: C = ({ T }) => (
  <Palco t={T} cam={{ x: 540, y: cabY(2.45), z: kf(T, [[b(172), 1.5], [b(174), 1.62, 'lin']]) }}><Predio t={T} noite={1} cab={2.45} luzCab={0} ac={() => 0} cabine={<g><rect x={-84} y={-100} width={168} height={200} fill="#FFB13B" opacity={0.35} /><Personagem d={BRUNO} t={T} x={20} y={196} s={0.3} semPisca expr="decepcao" /><Teo T={T} x={-44} y={196} s={0.28} semPisca expr="decepcao" /><Lia T={T} x={50} y={200} s={0.28} fone={false} semPisca expr="decepcao" /></g>} /><Tinta cor="#0E0B2C" o={0.3} /><Vinheta o={0.6} /></Palco>);
export const AgoraQuero: C = ({ T }) => { const t0 = b(174), a = ramp(T, t0 + 0.05, t0 + 0.75, 'io'), v = pal(40, 2); return (
  <Palco t={T} cam={{ x: 540, y: 1000, z: kf(T, [[t0, 1.16], [v, 1.06], [b(177), 1.14]]) }}>
    <CabinePorta t={T} abre={a} andar="T" claro={0.7}><Raios t={T} c1="#FFE28A" c2="#FFF3C0" cx={540} cy={860} centro="#fff" /></CabinePorta><Foco x={540} y={900} r={700} cor="#fff" o={0.3 + 0.5 * a} />
    <Camada><Teo T={T} x={290} y={1760} s={1.08} semPisca vira={0.45} expr={[[0, 'surpresa'], [v + 0.2, 'radiante']]} olhar={[0.9, 0]} p={{ maoD: [130, 70], maoE: [-120, 170], sq: 1 + eco(T, v + 0.2, 3, 4) * 0.06 }} itemD={<Buque s={0.9} rot={6} />} /><Lia T={T} x={780} y={1760} s={1.08} fone={false} semPisca vira={-0.4} expr={[[0, 'surpresa'], [t0 + 0.35, 'feliz'], [v, 'radiante']]} olhar={[-0.8, 0]} p={{ maoE: kf2(T, [[v - 0.2, [-90, 140]], [v + 0.05, [-210, 60], 'back']]), formaE: 'aberta', cotE: -0.3, cabRot: 5 }} /></Camada>{T < t0 + 0.22 && <Tinta cor="#FFFDF2" o={0.85 * (1 - (T - t0) / 0.22)} />}<Vinheta o={0.32} />
  </Palco>); };
export const Festao: C = ({ T }) => { const t0 = b(177), j = (k: number) => 40 * pulso(T + k * 0.255); return (
  <Palco t={T} cam={{ x: 540, y: kf(T, [[t0, 1040], [t0 + 0.4, 970, 'out']]), z: kf(T, [[t0, 1.3], [t0 + 0.4, 1.02, 'out'], [b(181.7), 1.08]]) + pulso(T) * 0.02 }}>
    <HallTerreo t={T} abre={1} /><Raios t={T} c1="rgba(255,226,138,.35)" c2="rgba(255,143,184,.35)" cx={540} cy={1000} /><Foco x={540} y={1050} r={620} o={0.5} />
    <Camada><Bruno T={T} x={905} y={1610 - j(1)} s={0.92} semPisca expr="radiante" p={{ maoE: [-240, -160], maoD: [240, -160], formaE: 'aberta', formaD: 'aberta', cotE: -0.3, cotD: -0.3 }} /><Claudio T={T} x={150} y={1610 - j(0)} s={0.88} semPisca expr="feliz" p={{ maoE: [-60, -10 + 50 * pulso(T)], maoD: [60, -10 + 50 * pulso(T)], naFrente: true, formaE: 'aberta', formaD: 'aberta' }} /><Joaquim T={T} x={535} y={1540 - j(1)} s={0.82} semPisca expr="radiante" p={{ maoE: [-160, -170], maoD: [160, -170], formaE: 'punho', formaD: 'punho' }} />
      <Teo T={T} x={335} y={1760 - j(0)} s={1.04} semPisca expr="radiante" vira={0.3} p={{ ...danca(T, 0, 2), maoE: [-190, -130], formaE: 'aberta', maoD: [190, 70], cotD: 0.2 }} /><Lia T={T} x={745} y={1760 - j(0)} s={1.04} fone={false} semPisca expr="radiante" vira={-0.3} p={{ ...danca(T, 0.5, 2), maoD: [190, -130], formaD: 'aberta', maoE: [-190, 70], cotE: 0.2 }} /><Cao T={T} x={540} y={1880} s={0.74} vista="empe" expr="feliz" cabRot={osc(T, 0.98, 9)} pulo={j(1)} pataE={[-60, -80]} pataD={[60, -80]} />
      <NotasVoam x={540} y={1300} t={T} n={12} r={520} alt={1100} /></Camada><Confete t={T} t0={t0} n={46} /><Vinheta o={0.28} />
  </Palco>); };
const GENTE = [CLI1, CHEFE, CLI2, BARBEIRO7, JOAQUIM, CLI4, DENTISTA, CHEFE, CLI2, CLI1, BARBEIRO7, CLI4, CHEFE, DENTISTA, CLI2, CLI1, BARBEIRO7, CLI4, LIA, CLI2];
/** ordem em que as janelas acendem, de baixo para cima */
const ACENDE = [9, 10, 5, 14, 6, 13, 8, 11, 4, 15, 12, 7, 17, 18, 1, 2, 16, 0, 3, 19];
const Gente: React.FC<{ T: number; i: number; grita?: number }> = ({ T, i, grita }) => <Personagem d={GENTE[i]} t={T + i * 0.37} y={198} s={0.34} semPisca expr={grita !== undefined ? 'furia' : 'raiva'} fala={grita ?? 0} olhar={[0, 0.2]} p={grita !== undefined ? { maoE: [-150, -60], maoD: [150, -60], formaE: 'punho', formaD: 'punho', cabRot: osc(T, 6, 5, i * 0.2) } : TAPA} />;
/** Téo no elevador com os dois vizinhos: o mesmo quadro que abre o vídeo. */
const Tres: React.FC<{ T: number; grita?: boolean }> = ({ T, grita }) => <g><rect x={-84} y={-100} width={168} height={200} fill="#7F70CC" /><Personagem d={BRUNO} t={T} x={40} y={150} s={0.26} semPisca expr={grita ? 'furia' : 'decepcao'} fala={fala(T, 'r')} /><Personagem d={CLAUDIO} t={T} x={-50} y={150} s={0.25} semPisca expr={grita ? 'furia' : 'decepcao'} fala={fala(T, 'c')} /><Teo T={T} x={2} y={180} s={0.27} semPisca expr={grita ? 'susto' : 'orgulho'} p={{ cabRot: grita ? 0 : osc(T, 0.5, 4) }} /></g>;
/** ele "pensa baixo" e o prédio acorda */
export const PensarBaixo: C = ({ T }) => { const t0 = b(181.7), n = Math.floor(ramp(T, 93.5, 95.6, 'lin') * 20), on = (i: number) => ACENDE.indexOf(i) < n, a = fala(T, 'n'); return (
  <Palco t={T} tremor={a * 4} cam={{ x: 540, y: kf(T, [[t0, cabY(2)], [93.4, cabY(2)], [94.8, 1000]]), z: kf(T, [[t0, 4.6], [93.3, 4.0, 'lin'], [94.8, 1.04, 'io']]) }}>
    <Predio t={T} noite={1} cab={2} cabine={<Tres T={T} />} ac={(i) => (on(i) ? 0.95 : 0)} dentro={(i) => (on(i) ? <Gente T={T} i={i} /> : null)} /><Camada><Ondas x={540} y={cabY(2)} t={T} r={1300} n={6} o={0.25 + a * 0.6} w={26} /></Camada><Vinheta o={0.42} />
  </Palco>); };
/** o prédio responde; a câmera entra pelo elevador e emenda no começo */
export const Grito: C = ({ T }) => { const v = pal(42), z = ramp(T, b(190), b(192) - 0.02, 'in'); return (
  <Palco t={T} tremor={T > v ? 16 * Math.exp(-(T - v) * 1.6) : 0} cam={{ x: 540, y: mix(1000, cabY(2), clamp(z * 3)), z: kf(T, [[b(187.7), 1.0], [v, 1.02], [v + 0.1, 1.12, 'back'], [b(190), 1.08]]) * mix(1, 6.4, z) }}>
    <Predio t={T} noite={1} cab={2} ac={() => 1} dentro={(i) => <Gente T={T} i={i} grita={T > v - 0.05 ? fala(T, 'l') * 1.3 : 0} />} cabine={<Tres T={T} grita={T > v - 0.05} />} />
    {T > v - 0.02 && T < b(190.6) && [[70, 520, -20], [1010, 520, 20], [60, 1300, -8], [1020, 1300, 8]].map(([x, y, r], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${r}) scale(${mola(T, v + rand(i) * 0.08, 3, 6)})`}><path d="M-60 -34 L0 -10 M-70 0 H0 M-60 34 L0 10" {...S} strokeWidth={30} /><path d="M-60 -34 L0 -10 M-70 0 H0 M-60 34 L0 10" stroke="#FFF15C" strokeWidth={16} strokeLinecap="round" /></g>)}<Vinheta o={0.36} />
  </Palco>); };
