import React from 'react';
import { clamp, eco, kf, osc, ramp } from '../../../animations/anim';
import { Camada, Palco } from '../../../camera/Camera';
import { COR } from '../../../config/tema';
import { LinhasVel, Onomatopeia, Poeira, Raios, Tinta, Vinheta } from '../../../effects/Efeitos';
import { GUARDA16A, GUARDA16B } from '../../../config/personagens';
import { Coroa, Giroflex } from '../../../props/Fiado';
import { b, fim, m, M0, M1, MAC, pal, passo, pulsoM } from '../voz';
import { C, Danca, DANCARINOS, Guarda, Leleco, Luz, Motoboy, Padeiro, pisca, piscaM, Queijo, S, Velhinha } from './comum';
import { Formacao, Heli, Largo, Mira, Viaturas } from './lugares';
/** Luz de cerco: azul de noite em plena manhã, giroflex e um clarão só. */
const Cerco: React.FC<{ T: number; x?: number; y?: number; r?: number; o?: number }> = ({ T, x = 540, y = 950, r = 560, o = 1 }) => <><Tinta cor="#2A1F78" o={0.26 * o} modo="multiply" /><Luz x={x} y={y} r={r} cor="#FFF3C0" o={0.6} /><Giroflex t={T} o={0.4 * o} /><Vinheta o={0.5} /></>;
/** O cerco inteiro visto do ombro do Leleco. É o mesmo quadro antes e depois da dança. */
const Sitio: React.FC<{ T: number; costas?: boolean; mega?: boolean; quepe?: number; reage?: number }> = ({ T, costas = true, mega = true, quepe, reage = 0 }) => { const v = (k: number) => (reage ? 0 : k); return <>
  <Largo t={T} /><Camada><Heli T={T} x={600} y={300} s={0.72} ang={2} /><Viaturas T={T} y={1180} />
    <Velhinha T={T} mudo x={74} y={1330} s={0.66} semPisca expr="medo" p={{ maoE: [-40, 60], maoD: [40, 60], cotE: 0.9, cotD: 0.9 }} vira={v(0.5)} /><Motoboy T={T} mudo x={1010} y={1330} s={0.66} semPisca expr="susto" vira={v(-0.5)} p={{ maoE: [-120, 20], cotE: -0.4, formaE: 'segura' }} itemE={<g><rect x={-110} y={-44} width={220} height={40} rx={6} fill="#F6E3B4" {...S} /><path d="M-110 -26 H110" {...S} strokeWidth={4} /></g>} />
    <Guarda T={T} mudo d={GUARDA16A} x={270} y={1420} s={0.78} semPisca expr="foco" p={{ maoD: [170, -20], cotD: -0.4, formaD: 'aponta' }} /><Guarda T={T} mudo d={GUARDA16B} x={830} y={1420} s={0.78} semPisca expr="raiva" p={{ maoE: [-170, -20], cotE: -0.4, formaE: 'aponta' }} /><Guarda T={T} mega={mega} quepe={quepe} x={540} y={1470} s={0.94} semPisca expr="furia" /></Camada>
  {costas && <Camada prof={1.2}><Leleco T={T} vista="costas" x={540} y={2290} s={1.3} sombra={false} p={{ maoE: [-236, -70], maoD: [236, -70], cotE: -0.4, cotD: -0.4, formaE: 'aberta', formaD: 'segura' }} itemD={<Queijo s={0.9} />} /></Camada>}</>; };
/** 12 · "Três VIATURAS. E um HELICÓPTERO." Cada uma freia numa batida. */
export const Viatura3: C = ({ T }) => { const a = b(43.5), h = pal(10, 4) - 0.1, e = [0, 1, 2].map((i) => pal(10, 1) - 0.12 + i * 0.26), px = (i: number) => kf(T, [[e[i] - 0.3, 1], [e[i], 0, 'out']]); return (
  <Palco t={T} tremor={3 + e.reduce((s, x) => s + (T > x ? 9 * Math.exp(-(T - x) * 7) : 0), 0)} cam={{ x: 540, y: kf(T, [[a, 1080], [h - 0.1, 1060], [h + 0.25, 860, 'out'], [b(48.4), 850]]), z: kf(T, [[a, 1.1], [h - 0.1, 1.16], [h + 0.25, 1, 'out'], [b(48.4), 1.05]]), rot: kf(T, [[a, -4], [h, 3], [b(48.4), 0]]) }}>
    <Largo t={T} /><Camada>{[1, 0, 2].map((i) => <g key={i} transform={`translate(${(i - 1) * 372 + px(i) * (i === 1 ? 0 : (i - 1) * 1100)} ${(i === 1 ? px(i) * 1200 : 0) + 340}) rotate(${px(i) * 10 * (i - 1)} 540 1180)`}><g transform="translate(540 1180) scale(1.06) translate(-540 -1180)"><Viaturas T={T} y={1180} s={0.88} dx={9000} n={i + 2} k={(pisca(T) + i) % 2} /></g></g>)}{[0, 1, 2].map((i) => <Poeira key={i} x={540 + (i - 1) * 372} y={1530} p={clamp((T - e[i]) / 0.7)} s={2.2} />)}<Heli T={T} x={kf(T, [[h - 0.15, 1500], [h + 0.4, 540, 'back']])} y={kf(T, [[h - 0.15, -100], [h + 0.4, 520, 'back']])} s={0.98} rot={kf(T, [[h, -18], [h + 0.5, 0, 'back']])} luz={T > h + 0.5 ? 1 : 0} ang={osc(T, 0.5, 10)} /></Camada>
    <Cerco T={T} y={1000} r={640} /></Palco>); };
/** 13 · "Eita. Alguém se FERROU." Ele procura quem é. O holofote responde. */
export const Ferrou: C = ({ T }) => { const a = b(48.4), q = fim(11) + 0.04, lz = ramp(T, q, q + 0.1); return (
  <Palco t={T} cam={{ x: 540, y: kf(T, [[a, 1070], [b(53.6), 1030]]), z: kf(T, [[a, 1.18], [q, 1.24], [q + 0.16, 1.12, 'out'], [b(53.6), 1.1]]), rot: kf(T, [[a, 2], [b(53.6), -1]]) }}>
    <Mira T={T} policia={0}><Camada>{lz > 0 && <path d="M500 -500 L230 1480 H850 L580 -500 Z" fill="#FFF6C9" opacity={0.5 * lz} />}<Leleco T={T} x={540} y={1450} s={1.06} expr={[[a, 'desconfianca'], [pal(11, 1), 'triste'], [q + 0.16, 'vesgo'], [q + 0.6, 'neutro']]} vira={kf(T, [[a, 0], [a + 0.25, 0.6, 'back'], [pal(11, 1), 0.6], [pal(11, 1) + 0.2, -0.6, 'back'], [q, -0.5], [q + 0.14, 0]])} olhar={T > q + 0.3 ? [0, -0.9] : [T < pal(11, 1) ? 0.8 : -0.8, 0]} p={{ maoE: [-60, 130], maoD: [112, 176], cotE: 0.9, formaD: 'segura', cabRot: T > pal(11, 1) && T < q ? osc(T, 1.6, 6) : 0 }} itemD={<Queijo s={0.95} />} /></Camada></Mira>
    <Tinta cor="#2A1F78" o={0.26 + lz * 0.34} modo="multiply" /><Luz x={540} y={960} r={480 - lz * 60} cor="#FFF9D9" o={0.5 + lz * 0.24} /><Giroflex t={T} o={0.5} /><Vinheta o={0.5} /></Palco>); };
/** 14 · "LARGA o pão de queijo… e ninguém se MACHUCA!" */
export const Larga: C = ({ T }) => { const a = b(53.6), q = pal(12, 0), r = pal(12, 8); return (
  <Palco t={T} tremor={2 + 8 * Math.exp(-Math.max(0, T - q) * 4) * (T > q ? 1 : 0)} cam={{ x: kf(T, [[a, 520], [b(59), 570]]), y: kf(T, [[a, 1020], [b(59), 940]]), z: kf(T, [[a, 1.1], [q, 1.18, 'out'], [r, 1.26], [r + 0.14, 1.4, 'back'], [b(59), 1.44]]), rot: kf(T, [[a, -6], [b(59), 3]]) }}>
    <Largo t={T} /><Camada><Viaturas T={T} y={1190} /><Guarda T={T} mega x={540} y={1610} s={1.2} expr={[[a, 'raiva'], [q, 'furia']]} semPisca p={{ maoE: [-176, 0 + osc(T, 3, 10)], cabRot: osc(T, 2.4, 3) }} /></Camada>{T > q && T < fim(12) && <LinhasVel t={T} ang={0} o={0.16} />}<Cerco T={T} y={880} /></Palco>); };
/** 15 · "Que pão de QUEIJO?" */
export const QuePao: C = ({ T }) => { const a = b(59); return (
  <Palco t={T} cam={{ x: 540, y: 980, z: kf(T, [[a, 1.36], [b(61.7), 1.5]]), rot: kf(T, [[a, 3], [b(61.7), 0]]) }}>
    <Mira T={T} policia={0}><Camada><Leleco T={T} x={540} y={1450} s={1.06} expr={[[a, 'confusao'], [fim(13) + 0.05, 'neutro']]} olhar={[0, 0]} p={{ maoE: [-130, 20], cotE: -0.6, formaE: 'aberta', maoD: [112, 176], formaD: 'segura', cabRot: 7 }} itemD={<Queijo s={0.95} />} /></Camada></Mira><Cerco T={T} y={900} r={480} /></Palco>); };
/** 16 · Silêncio. A câmera desce pelo braço dele. */
export const AMao: C = ({ T }) => { const a = b(61.7), q = b(62.9), g = ramp(T, q, q + 0.25); return (
  <Palco t={T} cam={{ x: kf(T, [[a, 560], [q, 650]]), y: kf(T, [[a, 1010], [q, 1260]]), z: kf(T, [[a, 1.5], [q, 2.1], [b(63.9), 2.3]]), rot: kf(T, [[a, 0], [q, -6]]) }}>
    <Mira T={T} policia={0}><Camada><Leleco T={T} mudo x={540} y={1450} s={1.06} expr="neutro" olhar={[0.5, 0.9]} semPisca p={{ maoD: [110, 176], maoE: [-96, 196], formaD: 'segura' }} itemD={<g><g transform={`scale(${g * 0.46})`}><Coroa t={T} /></g><Queijo s={0.95} brilha={g} /></g>} /></Camada></Mira><Tinta cor="#2A1F78" o={0.5} modo="multiply" /><Luz x={540} y={800} r={420} o={0.3 + g * 0.5} /><Vinheta o={0.6} /></Palco>); };
/** 17 · "Ué." */
export const Ue: C = ({ T }) => { const a = b(63.9); return (
  <Palco t={T} cam={{ x: 560, y: 970, z: kf(T, [[a, 1.5], [b(65.9), 1.58]]) }}>
    <Mira T={T} policia={0}><Camada><Leleco T={T} x={520} y={1450} s={1.06} vira={0.4} expr={[[a, 'vesgo'], [pal(14) + 0.1, 'confusao']]} olhar={[0.8, 0]} semPisca p={{ maoD: [232, -10], cotD: 0.5, naFrente: true, formaD: 'segura', maoE: [-60, 190] }} itemD={<Queijo s={1} brilha={0.5} />} /></Camada></Mira><Cerco T={T} x={620} y={860} r={460} /></Palco>); };
/** 18 · "Eu vou contar até TRÊS!" O cerco inteiro, para o público decorar as posições. */
export const Conta: C = ({ T }) => { const a = b(65.9); return (
  <Palco t={T} tremor={2} cam={{ x: 540, y: kf(T, [[a, 1010], [b(69.4), 990]]), z: kf(T, [[a, 1], [b(69.4), 1.08]]), rot: kf(T, [[a, -2], [b(69.4), 1]]) }}><Sitio T={T} /><Cerco T={T} y={930} r={520} /></Palco>); };
/** 19 · "Um… DOIS…" Três faixas de olho, faroeste. */
export const Tenso: C = ({ T }) => { const f = [b(69.4), pal(15, 5) + 0.12, pal(15, 6)]; const B: [number, string, React.ReactNode][] = [[0, '#3A4FA8', <Guarda key="g" T={T} mudo x={540} y={1500} s={2.1} semPisca expr="foco" tremor={0.5} />], [1, '#7A3FF2', <Leleco key="l" T={T} mudo x={540} y={1450} s={2.1} semPisca expr="medo" tremor={1.2} olhar={[osc(T, 1.2, 0.8), 0]} />], [2, '#C97F4A', <Padeiro key="p" T={T} mudo x={540} y={1530} s={2.1} semPisca expr="desespero" tremor={1.4} />]]; return (
  <Palco t={T} tremor={1.5} cam={{ x: 540, y: 960, z: kf(T, [[f[0], 1.04], [M0, 1.14]]) }}>
    <Camada><rect x={-200} y={-200} width={1500} height={2400} fill="#171434" />{B.map(([i, cor, el]) => { const u = kf(T, [[f[i] - 0.02, 1], [f[i] + 0.14, 0, 'out']]), y0 = 150 + i * 430; return <g key={i} transform={`translate(${u * 1300 * (i % 2 ? -1 : 1)} 0)`}><clipPath id={`fx${i}`}><path d={`M-100 ${y0 + 20} L1180 ${y0 - 20} V${y0 + 372} L-100 ${y0 + 408} Z`} /></clipPath><g clipPath={`url(#fx${i})`}><rect x={-100} y={y0 - 40} width={1300} height={480} fill={cor} /><g transform={`translate(${kf(T, [[f[0], 24], [M0, -24]]) * (i % 2 ? -1 : 1)} ${y0 - 180})`}>{el}</g></g><path d={`M-100 ${y0 + 20} L1180 ${y0 - 20} M-100 ${y0 + 408} L1180 ${y0 + 372}`} {...S} stroke="#0E0B2A" strokeWidth={18} /></g>; })}</Camada>
    <Giroflex t={T} o={0.34} /><Vinheta o={0.4} /></Palco>); };
/** 20 · A música começa do nada. Uma batida por reação: ninguém entende, ninguém discute, todos vão para o lugar. */
export const Toca: C = ({ T }) => { const k = (T - M0) / MAC, g = DANCARINOS, vai = (n: number, de: number, para: number) => kf(k, [[2.35 + n * 0.08, de], [3.1 + n * 0.08, para, 'back']]), lado = k < 1 ? 0 : k < 2 ? 0.75 : k < 2.9 ? -0.75 : 0, pu = (n: number) => -Math.sin(clamp((k - 2.35 - n * 0.08) / 0.75) * Math.PI) * 90, ex = k < 1 ? 'surpresa' : k < 2.4 ? 'confusao' : 'foco', fx = k < 2.3 ? undefined : { maoE: [-130, 190] as [number, number], maoD: [130, 190] as [number, number] }; const bt = eco(k, Math.floor(k), 2, 6) * 6; return (
  <Palco t={T} cam={{ x: 540, y: kf(k, [[0, 1000], [2.4, 1000], [3.4, 1040]]), z: kf(k, [[0, 1.16], [1, 1.12, 'out'], [2.4, 1.06], [3.4, 0.98, 'out']]), rot: lado * 2 }}>
    <Largo t={T} gente={clamp(k - 1)} /><Camada><Heli T={T} x={600} y={300} s={0.72} ang={k < 2 ? 2 : 0} luz={k < 2 ? 1 : 0.6} expr={ex} rot={lado * 8} /><Viaturas T={T} y={1180} k={k < 1 ? 1 : pisca(T)} />
      <g transform={`translate(0 ${bt})`}><Guarda T={T} mudo d={GUARDA16A} x={vai(1, 270, 384)} y={vai(1, 1420, 1310) + pu(1)} s={vai(1, 0.78, 0.68)} semPisca expr={ex} vira={lado} p={fx ?? { maoD: [110, 100], maoE: [-110, 100] }} /><Guarda T={T} mudo d={GUARDA16B} x={vai(2, 830, 700)} y={vai(2, 1420, 1310) + pu(2)} s={vai(2, 0.78, 0.68)} semPisca expr={ex} vira={-lado} p={fx ?? { maoD: [110, 100], maoE: [-110, 100] }} /><Velhinha T={T} mudo x={vai(3, 74, 118)} y={1330 + pu(3)} s={vai(3, 0.66, 0.74)} semPisca expr={ex} vira={lado} p={fx} /><Motoboy T={T} mudo x={vai(4, 1010, 968)} y={1330 + pu(4)} s={vai(4, 0.66, 0.7)} semPisca expr={ex} vira={-lado} p={fx} />
        <Guarda T={T} mudo mega={k < 1.1} x={vai(0, 540, 214)} y={vai(0, 1470, 1640) + pu(0)} s={vai(0, 0.94, 0.86)} semPisca expr={ex} vira={lado} p={k < 1.1 ? undefined : fx ?? { maoE: [-130, -10], maoD: [130, -10], cotE: -0.7, cotD: -0.7, formaE: 'aberta', formaD: 'aberta' }} />
        {k > 1.9 && <Padeiro T={T} mudo x={vai(2, 1400, 866)} y={1640 + pu(2)} s={0.86} semPisca expr={ex} vira={-lado} p={fx} />}{k > 2.3 && <Leleco T={T} mudo x={540} y={vai(1, 2500, 1690)} s={0.94} semPisca expr="foco" />}</g></Camada>
    {k < 2.4 && <Camada prof={1.2}><Leleco T={T} mudo vista="costas" x={540} y={2290 + kf(k, [[2, 0], [2.4, 700, 'in']])} s={1.3} sombra={false} p={k < 1 ? { maoE: [-236, -70], maoD: [236, -70], cotE: -0.4, cotD: -0.4, formaE: 'aberta', formaD: 'segura' } : { maoD: [40, -240], cotD: 0.9, formaD: 'aponta' }} itemD={k < 1 ? <Queijo s={0.9} /> : undefined} /></Camada>}
    <Tinta cor="#2A1F78" o={0.42 * (1 - ramp(k, 2.2, 3.2))} modo="multiply" /><Luz x={540} y={960} r={640} cor="#FFF3C0" o={0.5} /><Giroflex t={T} o={k < 1 ? 0.1 : 0.34} /><Vinheta o={0.4} /></Palco>); };
/** Luz de festa na batida: o giroflex vira pista de dança. */
const Pista: React.FC<{ T: number }> = ({ T }) => { const k = Math.floor(passo(T) + 0.02) % 4; return <><g style={{ mixBlendMode: 'screen' }} opacity={0.04 + pulsoM(T) * 0.22}><rect x={-20} y={-20} width={1120} height={1960} fill={['#FF2F6F', '#2F6BFF', '#FFB13B', '#8A3FFF'][(k + 4) % 4]} /></g><Vinheta o={0.34} /></>; };
const zb = (T: number, z: number) => z * (1 + pulsoM(T) * 0.018);
/** 21 · Passos 0 a 3: braço, braço, palma, palma. */
export const Mac1: C = ({ T }) => (
  <Palco t={T} cam={{ x: 540, y: kf(T, [[M1, 1050], [m(4), 1030]]), z: zb(T, kf(T, [[M1, 0.97], [m(4), 1.05]])) }}><Largo t={T} gente={1} /><Camada><Heli T={T} x={600} y={330} s={0.72} luz={0.6} danca /><Viaturas T={T} y={1180} k={piscaM(T)} bal={pulsoM(T)} /><Formacao T={T} /></Camada><Luz x={540} y={1000} r={720} cor="#FFF6CF" o={0.4} /><Pista T={T} /></Palco>);
/** 22 · Passos 4 e 5: o policial do megafone, seríssimo. */
export const Mac2: C = ({ T }) => (
  <Palco t={T} cam={{ x: 540, y: 960, z: zb(T, kf(T, [[m(4), 1.02], [m(6), 1.1]])), rot: -2 }}><Largo t={T} gente={1} /><Camada><Viaturas T={T} y={1180} s={1.1} dx={560} k={piscaM(T)} bal={pulsoM(T)} /><Danca T={T} {...DANCARINOS.guardaA} x={110} y={1560} s={0.9} expr="foco" /><Danca T={T} {...DANCARINOS.guardaB} x={990} y={1560} s={0.9} expr="foco" /><Danca T={T} {...DANCARINOS.guarda} x={540} y={1890} s={1.44} expr="foco" /></Camada><Luz x={540} y={900} r={560} cor="#FFF6CF" o={0.5} /><Pista T={T} /></Palco>);
/** 23 · Passos 6 e 7: mão na cabeça. A velhinha está em casa. */
export const Mac3: C = ({ T }) => (
  <Palco t={T} cam={{ x: 540, y: 980, z: zb(T, kf(T, [[m(6), 1.1], [m(8), 1.02]])), rot: 2 }}><Largo t={T} gente={1} /><Camada><Viaturas T={T} y={1180} s={1.1} dx={560} k={piscaM(T)} bal={pulsoM(T)} /><Danca T={T} {...DANCARINOS.velhinha} x={270} y={1760} s={1.3} expr="radiante" /><Danca T={T} {...DANCARINOS.motoboy} x={800} y={1790} s={1.14} expr="foco" /></Camada><Luz x={330} y={1040} r={560} cor="#FFF6CF" o={0.5} /><Pista T={T} /></Palco>);
/** 24 · Passos 8 e 9: o helicóptero e o piloto. */
export const Mac4: C = ({ T }) => (
  <Palco t={T} cam={{ x: 540, y: 960, z: zb(T, 1), rot: osc(passo(T), 0.5, 4, 0.25) }}><Largo t={T} gente={1} /><Camada><Heli T={T} x={500} y={820} s={1.5} luz={0.7} danca /></Camada><Luz x={700} y={860} r={520} cor="#FFF6CF" o={0.46} /><Pista T={T} /></Palco>);
/** 25 · Passos 10 e 11: de costas. */
export const Mac5: C = ({ T }) => (
  <Palco t={T} cam={{ x: 540, y: 1180, z: zb(T, kf(T, [[m(10), 1.16], [m(12), 1.28]])) }}><Mira T={T} policia={0}><Camada><Formacao T={T} vista="costas" /></Camada></Mira><Luz x={540} y={1230} r={520} cor="#FFF6CF" o={0.5} /><Pista T={T} /></Palco>);
/** 26 · Passo 12: o close que ninguém pediu. Três quadris muito sérios. */
export const MacQ: C = ({ T }) => (
  <Palco t={T} cam={{ x: 540, y: 1400, z: zb(T, 1.62) }}><Largo t={T} gente={1} /><Camada><Viaturas T={T} y={1180} k={piscaM(T)} bal={pulsoM(T)} /><Formacao T={T} /></Camada><Luz x={540} y={1000} r={620} o={0.5} /><Pista T={T} /></Palco>);
/** 27 · Passos 13 a 15: rebolada e pulo no "¡Ay!". */
export const Mac6: C = ({ T }) => (
  <Palco t={T} tremor={T > m(15.75) ? 14 * Math.exp(-(T - m(15.75)) * 6) : 0} cam={{ x: 540, y: kf(T, [[m(13), 1050], [m(15), 1050], [m(15.4), 1000, 'out'], [m(15.75), 1040, 'in']]), z: zb(T, kf(T, [[m(13), 1], [m(15), 1.05], [m(15.3), 0.97, 'out']])), rot: T < m(15) ? osc(passo(T), 1, 2.4, 0.25) : 0 }}><Largo t={T} gente={1} /><Camada><Heli T={T} x={600} y={330} s={0.72} luz={0.6} danca /><Viaturas T={T} y={1180} k={piscaM(T)} bal={passo(T) > 15 ? Math.sin(clamp((passo(T) - 15) / 0.72) * Math.PI) * 5 : pulsoM(T)} /><Formacao T={T} expr={T > m(14.9) ? 'radiante' : 'foco'} /></Camada><Luz x={540} y={1100} r={700} cor="#FFF6CF" o={0.4} /><Onomatopeia txt="¡AY!" x={540} y={560} t={T} t0={m(15)} dur={0.56} tam={210} rot={-6} /><Pista T={T} /></Palco>);
/** 27 · Silêncio. Tudo no lugar, como se nada. */
export const Volta: C = ({ T }) => { const a = m(16); return (
  <Palco t={T} cam={{ x: 540, y: 990, z: kf(T, [[a, 1.06], [b(96.7), 1.09]]) }}><Sitio T={T} /><Cerco T={T} y={930} r={520} /></Palco>); };
/** 28 · "Onde a gente TAVA? Ah, sim." Ajeita o quepe, ainda sem fôlego. */
export const Tava: C = ({ T }) => { const a = b(96.7), q = pal(16, 4); return (
  <Palco t={T} cam={{ x: 540, y: 960, z: kf(T, [[a, 1.1], [b(101.4), 1.2]]), rot: kf(T, [[a, 0], [b(101.4), -2]]) }}>
    <Largo t={T} /><Camada><Viaturas T={T} y={1190} /><Guarda T={T} x={540} y={1610} s={1.2} sombra expr={[[a, 'vergonha'], [pal(16, 3), 'confusao'], [q, 'calma'], [q + 0.9, 'foco']]} quepe={kf(T, [[a, 14], [a + 0.5, 14], [a + 0.9, -3, 'back'], [a + 1.05, 0]])} olhar={[T < q ? osc(T, 0.8, 0.7) : 0, 0]} p={T < a + 1.15 ? { maoD: [126, -190], cotD: -0.7, naFrente: true, formaD: 'segura', maoE: [-96, 190], sq: 1 + osc(T, 1.6, 0.02) } : T < q + 0.55 ? { maoE: [-60, 180], maoD: [60, 180], sq: 1 + osc(T, 1.6, 0.016) } : { maoD: [64, -66], cotD: 0.9, naFrente: true, formaD: 'segura', maoE: [-60, 180] }} /></Camada><Cerco T={T} y={880} /></Palco>); };
/** 29 · "LARGA O PÃO DE QUEIJO!" Dentro do megafone. */
export const Larga2: C = ({ T }) => { const a = b(101.4), q = pal(17, 4); return (
  <Palco t={T} tremor={7} cam={{ x: 540, y: 960, z: kf(T, [[a, 1], [a + 0.12, 1.2, 'out'], [q, 1.26], [q + 0.12, 1.4, 'back'], [b(104.8), 1.44]]), rot: kf(T, [[a, -8], [b(104.8), 4]]) }}>
    <Camada prof={0}><g transform="scale(1.3) translate(-120 -220)"><Raios t={T} c1="#F0483E" c2="#D8344A" cy={960} n={20} vel={0.2} /></g></Camada><Camada><Guarda T={T} mega x={440} y={1960} s={1.7} semPisca expr="furia" p={{ cabRot: osc(T, 7, 3) }} /></Camada><Luz x={480} y={860} r={560} cor="#FFF3C0" o={0.4} /><Giroflex t={T} o={0.4} /><Vinheta o={0.5} /></Palco>); };
export { COR };
