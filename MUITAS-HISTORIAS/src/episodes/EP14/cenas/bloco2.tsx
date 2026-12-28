import React from 'react';
import { eco, kf, mola, osc, ramp, rand } from '../../../animations/anim';
import { Camada, Palco } from '../../../camera/Camera';
import { COR } from '../../../config/tema';
import { Foco, LinhasVel, Raios, Tinta, Vinheta } from '../../../effects/Efeitos';
import { Apto, Corredor, EraDoGelo, PORTA, Sofa14 } from '../../../environments/Portas';
import { Dedo } from '../../../props/Garantia';
import { Aranha, Flor, Floco, Mamute, MicroOndas, Nota, Painel } from '../../../props/MicroOndas';
import { b, pal } from '../voz';
import { Amanha, C, danca, Gil, GilSentado, Noivo, Pai, S, some, VelhoSentado } from './comum';
/** 13 · "Só uma FRESTA!" O montinho. */
export const Fresta: C = ({ T }) => { const a = b(45.2), v = pal(11, 2), k = osc(T, 5, 1); return (
  <Palco t={T} tremor={T > v ? 8 : 4} cam={{ x: kf(T, [[a, 600], [v, 540], [b(49.4), 500]]), y: kf(T, [[a, 1290], [b(49.4), 1310]]), z: kf(T, [[a, 1.02], [v, 1.08], [v + 0.12, 1.2, 'back'], [b(49.4), 1.26]]), rot: kf(T, [[a, 2], [v, -2], [b(49.4), -4]]) }}>
    <Apto t={T} dx={170} micro={false} cal={false} quadro={false} toca={0.7} porta={{ sombra: 0 }} /><Tinta cor="#2B2A7A" o={0.26} modo="multiply" /><Foco x={400} y={1180} r={600} cor="#FFF3C9" o={0.66} />
    <Camada prof={0.97}><VelhoSentado T={T} x={930} y={1560} s={0.86} vira={-0.35} expr="calma" olhar={[-0.8, 0.3]} p={{ maoE: [-44, 150], maoD: [44, 130], cotE: 0.9, cotD: 0.9, formaD: 'segura' }} itemD={<Flor s={0.9} />} /></Camada>
    <Camada><Gil T={T} x={960} y={1745} s={1.24} rot={-84} vira={0.2} semPisca expr={[[0, 'esforco'], [v, 'desespero']]} olhar={[0.2, -0.8]} sombra={false} p={{ maoE: [-120, -130 + k * 12], maoD: [96, -168 + k * -14], cotE: -0.6, cotD: 0.4, formaE: 'punho', formaD: 'aberta', naFrente: true, cabRot: 66 }} />
      <Amanha T={T} nada x={1010} y={1560 + k * 6} s={1.02} rot={-72 + k * 2} vira={-0.2} semPisca expr="furia" sombra={false} p={{ maoE: [-120, 120], cotE: 0.4, formaE: 'punho', cabRot: 52 }} /><Noivo T={T} x={1030} y={1400 - k * 6} s={0.98} rot={-66 - k * 2} semPisca expr="esforco" sombra={false} p={{ maoE: [-130, 90], maoD: [120, 60], cotE: 0.4, formaE: 'punho', formaD: 'punho', cabRot: 48 }} /><Pai T={T} x={960} y={1210 + k * 8} s={0.92} rot={-58 + k * 2} semPisca expr="dormindo" sombra={false} p={{ maoE: [-130, 150], maoD: [110, 160], cabRot: 40 }} /></Camada>
    <Camada prof={0}><LinhasVel t={T} o={0.18} n={9} /></Camada><Vinheta o={0.5} />
  </Palco>); };
/** 14 · "Por isso, eu me ESCUTEI." Senta de costas para a porta. */
export const Escutei: C = ({ T }) => { const a = b(49.4), v = pal(12, 4); return (
  <Palco t={T} cam={{ x: 540, y: kf(T, [[a, 1000], [b(53), 1030]]), z: kf(T, [[a, 1.0], [b(53), 1.22, 'lin']]) }}>
    <Apto t={T} dx={540} micro={false} cal={false} quadro={false} bell={false} porta={{ sombra: 0 }} /><Tinta cor="#1E2A7A" o={0.44} modo="multiply" /><Foco x={540} y={1130} r={520} cor="#FFE2A8" o={0.62} />
    <Camada><g transform="translate(0 0)"><GilSentado T={T} x={540} y={1690} s={1.36} expr={[[0, 'triste'], [v, 'decepcao']]} olhar={[0, 0.4]} p={{ maoE: [-70, 176], maoD: [70, 176], cotE: 0.9, cotD: 0.9, inclina: 2, cabRot: kf(T, [[a, 0], [v, 0], [v + 0.4, 9]]), cabY: kf(T, [[v, 0], [v + 0.4, 12]]) }} /></g></Camada>
    <Camada prof={1.25}>{[['x', -60, 1], ['y', 1140, -1]].map(([k, x]) => k === 'x' ? <Amanha key="ax" T={T} nada x={x as number} y={2140} s={1.4} vira={0.5} semPisca expr="orgulho" olhar={[0.7, 0.3]} p={{ maoE: [-90, 180] }} /> : <Noivo key="ay" T={T} x={x as number} y={2140} s={1.4} vira={-0.5} semPisca expr="orgulho" olhar={[-0.7, 0.3]} />)}</Camada><Vinheta o={0.58} />
  </Palco>); };
/** 15 · "E não ABRI." Pela fresta de baixo, a sombra dos pés dá meia-volta. */
export const Fenda: C = ({ T }) => { const a = b(53), vai = b(54.6), d = Math.max(0, T - vai), passo = Math.floor(d / 0.27), px = 470 + Math.min(8, passo) * 92; return (
  <Palco t={T} cam={{ x: kf(T, [[a, 520], [vai, 540], [b(56.6), 620]]), y: 1000, z: kf(T, [[a, 1.0], [b(56.6), 1.12, 'lin']]) }}>
    <Camada><rect x={-900} y={-900} width={2900} height={1860} fill={PORTA} /><path d="M-200 -400 H1300 V700 H-200 Z" fill={COR.linha} fillOpacity={0.09} {...S} strokeWidth={13} /><rect x={-900} y={960} width={2900} height={212} fill="#FFF6CF" /><path d="M-900 960 H2000" {...S} strokeWidth={15} />
      {px < 1300 && [0, 1].map((i) => <g key={i} transform={`translate(${px + i * 230 + ((passo + i) % 2 ? 40 : 0)} ${1172 - ((passo + i) % 2 && T > vai ? 26 : 0)}) scale(1.75)`}><path d="M-62 0 V-44 Q-58 -92 -10 -92 H40 V-60 Q96 -52 96 0 Z" fill="#F0483E" {...S} strokeWidth={10} transform={T < vai ? 'scale(-.86 .86)' : 'scale(1 .86)'} /><path d="M-30 -86 V-119 H34 V-86 Z" fill="#7A3FF2" {...S} strokeWidth={10} /></g>)}
      <rect x={-900} y={1172} width={2900} height={1500} fill="#C98E5E" /><path d="M-900 1172 H2000" {...S} strokeWidth={12} /><path d="M-100 1172 L-420 2400 M200 1172 L40 2400 M540 1172 V2400 M880 1172 L1040 2400 M1180 1172 L1500 2400" stroke={COR.linha} strokeOpacity={0.2} strokeWidth={9} /><path d={`M-900 1172 H2000 L2300 1500 H-1200 Z`} fill="#FFF6CF" opacity={0.42} />{px < 1300 && [0, 1].map((i) => <path key={i} d={`M${px + i * 230 - 60} 1176 h170 l${70 + i * 30} 300 h-220 Z`} fill={COR.linha} opacity={0.35} />)}
    </Camada><Tinta cor="#1E2A7A" o={0.3} modo="multiply" /><Foco x={540} y={1130} r={520} cor="#FFF3C9" o={0.6} /><Vinheta o={0.6} />
  </Palco>); };
/** 16 · "Meu braço SAROU!" A assinatura some primeiro. */
export const Sarou: C = ({ T }) => { const a = b(56.6), v = pal(13, 2), q = T > v; return (
  <Palco t={T} tremor={q ? 12 * Math.exp(-(T - v) * 5) : 0} cam={{ x: 540, y: kf(T, [[a, 1040], [v, 1040], [v + 0.12, 960, 'back']]), z: kf(T, [[a, 1.16], [v - 0.05, 1.26], [v + 0.12, 1.02, 'out'], [b(59.3), 1.1]]) }}>
    {q ? <Camada prof={0}><g transform="translate(540 960) scale(1.2) translate(-540 -960)"><Raios t={T} c1="#FFC933" c2="#FFD766" cx={540} cy={1000} centro="#FFF6CF" /></g></Camada> : <Apto t={T} porta={false} micro={false} cal={false} quadro={false} />}{!q && <Foco x={540} y={1000} r={520} o={0.6} />}
    <Camada><Amanha T={T} x={540} y={1880} s={1.52} semPisca gesso={q ? 0 : 1} nome={1 - ramp(T, a + 0.1, a + 0.35)} racha={ramp(T, a + 0.3, v)} expr={[[0, 'confusao'], [v, 'radiante']]} olhar={[0.3, 0.7]} p={{ maoE: q ? [-180, -120 + osc(T, 3, 20)] : [-120, 170], maoD: [170, -150 + osc(T, 5, 26)], cotE: q ? -0.9 : 0.9, cotD: -0.8, formaE: 'punho', formaD: 'aberta', naFrente: true, sq: 1 + eco(T, v, 4, 6) * 0.1 }} />{q && Array.from({ length: 8 }, (_, i) => { const u = T - v, an = rand(i) * 6.28; return <path key={i} d="M-34 -20 L10 -34 L36 -6 L18 28 L-26 22 Z" transform={`translate(${640 + Math.cos(an) * u * 760} ${1300 - u * 700 * rand(i + 4) + u * u * 1500}) rotate(${u * 500 * (rand(i + 2) - 0.5)}) scale(${0.8 + rand(i) * 0.7})`} fill="#FFFDF6" {...S} />; })}</Camada><Vinheta o={0.36} />
  </Palco>); };
/** 17 · "Meu dinheiro VOLTOU!" Chove nota; o convite some do bolso. */
export const Voltou: C = ({ T }) => { const a = b(59.3), v = pal(14, 2), d = danca(T, 0.2, 1.6); return (
  <Palco t={T} cam={{ x: 540, y: kf(T, [[a, 1000], [b(62.6), 950]]), z: kf(T, [[a, 1.24], [a + 0.16, 1.04, 'out'], [v, 1.05], [v + 0.1, 1.16, 'back'], [b(62.6), 1.18]]), rot: kf(T, [[a, -3], [v, 0], [v + 0.1, 4, 'back']]) }}>
    <Camada prof={0}><g transform="translate(540 960) scale(1.2) translate(-540 -960)"><Raios t={T} c1="#4FA56B" c2="#5DB87A" cx={540} cy={980} centro="#EAFBE2" /></g></Camada>
    <Camada prof={0.9}>{Array.from({ length: 13 }, (_, i) => { const p = ((T - a) * (0.55 + rand(i) * 0.4) + rand(i + 3)) % 1; return <Nota key={i} x={rand(i + 7) * 1180 - 50 + osc(T, 0.8, 40, rand(i))} y={-120 + p * 2150} rot={osc(T, 0.9, 40, rand(i + 1))} s={1.05} />; })}</Camada>
    <Camada><Noivo T={T} x={540} y={1880} s={1.52} semPisca conv={1 - ramp(T, a + 0.15, a + 0.5)} fora={1 - ramp(T, a, a + 0.25)} expr={[[0, 'maldade'], [v, 'radiante']]} p={{ ...d, maoE: [-226, -150 + osc(T, 2, 20)], maoD: [226, -150 + osc(T, 2, 20, 0.5)], cotE: -0.8, cotD: -0.8, formaE: 'segura', formaD: 'segura', naFrente: true }} itemE={<Nota rot={-20} />} itemD={<Nota rot={16} />} /></Camada><Vinheta o={0.38} />
  </Palco>); };
/** 18 · "Eu vou DORMIR!" Mergulha no sofá; o canguru já caiu leve demais. */
export const Dormir: C = ({ T }) => { const a = b(62.6), v = pal(15, 2), cai = v + 0.34; return (
  <Palco t={T} tremor={T > cai ? 10 * Math.exp(-(T - cai) * 6) : 0} cam={{ x: kf(T, [[a, 540], [b(66.4), 535]]), y: kf(T, [[a, 1000], [cai, 1060], [b(66.4), 1080]]), z: kf(T, [[a, 1.06], [cai, 1.0], [cai + 0.12, 1.05, 'back'], [b(66.4), 1.1]]) }}>
    <Apto t={T} porta={false} micro={false} cal={[200, 520]} quadro={false} /><Tinta cor="#2B2A7A" o={0.24} modo="multiply" /><Foco x={520} y={1060} r={560} cor="#FFF3C9" o={0.62} />
    <Camada><Sofa14 x={540} y={1620} s={1.18} />{T < v ? <Pai T={T} x={540} y={1720} s={1.32} semPisca expr="radiante" cheio={kf(T, [[a, 1], [v, 0.35]])} p={{ maoE: [-176, -110], maoD: [176, -110], cotE: -0.8, cotD: -0.8, formaE: 'aberta', formaD: 'aberta', naFrente: true }} /> : <Pai T={T} x={kf(T, [[v, 540], [cai, 985, 'in']])} y={kf(T, [[v, 1720], [v + 0.16, 1360, 'out'], [cai, 1300, 'in']])} s={1.16} rot={kf(T, [[v, 0], [cai, -90, 'in'], [cai + 0.1, -84, 'out'], [cai + 0.2, -88]])} sombra={false} cheio={0} semPisca expr={T < cai ? 'radiante' : 'dormindo'} p={{ maoE: [-130, 150], maoD: [130, 80 + osc(T, 0.4, 5)], sq: 1 + eco(T, cai, 4, 6) * 0.12 + osc(T, 0.45, 0.015) }} />}</Camada>
    <Camada prof={0}>{T > cai + 0.35 && [0, 1, 2].map((i) => { const p = ((T - cai) * 0.7 + i / 3) % 1; return <text key={i} x={330 - p * 60 + i * 30} y={960 - p * 300} fontFamily="Poppins" fontWeight={900} fontSize={70 + i * 26} fill="#fff" stroke={COR.linha} strokeWidth={16} paintOrder="stroke" strokeLinejoin="round" opacity={Math.sin(p * Math.PI)}>Z</text>; })}</Camada><Vinheta o={0.5} />
  </Palco>); };
/** 19 · "Cadê a minha FILHA?" A mão procura e não acha. Silêncio. */
export const Filha: C = ({ T }) => { const a = b(66.4), v = pal(16, 3); return (
  <Palco t={T} cam={{ x: 540, y: kf(T, [[a, 1060], [v, 1040], [b(72), 1010]]), z: kf(T, [[a, 1.0], [b(72), 1.26, 'lin']]) }}>
    <Apto t={T} porta={false} micro={false} cal={false} quadro={false} /><Tinta cor="#141C55" o={kf(T, [[a, 0.4], [v, 0.55], [b(72), 0.66]])} modo="multiply" /><Foco x={540} y={1120} r={460} cor="#FFE2A8" o={0.7} />
    <Camada><Pai T={T} x={540} y={1840} s={1.52} semPisca cheio={0} expr={[[0, 'confusao'], [a + 0.5, 'medo'], [v + 0.5, 'comovida'], [b(70.4), 'desespero']]} olhar={T < v ? [0, 0.9] : [0, T > b(70.4) ? 0 : 0.75]} lagrima={ramp(T, v + 0.3, b(71.5)) * 0.8} p={{ maoE: [kf(T, [[a, -140], [a + 0.4, -46, 'out'], [v, -46], [v + 0.4, -104]]) + (T < v ? osc(T, 2.6, 20) : 0), 128], maoD: [kf(T, [[a, 140], [a + 0.55, 50, 'out'], [v, 50], [v + 0.4, 108]]) + (T < v ? osc(T, 2.6, 16, 0.4) : 0), 134], cotE: 0.9, cotD: 0.9, formaE: 'aberta', formaD: 'aberta', cabRot: kf(T, [[a, 0], [a + 0.4, 7], [b(70.3), 6], [b(70.6), 0]]), cabY: 8 }} /></Camada><Vinheta o={0.66} />
  </Palco>); };
/** 20 · "ABRE essa PORTA!" Os três, na lente. */
export const Abre: C = ({ T }) => { const a = b(72), v = pal(17, 2); return (
  <Palco t={T} tremor={12} cam={{ x: 540, y: 960, z: kf(T, [[a, 1.0], [a + 0.1, 1.12, 'back'], [v - 0.04, 1.16], [v + 0.1, 1.17, 'back'], [b(74.8), 1.19]]), rot: kf(T, [[a, -3], [v, 3], [v + 0.1, -3, 'back']]) }}>
    <Camada prof={0}><g transform="translate(540 960) scale(1.2) translate(-540 -960)"><Raios t={T} c1="#F0483E" c2="#F7664F" cx={540} cy={960} vel={0.12} centro="#FFD9A0" /></g></Camada>
    <Camada><Noivo T={T} x={930} y={1640} s={1.14} rot={9} conv={0} fora={0} semPisca expr="desespero" olhar={[-0.1, 0.1]} p={{ maoD: [150, -110 + osc(T, 6, 14)], cotD: -0.8, formaD: 'aberta' }} /><Amanha T={T} x={150} y={1640} s={1.14} rot={-9} gesso={0} semPisca expr="desespero" olhar={[0.1, 0.1]} p={{ maoE: [-150, -110 + osc(T, 6, 14)], cotE: -0.8, formaE: 'aberta' }} /><Pai T={T} x={540} y={1890} s={1.42} cheio={0} semPisca expr="desespero" p={{ maoE: [-168, 20 + osc(T, 7, 12)], maoD: [168, 20 - osc(T, 7, 12)], cotE: -0.4, cotD: -0.4, formaE: 'aberta', formaD: 'aberta', naFrente: true }} /></Camada><Camada prof={0}><LinhasVel t={T} o={0.4} n={16} ang={90} /></Camada><Vinheta o={0.42} />
  </Palco>); };
/** 21 · o corredor vazio; o elevador já está descendo */
export const Vazio: C = ({ T }) => { const a = b(74.8), n = T < b(75.6) ? '5' : T < b(76.3) ? '4' : '3'; return (
  <Palco t={T} cam={{ x: 540, y: kf(T, [[a, 930], [b(77), 800]]), z: kf(T, [[a, 1.3], [a + 0.16, 1.02, 'out'], [b(77), 1.12]]) }}>
    <Corredor t={T} andar={n} seta={-1} /><Tinta cor="#2B2A7A" o={0.38} modo="multiply" /><Foco x={540} y={380} r={420} cor="#FFF3C9" o={0.7} />
    <Camada prof={1.15}><Gil T={T} x={540} y={2150} s={1.34} vista="costas" p={{ maoE: [-130, 200], maoD: [130, 200], cabRot: 4 }} /></Camada><Camada prof={0.92}><Aranha t={T * 1.6} x={kf(T, [[a, 220], [b(77), 40]])} y={1330} s={1} mala /></Camada><Vinheta o={0.56} />
  </Palco>); };
/** 22 · "Volta um MINUTO!" */
export const Minuto: C = ({ T }) => { const a = b(77), v = pal(18, 2), k = osc(T, 7, 1); return (
  <Palco t={T} tremor={6} cam={{ x: kf(T, [[a, 540], [b(80.4), 560]]), y: 1000, z: kf(T, [[a, 1.2], [a + 0.16, 1.0, 'out'], [v, 1.04], [v + 0.1, 1.18, 'back'], [b(80.4), 1.22]]), rot: kf(T, [[a, -4], [a + 0.2, 0], [v + 0.1, 3, 'back']]) }}>
    <Apto t={T} porta={false} mx={700} my={1080} ms={1.2} micro={{ visor: T < v ? '--:--' : '−1 MIN', luz: 0.5, aperta: Math.floor(T * 9) % 6, rot: k * 1.4, corVisor: '#FFD93B' }} caixa={960} cal={false} quadro={false} /><Tinta cor="#2B2A7A" o={0.32} modo="multiply" /><Foco x={560} y={920} r={540} cor="#FFF3C9" o={0.66} />
    <Camada><Gil T={T} x={300} y={1800} s={1.42} vira={0.5} semPisca expr={[[0, 'esforco'], [v, 'desespero']]} olhar={[0.9, 0.2]} p={{ maoE: [180, 60 + k * 26], maoD: [220, 20 - k * 26], cotE: 0.4, cotD: 0.3, formaE: 'aponta', formaD: 'aponta', naFrente: true, inclina: 9 }} /></Camada>
    <Camada prof={1.2}><Pai T={T} x={930} y={1850} s={1.1} cheio={0} vira={-0.5} semPisca expr="desespero" olhar={[-0.6, -0.4]} p={{ maoE: [-130, -100 + k * 14], maoD: [120, -90 - k * 14], cotE: -0.8, cotD: -0.8, formaE: 'aberta', formaD: 'aberta', naFrente: true }} /></Camada><Vinheta o={0.46} />
  </Palco>); };
/** 23 · o dedo escorrega: DESCONGELAR */
export const Botao: C = ({ T }) => { const a = b(80.4), ap = pal(19, 3), v = pal(19, 4), ok = T > ap + 0.2; const dx = kf(T, [[a, 330], [ap - 0.1, 330], [ap + 0.2, 850, 'in']]), dy = kf(T, [[a, 1330], [ap - 0.3, 960], [ap - 0.1, 1000], [ap + 0.2, 930, 'in'], [ap + 0.28, 915]]); return (
  <Palco t={T} tremor={T > v ? 9 * Math.exp(-(T - v) * 3) : 0} cam={{ x: kf(T, [[a, 540], [ap, 540], [v, 600], [v + 0.12, 660, 'back']]), y: kf(T, [[a, 960], [ap, 1020], [v, 1060]]), z: kf(T, [[a, 1.0], [ap, 1.14], [v - 0.04, 1.16], [v + 0.12, 1.3, 'back'], [b(84.4), 1.36]]) }}>
    <Camada><rect x={-900} y={-900} width={2900} height={3800} fill="#8FA6EE" /><Painel x={540} y={900} visor={ok ? (T > v ? '❄ ❄ ❄' : 'OK!') : '--:--'} aperta={ok ? 3 : -1} gelo={ramp(T, v + 0.2, b(84.4))} cor={ok ? '#8FF3FF' : '#7CFFB2'} /></Camada>{T > v && <Foco x={760} y={960} r={520} cor="#DFF7FF" o={0.75} />}<Tinta cor="#BFEAFF" o={ramp(T, v, b(84.4)) * 0.4} />
    <Camada prof={1.05}><Dedo x={dx} y={dy + 120} s={1.5} cor="#E3A878" pele="#E3A878" /></Camada><Camada prof={0}>{T > v && Array.from({ length: 12 }, (_, i) => { const u = T - v; return <Floco key={i} x={rand(i) * 1080} y={960 + (rand(i + 3) - 0.5) * 1900 * (0.5 + u * 0.5)} s={mola(T, v + rand(i) * 0.4, 3, 7) * (0.7 + rand(i + 5))} rot={T * 60} />; })}</Camada><Vinheta o={0.44} />
  </Palco>); };
/** 24 · era do gelo. Cantado: "I don't know what to do". */
export const Gelo: C = ({ T }) => { const a = b(84.4), v = b(84.95), k = osc(T, 13, 1); return (
  <Palco t={T} tremor={T > v ? 9 * Math.exp(-(T - v) * 3) : 0} cam={{ x: kf(T, [[a, 470], [v, 520], [b(89.8), 580]]), y: kf(T, [[a, 1000], [v, 960], [b(89.8), 960]]), z: kf(T, [[a, 1.36], [v - 0.06, 1.3], [v + 0.16, 1.0, 'back'], [b(89.8), 1.04]]) }}>
    <EraDoGelo t={T} /><Foco x={420} y={1100} r={560} cor="#FFFFFF" o={0.5} />
    <Camada prof={0.92}><Mamute x={kf(T, [[a, 1900], [v, 900, 'out'], [b(89.8), 880]])} y={1440 - Math.abs(osc(T, 1.2, 12))} s={1.12} t={T} tromba={kf(T, [[v, 0], [v + 0.2, 1, 'back'], [v + 1.1, 0.9], [v + 1.5, 0.1]])} /></Camada>
    <Camada><Noivo T={T} x={150 + k * 4} y={1730} s={0.92} conv={0} fora={0} semPisca expr="medo" olhar={[0.8, -0.4]} p={{ maoE: [60, 90], maoD: [-50, 110], cotE: 1, cotD: 1, naFrente: true }} /><Pai T={T} x={640 - k * 4} y={1730} s={0.92} cheio={0} semPisca expr="medo" olhar={[0.8, -0.4]} p={{ maoE: [60, 90], maoD: [-50, 110], cotE: 1, cotD: 1, naFrente: true }} /><Gil T={T} x={395 + k * 6} y={1810} s={1.06} semPisca expr={[[0, 'confusao'], [v, 'desespero']]} olhar={T < v ? [0, 0.1] : [0.8, -0.5]} p={{ maoE: [70, 80], maoD: [-60, 100], cotE: 1, cotD: 1, formaE: 'punho', formaD: 'punho', naFrente: true, inclina: k * 1.5 }} chapeu={<path transform={`translate(0 ${kf(T, [[b(88), 0], [b(88.3), 208, 'bounce']])})`} d="M-168 -150 C-206 -196 -160 -240 -122 -226 C-112 -276 -44 -286 -18 -258 C14 -292 84 -276 94 -236 C140 -250 188 -204 160 -156 C150 -128 118 -132 104 -152 C88 -124 52 -128 40 -156 C22 -132 -14 -132 -26 -158 C-42 -130 -80 -132 -92 -156 C-108 -128 -148 -124 -168 -150 Z" fill="#fff" {...S} />} /><MicroOndas t={T} x={830} y={1800} s={0.8} rot={-7} visor="10.000 A.C." gelo={0.45} corVisor="#8FF3FF" /></Camada><Vinheta o={0.34} cor="#0B2A5C" />
  </Palco>); };
/** 25 · "E eles foram SUMINDO." */
export const Sumindo: C = ({ T }) => { const a = b(89.8), v = pal(20, 3), so = [some(T, v - 0.1, v + 0.7), some(T, v + 0.35, v + 1.15), some(T, v + 0.8, v + 1.7)]; return (
  <Palco t={T} cam={{ x: 540, y: kf(T, [[a, 1000], [b(94.9), 985]]), z: kf(T, [[a, 1.02], [b(94.9), 1.12, 'lin']]) }}>
    <Apto t={T} porta={false} mx={540} my={1030} ms={0.86} micro={{ visor: '--:--', gelo: 1 }} caixa={false} cal={false} quadro={false} /><Tinta cor="#141C55" o={0.5} modo="multiply" /><Foco x={540} y={1080} r={540} cor="#DCEBFF" o={0.55} />
    <Camada><Amanha T={T} nada x={226} y={1780} s={1.26} gesso={0} opacidade={so[0]} semPisca expr="medo" olhar={[0, 0.8]} vira={0.2} p={{ maoE: [-90, 40], maoD: [70, 44], cotE: 0.9, cotD: 0.9, formaE: 'aberta', formaD: 'aberta', naFrente: true }} /><Noivo T={T} x={854} y={1780} s={1.26} conv={0} fora={0} opacidade={so[1]} semPisca expr="medo" olhar={[0, 0.8]} vira={-0.2} p={{ maoE: [-70, 44], maoD: [90, 40], cotE: 0.9, cotD: 0.9, formaE: 'aberta', formaD: 'aberta', naFrente: true }} /><Pai T={T} x={540} y={1880} s={1.4} cheio={0} opacidade={so[2]} semPisca expr="comovida" olhar={[0, 0.1]} lagrima={0.6} p={{ maoE: [-46, 128], maoD: [50, 134], cotE: 0.9, cotD: 0.9, formaE: 'relax', formaD: 'relax' }} />
      {[[226, v], [854, v + 0.45], [540, v + 0.9]].map(([x, t0], i) => T > t0 && T < t0 + 1.5 && Array.from({ length: 9 }, (_, k) => { const u = (T - t0) / 1.5; return <circle key={`${i}${k}`} cx={x + (rand(k + i * 9) - 0.5) * 260} cy={1640 - rand(k + 3) * 640 - u * 420} r={(9 + rand(k) * 12) * (1 - u)} fill="#FFF6CF" opacity={0.9} />; }))}</Camada><Vinheta o={0.62} />
  </Palco>); };
