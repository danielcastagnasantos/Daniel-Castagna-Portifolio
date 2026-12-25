import React from 'react';
import { Camada, Palco } from '../../../camera/Camera';
import { caminhada, clamp, eco, kf, kf2, mix, mola, osc, ramp } from '../../../animations/anim';
import { COR } from '../../../config/tema';
import { ENTREGADOR, GARCOM, LEO, MAE, PAI, SEG1, SEG2 } from '../../../config/personagens';
import { Personagem, poseAndar } from '../../../characters/Personagem';
import { Orelha } from '../../../characters/Orelha';
import { Salao } from '../../../environments/Churrascaria';
import { SalaDia } from '../../../environments/Casa';
import { Sofa } from '../../../environments/Interiores';
import { Bolha, Confete, Etiqueta, Foco, Onomatopeia, Particulas, Poof, Raios, Tinta, Vinheta } from '../../../effects/Efeitos';
import { Costela, Picanha } from '../../../props/Comida';
import { Celular, Conta, Sacola } from '../../../props/Policia';
import { C, S, Suor, VULTO } from './comum';

/** 77,38 – 78,64 · poeira baixa: barriga enorme entre dois seguranças exaustos */
export const Captura: C = ({ T }) => {
  const ap = ramp(T, 77.72, 77.9);
  return (
    <Palco t={T} cam={{ x: 540, y: kf(T, [[77.3, 1330], [78.64, 1320]]), z: kf(T, [[77.3, 1.0], [77.9, 1.12, 'back'], [78.64, 1.2, 'lin']]) }} tremor={9 * Math.exp(-5 * (T - 77.38))}>
      <Camada prof={0.85}><Salao t={T} grelhas={[540]} /></Camada>
      <Camada>
        <Bolha x={520} y={1420} r={520} t={T} o={0.26 * (1 - ramp(T, 78, 78.4))} />
        <Personagem d={LEO} t={T} x={560} y={1480} s={0.74} expr={[[0, 'esforco'], [78.0, 'decepcao']]} olhar={[-0.1, 0.9]} p={{ maoE: [-100, 170], maoD: [100, 170], inclina: 0 }} />
        <Personagem d={SEG1} t={T} x={150} y={1640} s={0.84} vira={0.4} expr="esforco" olhar={[0.7, 0.8]} p={{ maoE: [-60, 210], maoD: [90, 200], inclina: 12, sq: 1 + osc(T, 1.6, 0.02) }} />
        <Personagem d={SEG2} t={T} x={950} y={1640} s={0.84} vira={-0.4} expr="desespero" olhar={[-0.7, 0.8]} p={{ maoE: [-90, 200], maoD: [60, 210], inclina: -12, sq: 1 + osc(T, 1.6, 0.02, 0.4) }} />
        <Orelha t={T} x={600} y={1710} s={0.92} vista="barriga" barriga={0.86 + osc(T, 0.7, 0.02)} corpo={mix(VULTO, 1, ap)} expr={[[0, 'satisfeito']]} rabo={0.7} sq={1 + eco(T, 77.72, 3, 5) * 0.08} />
        <g transform="translate(880 1720) rotate(-14)">{[-90, -30, 30, 90].map((x) => <g key={x}><path d={`M${x} 0 V-90`} stroke={COR.linha} strokeWidth={36} strokeLinecap="round" /><path d={`M${x} 0 V-90`} stroke="#FFF3D9" strokeWidth={23} strokeLinecap="round" /></g>)}<path d="M-110 -6 Q0 16 110 -6" stroke={COR.linha} strokeWidth={26} strokeLinecap="round" fill="none" /></g>
        <Poof x={540} y={1450} p={ramp(T, 77.38, 78.0)} s={3} cor="#F6E6CF" n={12} />
        {T > 78.2 && <g opacity={1 - ramp(T, 78.45, 78.64)}><path d={`M230 1470 q-30 ${-40 - (T - 78.2) * 160} 10 ${-70 - (T - 78.2) * 220}`} stroke="#fff" strokeWidth={16} fill="none" strokeLinecap="round" /></g>}
      </Camada>
      <Onomatopeia txt="buuurp" x={300} y={560} t={T} t0={78.16} dur={0.46} tam={128} rot={-8} cor="#fff" />
      <Vinheta o={0.36} />
    </Palco>
  );
};
/** 78,64 – 79,86 · foto de fichamento, frente e perfil */
export const Fichado: C = ({ T }) => {
  const perfil = T >= 79.26; const fl = Math.max(1 - clamp((T - 78.72) / 0.22), T > 79.26 ? 1 - clamp((T - 79.3) / 0.22) : 0) * (T > 78.7 ? 1 : 0);
  const placa = <g transform={perfil ? 'translate(190 -70)' : 'translate(0 -70)'}><rect x={-190} y={-92} width={380} height={176} rx={10} fill="#1B1734" {...S} strokeWidth={9} /><text y={-6} textAnchor="middle" fontFamily="Poppins" fontWeight={900} fontSize={84} fill="#fff">ORELHA</text><text y={54} textAnchor="middle" fontFamily="Poppins" fontWeight={700} fontSize={35} fill="#FFD93B">ART. 157 (COSTELA)</text></g>;
  return (
    <Palco t={T} cam={{ x: 540, y: 1190, z: perfil ? kf(T, [[79.26, 1.1], [79.9, 1.14]]) : kf(T, [[78.6, 1.0], [79.26, 1.05]]) }}>
      <Camada><rect x={-400} y={-400} width={1900} height={2900} fill="#D9DEE8" />{Array.from({ length: 14 }, (_, i) => <g key={i}><path d={`M-400 ${300 + i * 90} H1500`} stroke="#A9B0C6" strokeWidth={i % 2 ? 5 : 10} /><text x={90} y={290 + i * 90} fontFamily="Poppins" fontWeight={800} fontSize={34} fill="#7C84A0">{i % 2 ? '' : `${140 - i * 10}`}</text></g>)}
        <rect x={-400} y={1560} width={1900} height={900} fill="#8C93AE" {...S} />
        {perfil ? <Orelha t={T} x={470} y={1560} s={1.35} vista="lado" barriga={0.8} semPisca expr="satisfeito" vira={0.9} cabRot={-4} /> : <Orelha t={T} x={540} y={1560} s={1.5} barriga={0.7} semPisca expr="linguinha" cabRot={6} rabo={1.4} />}
        <g transform={`translate(${perfil ? 430 : 540} 1560) rotate(${perfil ? 3 : -3}) scale(1.35)`}>{placa}</g>{!perfil && [-1, 1].map((l) => <g key={l} transform={`translate(${540 + l * 236} 1452)`}><path d="M-34 24 C-38 -22 -16 -34 4 -34 C28 -34 44 -20 42 24 Z" fill="#FBE3C2" {...S} /></g>)}
      </Camada>
      <Tinta cor="#ffffff" o={clamp(fl) * 0.95} modo="normal" /><Vinheta o={0.4} />
    </Palco>
  );
};
/** 79,86 – 82,44 · a conta desenrola até o chão */
export const AConta: C = ({ T }) => {
  const p = kf(T, [[79.8, 0], [80.35, 0.04], [81.05, 1, 'in'], [81.2, 0.96, 'out']]); const total = T > 81.05;
  return (
    <Palco t={T} cam={{ x: kf(T, [[79.8, 560], [81.0, 540], [81.2, 540]]), y: kf(T, [[79.8, 880], [80.4, 860], [81.05, 1290, 'io'], [82.4, 1300]]), z: kf(T, [[79.8, 1.08], [80.4, 1.14, 'lin'], [81.05, 1.34, 'io'], [82.4, 1.44, 'lin']]) }} tremor={total ? 11 * Math.exp(-6 * (T - 81.05)) : 0}>
      <Camada prof={0.85}><Salao t={T} grelhas={[1200]} /></Camada>
      <Camada>
        <Personagem d={PAI} t={T} x={180} y={1660} s={0.84} vira={0.5} expr={[[0, 'vergonha'], [80.5, 'medo'], [81.0, 'desespero']]} olhar={[0.8, mix(-0.3, 0.8, p)]} p={{ maoE: [-100, 180], maoD: [100, 180] }} />
        <Personagem d={GARCOM} t={T} x={860} y={1660} s={0.9} vira={-0.5} expr={[[0, 'neutro'], [80.4, 'maldade']]} olhar={[-0.8, 0.1]} p={{ maoE: [-226, -96], formaE: 'punho', maoD: [-60, -150], cotD: 1, formaD: 'punho', inclina: -3 }} />
        <Conta x={560} y={870} t={T} p={p} destaque={0} s={0.86} rot={eco(T, 81.05, 2.2, 4) * 2} />
        {total && <g transform={`translate(560 1330) rotate(-4) scale(${mola(T, 81.08, 3, 7)})`}><rect x={-390} y={-104} width={780} height={208} rx={34} fill={COR.vermelho} {...S} strokeWidth={12} /><text y={46} textAnchor="middle" fontFamily="Poppins" fontWeight={900} fontSize={116} fill="#fff">R$ 2.800,00</text></g>}
      </Camada>
      <Vinheta o={0.36 + (total ? 0.16 : 0)} />
    </Palco>
  );
};
/** 82,44 – 84,92 · pai perde a cor, olhos crescem, a alma sai e volta */
export const Infarto: C = ({ T }) => {
  const cor = ramp(T, 82.6, 83.5); const alma = kf(T, [[83.66, 0], [84.3, 1, 'io'], [84.62, 1], [84.86, 0.1, 'in']]); const cz = `saturate(${1 - cor}) brightness(${1 + cor * 0.14})`;
  const col = (T: number) => clamp((T - 83.6) / 0.2);
  return (
    <Palco t={T} cam={{ x: 540, y: kf(T, [[82.4, 960], [83.6, 930], [84.3, 860, 'io']]), z: kf(T, [[82.4, 1.1], [83.6, 1.34, 'lin'], [84.0, 1.02, 'io'], [84.9, 1.06]]) }}>
      <Camada prof={0.85}><Salao t={T} grelhas={[1200]} /></Camada><Tinta cor="#1C2A5C" o={0.4 * cor} />
      <Camada>
        <Foco x={540} y={900} r={560} cor="#DDEBFF" o={0.5 * cor} />
        <Personagem d={MAE} t={T} x={960} y={1690} s={0.76} vira={-0.5} expr={[[0, 'vergonha'], [83.9, 'surpresa']]} olhar={[-0.8, alma > 0.2 ? -0.8 : -0.1]} p={{ maoE: [-60, -80], cotE: -1, naFrente: true, formaE: 'aberta', maoD: [90, 170] }} />
        <g style={{ filter: cz }}><Personagem d={PAI} t={T} x={540} y={1700} s={0.98 + cor * 0.03} semPisca vira={0} rot={kf(T, [[83.6, 0], [84.3, -7, 'io'], [84.86, -7], [84.92, 0]])} expr={[[0, 'medo'], [82.95, 'desespero'], [83.66, 'susto']]} olhar={[0, 0]} tremor={cor * (1 - col(T)) * 1.4} p={{ maoE: kf2(T, [[82.4, [-90, 150]], [83.4, [-90, 150]], [83.6, [-10, 60], 'back']]), maoD: [100, 180], cotE: 1, naFrente: true, formaE: 'aberta', cabRot: kf(T, [[82.4, 0], [83.7, 0], [84.2, 10]]) }} /></g>
        {alma > 0.01 && <g opacity={0.82 * Math.min(1, alma * 2.2)} transform={`translate(${540 + osc(T, 0.8, 24) * alma} ${1660 - alma * 800}) scale(${0.4 + alma * 0.24}) rotate(${osc(T, 0.7, 5)})`}><g style={{ filter: 'grayscale(1) sepia(1) hue-rotate(160deg) saturate(1.4) brightness(1.4)' }}><Personagem d={PAI} t={T} semPisca={false} sombra={false} flutua expr="dormindo" p={{ maoE: [-170, 20], maoD: [170, 20], formaE: 'aberta', formaD: 'aberta', peE: [40, -20, 40], peD: [-40, 10, 40] }} /></g><ellipse cy={-1010} rx={120} ry={30} fill="none" stroke={COR.amareloForte} strokeWidth={24} /></g>}
        {alma > 0.01 && <path d={`M540 1010 Q${600 + osc(T, 1, 30)} ${1010 - alma * 100} 540 ${1100 - alma * 330}`} stroke="#DDF3FF" strokeWidth={18} fill="none" opacity={0.6 * alma} strokeLinecap="round" />}
      </Camada>
      <Suor x={540} y={900} t={T} o={1 - cor} s={1.1} />
      <Vinheta o={0.5} cor="#0A1030" />
    </Palco>
  );
};
const Xis: React.FC<{ T: number; t0: number }> = ({ T, t0 }) => { const a = ramp(T, t0, t0 + 0.09, 'in'), b = ramp(T, t0 + 0.09, t0 + 0.18, 'in'); if (a <= 0) return null; const L = (p: number, d: string) => p > 0 && <><path d={d} pathLength={1} strokeDasharray={`${p} 2`} stroke={COR.linha} strokeWidth={56} strokeLinecap="round" /><path d={d} pathLength={1} strokeDasharray={`${p} 2`} stroke={COR.vermelho} strokeWidth={36} strokeLinecap="round" /></>; return <g fill="none">{L(a, 'M-92 -92 L92 92')}{L(b, 'M92 -92 L-92 92')}</g>; };
/** 84,92 – 90,52 · castigo: três benefícios riscados; Léo sai; o sorriso muda */
export const Castigo: C = ({ T }) => {
  const sai = T > 89.62; const lx = kf(T, [[84.8, 700], [89.62, 700], [90.3, 1360, 'in']]); const f = T * 1.6; const mal = T > 90.02;
  const B: [number, number, number, React.ReactNode][] = [[210, 87.14, 87.42, <g key="a"><path d="M-70 60 C-90 -60 40 -90 60 0 C70 60 -10 70 -10 20" fill="none" stroke={COR.linha} strokeWidth={34} strokeLinecap="round" /><path d="M-70 60 C-90 -60 40 -90 60 0 C70 60 -10 70 -10 20" fill="none" stroke="#3FA7F5" strokeWidth={20} strokeLinecap="round" /><circle cx={-70} cy={66} r={20} fill={COR.amarelo} {...S} /></g>], [540, 88.14, 88.46, <g key="b" transform="rotate(-24)"><path d="M-60 -18 C-100 -60 -130 0 -84 10 C-120 40 -80 70 -56 30 H56 C80 70 120 40 84 10 C130 0 100 -60 60 -18 Z" fill="#FFF3D9" {...S} strokeWidth={9} /></g>], [870, 89.06, 89.44, <g key="c" transform="translate(0 70)"><Sofa x={0} y={0} s={0.25} /></g>]];
  return (
    <Palco t={T} cam={{ x: kf(T, [[84.8, 520], [86.9, 500], [89.62, 500], [90.0, 330, 'io'], [90.5, 320]]), y: kf(T, [[84.8, 1040], [86.9, 990], [89.62, 980], [90.0, 1270, 'io'], [90.5, 1262]]), z: kf(T, [[84.8, 1.12], [86.9, 1.0, 'io'], [89.62, 1.02], [90.0, 1.9, 'io'], [90.5, 2.1, 'lin']]) }} tremor={B.reduce((a, b) => a + (T > b[2] ? 9 * Math.exp(-12 * (T - b[2])) : 0), 0)}>
      <Camada prof={0.95}><SalaDia t={T} semPorta /></Camada>
      <Camada>
        <Personagem d={LEO} t={T} x={lx} y={1650} s={0.92} vista={sai ? 'lado' : 'frente'} vira={sai ? 0.5 : -0.5} expr={[[0, 'raiva'], [87.4, 'furia'], [89.6, 'decepcao']]} fala={!sai && T > 87.1 && T < 89.6 ? Math.max(0, osc(T, 2.6, 0.7)) : 0} olhar={[-0.7, 0.5]} p={sai ? poseAndar(caminhada(f, 100, 44), LEO.tronco, 1) : { maoD: kf2(T, [[84.9, [128, 130]], [87.05, [128, 130]], [87.2, [150, -110], 'back'], [87.42, [150, -30], 'in'], [88.1, [150, -110], 'back'], [88.46, [150, -30], 'in'], [89.02, [150, -110], 'back'], [89.44, [150, -30], 'in']]), formaD: 'aponta', cotD: -1, rotD: -90, maoE: [-150, 120], cotE: 1.3, formaE: 'punho', inclina: -5, cabRot: eco(T, 87.42, 4, 6) * 5 + eco(T, 88.46, 4, 6) * 5 + eco(T, 89.44, 4, 6) * 5 }} />
        <ellipse cx={270} cy={1636} rx={210} ry={40} fill="#7A3FF2" {...S} /><ellipse cx={270} cy={1626} rx={170} ry={27} fill="#B48CFF" />
        <Orelha t={T} x={270} y={1630} s={0.92} barriga={0.35} expr={[[0, 'triste'], [90.02, 'sapeca']]} olhar={kf2(T, [[84.9, [0.6, -0.7]], [89.62, [0.6, -0.6]], [89.75, [0.95, 0]], [89.98, [0.95, 0]], [90.12, [0, 0], 'back']])} rabo={mal ? 1.8 : 0} cabRot={mal ? -6 : kf(T, [[84.9, 5], [89.9, 5]])} sq={1 + eco(T, 90.02, 3.6, 6) * 0.07} pataE={mal ? [60, -176 + osc(T, 3, 8)] : [0, 0]} pataD={mal ? [-52, -176 - osc(T, 3, 8)] : [0, 0]} />
      </Camada>
      {!sai && B.map(([x, t0, tx, n], i) => T > t0 && <g key={i} transform={`translate(${x} 330) scale(${Math.max(0, mola(T, t0, 3, 8)) * (1 + eco(T, tx, 4, 8) * 0.14)}) rotate(${(i - 1) * 4})`}><circle r={148} fill="#FFFDF2" {...S} strokeWidth={12} />{n}<text y={212} textAnchor="middle" fontFamily="Poppins" fontWeight={900} fontSize={50} fill="#fff" stroke={COR.linha} strokeWidth={14} paintOrder="stroke">{['PASSEIO', 'PETISCO', 'SOFÁ'][i]}</text><Xis T={T} t0={tx - 0.09} /></g>)}
      <Vinheta o={0.34 + (mal ? 0.24 : 0)} />
    </Palco>
  );
};
/** 90,52 – 92,12 · madrugada: patas digitando no celular do Léo; não vemos a tela */
export const Madrugada: C = ({ T }) => {
  const b1 = Math.max(0, osc(T, 4.4, 1)), b2 = Math.max(0, osc(T, 4.4, 1, 0.5)); const fim = T > 91.72;
  return (
    <Palco t={T} cam={{ x: 540, y: kf(T, [[90.5, 1190], [92.1, 1150]]), z: kf(T, [[90.5, 1.12], [92.1, 1.34, 'lin']]) }}>
      <Camada prof={0.85}><SalaDia t={T} noite semPorta /></Camada>
      <Camada>
        <g transform="translate(830 1470)"><rect x={-260} y={-190} width={560} height={210} rx={40} fill="#4B5FA8" {...S} /><Personagem d={LEO} t={T} x={120} y={-60} s={0.5} rot={-86} sombra={false} expr="dormindo" /><path d="M-260 -90 C-160 -200 60 -170 300 -190 V20 H-260 Z" fill="#6E86D8" {...S} /></g>
        {[0, 1, 2].map((i) => { const p = (T * 0.6 + i / 3) % 1; return <text key={i} x={960 + p * 60} y={1130 - p * 200} fontFamily="Poppins" fontWeight={900} fontSize={40 + p * 44} fill="#C9D3FF" opacity={Math.sin(p * Math.PI)}>z</text>; })}
        <Foco x={430} y={1500} r={520} cor="#9BD8FF" o={0.6} />
        <Orelha t={T} x={400} y={1640} s={1.12} semPisca expr={[[0, 'foco'], [91.72, 'sapeca']]} olhar={fim ? [0.1, -0.05] : [osc(T, 2.2, 0.3), 0.75]} cabRot={fim ? -7 : 3} pataE={[34, -74 - b1 * 46]} pataD={[-20, -59 - b2 * 0.0]} luz={{ cor: '#8FD0FF', o: 0.75 }} rabo={fim ? 2 : 0.5} />
        <g transform="translate(420 1590) rotate(3) scale(.62)"><rect x={-130} y={-190} width={260} height={400} rx={34} fill="#221B40" {...S} strokeWidth={12} /><circle cx={-74} cy={-134} r={24} fill="#4B4478" {...S} /><circle cx={-20} cy={-134} r={14} fill="#4B4478" /><text y={90} textAnchor="middle" fontFamily="Poppins" fontWeight={900} fontSize={42} fill="#7A6FC0">LÉO</text></g>
        <g transform={`translate(${470} ${1470 - b2 * 46})`}><path d="M-40 26 C-44 -14 -18 -26 4 -26 C32 -26 50 -8 46 26 C44 40 -38 40 -40 26 Z" fill="#FBE3C2" {...S} /></g>
      </Camada>
      {[0, 1, 2].map((i) => <Onomatopeia key={i} txt="tic" x={[700, 180, 760][i]} y={[760, 700, 640][i]} t={T} t0={90.75 + i * 0.3} dur={0.28} tam={76} rot={(i - 1) * 9} cor="#CFEBFF" />)}
      <Tinta cor="#0B0A34" o={0.12} /><Vinheta o={0.66} cor="#060520" />
    </Palco>
  );
};
/** 92,12 – 94,84 · manhã; campainha; Léo descabelado vai até a porta */
export const Campainha: C = ({ T }) => {
  const x = kf(T, [[92.0, 60], [93.7, 560, 'lin'], [93.9, 590, 'out']]); const anda = T < 93.8; const porta = ramp(T, 94.5, 94.82, 'io'); const bat = Math.max(0, eco(T, 94.18, 5, 4));
  return (
    <Palco t={T} cam={{ x: kf(T, [[92, 420], [93.9, 620], [94.8, 660]]), y: 1010, z: kf(T, [[92, 1.02], [93.9, 1.1], [94.84, 1.2]]) }} tremor={T > 94.18 && T < 94.6 ? 5 : 0}>
      <Camada prof={0.98}><SalaDia t={T} porta={porta} /></Camada>
      <Camada>
        <g transform={`translate(868 440) rotate(${bat * 16})`}><path d="M-46 40 C-46 -40 46 -40 46 40 Z" fill={COR.amareloForte} {...S} /><circle cy={48} r={14} fill={COR.linha} /></g>{T > 94.18 && [0, 1].map((i) => { const p = ((T - 94.18) * 1.8 + i / 2) % 1; return <circle key={i} cx={868} cy={440} r={60 + p * 130} fill="none" stroke={COR.amareloForte} strokeWidth={12} opacity={1 - p} />; })}
        <Personagem d={LEO} t={T} x={x} y={1640} s={0.9} vista="lado" vira={0.45} expr={[[0, 'dormindo'], [92.9, 'decepcao'], [94.22, 'surpresa']]} p={anda ? { ...poseAndar(caminhada(T * 1.0, 66, 24), LEO.tronco, 0.5), inclina: 7, cabRot: 9 + osc(T, 1, 3), maoD: T > 92.9 && T < 93.7 ? [40, -90 + osc(T, 3, 10)] : [30, 180] } : { maoD: kf2(T, [[93.8, [50, 180]], [94.35, [50, 180]], [94.52, [210, 30], 'back']]), maoE: [-30, 190], cabRot: eco(T, 94.2, 4, 6) * -9 }} />
        <Orelha t={T} x={170} y={1650} s={0.62} expr={[[0, 'inocente'], [94.3, 'sapeca']]} olhar={[0.9, -0.2]} rabo={T > 94.2 ? 2.4 : 0.5} />
      </Camada>
      <Onomatopeia txt="DING DONG!" x={540} y={300} t={T} t0={94.18} dur={0.62} tam={128} rot={-4} />
      <Vinheta o={0.24} />
    </Palco>
  );
};
/** 94,84 – 97,18 · entregador com sacolas demais */
export const Entrega: C = ({ T }) => {
  const Q = [95.5, 95.74, 95.98, 96.24, 96.5]; const n = Q.filter((q) => T > q).length;
  return (
    <Palco t={T} cam={{ x: 540, y: kf(T, [[94.8, 960], [97.2, 1000]]), z: kf(T, [[94.8, 1.24], [95.5, 1.28, 'lin'], [95.75, 1.04, 'back'], [97.2, 1.08]]) }} tremor={Q.reduce((a, q) => a + (T > q ? 7 * Math.exp(-13 * (T - q)) : 0), 0)}>
      <Camada><rect x={-500} y={-400} width={2100} height={2800} fill="#8FDCF6" /><circle cx={820} cy={330} r={90} fill="#FFF3B8" /><path d="M-500 1240 Q200 1120 700 1220 T1600 1200 V1500 H-500 Z" fill="#7CC25E" {...S} /><rect x={-500} y={1420} width={2100} height={900} fill="#D8C4AC" /><path d="M-500 1420 H1600" {...S} />
        <g fill="#FFD9A0"><rect x={-500} y={-400} width={610} height={2800} {...S} strokeWidth={14} /><rect x={970} y={-400} width={630} height={2800} {...S} strokeWidth={14} /><rect x={110} y={-400} width={46} height={2800} fill="#8A5230" {...S} /><rect x={924} y={-400} width={46} height={2800} fill="#8A5230" {...S} /><rect x={110} y={-400} width={860} height={640} {...S} strokeWidth={12} /></g></Camada>
      <Camada>
        <Personagem d={ENTREGADOR} t={T} x={560} y={1600} s={0.94} expr={[[0, 'radiante'], [95.5, 'feliz'], [96.7, 'esforco']]} vira={-0.15} olhar={[-0.3, 0]} p={{ maoE: [-176, 100], maoD: [176, 100], formaE: 'punho', formaD: 'punho', sq: 1 + Q.reduce((a, q) => a + eco(T, q, 5, 9), 0) * -0.03, inclina: osc(T, 0.8, 1.6) }} />
        <g transform="translate(362 1440) scale(.9)"><Sacola seed={1} /></g><g transform="translate(758 1440) scale(.9)"><Sacola seed={2} /></g>
        {Q.map((q, i) => { if (T < q - 0.2) return null; const p = ramp(T, q - 0.2, q, 'in'); return <g key={i} transform={`translate(${[200, 470, 740, 330, 640][i]} ${mix(-300, [1690, 1716, 1690, 1560, 1572][i], p)}) scale(${1.08 + Math.max(0, eco(T, q, 5, 9)) * 0.05} ${1.08 - eco(T, q, 5, 9) * 0.1})`}><Sacola seed={i} /></g>; })}
        <Personagem d={LEO} t={T} x={90} y={1840} s={0.96} vista="costas" expr="surpresa" vira={0.4} p={{ maoE: [-80, 180], maoD: [90, 180] }} />
      </Camada>
      <g transform={`translate(560 330) rotate(-3) scale(${mola(T, 95.76, 3, 8)})`}><rect x={-250} y={-96} width={500} height={192} rx={40} fill={COR.vermelho} {...S} strokeWidth={12} /><text y={44} textAnchor="middle" fontFamily="Poppins" fontWeight={900} fontSize={124} fill="#fff">{n * 3} KG</text></g>
      <Vinheta o={0.26} />
    </Palco>
  );
};
/** 97,18 – 101,36 · a observação do pedido, escrita palavra por palavra */
export const Observacao: C = ({ T }) => {
  const W: [string, number, number, number][] = [['“SE', 99.38, 0, 0], ['MEU', 99.52, 0, 1], ['DONO', 99.7, 0, 2], ['PERGUNTAR,', 99.98, 1, 0], ['FOI', 100.5, 2, 0], ['PROMOÇÃO.”', 100.72, 2, 1]]; const lin = [0, 1, 2].map((l) => W.filter((w) => w[2] === l && T >= w[1]).map((w) => w[0]).join(' '));
  return (
    <Palco t={T} cam={{ x: 540, y: kf(T, [[97.1, 1100], [98.0, 1080], [98.7, 960, 'io'], [101.4, 950]]), z: kf(T, [[97.1, 0.84], [98.0, 0.9, 'lin'], [98.7, 1.22, 'io'], [100.9, 1.3, 'lin'], [101.05, 1.36, 'back'], [101.4, 1.38]]) }}>
      <Camada><rect x={-500} y={-400} width={2100} height={2900} fill="#D9A866" /><path d="M-500 -40 L-400 30 L-300 -40 L-200 30 L-100 -40 L0 30 L100 -40 L200 30 L300 -40 L400 30 L500 -40 L600 30 L700 -40 L800 30 L900 -40 L1000 30 L1100 -40 L1200 30 L1300 -40 L1400 30 L1600 -40 V-500 H-500 Z" fill="#FFD9A0" {...S} strokeWidth={10} /><Picanha x={260} y={-60} s={2.2} rot={-12} /><Picanha x={800} y={-70} s={2.2} rot={14} /><path d="M930 0 V2400 H1600 V0 Z" fill="#B98645" opacity={0.5} />
        {/* Léo lê, segurando a nota */}
        <g transform={`translate(540 960) rotate(${kf(T, [[97.1, -7], [98.7, -2, 'io']]) + osc(T, 0.4, 0.5)})`}>
          <path d="M-420 -540 H420 V520 L385 550 L350 520 L315 550 L280 520 L245 550 L210 520 L175 550 L140 520 L105 550 L70 520 L35 550 L0 520 L-35 550 L-70 520 L-105 550 L-140 520 L-175 550 L-210 520 L-245 550 L-280 520 L-315 550 L-350 520 L-385 550 L-420 520 Z" fill={COR.linha} opacity={0.25} transform="translate(16 20)" />
          <path d="M-420 -540 H420 V520 L385 550 L350 520 L315 550 L280 520 L245 550 L210 520 L175 550 L140 520 L105 550 L70 520 L35 550 L0 520 L-35 550 L-70 520 L-105 550 L-140 520 L-175 550 L-210 520 L-245 550 L-280 520 L-315 550 L-350 520 L-385 550 L-420 520 Z" fill="#FFFDF2" {...S} strokeWidth={11} />
          <text y={-440} textAnchor="middle" fontFamily="Poppins" fontWeight={900} fontSize={62} fill={COR.linha}>PEDIDO Nº 0001</text><path d="M-370 -400 H370" {...S} strokeWidth={6} strokeDasharray="20 16" />
          {[['CLIENTE:', 'LÉO (é sério)'], ['ITEM:', 'CARNE, 15 KG'], ['TALHERES:', 'NÃO PRECISA']].map(([a, b], i) => <g key={i}><text x={-370} y={-330 + i * 66} fontFamily="Poppins" fontWeight={700} fontSize={38} fill="#8C86A8">{a}</text><text x={370} y={-330 + i * 66} textAnchor="end" fontFamily="Poppins" fontWeight={800} fontSize={40} fill={COR.linha}>{b}</text></g>)}
          <g opacity={ramp(T, 98.1, 98.25)}><rect x={-380} y={-160} width={760} height={410} rx={26} fill="#FFE27A" {...S} strokeWidth={9} /><text x={-340} y={-104} fontFamily="Poppins" fontWeight={900} fontSize={40} fill={COR.vermelho}>OBSERVAÇÃO:</text>{lin.map((l, i) => <text key={i} x={0} y={-10 + i * 98} textAnchor="middle" fontFamily="Poppins" fontWeight={900} fontSize={i === 1 ? 88 : 76} fill={COR.linha}>{l}</text>)}</g>
          <g transform={`translate(60 312) rotate(-14) scale(${ramp(T, 100.95, 101.05, 'back') * 1.9})`}><g fill="#7E3A1E"><path d="M-18 14 C-22 -4 -8 -10 0 -10 C8 -10 22 -4 18 14 C10 24 -10 24 -18 14 Z" /><circle cx={-22} cy={-14} r={8} /><circle cx={-8} cy={-26} r={8.5} /><circle cx={9} cy={-26} r={8.5} /><circle cx={23} cy={-14} r={8} /></g></g>
          <text x={-370} y={340} fontFamily="Poppins" fontWeight={700} fontSize={36} fill="#8C86A8">ASSINATURA:</text>
        </g>
      </Camada>
      <Vinheta o={0.34} />
    </Palco>
  );
};
/** 101,36 – 104 · óculos escuros no sofá; pisca para a câmera; corte seco */
export const Final: C = ({ T }) => {
  const des = kf(T, [[101.3, 0], [102.3, 0], [102.52, 62, 'back'], [103.3, 62], [103.42, 0, 'back']]); const g = ramp(T, 101.95, 102.05) * (1 - ramp(T, 103.6, 103.8));
  return (
    <Palco t={T} cam={{ x: kf(T, [[101.3, 560], [104, 540]]), y: kf(T, [[101.3, 1130], [102.3, 1120], [102.6, 1010, 'io'], [104, 1000]]), z: kf(T, [[101.3, 1.0], [102.2, 1.08, 'lin'], [102.6, 1.5, 'back'], [104, 1.62, 'lin']]) }} tremor={g * 4}>
      <Camada prof={0.85}><SalaDia t={T} semPorta /></Camada>
      <Camada><Sofa x={540} y={1600} s={1.16} />
        <g transform="translate(900 1330) rotate(12)"><Costela s={0.42} /></g><g transform="translate(180 1340)"><path d="M-46 -90 L46 -90 L34 0 H-34 Z" fill="#7FD0FF" opacity={0.85} {...S} /><path d="M0 -80 L36 -160" {...S} strokeWidth={9} /><path d="M20 -128 Q60 -190 100 -128 Z" fill={COR.vermelho} {...S} strokeWidth={5} /></g>
        <Foco x={540} y={1060} r={560} cor="#FFF3C0" o={0.5} />
        <Orelha t={T} x={540} y={1330} s={1.12} vista="empe" barriga={0.7} oculos={des} semPisca expr={[[0, 'sapeca'], [102.55, 'heroi'], [102.86, 'piscadela'], [103.2, 'heroi']]} pataD={[30, -120]} pataE={kf2(T, [[101.3, [-30, -120]], [102.1, [-30, -120]], [102.3, [-26, -205], 'back'], [102.52, [-30, -262], 'back'], [103.3, [-30, -262]], [103.42, [-26, -205]]])} pernaE={[-66, 4]} pernaD={[66, 4]} cabRot={kf(T, [[101.3, -5], [102.55, -5], [102.86, 7, 'back'], [103.3, 0]])} rabo={1.1} sombra={false} />
        {T > 102.86 && T < 103.2 && <path d="M0 -50 L12 -12 L50 0 L12 12 L0 50 L-12 12 L-50 0 L-12 -12 Z" transform={`translate(690 830) scale(${Math.sin(((T - 102.86) / 0.34) * Math.PI) * 1.4}) rotate(${T * 90})`} fill="#fff" />}
      </Camada>
      <Onomatopeia txt="ORELHAAAAAAA!" x={540} y={kf(T, [[102, 260], [102.5, 240]])} t={T} t0={101.98} dur={1.85} tam={100} rot={-4} cor="#fff" />
      <Vinheta o={0.32} />
    </Palco>
  );
};
void Celular; void Confete; void Etiqueta; void Particulas; void Raios;
