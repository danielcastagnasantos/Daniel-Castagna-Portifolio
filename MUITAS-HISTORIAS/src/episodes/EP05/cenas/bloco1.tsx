import React from 'react';
import { Camada, Palco } from '../../../camera/Camera';
import { caminhada, eco, kf, kf2, mola, osc, ramp, velocidade } from '../../../animations/anim';
import { Personagem, poseAndar } from '../../../characters/Personagem';
import { BARBEIRO, FLORISTA, HOM1, HOM2, HOM3, MEDICO, NAM1, NAM2, NAM3 } from '../../../config/personagens';
import { Etiqueta, Foco, Onomatopeia, Raios, Tinta, Vinheta } from '../../../effects/Efeitos';
import { Barbearia, Consultorio, Estatua, Floricultura, Padaria } from '../../../environments/Fidelia';
import { Praca } from '../../../environments/Praca';
import { Buque, Coracoes, CoracaoRX, Jornal, PaoCora, PlacaCidade, Prancheta, Rosa } from '../../../props/Fidelia';
import { fala, pulso } from '../voz';
import { C, danca, Mae, Marina, naMao, Nando, Padeiro, Riscos, S } from './comum';
/** 0 – 2,04 · a cidade: na frente é namoro, atrás tem outra */
export const Abertura: C = ({ T }) => {
  const ab = ramp(T, 0.72, 1.3, 'back');
  return (
    <Palco t={T} cam={{ x: kf(T, [[0, 470], [0.7, 476], [1.3, 540, 'back'], [2.1, 548]]), y: kf(T, [[0, 1010], [0.7, 1016], [1.3, 980, 'back'], [2.1, 976]]), z: kf(T, [[0, 1.24], [0.7, 1.3, 'lin'], [1.3, 1.0, 'back'], [2.1, 1.04, 'lin']]) }}>
      <Praca t={T} moveis={false} />
      <Camada prof={0.92}><PlacaCidade x={530} y={1010} s={0.94} /></Camada>
      <Camada>
        <Coracoes T={T} x={150} y={1060} n={6} r={150} />
        <Personagem d={HOM1} t={T} x={-60} y={1560} s={0.72} vira={0.4} expr="feliz" p={{ ...danca(T, 0.2), maoD: [150, 70] }} /><Personagem d={NAM3} t={T} x={1140} y={1560} s={0.72} vira={-0.4} expr="feliz" p={{ ...danca(T, 0.5), maoE: [-150, 70] }} />
        <Personagem d={NAM2} t={T} x={880 + (1 - ab) * 420} y={1700} s={0.96} vira={-0.5} expr="feliz" olhar={[-0.8, 0]} p={{ ...danca(T, 0.4), maoE: [-176, 90], formaE: 'relax' }} />
        <Personagem d={NAM1} t={T} x={210} y={1700} s={0.96} vira={0.5} expr="radiante" p={{ ...danca(T, 0.1), maoD: [168, 110], cabRot: 7 }} />
        <Padeiro T={T} x={540} y={1720} s={1} expr={[[0, 'orgulho'], [0.8, 'vergonha'], [1.4, 'feliz']]} olhar={kf2(T, [[0, [-0.8, 0]], [0.72, [-0.8, 0]], [0.9, [0.9, 0], 'out'], [1.35, [0.9, 0]], [1.45, [0, 0], 'out']])} vira={kf(T, [[0, -0.35], [0.75, -0.35], [0.95, 0.3, 'back'], [1.4, 0, 'io']])} p={{ maoE: [-176, 118], maoD: kf2(T, [[0, [120, 200]], [0.7, [120, 200]], [1.05, [176, 78], 'back']]), sq: 1 + eco(T, 1.0, 3, 6) * 0.05 }} />
        {ab > 0.4 && <Rosa x={722} y={1330} s={0.95 * mola(T, 1.05, 3, 8)} rot={12} />}
      </Camada>
      <Vinheta o={0.3} />
    </Palco>
  );
};
/** 2,04 – 3,07 · "Menos eu." */
export const MenosEu: C = ({ T }) => (
  <Palco t={T} cam={{ x: 540, y: kf(T, [[2.04, 1120], [2.3, 1080, 'out']]), z: kf(T, [[2.04, 1.0], [2.24, 1.2, 'back'], [3.1, 1.27, 'lin']]) }}>
    <Praca t={T} moveis={false} k={0.4} />
    <Camada prof={0.95}>{[[HOM1, NAM1, 40], [HOM3, NAM3, 1040]].map(([a, b, x]: any, i) => <g key={i} opacity={0.96}><Personagem d={a} t={T} x={x - 90} y={1520} s={0.66} expr="feliz" vira={0.4} /><Personagem d={b} t={T} x={x + 90} y={1520} s={0.66} expr="feliz" vira={-0.4} /></g>)}</Camada>
    <Tinta cor="#1B1040" o={0.5} /><Foco x={540} y={1120} r={620} cor="#FFF3C9" o={0.75} />
    <Camada><Nando T={T} conta x={540} y={1740} s={1.04} expr={[[0, 'orgulho'], [2.2, 'feliz']]} olhar={[0, 0]} p={{ maoD: kf2(T, [[2.0, [150, 150]], [2.16, [160, 170]], [2.34, [58, 96], 'back']]), formaD: 'joinha', rotD: 180, cotD: 0.9, maoE: [-150, 20], sq: 1 + eco(T, 2.34, 3, 6) * 0.07, cabRot: eco(T, 2.34, 2.4, 5) * 6 }} itemE={<Rosa y={-10} />} /></Camada>
    <Etiqueta txt="1 FIEL" x={770} y={640} t={T} t0={2.4} tam={76} rot={7} />
    <Vinheta o={0.5} />
  </Palco>
);
/** 3,07 – 4,09 · o padeiro */
export const OPadeiro: C = ({ T }) => (
  <Palco t={T} cam={{ x: kf(T, [[3.0, 440], [3.55, 460], [3.8, 610, 'back']]), y: 1010, z: kf(T, [[3.0, 1.12], [3.6, 1.16, 'lin'], [3.8, 1.06, 'back']]) }}>
    <Padaria />
    <Camada><Padeiro T={T} x={540} y={1680} s={1.12} expr={[[0, 'feliz'], [3.6, 'orgulho']]} vira={kf(T, [[3.0, -0.4], [3.55, -0.4], [3.75, 0.45, 'back']])} olhar={kf2(T, [[3.0, [-0.8, 0.1]], [3.55, [-0.8, 0.1]], [3.7, [0.8, 0.1], 'out']])} p={{ maoE: kf2(T, [[3.0, [-110, 150]], [3.28, [-240, 70], 'back']]), maoD: kf2(T, [[3.0, [110, 190]], [3.5, [120, 200]], [3.76, [244, 60], 'back']]), inclina: kf(T, [[3.0, -4], [3.5, -5], [3.76, 6, 'back']]) }} itemE={<PaoCora y={-60} s={1.15} />} itemD={<PaoCora y={-60} s={1.15} />} /></Camada>
    <Padaria parte="frente" />
    <Camada prof={1.08}><Personagem d={NAM1} t={T} x={130} y={1880} s={1.02} vira={0.6} expr="radiante" p={{ maoD: [150, 0] }} /><Personagem d={NAM3} t={T} x={kf(T, [[3.0, 1300], [3.55, 1300], [3.78, 980, 'back']])} y={1880} s={1.02} vira={-0.6} expr="radiante" p={{ maoE: [-150, 0] }} /></Camada>
    <Coracoes T={T} x={T > 3.7 ? 900 : 200} y={1000} n={5} r={120} /><Vinheta o={0.34} />
  </Palco>
);
/** 4,09 – 5,11 · o barbeiro: o espelho conta a verdade */
export const OBarbeiro: C = ({ T }) => (
  <Palco t={T} cam={{ x: kf(T, [[4.05, 430], [4.45, 450], [4.66, 660, 'back']]), y: kf(T, [[4.05, 1040], [4.45, 1030], [4.66, 860, 'back']]), z: kf(T, [[4.05, 1.12], [4.45, 1.16], [4.66, 1.5, 'back'], [5.12, 1.56, 'lin']]) }}>
    <Barbearia t={T} reflexo={<g><Personagem d={{ ...BARBEIRO }} t={T} x={610} y={1420} s={0.92} vira={0.55} expr="radiante" p={{ maoD: [170, 60], cabRot: 6 }} /><Personagem d={NAM2} t={T} x={870} y={1420} s={0.92} vira={-0.55} expr="radiante" p={{ maoE: [-120, 60], cabRot: -6 }} /><Coracoes T={T} x={740} y={900} n={6} r={120} /></g>} />
    <Camada prof={1.05}><Personagem d={BARBEIRO} t={T} x={250} y={1800} s={1.04} vira={-0.2} expr="orgulho" p={{ maoE: [-60, 150], maoD: kf2(T, [[4.05, [120, 150]], [4.3, [190, 20], 'back']]), ...{ cabRot: osc(T, 1, 3) } }} itemD={<g transform="translate(0 -60)"><rect x={-70} y={-16} width={140} height={34} rx={8} fill="#FFD93B" {...S} />{[0, 1, 2, 3, 4, 5, 6].map((i) => <path key={i} d={`M${-58 + i * 19} 18 v26`} {...S} />)}</g>} /></Camada>
    <Onomatopeia txt="SMACK" x={760} y={560} t={T} t0={4.7} dur={0.4} tam={92} cor="#FF8FB4" /><Vinheta o={0.36} />
  </Palco>
);
/** 5,11 – 7,15 · até a estátua */
export const AEstatua: C = ({ T }) => (
  <Palco t={T} cam={{ x: kf(T, [[5.1, 540], [6.1, 540], [6.3, 560, 'back']]), y: kf(T, [[5.1, 1300], [5.75, 900, 'out'], [6.1, 890], [6.3, 760, 'back']]), z: kf(T, [[5.1, 1.35], [5.75, 1.0, 'out'], [6.1, 1.02], [6.3, 1.36, 'back'], [7.2, 1.44, 'lin']]) }} tremor={T > 6.16 ? 9 * Math.exp(-7 * (T - 6.16)) : 0}>
    <Praca t={T} moveis={false} arvores={false} />
    <Raios t={T} c1="#FFE9A8" c2="#FFF6D8" cx={540} cy={700} n={14} />
    <Camada prof={0.9}><Estatua T={T} x={540} y={1440} s={1.04} pisca={ramp(T, 6.5, 6.6) * (1 - ramp(T, 6.86, 6.94))} terceira={ramp(T, 6.12, 6.36, 'back')} expr={T > 6.14 ? 'feliz' : 'orgulho'} vira={0} /></Camada>
    <Camada><Nando T={T} x={880} y={1830 + ramp(T, 6.42, 6.7, 'in') * 420} s={0.62} vira={-0.4} expr={[[0, 'neutro'], [6.2, 'susto']]} olhar={[-0.6, -0.9]} p={{ cabRot: -8, maoE: kf2(T, [[6.1, [-120, 190]], [6.34, [-150, -40], 'back']]), formaE: 'aberta' }} /></Camada>
    {T > 6.5 && T < 6.95 && <g transform={`translate(700 640) scale(${mola(T, 6.52, 4, 9)})`}><path d="M0 -60 L14 -14 L60 0 L14 14 L0 60 L-14 14 L-60 0 L-14 -14 Z" fill="#fff" {...S} /></g>}
    <Vinheta o={0.36} />
  </Palco>
);
/** 7,15 – 9,19 · a floricultura */
export const AFloricultura: C = ({ T }) => { const v = velocidade(1.7, 62) * 0.92; const an = T < 8.35; const c = caminhada(T * 1.7, 62, 40); return (
  <Palco t={T} cam={{ x: kf(T, [[7.1, 640], [9.2, 500, 'out']]), y: kf(T, [[7.1, 880], [9.2, 960]]), z: kf(T, [[7.1, 1.0], [9.2, 1.12]]) }}>
    <Floricultura />
    <Camada><Personagem d={FLORISTA} t={T} x={360} y={1660} s={1.08} expr="feliz" vira={0.3} olhar={[0.8, 0]} p={{ ...danca(T, 0.1), maoE: [-220, -30 + osc(T, 0.98, 14)], maoD: [220, -30 + osc(T, 0.98, 14, 0.5)], formaE: 'aberta', formaD: 'aberta' }} /></Camada>
    <Floricultura parte="frente" />
    <Camada prof={1.05}><Nando T={T} vista={an ? 'lado' : 'frente'} flip={an} x={860 + Math.max(0, 8.35 - T) * v} y={1850} s={0.92} expr="feliz" vira={an ? undefined : -0.5} olhar={[an ? 0.6 : -0.7, 0]} p={an ? poseAndar(c) : { ...danca(T) }} />
      <g transform={`translate(${-34} 1700)`}><Mae T={T} x={30} y={260} s={0.86} expr="desconfianca" olhar={[0.9, 0]} vira={0.5} /><path d="M-160 -40 H190 L160 260 H-130 Z" fill="#C9703E" {...S} strokeWidth={9} /><g>{[-120, -40, 40, 120].map((x, i) => <path key={i} d={`M${x} -30 q${-60 + i * 30} -90 ${-40 + i * 34} -190 q50 70 30 190`} fill={i % 2 ? '#4FBF67' : '#3E9E5A'} {...S} transform={`rotate(${osc(T, 0.4, 3, i * 0.2)})`} />)}</g></g></Camada>
    <Vinheta o={0.32} />
  </Palco>
); };
/** 9,19 – 11,75 · um pra oficial… e um pra reserva */
export const DoisBuques: C = ({ T }) => (
  <Palco t={T} cam={{ x: kf(T, [[9.1, 480], [10.5, 470], [10.85, 570, 'back']]), y: 960, z: kf(T, [[9.1, 1.06], [10.5, 1.12, 'lin'], [10.85, 1.04, 'back'], [11.8, 1.1, 'lin']]) }}>
    <Floricultura />
    <Camada><Personagem d={FLORISTA} t={T} x={540} y={1680} s={1.2} fala={fala(T, 'f') * 1.1} expr={[[0, 'feliz'], [10.5, 'maldade']]} olhar={kf2(T, [[9.1, [0, 0]], [10.4, [0, 0]], [10.6, [0.8, 0], 'out'], [11.3, [0, 0]]])} p={{ maoE: kf2(T, [[9.1, [-110, 190]], [9.5, [-120, 210]], [9.74, [-288, 20], 'back']]), maoD: kf2(T, [[9.1, [110, 190]], [10.6, [110, 214]], [10.86, [288, 20], 'back']]), inclina: kf(T, [[9.1, 0], [9.74, -6, 'back'], [10.5, -6], [10.86, 7, 'back']]), cabRot: osc(T, 0.98, 3) }} itemE={<Buque y={-40} s={1.12} cor="#F0483E" cor2="#FF8FB4" tag="OFICIAL" />} itemD={<Buque y={-40} s={1.12} cor="#7A3FF2" cor2="#FFC933" fita="#F0483E" tag="RESERVA" />} /></Camada>
    <Floricultura parte="frente" /><Riscos T={T} t0={9.7} x={200} y={1060} r={190} n={12} /><Riscos T={T} t0={10.84} x={890} y={1060} r={190} n={12} />
    <Vinheta o={0.34} />
  </Palco>
);
/** 11,75 – 13,28 · eu quero só um */
export const SoUm: C = ({ T }) => (
  <Palco t={T} cam={{ x: 540, y: 1000, z: kf(T, [[11.7, 1.2], [13.3, 1.3, 'lin']]) }}>
    <Floricultura />
    <Camada><Nando T={T} x={540} y={1690} s={1.14} expr={[[0, 'neutro'], [12.3, 'feliz']]} olhar={[0, 0]} p={{ maoD: kf2(T, [[11.7, [120, 200]], [12.2, [116, 214]], [12.46, [266, 0], 'back']]), maoE: [-90, 170], sq: 1 + eco(T, 12.46, 3, 6) * 0.05, cabRot: kf(T, [[12.2, 0], [12.5, 8, 'back']]) }} itemD={<Rosa y={-10} s={1.25} rot={8} />} /></Camada>
    <Floricultura parte="frente" /><Vinheta o={0.4} />
  </Palco>
);
/** 13,28 – 14,30 · SÓ UM?! */
export const Escandalo: C = ({ T }) => (
  <Palco t={T} cam={{ x: 540, y: kf(T, [[13.2, 960], [13.78, 960], [13.9, 900, 'back']]), z: kf(T, [[13.2, 1.1], [13.76, 1.14], [13.9, 1.5, 'back'], [14.4, 1.56, 'lin']]) }} tremor={T > 13.84 ? 16 * Math.exp(-6 * (T - 13.84)) : 0}>
    <Floricultura /><Tinta cor="#F0483E" o={T > 13.84 ? 0.35 : 0} />
    <Camada prof={0.95}>{[[HOM2, 60], [NAM2, 270], [HOM3, 830], [NAM1, 1030]].map(([d, x]: any, i) => <Personagem key={i} d={d} t={T} x={x} y={1520 + (i % 3) * 20} s={0.82} vira={x < 540 ? 0.4 : -0.4} expr={T > 13.84 ? 'susto' : 'neutro'} olhar={[0, 0.2]} p={{ sq: 1 + eco(T, 13.86 + i * 0.02, 3, 5) * 0.08, maoE: T > 13.84 ? [-60, -60] : undefined, naFrente: true }} />)}</Camada>
    <Camada><Personagem d={FLORISTA} t={T} x={540} y={1700} s={1.2} fala={fala(T, 'f') * 1.3} expr={[[0, 'surpresa'], [13.8, 'desespero']]} olhar={[0, 0]} semPisca p={{ maoE: kf2(T, [[13.2, [-110, 180]], [13.74, [-90, 190]], [13.88, [-216, -110], 'back']]), maoD: kf2(T, [[13.2, [110, 180]], [13.74, [90, 190]], [13.88, [216, -110], 'back']]), formaE: 'aberta', formaD: 'aberta', sq: 1 + eco(T, 13.86, 4, 5) * 0.12 }} /></Camada>
    <Floricultura parte="frente" /><Riscos T={T} t0={13.86} x={540} y={940} r={360} n={20} cor="#FFD93B" /><Vinheta o={0.42} />
  </Palco>
);
/** 14,30 – 16,34 · o jornal */
export const OJornal: C = ({ T }) => { const e = ramp(T, 14.24, 14.78, 'back'); return (
  <Palco t={T} cam={{ x: 540, y: 960, z: kf(T, [[14.8, 1], [15.72, 1.04, 'lin'], [15.92, 1.13, 'back'], [16.4, 1.16, 'lin']]) }}>
    <Raios t={T} c1="#7A3FF2" c2="#9560FA" cy={820} />
    <Camada><Jornal x={540} y={800} s={0.2 + e * 0.98} rot={(1 - ramp(T, 14.24, 14.8, 'out')) * -720 - 3 + eco(T, 14.8, 2.4, 6) * 5} foto={<g><Praca t={2} moveis={false} /><Nando T={T} x={0} y={700} s={0.98} semPisca expr={T > 15.3 ? 'susto' : 'confusao'} olhar={[0, 0]} p={{ maoE: [-170, -20], maoD: [170, -20], formaE: 'aberta', formaD: 'aberta' }} />{T > 15.3 && <rect x={-400} y={-400} width={900} height={900} fill="#fff" opacity={0.95 * (1 - ramp(T, 15.3, 15.62, 'out'))} />}</g>} /></Camada>
    <Vinheta o={0.38} />
  </Palco>
); };
/** Chapa de raio-X na frente do peito, com braço articulado. Centro em (0,0). */
const Chapa: React.FC<{ T: number; x: number; y: number; bate: number }> = ({ T, x, y, bate }) => <g transform={`translate(${x} ${y})`}><path d="M300 -260 H420 V-1500" fill="none" {...S} strokeWidth={46} /><path d="M300 -260 H420 V-1500" fill="none" stroke="#C9CEDB" strokeWidth={32} /><rect x={-330} y={-330} width={660} height={640} rx={40} fill="#E6EAF2" {...S} strokeWidth={12} /><rect x={-290} y={-290} width={580} height={560} rx={20} fill="#082A47" {...S} />{[-190, -110, -30, 50, 130].map((v) => <path key={v} d={`M0 ${v} C-90 ${v - 50} -230 ${v - 20} -262 ${v + 50} M0 ${v} C90 ${v - 50} 230 ${v - 20} 262 ${v + 50}`} fill="none" stroke="#5FA9D0" strokeWidth={17} strokeLinecap="round" opacity={0.42} />)}<path d="M0 -270 V260" stroke="#5FA9D0" strokeWidth={26} strokeDasharray="30 12" opacity={0.5} /><CoracaoRX x={0} y={10} s={0.98} nomes={['MARINA']} bate={bate} /><path d={`M-286 ${-280 + ((T * 420) % 540)} H286`} stroke="#9FF3FF" strokeWidth={9} opacity={0.6} /></g>;
/** 16,34 – 18,39 · o raio-X */
export const RaioX: C = ({ T }) => (
  <Palco t={T} cam={{ x: kf(T, [[16.3, 560], [17.3, 580], [17.62, 640, 'io'], [18.4, 650]]), y: kf(T, [[16.3, 900], [17.3, 920], [17.62, 990, 'io']]), z: kf(T, [[16.3, 1.0], [17.3, 1.04, 'lin'], [17.62, 1.2, 'io'], [18.4, 1.25, 'lin']]) }}>
    <Consultorio />
    <Camada>
      <path d="M640 1340 H880 L910 1900 H610 Z" fill="#5FA9B8" {...S} strokeWidth={9} /><Nando T={T} x={760} y={1350} s={1.04} expr={[[0, 'neutro'], [17.4, 'confusao']]} olhar={kf2(T, [[16.3, [0, 0]], [17.3, [0, 0]], [17.6, [0, 0.9], 'out']])} p={{ cabRot: kf(T, [[17.3, 0], [17.6, 6, 'back']]) }} />
      <g transform={`translate(0 ${kf(T, [[16.3, -900], [17.0, -900], [17.44, 0, 'back']])})`}><g transform="translate(760 1240) scale(.84)"><Chapa T={T} x={0} y={0} bate={pulso(T)} /></g></g>
      <Personagem d={MEDICO} t={T} x={260} y={1780} s={1.06} vira={0.5} expr={[[0, 'foco'], [17.5, 'surpresa']]} olhar={[0.8, 0.1]} fala={fala(T, 'm')} p={{ maoD: kf2(T, [[16.3, [110, 170]], [17.4, [110, 170]], [17.7, [216, 50], 'back']]), formaD: 'aponta', maoE: [-60, 130], inclina: kf(T, [[17.4, 0], [17.7, 6, 'back']]) }} itemE={<Prancheta s={0.8} />} />
    </Camada>
    <Tinta cor="#0B1B3A" o={0.22} /><Foco x={740} y={1240} r={400} cor="#9FF3FF" o={0.4} /><Vinheta o={0.44} />
  </Palco>
);
/** 18,39 – 20,43 · só cabe UMA: lado a lado com o do padeiro */
export const SoCabeUma: C = ({ T }) => (
  <Palco t={T} cam={{ x: kf(T, [[18.3, 300], [19.1, 316], [19.5, 760, 'io'], [20.5, 764]]), y: kf(T, [[18.3, 700], [19.1, 700], [19.5, 1010, 'io']]), z: kf(T, [[18.3, 1.46], [19.1, 1.52, 'lin'], [19.5, 1.36, 'io'], [19.84, 1.38], [19.96, 1.52, 'back'], [20.5, 1.56, 'lin']]) }}>
    <Consultorio escuro={0.34} />
    <Camada prof={0.82}><Foco x={250} y={620} r={360} cor="#9FF3FF" o={0.4} /></Camada>
    <Camada><path d="M640 1340 H880 L910 1900 H610 Z" fill="#5FA9B8" {...S} strokeWidth={9} /><Nando T={T} x={760} y={1350} s={1.04} expr="confusao" olhar={[0, 0.9]} /><g transform="translate(760 1240) scale(.84)"><Chapa T={T} x={0} y={0} bate={pulso(T) * 0.6 + Math.max(0, eco(T, 19.9, 2, 3)) * 1.6} /></g><Foco x={760} y={1240} r={420} cor="#9FF3FF" o={0.34} />
      <Personagem d={MEDICO} t={T} x={kf(T, [[18.3, 40], [19.4, 270, 'io']])} y={1640} s={1.0} vira={0.6} expr={[[0, 'foco'], [19.86, 'surpresa']]} fala={fala(T, 'm') * 1.15} olhar={[0.9, 0]} p={{ cabRot: 5, maoD: [60, 40], formaD: 'punho', cotD: 0.6 }} /></Camada>
    <Vinheta o={0.5} />
  </Palco>
);
/** 20,43 – 21,45 · mas eu não ligava */
export const NaoLigava: C = ({ T }) => { const u = T - 20.4, c = caminhada(T * 1.96, 86, 74), pulo = Math.abs(Math.sin(T * 1.96 * Math.PI * 2)) * 40; const x = u * velocidade(1.96, 86); return (
  <Palco t={T} cam={{ x: 480 + x, y: 1040, z: 1.08 }}>
    <g transform={`translate(${-x * 0} 0)`}><Praca t={T} moveis={false} /></g>
    <Camada prof={0.95}>{[[HOM1, NAM2, 300], [HOM3, NAM1, 1040]].map(([a, b, px]: any, i) => <g key={i}><Personagem d={a} t={T} x={px - 80} y={1560} s={0.7} vira={0.3} expr="confusao" olhar={[(400 + x - px) / 400, 0]} /><Personagem d={b} t={T} x={px + 80} y={1560} s={0.7} vira={-0.3} expr="surpresa" olhar={[(400 + x - px) / 400, 0]} /></g>)}</Camada>
    <Camada><Nando T={T} vista="lado" x={320 + x} y={1760 - pulo} s={1.04} expr="radiante" sombra p={{ ...poseAndar(c), maoD: [150, 60 + osc(T, 1.96, 14)], cabRot: osc(T, 1.96, 6) }} itemD={<Buque y={-10} s={1.02} />} /></Camada>
    <Vinheta o={0.3} />
  </Palco>
); };
/** 21,45 – 22,98 · porque eu tinha a Marina */
export const AMarina: C = ({ T }) => { const v = ramp(T, 21.9, 22.3, 'back'); return (
  <Palco t={T} cam={{ x: 540, y: kf(T, [[21.4, 1420], [22.1, 1010, 'out'], [23, 990]]), z: kf(T, [[21.4, 1.5], [22.1, 1.24, 'out'], [23, 1.34, 'lin']]) }}>
    <Praca t={T} moveis={false} /><g opacity={0.82}><Raios t={T * 0.6} c1="#FFC2D9" c2="#FFE6F0" cx={540} cy={960} n={18} /></g>
    <Foco x={540} y={960} r={620} cor="#FFF9E3" o={0.7} />
    <Coracoes T={T} x={540} y={1300} n={14} r={500} />
    <Camada><Marina T={T} x={540} y={1720} s={1.12} vira={-0.6 + v * 0.6} expr={[[0, 'neutro'], [22.05, 'orgulho'], [22.45, 'feliz']]} olhar={[-0.6 + v * 0.6, 0]} p={{ maoE: [-60, 130], maoD: kf2(T, [[21.4, [130, 190]], [21.95, [130, 200]], [22.2, [176, -90], 'back']]), formaD: 'aberta', cotD: -0.6, cabRot: kf(T, [[21.4, -12], [21.9, -14], [22.3, 6, 'back']]) + eco(T, 22.3, 1.6, 3) * 6 }} itemE={<Prancheta s={0.95} />} /></Camada>
    {[0, 1, 2, 3, 4].map((i) => <path key={i} d="M0 -40 L9 -9 L40 0 L9 9 L0 40 L-9 9 L-40 0 L-9 -9 Z" transform={`translate(${200 + i * 170} ${640 + (i % 2) * 180}) scale(${Math.max(0, osc(T, 0.98, 1, i * 0.23))})`} fill="#fff" />)}
    <Vinheta o={0.28} cor="#8A2A5C" />
  </Palco>
); };
