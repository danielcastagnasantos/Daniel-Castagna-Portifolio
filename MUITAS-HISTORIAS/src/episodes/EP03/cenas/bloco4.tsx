import React from 'react';
import { Camada, Palco } from '../../../camera/Camera';
import { caminhada, clamp, eco, kf, kf2, mix, mola, osc, ramp, rand } from '../../../animations/anim';
import { COR } from '../../../config/tema';
import { CLI1, CRIANCA, Def, DONATHOR, JOAQUIM, LEO, MAE, MARCIA, VET } from '../../../config/personagens';
import { Personagem, poseAndar } from '../../../characters/Personagem';
import { CabecaOrelha, Orelha } from '../../../characters/Orelha';
import { SalaDia } from '../../../environments/Casa';
import { Nuvem } from '../../../environments/Cidade';
import { Praca } from '../../../environments/Praca';
import { ArCond, Cacho, Comodo, CORES, Varalzinho } from '../../../environments/Vizinhanca';
import { BalaoFesta, Bolo, Cadeira, ChapeuFesta, Faixa, Ossinho, Txt } from '../../../props/Festa';
import { Picanha, Prato } from '../../../props/Comida';
import { Carro } from '../../../props/Objetos';
import { Balao } from '../../../environments/Interiores';
import { Confete, Foco, LinhasVel, Onomatopeia, Poeira, Poof, Tinta, Vinheta } from '../../../effects/Efeitos';
import { boca } from '../voz';
import { C, Clarao, naMao, Papel, Pegada, Riscos, S, Social, VULTO } from './comum';

const Suspeito: React.FC<{ T: number; expr: any; olhar?: any; x?: number; suor?: number; cabRot?: number; y?: number }> = ({ T, expr, olhar, x = 620, y = 1560, suor = 0, cabRot }) => <g transform={`translate(${x} ${y})`}><path d="M-130 0 V150 M130 0 V150" {...S} strokeWidth={26} /><rect x={-160} y={-24} width={320} height={50} rx={16} fill="#8A5230" {...S} strokeWidth={9} /><Social t={T} y={-24} sombra={false} expr={expr} olhar={olhar} rabo={0} cabRot={cabRot} tremor={suor * 0.35} />{suor > 0 && [0, 1, 2, 3].map((i) => { const p = (T * 1.2 + i / 4) % 1; return <path key={i} d="M0 -16 C11 0 13 14 0 16 C-13 14 -11 0 0 -16 Z" transform={`translate(${(i % 2 ? 1 : -1) * (118 + p * 34)} ${-440 + p * 150 + i * 12})`} fill="#9BE0FF" {...S} strokeWidth={4} opacity={suor * (1 - p)} />; })}</g>;
const Lampada: React.FC<{ x: number; T: number }> = ({ x, T }) => <g transform={`rotate(${osc(T, 0.4, 2)} ${x} -300)`}><path d={`M${x} -300 V560`} {...S} strokeWidth={9} /><path d={`M${x - 60} 600 L${x - 330} 1780 H${x + 330} L${x + 60} 600 Z`} fill="#FFF3B0" opacity={0.34} /><path d={`M${x - 100} 620 C${x - 90} 540 ${x + 90} 540 ${x + 100} 620 Z`} fill="#3E8E5A" {...S} /></g>;

/** 73,45 – 76,1 · a mãe chega no meio do interrogatório */
export const MaeChega: C = ({ T }) => {
  const x = kf(T, [[73.4, -160], [74.35, 230, 'lin'], [74.5, 244, 'out']]); const anda = T < 74.42;
  return (
    <Palco t={T} cam={{ x: kf(T, [[73.4, 480], [74.5, 520], [76.1, 540]]), y: kf(T, [[73.4, 1050], [76.1, 1030]]), z: kf(T, [[73.4, 1.06], [74.5, 1.1], [76.1, 1.22, 'lin']]) }}>
      <Camada prof={0.9}><SalaDia t={T} tarde={1} semPorta /></Camada><Tinta cor="#1B1040" o={0.34} />
      <Camada><Lampada x={600} T={T} />
        <Suspeito T={T} x={600} expr={[[0, 'heroi'], [74.3, 'desconfiado'], [75.0, 'panico']]} olhar={kf2(T, [[73.4, [0.6, 0]], [74.1, [0.6, 0]], [74.35, [-0.9, -0.2]]])} suor={ramp(T, 74.9, 75.2)} />
        <Personagem d={LEO} t={T} x={920} y={1690} s={0.94} vira={-0.45} expr={[[0, 'raiva'], [74.25, 'esforco']]} fala={boca(T, 74.2, 76.1)} olhar={[-0.8, 0]} p={{ maoE: kf2(T, [[73.4, [-150, 40]], [74.2, [-150, 40]], [74.4, [-190, 60], 'back']]), formaE: 'aponta', maoD: [120, T > 74.8 ? -90 + osc(T, 2, 14) : 150], cotD: -1, formaD: 'aberta', inclina: -6 }} />
        <Personagem d={MAE} t={T} x={x} y={1700} s={0.94} vista={anda ? 'lado' : 'frente'} vira={0.45} expr={[[0, 'neutro'], [74.3, 'surpresa'], [75.3, 'foco']]} olhar={[0.8, 0]} p={anda ? poseAndar(caminhada(T * 1.25, 80, 34), MAE.tronco, 0.6) : { maoE: [-90, 170], maoD: [120, 130], cabRot: eco(T, 74.45, 3, 6) * 4 }} itemE={anda ? undefined : <g transform="translate(-6 30)"><path d="M-70 10 L-60 180 H60 L70 10 Z" fill="#4FBF67" {...S} /><path d="M-36 14 C-40 -60 40 -60 36 14" fill="none" {...S} strokeWidth={10} /><path d="M40 10 L64 -90" stroke="#E0A060" strokeWidth={26} strokeLinecap="round" /></g>} />
      </Camada><Vinheta o={0.48} cor="#0A0620" />
    </Palco>
  );
};
/** 76,1 – 78,45 · a mão na cabeça; silêncio */
export const MaoNaCabeca: C = ({ T }) => {
  const h = kf2(T, [[76.1, [120, 60]], [76.4, [230, -190], 'out'], [76.82, [292, -112], 'in'], [76.9, [292, -100]], [78.4, [292, -104]]]); const liga = ramp(T, 76.85, 77.1); const q = ramp(T, 77.5, 77.7);
  return (
    <Palco t={T} cam={{ x: 560, y: kf(T, [[76.1, 1130], [77.4, 1100], [78.45, 1096]]), z: kf(T, [[76.1, 1.16], [77.4, 1.4, 'lin'], [78.45, 1.52, 'lin']]) }}>
      <Camada prof={0.9}><SalaDia t={T} tarde={1} semPorta /></Camada><Tinta cor="#2A1060" o={0.34 + 0.2 * liga} />
      <Camada><Foco x={620} y={1200} r={600} cor="#FFB3F0" o={0.45 * liga} />
        {liga > 0 && [0, 1, 2, 3].map((i) => { const p = (T * 0.7 + i / 4) % 1; return <ellipse key={i} cx={650} cy={1270} rx={150 + p * 430} ry={130 + p * 380} fill="none" stroke="#FF9BE8" strokeWidth={14 * (1 - p)} opacity={(1 - p) * 0.8 * liga * (1 - q * 0.7)} />; })}
        <Suspeito T={T} x={650} y={1640} expr={[[0, 'panico'], [77.0, 'panico'], [77.7, 'inocente']]} olhar={kf2(T, [[76.1, [-0.5, -0.9]], [77.4, [-0.5, -0.9]], [77.7, [0.9, 0]], [78.0, [0.9, 0]], [78.1, [-0.2, -0.8]]])} suor={1} cabRot={eco(T, 76.84, 4, 6) * 5} />
        <Personagem d={MAE} t={T} x={340} y={1700} s={1.06} vira={0.4} expr={[[0, 'foco'], [76.9, 'dormindo']]} semPisca p={{ maoD: h, formaD: 'aberta', rotD: 40, cotD: 0.8, maoE: [-110, 180], inclina: 4 }} />
      </Camada><Vinheta o={0.56} cor="#14082E" />
    </Palco>
  );
};
/** 78,45 – 82,0 · "Filho… ele tá preocupado." */
export const Preocupado: C = ({ T }) => {
  const v = kf(T, [[78.4, 0.6], [79.0, 0.6], [79.45, 0, 'io']]); const m = naMao(T, 0.5);
  return (
    <Palco t={T} cam={{ x: 540 + m.dx, y: 930 + m.dy, z: kf(T, [[78.4, 1.16], [79.5, 1.26, 'lin'], [80.6, 1.44, 'lin'], [82, 1.66, 'lin']]) }}>
      <Camada prof={0.8} desf={4}><SalaDia t={T} tarde={1} semPorta /></Camada><Tinta cor="#2A1060" o={0.4} />
      <Camada><Foco x={540} y={930} r={600} cor="#FFD9A0" o={0.42} />
        <Personagem d={MAE} t={T} x={540} y={1590} s={1.2} vira={v} semPisca={T > 80.6 && T < 81.6} expr={[[0, 'dormindo'], [78.8, 'surpresa'], [79.7, 'medo'], [80.9, 'triste']]} fala={boca(T, 79.68, 81.8)} olhar={[v * 1.2, 0]} lagrima={clamp((T - 81.0) * 1.5)} p={{ maoE: [-40, 70], maoD: [30, 80], naFrente: true, formaE: 'relax', formaD: 'relax', cabRot: kf(T, [[79.6, 0], [81, 5]]) }} />
      </Camada><Vinheta o={0.6} cor="#0A0620" />
    </Palco>
  );
};
/** 82,0 – 82,95 · "Com o quê, mãe?" */
export const ComOQue: C = ({ T }) => (
  <Palco t={T} cam={{ x: 540, y: 960, z: kf(T, [[82, 1.3], [82.95, 1.5, 'lin']]) }}>
    <Camada prof={0.8} desf={4}><SalaDia t={T} tarde={1} semPorta /></Camada><Tinta cor="#2A1060" o={0.32} />
    <Camada><Foco x={540} y={940} r={600} cor="#FFD9A0" o={0.4} /><Personagem d={LEO} t={T} x={540} y={1640} s={1.16} vira={-0.2} expr={[[0, 'medo'], [82.5, 'desespero']]} fala={boca(T, 82, 83)} olhar={[-0.3, 0]} p={{ maoE: [-60, 50], maoD: [60, 50], naFrente: true, formaE: 'punho', formaD: 'punho', inclina: 4 }} /></Camada><Vinheta o={0.58} cor="#0A0620" />
  </Palco>
);
/** 82,95 – 84,85 · o pensamento: 16:30 */
export const QuatroEMeia: C = ({ T }) => {
  const b = mola(T, 83.2, 2.6, 7); const pi = Math.floor(T * 2.2) % 2;
  return (
    <Palco t={T} cam={{ x: 540, y: kf(T, [[82.9, 1040], [83.5, 960, 'io'], [84.85, 950]]), z: kf(T, [[82.9, 1.2], [83.5, 1.06, 'io'], [84.85, 1.16, 'lin']]) }}>
      <Camada prof={0.85}><SalaDia t={T} tarde={1} semPorta /></Camada><Tinta cor="#2A1060" o={0.38} />
      <Camada>
        <Suspeito T={T} x={650} y={1640} expr={[[0, 'triste'], [84.2, 'desconfiado']]} olhar={T > 84.2 ? [-0.2, -1] : [0.4, -0.5]} suor={1} />
        <Personagem d={MAE} t={T} x={340} y={1700} s={1.06} vira={0.35} expr={[[0, 'medo'], [84.2, 'surpresa']]} fala={boca(T, 82.95, 84.8)} olhar={[0.2, 0]} p={{ maoD: [292, -104], formaD: 'aberta', rotD: 40, cotD: 0.8, maoE: [-120, 60], formaE: 'aberta', inclina: 5 }} />
        <Balao x={600} y={480} s={b * 1.5} t={T} lado={-1}><g transform="translate(0 -20) scale(.9)"><circle r={13} cx={0} cy={0} fill="none" /><rect x={-150} y={-66} width={300} height={140} rx={28} fill="#17324A" {...S} strokeWidth={9} /><Txt y={36} tam={104} cor="#FF6B5A">{pi ? '16:30' : '16 30'}</Txt></g></Balao>
      </Camada><Vinheta o={0.46} cor="#0A0620" />
    </Palco>
  );
};
/** 84,85 – 87,35 · a agenda; depois os dois olham para a câmera */
export const OutroAniversario: C = ({ T }) => {
  const cam = T > 86.42; const m = naMao(T);
  const L: [string, string, number][] = [['15h', 'NIVER DO ROBERTO', 84.95], ['17h', 'NIVER DO ALEXANDRE', 85.5], ['19h', 'PAGODE DO THOR', 86.0]];
  if (!cam) return (
    <Palco t={T} cam={{ x: 540, y: kf(T, [[84.8, 900], [86.4, 920]]), z: kf(T, [[84.8, 0.94], [85.2, 1.04, 'out'], [86.4, 1.12, 'lin']]) }}>
      <Camada><rect x={-500} y={-500} width={2100} height={3000} fill="#FFB3E6" />{[...Array(22)].map((_, i) => <circle key={i} cx={rand(i) * 1300 - 100} cy={(rand(i + 9) * 2200 + T * 40) % 2200 - 100} r={30 + rand(i + 4) * 70} fill="#FFC6EC" />)}
        <CabecaOrelha t={T} x={770} y={mix(560, 316, mola(T, 85.0, 2.4, 7))} s={1.2} expr="heroi" cabRot={-8} />
        <g transform={`translate(540 850) rotate(${-3 + osc(T, 0.5, 0.8)}) scale(${mola(T, 84.85, 2.6, 7)})`}><Papel w={860} h={900}><rect x={-430} y={-450} width={860} height={170} rx={10} fill="#7A3FF2" {...S} strokeWidth={9} /><Txt y={-342} tam={62} cor="#fff">HOJE (AGENDA CHEIA)</Txt>{L.map(([h, n, t0], i) => T > t0 && <g key={i} transform={`translate(0 ${-150 + i * 190}) scale(${mola(T, t0, 3.4, 9)})`}><rect x={-390} y={-74} width={780} height={150} rx={24} fill={i === 1 ? '#FFE27A' : '#EFE9FF'} {...S} strokeWidth={i === 1 ? 10 : 6} /><Txt x={-356} y={24} tam={68} meio={false} cor={COR.vermelho}>{h}</Txt><Txt x={-206} y={20} tam={n.length > 17 ? 46 : 50} meio={false}>{n}</Txt></g>)}<Txt y={404} tam={36} cor="#8C86A8" peso={800}>21h: fingir que dormi na casa do Léo</Txt></Papel></g>
      </Camada><Vinheta o={0.24} />
    </Palco>
  );
  return (
    <Palco t={T} cam={{ x: 540 + m.dx, y: 1010 + m.dy, z: kf(T, [[86.42, 1.14], [86.66, 1.14], [86.74, 1.34, 'out'], [87.04, 1.34], [87.12, 1.62, 'out'], [87.35, 1.6]]) }}>
      <Camada prof={0.85}><SalaDia t={T} tarde={1} semPorta /></Camada>
      <Camada><Personagem d={MAE} t={T} x={300} y={1680} s={1.04} vira={0} semPisca expr="decepcao" olhar={[0, 0]} p={{ maoE: [-90, 170], maoD: [90, 170] }} /><Personagem d={LEO} t={T} x={790} y={1690} s={1.04} vira={0} semPisca expr="decepcao" olhar={[0, 0]} p={{ maoE: [-90, 180], maoD: [90, 180] }} /></Camada><Vinheta o={0.42} />
    </Palco>
  );
};
/** 87,35 – 89,55 · some o corpo, fica a gravata; e a gravata corre */
export const Some: C = ({ T }) => {
  const c = kf(T, [[88.24, 1], [88.34, VULTO, 'in'], [88.42, 0.7], [88.5, VULTO]]); const corre = T > 88.86; const x = kf(T, [[88.86, 560], [89.0, 520, 'out'], [89.5, 1500, 'in']]);
  return (
    <Palco t={T} cam={{ x: kf(T, [[87.3, 560], [88.9, 560], [89.5, 700, 'io']]), y: kf(T, [[88.9, 1060], [89.2, 1190, 'io']]), z: kf(T, [[87.3, 1.3], [88.2, 1.5, 'lin'], [88.34, 1.6, 'back'], [88.86, 1.6], [89.1, 1.1, 'io'], [89.55, 1.08]]) }} tremor={T > 88.9 ? 7 : 0}>
      <Camada prof={0.9}><SalaDia t={T} tarde={1} porta={1} /></Camada>
      <Camada>
        <Personagem d={LEO} t={T} x={210} y={1700} s={0.96} vira={0.5} expr={[[0, 'decepcao'], [88.4, 'susto'], [89.0, 'furia']]} fala={boca(T, 87.3, 89.5)} olhar={[0.9, 0.1]} p={{ maoD: kf2(T, [[87.3, [100, 160]], [88.9, [100, 160]], [89.08, [230, 0], 'back']]), formaD: 'aberta', maoE: [-120, 110], inclina: kf(T, [[88.9, 0], [89.1, 13, 'back']]) }} />
        {!corre ? <g><rect x={400} y={1536} width={320} height={50} rx={16} fill="#8A5230" {...S} strokeWidth={9} /><path d="M430 1586 V1710 M690 1586 V1710" {...S} strokeWidth={26} /><Social t={T} x={560} y={1536} sombra={false} corpo={c} expr={[[0, 'inocente'], [87.9, 'piscadela'], [88.6, 'foco']]} rabo={0.3} sq={1 - ramp(T, 88.6, 88.84) * 0.16} /></g> : <><g transform={`rotate(${ramp(T, 88.9, 89.3) * 74} 700 1700)`}><rect x={400} y={1536} width={320} height={50} rx={16} fill="#8A5230" {...S} strokeWidth={9} /><path d="M430 1586 V1710 M690 1586 V1710" {...S} strokeWidth={26} /></g><Social t={T} x={x} y={1690 - Math.abs(Math.sin(T * 15)) * 26} vista="lado" corpo={0.32} galope={1} fase={T * 3.4} expr="foco" s={1.05} bal={48 + osc(T, 4, 16)} /><Poeira x={x - 190} y={1690} p={ramp(T, 88.9, 89.45, 'lin')} s={1.5} /></>}
        <Poof x={560} y={1300} p={ramp(T, 88.24, 88.76)} s={1.7} />
      </Camada><Vinheta o={0.32} />
    </Palco>
  );
};
/** 89,55 – 91,3 · duas ruas: a gravata na frente, o Léo atrás, um carro freia */
export const Ruas: C = ({ T }) => {
  const k = (T - 89.55) * 1100; const f = T * 2.1; const cx = kf(T, [[90.3, 1500], [90.62, 640, 'out'], [90.7, 656], [91.3, 200, 'in']]);
  return (
    <Palco t={T} cam={{ x: 540, y: 1150, z: kf(T, [[89.5, 1.06], [91.3, 1.1, 'lin']]), rot: osc(T, 1.4, 0.8) }} tremor={T > 90.6 ? 10 * Math.exp(-6 * (T - 90.6)) + 3 : 3}>
      <g transform="translate(0 0)"><PracaCorrida T={T} k={k} /></g>
      <Camada>
        {T > 90.25 && <g transform={`translate(${cx} 1420) rotate(${eco(T, 90.62, 3, 5) * 5})`}><Carro s={1.05} roda={T * 700} flip /></g>}
        <Social t={T} x={800 + osc(T, 0.8, 26)} y={1700 - Math.abs(Math.sin(f * Math.PI * 2)) * 14} s={1.0} vista="lado" corpo={0.34} galope={1} fase={f * 1.5} expr={T > 90.6 ? 'heroi' : 'foco'} olhar={T > 90.6 ? [-0.8, 0] : [0.6, 0]} bal={52 + osc(T, 4.2, 18)} />
        <Personagem d={LEO} t={T} x={270 + osc(T, 0.6, 20)} y={1710} s={0.92} vista="lado" vira={0.7} expr="desespero" fala={boca(T, 89.5, 91.3)} p={{ ...poseAndar(caminhada(f, 120, 70), LEO.tronco, 1.25), inclina: 17 }} />
        <Poeira x={630} y={1700} p={(T * 2.4) % 1} s={1} /><Poeira x={130} y={1712} p={(T * 2.4 + 0.5) % 1} s={1} />
      </Camada>
      <LinhasVel t={T} o={0.45} /><Onomatopeia txt="SKRRRT!" x={560} y={520} t={T} t0={90.5} dur={0.6} tam={140} rot={-7} /><Vinheta o={0.24} />
    </Palco>
  );
};
const PracaCorrida: React.FC<{ T: number; k: number }> = ({ T, k }) => { const w = 1500; const d = k % w; return <><g transform={`translate(${-d * 0.5} 0)`}><Praca t={T} moveis={false} seed={4} bandeiras={false} /></g><Camada prof={1}>{[0, 1, 2].map((i) => <g key={i} transform={`translate(${i * w - d - 200} 0)`}><rect x={0} y={1600} width={w + 4} height={700} fill="#6E6A86" /><rect x={80} y={1812} width={300} height={24} rx={8} fill="#FFE08A" /><rect x={830} y={1812} width={300} height={24} rx={8} fill="#FFE08A" /><g transform="translate(520 1600)"><rect x={-16} y={-300} width={32} height={300} fill="#4B4F63" {...S} /><rect x={-150} y={-390} width={300} height={104} rx={14} fill="#3F8FE0" {...S} /><Txt y={-320} tam={44} cor="#fff">{`RUA ${1 + ((Math.floor(k / w) + i) % 9)}`}</Txt></g></g>)}<path d="M-400 1600 H1600" {...S} /></Camada></>; };
/** 91,3 – 92,3 · a escada */
export const Escada: C = ({ T }) => {
  const u = (T - 91.3) / 1.0; const px = mix(120, 660, u), py = mix(1640, 1180, u); const tr = eco(T, 91.82, 3, 4);
  return (
    <Palco t={T} cam={{ x: mix(420, 640, u), y: mix(1180, 1010, u), z: 1.12, rot: -3 }} tremor={4}>
      <Camada prof={0.8}><rect x={-700} y={-700} width={2700} height={3600} fill="#F6D9A8" />{[...Array(16)].map((_, i) => <path key={i} d={`M-700 ${-200 + i * 150} H2000`} stroke="#EBC88E" strokeWidth={12} />)}<g transform="translate(300 520)"><rect x={-120} y={-150} width={240} height={250} rx={12} fill="#fff" {...S} /><Txt y={-60} tam={42} cor={COR.vermelho}>ELEVADOR</Txt><Txt y={-6} tam={34}>EM OBRAS</Txt><Txt y={52} tam={30} cor="#8C86A8">desde 2019</Txt></g></Camada>
      <Camada>{[...Array(16)].map((_, i) => <rect key={i} x={-300 + i * 120} y={1930 - i * 102} width={2000} height={1400} fill={i % 2 ? '#C98A5E' : '#D9996A'} {...S} />)}<path d="M-200 1500 L1700 -116" {...S} strokeWidth={30} /><path d="M-200 1500 L1700 -116" stroke="#8A5230" strokeWidth={17} />
        <Social t={T} x={px + 430} y={py - 330 - Math.abs(Math.sin(T * 13)) * 40} rot={-38} s={0.8} vista="lado" corpo={VULTO} galope={1} fase={T * 3.4} expr="foco" bal={50 + osc(T, 4, 14)} />
        <Personagem d={LEO} t={T} x={px} y={py + 60} s={0.94} vista="lado" vira={0.7} rot={-tr * 14} expr={[[0, 'esforco'], [91.8, 'desespero']]} fala={boca(T, 91.3, 92.3)} p={{ ...poseAndar(caminhada(T * 2, 90, 90), LEO.tronco, 1.1), inclina: 26 }} />
      </Camada><LinhasVel t={T} ang={-40} o={0.35} /><Vinheta o={0.3} />
    </Palco>
  );
};
/** 92,3 – 93,55 · a porta com luz por baixo */
export const Porta: C = ({ T }) => {
  const a = ramp(T, 93.2, 93.5, 'in');
  return (
    <Palco t={T} cam={{ x: 540, y: kf(T, [[92.3, 1040], [93.5, 960]]), z: kf(T, [[92.3, 1.06], [93.1, 1.22, 'lin'], [93.55, 2.1, 'in']]) }}>
      <Camada><rect x={-700} y={-700} width={2700} height={3600} fill="#4F6F7A" />{[...Array(23)].map((_, i) => <path key={i} d={`M${-700 + i * 120} -700 V1560`} stroke="#5A7C88" strokeWidth={44} />)}<rect x={-700} y={1560} width={2700} height={1300} fill="#8A5A3C" /><path d="M-700 1560 H2000" {...S} />
        <rect x={250} y={420} width={580} height={1140} fill="#3A2418" {...S} strokeWidth={12} /><rect x={290} y={460} width={500} height={1100} fill="#FFF3B0" {...S} /><g transform={`translate(290 0) scale(${1 - a * 0.86} 1)`}><rect y={460} width={500} height={1100} fill="#B5683F" {...S} strokeWidth={9} /><rect x={60} y={530} width={380} height={380} rx={12} fill="#C97F4A" {...S} /><rect x={60} y={980} width={380} height={500} rx={12} fill="#C97F4A" {...S} /><g transform="translate(250 680)"><circle r={90} fill="none" stroke="#4FBF67" strokeWidth={42} /><circle r={112} fill="none" {...S} /><circle r={68} fill="none" {...S} />{[...Array(6)].map((_, i) => <circle key={i} cx={Math.cos(i * 1.05) * 90} cy={Math.sin(i * 1.05) * 90} r={13} fill="#F0483E" />)}</g><Txt x={250} y={870} tam={66} cor="#FFF3D9" borda={COR.linha}>101</Txt><circle cx={440} cy={1000} r={26} fill="#FFC933" {...S} /></g>
        <path d={`M290 1560 L${200 - a * 200} 1960 H${880 + a * 200} L790 1560 Z`} fill="#FFF3B0" opacity={0.45 + 0.12 * Math.sin(T * 20) + a * 0.3} />
        {CORES.slice(0, 4).map((c, i) => <circle key={i} cx={330 + i * 140 + osc(T, 1.3, 40, i * 0.3)} cy={1590 + (i % 2) * 44} r={20} fill={c} opacity={0.7} />)}
        <Pegada x={420} y={1660} s={1.1} rot={10} cor="#3A2418" o={0.7} /><Pegada x={500} y={1610} s={1} rot={6} cor="#3A2418" o={0.7} />
        <Personagem d={LEO} t={T} x={kf(T, [[92.3, 200], [92.62, 480, 'out']])} y={1800} s={1.1} vista="costas" expr="raiva" vira={0.3} p={{ maoD: kf2(T, [[92.3, [80, 170]], [92.7, [80, 170]], [92.92, [200, -40], 'back']]), maoE: [-110, 130], sq: 1 + osc(T, 2.4, 0.016), inclina: a * 10 }} />
      </Camada><Tinta cor="#FFF9DC" o={a * 0.8} /><Vinheta o={0.5} />
    </Palco>
  );
};
type D6 = [Def, number, number, number, number];
const DONOS: D6[] = [[MARCIA, 130, 1500, 0.78, 0.4], [VET, 262, 1350, 0.76, 0.25], [DONATHOR, 836, 1350, 0.76, -0.25], [JOAQUIM, 960, 1500, 0.8, -0.4], [CRIANCA, 830, 1680, 0.94, -0.4]];
/** 93,55 – 97,7 · "PARABÉNS, ALEXANDRE!"; cinco donos se descobrem e todos apontam */
export const Surpresa: C = ({ T }) => {
  const ap = false, nota = T > 96.3, c = 0;
  const canta = T > 95.4 && T < 96.3 ? boca(T, 95.4, 96.4) : 0;
  return (
    <Palco t={T} cam={{ x: 540, y: kf(T, [[93.5, 1000], [95.3, 980], [95.5, 960], [96.6, 965]]), z: kf(T, [[93.5, 1.5], [93.85, 1.0, 'out'], [95.3, 1.05, 'lin'], [95.46, 1.14, 'back'], [96.6, 1.1]]) }} tremor={(T > 95.42 ? 14 * Math.exp(-4 * (T - 95.42)) : 0) + (ap ? 13 * Math.exp(-7 * (T - 96.74)) : 0)}>
      <Camada prof={0.9}><Comodo parede="#7FD1C7" listra="#8CDBD1" roda="#8A5A3C" chao="#D9A866" /><Varalzinho y={190} t={T} /><Faixa y={400} t={T} txt="PARABÉNS, ALEXANDRE!" w={940} cor="#7A3FF2" /><Cacho x={0} y={680} t={T} s={0.9} /><Cacho x={1080} y={680} t={T} s={0.9} seed={2} />
        <Personagem d={CLI1} t={T} x={545} y={1330} s={0.66} expr={[[0, 'neutro']]} olhar={[0, 0]} p={{ maoE: [-90, -90], maoD: [90, -90], naFrente: true, formaE: 'punho', formaD: 'punho' }} /></Camada>
      <Camada>
        {DONOS.map(([d, x, y, s, v], i) => { const al: 1 | -1 = x < 540 ? 1 : -1; const pulo = !nota ? Math.abs(osc(T, 1.4, 34, i * 0.13)) : 0; const P: [number, number] = [240 * al, i === 4 ? -120 : i % 2 ? 40 : 0]; const base: [number, number] = [70 * al, T > 95.4 && !nota ? -190 : 70]; const m: [number, number] = [mix(base[0], P[0], c), mix(base[1], P[1], c)]; const out: [number, number] = [-110 * al, T > 95.4 && !nota ? -170 : 130];
          return <Personagem key={i} d={d} t={T} x={x} y={y - pulo} s={s} vira={ap ? v * 1.4 : nota ? (i % 2 ? -0.5 : 0.5) : v} expr={[[0, 'radiante'], [96.3, 'surpresa'], [96.72, i % 2 ? 'furia' : 'susto']]} fala={canta || (ap ? 0.5 : 0)} semPisca={nota} olhar={ap ? [al * 0.9, 0] : nota ? [(i % 2 ? -1 : 1) * 0.9, 0] : [0, 0]} p={{ maoE: al < 0 ? m : out, maoD: al < 0 ? out : m, formaE: al < 0 && c > 0.4 ? 'aponta' : 'aberta', formaD: al > 0 && c > 0.4 ? 'aponta' : 'aberta', cotE: al < 0 ? 0.4 : 1, cotD: al > 0 ? 0.4 : 1, inclina: c * al * 5, naFrente: ap }} chapeu={<ChapeuFesta y={-140} s={0.74} rot={(i - 2) * 6} cor={CORES[i]} />} />; })}
        <g transform="translate(545 1380)"><Cadeira s={0.86} /><Social t={T} y={-10} s={0.92} sombra={false} corpo={T < 94.2 ? kf(T, [[93.9, VULTO], [94.1, 1]]) : 1} expr={[[0, 'heroi'], [94.4, 'linguinha'], [96.35, 'panico'], [97.1, 'inocente']]} olhar={T > 96.3 ? [osc(T, 1.5, 1), 0] : [0, 0]} rabo={T < 96.3 ? 2 : 0} acess={<ChapeuFesta y={-108} s={0.8} rot={-10} cor="#F0483E" />} pataE={T > 95.4 && !nota ? [-40, -150] : [0, 0]} /></g>
        <g transform="translate(545 1510)"><path d="M-210 -90 H210 L226 130 H-226 Z" fill="#fff" {...S} /><Bolo y={-94} t={T} s={0.56} velas={5} /></g>
        {T < 95.2 && <Personagem d={LEO} t={T} x={kf(T, [[93.8, 300], [94.7, -190, 'io']])} y={1860} s={1.1} vista="costas" vira={0.4} expr="susto" p={{ maoE: [-120, 100], maoD: [120, 100] }} />}
        <g transform={`translate(545 ${kf(T, [[93.5, 1010], [97, 1010]])})`} opacity={0}><Txt tam={10}> </Txt></g>
      </Camada>
      <Camada prof={0.9}><g transform={`translate(545 760) rotate(${osc(T, 0.5, 2)})`}><rect x={-170} y={-62} width={340} height={116} rx={10} fill="#FFFDF2" {...S} strokeWidth={8} /><Txt y={-10} tam={40}>E A MINHA</Txt><Txt y={36} tam={46} cor={COR.vermelho}>VAGA???</Txt></g></Camada>
      {T < 96.6 && <Confete t={T} t0={93.5} n={44} />}{ap && <Riscos T={T} t0={96.74} x={545} y={1010} r={420} n={20} />}<Clarao T={T} t0={93.55} o={0.95} /><Vinheta o={ap ? 0.42 : 0.2} />
    </Palco>
  );
};
/** 96,55 – 97,7 · os donos se descobrem e todos apontam ao mesmo tempo */
export const Apontam: C = ({ T }) => {
  const c = kf(T, [[96.55, 0], [96.68, -0.2, 'out'], [96.8, 1, 'back']]); const ap = T > 96.76; const m = naMao(T, 0.8);
  type Br = [number, number, number, number];
  const F: [Def, number, number, number, number, Br[]][] = [[VET, 206, 1235, 0.72, 0.5, [[282, 985, 742, 1096]]], [DONATHOR, 874, 1235, 0.72, -0.5, [[798, 985, 338, 1096]]], [MARCIA, 146, 1610, 0.8, 0.6, [[226, 1360, 668, 906]]], [JOAQUIM, 934, 1610, 0.8, -0.6, [[854, 1360, 412, 906]]], [CRIANCA, 540, 1640, 0.96, 0, [[470, 1440, 306, 1240], [610, 1440, 774, 1240]]]];
  /** braço elástico: sai do ombro e estica até quase encostar no acusado */
  const Braco: React.FC<{ d: Def; b: Br; k: number }> = ({ d, b: [x0, y0, x1, y1], k }) => { if (c <= 0.02) return null; const u = c * (1 + osc(T, 5, 0.012, k)); const x = mix(x0, x1, u), y = mix(y0, y1, u), ang = (Math.atan2(y1 - y0, x1 - x0) * 180) / Math.PI; const p = `M${x0} ${y0} Q${mix(x0, x, 0.5)} ${mix(y0, y, 0.5) + 36} ${x} ${y}`; return <g fill="none" strokeLinecap="round"><path d={p} stroke={COR.linha} strokeWidth={60} /><path d={p} stroke={d.mangaCurta ? d.pele : d.cor} strokeWidth={46} /><g transform={`translate(${x} ${y}) rotate(${ang})`}><path d="M18 -6 H86" stroke={COR.linha} strokeWidth={36} /><path d="M18 -6 H86" stroke={d.pele} strokeWidth={23} /><circle cx={12} r={39} fill={d.pele} {...S} /><path d="M26 6 q12 6 2 14 M24 22 q10 5 -4 10" {...S} strokeWidth={5} strokeOpacity={0.6} /></g></g>; };
  return (
    <Palco t={T} cam={{ x: 540 + m.dx, y: 1010 + m.dy, z: kf(T, [[96.5, 1.12], [96.68, 1.14], [96.8, 1.0, 'out'], [97.2, 1.02, 'lin'], [97.3, 1.12, 'back'], [97.7, 1.14, 'lin']]) }} tremor={ap ? 14 * Math.exp(-7 * (T - 96.78)) : 0}>
      <Camada prof={0.9}><Comodo parede="#7FD1C7" listra="#8CDBD1" roda="#8A5A3C" chao="#D9A866" /><Varalzinho y={90} t={T} /><Faixa y={250} t={T} txt="PARABÉNS, ALEXANDRE!" w={940} cor="#7A3FF2" /></Camada>
      <Camada><Foco x={540} y={700} r={420} cor="#FFF3C0" o={0.6} />
        <g transform="translate(540 900)"><rect x={-170} y={0} width={340} height={700} rx={16} fill="#D8344A" {...S} strokeWidth={9} /><Social t={T} y={4} s={0.86} sombra={false} expr={[[0, 'panico'], [97.28, 'inocente']]} olhar={[T < 97.25 ? Math.sign(osc(T, 2.4, 1)) * 0.95 : 0, 0]} rabo={0} acess={<ChapeuFesta y={-108} s={0.8} rot={-10} cor="#F0483E" />} /></g>
        {[[0, 1], [2, 3], [4]].map((g, gi) => <React.Fragment key={gi}>{g.map((i) => { const [d, x, y, s, v] = F[i]; return <Personagem key={i} d={d} t={T} x={x} y={y} s={s} vira={v} semPisca expr={[[0, 'surpresa'], [96.74, i % 2 ? 'furia' : 'susto']]} fala={ap ? 0.65 : 0.1} olhar={[v ? Math.sign(v) * 0.9 : osc(T, 1.6, 0.9), 0]} p={{ inclina: c * v * 9, sq: 1 + eco(T, 96.8, 3, 7) * 0.05 }} chapeu={<ChapeuFesta y={-140} s={0.74} rot={(i - 2) * 6} cor={CORES[i]} />} />; })}{g.map((i) => F[i][5].map((b, k) => <Braco key={`${i}${k}`} d={F[i][0]} b={b} k={i * 0.2} />))}</React.Fragment>)}
      </Camada>
      {ap && <Riscos T={T} t0={96.78} x={540} y={940} r={430} n={22} />}<Vinheta o={0.36} />
    </Palco>
  );
};
/** 97,7 – 99,2 · volta para casa com a própria nuvem */
export const Pior: C = ({ T }) => {
  const x = kf(T, [[97.7, 330], [99.2, 700, 'lin']]);
  return (
    <Palco t={T} cam={{ x: kf(T, [[97.7, 420], [99.2, 600, 'lin']]), y: 1080, z: 1.16 }}>
      <Praca t={T} k={0.12} seed={6} moveis bandeiras={false} /><Tinta cor="#1C2A5C" o={0.42} />
      <Camada><Personagem d={LEO} t={T} x={x} y={1640} s={0.94} vista="lado" vira={0.6} expr="triste" fala={boca(T, 97.7, 99.2) * 0.7} olhar={[0.2, 0.8]} p={{ ...poseAndar(caminhada(T * 0.95, 60, 22), LEO.tronco, 0.25), inclina: 12, cabRot: 14 }} chapeu={<ChapeuFesta x={36} y={-150} s={0.8} rot={34} cor="#4FBF67" cor2="#fff" />} />
        <Nuvem x={x + 20} y={720} s={1.5} cor="#7D86A3" sombra="#5F6885" />{[...Array(22)].map((_, i) => { const p = (T * 1.9 + rand(i)) % 1; return <path key={i} d={`M${x - 160 + rand(i + 5) * 360} ${790 + p * 840} l-6 50`} stroke="#BFE0FF" strokeWidth={9} strokeLinecap="round" />; })}
        <g transform={`translate(${x - 60} 1040)`}><BalaoFesta x={-150} y={200 + osc(T, 0.7, 8)} s={0.5} cor="#8C86A8" t={T} fio={360} /></g></Camada>
      <Vinheta o={0.5} cor="#0A1030" />
    </Palco>
  );
};
const MAO: React.CSSProperties = { fontFamily: 'Gochi Hand' };
const Bilhete: React.FC<{ T: number }> = ({ T }) => {
  const L: [string, number, number, number, number][] = [['Fui mora com', 101.65, 102.3, -430, 118], ['o seu Joaquim', 102.3, 103.05, -300, 118], ['pq ele tem ar', 103.2, 103.62, -160, 118], ['condicionado.', 103.62, 104.05, -30, 118], ['É verdade', 104.98, 105.4, 150, 128], ['esse bilete.', 105.4, 106.4, 286, 128]];
  const u = kf(T, [[104.86, 0.05], [105.02, 1.08, 'out'], [105.12, 0.97], [105.22, 1]]);
  const linhas = (a: number, b: number) => L.slice(a, b).map(([txt, t0, t1, y, tam], k) => { const i = a + k; const p = clamp((T - t0) / (t1 - t0)); const w = txt.length * tam * 0.44; return <g key={i} transform={`rotate(${[-2, 1.4, -1, 1.8, -2, 1][i]} 0 ${y})`}>{T > t0 && <rect x={-316} y={y - 80} width={w * p} height={100} rx={16} fill="#FFE27A" opacity={0.85} />}<text x={-310} y={y} style={MAO} fontSize={tam} fill={i > 3 ? '#D8344A' : '#2F4AA8'} stroke={i > 3 ? '#D8344A' : '#2F4AA8'} strokeWidth={3}>{[...txt].map((l, c) => <tspan key={c} dy={c ? (rand(c + i * 20) - rand(c - 1 + i * 20)) * 13 : 0}>{l}</tspan>)}</text></g>; });
  const pauta = (ys: number[], y0: number, y1: number) => <>{ys.map((y) => <path key={y} d={`M-430 ${y} H430`} stroke="#BFD9F2" strokeWidth={6} />)}<path d={`M-340 ${y0} V${y1}`} stroke="#F2A0A0" strokeWidth={6} /></>;
  return <g><rect x={-416} y={-560} width={860} height={640} fill="#000" opacity={0.2} />
    <g transform={`translate(0 40) scale(1 ${u}) translate(0 -40)`}><rect x={-430} y={40} width={860} height={540} fill="#FFF9E3" {...S} strokeWidth={9} />{pauta([110, 240, 370, 500], 40, 580)}<circle cx={-388} cy={380} r={18} fill="#D9A866" {...S} strokeWidth={5} />{linhas(4, 6)}<Ossinho x={316} y={112} s={0.8} rot={-24} cor="#FFC98A" /><text x={-300} y={462} style={MAO} fontSize={72} fill="#8C86A8">ass:</text><rect x={-430} y={40} width={860} height={540} fill="#2A2044" opacity={0.3 * (1 - clamp(u))} /></g>
    <path d="M-430 -580 H430 V40 H-430 Z" fill="#FFF9E3" {...S} strokeWidth={9} />{pauta([-410, -280, -150, -20], -580, 40)}{[-380, 0].map((y) => <circle key={y} cx={-388} cy={y} r={18} fill="#D9A866" {...S} strokeWidth={5} />)}{linhas(0, 4)}
    <path d="M-426 41 H426" stroke="#D9CFB0" strokeWidth={9} />
  </g>;
};
/** 99,2 – 101,6 · o bilhete em cima da mesa */
export const MesaBilhete: C = ({ T }) => (
  <Palco t={T} cam={{ x: kf(T, [[99.2, 460], [100.3, 520, 'io'], [101.6, 560]]), y: kf(T, [[99.2, 1000], [100.4, 1060, 'io'], [101.6, 1230, 'io']]), z: kf(T, [[99.2, 1.0], [100.4, 1.12, 'io'], [101.2, 1.3, 'io'], [101.6, 1.62, 'in']]) }}>
    <Camada prof={0.9}><SalaDia t={T} noite semPorta /></Camada>
    <Camada><Foco x={600} y={1320} r={560} cor="#FFE9B0" o={0.55} />
      <Personagem d={LEO} t={T} x={kf(T, [[99.2, 60], [100.1, 220, 'lin'], [100.2, 226]])} y={1650} s={0.96} vista="lado" vira={0.5} expr={[[0, 'triste'], [100.4, 'surpresa'], [101.0, 'medo']]} fala={boca(T, 99.2, 101.5)} olhar={[0.8, T > 100.4 ? 0.6 : 0.2]} p={T < 100.1 ? { ...poseAndar(caminhada(T * 0.95, 60, 22), LEO.tronco, 0.3), inclina: 9 } : { maoD: kf2(T, [[100.1, [50, 180]], [100.9, [50, 180]], [101.2, [200, 110], 'io']]), maoE: [-40, 180], inclina: 6 }} />
      <g transform="translate(700 1420)"><path d="M-300 20 L-310 330 M300 20 L310 330" {...S} strokeWidth={40} /><path d="M-300 20 L-310 330 M300 20 L310 330" stroke="#8A5230" strokeWidth={26} /><path d="M-370 0 H370 L400 60 H-400 Z" fill="#A9683E" {...S} strokeWidth={9} /><g transform="translate(-20 -6) scale(1 .5) rotate(-5)"><rect x={-110} y={-190} width={220} height={210} fill="#FFF9E3" {...S} strokeWidth={9} /><path d="M-80 -140 H70 M-80 -100 H50 M-80 -60 H76 M-80 -20 H20" stroke="#2F4AA8" strokeWidth={12} strokeLinecap="round" /></g><g transform="translate(210 -4)"><path d="M-60 -70 H60 L46 0 H-46 Z" fill="#F0483E" {...S} /><Txt y={-24} tam={27} cor="#fff">ORELHA</Txt></g></g>
    </Camada><Vinheta o={0.6} cor="#080620" />
  </Palco>
);
/** 101,6 – 107,55 · lê o bilhete; no fim, a patinha assina */
export const Leitura: C = ({ T }) => {
  const st = T > 106.95; const p = ramp(T, 106.86, 106.95, 'in');
  return (
    <Palco t={T} cam={{ x: 540, y: kf(T, [[101.6, 660], [103.0, 700, 'io'], [104.6, 720, 'io'], [104.86, 760], [105.04, 980, 'out'], [106.5, 1010], [106.85, 1160, 'io'], [107.6, 1170]]), z: kf(T, [[101.6, 1.3], [101.9, 1.08, 'out'], [103.1, 1.12, 'lin'], [103.22, 1.18, 'back'], [104.86, 1.2, 'lin'], [105.06, 1.14, 'back'], [106.5, 1.26, 'lin'], [106.85, 1.4, 'io'], [107.6, 1.5, 'lin']]) }} tremor={st ? 13 * Math.exp(-8 * (T - 106.95)) : 0}>
      <Camada><rect x={-600} y={-600} width={2300} height={3300} fill="#A9683E" />{[...Array(10)].map((_, i) => <path key={i} d={`M-600 ${-300 + i * 260} Q540 ${-270 + i * 260} 1700 ${-310 + i * 260}`} stroke="#8F5430" strokeWidth={9} fill="none" />)}<Foco x={540} y={880} r={900} cor="#FFE9B0" o={0.42} />
        <g transform={`translate(540 880) rotate(${-2 + osc(T, 0.4, 0.5)})`}><Bilhete T={T} />
          {T > 106.6 && <g transform={`translate(${mix(420, 150, ramp(T, 106.6, 106.86, 'out'))} ${mix(760, 440, p)}) scale(${mix(1.5, 1, p)})`} opacity={T < 107.2 ? 1 : 1 - ramp(T, 107.2, 107.36)}>{!st && <><path d="M0 0 C60 60 160 180 260 420" stroke={COR.linha} strokeWidth={104} strokeLinecap="round" fill="none" /><path d="M0 0 C60 60 160 180 260 420" stroke="#E39A4B" strokeWidth={88} strokeLinecap="round" fill="none" /><ellipse rx={76} ry={64} fill="#FBE3C2" {...S} /></>}</g>}
          {st && <Pegada x={150} y={446} s={2.7 * (1 + eco(T, 106.95, 4, 8) * 0.12)} rot={-12} cor="#5B2A1E" />}
        </g>
        <g transform={`translate(${kf(T, [[101.6, 130], [107, 118]])} 1530) rotate(24)`}><path d="M-70 200 V20 C-70 -30 70 -30 70 20 V200 Z" fill="#F6C9A0" {...S} strokeWidth={9} /></g><g transform="translate(970 1500) rotate(-24)"><path d="M-70 200 V20 C-70 -30 70 -30 70 20 V200 Z" fill="#F6C9A0" {...S} strokeWidth={9} /></g>
      </Camada>
      {T > 104.95 && T < 106.7 && <g transform={`translate(890 ${1352 + 400 * (1 - mola(T, 104.95, 2.4, 7))}) scale(.54)`}><circle r={200} fill="#FFB3E6" {...S} strokeWidth={14} /><clipPath id="blt"><circle r={196} /></clipPath><g clipPath="url(#blt)"><CabecaOrelha t={T} y={44} s={1.16} expr="heroi" fala={boca(T, 104.9, 106.5)} /></g></g>}
      <Vinheta o={0.4} />
    </Palco>
  );
};
/** 104,12 – 104,86 · "ar-condicionado": o Léo olha para o próprio ventilador */
export const Ventilador: C = ({ T }) => {
  const g = T * 200 + Math.sin(T * 9) * 60;
  return (
    <Palco t={T} cam={{ x: kf(T, [[104.12, 520], [104.86, 560, 'lin']]), y: 1010, z: kf(T, [[104.12, 1.2], [104.86, 1.3, 'lin']]) }}>
      <Camada prof={0.9}><SalaDia t={T} noite semPorta /></Camada>
      <Camada><Foco x={560} y={1050} r={600} cor="#FFE9B0" o={0.45} />
        <Personagem d={LEO} t={T} x={300} y={1640} s={1.04} semPisca vira={kf(T, [[104.12, 0], [104.34, 0.6, 'io']])} expr="decepcao" olhar={kf2(T, [[104.12, [0, 0]], [104.24, [0.95, 0.1]], [104.62, [0.95, 0.1]], [104.7, [0, 0]]])} p={{ maoE: [-90, 180], maoD: [90, 180] }} />
        <g transform={`translate(760 1400) rotate(${osc(T, 7, 2.2)})`}><path d="M0 20 V-300" {...S} strokeWidth={40} /><path d="M0 20 V-300" stroke="#8C86A8" strokeWidth={26} /><path d="M-110 40 C-110 -10 110 -10 110 40 Z" fill="#8C86A8" {...S} />
          <g transform="translate(0 -400)"><circle r={186} fill="#CFE3EE" fillOpacity={0.35} {...S} strokeWidth={13} /><g transform={`rotate(${g})`}>{[0, 120, 240].map((a) => <path key={a} transform={`rotate(${a})`} d="M0 0 C-70 -60 -60 -150 10 -160 C60 -140 50 -60 0 0 Z" fill="#4FA3C7" {...S} />)}</g>{[...Array(12)].map((_, i) => <path key={i} d="M0 -40 V-182" transform={`rotate(${i * 30})`} stroke={COR.linha} strokeWidth={5} />)}<circle r={36} fill="#F0483E" {...S} />
            <g transform="rotate(24) translate(20 120)"><rect x={-110} y={-22} width={220} height={44} fill="#E9DCA8" {...S} strokeWidth={5} /></g><g transform="rotate(-38) translate(-10 -128)"><rect x={-90} y={-20} width={180} height={40} fill="#E9DCA8" {...S} strokeWidth={5} /></g></g>
          {[0, 1].map((i) => { const p = (T * 1.4 + i / 2) % 1; return <path key={i} d={`M${-210 - p * 90} ${-440 + i * 70} q-26 -20 -52 0 t-52 0`} fill="none" stroke="#BFE8FF" strokeWidth={9} strokeLinecap="round" opacity={(1 - p) * 0.7} />; })}</g>
        <rect x={600} y={1424} width={340} height={300} rx={14} fill="#A9683E" {...S} strokeWidth={9} /><circle cx={770} cy={1530} r={14} fill="#FFC933" {...S} strokeWidth={5} />
      </Camada><Vinheta o={0.6} cor="#080620" />
    </Palco>
  );
};
/** 107,55 – 108,25 · "Orelha." e o Léo para a câmera */
export const Assinado: C = ({ T }) => (
  <Palco t={T} cam={{ x: 540, y: 1000, z: kf(T, [[107.5, 1.5], [107.64, 1.84, 'back'], [108.25, 1.92, 'lin']]) }}>
    <Camada prof={0.9}><SalaDia t={T} noite semPorta /></Camada><Camada><Foco x={540} y={980} r={560} cor="#FFE9B0" o={0.5} /><Personagem d={LEO} t={T} x={540} y={1620} s={1.1} semPisca expr="decepcao" olhar={[0, 0]} fala={boca(T, 107.5, 108.2)} p={{ maoE: [-50, 110], maoD: [50, 110], naFrente: true }} /></Camada><Vinheta o={0.66} r={0.62} />
  </Palco>
);
/** Preto entre o fim e a cena pós-créditos */
export const Preto: C = () => <Palco fundo="#000"><rect width={1} height={1} fill="#000" /></Palco>;
const Tela: React.FC<{ T: number }> = ({ T }) => {
  const rec = T > 112.05, av = T > 112.95; const treme = !rec ? osc(T, 17, 5) * (Math.sin(T * 5) > -0.2 ? 1 : 0) : 0;
  return <g transform={`translate(${540 + treme} 850) rotate(${-3 + treme * 0.14})`}><rect x={-340} y={-600} width={680} height={1180} rx={90} fill="#1B1630" {...S} strokeWidth={14} /><clipPath id="tel"><rect x={-306} y={-566} width={612} height={1112} rx={64} /></clipPath><g clipPath="url(#tel)"><rect x={-306} y={-566} width={612} height={1112} fill={rec ? '#CFE7F7' : '#2A2044'} />
    {!rec ? <><circle cy={-300} r={150} fill="#F0483E" {...S} strokeWidth={9} /><clipPath id="ft"><circle cy={-300} r={146} /></clipPath><g clipPath="url(#ft)"><Personagem d={LEO} t={T} y={250} s={0.92} sombra={false} expr="triste" lagrima={1} /></g><Txt y={-62} tam={112} cor="#fff">LÉO</Txt><Txt y={44} tam={62} cor={COR.amareloForte}>37 CHAMADAS</Txt><Txt y={112} tam={62} cor={COR.amareloForte}>PERDIDAS</Txt><g transform={`translate(-150 330) scale(${1 + (T > 111.9 ? -0.14 : 0)})`}><circle r={96} fill="#F0483E" {...S} strokeWidth={9} /><path d="M-52 20 C-52 -30 52 -30 52 20 L28 28 L20 4 Q0 -4 -20 4 L-28 28 Z" fill="#fff" /></g><g transform={`translate(150 330) scale(${1 + Math.max(0, osc(T, 2, 0.08))})`}><circle r={96} fill="#4FBF67" {...S} strokeWidth={9} /><path d="M-40 -34 C-44 20 -4 58 44 46 L46 18 L20 8 L8 20 C-8 12 -18 0 -20 -14 L-8 -24 L-14 -46 Z" fill="#fff" /></g></> : <><Txt y={-330} tam={64}>MODO AVIÃO</Txt><path d="M0 -150 C16 -150 22 -120 22 -90 V-50 L130 20 V50 L22 14 V80 L54 108 V130 L0 114 L-54 130 V108 L-22 80 V14 L-130 50 V20 L-22 -50 V-90 C-22 -120 -16 -150 0 -150 Z" transform={`translate(0 ${-70 - ramp(T, 113.0, 113.4) * 20}) scale(1.1)`} fill={av ? '#2F7DE1' : '#A9B0C6'} {...S} /><g transform="translate(0 250)"><rect x={-130} y={-68} width={260} height={136} rx={68} fill={av ? '#4FBF67' : '#A9B0C6'} {...S} strokeWidth={9} /><circle cx={mix(-62, 62, ramp(T, 112.92, 113.04, 'back'))} r={52} fill="#fff" {...S} /></g></>}
  </g></g>;
};
const PataTela: React.FC<{ x: number; y: number }> = ({ x, y }) => <g transform={`translate(${x} ${y})`}><path d="M20 40 C80 160 180 320 330 560" stroke={COR.linha} strokeWidth={164} strokeLinecap="round" fill="none" /><path d="M20 40 C80 160 180 320 330 560" stroke="#E39A4B" strokeWidth={144} strokeLinecap="round" fill="none" /><path d="M-92 40 C-110 -40 -50 -80 10 -80 C74 -80 124 -30 108 46 C96 110 -80 110 -92 40 Z" fill="#FBE3C2" {...S} strokeWidth={9} /><path d="M-30 -66 V-20 M30 -70 V-24" {...S} strokeWidth={8} /></g>;
/** 109,1 – 114,7 · pós-créditos: ar em 16, picanha e modo avião */
export const PosCreditos: C = ({ T }) => {
  const tela = T > 111.05 && T < 113.45; const aco = T > 110.45;
  if (tela) return (
    <Palco t={T} cam={{ x: 540, y: 960, z: kf(T, [[111, 1.0], [112.0, 1.05, 'lin'], [112.06, 1.1, 'back'], [113.45, 1.12]]) }}>
      <Camada prof={0.8}><rect x={-600} y={-600} width={2300} height={3300} fill="#1F3A5C" />{[...Array(12)].map((_, i) => <path key={i} d={`M${-600 + i * 200} -600 L${-900 + i * 200} 2700`} stroke="#254568" strokeWidth={70} />)}</Camada>
      <Camada><Tela T={T} /><PataTela x={kf(T, [[111.3, 900], [111.75, 440, 'io'], [111.88, 420], [112.1, 420], [112.5, 620, 'io'], [112.78, 560, 'io'], [112.9, 470], [113.05, 620, 'out'], [113.4, 1000, 'in']])} y={kf(T, [[111.3, 1900], [111.75, 1130, 'io'], [111.86, 1090], [111.92, 1176, 'in'], [112.1, 1120], [112.5, 1170, 'io'], [112.9, 1100], [113.05, 1100], [113.4, 1900, 'in']])} /></Camada><Vinheta o={0.5} cor="#060A1E" />
    </Palco>
  );
  return (
    <Palco t={T} cam={{ x: kf(T, [[109, 600], [110.4, 540, 'io'], [113.45, 540], [114.7, 545]]), y: kf(T, [[109, 640], [110.3, 1060, 'io'], [113.45, 1080], [114.7, 1080]]), z: kf(T, [[109, 1.34], [110.3, 1.02, 'io'], [111.05, 1.12, 'lin'], [113.45, 1.4], [114.7, 1.62, 'lin']]) }}>
      <Camada prof={0.9}><rect x={-900} y={-600} width={2900} height={2100} fill="#2F4F74" />{[...Array(24)].map((_, i) => <path key={i} d={`M${-900 + i * 124} -600 V1400`} stroke="#365A82" strokeWidth={46} />)}<ArCond x={640} y={500} t={T} s={1.2} g="16°C" /><g transform="translate(150 640)"><rect x={-110} y={-140} width={220} height={260} fill="#16123A" {...S} strokeWidth={11} /><circle cx={30} cy={-60} r={34} fill="#FFF6D5" /><path d="M0 -140 V120 M-110 -10 H110" {...S} /></g></Camada>
      <Camada><Foco x={540} y={1120} r={640} cor="#BFE8FF" o={0.4} />
        <path d="M-60 1700 V900 C-60 820 1140 820 1140 900 V1700 Z" fill="#8A5230" {...S} strokeWidth={11} /><rect x={-20} y={940} width={1120} height={600} rx={40} fill="#A9683E" {...S} />
        <g transform="translate(860 1190)"><path d="M-190 -20 C-190 -130 190 -130 190 -20 C190 110 -190 110 -190 -20 Z" fill="#fff" {...S} /></g><g transform="translate(400 1190)"><path d="M-250 -10 C-250 -170 250 -170 250 -10 C250 120 -250 120 -250 -10 Z" fill="#fff" {...S} /></g>
        <Personagem d={JOAQUIM} t={T} x={870} y={1700} s={0.88} sombra={false} expr="dormindo" p={{ cabRot: 9 }} chapeu={<g><path d="M-180 -70 C-150 -190 60 -230 150 -150 C230 -120 250 -40 236 20 C200 -30 180 -60 174 -70 C90 -110 -90 -110 -180 -70 Z" fill="#5C7CFA" {...S} /><circle cx={238} cy={34} r={26} fill="#fff" {...S} /></g>} />
        {[0, 1, 2].map((i) => { const p = (T * 0.5 + i / 3) % 1; return <Txt key={i} x={960 + p * 60} y={980 - p * 170} tam={36 + p * 44} cor="#CFE3FF">{p > 0 ? 'Z' : ''}</Txt>; })}
        <Orelha t={T} x={400} y={1560} s={1.24} vista="empe" sombra={false} semPisca={T > 110.45 && T < 113.45} expr={T < 110.5 ? 'satisfeito' : T < 111.2 ? 'piscadela' : [[0, 'heroi'], [113.9, 'satisfeito']]} olhar={aco && T < 111.2 ? [-0.8, 0.5] : [0, 0]} cabRot={kf(T, [[109, -7], [110.45, -7], [110.6, -3, 'back'], [113.8, -3], [114.2, -8]])} pataE={[-90, -30]} pataD={[70, -50]} acess={<g transform="rotate(-4)"><path d="M-128 -70 C-60 -96 60 -96 128 -70 L122 -120 C60 -150 -60 -150 -122 -120 Z" fill="#7A3FF2" {...S} />{[-52, 52].map((c) => <path key={c} d={`M${c - 24} -104 q24 20 48 0`} {...S} stroke="#fff" fill="none" />)}</g>} />
        <path d="M-80 1420 C100 1350 300 1440 540 1390 C780 1350 980 1430 1160 1380 V2000 H-80 Z" fill="#4FA3C7" {...S} strokeWidth={11} /><path d="M-80 1420 C100 1350 300 1440 540 1390 C780 1350 980 1430 1160 1380 V1450 C980 1500 780 1420 540 1460 C300 1510 100 1420 -80 1490 Z" fill="#E9F7FF" {...S} />{[...Array(12)].map((_, i) => <path key={i} d="M0 -26 L6 -6 L26 0 L6 6 L0 26 L-6 6 L-26 0 L-6 -6 Z" transform={`translate(${rand(i) * 1100} ${1560 + rand(i + 5) * 300})`} fill="#7CC4E0" />)}
        <g transform="translate(560 1412) rotate(-4)"><Prato s={1.05} com="nada" /><Picanha y={-34} s={0.8} rot={-8} /><Picanha x={64} y={-52} s={0.62} rot={16} /></g>
        <g transform="translate(262 1380) rotate(-24)"><rect x={-28} y={-80} width={56} height={150} rx={16} fill="#fff" {...S} /><rect x={-17} y={-66} width={34} height={34} rx={6} fill="#6FE9FF" {...S} strokeWidth={4} />{[0, 1, 2].map((i) => <circle key={i} cy={-12 + i * 24} r={7} fill={i ? '#A9B0C6' : '#F0483E'} />)}</g>
        <g transform={`translate(${96 + (aco && T < 111.1 ? osc(T, 18, 5) : 0)} 1430) rotate(${-10 + (aco && T < 111.1 ? osc(T, 18, 4) : 0)})`}><rect x={-62} y={-116} width={124} height={220} rx={24} fill="#1B1630" {...S} strokeWidth={9} /><rect x={-48} y={-98} width={96} height={180} rx={12} fill={aco && T < 113 ? '#FFD93B' : '#3A3560'} />{aco && T < 111.1 && [1, 2].map((i) => <path key={i} d={`M${-80 - i * 22} -80 q-20 70 0 140 M${80 + i * 22} -80 q20 70 0 140`} fill="none" stroke="#FFD93B" strokeWidth={9} strokeLinecap="round" />)}</g>
      </Camada>
      <Tinta cor="#0A1A44" o={0.14} /><Vinheta o={0.52} cor="#040818" />
    </Palco>
  );
};
