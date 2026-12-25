import React from 'react';
import { E, clamp, eco, kf, kf2, mix, mola, osc, ramp, rand, TAU } from '../../../animations/anim';
import { caminhada, velocidade } from '../../../animations/anim';
import { Camada, Palco } from '../../../camera/Camera';
import { Personagem, poseAndar, PropsPers } from '../../../characters/Personagem';
import { COR } from '../../../config/tema';
import { BIA, DONA, FAISCA, FORTE, GELO, IRMAO, LEO, MAE, NINA, PAI, PROFE, TOM, VOADOR } from '../../../config/personagens';
import { Anel, Foco, Fogo, LinhasVel, Onomatopeia, Particulas, Poeira, Poof, Raio, Raios, Tinta, Vapor, Vinheta } from '../../../effects/Efeitos';
import { Calcadao, Ceu, Predios, Rua } from '../../../environments/Cidade';
import { Balao, Cozinha, Lustre, Relogio } from '../../../environments/Interiores';
import { Praca } from '../../../environments/Praca';
import { Arvore, Banco, Carro, Miojo, Pirulito, Pizza, Poste } from '../../../props/Objetos';

type C = React.FC<{ T: number }>;
/** gira o personagem em torno do meio do corpo (voo, queda, flutuação) */
export const Solto: React.FC<PropsPers & { cx: number; cy: number; giro?: number }> = ({ cx, cy, giro = 0, s = 1, ...q }) => {
  const h = (q.d.pernas + q.d.tronco * 0.6);
  return <g transform={`translate(${cx} ${cy}) rotate(${giro}) scale(${s})`}><Personagem {...q} x={0} y={h} sombra={false} /></g>;
};

/** 01–03 · a cidade inteira tem poder… menos o Léo */
export const Abertura: C = ({ T }) => {
  const olham = T > 3.12; // todos param e encaram
  const tm = olham ? 3.12 + (T - 3.12) * 0.12 : T;
  const z = kf(T, [[0, 2.62], [0.5, 2.8, 'lin'], [0.58, 2.86], [0.98, 1.06, 'outExpo'], [2.95, 1], [3.2, 1.0], [3.75, 1.9, 'back'], [4.4, 2.05, 'lin']]);
  const cy = kf(T, [[0, 1128], [0.55, 1122], [0.98, 975, 'outExpo'], [2.95, 960], [3.2, 960], [3.75, 1105, 'back'], [4.4, 1112]]);
  // voador em arco
  const u = ((tm * 0.42 + 0.02) % 1); const vx = mix(-260, 1340, u), vy = 640 - Math.sin(u * Math.PI) * 330;
  const ang = Math.atan2(-Math.cos(u * Math.PI) * Math.PI * 330, 1600) * 57.3;
  // teleporte da dona
  const tp = Math.floor((tm + 0.35) / 1.15), tu = (tm + 0.35) - tp * 1.15; const px = [600, 420, 660, 450][tp % 4];
  const lift = osc(tm, 0.8, 10);
  const enc = ramp(T, 3.2, 3.7, 'back');
  const desf = kf(T, [[0, 7], [0.55, 7], [0.85, 0], [3.3, 0], [3.7, 3.5]]); // foco: o fundo entra e sai
  return (
    <Palco t={T} cam={{ x: 540, y: cy, z }} tremor={kf(T, [[0, 1.5], [0.55, 1.5], [0.98, 7], [1.3, 0]])}>
      <Praca t={tm} desf={desf} />
      <Camada prof={0.92} desf={desf * 0.6}>
        {/* mais gente da cidade, cada um com o seu poder */}
        <Personagem d={GELO} t={tm} x={300} y={1262} s={0.34} vira={0.2} expr={olham ? 'desconfianca' : 'feliz'} olhar={olham ? [0.6, 0.3] : [0.2, -0.6]} p={{ maoD: [150, -70 + osc(tm, 0.8, 14)], formaD: 'aberta', rotD: -80 }} />
        {[0, 1, 2, 3].map((i) => { const a = tm * 2.4 + (i / 4) * TAU; return <path key={i} d="M0 -26 L12 0 L0 26 L-12 0 Z" transform={`translate(${362 + Math.cos(a) * 44} ${1010 + Math.sin(a) * 20}) rotate(${a * 40})`} fill="#D6F5FF" stroke={COR.linha} strokeWidth={5} strokeLinejoin="round" />; })}
        <Solto d={TOM} t={tm} cx={742} cy={935 + osc(tm, 0.5, 26)} s={0.35} giro={osc(tm, 0.3, 10)} flutua expr={olham ? 'desconfianca' : 'radiante'} olhar={olham ? [-0.5, 0.7] : undefined} p={{ maoE: [-190, -40], maoD: [190, -40], formaE: 'aberta', formaD: 'aberta' }} />
        <Personagem d={BIA} t={tm} x={776} y={1262} s={0.35} vira={-0.2} expr={olham ? 'desconfianca' : 'feliz'} olhar={olham ? [-0.7, 0.3] : [0.2, -0.3]} p={{ maoE: [-170, 0], maoD: [170, 0], formaE: 'aberta', formaD: 'aberta' }} />
        {!olham && <Raio a={[722, 1118]} b={[838, 1118]} t={tm} w={7} amp={30} />}
        <Personagem d={PROFE} t={tm} x={60} y={1268} s={0.36} vira={0.3} expr={olham ? 'desconfianca' : 'neutro'} olhar={olham ? [0.8, 0.3] : [0.2, -0.8]} p={{ maoD: [120, -130], formaD: 'aponta', rotD: -90, cotD: -0.5 }} />
        <g transform={`translate(110 ${1000 + osc(tm, 0.9, 12)}) rotate(${osc(tm, 0.6, 14)}) scale(.55)`}><Banco /></g>
        <Personagem d={NINA} t={tm} x={1024} y={1262 - Math.abs(osc(tm, 0.7, 120))} s={0.33} expr={olham ? 'desconfianca' : 'radiante'} p={{ maoE: [-170, -110], maoD: [170, -110], formaE: 'aberta', formaD: 'aberta' }} />
        {/* fundo: teleporte */}
        <Poof x={px} y={1200} p={tu / 0.42} s={0.9} cor="#D9B8FF" n={8} />
        <Personagem d={DONA} t={tm} x={px} y={1290} s={0.36 * E.back(clamp(tu / 0.2))} expr={olham ? 'desconfianca' : 'radiante'} olhar={olham ? [0, 0.4] : undefined} p={{ maoE: [-150, 30], maoD: [150, 30], formaE: 'aberta', formaD: 'aberta' }} />
        <Poof x={px} y={1200} p={(tu - 0.95) / 0.42} s={0.9} cor="#D9B8FF" n={8} />
      </Camada>
      {/* voador */}
      <Camada prof={0.85}>
        {[1, 2, 3].map((i) => <path key={i} d={`M${vx - 170 - i * 60} ${vy + 40 - i * 34 + ang * -1.2 * i} l-150 ${-ang * 2.2}`} stroke="#fff" strokeWidth={13 - i * 2} strokeLinecap="round" opacity={0.75} />)}
        <Solto d={VOADOR} t={tm} cx={vx} cy={vy} s={0.5} giro={72 + ang} vista="lado" vira={0.55} expr="radiante" p={{ cabRot: -56, maoD: [16, -228], maoE: [-70, 190], formaD: 'punho', atrasD: true, peE: [-8, 18, 20], peD: [8, -14, 24] }} capa={1} />
      </Camada>
      <Camada>
        {/* forte com o carro */}
        <Personagem d={FORTE} t={tm} x={196} y={1452} s={0.58} expr={olham ? 'desconfianca' : 'feliz'} vira={olham ? 0.5 : 0} olhar={olham ? [0.9, 0.3] : undefined} p={{ maoE: [-150, -170 - lift * 0.6], maoD: [150, -170 - lift * 0.6], cotE: 0.7, cotD: 0.7, formaE: 'aberta', formaD: 'aberta', rotE: -90, rotD: -90, sq: 1 - lift * 0.002, quadril: -lift * 0.7 + 6, cabY: 8 }} />
        <Carro x={196} y={1036 - lift} s={0.86} cor="#F0483E" rot={osc(tm, 0.8, 2, 0.1)} />
        {/* menina do fogo */}
        <Personagem d={FAISCA} t={tm} x={892} y={1470} s={0.62} expr={olham ? 'desconfianca' : 'feliz'} vira={-0.3} olhar={olham ? [-0.9, 0.3] : [-0.2, -0.4]} luzRosto={{ cor: '#FFB04A', o: 0.35 }} p={{ maoE: [-218, 60 + osc(tm, 0.9, 12)], maoD: [214, 40 + osc(tm, 0.9, 12, 0.4)], formaE: 'aberta', formaD: 'aberta', rotE: -90, rotD: -90 }} />
        <Fogo x={754} y={1218 + osc(tm, 0.9, 7)} s={olham ? 0.3 : 0.7} t={tm} />
        <Fogo x={1026} y={1206 + osc(tm, 0.9, 7, 0.4)} s={olham ? 0.28 : 0.66} t={tm + 0.4} />
      </Camada>
      <Tinta cor="#1A1140" o={enc * 0.34} />
      <Camada>
        <Foco x={540} y={1130} r={520} o={0.28 + enc * 0.35} />
        <Personagem d={LEO} t={T} x={540} y={1590} s={0.8}
          expr={[[0, 'medo'], [0.3, 'susto'], [1.15, 'medo'], [1.9, 'surpresa'], [3.15, 'vergonha']]}
          olhar={kf2(T, [[0, [0, 0]], [0.22, [-0.5, 0]], [0.45, [0, 0]], [1.05, [0, -0.1]], [1.25, [-0.8, -0.2]], [1.75, [-0.8, -0.2]], [1.95, [0.8, -0.1]], [2.4, [0.8, -0.1]], [2.6, [0, -0.7]], [2.95, [0, -0.6]], [3.15, [0, 0]], [3.45, [-0.7, 0]], [3.75, [0.7, 0]], [4.0, [0, 0]]])}
          tremor={T < 1 ? 0.8 : 0.25}
          p={{ maoE: kf2(T, [[0, [-60, 96]], [3.15, [-66, 104]], [3.55, [-34, 80], 'back']]), maoD: kf2(T, [[0, [60, 92]], [3.15, [66, 100]], [3.55, [34, 72], 'back']]), formaE: 'punho', formaD: 'punho', cotE: -1, cotD: -1, inclina: kf(T, [[0, 0], [1.1, 0], [1.3, -3], [1.75, -3], [1.98, 3], [2.4, 3], [2.7, 0]]), cabRot: kf(T, [[0, 0], [1.1, 0], [1.3, -9], [1.75, -8], [1.98, 9], [2.45, 8], [2.7, 0]]), cabY: kf(T, [[0, 0], [2.4, 0], [2.65, -10], [3.1, -8], [3.5, 26, 'back']]), sq: 1 - enc * 0.07 }} vira={kf(T, [[1.1, 0], [1.3, -0.5], [1.75, -0.5], [1.98, 0.5], [2.45, 0.5], [2.7, 0]])} />
      </Camada>
      <Onomatopeia txt="PUF!" x={330} y={900} t={T} t0={1.95} dur={0.55} tam={74} cor="#E3C6FF" />
      <Vinheta o={0.38 + enc * 0.42} cy={0.55} r={0.8 - enc * 0.16} />
    </Palco>
  );
};

/** 04 · o pai voa… e quase conhece o poste */
export const PaiVoa: C = ({ T }) => {
  const u = T - 4.25;
  const pos = kf2(u, [[-0.2, [-420, 1330]], [0.3, [170, 960]], [0.72, [560, 800], 'out'], [0.86, [596, 800], 'out'], [1.05, [520, 830], 'back'], [1.4, [500, 850]]]);
  const freio = ramp(u, 0.68, 0.92, 'back');
  const giro = mix(66 - u * 14, -8, freio) + eco(u, 0.92, 2.6, 4) * 14;
  return (
    <Palco t={T} cam={{ x: kf(u, [[-0.2, 470], [0.8, 560], [1.4, 590]]), y: kf(u, [[-0.2, 1010], [0.8, 900]]), z: kf(u, [[-0.2, 1.05], [0.6, 1.08], [0.95, 1.24, 'back'], [1.4, 1.27]]) }} tremor={eco(u, 0.8, 1, 8) > 0 ? 7 * Math.exp(-8 * (u - 0.8)) : 0}>
      <Camada prof={0.12}><Ceu t={T} /></Camada>
      <Camada prof={0.5}><Predios seed={21} y={1370} n={10} w={210} hMin={420} hMax={760} x0={-420} /><rect x={-900} y={0} width={2900} height={1400} fill="#CDEBFA" opacity={0.42} /></Camada>
      <Camada prof={0.74}><rect x={-900} y={1380} width={2900} height={800} fill="#B9A79C" /><Predios seed={5} y={1430} n={8} w={280} hMin={460} hMax={720} lojas x0={-620} /></Camada>
      <Camada prof={0.95}><Calcadao y={1440} /><Rua y={1640} h={420} /><Arvore x={60} y={1500} s={1.1} t={T} cor="#7CC872" /></Camada>
      <LinhasVel t={T} ang={-24 * (1 - u)} o={0.6 * (1 - freio)} />
      <Camada>
        <g transform={`rotate(${eco(u, 0.84, 5, 5) * 2.4} 800 1560)`}><Poste x={800} y={1560} s={1.5} /></g>
        <Solto d={PAI} t={T} cx={pos[0]} cy={pos[1]} s={0.84} giro={giro} vista="lado" vira={0.5} semPisca
          expr={[[0, 'feliz'], [4.25 + 0.6, 'desespero'], [4.25 + 1.12, 'vergonha']]} olhar={[0.7, freio > 0.2 ? -0.1 : -0.5]}
          p={{ cabRot: mix(-46, 0, freio), maoD: [mix(20, 176, freio), mix(-260, 26, freio)], maoE: [mix(-60, 150, freio), mix(250, -90, freio)], atrasD: freio < 0.5, formaD: freio > 0.4 ? 'aberta' : 'punho', formaE: freio > 0.4 ? 'aberta' : 'relax', rotD: freio > 0.4 ? -50 : undefined, rotE: freio > 0.4 ? -60 : undefined, peE: [mix(-10, 90, freio), mix(20, -20, freio), mix(20, -30, freio)], peD: [mix(10, 130, freio), mix(-14, -60, freio), mix(24, -40, freio)], inclina: mix(0, -14, freio) }} />
        {freio > 0.4 && u < 1.05 && [0, 1, 2, 3, 4].map((i) => { const a = (-0.9 + i * 0.45); const r = 120 + ramp(u, 0.86, 1.05, 'out') * 60; return <path key={i} d={`M${745 + Math.cos(Math.PI + a) * r} ${700 + Math.sin(Math.PI + a) * r} l${Math.cos(Math.PI + a) * 46} ${Math.sin(Math.PI + a) * 46}`} stroke={COR.amareloForte} strokeWidth={15} strokeLinecap="round" />; })}
      </Camada>
      <Onomatopeia txt="OPA!" x={360} y={430} t={u} t0={0.88} dur={0.52} tam={130} rot={-10} />
      <Vinheta o={0.34} />
    </Palco>
  );
};

/** 05 · a mãe lê a pizza dentro da cabeça do pai */
export const MaeLe: C = ({ T }) => {
  const u = T - 5.5;
  const bal = mola(u, 0.72, 2.4, 6.5);
  const pega = ramp(u, 1.42, 1.6, 'back');
  return (
    <Palco t={T} cam={{ x: kf(u, [[0, 690], [0.45, 660], [0.95, 470, 'io'], [2.1, 500]]), y: kf(u, [[0, 960], [0.45, 950], [0.95, 860]]), z: kf(u, [[-0.2, 1.5], [0.45, 1.56, 'lin'], [0.95, 1.1, 'io'], [2.1, 1.18, 'lin']]) }}>
      <Camada prof={0.72} desf={0}><Cozinha /><Lustre t={T} x={300} y={60} /></Camada>
      <Camada>
        <Foco x={360} y={640} r={560} o={0.45 * bal} />
        <Personagem d={PAI} t={T} x={286} y={1720} s={0.8} vira={mix(-0.35, 0.55, pega)} olhar={[mix(-0.3, 0.9, pega), mix(-0.8, 0, pega)]} expr={[[0, 'orgulho'], [6.92, 'vergonha']]} p={{ maoE: [-60, 210], maoD: [66, 214], cotE: 0.8, cotD: 0.8, cabRot: mix(-7, 7, pega), sq: 1 - pega * 0.03 }} />
        {/* ondas do pensamento */}
        {[0, 1, 2, 3].map((i) => { const p = (T * 1.5 + i / 4) % 1; return <path key={i} d={`M${mix(612, 400, p)} ${mix(960, 700, p) - 60} q-46 40 -10 ${118 - p * 30}`} fill="none" stroke="#FF8FC4" strokeWidth={15} strokeLinecap="round" opacity={Math.sin(p * Math.PI) * 0.95} transform={`rotate(${22} ${mix(612, 400, p)} ${mix(960, 700, p)})`} />; })}
        <Personagem d={MAE} t={T} x={800} y={1700} s={0.86} vira={-0.55} olhar={[-0.8, kf(u, [[0, 0], [0.5, 0], [0.9, -0.5], [1.4, -0.5], [1.55, 0.05]])]} expr={[[0, 'foco'], [6.35, 'surpresa'], [6.9, 'desconfianca']]}
          p={{ maoE: kf2(u, [[0, [-206, -128]], [1.35, [-206, -128]], [1.6, [-120, 150], 'back']]), maoD: kf2(u, [[0, [188, -128]], [1.35, [188, -128]], [1.6, [122, 150], 'back']]), formaE: u < 1.4 ? 'aponta' : 'punho', formaD: u < 1.4 ? 'aponta' : 'punho', rotE: u < 1.4 ? -20 : 20, rotD: u < 1.4 ? 200 : 160, cotE: u < 1.42 ? -1 : 1, cotD: u < 1.42 ? -1 : 1, naFrente: u < 1.4, cabRot: kf(u, [[0, -6], [1.3, -4], [1.6, -11, 'back']]), inclina: kf(u, [[0, -3], [1.3, -3], [1.6, -8, 'back']]) }} />
        <Balao x={400} y={520} s={bal * 0.98} t={T} lado={-1}><g transform={`translate(0 -14) rotate(${osc(T, 0.7, 7)}) scale(${0.95 + osc(T, 1.4, 0.03)})`}><Pizza /></g>{[[-130, -70], [126, -40], [-110, 50]].map(([x, y], i) => <path key={i} d="M0 -20 L5 -5 L20 0 L5 5 L0 20 L-5 5 L-20 0 L-5 -5 Z" transform={`translate(${x} ${y}) scale(${1 + osc(T, 1.8, 0.4, i * 0.3)})`} fill={COR.amareloForte} />)}</Balao>
      </Camada>
      <Vinheta o={0.36} />
    </Palco>
  );
};

/** 06 · o irmão para o tempo por causa de um pirulito */
export const IrmaoTempo: C = ({ T }) => {
  const u = T - 7.6, F0 = 0.62, F1 = 2.2; // janela congelada
  const cong = u > F0 && u < F1; const k = ramp(u, F0, F0 + 0.1, 'out') * (1 - ramp(u, F1, F1 + 0.12, 'out'));
  const tw = u < F0 ? T : u < F1 ? 7.6 + F0 : T - (F1 - F0); // relógio do mundo
  const cic = 2.75, v = velocidade(cic, 58) * 0.94; const D = 300;
  const ida = clamp((u - (F0 + 0.14)) * v / D), volta = clamp((u - (F0 + 0.98)) * v / D);
  const andando = (ida > 0 && ida < 1) || (volta > 0 && volta < 1);
  const x = 262 + D * ida - D * volta, vindo = volta > 0;
  const pegou = u > F0 + 0.88;
  const fase = (u - F0) * cic;
  const w = poseAndar(caminhada(fase, 58, 34), 172, 0.8);
  const est = ramp(u, F0 + 0.6, F0 + 0.8, 'out') * (1 - ramp(u, F0 + 0.86, F0 + 1.0));
  const morde = ramp(u, F1 + 0.02, F1 + 0.12, 'in');
  const base = { d: IRMAO, t: T, y: 1690, s: 0.94 };
  return (
    <Palco t={T} cam={{ x: kf(u, [[0, 380], [0.4, 400], [0.7, 540]]), y: kf(u, [[0, 1080], [0.7, 985]]), z: kf(u, [[-0.2, 1.38], [0.45, 1.42], [0.75, 1.06], [2.2, 1.12, 'lin'], [2.5, 1.16]]) }}>
      <Camada prof={0.75}><Cozinha /><Relogio x={890} y={300} s={0.95} seg={tw * 8} /><Lustre t={tw} x={120} y={30} /></Camada>
      <Camada>
        {/* suco no ar */}
        <g transform={`translate(${kf(tw, [[7.6, 520], [8.3, 548]])} ${kf(tw, [[7.6, 960], [8.22, 1130, 'in'], [8.5, 1500, 'in']])}) rotate(${kf(tw, [[7.6, 0], [8.22, 74], [8.5, 130]])})`}><path d="M-36 -50 L36 -50 L28 46 L-28 46 Z" fill="#D8F1FB" stroke={COR.linha} strokeWidth={6} strokeLinejoin="round" /><path d="M-32 -10 L32 -10 L28 46 L-28 46 Z" fill="#FF9F2E" /></g>
        {[[50, -50, 22], [96, -86, 15], [120, -20, 18], [160, -70, 11]].map(([a, b, r], i) => <circle key={i} cx={560 + a * ramp(tw, 7.9, 8.22, 'out')} cy={1130 + b * ramp(tw, 7.9, 8.22, 'out') + (tw > 8.22 ? (tw - 8.22) * 1500 : 0)} r={r * ramp(tw, 7.9, 8.1)} fill="#FF9F2E" stroke={COR.linha} strokeWidth={5} />)}
        <Personagem d={LEO} t={tw} x={800} y={1720} s={0.86} congelado={cong} vira={-0.45} olhar={u > F1 + 0.1 ? [-0.2, 0.5] : [-0.6, 0.4]} semPisca
          expr={[[0, 'feliz'], [7.6 + F1 + 0.14, 'surpresa'], [7.6 + F1 + 0.3, 'confusao']]} fala={u < F1 ? 0.7 : 0}
          p={{ maoE: [-120, kf(u, [[0, 60], [0.5, 6], [F1, 6], [F1 + 0.1, -34, 'in'], [F1 + 0.3, 10]])], cotE: -0.6, formaE: 'segura', naFrente: true, maoD: [96, 210], cabRot: -4 - morde * 10, cabX: -morde * 16, cabY: morde * 14 }}
          itemE={!pegou ? <g transform="translate(-6 -30) rotate(-14) scale(.95)"><Pirulito /></g> : <g />} />
      </Camada>
      <Tinta cor="#4CB6FF" o={k * 0.34} />
      {k > 0 && <Camada><Anel x={262} y={1300} p={ramp(u, F0, F0 + 0.5, 'lin')} r={1300} cor="#DDF6FF" w={30} /></Camada>}
      <Camada>
        {!andando ? (
          <Personagem {...base} x={x} vira={vindo ? -0.1 : 0.55} olhar={vindo ? [0, 0] : [0.7, -0.4]} expr={u < F0 ? 'maldade' : vindo ? 'radiante' : 'maldade'}
            p={u < F0 + 0.14 ? { maoD: kf2(u, [[0, [120, 120]], [0.3, [128, 60], 'back'], [0.52, [128, 74]], [0.62, [138, -60], 'back']]), formaD: u > 0.52 ? 'aponta' : 'punho', rotD: -80, maoE: [-116, 116], cotE: 1 } : vindo ? { maoD: [96, -20 + osc(T, 3, 14)], formaD: 'segura', cotD: 1, maoE: [-116, 116], sq: 1 + osc(T, 3, 0.03) } : { maoD: [128, mix(80, -150, est)], cotD: 0.2, inclina: est * 8, peE: [0, 0, est * 22], peD: [0, 0, est * 16], quadril: -est * 26 }}
            itemD={vindo ? <g transform="translate(6 -30) scale(.9)"><Pirulito /></g> : undefined} />
        ) : (
          <Personagem {...base} x={x} vista="lado" vira={0.65} flip={vindo} expr={vindo ? 'radiante' : 'maldade'} p={{ ...w, ...(vindo ? { maoD: [92, 10], formaD: 'segura' as const, cotD: 0.6 } : {}) }} itemD={vindo ? <g transform="translate(6 -30) scale(.9)"><Pirulito /></g> : undefined} />
        )}
      </Camada>
      <Onomatopeia txt="NHAC!" x={620} y={620} t={u} t0={F1 + 0.1} dur={0.32} tam={110} />
      <Vinheta o={0.36} />
    </Palco>
  );
};

/** 07 · "E eu?" */
export const EEu: C = ({ T }) => {
  const u = T - 10.1;
  return (
    <Palco t={T} cam={{ x: 540, y: kf(u, [[0, 900], [0.85, 880]]), z: kf(u, [[0, 1.06], [0.9, 1.2, 'lin']]) }}>
      <Camada prof={0.7} desf={9}><Cozinha /></Camada>
      <Camada><Foco x={540} y={800} r={680} o={0.5} /><Personagem d={LEO} t={T} x={540} y={1880} s={1.5} vira={0.15} expr={[[0, 'confusao'], [10.26, 'surpresa'], [10.62, 'vergonha']]} olhar={kf2(u, [[0, [-0.3, 0.7]], [0.14, [-0.3, 0.7]], [0.24, [0, 0]], [0.9, [0, 0]]])} p={{ maoD: kf2(u, [[0, [96, 180]], [0.12, [120, 200]], [0.32, [30, 92], 'back']]), formaD: 'aponta', rotD: 190, cotD: 0.9, maoE: [-110, 214], cabRot: kf(u, [[0, 8], [0.2, 8], [0.4, -8, 'back']]) }} /></Camada>
      <Vinheta o={0.45} />
    </Palco>
  );
};

/** 08 · toda a energia do universo se junta… */
export const Energia: C = ({ T }) => {
  const u = T - 10.92, p = ramp(u, 0, 0.93, 'in');
  return (
    <Palco t={T} cam={{ x: 540, y: 1000, z: 1 + p * 0.3 }} tremor={3 + p * 15}>
      <Raios t={T * 2.4} c1="#4A1FA8" c2="#7A3FF2" cy={1080} centro="#FFE9A0" n={18} />
      <Particulas t={T} modo="suga" cor="#FFF1A8" cx={540} cy={1130} r={950} n={38} />
      <Camada>
        {[0, 1, 2, 3].map((i) => <Raio key={i} a={[540 + [-420, 430, -360, 380][i], [560, 640, 1500, 1460][i]]} b={[540 + [-120, 130, -130, 140][i], 1180]} t={T + i} seed={i} o={u > 0.1 + i * 0.12 ? 1 : 0} />)}
        <Foco x={540} y={1160} r={560 + p * 420 + osc(T, 9, 20)} cor="#FFF3B8" o={0.7 + p * 0.3} />
        <Personagem d={LEO} t={T} x={540} y={1640} s={1.02} tremor={0.8 + p * 1.7} expr={[[0, 'foco'], [11.2, 'esforco'], [11.62, 'furia']]} semPisca luzRosto={{ cor: '#FFE27A', o: 0.25 + p * 0.3 }}
          p={{ maoE: kf2(u, [[0, [-100, 210]], [0.25, [-150, 170], 'back'], [0.75, [-190, 90]], [0.93, [-190, 40]]]), maoD: kf2(u, [[0, [100, 210]], [0.25, [150, 170], 'back'], [0.75, [190, 90]], [0.93, [190, 40]]]), formaE: 'punho', formaD: 'punho', cotE: 0.8, cotD: 0.8, sq: kf(u, [[0, 1], [0.4, 0.94], [0.93, 1.06]]), cabRot: osc(T, 6, 2), cabY: kf(u, [[0, 0], [0.45, 14], [0.93, -8]]) }} />
      </Camada>
      <Tinta cor="#fff" o={ramp(u, 0.8, 0.93, 'in')} />
      <Vinheta o={0.5} cor="#1A0A4A" />
    </Palco>
  );
};

/** 09 · …para fazer um miojo muito bom */
export const MiojoGlorioso: C = ({ T }) => {
  const u = T - 11.85, sobe = mola(u, 0.02, 2.1, 6);
  const by = mix(1250, 1030, sobe);
  return (
    <Palco t={T} cam={{ x: 540, y: kf(u, [[0, 1040], [0.7, 1000], [1.75, 985]]), z: kf(u, [[0, 1.25], [0.28, 1.0, 'back'], [1.75, 1.13, 'lin']]) }}>
      <Raios t={T} c1="#FFB52E" c2="#FFD15C" cy={980} centro="#FFFBE0" n={18} vel={0.035} />
      <Camada>
        <Personagem d={LEO} t={T} x={540} y={1690} s={1.12} expr={[[0, 'orgulho'], [12.95, 'radiante']]} luzRosto={{ cor: '#FFE27A', o: 0.18 }} olhar={u < 0.95 ? [0, 0.5] : [0, 0]}
          p={{ maoE: [-132, mix(200, 138, sobe)], maoD: [132, mix(200, 138, sobe)], naFrente: true, cotE: 0.9, cotD: 0.9, formaE: 'aberta', formaD: 'aberta', rotE: 10, rotD: 170, cabY: -40 + osc(T, 1.6, 4), cabRot: osc(T, 0.8, 4) }} />
        <Vapor x={540} y={by + 140} t={T} s={1.2} />
        <Miojo x={540} y={by + 268 + osc(T, 1.6, 4)} s={0.94 * (1 + eco(u, 0.05, 3, 6) * 0.2)} rot={eco(u, 0.05, 2.6, 4) * 9} t={T} />
        {[[180, 780], [900, 720], [150, 1240], [930, 1200], [250, 520], [830, 470]].map(([x, y], i) => { const s = Math.max(0, osc(T, 0.9, 1, i * 0.19)) * ramp(u, 0.15, 0.4); return <path key={i} d="M0 -50 L11 -11 L50 0 L11 11 L0 50 L-11 11 L-50 0 L-11 -11 Z" transform={`translate(${x} ${y}) scale(${s})`} fill="#fff" stroke={COR.linha} strokeWidth={5} strokeLinejoin="round" />; })}
      </Camada>
      <Onomatopeia txt="TCHARAAAM!" x={540} y={330} t={u} t0={0.12} dur={0.95} tam={128} rot={-6} cor="#fff" />
      <Vinheta o={0.32} cor="#7A3A00" />
    </Palco>
  );
};
void Poeira; void TAU; void rand;
