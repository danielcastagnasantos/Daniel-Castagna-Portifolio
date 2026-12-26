import React from 'react';
import { Camada, Palco } from '../../../camera/Camera';
import { clamp, eco, kf, kf2, mix, mola, osc, ramp } from '../../../animations/anim';
import { Personagem } from '../../../characters/Personagem';
import { BARBEIRO7, BRUNO, CHEFE, CLI1, CLI2, CLI4, DENTISTA, JOAQUIM, LIA as LIA_D, TEO } from '../../../config/personagens';
import { Etiqueta, Foco, Onomatopeia, Raios, Tinta, Vinheta } from '../../../effects/Efeitos';
import { Cabine, CabinePorta, HallTerreo, Predio } from '../../../environments/Ipe';
import { Comodo, Janela } from '../../../environments/Vizinhanca';
import { ChapeuFesta, Moeda, Txt } from '../../../props/Festa';
import { Buque } from '../../../props/Fidelia';
import { Bandana, Bebe, CorteRuim, Fala, LivroDente, NotasVoam, Pensa, Presunto, Vaga } from '../../../props/Ipe';
import { b, fala, pal, pulso } from '../voz';
import { Bruno, C, Cao, Claudio, danca, Fundo, Joaquim, Lia, S, TAPA, Teo } from './comum';
/** 0–3,8 s · elevador lotado de pensamento. Todos olham para o Téo quando ele diz "pensamentos" (pista). */
export const Abertura: C = ({ T }) => { const p = pal(1, 3), ol = (a: [number, number], c: [number, number]) => kf2(T, [[1.12, a], [1.24, c, 'out'], [1.95, c], [2.1, a]]); return (
  <Palco t={T} tremor={T > p ? 12 * Math.exp(-(T - p) * 3) : 3 * pulso(T)} cam={{ x: 540, y: kf(T, [[0, 1080], [0.35, 960, 'out'], [p - 0.05, 980], [p + 0.12, 1150, 'out']]), z: kf(T, [[0, 2.1], [0.35, 1, 'out'], [p - 0.05, 1.07], [p + 0.12, 1.5, 'back'], [b(7.5), 1.62, 'lin']]) }}>
    <Cabine t={T} andar="2" seta={1} /><Foco x={540} y={1050} r={620} o={0.35} />
    <Camada>
      <Fundo T={T} c={{ x: 150, y: 1540, expr: 'raiva', olhar: ol([-0.5, -0.4], [0.9, 0.3]) }} j={{ x: 375, y: 1450, expr: 'orgulho', olhar: ol([-0.2, -0.5], [0.8, 0.3]) }} r={{ x: 850, y: 1580, s: 0.9, expr: 'neutro', olhar: ol([0, -0.6], [-0.9, 0.5]) }} />
      <Cao T={T} x={185} y={1770} s={0.86} expr="guloso" olhar={ol([0, -0.8], [0.9, -0.3])} />
      <Teo T={T} x={575} y={1750} s={0.98} semPisca tremor={T > p ? 1.4 : 0.5} expr={[[0, 'esforco'], [1.05, 'desespero']]} olhar={[osc(T, 1.6, 0.5), -0.3]} p={{ ...TAPA, sq: 1 - 0.05 * pulso(T), cabRot: osc(T, 1.96, 4) }} />
      <Pensa x={205} y={600} w={205} h={150} t={T} t0={-1} de={[170, 1010]}><Vaga s={0.8} t={T} chega={ramp(T, 0.1, 0.5, 'out')} /></Pensa>
      <Pensa x={860} y={520} w={200} h={150} t={T} t0={b(0.5)} de={[850, 850]} k={2} cor="#FFE3EE"><Personagem d={BRUNO} t={T} y={250} s={0.4} sombra={false} expr="feliz" semPisca chapeu={<Bebe t={T} />} /></Pensa>
      <Pensa x={520} y={420} w={190} h={130} t={T} t0={b(1.5)} de={[395, 1000]} k={4} cor="#FFF1B8"><Txt y={34} tam={108} cor="#F0483E" borda="#2A2044">PÁ!</Txt></Pensa>
      <Pensa x={250} y={870} w={170} h={118} t={T} t0={b(2.5)} de={[190, 1330]} k={5} cor="#FFF6E6"><Presunto s={0.6} brilho={1} /></Pensa>
    </Camada><Vinheta o={0.4} />
  </Palco>); };
/** abraço falso no hall */
export const NinguemFala: C = ({ T }) => (
  <Palco t={T} cam={{ x: kf(T, [[3.8, 500], [4.55, 540], [4.7, 600, 'out']]), y: 960, z: kf(T, [[3.8, 1.12], [4.5, 1.16], [4.66, 1.26, 'back']]) }}>
    <HallTerreo t={T} abre={0} /><Foco x={560} y={900} r={600} o={0.35} />
    <Camada><Personagem d={CLI4} t={T} x={720} y={1690} s={1.1} vira={-0.4} semPisca expr={[[0, 'radiante'], [4.62, 'confusao']]} olhar={T > 4.6 ? [0.5, -0.7] : [-0.8, 0]} p={{ maoE: [-230, 40], cotE: 0.4, maoD: [160, kf(T, [[3.9, 160], [4.1, -90, 'back']])], formaD: 'aberta', cabRot: osc(T, 2, 3) }} /><Teo T={T} x={300} y={1690} s={1.05} vira={0.4} expr={[[0, 'feliz'], [4.72, 'decepcao']]} olhar={[0.8, 0]} p={{ inclina: 3 }} />
      <Fala x={420} y={560} w={560} t={T} t0={3.9} t1={4.55} bico={[230, 170]} txt="SAUDADE!" tam={92} h={170} />
      <Pensa x={640} y={470} w={330} h={180} t={T} t0={4.6} de={[720, 850]} cor="#E3E9FF"><Txt y={-14} tam={78}>QUEM É</Txt><Txt y={72} tam={78}>ESSE?</Txt></Pensa></Camada><Vinheta o={0.34} />
  </Palco>);
/** toalha sai: corte horroroso */
export const Barbeiro: C = ({ T }) => { const r = pal(4) - 0.22, dep = T > r; return (
  <Palco t={T} tremor={dep ? 7 * Math.exp(-(T - r) * 4) : 0} cam={{ x: kf(T, [[5.1, 560], [r - 0.05, 560], [r + 0.15, 520, 'out']]), y: kf(T, [[5.1, 1000], [r, 980]]), z: kf(T, [[5.1, 1.04], [r - 0.05, 1.12], [r + 0.15, 1.02, 'out'], [8.7, 1.12]]) }}>
    <Camada><Comodo parede="#BFEAF0" listra="#CFF2F6" roda="#F0483E" chao="#E9E4F2" /><g transform="translate(250 700)"><rect x={-190} y={-330} width={380} height={560} rx={40} fill="#EAFBFF" {...S} strokeWidth={14} /><path d="M-120 -220 L-20 -300 M-120 -120 L70 -290" stroke="#fff" strokeWidth={22} strokeLinecap="round" /></g><Txt x={740} y={300} tam={84} cor="#F0483E" borda="#fff">BARBEARIA</Txt></Camada><Foco x={420} y={1050} r={560} o={0.4} />{dep && <Tinta cor="#3A1A7A" o={0.22} />}
    <Camada><Personagem d={BARBEIRO7} t={T} fala={fala(T, 'b') * 1.2} x={785} y={1640} s={1.12} vira={-0.35} semPisca expr={[[0, 'radiante'], [r + 0.1, 'susto'], [7.7, 'desespero']]} olhar={[-0.9, dep ? 0.5 : 0.2]} p={{ maoD: dep ? [170, 120] : [180, -60 + osc(T, 2, 8)], formaD: dep ? 'aberta' : 'joinha', rotD: dep ? undefined : 0, maoE: kf2(T, [[r - 0.1, [-190, -20]], [r + 0.16, [-170, -190], 'back']]), cotE: -0.4 }} itemE={dep ? <path d="M-90 0 Q0 -40 80 0 L100 210 Q0 170 -100 220 Z" fill="#fff" {...S} /> : undefined} />
      <rect x={210} y={1150} width={360} height={600} rx={70} fill="#F0483E" {...S} strokeWidth={10} />
      <Teo T={T} x={390} y={1800} s={1.06} expr={[[0, 'feliz'], [r + 0.12, 'surpresa'], [7.4, 'triste']]} olhar={dep ? [0.2, -0.9] : [0.4, 0]} chapeu={dep ? <CorteRuim pele={TEO.pele} cabelo={TEO.cabelo} /> : <path d="M-184 -40 C-210 -190 -90 -260 0 -246 C100 -262 210 -180 184 -40 Q0 -110 -184 -40 Z M-120 -196 Q0 -120 130 -190" fill="#fff" {...S} strokeWidth={9} />} p={{ cabRot: osc(T, 0.6, 3) }} />
      <path d="M250 1392 Q390 1330 530 1392 L650 1790 H130 Z" fill="#8FE3FF" {...S} strokeWidth={9} />{[0, 1, 2].map((i) => <path key={i} d={`M${230 + i * 150} ${1500 + i * 60} q20 -20 40 0`} {...S} fill="none" />)}
      {dep && [0, 1, 2, 3, 4].map((i) => <path key={i} d="M0 0 q16 -26 34 0 q-16 14 -34 0" fill={TEO.cabelo} {...S} strokeWidth={4} transform={`translate(${300 + i * 45} ${Math.min(1400 + i * 18, 1000 + 1500 * (T - r) ** 2 + i * 20)}) rotate(${i * 60 + Math.min(1, T - r) * 200})`} />)}
      <Pensa x={640} y={520} w={290} h={195} t={T} t0={pal(4) + 0.05} de={[790, 880]} cor="#D9D3F2"><path d="M-110 130 V-60 Q-110 -150 0 -150 Q110 -150 110 -60 V130 Z" fill="#A9A6C0" {...S} strokeWidth={9} /><Txt y={-62} tam={44}>AQUI JAZ</Txt><Txt y={6} tam={44}>O CABELO</Txt><path d="M-36 80 h72 M0 40 v84" {...S} strokeWidth={13} /><path d="M-170 134 H170" {...S} strokeWidth={17} stroke="#3E8E5A" /></Pensa></Camada><Vinheta o={dep ? 0.5 : 0.3} />
  </Palco>); };
/** visto da cadeira */
export const Dentista: C = ({ T }) => { const r = pal(6) - 0.08, m = T > r; return (
  <Palco t={T} tremor={m ? 5 : 0} cam={{ x: 540, y: 960, z: kf(T, [[8.6, 1], [r, 1.08], [r + 0.14, 1.18, 'back'], [11.5, 1.24]]) }}>
    <Camada><rect x={-200} y={-200} width={1500} height={2400} fill="#BDEFF0" /><Raios t={T} c1="#B0E8EA" c2="#C9F4F4" cx={540} cy={420} />{!m && <Foco x={540} y={420} r={700} o={0.7} />}{m && <Tinta cor="#2B5F86" o={0.4} />}
      <g transform={`translate(170 330) rotate(${osc(T, 0.4, 3)})`}><path d="M0 -500 V0" {...S} strokeWidth={34} /><circle r={150} fill="#fff" {...S} strokeWidth={12} /><circle r={104} fill="#FFF6C9" {...S} /></g></Camada>
    <Camada><Personagem d={DENTISTA} t={T} fala={fala(T, 'd') * 1.2} x={560} y={2010} s={1.8} sombra={false} semPisca={m} tremor={m ? 3 : 0} expr={[[0, 'feliz'], [r, 'desespero']]} olhar={m ? [osc(T, 3, 0.8), 0.2] : [0, 0.3]} p={{ cabRot: m ? osc(T, 9, 2) : -5, maoD: [236 + (m ? osc(T, 13, 8) : 0), 20], maoE: [-226 + (m ? osc(T, 12, 8) : 0), 40], cotD: 0.6, cotE: 0.6, naFrente: true }}
      itemD={<g transform="rotate(-24)"><path d="M0 60 V-90" {...S} strokeWidth={44} /><path d="M0 60 V-90" stroke="#E9FBFF" strokeWidth={28} strokeLinecap="round" /><path d={`M0 -100 L${osc(T, 20, 5)} -190`} {...S} strokeWidth={13} /></g>} itemE={<g transform="rotate(16)"><path d="M0 60 V-90" {...S} strokeWidth={20} /><circle cy={-126} r={42} fill="#EAFBFF" {...S} strokeWidth={9} /></g>} />
      <Pensa x={610} y={400} w={330} h={200} t={T} t0={r + 0.05} de={[600, 700]} cor="#fff"><LivroDente s={1.35} rot={osc(T, 2, 3)} /></Pensa></Camada>
    <Camada><path d="M-80 2000 V1700 Q540 1560 1160 1700 V2000 Z" fill="#8FE3FF" {...S} strokeWidth={11} />{[90, 990].map((x, i) => <g key={i} transform={`translate(${x + (m ? osc(T, 11, 5, i * 0.3) : 0)} 1690)`}><path d={`M${i ? 60 : -60} 260 L0 0`} {...S} strokeWidth={130} /><path d={`M${i ? 60 : -60} 260 L0 0`} stroke={TEO.cor} strokeWidth={114} strokeLinecap="round" /><circle r={62} fill={TEO.pele} {...S} strokeWidth={9} />{[-24, 0, 24].map((v) => <path key={v} d={`M${v} -40 v36`} {...S} strokeWidth={6} />)}</g>)}</Camada><Vinheta o={m ? 0.55 : 0.32} />
  </Palco>); };
export const Chefe: C = ({ T }) => { const r = pal(8) - 0.06, m = T > r; return (
  <Palco t={T} cam={{ x: 540, y: kf(T, [[11.5, 1010], [r, 990], [r + 0.2, 900, 'out']]), z: kf(T, [[11.5, 1.2], [11.8, 1.02, 'out'], [r, 1.06], [r + 0.2, 1.0, 'out'], [15.6, 1.08]]) }}>
    <Camada><Comodo parede="#D9D3F2" listra="#E4DFF8" roda="#5B2A86" chao="#A89FD0" /><Janela x={80} y={460} w={280} h={360} cort="#7A3FF2" ceu={m ? '#2A2260' : '#FFC98A'} /><Janela x={730} y={460} w={280} h={360} cort="#7A3FF2" ceu={m ? '#2A2260' : '#FFC98A'} /></Camada><Foco x={540} y={950} r={620} o={0.4} />{m && <Tinta cor="#1F3A2A" o={0.4} />}
    <Camada><Personagem d={CHEFE} t={T} fala={fala(T, 'h') * 1.2} x={540} y={1480} s={1.2} semPisca expr={[[0, 'radiante'], [r, 'maldade']]} olhar={m ? [0.5, -0.6] : [0, 0.2]} p={{ maoE: kf2(T, [[11.6, [-80, 120]], [11.85, [-250, -70], 'back'], [r, [-250, -70]], [r + 0.25, [-40, 70], 'back']]), maoD: kf2(T, [[11.6, [80, 120]], [11.85, [250, -70], 'back'], [r, [250, -70]], [r + 0.25, [40, 70], 'back']]), formaE: m ? 'relax' : 'aberta', formaD: m ? 'relax' : 'aberta', cotE: m ? 1 : -0.3, cotD: m ? 1 : -0.3, naFrente: m, cabRot: osc(T, m ? 0.6 : 1.96, 4) }} />
      {!m && <g transform={`translate(540 330) scale(${mola(T, 11.75, 3, 8)}) rotate(-3)`}><rect x={-430} y={-78} width={860} height={156} rx={20} fill="#FF8FB8" {...S} strokeWidth={11} /><Txt y={34} tam={98} cor="#fff" borda="#2A2044">FAMÍLIA</Txt></g>}
      {([[CLI1, 165], [TEO, 540], [CLI2, 915]] as const).map(([d, x], i) => <Personagem key={i} d={d} t={T} x={x} y={1890} s={0.95} semPisca expr={[[0, i === 1 ? 'esforco' : 'radiante'], [r + 0.2, i === 1 ? 'desespero' : 'decepcao']]} olhar={[0, m ? 0.4 : 0]} chapeu={<ChapeuFesta y={-150} s={0.8} rot={(i - 1) * 9} />} p={i === 1 && m ? TAPA : { cabRot: osc(T, 1.96, 3, i * 0.3) }} />)}
      <Pensa x={540} y={440} w={410} h={230} t={T} t0={r + 0.04} de={[560, 800]} cor="#D8F7C9"><g transform="translate(-170 0)"><circle r={128} fill="#fff" {...S} strokeWidth={13} />{Array.from({ length: 12 }, (_, i) => <path key={i} d="M0 -106 V-90" {...S} transform={`rotate(${i * 30})`} />)}<path d="M0 0 V-86" {...S} strokeWidth={13} transform={`rotate(${T * 900})`} /><path d="M0 0 V-56" {...S} strokeWidth={17} transform={`rotate(${T * 75 + 100})`} /></g><Txt x={170} y={-20} tam={70} cor="#2F7B52">22:00</Txt>{T > pal(8, 2) - 0.05 && <g transform={`translate(170 76) scale(${mola(T, pal(8, 2) - 0.05, 3, 8)})`}><Txt tam={78} cor="#F0483E">R$ 0,00</Txt></g>}</Pensa></Camada><Vinheta o={m ? 0.55 : 0.3} />
  </Palco>); };
export const PVaga: C = ({ T }) => { const v = pal(9, 4); return (
  <Palco t={T} tremor={T > v ? 9 * Math.exp(-(T - v) * 4) : 0} cam={{ x: 540, y: 940, z: kf(T, [[15.6, 1], [v, 1.08], [v + 0.12, 1.2, 'back'], [18, 1.24]]) }}>
    <Cabine t={T} andar="3" seta={1} /><Tinta cor="#3D6CB5" o={0.22} /><Foco x={560} y={1100} r={560} o={0.4} />
    <Camada><Teo T={T} x={905} y={1560} s={0.86} expr={[[0, 'medo'], [v, 'esforco']]} olhar={[-0.9, -0.3]} vira={-0.4} p={{ inclina: 8, cabRot: 6 }} /><Claudio T={T} x={450} y={1880} s={1.36} semPisca expr={[[0, 'desconfianca'], [v, 'furia']]} olhar={T > v ? [0, 0] : [osc(T, 0.9, 0.95), 0]} vira={T > v ? 0 : osc(T, 0.9, 0.3)} p={{ maoE: [-60, 130], maoD: [70, 130], inclina: T > v ? 4 : 0, cabY: 10 }} />
      <Pensa x={540} y={450} w={360} h={220} t={T} t0={15.72} de={[470, 880]} cor="#E3E9FF" rot={T > v ? eco(T, v, 5, 5) * 5 : 0}><Vaga s={1.5} y={-10} t={T} chega={ramp(T, 16.2, v - 0.1, 'out')} /></Pensa></Camada><Vinheta o={0.45} />
  </Palco>); };
export const PNenem: C = ({ T }) => { const v = pal(10, 4), g = kf(T, [[v - 0.05, 1], [v + 0.14, 1.28, 'back']]); return (
  <Palco t={T} cam={{ x: 540, y: kf(T, [[17.9, 1080], [18.5, 1000], [v, 980], [v + 0.2, 840, 'out']]), z: kf(T, [[17.9, 1.22], [18.5, 1.02, 'out'], [v, 1.05], [v + 0.2, 1.14, 'back']]) }}>
    <Cabine t={T} andar="3" seta={1} />{T > v ? <><Tinta cor="#FF8FB8" o={0.5} /><Raios t={T} c1="#FF9DC2" c2="#FFB4D0" cx={540} cy={560} /></> : <Tinta cor="#2A2044" o={0.25} />}<Foco x={560} y={700} r={560} o={0.45} />
    <Camada><Bruno T={T} x={600} y={1800} s={1.18} semPisca expr={[[0, 'neutro'], [v + 0.3, 'feliz']]} olhar={[0, T > v ? -0.5 : 0]} p={{ maoE: [-70, 130], maoD: [70, 130], naFrente: true }} /><Teo T={T} x={165} y={1720} s={0.82} vira={0.4} expr={[[0, 'medo'], [v + 0.1, 'confusao']]} olhar={[0.8, -0.8]} p={{ cabRot: -8 }} />
      <Pensa x={540} y={480} w={300 * g} h={205 * g} t={T} t0={18.0} de={[600, 900]} cor="#FFE3EE" k={2}><g transform={`rotate(${osc(T, 0.98, 7)})`}><Personagem d={BRUNO} t={T} y={400 * g} s={0.66 * g} sombra={false} semPisca expr={T > v ? 'radiante' : 'surpresa'} olhar={T > v ? [0, 0] : [osc(T, 1.4, 0.8), 0]} chapeu={<Bebe t={T} />} p={{ maoE: [-190, 20], maoD: [190, 20], formaE: 'aberta', formaD: 'aberta' }} /></g></Pensa>
      {T > v && [0, 1, 2, 3, 4, 5].map((i) => <path key={i} transform={`translate(${140 + (i % 3) * 400} ${260 + Math.floor(i / 3) * 560}) scale(${mola(T, v + i * 0.05, 3, 6) * (0.8 + 0.2 * osc(T, 2, 1, i * 0.2))})`} d="M0 -52 L12 -12 L52 0 L12 12 L0 52 L-12 12 L-52 0 L-12 -12 Z" fill="#FFF15C" {...S} />)}</Camada><Vinheta o={0.36} />
  </Palco>); };
export const PDerrubo: C = ({ T }) => { const v = pal(11, 1); return (
  <Palco t={T} tremor={T > v ? 8 * Math.exp(-(T - v) * 3) : 0} cam={{ x: 540, y: 920, z: kf(T, [[21, 1.12], [v, 1.02], [v + 0.12, 1.12, 'back'], [23, 1.16]]) }}>
    <Cabine t={T} andar="4" seta={1} /><Tinta cor="#F0483E" o={T > v ? 0.25 : 0} /><Foco x={540} y={1150} r={560} o={0.4} />
    <Camada><Joaquim T={T} x={540} y={1790} s={1.28} expr={[[0, 'feliz'], [v, 'orgulho']]} semPisca olhar={[0, 0.1]} p={{ maoD: [120, 190], cabRot: osc(T, 0.5, 4) }} itemD={<g><path d="M0 -20 V300 M0 -20 Q-4 -80 -56 -66" fill="none" {...S} strokeWidth={34} /><path d="M0 -20 V300 M0 -20 Q-4 -80 -56 -66" fill="none" stroke="#A9683C" strokeWidth={20} strokeLinecap="round" /></g>} />
      <Pensa x={540} y={500} w={400} h={250} t={T} t0={21.05} de={[540, 890]} cor="#FFF1B8" k={4}><Personagem d={JOAQUIM} t={T} y={220} s={0.6} sombra={false} semPisca expr="furia" chapeu={<Bandana t={T} />} p={T > v ? { maoE: [-230, -20], maoD: [230, -40], formaE: 'punho', formaD: 'punho', cotE: 0, cotD: 0, peD: [110, -120, -40] } : { maoE: [-60, 30], maoD: [60, 0], formaE: 'punho', formaD: 'punho' }} />{T > v && [-1, 1].map((l) => <g key={l} transform={`translate(${l * mix(180, 480, ramp(T, v, v + 0.7, 'out'))} ${mix(60, -110, ramp(T, v, v + 0.7, 'out'))}) rotate(${l * ramp(T, v, v + 0.8, 'out') * 300}) scale(.5)`}><path d="M-60 100 L0 0 L60 100 M0 0 V-90 M-90 -50 L0 -70 L90 -30" fill="none" stroke="#4A4568" strokeWidth={44} strokeLinecap="round" strokeLinejoin="round" /><circle cy={-140} r={54} fill="#4A4568" /></g>)}</Pensa>
      <Onomatopeia txt="PÁ!" x={250} y={330} t={T} t0={v + 0.02} dur={0.5} tam={170} /></Camada><Vinheta o={0.42} />
  </Palco>); };
export const PPresunto: C = ({ T }) => { const v = pal(12, 3), q = ramp(T, v + 0.1, v + 0.5, 'io'); return (
  <Palco t={T} cam={{ x: mix(430, 720, q), y: mix(1130, 1130, q), z: kf(T, [[23, 1.2], [23.4, 1.3], [v, 1.34], [v + 0.5, 1.22]]) }}>
    <Cabine t={T} andar="4" /><Foco x={mix(400, 800, q)} y={1200} r={520} o={0.45} />
    <Camada><Claudio T={T} x={840} y={1640} s={1.06} semPisca expr={[[0, 'neutro'], [v + 0.35, 'susto']]} olhar={T > v + 0.35 ? [-0.8, 0.6] : [0.4, -0.3]} vira={T > v + 0.35 ? -0.3 : 0.2} tremor={T > v + 0.4 ? 1.5 : 0} p={{ maoE: [-100, 170], maoD: [150, 170] }} itemE={<g transform="translate(0 100)"><rect x={-120} y={-30} width={240} height={180} rx={24} fill="#8A5A3C" {...S} strokeWidth={9} /><path d="M-40 -30 q40 -56 80 0" fill="none" {...S} strokeWidth={13} /><path d="M50 -28 L96 -110 M74 -20 L134 -84" {...S} strokeWidth={38} /><path d="M50 -28 L96 -110 M74 -20 L134 -84" stroke="#FFF6E6" strokeWidth={24} strokeLinecap="round" /></g>} />
      <Cao T={T} x={370} y={1640} s={1.42} semPisca expr={[[0, 'foco'], [v - 0.1, 'guloso']]} olhar={kf2(T, [[24, [0, -0.8]], [v, [0, -0.8]], [v + 0.25, [1, -0.1], 'out']])} cabRot={kf(T, [[23, 0], [v, osc(T, 3, 4)], [v + 0.25, 12, 'back']])} />
      <Pensa x={400} y={690} w={300} h={185} t={T} t0={23.15} t1={v + 0.75} de={[380, 1010]} cor="#FFF6E6" k={5}><Presunto s={T > v ? 1.15 + 0.06 * pulso(T) : 0.95} rot={osc(T, 0.98, 6)} brilho={T > v ? 1 : 0.4} /></Pensa></Camada><Vinheta o={0.42} />
  </Palco>); };
/** porta abre: ela, na contraluz */
export const ElaEntrou: C = ({ T }) => { const v = pal(13, 3), a = ramp(T, b(52.6), b(54.4), 'io'), w = ramp(T, v - 0.25, b(57), 'out'); return (
  <Palco t={T} cam={{ x: 540, y: kf(T, [[26.3, 960], [29.2, 940]]), z: kf(T, [[26.3, 1.0], [v, 1.06], [29.2, 1.2]]) }}>
    <CabinePorta t={T} abre={a} andar="4" claro={0.6}><Raios t={T} c1="#FFE9A8" c2="#FFF6D0" cx={540} cy={900} centro="#fff" /><Foco x={540} y={900} r={620} cor="#fff" o={0.8} />{a > 0.05 && <Lia T={T} x={540} y={mix(1420, 1500, w)} s={mix(0.98, 1.12, w)} contraluz="#fff" expr={[[0, 'neutro'], [v, 'feliz']]} olhar={[0, 0.1]} p={{ cabRot: osc(T, 0.98, 4), quadril: Math.abs(osc(T, 1.96, w < 0.98 ? 10 : 2)), maoE: [-120, 160], maoD: [120, 160] }} />}</CabinePorta>
    <Camada><Bruno T={T} vista="costas" x={990} y={2150} s={1.2} /><Teo T={T} vista="costas" x={150} y={2080} s={1.2} p={{ cabRot: -4, sq: 1 + eco(T, v, 4, 5) * 0.04 }} />
      <Pensa x={250} y={760} w={150} h={100} t={T} t0={0} t1={b(53.4)}><Txt y={30} tam={80} cor="#3D6CB5">302?</Txt></Pensa><Pensa x={850} y={640} w={160} h={105} t={T} t0={0} t1={b(53.8)} cor="#FFE3EE" k={2}><Txt y={28} tam={74} cor="#F2317F">GUGU</Txt></Pensa></Camada><Vinheta o={0.45} />
  </Palco>); };
export const SoMusica: C = ({ T }) => { const v = pal(14, 5), m = ramp(T, v - 0.05, v + 0.3, 'out'); return (
  <Palco t={T} cam={{ x: kf(T, [[29.1, 540], [v, 600]]), y: kf(T, [[29.1, 1040], [v, 1010], [v + 0.25, 930, 'out']]), z: kf(T, [[29.1, 1.1], [v, 1.26], [v + 0.25, 1.06, 'out']]) }}>
    <Cabine t={T} andar="4" seta={-1} musica={m} /><Foco x={730} y={1000} r={560} cor="#FFE3EE" o={0.5} />
    <Camada><Fundo T={T} c={{ expr: m > 0.3 ? 'surpresa' : 'desconfianca' }} j={{ expr: m > 0.3 ? 'feliz' : 'neutro' }} r={{ expr: m > 0.3 ? 'surpresa' : 'neutro' }} />
      <Teo T={T} x={310} y={1740} s={1} semPisca vira={0.5} expr={[[0, 'esforco'], [29.9, 'confusao'], [v, 'radiante']]} brilhoOlhos={0} olhar={[0.9, -0.3]} p={{ inclina: kf(T, [[29.2, -4], [30.2, 9]]), maoE: [-110, 180], maoD: kf2(T, [[29.6, [110, 180]], [30.1, [176, -150], 'back'], [v, [176, -150]], [v + 0.3, [130, 60]]]), cotD: -0.9, naFrente: true }} />
      <Lia T={T} x={750} y={1740} s={1} expr={[[0, 'neutro'], [v, 'feliz']]} olhar={[0.2, -0.2]} p={{ ...danca(T, 0, m) }} />
      <Pensa x={700} y={kf(T, [[29, 640], [v, 640], [v + 0.25, 560, 'back']])} w={kf(T, [[v, 150], [v + 0.25, 340, 'back']])} h={kf(T, [[v, 100], [v + 0.25, 220, 'back']])} t={T} t0={pal(14, 2)} de={[740, 1010]} cor="#FFC2DC" k={3}>{m < 0.2 ? <Txt y={22} tam={90}>{'.'.repeat(1 + (Math.floor(T * 4) % 3))}</Txt> : <NotasVoam x={0} y={150} t={T} n={8} r={150} alt={300} />}</Pensa>{m > 0.2 && <NotasVoam x={700} y={900} t={T} n={12} r={420} alt={800} o={m} />}</Camada><Vinheta o={0.36} />
  </Palco>); };
export const Baile: C = ({ T }) => (
  <Palco t={T} cam={{ x: 540 + osc(T, 0.49, 24), y: 970, z: kf(T, [[31.9, 1.14], [32.2, 1.0, 'out'], [34.1, 1.06]]) + pulso(T) * 0.018 }}>
    <Cabine t={T} andar={['4', '3', '3', '2'][clamp(Math.floor((T - 31.9) / 0.55), 0, 3)]} seta={-1} musica={1} /><Foco x={540} y={760} r={760} cor="#FFF3C9" o={0.55} />
    <Camada><Fundo T={T} c={{ expr: 'feliz', p: { ...danca(T, 0.2, 2), maoE: [-150, -120 + 60 * pulso(T, 2)], maoD: [150, 60] } }} j={{ expr: 'radiante', p: { ...danca(T, 0.5, 2), maoE: [-130, -120], maoD: [140, -120 + 70 * pulso(T)], formaE: 'aberta', formaD: 'aberta' } }} r={{ expr: 'radiante', p: { ...danca(T, 0.7, 2), maoE: [-250, -40 - 80 * pulso(T, 2)], maoD: [220, -200], formaD: 'aberta' } }} />
      <Teo T={T} x={300} y={1740 - 50 * pulso(T)} s={1} expr="radiante" vira={0.3} p={{ ...danca(T, 0, 2.4), maoE: [-200, -60 + osc(T, 0.98, 90)], maoD: [200, -60 - osc(T, 0.98, 90)], formaE: 'aberta', formaD: 'aberta', cotE: -0.4, cotD: -0.4 }} /><Lia T={T} x={760} y={1740} s={1} semPisca expr="dormindo" p={{ ...danca(T, 0.25, 1.4), maoE: [-110, 150], maoD: [110, 150] }} />
      <Cao T={T} x={530} y={1860} s={0.72} vista="empe" expr="feliz" cabRot={osc(T, 0.98, 9)} rot={osc(T, 0.98, 6)} pulo={34 * pulso(T)} pataE={[-50, -70]} pataD={[50, -70]} />
      <NotasVoam x={740} y={960} t={T} n={16} r={560} alt={860} /></Camada><Vinheta o={0.3} />
  </Palco>);
export const Flutua: C = ({ T }) => { const u = T - b(66.7); return (
  <Palco t={T} cam={{ x: 540, y: 960, z: kf(T, [[b(66.7), 1.2], [b(68), 1.02, 'out'], [b(71), 1.1]]) }}>
    <Camada><rect x={-300} y={-300} width={1700} height={2600} fill="#FF9DC2" /><Raios t={T} c1="#FF94BC" c2="#FFB0CF" cx={540} cy={1000} centro="#FFF3C9" /><Foco x={540} y={900} r={760} cor="#FFF3C9" o={0.8} /></Camada>
    <Camada prof={0.6}>{[[120, 420, 1], [960, 700, 1.3], [60, 1300, 1.2], [1000, 1600, 1.5]].map(([x, y, s], i) => <g key={i} transform={`translate(${x + osc(T, 0.1, 40, i * 0.3)} ${y + u * 60}) scale(${s})`} fill="#FFE3EE"><ellipse rx={190} ry={60} /><circle cx={-60} cy={-44} r={70} /><circle cx={50} cy={-56} r={90} /></g>)}</Camada>
    <Camada><NotasVoam x={540} y={1800} t={T} n={18} r={560} alt={1700} />
      <g transform={`translate(540 ${1080 + osc(T, 0.49, 26)}) rotate(${osc(T, 0.3, 7)})`}><g {...S} strokeWidth={22}><ellipse cy={250} rx={380} ry={100} />{[-280, -120, 60, 240].map((x, i) => <circle key={i} cx={x} cy={210 - (i % 2) * 30} r={130} />)}</g><g fill="#fff"><ellipse cy={250} rx={380} ry={100} />{[-280, -120, 60, 240].map((x, i) => <circle key={i} cx={x} cy={210 - (i % 2) * 30} r={130} />)}</g>
        <Teo T={T} x={0} y={270} s={1.12} flutua sombra={false} semPisca expr="radiante" p={{ maoE: [-220, -80 + osc(T, 0.98, 40)], maoD: [220, -80 - osc(T, 0.98, 40)], formaE: 'aberta', formaD: 'aberta', cotE: -0.4, cotD: -0.4, cabRot: osc(T, 0.98, 6) }} /><path d="M-360 262 Q-200 180 -60 262 Q80 200 200 270 Q300 220 380 270 Q300 350 0 350 Q-300 350 -360 262 Z" fill="#fff" {...S} strokeWidth={9} /></g></Camada><Vinheta o={0.26} />
  </Palco>); };
/** vizinho na janela tapando os ouvidos (pista) */
const NaJanela: React.FC<{ T: number; i: number; expr: any; tapa?: boolean; f?: number }> = ({ T, i, expr, tapa, f = 0 }) => <Personagem d={[CLI1, CHEFE, CLI2, BARBEIRO7, CLI4, DENTISTA][i % 6]} t={T + i} y={196} s={0.33} semPisca expr={expr} fala={f} olhar={[0, 0.2]} p={tapa ? TAPA : {}} />;
export const Paz: C = ({ T }) => { const c = kf(T, [[b(71), 0], [b(74.6), 4]]); return (
  <Palco t={T} cam={{ x: 540, y: kf(T, [[b(71), 1180], [b(74.8), 900]]), z: kf(T, [[b(71), 1.24], [b(74.8), 1.1]]) }}>
    <Predio t={T} ac={() => 0.7} cab={c} dentro={(i) => (i % 2 === 0 || i === 11 ? <NaJanela T={T} i={i} expr="raiva" tapa /> : null)} cabine={<g><rect x={-84} y={-100} width={168} height={200} fill="#FF8FB8" opacity={0.6} /><Personagem d={TEO} t={T} x={-38} y={186} s={0.3} semPisca expr="radiante" p={{ cabRot: osc(T, 0.98, 8) }} /><Lia T={T} x={42} y={186} s={0.3} semPisca expr="dormindo" /></g>} /><Camada><NotasVoam x={540} y={1504 - c * 236} t={T} n={9} r={130} alt={420} /></Camada><Vinheta o={0.28} />
  </Palco>); };
const COR_LIA = ['#19B8A6', '#FFD93B', '#19B8A6', '#F0483E', '#8C6BD8', '#5C7CFA', '#19B8A6'];
/** noventa dias no mesmo lugar */
export const TresMeses: C = ({ T }) => { const k = clamp(Math.floor((T - b(75)) / b(0.5)), 0, 6), u = T - b(75) - k * b(0.5), D = [3, 15, 28, 41, 57, 73, 90][k]; const H = [null, <path key="1" d="M-260 -90 Q0 -170 260 -90 Q200 -40 0 -60 Q-200 -40 -260 -90 Z M-140 -110 Q-130 -250 0 -250 Q130 -250 140 -110 Q0 -150 -140 -110 Z" fill="#FFE28A" {...S} strokeWidth={9} />, null, <g key="3"><path d="M-160 -96 Q-120 -290 90 -300 Q200 -270 210 -160 Q150 -210 130 -190 L160 -96 Z" fill="#F0483E" {...S} strokeWidth={9} /><circle cx={214} cy={-150} r={34} fill="#fff" {...S} /><rect x={-180} y={-126} width={360} height={56} rx={28} fill="#fff" {...S} /></g>, <g key="4"><path d="M-160 -100 L-190 -260 L-80 -180 L0 -300 L80 -180 L190 -260 L160 -100 Z" fill="#FFD93B" {...S} strokeWidth={9} /></g>, null, null][k]; return (
  <Palco t={T} cam={{ x: 540, y: 980, z: 1.08 + 0.05 * Math.exp(-u * 12) }}>
    <Cabine t={T} andar={['2', '4', '1', '3', 'T', '2', '4'][k]} seta={k % 2 ? 1 : -1} musica={0.45} /><Foco x={540} y={1000} r={640} o={0.4} />
    <Camada><Fundo T={T} c={{ expr: k % 2 ? 'desconfianca' : 'neutro', olhar: [0.8, 0.2] }} j={{ expr: k > 1 ? 'feliz' : 'neutro', balde: k > 1 ? 1 - k * 0.1 : undefined, p: k > 1 ? { maoD: [70, 60], maoE: k % 2 ? [-30, -40] : [-70, 60], naFrente: true } : {} }} r={{ expr: k > 3 ? 'feliz' : 'neutro' }} />
      <Teo T={T} x={310} y={1740} s={1} vira={0.35} semPisca expr={k % 2 ? 'vergonha' : 'feliz'} olhar={[0.9, 0]} chapeu={H} p={{ sq: 1 + eco(T, b(75) + k * b(0.5), 5, 12) * 0.03 }} /><Lia T={T} x={760} y={1740} s={1} semPisca d={{ ...LIA_D, cor: COR_LIA[k] }} expr="feliz" olhar={[k > 3 ? -0.6 : 0.1, 0]} p={danca(T, 0, 1)} /></Camada>
    <g transform={`translate(540 520) rotate(${k % 2 ? 4 : -4}) scale(${1 + 0.2 * Math.exp(-u * 14)})`}><rect x={-218} y={-88} width={460} height={190} rx={30} fill="#7A3FF2" {...S} /><rect x={-230} y={-100} width={460} height={190} rx={30} fill="#FFC933" {...S} strokeWidth={11} /><Txt y={36} tam={116}>{`DIA ${D}`}</Txt></g><Vinheta o={0.34} />
  </Palco>); };
export const Terreo: C = ({ T }) => { const v = pal(17, 3); return (
  <Palco t={T} cam={{ x: kf(T, [[b(78.5), 420], [v, 560], [v + 0.2, 640, 'out']]), y: 940, z: kf(T, [[b(78.5), 1.14], [v, 1.06], [v + 0.2, 1.16, 'back'], [b(82.5), 1.2]]) }}>
    <HallTerreo t={T} abre={1} dentro={<g transform="translate(0 0)"><Lia T={T} x={290} y={1320} s={0.8} semPisca expr="dormindo" p={danca(T)} /></g>} /><Foco x={820} y={900} r={480} o={ramp(T, v - 0.1, v + 0.2) * 0.6} />
    <Camada><Teo T={T} x={kf(T, [[b(78.5), 260], [v, 545, 'out']])} y={1640} s={1.08} vira={kf(T, [[v, 0.4], [v + 0.2, 0]])} semPisca expr={[[0, 'feliz'], [v + 0.05, 'vergonha']]} olhar={T > v ? [T > v + 0.8 ? 0 : 0.9, -0.1] : [0.6, 0]} p={{ maoD: kf2(T, [[v - 0.1, [120, 170]], [v + 0.1, [220, -40], 'back']]), formaD: T > v ? 'aponta' : 'relax', rotD: T > v ? -12 : undefined, cotD: -0.3 }} /></Camada>
    <Etiqueta txt="CASA DELE" x={790} y={1010} t={T} t0={v + 0.12} tam={66} rot={5} /><Vinheta o={0.32} />
  </Palco>); };
/** todos esperam; ela também (pista) */
export const EhHoje: C = ({ T }) => { const v = pal(18, 4); return (
  <Palco t={T} cam={{ x: 540, y: kf(T, [[42, 1000], [44.5, 1050]]), z: kf(T, [[42.1, 1.04], [v, 1.12], [v + 0.15, 1.24, 'out'], [44.5, 1.28]]) }}>
    <Cabine t={T} andar="3" seta={-1} musica={0.55} /><Foco x={540} y={1050} r={600} o={0.5} />
    <Camada><Fundo T={T} c={{ expr: [[0, 'desconfianca'], [v, 'surpresa']], p: { inclina: T > v ? 7 : 0 } }} j={{ balde: 0.8, expr: [[0, 'feliz'], [v, 'surpresa']], olhar: [-0.7, 0.3], p: { maoD: [70, 60], maoE: kf2(T, [[v, [-20, -60]], [v + 0.2, [-60, 40]]]), naFrente: true } }} r={{ expr: [[0, 'feliz'], [v, 'radiante']], p: { maoE: [-40, 40], maoD: [40, 40], naFrente: true, inclina: T > v ? -7 : 0 } }} />
      <Teo T={T} x={315} y={1740} s={1} vira={0.35} semPisca expr={[[0, 'medo'], [v, 'foco']]} olhar={[0.8, -0.1]} p={{ maoE: [-150, 90], maoD: [70, 60], cotE: 0.6, sq: 1 + eco(T, v, 4, 6) * 0.05 }} itemE={<Buque s={0.8} rot={-24} />} />
      <Lia T={T} x={760} y={1740} s={1} semPisca expr={[[0, 'neutro'], [v + 0.1, 'vergonha'], [v + 0.35, 'feliz']]} olhar={T > v ? [-0.8, 0.1] : [0.4, 0]} vira={kf(T, [[v, 0.1], [v + 0.2, -0.25, 'back']])} p={{ maoE: kf2(T, [[v + 0.05, [-110, 160]], [v + 0.35, [-168, -70], 'back'], [v + 0.6, [-150, 0]]]), cotE: -0.8, naFrente: true }} /></Camada><Vinheta o={0.36} />
  </Palco>); };
