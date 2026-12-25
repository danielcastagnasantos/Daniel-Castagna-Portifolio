import React from 'react';
import { caminhada, clamp, E, eco, kf, kf2, mix, mola, osc, ramp, rand, ruido, velocidade } from '../../../animations/anim';
import { Camada, Palco } from '../../../camera/Camera';
import { Cachorro } from '../../../characters/Cachorro';
import { Personagem, poseAndar } from '../../../characters/Personagem';
import { BIA, CAIO, GRAVITUS, LEO, LEO11, LEO6, NINA, PROFA, PROFE, TOM } from '../../../config/personagens';
import { COR } from '../../../config/tema';
import { Anel, Bolha, Confete, Etiqueta, Foco, Fogo, LinhasVel, Onomatopeia, Particulas, Poeira, Poof, Raio, Raios, Tinta, Vapor, Vinheta } from '../../../effects/Efeitos';
import { Calcadao, Ceu, Nuvem, Predios, Rua } from '../../../environments/Cidade';
import { Calendario, Patio, Quintal } from '../../../environments/Interiores';
import { Praca } from '../../../environments/Praca';
import { Arvore, Onibus } from '../../../props/Objetos';
import { Solto } from './bloco1';
type C = React.FC<{ T: number }>;
const Sepia: React.FC<{ o?: number }> = ({ o = 1 }) => <><rect x={-20} y={-20} width={1120} height={1960} fill="#C98A3C" opacity={0.36 * o} style={{ mixBlendMode: 'color' }} /><rect x={-20} y={-20} width={1120} height={1960} fill="#F2C987" opacity={0.2 * o} /><Vinheta o={0.62 * o} cor="#4A2A10" /></>;

/** 10 · dezessete anos passando no calendário */
export const Anos: C = ({ T }) => {
  const u = T - 13.58, n = 11, ini = 0.12, dt = 0.095;
  const k = clamp(Math.floor((u - ini) / dt) + 1, 0, n);
  return (
    <Palco t={T} cam={{ x: 540, y: 960, z: kf(u, [[0, 1.0], [1.4, 1.2, 'lin']]), rot: kf(u, [[0, -2], [1.4, 1.5, 'lin']]) }}>
      <Camada prof={0.8}><rect x={-700} y={-400} width={2500} height={2900} fill="#F2DDB4" />{Array.from({ length: 24 }, (_, i) => <path key={i} d={`M${-700 + i * 110} -400 L${-700 + i * 110} 2400`} stroke="#E8CC98" strokeWidth={40} />)}<Foco x={540} y={860} r={900} o={0.8} />
        <g transform="translate(150 1390) rotate(-5)"><rect x={-130} y={-120} width={260} height={230} fill="#FFFDF6" stroke={COR.linha} strokeWidth={7} /><path d="M-90 60 l0 -70 l60 -44 l60 44 l0 70 Z M-10 60 l0 -44 l-34 0 l0 44" fill="none" stroke="#7A3FF2" strokeWidth={9} strokeLinejoin="round" /><circle cx={80} cy={-60} r={24} fill="#FFC933" /></g>
        <g transform="translate(930 1420) rotate(6)"><rect x={-120} y={-130} width={240} height={250} fill="#FFFDF6" stroke={COR.linha} strokeWidth={7} /><circle cy={-20} r={56} fill="#F6C9A0" stroke={COR.linha} strokeWidth={7} /><path d="M-22 -26 v8 M22 -26 v8 M-24 6 q24 22 48 0" stroke={COR.linha} strokeWidth={8} strokeLinecap="round" fill="none" /></g></Camada>
      <Camada><Calendario x={540} y={840 + eco(u, 0, 2, 4) * 40} s={1.2} ano={String(2015 + k)} folhas={Array.from({ length: n }, (_, i) => ({ ano: String(2015 + i), p: (u - ini - i * dt) / 0.6, seed: i })).reverse()} /></Camada>
      <Sepia />
    </Palco>
  );
};

/** 11 · cresce, cresce… e nada */
export const Cresce: C = ({ T }) => {
  const u = T - 14.95; const ts = [0, 0.4, 0.8]; const est = u < ts[1] ? 0 : u < ts[2] ? 1 : 2;
  const D = [LEO6, LEO11, LEO][est]; const s = 0.92; const pop = eco(u, ts[est], 4, 9);
  const g = [0.62, 0.78, 0.92][est] * (1 + pop * 0.05);
  return (
    <Palco t={T} cam={{ x: 540, y: 1000, z: kf(u, [[0, 1.12], [1.15, 1.02, 'lin']]) }} tremor={Math.max(0, pop) * 5}>
      <Camada prof={0.7}><Patio /></Camada>
      <Camada>
        <Personagem d={NINA} t={T} x={196} y={1470} s={g * 0.8} expr="feliz" p={{ maoE: [-130, 0], maoD: [150, 20], formaD: 'aberta', formaE: 'aberta', rotD: -90, rotE: -90 }} /><Fogo x={196 + 158 * g * 0.8} y={1470 - 390 * g * 0.8} s={0.62} t={T} />
        <Solto d={CAIO} t={T} cx={880} cy={980 + osc(T, 0.9, 22)} s={g * 0.76} giro={-12 + osc(T, 0.6, 8)} flutua expr="radiante" p={{ maoE: [-190, -60], maoD: [190, -60], formaE: 'aberta', formaD: 'aberta' }} />
        <Personagem d={BIA} t={T} x={892} y={1520} s={g * 0.74} expr="feliz" olhar={[-0.4, -0.7]} p={{ maoE: [-120, -60], formaE: 'aponta', rotE: -110, maoD: [130, 170] }} />
        <g transform={`translate(${760} ${1010 + osc(T, 1.1, 16)}) rotate(${T * 160})`}><circle r={46} fill="#F0483E" stroke={COR.linha} strokeWidth={7} /><path d="M-46 0 Q0 26 46 0 M0 -46 Q26 0 0 46" fill="none" stroke="#fff" strokeWidth={9} /></g>
        <Foco x={540} y={1200} r={480} o={0.55} />
        <Personagem d={D} t={T} x={540} y={1640} s={s * (1 + pop * 0.07)} expr={est === 0 ? 'confusao' : est === 1 ? 'triste' : 'vergonha'} olhar={[[-0.7, 0], [0.7, -0.3], [0, 0.1]][est] as [number, number]} p={{ sq: 1 + pop * 0.13, maoE: [-60, D.tronco * 0.55], maoD: [60, D.tronco * 0.55], formaE: 'aberta', formaD: 'aberta', rotE: -90, rotD: -90, cabRot: [8, -8, 4][est] }} />
        {ts.map((x, i) => i > 0 && <Poof key={i} x={540} y={1300} p={(u - x) / 0.26} s={1.4} cor="#FFF3D6" />)}
      </Camada>
      <Etiqueta txt={['6 ANOS', '11 ANOS', '17 ANOS'][est]} x={540} y={470} t={u} t0={ts[est]} tam={84} rot={[-5, 4, -4][est]} />
      <Sepia />
    </Palco>
  );
};

/** 12 · a pessoa mais inútil da cidade */
export const MaisInutil: C = ({ T }) => {
  const u = T - 16.1;
  return (
    <Palco t={T} cam={{ x: 540, y: kf(u, [[0, 960], [0.3, 1000, 'back'], [1.4, 1090]]), z: kf(u, [[0, 1.3], [0.3, 1.12, 'back'], [1.4, 1.42, 'lin']]) }} tremor={8 * Math.exp(-9 * Math.max(0, u))}>
      <Camada prof={0.6}><rect x={-700} y={-400} width={2500} height={2900} fill="#4A2F86" />{Array.from({ length: 15 }, (_, i) => <path key={i} d={`M${-700 + i * 170} -400 C${-660 + i * 170} 300 ${-660 + i * 170} 900 ${-700 + i * 170} 1500 L${-600 + i * 170} 1500 C${-580 + i * 170} 900 ${-580 + i * 170} 300 ${-600 + i * 170} -400 Z`} fill="#5C3CA3" />)}<path d="M-700 1420 L1800 1420 L1800 2600 L-700 2600 Z" fill="#33205F" /></Camada>
      <Camada><path d="M430 -200 L650 -200 L980 1640 L100 1640 Z" fill="#FFF6CF" opacity={0.3 + osc(T, 0.5, 0.03)} /><ellipse cx={540} cy={1620} rx={450} ry={70} fill="#FFF6CF" opacity={0.35} />
        <g transform="translate(540 1500)" stroke={COR.linha} strokeWidth={8} strokeLinejoin="round"><path d="M-520 260 L-520 130 L-190 130 L-190 260 Z M190 260 L190 160 L520 160 L520 260 Z" fill="#E0A93A" /><rect x={-190} y={0} width={380} height={300} fill="#FFC933" /><text y={150} textAnchor="middle" fontFamily="Poppins" fontWeight={900} fontSize={130} fill={COR.linha} stroke="none">1º</text></g>
        <Personagem d={LEO} t={T} x={540} y={1500} s={0.94} faixa="MAIS INÚTIL" expr={[[0, 'surpresa'], [16.55, 'vergonha']]} olhar={kf2(u, [[0, [0, 0.6]], [0.45, [0, 0.6]], [0.6, [0.6, 0]], [0.95, [0.6, 0]], [1.1, [0, 0]]])} p={{ maoE: [-146, 200], maoD: [146, 200], cabY: kf(u, [[0, -14], [0.5, -14], [0.75, 6]]), sq: 1 - Math.max(0, eco(u, 0.1, 3, 6)) * 0.06, cabRot: 5 }} />
</Camada>
      <Confete t={T} t0={16.1} n={26} />
      <Etiqueta txt="O MAIS INÚTIL" x={540} y={400} t={u} t0={0.12} tam={96} rot={-5} cor="#F0483E" corTxt="#fff" />
      <Vinheta o={0.6} />
    </Palco>
  );
};

/** 13 · até o cachorro… ele fica invisível · 14 · a coleira continua */
export const Pipoco: C = ({ T }) => {
  const u = T - 17.5; const some = ramp(T, 19.85, 20.1);
  const chega = clamp(u / 0.62), pu = clamp((u - 0.62) / 0.42), pulo = Math.sin(pu * Math.PI) * 170;
  const passeia = clamp((T - 20.85) / 1.3); const vel = velocidade(2.2, 34) * 1.25;
  const x = mix(-260, 440, E.out(chega)) + pu * 30 - Math.max(0, T - 20.9) * vel * 0.86;
  const anda = T > 20.9;
  return (
    <Palco t={T} cam={{ x: kf(T, [[17.4, 470], [18.3, 540], [20.85, 540], [22.1, 420]]), y: kf(T, [[17.4, 1000], [19.2, 1000], [19.8, 1190], [20.8, 1230], [21.3, 1120], [22.1, 1100]]), z: kf(T, [[17.4, 1.02], [19.2, 1.08, 'lin'], [19.75, 1.42], [20.8, 1.5, 'lin'], [21.3, 1.14], [22.1, 1.18, 'lin']]) }}>
      <Camada prof={0.12}><Ceu t={T} /></Camada><Camada prof={0.5}><Predios seed={11} y={820} n={10} w={210} hMin={300} hMax={480} x0={-420} /><rect x={-900} y={100} width={2900} height={760} fill="#CDEBFA" opacity={0.45} /></Camada>
      <Camada prof={0.85}><Quintal t={T} /></Camada>
      <Camada>
        <Personagem d={LEO} t={T} x={790} y={1580} s={0.84} vira={kf(T, [[17.5, -0.4], [20.9, -0.4], [21.7, -0.6]])} expr={[[0, 'feliz'], [18.5, 'orgulho'], [19.0, 'feliz'], [20.0, 'surpresa'], [20.8, 'confusao'], [21.5, 'decepcao']]} olhar={kf2(T, [[17.5, [-1, 0.5]], [18.2, [-0.6, 0.6]], [20.1, [-0.6, 0.6]], [20.35, [-0.9, 0.5]], [20.6, [-0.2, 0.7]], [20.9, [-0.6, 0.6]], [22, [-1, 0.5]]])} p={{ maoE: kf2(T, [[17.5, [-110, 200]], [18.2, [-160, 90], 'back'], [18.9, [-150, 100]], [20.05, [-150, 100]], [20.25, [-170, 10], 'back'], [21.4, [-110, 205]]]), formaE: T < 21.2 ? 'aberta' : 'relax', maoD: [100, 210], inclina: kf(T, [[17.5, 0], [18.2, -8], [20.1, -8], [20.3, 4, 'back'], [21, -3]]), cabRot: kf(T, [[18, -6], [20.1, -6], [20.4, 6], [21, -4]]) }} />
        <Cachorro x={x} y={1640} s={1.25} t={T} corpo={1 - some} pulo={pulo + (anda ? Math.abs(osc(T, 2.2, 14)) : 0)} fase={u < 0.6 ? u * 3 : anda ? (T - 20.9) * 2.2 : undefined} flip={T > 20.86} coleiraLivre={anda ? Math.abs(osc(T, 4.4, 10)) : 0} />
        <Poof x={500} y={1500} p={(T - 19.88) / 0.6} s={1.75} n={12} />
        <Poeira x={500} y={1640} p={(T - 18.56) / 0.4} s={0.8} cor="#CFE8B0" />
        {anda && [0, 1, 2, 3, 4].map((i) => { const tt = 20.98 + i * 0.23; const p = ramp(T, tt, tt + 0.1, 'out'); return <g key={i} transform={`translate(${470 - (tt - 20.9) * vel * 0.86 - 40} ${1650 + (i % 2) * 18}) scale(${p})`} fill="#4C9A44" opacity={0.75}><ellipse rx={15} ry={9} />{[-14, 0, 14].map((v) => <circle key={v} cx={v} cy={-12} r={5} />)}</g>; })}
      </Camada>
      <Onomatopeia txt="AU!" x={280} y={1080} t={T} t0={17.92} dur={0.6} tam={130} />
      <Onomatopeia txt="PUF!" x={300} y={760} t={T} t0={19.9} dur={0.6} tam={130} cor="#fff" />
      {anda && <Onomatopeia txt="au?" x={300} y={1040} t={T} t0={21.45} dur={0.55} tam={76} cor="#fff" />}
      <Vinheta o={0.34} />{passeia < 0 && null}
    </Palco>
  );
};
/** 15 · Léo olha para a câmera */
export const OlhaCamera: C = ({ T }) => {
  const u = T - 22.1;
  return (
    <Palco t={T} cam={{ x: 540, y: 960, z: kf(u, [[0, 1.0], [1.55, 1.13, 'lin']]) }}>
      <Camada prof={0.12} desf={9}><Ceu t={T} /></Camada><Camada prof={0.85} desf={9}><g transform="translate(0 220)"><Quintal t={T} /></g></Camada>
      <Camada><Foco x={540} y={960} r={700} o={0.35} /><Personagem d={LEO} t={T} x={540} y={2080} s={1.55} expr={[[0, 'decepcao'], [23.12, 'desconfianca']]} olhar={kf2(u, [[0, [-0.95, 0.4]], [0.45, [-0.95, 0.4]], [0.58, [0, 0]], [1.5, [0, 0]]])} vira={kf(u, [[0, -0.6], [0.45, -0.6], [0.62, 0, 'back']])} semPisca={u < 0.75 || u > 1.0} p={{ cabRot: kf(u, [[0, -4], [0.45, -4], [0.62, 0], [1.05, 0], [1.25, 5]]) }} /></Camada>
      {/* a coleira cruza na frente, fora de foco */}
      <Camada prof={1.3} desf={5}><Cachorro x={mix(1500, -500, clamp(u / 1.35))} y={1960 - Math.abs(osc(T, 2.4, 40))} s={2.1} t={T} corpo={0} flip /></Camada>
      <Vinheta o={0.42} />
    </Palco>
  );
};

const TURMA = [BIA, CAIO, NINA, LEO];
/** 16 · excursão: o ônibus freia na praça */
export const Excursao: C = ({ T }) => {
  const u = T - 23.65; const x = kf(u, [[-0.2, -900], [1.35, 470, 'out'], [2.4, 520, 'out']]);
  const vel = (kf(u + 0.02, [[-0.2, -900], [1.35, 470, 'out'], [2.4, 520, 'out']]) - x) / 0.02;
  const bal = kf(u, [[0, -1], [0.7, 0.4], [1.3, 2.6], [1.62, -1.1], [1.9, 0.5], [2.15, 0]]);
  return (
    <Palco t={T} cam={{ x: kf(u, [[-0.2, 420], [1.35, 540], [2.4, 550]]), y: 1010, z: kf(u, [[-0.2, 1.16], [1.35, 1.02], [2.4, 1.1]]) }}>
      <Praca t={T} moveis={false} arvores={false} />
      <Camada prof={0.98}><Rua y={1395} h={300} /><Arvore x={-10} y={1330} s={1.1} t={T} /><Arvore x={1060} y={1330} s={1.1} t={T} cor="#E77BC0" seed={4} /></Camada>
      <Camada>
        <Onibus x={x} y={1590} s={0.96} t={T} roda={(x / 66) * 57.3} alunos={TURMA} balanco={bal} expr={u > 1.25 && u < 1.75 ? 'surpresa' : 'radiante'} />
        {[0, 1, 2, 3].map((i) => { const p = (T * 1.5 + i / 4) % 1; return vel > 90 && <circle key={i} cx={x - 530 - p * 210} cy={1500 - p * 70} r={20 + p * 40} fill="#fff" stroke={COR.linha} strokeOpacity={0.3} strokeWidth={5} opacity={(1 - p) * 0.8} />; })}
        <Poeira x={x + 300} y={1592} p={(u - 1.3) / 0.5} s={1.1} />
      </Camada>
      <LinhasVel t={T} o={0.5 * clamp((vel - 300) / 900)} n={12} />
      <Onomatopeia txt="FOM FOM!" x={650} y={760} t={u} t0={1.42} dur={0.75} tam={104} />
      <Vinheta o={0.34} />
    </Palco>
  );
};

/** 17 · a turma brinca… e o céu fecha */
export const CeuFecha: C = ({ T }) => {
  const u = T - 26.05; const k = ramp(u, 0.35, 1.3); const med = u > 0.62;
  return (
    <Palco t={T} cam={{ x: 540, y: kf(u, [[0, 1040], [0.5, 1030], [1.75, 890]]), z: kf(u, [[0, 1.12], [1.75, 1.0]]) }} tremor={ramp(u, 0.9, 1.75) * 5}>
      <Praca t={T} k={k} />
      <Camada>
        <Particulas t={T} modo="sobe" cor="#8E7BA8" n={16} o={ramp(u, 0.5, 0.8)} pedra />
        <Personagem d={PROFA} t={T} x={900} y={1420} s={0.66} vira={-0.2} expr={[[0, 'feliz'], [26.7, 'surpresa'], [27.2, 'medo']]} olhar={med ? [-0.2, -1] : [-0.6, 0.2]} p={{ maoE: med ? [-90, 40] : [-160, 10], formaE: med ? 'aberta' : 'aponta', maoD: [90, 210], cabRot: med ? -7 : 0 }} />
        <Personagem d={CAIO} t={T} x={190} y={1440 - Math.abs(osc(T, 1.2, med ? 0 : 60))} s={0.68} vira={0.2} expr={[[0, 'radiante'], [26.72, 'surpresa'], [27.25, 'medo']]} olhar={[0.3, med ? -1 : 0]} p={{ maoE: med ? [-100, 180] : [-190, -90], maoD: med ? [100, 180] : [190, -90], formaE: 'aberta', formaD: 'aberta', cabRot: med ? 7 : 0 }} />
        <Personagem d={BIA} t={T} x={392} y={1560} s={0.78} vira={0.2} expr={[[0, 'feliz'], [26.76, 'surpresa'], [27.3, 'susto']]} olhar={med ? [0.2, -1] : [0.6, 0]} p={{ maoD: med ? [70, 120] : [170, 0], formaD: 'aberta', rotD: med ? undefined : -60, maoE: [-100, 190], cabRot: med ? 6 : 0 }} />
        {!med && <Raio a={[392 + 140, 1560 - 340]} b={[650, 1130]} t={T} o={0.9} w={9} amp={26} />}
        <Personagem d={NINA} t={T} x={690} y={1590} s={0.78} vira={-0.2} expr={[[0, 'feliz'], [26.8, 'surpresa'], [27.3, 'medo']]} olhar={med ? [-0.1, -1] : [-0.4, 0]} luzRosto={{ cor: '#FFB04A', o: med ? 0.1 : 0.3 }} p={{ maoE: [-120, 190], maoD: [160, 40], formaD: 'aberta', rotD: -90, cabRot: med ? -5 : 0 }} />
        <Fogo x={690 + 130} y={1590 - 300} s={kf(u, [[0, 0.75], [0.6, 0.7], [1.0, 0.3], [1.5, 0.12]])} t={T} />
        {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => { const t0 = 0.55 + rand(i) * 0.5, h = ramp(u, t0, t0 + 1.4, 'in') * (300 + rand(i + 4) * 400); return <path key={i} d="M-20 -8 L0 -24 L22 -8 L18 12 L-10 16 Z" transform={`translate(${80 + i * 132 + ruido(T * 2, i) * 8} ${1660 + (i % 3) * 60 - h}) rotate(${h * 0.4 * (i % 2 ? 1 : -1)}) scale(${0.8 + rand(i + 2) * 0.9})`} fill="#A79BB8" stroke={COR.linha} strokeWidth={6} strokeLinejoin="round" />; })}
      </Camada>
      <Vinheta o={0.34 + k * 0.3} cor="#1A0A3E" />
    </Palco>
  );
};

/** 18 · o vilão desce acima da praça */
export const Desce: C = ({ T }) => {
  const u = T - 27.8; const d = kf(u, [[-0.1, -520], [0.95, 780, 'out'], [1.5, 830, 'io']]);
  const capa = kf(u, [[0, 0.1], [0.7, 0.35], [1.0, 1, 'back'], [1.5, 0.85]]);
  return (
    <Palco t={T} cam={{ x: 540, y: kf(u, [[0, 700], [1.0, 880], [1.5, 890]]), z: kf(u, [[0, 1.0], [1.5, 1.16, 'lin']]), rot: kf(u, [[0, -3], [1.5, 1.5, 'lin']]) }} tremor={3 + eco(u, 0.95, 1, 5) * 8}>
      <Camada prof={0.12}><Ceu t={T * 2} k={1} />{[[120, 260, 1.7], [900, 180, 1.9], [500, 60, 1.5], [980, 620, 1.2], [60, 700, 1.3]].map(([x, y, s], i) => <Nuvem key={i} x={x + osc(T, 0.2, 18, i * 0.2)} y={y} s={s} cor="#6B3FB0" sombra="#4B2390" />)}<Foco x={540} y={560} r={820} cor="#D79BFF" o={0.85} /></Camada>
      <Raio a={[180, 120]} b={[60, 820]} t={T} seed={3} w={10} o={rand(Math.floor(T * 9)) > 0.72 ? 1 : 0} cor="#D9A8FF" /><Raio a={[930, 80]} b={[1010, 760]} t={T} seed={5} w={10} o={rand(Math.floor(T * 9) + 40) > 0.75 ? 1 : 0} cor="#D9A8FF" />
      <Camada prof={0.55}><Predios seed={3} y={1860} n={8} w={270} hMin={420} hMax={620} lojas x0={-520} noite /><rect x={-900} y={900} width={2900} height={1300} fill="#2A1160" opacity={0.5} /></Camada>
      <Camada>
        <Anel x={540} y={1180} p={(u - 0.9) / 0.7} r={900} cor="#D9A8FF" w={26} achat={0.35} />
        <ellipse cx={540} cy={d + 420} rx={260 + osc(T, 1.3, 16)} ry={44} fill="#C08BFF" opacity={0.35} />
        <Particulas t={T} modo="sobe" cor="#B9A6D6" n={14} pedra />
        <Solto d={GRAVITUS} t={T} cx={540} cy={d - 60} s={0.88} flutua capa={capa} contraluz="#E3B8FF" brilhoOlhos={1} semPisca expr={[[0, 'decepcao'], [28.65, 'maldade']]} p={{ maoE: kf2(u, [[0, [-100, 240]], [0.8, [-110, 240]], [1.05, [-350, 70], 'back']]), maoD: kf2(u, [[0, [100, 240]], [0.8, [110, 240]], [1.05, [350, 70], 'back']]), formaE: 'aberta', formaD: 'aberta', cabRot: kf(u, [[0, 0], [0.7, 6], [1, -2]]) }} />
      </Camada>
      <Tinta cor="#0F0528" o={0.55 * (1 - ramp(u, 0.35, 0.95))} />
      <Vinheta o={0.6} cor="#12042E" />
    </Palco>
  );
};

/** 19 · GRAVITUS */
export const Nome: C = ({ T }) => {
  const u = T - 29.25;
  return (
    <Palco t={T} cam={{ x: 540, y: 960, z: kf(u, [[0, 1.0], [0.88, 1.1, 'lin'], [0.98, 1.3, 'back'], [1.65, 1.36, 'lin']]), rot: kf(u, [[0, 0], [0.9, 0], [1.0, -3, 'back']]) }} tremor={u > 0.93 ? 16 * Math.exp(-6 * (u - 0.93)) : 0.5}>
      <Raios t={T * 1.4} c1="#1D0F45" c2={u > 0.93 ? '#6A2BD9' : '#331A78'} cy={980} centro={u > 0.93 ? '#D9A8FF' : '#7A3FF2'} />
      <Camada><Personagem d={GRAVITUS} t={T} x={540} y={2150} s={1.4} sombra={false} capa={0.9} contraluz="#C08BFF" brilhoOlhos={kf(u, [[0, 0.5], [0.85, 0.5], [0.98, 1.5, 'back'], [1.6, 1.1]])} semPisca expr={[[0, 'desconfianca'], [30.12, 'maldade']]} olhar={kf2(u, [[0, [0.5, 0.3]], [0.8, [0.5, 0.3]], [0.95, [0, 0]]])} p={{ cabRot: kf(u, [[0, 7], [0.8, 8], [0.98, -3, 'back']]), cabY: kf(u, [[0, 18], [0.8, 26], [0.98, 0, 'back']]) }} /></Camada>
      <LinhasVel t={T} ang={90} o={u > 0.93 ? 0.35 : 0} cor="#D9A8FF" />
      <Etiqueta txt="GRAVITUS" x={540} y={400} t={u} t0={0.93} tam={138} rot={-6} cor="#9B5CFF" corTxt="#fff" />
      <Vinheta o={0.6} cor="#0C0322" />
    </Palco>
  );
};
void Bolha; void Vapor; void Calcadao; void caminhada; void poseAndar; void PROFE; void TOM; void Raios;
