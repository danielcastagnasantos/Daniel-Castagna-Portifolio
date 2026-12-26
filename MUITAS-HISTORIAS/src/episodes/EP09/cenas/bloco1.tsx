import React from 'react';
import { clamp, eco, kf, kf2, mola, osc, ramp, rand } from '../../../animations/anim';
import { Camada, Palco } from '../../../camera/Camera';
import { Apaga } from '../../../characters/ElencoFidelia';
import { Personagem } from '../../../characters/Personagem';
import { BARBEIRO, FLORISTA, HOM1, HOM2, HOM3, MEDICO, NAM1, NAM2, NAM3, NANDO, PADEIRO } from '../../../config/personagens';
import { COR } from '../../../config/tema';
import { Foco, Poeira, Tinta, Vinheta } from '../../../effects/Efeitos';
import { Palanque } from '../../../environments/Fidelia';
import { Cama, Corneta, PalcoPraca, PosteSom, PracaNoite, QuartoNando } from '../../../environments/FideliaNoite';
import { Praca } from '../../../environments/Praca';
import { Txt } from '../../../props/Festa';
import { Buque, ChapeuPadeiro, Rosa } from '../../../props/Fidelia';
import { Carro, Pirulito } from '../../../props/Objetos';
import { Arroz, ArrozCabelo, Baba, BolhaNariz, Olheiras, PesSujos, Zs } from '../../../props/Sono';
import { b, fala, fim, pal, pulso } from '../voz';
import { badala, C, danca, NandoP, Prefeito, S, SUJO } from './comum';
/** 22:00 em ponto: a praça lotada desliga em onda, de trás para a frente. O Nando é o último, no APAGA. */
export const Abertura: C = ({ T }) => { const ap = pal(0, 4), z = kf(T, [[0, 1.1], [1.2, 1.02, 'out'], [ap + 0.35, 1.0], [ap + 0.5, 1.05, 'back'], [b(6.2), 1.13]]); const Q = [
  { d: MEDICO, x: 330, y: 1290, s: 0.56, t0: 0.5, dir: -1, p: { maoE: [-150, -120], maoD: [150, -120] } }, { d: NAM3, x: 700, y: 1285, s: 0.56, t0: 0.6, dir: 1, p: { maoE: [-130, 40], maoD: [110, -140], formaD: 'aberta' } },
  { d: BARBEIRO, x: 130, y: 1390, s: 0.68, t0: 0.74, dir: 1, p: { maoE: [-170, -150], maoD: [170, 20], formaE: 'aberta' } }, { d: FLORISTA, x: 940, y: 1400, s: 0.68, t0: 0.86, dir: -1, p: { maoE: [-110, 30], maoD: [150, 60] }, itemE: <Buque y={-20} s={0.7} /> },
  { d: HOM1, x: 330, y: 1520, s: 0.76, t0: 1.0, dir: -1, p: { maoD: [190, -30], maoE: [-160, 40] }, flip: false }, { d: NAM1, x: 610, y: 1500, s: 0.74, t0: 1.12, dir: 1, p: { maoE: [-190, -30], maoD: [190, -150], formaD: 'aberta' } },
  { d: PADEIRO, x: 860, y: 1590, s: 0.8, t0: 1.26, dir: 1, p: { maoE: [-150, -140], maoD: [180, -150], formaE: 'aberta', formaD: 'aberta' }, chapeu: <ChapeuPadeiro /> }, { d: HOM2, x: 150, y: 1660, s: 0.84, t0: 1.4, dir: -1, p: { maoD: [150, -60] }, itemD: <Pirulito s={0.9} /> },
] as any[]; return (
  <Palco t={T} tremor={5 * Math.exp(-T * 5) + (T > ap + 0.4 ? 7 * Math.exp(-(T - ap - 0.4) * 7) : 0)} cam={{ x: 540, y: kf(T, [[0, 980], [b(6.2), 1010]]), z, rot: kf(T, [[0, -1.6], [b(6.2), 1]]) }}>
    <PracaNoite T={T} hora="22:00" sino={badala(T, 0)} som={kf(T, [[0, 0], [0.4, 0], [0.7, 1], [2.2, 1], [3, 0.4]])} apaga={kf(T, [[0.4, 0], [2, 1]])} /><Foco x={540} y={1360} r={560} cor="#FFE9B0" o={0.34} />
    <Camada>{Q.map((q, i) => <Apaga key={i} T={T} k={i * 0.13} expr={i % 2 ? 'radiante' : 'feliz'} {...q} p={{ ...danca(T, i * 0.2, 1.5), ...q.p }} y={q.y - (T < q.t0 ? Math.abs(osc(T, 1.96, 16, i * 0.13)) : 0)} />)}
      <Apaga T={T} d={NANDO} t0={ap + 0.06} dir={-1} x={560} y={1730} s={0.98} expr={[[0, 'surpresa'], [0.9, 'confusao']]} olhar={[osc(T, 1.4, 0.9), -0.2]} p={{ maoE: [-150, 90], maoD: [150, 90], formaE: 'aberta', formaD: 'aberta' }} />
      {[...Q, { x: 420, y: 1730, t0: ap + 0.1, s: 0.98 }].map((q, i) => T > q.t0 + 0.4 && <Poeira key={i} x={q.x + (q.dir ?? -1) * 200 * q.s} y={q.y} p={(T - q.t0 - 0.4) / 0.5} s={q.s * 0.7} cor="#C9BFEA" />)}
      {T > 1.7 && Q.filter((_, i) => i % 2 === 0).map((q, i) => <Zs key={i} T={T} x={q.x + q.dir * 330 * q.s} y={q.y - 120 * q.s} s={0.62} k={i * 0.3} />)}</Camada>
    <Vinheta o={0.5} cy={0.62} />
  </Palco>); };
/** Dormindo em pé, com o carro parado na faixa */
export const EmPe: C = ({ T }) => { const v = pal(1, 2), z = kf(T, [[b(6.2), 1.62], [v - 0.05, 1.54], [v + 0.22, 0.98, 'outExpo'], [b(9.4), 1.02]]), inc = 13 * osc(T, 0.28, 1, 0.1); return (
  <Palco t={T} cam={{ x: kf(T, [[b(6.2), 420], [v, 420], [v + 0.22, 540, 'outExpo']]), y: kf(T, [[b(6.2), 1010], [v, 1010], [v + 0.22, 1040, 'outExpo']]), z }}>
    <PracaNoite T={T} seed={6} torre={760} sino={badala(T, 0)} som={0.6} postes={false} bandeiras={false} /><Camada><rect x={-600} y={1240} width={2400} height={900} fill="#4B4770" {...S} /><rect x={-600} y={1240} width={2400} height={34} fill="#A79FD0" {...S} />{[0, 1, 2, 3, 4, 5, 6].map((i) => <path key={i} d={`M${-150 + i * 130} 1330 h84 l-34 420 h-116 Z`} fill="#F3F0FF" opacity={0.86} />)}</Camada><Foco x={420} y={1100} r={520} cor="#FFE9B0" o={0.4} />
    <Camada><PosteSom x={960} y={1262} s={0.86} T={T} som={0.6} />
      <g transform="translate(840 1660)"><path d="M-420 -150 L-1050 40 L-1050 -260 Z" fill="#FFF3B0" opacity={0.28} /><g transform="translate(-14 -330)"><Personagem d={NAM2} t={T} x={10} y={200} s={0.62} flip semPisca expr="dormindo" sombra={false} p={{ cabRot: -18 + osc(T, 0.36, 3), maoE: [-150, 60], maoD: [150, 60] }} /></g><Carro flip s={1.72} cor="#F08A24" farol /><Zs T={T} x={30} y={-520} s={0.7} k={0.4} /></g>
      <Personagem d={HOM3} t={T} x={400} y={1640} s={1.0} semPisca expr="dormindo" rot={inc} p={{ inclina: -inc * 0.5, cabRot: inc * 1.2 + 10, maoE: [-150, 170], maoD: [225, 70 + osc(T, 0.36, 8)], cotD: 0.5 }} chapeu={<BolhaNariz T={T} />} itemD={<g><path d="M-34 -20 L0 70 L34 -20 Z" fill="#E0A05A" {...S} /><circle cy={-44} r={42} fill="#FF8FB4" {...S} transform={`translate(${ramp(T, v + 0.3, v + 0.7, 'in') * 60} ${ramp(T, v + 0.3, v + 0.7, 'in') * 300})`} /><path d={`M-22 -18 q4 ${40 + 20 * ((T * 0.7) % 1)} 10 0`} fill="#FF8FB4" {...S} strokeWidth={4} /></g>} />
      <Zs T={T} x={520} y={940} s={0.85} /></Camada><Vinheta o={0.5} />
  </Palco>); };
const Pulpito: React.FC<{ T: number; t0: number }> = ({ T, t0 }) => { const c = T > t0, q = ramp(T, t0, t0 + 0.34, 'in'), f = eco(T, t0 + 0.34, 3, 6); return <><Prefeito T={T} x={540} y={1190} s={0.86} semPisca={c} expr={c ? 'dormindo' : [[0, 'orgulho'], [pal(2, 4), 'feliz']]} p={{ inclina: q * 14, cabY: q * 118 + f * 14, cabX: q * -34, cabRot: q * -46, maoE: c ? [-180, 60] : [-190 + osc(T, 1.1, 14), -60 + osc(T, 0.9, 30)], maoD: c ? [150, -165 + osc(T, 0.36, 5)] : kf2(T, [[b(9.3), [190, -120]], [pal(2, 4), [150, 90], 'io'], [pal(2, 5), [170, -190], 'back']]), formaD: 'aponta', rotD: -90, formaE: 'aberta', naFrente: c }} chapeu={c ? <><BolhaNariz T={T} /><Baba T={T} /></> : undefined} /><g transform="translate(0 -300)"><Palanque t={T} parte="pulpito" /></g></>; };
/** "Eu prometo que eu…" */
export const Discurso: C = ({ T }) => { const t0 = fim(2) + 0.02; return (
  <Palco t={T} tremor={T > t0 + 0.34 ? 7 * Math.exp(-(T - t0 - 0.34) * 6) : 0} cam={{ x: 540, y: kf(T, [[b(9.3), 900], [t0, 860], [b(17), 840]]), z: kf(T, [[b(9.3), 1.12], [t0, 1.42], [t0 + 0.36, 1.34, 'back'], [b(17), 1.4]]) }}>
    <PracaNoite T={T} hora="22:00" torre={200} sino={badala(T, b(14.4))} som={T > b(14.4) ? 1 : 0.3} seed={5} /><Foco x={540} y={820} r={520} o={0.55} />
    <Camada><PalcoPraca T={T} /><Pulpito T={T} t0={t0} />{T > t0 + 0.6 && <Zs T={T} x={690} y={640} s={0.9} />}</Camada>
    <Camada prof={1.12}>{[HOM1, NAM1, HOM3, NAM3].map((d, i) => { const q = ramp(T, t0 + i * 0.05, t0 + 0.35 + i * 0.05, 'in'); return <Personagem key={i} d={d} t={T} vista="costas" x={120 + i * 280} y={1960 + (i % 2) * 40 + q * 90} s={0.86} p={{ cabRot: q * (i % 2 ? 34 : -34), maoE: [-150, q > 0.5 ? 180 : -40], maoD: [150, q > 0.5 ? 180 : -60] }} />; })}</Camada><Vinheta o={0.5} />
  </Palco>); };
/** a frase parada no ar */
export const Frase: C = ({ T }) => { const t0 = b(12), u = T - b(17); return (
  <Palco t={T} cam={{ x: 540, y: kf(T, [[b(17), 790], [b(19.6), 770]]), z: kf(T, [[b(17), 1.72], [b(19.6), 1.84]]), rot: -5 }}>
    <PracaNoite T={T} desf={6} torre={200} postes={false} som={0.6} seed={5} /><Foco x={540} y={800} r={460} o={0.5} />
    <Camada><PalcoPraca T={T} txt="" /><Pulpito T={T} t0={t0} />
      <g transform={`translate(560 520) scale(${0.62 * mola(T, b(17) + 0.05, 3, 8)}) rotate(4)`}><path d="M-370 -150 H370 Q410 -150 410 -110 V70 Q410 110 370 110 H40 L0 190 L-40 110 H-370 Q-410 110 -410 70 V-110 Q-410 -150 -370 -150 Z" fill="#fff" {...S} strokeWidth={12} /><Txt y={-46} tam={76}>EU PROMETO</Txt><Txt x={-70} y={62} tam={76}>QUE EU</Txt>{(u * 2.6) % 1 < 0.55 && <rect x={96} y={0} width={14} height={72} fill={COR.vermelho} />}</g></Camada><Vinheta o={0.5} />
  </Palco>); };
const PERG = ['.###.', '#...#', '....#', '...#.', '..#..', '..#..', '.....', '..#..'];
/** As janelas apagam e sobra um ponto de interrogação */
export const Ninguem: C = ({ T }) => { const a = b(19.6), q = pal(4, 4); return (
  <Palco t={T} cam={{ x: 540, y: 960, z: kf(T, [[a, 1.16], [b(23.7), 1.02]]), rot: kf(T, [[a, 1.5], [b(23.7), 0]]) }}>
    <PracaNoite T={T} desf={3} torre={2200} postes={false} bandeiras={false} /><Foco x={540} y={760} r={560} cor="#FFD98A" o={0.24} />
    <Camada><path d="M120 1700 V290 H960 V1700 Z" fill="#3B2F7E" {...S} strokeWidth={13} /><path d="M790 1700 V296 H954 V1700 Z" fill={COR.linha} opacity={0.22} /><path d="M90 290 H990 V234 H90 Z" fill="#5A4AA8" {...S} strokeWidth={11} />
      {Array.from({ length: 70 }, (_, i) => { const c = i % 7, l = Math.floor(i / 7), on = PERG[l - 1]?.[c - 1] === '#', off = a + 0.1 + rand(i + 3) * 0.75, lit = on ? 1 : T < off ? 1 : 0, k = on ? 1 + 0.12 * Math.max(0, eco(T, q, 2.4, 4)) : 1; return <g key={i} transform={`translate(${204 + c * 112} ${368 + l * 104}) scale(${k})`}><rect x={-34} y={-38} width={68} height={76} rx={7} fill={lit ? (on && T > q - 0.05 ? '#FFD93B' : '#FFE69A') : '#1F1950'} {...S} /><path d="M0 -36 V36" {...S} strokeWidth={5} /></g>; })}
      <Corneta x={128} y={300} s={1.5} rot={18} flip T={T} som={0.7} /><Corneta x={952} y={300} s={1.5} rot={18} T={T} som={0.7} /></Camada><Vinheta o={0.5} />
  </Palco>); };
/** acorda cansado */
export const Cansado: C = ({ T }) => { const v = pal(5, 6), s = ramp(T, b(23.8), b(25.4), 'back'); return (
  <Palco t={T} cam={{ x: 540, y: kf(T, [[b(23.7), 1060], [v, 1010], [b(28.7), 1000]]), z: kf(T, [[b(23.7), 1.1], [v, 1.24], [v + 0.16, 1.4, 'back'], [b(28.7), 1.44]]) }}>
    <QuartoNando T={T} hora="07:00" /><Foco x={540} y={900} r={560} o={0.4} />
    <Camada><Cama parte="fundo" /><NandoP T={T} grav olheira arroz={9} x={540} y={1640 + (1 - s) * 330} s={1.06} semPisca expr={[[0, 'dormindo'], [b(25.3), 'decepcao'], [v, 'desespero']]} olhar={[osc(T, 0.4, 0.4), 0.3]} p={{ inclina: osc(T, 0.42, 5), cabRot: 9 + osc(T, 0.5, 8), maoE: [-130, 230], maoD: T > v ? [126, -20] : [150, 210] }} /><Cama parte="frente" y={1360} /></Camada><Vinheta o={0.34} />
  </Palco>); };
/** pé sujo, em primeiríssimo plano */
export const PeSujo: C = ({ T }) => { const v = pal(6, 2); return (
  <Palco t={T} cam={{ x: 540, y: kf(T, [[b(28.7), 960], [b(31.7), 1000]]), z: kf(T, [[b(28.7), 1.3], [b(29.2), 1, 'out'], [v, 1.02], [v + 0.14, 1.12, 'back']]) }}>
    <QuartoNando T={T} hora="07:01" /><Foco x={540} y={760} r={520} o={0.4} />
    <Camada><g transform="translate(0 -120)"><Cama parte="fundo" y={1130} /></g><NandoP T={T} olheira arroz={9} x={540} y={1290} s={0.74} semPisca expr={[[0, 'confusao'], [v - 0.05, 'susto']]} olhar={[0, 0.8]} p={{ inclina: 0, maoE: [-160, 60], maoD: [160, 60] }} /><path d="M-60 1040 Q540 930 1140 1040 V2100 H-60 Z" fill="#7A3FF2" {...S} strokeWidth={12} /></Camada>
    <Camada prof={1.15}><PesSujos T={T} x={540} y={1390} s={0.98} mexe={T > v ? 2 : 0.8} /></Camada><Vinheta o={0.3} />
  </Palco>); };
/** de gravata */
export const DeGravata: C = ({ T }) => { const v = pal(7, 1), q = kf(T, [[b(31.7), 0], [v, 0.3], [v + 0.25, 1, 'back']]), hx = 560 + q * 215, hy = 1240 - q * 130; return (
  <Palco t={T} cam={{ x: 540, y: 940, z: kf(T, [[b(31.7), 1.24], [v + 0.25, 1.06, 'back'], [b(33.8), 1.1]]), rot: 2 }}>
    <QuartoNando T={T} hora="07:02" /><Foco x={560} y={860} r={560} o={0.4} />
    <Camada><Cama parte="fundo" /><NandoP T={T} olheira arroz={9} x={500} y={1720} s={1.2} semPisca expr={T > v ? 'susto' : 'confusao'} olhar={[0.8, kf(T, [[v, 0.7], [v + 0.2, -0.5]])]} vira={0.25} p={{ maoD: [(hx - 500) / 1.2, (hy - 1238) / 1.2], maoE: [-150, 90], formaE: 'aberta', formaD: 'punho', naFrente: true }} />
      <path d={`M500 1206 Q${(500 + hx) / 2} ${(1206 + hy) / 2 + 70 * (1 - q)} ${hx} ${hy}`} fill="none" {...S} strokeWidth={62} /><path d={`M500 1206 Q${(500 + hx) / 2} ${(1206 + hy) / 2 + 70 * (1 - q)} ${hx} ${hy}`} fill="none" stroke="#F0483E" strokeWidth={46} /><path d={`M500 1206 Q${(500 + hx) / 2} ${(1206 + hy) / 2 + 70 * (1 - q)} ${hx} ${hy}`} fill="none" stroke="#FFD0C8" strokeWidth={46} strokeDasharray="12 40" />
      <g transform={`translate(${hx} ${hy}) rotate(${osc(T, 1.4, 9)})`}><path d="M-23 0 L-52 220 L0 290 L52 220 L23 0 Z" fill="#F0483E" {...S} strokeWidth={9} /><path d="M-32 90 L36 40 M-44 170 L44 110 M-30 238 L46 184" stroke="#FFD0C8" strokeWidth={12} /></g><circle cx={hx} cy={hy} r={44} fill="#EDB98D" {...S} strokeWidth={8} /><path d={`M${hx - 20} ${hy - 20} q14 8 4 18 M${hx} ${hy - 24} q14 8 4 20 M${hx + 20} ${hy - 20} q12 8 2 18`} {...S} strokeWidth={5} fill="none" /><path d="M456 1180 H544 L528 1240 H472 Z" fill="#F0483E" {...S} strokeWidth={8} />
      <Cama parte="frente" y={1480} /></Camada><Vinheta o={0.34} />
  </Palco>); };
/** arroz no cabelo */
export const ArrozCena: C = ({ T }) => { const v = pal(8, 2), m = T > v - 0.05; return (
  <Palco t={T} cam={{ x: 540, y: 960, z: kf(T, [[b(33.8), 1.02], [v, 1.06], [v + 0.15, 1.16, 'back'], [b(37), 1.2]]) }}>
    <QuartoNando T={T} hora="07:03" /><Foco x={540} y={800} r={560} o={0.45} />
    <Camada><NandoP T={T} grav olheira x={540} y={2060} s={1.62} semPisca arroz={m ? 7 : 16} expr={m ? 'susto' : 'desconfianca'} olhar={[0, -0.9]} p={{ cabRot: m ? osc(T, 4.2, 13 * Math.exp(-(T - v) * 1.4)) : 4, maoE: [-150, -190], maoD: [150, -190], cotE: -0.9, cotD: -0.9, naFrente: true, formaE: 'aberta', formaD: 'aberta' }} /><Arroz T={T} t0={v} x={540} y={760} n={70} raio={430} s={1.7} queda={1200} /></Camada><Vinheta o={0.34} />
  </Palco>); };
/** a rua inteira igual */
export const SoEu: C = ({ T }) => { const L = [{ d: BARBEIRO, x: 190, y: 1500, s: 0.86 }, { d: NAM3, x: 880, y: 1490, s: 0.84 }, { d: HOM1, x: 700, y: 1690, s: 1.0 }, { d: MEDICO, x: 370, y: 1720, s: 1.02 }]; return (
  <Palco t={T} cam={{ x: 540, y: kf(T, [[b(37), 1080], [b(39.4), 1010]]), z: kf(T, [[b(37), 1.4], [b(38), 1.02, 'out'], [b(39.4), 1.04]]) }}>
    <Praca t={T} moveis={false} arvores={false} /><Camada prof={0.9}><PosteSom x={90} y={1210} s={0.86} T={T} aceso={false} /><PosteSom x={990} y={1210} s={0.86} T={T} aceso={false} /></Camada><Foco x={540} y={1200} r={640} o={0.3} />
    <Camada>{L.map(({ d, x, y, s }, i) => <Personagem key={i} d={{ ...d, sapato: SUJO }} t={T} x={x + osc(T, 0.5, 14, i * 0.3)} y={y} s={s} semPisca expr={['desespero', 'decepcao', 'dormindo', 'triste'][i] as any} olhar={[0, 0.5]} rot={osc(T, 0.5, 4, i * 0.3)} p={{ cabRot: osc(T, 0.45, 12, i * 0.27), inclina: osc(T, 0.5, 7, i * 0.3 + 0.2), maoE: i === 3 ? [-60, -120] : [-120, 230], maoD: [120, 230], formaE: i === 3 ? 'aberta' : 'relax', naFrente: i === 3 }} chapeu={<><Olheiras />{i % 2 === 0 && <ArrozCabelo n={8} />}{i === 1 && <g transform="translate(96 -110) rotate(30)"><Rosa s={0.8} /></g>}</>} />)}</Camada><Vinheta o={0.32} />
  </Palco>); };
void clamp; void Tinta; void fala; void pulso;
