import React from 'react';
import { eco, kf, kf2, mola, osc, ramp, rand } from '../../../animations/anim';
import { Camada, Palco } from '../../../camera/Camera';
import { COR } from '../../../config/tema';
import { Confete, Foco, Onomatopeia, Poof, Raios, Tinta, Vinheta } from '../../../effects/Efeitos';
import { Estudio, QuartoD } from '../../../environments/CasaDuda';
import { Sofa } from '../../../environments/Interiores';
import { Bilhete, Botao, Claquete, Estrela, Megafone, Monstro, PAPEIS, Refletor } from '../../../props/Bilhetes';
import { Txt } from '../../../props/Festa';
import { Prancheta } from '../../../props/Fidelia';
import { Balde } from '../../../props/Ipe';
import { Cafe } from '../../../props/Sono';
import { b, fala, pal, pulso } from '../voz';
import { CaraColada } from './bloco1';
import { Equipe } from './bloco2';
import { Beto, C, danca, Diretor, Duda, OrelhaAtor, S } from './comum';
/** 27 · CORTA! */
export const Corta: C = ({ T }) => { const a = b(121.7), v = pal(24, 0), c = b(124.0); return (
  <Palco t={T} tremor={T > c ? 7 * Math.exp(-(T - c) * 10) : T > v ? 5 * Math.exp(-(T - v) * 4) : 0} cam={{ x: 540, y: 980, z: kf(T, [[a, 1.06], [v, 1.1], [v + 0.12, 1.3, 'back'], [c, 1.3], [c + 0.1, 1.22, 'back'], [b(124.7), 1.24]]), rot: kf(T, [[a, 2], [v + 0.12, -2, 'back']]) }}>
    <Estudio placa="" costas={false} /><Camada prof={0.9}><Raios t={T} c1="#4A3E86" c2="#3B3170" cx={420} cy={960} /></Camada><Foco x={440} y={1000} r={560} o={0.5} />
    <Camada><Diretor T={T} x={370} y={1730} s={1.16} vira={0.3} semPisca expr={[[0, 'surpresa'], [v - 0.05, 'raiva'], [c + 0.1, 'decepcao']]} olhar={[0.6, 0]} p={{ maoD: [175, -40], formaD: 'segura', cotD: -0.8, naFrente: true, maoE: [-150, 170], inclina: 5 }} /><Megafone x={kf(T, [[b(123.1), 660], [b(123.5), 560, 'in']])} y={kf(T, [[b(123.1), 1120], [b(123.5), 1900, 'in']])} s={1.2 + fala(T, 'g') * 0.12} rot={kf(T, [[b(123.1), -6], [b(123.5), 60]])} />
      <g transform={`translate(${kf(T, [[b(123.2), 1300], [b(123.6), 740, 'out']])} ${1240 + eco(T, c, 5, 9) * 14}) rotate(5)`}><Claquete s={0.98} ang={kf(T, [[b(123.6), 34], [c, 0, 'in']])} /></g><Onomatopeia txt="CORTA!" x={600} y={560} t={T} t0={v} dur={0.95} tam={170} /></Camada><Vinheta o={0.46} />
  </Palco>); };
/** 28 · a cola ia soltar */
export const ACola: C = ({ T }) => { const a = b(124.7), v = pal(25, 6); return (
  <Palco t={T} cam={{ x: kf(T, [[a, 500], [v, 540]]), y: 980, z: kf(T, [[a, 1.1], [v, 1.16], [v + 0.14, 1.28, 'back'], [b(128.9), 1.3]]) }}>
    <Estudio placa="" /><Foco x={520} y={1000} r={560} o={0.48} />
    <Camada><Beto T={T} x={430} y={1720} s={1.16} vira={0.4} expr={[[0, 'raiva'], [v, 'decepcao']]} olhar={kf2(T, [[a, [0.9, 0]], [v, [0.8, 0.2]]])} p={{ maoD: [225, -30], formaD: 'segura', cotD: -0.6, naFrente: true, maoE: [-90, 60], formaE: 'punho', cotE: 0.8, cabRot: osc(T, 1.4, 4) }} /><g transform={`translate(740 1010) rotate(${osc(T, 2.4, 9) + eco(T, v, 3, 4) * 30})`}><CaraColada T={0} id="colacaiu" expr="radiante" /></g>
      <Diretor T={T} x={1010} y={1790} s={0.98} vira={-0.5} expr="decepcao" olhar={[-0.9, 0]} p={{ maoE: [-110, 150], maoD: [40, -60], cotD: 0.9, naFrente: true }} /></Camada><Vinheta o={0.46} />
  </Palco>); };
/** 29 · foi a senhora que contratou a gente */
export const Contrato: C = ({ T }) => { const a = b(128.9), d = pal(26, 1), v = pal(26, 6), w = b(134.6), as = ramp(T, w, w + 0.5, 'lin'), perto = ramp(T, v - 0.1, v + 0.3, 'io'); return (
  <Palco t={T} cam={{ x: kf(T, [[a, 540], [v - 0.1, 560], [v + 0.3, 660, 'io']]), y: kf(T, [[a, 980], [v - 0.1, 980], [v + 0.3, 1090, 'io']]), z: kf(T, [[a, 1.06], [d, 1.12], [v - 0.1, 1.16], [v + 0.3, 1.62, 'io'], [w, 1.68], [b(136.2), 1.86]]), rot: kf(T, [[a, -1], [v + 0.3, 2, 'io']]) }}>
    <Estudio placa="" costas={false} /><Foco x={600} y={1040} r={540} o={0.5} />
    <Camada><Diretor T={T} x={390} y={1730} s={1.14} vira={0.3} expr={[[0, 'vergonha'], [v, 'medo']]} olhar={[0.8, 0]} p={{ maoD: [180, 20], formaD: 'segura', cotD: 0.4, naFrente: true, maoE: [-60, 90], cotE: 0.8, cabRot: 6 }} />
      <Prancheta x={690} y={1130} s={1.7} rot={5} w={230} h={290}><Txt y={-74} tam={30}>CONTRATO</Txt><Txt y={-44} tam={16} peso={800}>UM MISTÉRIO POR DIA</Txt>{[0, 1, 2].map((i) => <path key={i} d={`M-80 ${-14 + i * 24} H${80 - i * 18}`} stroke={COR.linha} strokeOpacity={0.35} strokeWidth={7} strokeLinecap="round" />)}<path d="M-80 104 H80" {...S} strokeWidth={4} /><clipPath id="assina"><rect x={-110} y={40} width={220 * (T < w ? 0 : as)} height={80} /></clipPath><g clipPath="url(#assina)"><Txt y={94} tam={42} cor="#2F5BEA" rot={-6}>Duda ♥</Txt></g></Prancheta>
      {perto < 0.5 && <Duda T={T} vista="costas" x={1020} y={1980} s={1.1} p={{ maoE: [-130, 160], maoD: [130, 160], cabRot: -4 }} />}</Camada><Vinheta o={0.48} />
  </Palco>); };
const SalaD: React.FC = () => <Camada prof={0.85}><rect x={-900} y={-900} width={2900} height={2220} fill="#7D5BC9" />{Array.from({ length: 24 }, (_, i) => <path key={i} d={`M${-900 + i * 124} -900 V1130`} stroke="#8663D2" strokeWidth={46} />)}<rect x={-900} y={1120} width={2900} height={190} fill="#4E3496" {...S} /><rect x={-900} y={1300} width={2900} height={1500} fill="#C98F63" {...S} /></Camada>;
const LIVROS = ['QUEM FOI?', 'O CASO 9', 'A PORTA', 'SUMIU!', 'PISTA 3', 'O VIZINHO', 'MEIA-NOITE'];
/** 30 · eu amo história de mistério */
export const AmoMisterio: C = ({ T }) => { const a = b(136.2), v = pal(27, 1), m = pal(27, 4); return (
  <Palco t={T} cam={{ x: 540, y: 1010, z: kf(T, [[a, 1.0], [v, 1.04], [v + 0.14, 1.14, 'back'], [m, 1.14], [m + 0.14, 1.24, 'back'], [b(140.2), 1.26]]), rot: kf(T, [[a, 1.5], [b(140.2), -1.5]]) }}>
    <SalaD /><Foco x={540} y={1060} r={560} o={0.5} />
    <Camada><Sofa x={540} y={1610} s={1.05} />{[0, 1].map((k) => LIVROS.map((l, i) => { const t0 = a + 0.05 + i * 0.09 + k * 0.05; return T > t0 ? <g key={`${k}${i}`} transform={`translate(${k ? 945 : 130} ${1690 - i * 62 - (1 - mola(T, t0, 3, 10)) * 260}) rotate(${rand(i + k * 9) * 8 - 4})`}><rect x={-150} y={-54} width={300} height={56} rx={8} fill={PAPEIS[(i + k) % 5]} {...S} /><Txt y={-12} tam={34}>{LIVROS[(i + k * 3) % 7]}</Txt></g> : null; }))}
      <Duda T={T} x={540} y={1700} s={1.16} expr={[[0, 'feliz'], [v, 'radiante']]} olhar={[0, 0]} p={{ ...danca(T), maoE: [-70, 40], maoD: [70, 40], cotE: 0.8, cotD: 0.8, naFrente: true, formaE: 'segura', formaD: 'segura' }} /><g transform={`translate(540 ${1270 - pulso(T) * 12}) rotate(${osc(T, 0.98, 3)})`}><rect x={-120} y={-86} width={240} height={172} rx={12} fill="#F0483E" {...S} strokeWidth={9} /><path d="M0 -86 V86" {...S} /><Txt y={26} tam={84} cor="#FFD93B">?</Txt></g></Camada><Vinheta o={0.44} />
  </Palco>); };
/** 31 · sempre descubro o final */
export const OFinal: C = ({ T }) => { const a = b(140.2), v = pal(28, 6), d = pal(28, 4); return (
  <Palco t={T} cam={{ x: 540, y: 1000, z: kf(T, [[a, 1.02], [d, 1.06], [d + 0.14, 1.12, 'back'], [v, 1.14], [v + 0.14, 1.26, 'back'], [b(145.2), 1.28]]) }}>
    <SalaD /><Tinta cor="#1A0B45" o={0.35} modo="multiply" /><Foco x={680} y={860} r={520} cor="#BDEBFF" o={0.6} />
    <Camada><g transform="translate(710 830) scale(.9)"><rect x={-310} y={-250} width={620} height={440} rx={34} fill="#2A2044" {...S} strokeWidth={11} /><rect x={-276} y={-218} width={552} height={376} rx={18} fill={T > v ? '#FFB199' : '#8FD8F7'} {...S} />{T > d ? <><Txt y={-60} tam={64} cor="#fff" borda={COR.linha}>FOI O</Txt><Txt y={24} tam={82} cor="#FFD93B" borda={COR.linha}>MORDOMO</Txt></> : <Txt y={30} tam={190} cor="#fff" borda={COR.linha}>?</Txt>}{T > v && <Txt y={116} tam={46} cor="#fff" borda={COR.linha}>EU DISSE.</Txt>}<path d="M-120 190 L-160 260 M120 190 L160 260" {...S} strokeWidth={26} /></g>
      <Duda T={T} x={270} y={1740} s={1.16} vira={T > v ? 0 : 0.4} expr={[[0, 'desconfianca'], [d, 'orgulho'], [v, 'decepcao']]} olhar={T > v ? [0, 0] : [0.8, -0.5]} p={{ maoD: T > d && T < v ? [190, -160] : [100, 110], formaD: T > d && T < v ? 'aponta' : 'relax', rotD: T > d && T < v ? -40 : undefined, cotD: -0.7, naFrente: true, maoE: [-100, 110], cabRot: T > v ? 8 : -3 }} /><Balde x={300} y={1520} s={1.1} rot={-6} /></Camada><Vinheta o={0.48} />
  </Palco>); };
/** Mão espalmada vista de cima, descendo no botão. Palma em (0,0). */
const Palma: React.FC<{ x: number; y: number; s?: number; rot?: number }> = ({ x, y, s = 1, rot = 0 }) => <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}><path d="M-70 -60 L-60 -820 H80 L84 -60 Z" fill="#6FD0C0" {...S} strokeWidth={9} /><rect x={-84} y={-110} width={178} height={58} rx={16} fill="#fff" {...S} strokeWidth={8} /><path d="M-86 -56 Q-150 -20 -168 40 Q-172 72 -140 66 Q-116 40 -96 30 Q-110 80 -96 112 Q-76 132 -60 108 L-52 60 Q-52 116 -34 134 Q-10 144 -2 116 L0 62 Q10 116 30 130 Q54 134 56 106 L50 54 Q66 96 86 104 Q108 100 104 72 Q100 -20 92 -56 Z" fill="#F6CBA4" {...S} strokeWidth={9} /></g>;
/** 32 · então eu pago pra esquecer */
export const Esquecer: C = ({ T }) => { const a = b(145.2), pg = pal(29, 2), v = pal(29, 4), h = b(148.75), ap = kf(T, [[h - 0.05, 0], [h + 0.02, 1], [h + 0.3, 0.6]]); return (
  <Palco t={T} tremor={T > h ? 14 * Math.exp(-(T - h) * 7) : 0} cam={{ x: 540, y: 960, z: kf(T, [[a, 1.0], [v, 1.08], [v + 0.14, 1.18, 'back'], [h, 1.24], [h + 0.2, 1.5, 'in']]) }}>
    <Estudio placa="" costas={false} /><Camada prof={0.9}><Raios t={T} c1="#D8203A" c2="#B81830" cx={540} cy={1000} /></Camada><Foco x={540} y={980} r={560} o={0.5} />
    <Camada><Botao x={540} y={1080} s={1.5} aperta={ap} brilho={0.5 + osc(T, 0.98, 0.4)} />{T > v - 0.06 && <g transform={`translate(540 ${420}) rotate(-3) scale(${mola(T, v - 0.06, 3.2, 9)})`}><rect x={-330} y={-86} width={660} height={172} rx={30} fill="#FFFDF6" {...S} strokeWidth={13} /><Txt y={36} tam={104} cor="#D8203A">ESQUECER</Txt></g>}
      {T < v && Array.from({ length: 6 }, (_, i) => { const t0 = pg + i * 0.05; return T > t0 ? <g key={i} transform={`translate(${300 + i * 95} ${500 + ((T - t0) * 1500) * (0.35 + rand(i) * 0.2)}) rotate(${(T - t0) * 260 + i * 40})`}><rect x={-66} y={-34} width={132} height={68} rx={8} fill="#8FD08A" {...S} strokeWidth={6} /><Txt y={14} tam={36}>$</Txt></g> : null; })}
      <Palma x={kf(T, [[v, 1500], [v + 0.25, 780, 'out'], [h - 0.12, 800], [h, 580, 'in']])} y={kf(T, [[v, 300], [v + 0.25, 800, 'out'], [h - 0.12, 770], [h, 1020, 'in'], [h + 0.3, 1010]])} s={1.3} rot={48} /></Camada><Vinheta o={0.46} />{T > h && <rect width={1080} height={1920} fill="#FFFDF2" opacity={ramp(T, h + 0.02, h + 0.22, 'in')} />}
  </Palco>); };
const DIAS: { t: string; f: string; f2: string; e: 'desespero' | 'susto' | 'surpresa' | 'medo' }[] = [{ t: 'DIA 48', f: '#3B2A5E', f2: '#4B3874', e: 'desespero' }, { t: 'DIA 97', f: '#1D4A3A', f2: '#265C49', e: 'susto' }, { t: 'DIA 131', f: '#7A2338', f2: '#8D2C44', e: 'surpresa' }, { t: 'DIA 180', f: '#20406E', f2: '#294E84', e: 'medo' }];
/** 33 · um mistério por batida, e o rosto dela na "primeira vez" */
export const DeNovo: C = ({ T }) => { const a = b(149.2), v = pal(30, 9), D = b(1.25), i = Math.min(3, Math.floor((T - a) / D)), t0 = a + i * D, q = DIAS[i]; if (T < v - 0.08) return (
  <Palco t={T} tremor={7 * Math.exp(-(T - t0) * 7)} cam={{ x: 540, y: 980, z: kf(T, [[t0, 1.24], [t0 + 0.16, 1.04, 'out'], [t0 + D, 1.1]]), rot: i % 2 ? 3 : -3 }}>
    <Camada prof={0.85}><rect x={-900} y={-900} width={2900} height={3800} fill={q.f} />{Array.from({ length: 24 }, (_, k) => <path key={k} d={`M${-900 + k * 124} -900 V2900`} stroke={q.f2} strokeWidth={46} />)}</Camada><Foco x={400} y={1020} r={520} o={0.5} />
    <Camada>{i === 0 && <g><path d="M560 1700 V760 Q560 560 760 560 Q960 560 960 760 V1700 l-66 -46 l-66 46 l-68 -46 l-66 46 l-68 -46 Z" fill="#fff" {...S} strokeWidth={11} /><ellipse cx={690} cy={800} rx={34} ry={52} fill={COR.linha} /><ellipse cx={830} cy={800} rx={34} ry={52} fill={COR.linha} /><ellipse cx={760} cy={920} rx={40} ry={56} fill={COR.linha} /></g>}{i === 1 && <Beto T={T} x={770} y={1720} s={1.12} expr="maldade" olhar={[-0.7, 0]} sombra={false} p={{ maoE: [-190, -120], maoD: [190, -120], formaE: 'aberta', formaD: 'aberta', cotE: -0.9, cotD: -0.9, naFrente: true }} peito={<path d="M-150 -170 L0 -40 L150 -170 L230 260 H-230 Z" fill="#8A1F2B" {...S} />} chapeu={<path d="M-26 100 l10 42 l12 -38 M8 104 l12 38 l10 -42" fill="#fff" {...S} strokeWidth={5} />} />}{i === 2 && <Monstro T={T} x={780} y={1720} s={1.15} boca={0.8} bracos={1} />}{i === 3 && <OrelhaAtor T={T} x={770} y={1700} s={1.4} expr="sapeca" olhar={[-0.6, 0]} acess={<path d="M-104 -70 Q0 -30 104 -70 L112 -20 Q0 24 -112 -20 Z" fill="#2A2044" {...S} />} />}
      <Duda T={T} x={300} y={1760} s={1.16} vira={0.3} semPisca expr={q.e} olhar={[0.9, -0.1]} tremor={3} p={i % 2 ? { maoE: [-160, -150], maoD: [150, -170], formaE: 'aberta', formaD: 'aberta', cotE: -0.9, cotD: -0.9, naFrente: true, inclina: -6 } : { maoE: [-50, -10], maoD: [50, -10], cotE: 0.9, cotD: 0.9, naFrente: true, inclina: -8 }} /><g transform={`translate(540 470) rotate(-4) scale(${mola(T, t0, 3.4, 10)})`}><rect x={-230} y={-74} width={460} height={148} rx={28} fill="#FFD93B" {...S} strokeWidth={11} /><Txt y={32} tam={92}>{q.t}</Txt></g></Camada><Vinheta o={0.5} />
  </Palco>); return (
  <Palco t={T} cam={{ x: 540, y: kf(T, [[v, 1000], [b(157.7), 960]]), z: kf(T, [[v - 0.08, 1.3], [v + 0.1, 1.6, 'back'], [b(157.7), 1.78]]) }}>
    <Estudio placa="" costas={false} /><Camada prof={0.9}><Raios t={T} c1="#FF9EC4" c2="#FFB9D4" cx={540} cy={960} /></Camada><Foco x={540} y={980} r={460} o={0.55} /><Camada><Duda T={T} x={540} y={1650} s={1.2} expr="radiante" olhar={[0, -0.2]} brilhoOlhos={1} p={{ maoE: [-60, 60], maoD: [60, 60], cotE: 0.9, cotD: 0.9, naFrente: true, sq: 1 - pulso(T) * 0.03 }} /></Camada><Vinheta o={0.44} />
  </Palco>); };
const Placar: React.FC<{ T: number; t0: number }> = ({ T, t0 }) => <g><rect x={-446} y={-126} width={892} height={252} rx={56} fill="#FFD93B" {...S} strokeWidth={10} /><rect x={-430} y={-110} width={860} height={220} rx={44} fill="#2A2044" {...S} strokeWidth={12} />{[0, 1, 2, 3, 4].map((i) => { const x = t0 + i * 0.085, m = T > x ? mola(T, x, 3.4, 9) : 0; return <g key={i}><Estrela x={-332 + i * 166} y={6} s={0.92} cor="#5C5487" />{m > 0 && <Estrela x={-332 + i * 166} y={6} s={0.96 * m} />}</g>; })}</g>;
/** 34 · quantas estrelas? */
export const Estrelas: C = ({ T }) => { const a = b(157.7), v = pal(31, 3); return (
  <Palco t={T} cam={{ x: 540, y: 1000, z: kf(T, [[a, 1.0], [v, 1.06], [v + 0.14, 1.16, 'back'], [b(161.2), 1.2]]) }}>
    <Estudio placa="" /><Foco x={540} y={1020} r={620} o={0.45} />
    <Camada prof={0.97}><Equipe T={T} modo="tenso" semDir /></Camada><Camada><g transform={`translate(540 ${430 + osc(T, 0.5, 6)}) scale(${0.92 * mola(T, a + 0.05, 3, 9)})`}><Placar T={T} t0={1e6} /></g><Diretor T={T} x={330} y={1790} s={1.14} expr={[[0, 'medo'], [v, 'feliz']]} olhar={[0, 0]} p={{ maoE: [-54, 10], maoD: [54, 10], cotE: 0.9, cotD: 0.9, naFrente: true, inclina: 4, cabRot: 6 }} /></Camada><Vinheta o={0.46} />
  </Palco>); };
/** 35 · cinco! Amanhã eu quero mais susto! */
export const Cinco: C = ({ T }) => { const a = b(161.2), v = pal(32, 0), am = pal(32, 1), s = pal(32, 5), pula = T < am ? Math.abs(osc(T - v, 1.9, 60)) : 0; return (
  <Palco t={T} tremor={T > s ? 9 * Math.exp(-(T - s) * 4) : 0} cam={{ x: 540, y: 1000, z: kf(T, [[a, 1.0], [v + 0.12, 1.12, 'back'], [am, 1.08], [s, 1.12], [s + 0.14, 1.26, 'back'], [b(167.7), 1.28]]), rot: kf(T, [[a, -1.5], [s, 1], [s + 0.14, -2, 'back']]) }}>
    <Estudio placa="" costas={false} /><Camada prof={0.9}><Raios t={T} c1="#5B4BA6" c2="#4A3C8E" cx={540} cy={980} /></Camada><Foco x={540} y={1040} r={600} o={0.48} />
    <Camada><g transform="translate(540 430) scale(.95)"><Placar T={T} t0={v} /></g>{T < s && <Diretor T={T} x={930} y={1780} s={0.98} vira={-0.4} expr="radiante" olhar={[-0.7, 0]} p={{ maoE: [-60, 0], maoD: [60, 0], cotE: 0.9, cotD: 0.9, naFrente: true, quadril: pulso(T) * 14 }} />}{T >= s && <Monstro T={T} x={800} y={1760 + (1 - mola(T, s, 3, 8)) * 700} s={1.2} boca={0.9} bracos={1} />}
      <Duda T={T} x={400} y={1740 - pula} s={1.16} vira={T > s ? -0.3 : 0} semPisca expr={[[0, 'radiante'], [am, 'maldade'], [s + 0.05, 'desespero'], [s + 0.75, 'radiante']]} olhar={T > s && T < s + 0.75 ? [0.9, -0.3] : [0, 0]} p={T < am ? { maoE: [-170, -190], maoD: [170, -190], formaE: 'aberta', formaD: 'aberta', cotE: -0.9, cotD: -0.9, naFrente: true } : T < s ? { maoE: [-110, 110], maoD: [160, -90], formaD: 'aponta', rotD: -80, cotD: -0.9, naFrente: true } : { maoE: [-170, -140], maoD: [130, -160], formaE: 'aberta', formaD: 'aberta', cotE: -0.9, cotD: -0.9, naFrente: true, inclina: -8 }} /></Camada><Confete t={T} t0={v} n={36} /><Vinheta o={0.42} />
  </Palco>); };
/** 36 · o Orelha no intervalo */
export const Emprego: C = ({ T }) => { const a = b(167.7), v = pal(33, 6); return (
  <Palco t={T} cam={{ x: 540, y: 1020, z: kf(T, [[a, 1.1], [v, 1.16], [v + 0.14, 1.22, 'back'], [b(173.5), 1.25]]) }}>
    <Estudio placa="" /><Foco x={540} y={1080} r={540} o={0.55} />
    <Camada><Refletor x={110} y={560} s={0.9} alt={1080} lado={1} /><path d="M300 1610 L360 1250 H720 L780 1610 M330 1450 H750" fill="none" {...S} strokeWidth={34} /><rect x={330} y={1220} width={420} height={60} rx={12} fill="#F0483E" {...S} strokeWidth={9} /><OrelhaAtor T={T} x={540} y={1250} s={1.26} vista="sentado" expr={[[0, 'desconfiado'], [v, 'satisfeito'], [v + 0.7, 'desconfiado']]} olhar={kf2(T, [[a, [0.7, 0.2]], [v, [0, 0], 'out']])} rabo={0.6} cabRot={osc(T, 0.4, 4)} fala={0} />
      <Cafe x={870} y={1270} s={1.2} /><path d="M790 1270 H960 V1620" fill="none" {...S} strokeWidth={24} />{['MÉDIUM', 'HERÓI', 'CHEFE', 'JUIZ', 'NOIVO'].map((x, i) => { const t0 = pal(33, 4) + i * 0.09; return T > t0 ? <g key={x} transform={`translate(${[255, 830, 250, 835, 330][i]} ${[690, 640, 880, 860, 520][i]}) rotate(${rand(i) * 22 - 11}) scale(${mola(T, t0, 3.2, 9) * 0.95})`}><rect x={-118} y={-54} width={236} height={108} rx={16} fill="#fff" {...S} /><rect x={-112} y={-48} width={224} height={26} rx={8} fill={PAPEIS[i]} /><Txt y={34} tam={46}>{x}</Txt></g> : null; })}</Camada><Vinheta o={0.48} />
  </Palco>); };
/** 37 · "e você também já viu esse vídeo": cola um bilhete na lente */
export const JaViu: C = ({ T }) => { const a = b(173.5), e = pal(34, 1), v = pal(34, 7), c = ramp(T, v - 0.12, v + 0.12, 'in'); return (
  <Palco t={T} cam={{ x: 540, y: 1000, z: kf(T, [[a, 1.0], [e, 1.06], [e + 0.2, 1.3, 'back'], [v, 1.38], [b(179.6), 1.42]]) }}>
    <QuartoD /><Tinta cor="#1A0B45" o={0.3} modo="multiply" /><Foco x={540} y={1000} r={540} o={0.52} />
    <Camada><Botao x={920} y={1500} s={0.62} tampa={1} brilho={0.5 + osc(T, 0.98, 0.4)} /><Duda T={T} x={470} y={1740} s={1.18} voz="nv" vira={kf(T, [[a, 0.7], [e, 0.7], [e + 0.16, 0, 'back']])} semPisca={T > e} expr={[[0, 'feliz'], [pal(34, 0), 'surpresa'], [e, 'maldade']]} olhar={kf2(T, [[a, [0.9, 0.3]], [e, [0.9, 0.3]], [e + 0.14, [0, 0], 'out']])} p={{ maoD: T > v - 0.4 ? [kf(T, [[v - 0.4, 150], [v, 60, 'in']]), kf(T, [[v - 0.4, 90], [v, -60, 'in']])] : [170, 110], formaD: 'segura', cotD: 0.6, naFrente: true, maoE: [-120, 160], cabRot: T > e ? -6 : 3 }} /></Camada>
    <Camada prof={0}><g transform={`translate(${540 + (1 - c) * 120} ${860 + (1 - c) * 500}) rotate(${-5 + (1 - c) * 20}) scale(${T < v - 0.4 ? 0 : 0.5 + c * 2.6})`}><Bilhete l={['VOCÊ', 'JÁ VIU', 'ISSO']} tam={52} /></g></Camada><Vinheta o={0.48} />
  </Palco>); };
/** 38 · "só não lembra" */
export const SoNaoLembra: C = ({ T }) => { const a = b(179.6), v = pal(35, 2), h = b(182.75), ap = kf(T, [[h - 0.05, 0], [h + 0.02, 1]]); return (
  <Palco t={T} tremor={T > h ? 12 * Math.exp(-(T - h) * 7) : 0} cam={{ x: 540, y: 1000, z: kf(T, [[a, 1.16], [v, 1.22], [v + 0.14, 1.34, 'back'], [h, 1.38], [h + 0.5, 1.7, 'in']]) }}>
    <QuartoD /><Tinta cor="#1A0B45" o={0.36} modo="multiply" /><Foco x={540} y={1020} r={520} cor="#FFC9B0" o={0.58} />
    <Camada><Duda T={T} x={540} y={1700} s={1.2} voz="nv" semPisca expr={[[0, 'maldade'], [h, 'radiante']]} olhar={[0, 0]} p={{ maoD: kf2(T, [[a, [195, 0]], [h - 0.12, [200, -60]], [h, [60, 180], 'in']]), formaD: 'aberta', cotD: -0.5, maoE: [-90, 210], naFrente: true, cabRot: kf(T, [[a, -4], [v, 6]]) }} /><Botao x={540} y={1470} s={0.92} aperta={ap} brilho={0.6 + osc(T, 0.98, 0.4)} />{T > h - 0.02 && <g><path d="M648 1262 Q790 1370 590 1452" fill="none" {...S} strokeWidth={80} /><path d="M648 1262 Q790 1370 590 1452" fill="none" stroke="#6FD0C0" strokeWidth={62} strokeLinecap="round" />{[-60, -30, 0].map((x) => <path key={x} d={`M${560 + x * 0.3} 1462 l${-50 + x * 0.1} ${18 - x * 0.6}`} {...S} strokeWidth={38} />)}{[-60, -30, 0].map((x) => <path key={`c${x}`} d={`M${560 + x * 0.3} 1462 l${-50 + x * 0.1} ${18 - x * 0.6}`} stroke="#F6CBA4" strokeWidth={25} strokeLinecap="round" />)}<circle cx={566} cy={1458} r={42} fill="#F6CBA4" {...S} /></g>}<Poof x={540} y={1400} p={(T - h) / 0.5} s={1} /></Camada><Vinheta o={0.5} />{T > h && <rect width={1080} height={1920} fill="#FFFDF2" opacity={ramp(T, h + 0.12, h + 0.62, 'in')} />}
  </Palco>); };
