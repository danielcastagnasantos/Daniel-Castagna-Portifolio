import React from 'react';
import { Camada, Palco } from '../../../camera/Camera';
import { E, eco, kf, kf2, caminhada, mix, mola, osc, ramp, rand } from '../../../animations/anim';
import { COR } from '../../../config/tema';
import { IRMAO, LEO, MAE, PAI } from '../../../config/personagens';
import { Personagem, poseAndar } from '../../../characters/Personagem';
import { Orelha } from '../../../characters/Orelha';
import { Banheira, Banheiro, EmbaixoDaCama, SalaDia } from '../../../environments/Casa';
import { Fachada, NOME } from '../../../environments/Churrascaria';
import { Ceu, Predios, Calcadao, Rua } from '../../../environments/Cidade';
import { Quintal, Relogio, Sofa } from '../../../environments/Interiores';
import { Arvore, Poste } from '../../../props/Objetos';
import { Bolha, Etiqueta, Foco, LinhasVel, Onomatopeia, Particulas, Poeira, Poof, Raios, Tinta, Vinheta } from '../../../effects/Efeitos';
import { Cartaz, Proibido, Shampoo } from '../../../props/Policia';
import { Picanha } from '../../../props/Comida';
import { C, Pegada, S } from './comum';

const Tijolos: React.FC = () => <g><rect x={-500} y={-300} width={2100} height={1900} fill="#C2684A" />{Array.from({ length: 22 }, (_, r) => Array.from({ length: 15 }, (_, i) => rand(i * 5 + r * 17) > 0.4 && <rect key={`${r}-${i}`} x={-500 + i * 142 + (r % 2) * 70} y={-290 + r * 84} width={130} height={72} rx={8} fill={rand(i + r * 3) > 0.5 ? '#CF7753' : '#B55C40'} />))}<rect x={-500} y={1330} width={2100} height={900} fill="#B9A79C" /><path d="M-500 1330 H1600" {...S} strokeWidth={9} /><path d="M-500 1500 H1600 M-500 1720 H1600" stroke="#9C8A80" strokeWidth={7} /></g>;
/** 0,00 – 3,70 · muro com cartazes de procurado caindo no lugar, um por palavra forte */
export const Gancho: C = ({ T }) => {
  const L: [number, number, number, number, number, any, string][] = [[245, 560, -7, 0.16, 0.95, 'heroi', 'PROCURADO'], [835, 520, 6, 0.82, 1.0, 'sapeca', 'PROCURADO'], [540, 330, -2, 1.42, 0.92, 'inocente', 'BANIDO'], [120, 1010, 9, 2.05, 0.8, 'guloso', 'PROIBIDO'], [965, 985, -9, 2.5, 0.82, 'hipnotizado', 'PROIBIDO']];
  const bate = L.reduce((a, l) => a + (T > l[3] ? 6 * Math.exp(-14 * (T - l[3])) : 0), 0);
  return (
    <Palco t={T} cam={{ x: 540, y: kf(T, [[0, 1080], [3.7, 1010]]), z: kf(T, [[-0.2, 1.34], [0.5, 1.2, 'out'], [3.7, 1.02, 'io']]) }} tremor={bate}>
      <Camada prof={0.9}><Tijolos /><Foco x={540} y={760} r={760} cor="#FFE9B0" o={0.95} />
        {L.map(([x, y, r, t0, s, e, tt], i) => { if (T < t0 - 0.12) return null; const p = ramp(T, t0 - 0.12, t0, 'in'); return <g key={i} transform={`translate(${x} ${y})`}><Cartaz t={T} titulo={tt} expr={e} linha={['R$ 50 EM CARNE', 'NÃO ALIMENTE', '3 CIDADES', 'COMEU TUDO', 'FAZ CARINHA'][i]} rot={r + eco(T, t0, 5, 8) * 6} s={s * mix(1.7, 1, p)} /></g>; })}
      </Camada>
      <Camada>
        {/* gag de fundo: um garçom espia e se esconde */}
        <Orelha t={T} x={540} y={1500} s={kf(T, [[0, 1.16], [3.7, 1.22]])} rabo={1.3} cabRot={kf(T, [[0, 0], [0.8, 0], [1.05, -13, 'back'], [2.0, -13], [2.25, 12, 'back'], [3.3, 12], [3.5, 0, 'back']])} expr={[[0, 'inocente']]} olhar={kf2(T, [[0, [0, 0]], [0.95, [0, 0]], [1.08, [-0.7, -0.7]], [1.5, [0.8, -0.7]], [1.75, [0, 0]], [2.15, [0, -0.9]], [2.4, [0, 0]]])} sq={1 + eco(T, 0.82, 4, 6) * 0.04 + eco(T, 1.42, 4, 6) * 0.04} />
      </Camada>
      <Vinheta o={0.26} />
    </Palco>
  );
};
/** 3,70 – 6,12 · a obra que nem inaugurou já baniu o cachorro; câmera vai ao rosto, pisca, língua */
export const Obra: C = ({ T }) => {
  const u = T - 3.7, cai = ramp(T, 4.05, 4.3, 'in');
  return (
    <Palco t={T} cam={{ x: kf(u, [[0, 540], [0.95, 540], [1.75, 380, 'io'], [2.5, 378]]), y: kf(u, [[0, 880], [0.95, 900], [1.75, 1168, 'io'], [2.5, 1160]]), z: kf(u, [[0, 0.92], [0.95, 0.98, 'lin'], [1.75, 2.25, 'io'], [2.5, 2.4, 'lin']]) }} tremor={T > 4.3 ? 14 * Math.exp(-9 * (T - 4.3)) : 0}>
      <Camada prof={0.2}><Ceu t={T} /></Camada>
      <Camada><rect x={-600} y={1330} width={2400} height={900} fill="#CDB79F" /><path d="M-600 1330 H1800" {...S} strokeWidth={9} /><path d="M-600 1500 H1800" stroke="#B39B82" strokeWidth={8} />
        <Fachada t={T} obra />
        <g transform={`translate(560 ${mix(-300, 830, cai)}) rotate(${eco(T, 4.3, 2.4, 3.4) * 7})`}><path d="M-120 -160 L-80 -1400 M120 -160 L80 -1400" {...S} strokeWidth={9} /><Proibido s={1.3} /><g transform="translate(0 262) rotate(-2)"><rect x={-300} y={-56} width={600} height={112} rx={14} fill="#F0483E" {...S} strokeWidth={9} /><text y={20} textAnchor="middle" fontFamily="Poppins" fontWeight={900} fontSize={57} fill="#fff">ORELHA NÃO!</text></g></g>
        <Poeira x={560} y={1010} p={ramp(T, 4.3, 5.0)} s={1.2} cor="#EBDCC6" />
        <Orelha t={T} x={380} y={1500} s={0.76} semPisca expr={[[0, 'inocente'], [5.42, 'satisfeito'], [5.56, 'inocente'], [5.66, 'linguinha']]} cabRot={kf(T, [[3.7, 6], [4.3, 6], [4.42, -5, 'back'], [5.6, 0], [5.8, 9, 'back']])} olhar={kf2(T, [[3.7, [0.3, -0.9]], [4.75, [0.3, -0.9]], [4.95, [0, 0]]])} rabo={T > 5.6 ? 1.5 : 0.6} sq={1 - eco(T, 4.3, 5, 7) * 0.07} />
      </Camada>
      <Vinheta o={0.3} />
    </Palco>
  );
};
/** 6,12 – 7,42 · cartela do nome */
export const Nome: C = ({ T }) => {
  const u = T - 6.12;
  return (
    <Palco t={T} cam={{ x: 540, y: 960, z: kf(u, [[-0.2, 1.3], [0.35, 1, 'out'], [1.4, 1.08, 'lin']]) }} tremor={T > 6.72 ? 9 * Math.exp(-9 * (T - 6.72)) : 0}>
      <Camada><Raios t={T} c1="#FFC933" c2="#FFB21E" cx={540} cy={860} n={20} vel={0.1} />
        <Orelha t={T} x={540} y={1390 + 40 * (1 - ramp(T, 6.12, 6.4, 'back'))} s={1.42} expr={[[0, 'feliz']]} rabo={1.6} sq={1 + eco(T, 6.72, 3.4, 6) * 0.12} cabRot={eco(T, 6.72, 2.6, 5) * 12} />
        <Etiqueta txt="ORELHA" x={540} y={330} t={T} t0={6.7} rot={-5} tam={150} cor={COR.vermelho} corTxt="#fff" />
        {/* apontadores de cada orelha: detalhe para rever */}
        {T > 6.95 && <g opacity={ramp(T, 6.95, 7.05)}><text x={176} y={700} textAnchor="middle" fontFamily="Poppins" fontWeight={800} fontSize={36} fill={COR.linha} transform="rotate(-8 176 700)">radar</text><path d="M190 724 Q230 770 300 740" fill="none" {...S} /><text x={930} y={720} textAnchor="middle" fontFamily="Poppins" fontWeight={800} fontSize={36} fill={COR.linha} transform="rotate(7 930 720)">preguiça</text><path d="M900 744 Q880 800 800 800" fill="none" {...S} /></g>}
      </Camada>
      <Vinheta o={0.24} />
    </Palco>
  );
};
const NuvemD: React.FC<{ x: number; y: number; s: number; cor: string }> = ({ x, y, s, cor }) => <path d="M-160 40 C-230 30 -210 -50 -140 -44 C-130 -110 -30 -120 0 -70 C50 -120 150 -90 140 -34 C210 -40 220 40 150 40 Z" transform={`translate(${x} ${y}) scale(${s})`} fill={cor} />;
/** 7,42 – 11,80 · entrada de super-herói: vento, luz rasante, capa; some deixando capa e coleira */
export const Heroi: C = ({ T }) => {
  const u = T - 7.42; const inv = kf(T, [[10.74, 1], [10.92, 0, 'out'], [11.3, 0], [11.42, 1, 'back']]); const luz = ramp(T, 8.74, 9.1, 'out');
  const v = osc(T, 1.9, 1);
  return (
    <Palco t={T} cam={{ x: 540, y: kf(u, [[-0.2, 1240], [1.2, 1140, 'io'], [1.55, 900, 'io'], [4.4, 860]]), z: kf(u, [[-0.2, 1.7], [1.2, 1.62, 'lin'], [1.55, 0.98, 'back'], [3.2, 1.06, 'lin'], [3.45, 1.2, 'back'], [4.4, 1.24]]), rot: kf(u, [[0, -4], [1.2, -3], [1.55, 0, 'back']]) }} tremor={T > 8.8 ? 8 * Math.exp(-5 * (T - 8.8)) + (T > 10.8 ? 7 * Math.exp(-7 * (T - 10.8)) : 0) : 1.5}>
      <Camada prof={0.3}><rect x={-900} y={-900} width={2900} height={3800} fill="#4A30A8" /><Raios t={T} c1={luz > 0.5 ? '#5A32C8' : '#2D2270'} c2={luz > 0.5 ? '#7A4BEB' : '#362A82'} cx={540} cy={900} n={24} vel={0.16} /><Foco x={540} y={760} r={820} cor="#FFE9A0" o={0.85 * luz} /></Camada>
      <Camada prof={0.6}>{[0, 1, 2, 3].map((i) => <NuvemD key={i} x={((T * (120 + i * 40) + i * 420) % 1700) - 300} y={420 + i * 210} s={1.1 + i * 0.2} cor={i % 2 ? '#9C7BFF' : '#7F5BEE'} />)}</Camada>
      <Camada>
        <path d="M-300 2100 L-200 1560 L120 1500 L300 1420 L780 1420 L960 1510 L1300 1560 L1500 2100 Z" fill="#2B1F63" {...S} strokeWidth={10} /><path d="M300 1420 L780 1420 L740 1470 L360 1478 Z" fill="#6E51D8" /><path d="M420 1480 L380 1640 M640 1470 L700 1620" stroke="#40308C" strokeWidth={10} />
        <Orelha t={T} x={540} y={1430} s={1.32} vista="empe" semPisca expr={[[0, 'heroi']]} corpo={inv} capa={0.75 + v * 0.13} pataE={[34, 26]} pataD={kf2(T, [[7.4, [-34, 26]], [8.6, [-34, 26]], [8.7, [-26, 60]], [8.86, [66, -300], 'back'], [10.2, [70, -292]], [10.4, [-34, 26], 'back']])} pernaE={[-12, 0]} pernaD={[14, 0]} sq={1 + eco(T, 8.86, 3, 5) * 0.09 - ramp(T, 8.6, 8.7) * 0.06 * (T < 8.8 ? 1 : 0)} cabRot={kf(T, [[7.4, -6], [8.7, 4], [8.9, -9, 'back'], [11.4, -5]])} olhar={[0.35, -0.3]} rabo={0.8} luz={{ cor: '#FFF0B0', o: 0.4 * luz }} />
        <Poof x={540} y={1130} p={ramp(T, 10.8, 11.4)} s={1.5} cor="#EADFFF" /><Poof x={540} y={1130} p={ramp(T, 11.34, 11.8)} s={1.2} cor="#FFF3C4" />
        <Particulas t={T} modo="sobe" cor="#FFE08A" n={22} cx={540} cy={1000} r={600} o={luz} />
      </Camada>
      <LinhasVel t={T} ang={0} o={0.35} n={16} />
      <Etiqueta txt="INVISIBILIDADE" x={540} y={300} t={T} t0={10.82} rot={-3} tam={92} cor={COR.ciano} />
      <Vinheta o={0.5} cor="#120A3C" />
    </Palco>
  );
};
/** 11,80 – 13,05 · quebra: ele lambe a pata e cai duro para o lado */
export const LambePata: C = ({ T }) => {
  const cai = kf(T, [[12.3, 0], [12.42, -7, 'io'], [12.62, 84, 'in'], [12.72, 76, 'out'], [12.8, 82]]); const lam = osc(T, 3.4, 1);
  return (
    <Palco t={T} cam={{ x: 540, y: 1120, z: 1.12 }} tremor={T > 12.62 ? 10 * Math.exp(-12 * (T - 12.62)) : 0}>
      <Camada prof={0.85}><Ceu t={T} /><Quintal t={T} nome="ORELHA" /></Camada>
      <Camada><g transform={`rotate(${cai} 400 1500)`}><Orelha t={T} x={400} y={1500} s={1.16} semPisca expr={[[0, 'linguinha'], [12.34, 'panico'], [12.64, 'desconfiado']]} pataD={T < 12.34 ? [-34, -262 + lam * 22] : [60, -150]} cabRot={T < 12.34 ? 10 + lam * 5 : 0} cabY={T < 12.34 ? lam * 5 : 0} pataE={[0, 0]} /></g>
        <Poeira x={760} y={1500} p={ramp(T, 12.62, 13.1)} s={1.3} cor="#D9F0B8" /></Camada>
      <Onomatopeia txt="PLOF" x={300} y={600} t={T} t0={12.62} dur={0.45} tam={140} rot={-9} />
      <Vinheta o={0.28} />
    </Palco>
  );
};
/** 13,05 – 16,82 · banho: arregala os olhos, some na hora, coleira fica boiando */
export const Banho: C = ({ T }) => {
  const vis = T < 15.28 ? 1 : 0; const p1 = T < 14.62, p2 = T < 15.62;
  const cam = p1 ? { x: 560, y: kf(T, [[13, 1010], [14.6, 1040]]), z: kf(T, [[13, 1.0], [14.6, 1.08, 'lin']]) } : p2 ? { x: 742, y: 1100, z: kf(T, [[14.6, 1.9], [15.2, 2.06, 'lin'], [15.3, 1.8, 'back']]) } : { x: kf(T, [[15.62, 470], [16.8, 500]]), y: 985, z: kf(T, [[15.62, 1.34], [16.8, 1.46, 'lin']]) };
  return (
    <Palco t={T} cam={cam}>
      <Camada prof={0.92}><Banheiro t={T} /></Camada>
      <Camada>
        <Banheira x={740} y={1560} s={1.02} t={T} parte="tras" />
        <Orelha t={T} x={740} y={1500} s={0.92} sombra={false} corpo={vis} semPisca={T > 14.7} expr={[[0, 'feliz'], [14.2, 'desconfiado'], [14.78, 'panico']]} olhar={kf2(T, [[13, [0, 0]], [14.2, [-0.9, -0.3]], [14.75, [-0.8, -0.3]], [14.85, [0, 0], 'back']])} sq={T > 14.78 && T < 15.28 ? 1.1 + osc(T, 14, 0.015) : 1} tremor={T > 14.85 && vis ? 1 : 0} coleiraSolta={vis ? 0 : 150 + osc(T, 0.9, 12)} cabRot={kf(T, [[13, 5], [14.2, -8, 'back'], [14.8, 0, 'back']])} />
        <Poof x={740} y={1180} p={ramp(T, 15.26, 15.85)} s={1.7} cor="#F4FDFF" />
        <Banheira x={740} y={1560} s={1.02} t={T} parte="frente" />
        <Personagem d={LEO} t={T} x={mix(180, 270, ramp(T, 13.1, 13.7, 'io'))} y={1660} s={0.92} vira={kf(T, [[13, 0.6], [16.1, 0.6], [16.35, 0.05, 'back']])} expr={[[0, 'feliz'], [13.9, 'maldade'], [15.3, 'surpresa'], [15.86, 'decepcao']]} olhar={kf2(T, [[13, [0.8, 0]], [15.9, [0.9, 0.3]], [16.15, [0.9, 0.3]], [16.35, [0, 0]]])} p={{ maoD: kf2(T, [[13, [120, 60]], [13.8, [120, 60]], [14.1, [190, -60], 'back'], [15.8, [180, -40]], [16.2, [130, 130]]]), formaD: 'segura', maoE: kf2(T, [[13, [-110, 120]], [15.4, [-120, -80], 'back'], [16.0, [-90, 170]]]), formaE: T > 15.3 && T < 15.9 ? 'aberta' : 'relax', cabRot: kf(T, [[13, 4], [15.9, 4], [16.3, -5, 'back']]), inclina: kf(T, [[13, 5], [15.3, 5], [15.5, -4, 'back'], [16.2, 1]]) }} itemD={<Shampoo s={0.9} y={-10} />} />
        {Array.from({ length: 8 }, (_, i) => { const p = (T * 0.35 + i / 8) % 1; return <circle key={i} cx={560 + rand(i) * 420 + osc(T, 0.5, 16, i)} cy={1220 - p * 700} r={12 + rand(i + 4) * 20} fill="#fff" fillOpacity={0.4} stroke="#fff" strokeWidth={5} opacity={1 - p} />; })}
      </Camada>
      <Onomatopeia txt="PUF!" x={760} y={560} t={T} t0={15.3} dur={0.32} tam={150} rot={8} cor={COR.ciano} />
      <Vinheta o={0.28} cor="#0E3A4C" />
    </Palco>
  );
};
/** 16,82 – 18,58 · finge que não ouve, em primeiro plano */
export const Finge: C = ({ T }) => {
  const u = T - 16.82; const grita = Math.max(0, osc(T, 2.2, 1));
  return (
    <Palco t={T} cam={{ x: 540, y: kf(u, [[0, 1060], [1.8, 1090]]), z: kf(u, [[-0.2, 1.05], [1.8, 1.16, 'lin']]) }}>
      <Camada prof={0.8}><Ceu t={T} /><Quintal t={T} nome="ORELHA" />
        <Personagem d={LEO} t={T} x={800} y={1430} s={0.52} vira={-0.4} expr={[[0, 'furia']]} fala={grita} p={{ maoE: [-104, -50], maoD: [104, -50], cotE: 1, cotD: 1, naFrente: true, formaE: 'aberta', formaD: 'aberta', inclina: -5 - grita * 5 }} />
        {[0, 1, 2].map((i) => { const p = (T * 1.6 + i / 3) % 1; return <path key={i} d={`M${700 - p * 130} ${1010 - 20 - p * 40} q${-30 - p * 26} ${40 + p * 30} 0 ${90 + p * 80}`} fill="none" stroke="#fff" strokeWidth={13} strokeLinecap="round" opacity={(1 - p) * 0.95} />; })}
      </Camada>
      <Camada prof={1.1}><Orelha t={T} x={370} y={1640} s={1.3} expr={[[0, 'neutro'], [17.35, 'desconfiado'], [18.05, 'sapeca']]} cabRot={kf(T, [[16.8, -10], [18.0, -12], [18.2, 6, 'back']])} olhar={kf2(T, [[16.8, [-0.8, -0.6]], [17.4, [-0.7, -0.5]], [17.5, [0.95, 0.1]], [17.8, [0.95, 0.1]], [17.9, [-0.8, -0.7]], [18.15, [0, 0]]])} pataD={T > 17.5 && T < 18.4 ? [66, -330] : [0, 0]} rabo={0.5} /></Camada>
      <Vinheta o={0.3} />
    </Palco>
  );
};
/** 18,58 – 20,08 · busca: rua e embaixo da cama */
export const BuscaRua: C = ({ T }) => {
  const f = T * 2.1; const x = kf(T, [[18.4, 200], [19.4, 640, 'lin']]);
  return (
    <Palco t={T} cam={{ x: x + 40, y: 960, z: 1.08 }}>
      <Camada prof={0.2}><Ceu t={T} /></Camada><Camada prof={0.7}><Predios seed={9} y={1420} n={11} w={270} hMin={460} hMax={820} lojas x0={-500} /></Camada>
      <Camada prof={0.98}><Calcadao y={1430} /><Rua y={1660} h={500} /><Poste x={880} y={1500} s={1.3} /><Arvore x={-60} y={1490} s={1.1} t={T} cor="#7CC872" /></Camada>
      <Camada><Personagem d={LEO} t={T} x={x} y={1600} s={0.88} vista="lado" vira={0.4} expr="desespero" fala={Math.max(0, osc(T, 2.4, 1))} p={{ ...poseAndar(caminhada(f, 150, 60), LEO.tronco, 1), maoE: [70, -160], maoD: [86, -150], cotE: -1, cotD: -1, formaE: 'aberta', formaD: 'aberta', inclina: 9 }} />
        {/* a coleira segue atrás dele: gag para rever */}
        <Orelha t={T} x={x - 330} y={1610} s={0.6} vista="lado" fase={T * 2.6} corpo={0} expr="feliz" /></Camada>
      <Onomatopeia txt="ORELHAAA?" x={560} y={390} t={T} t0={18.72} dur={0.66} tam={118} rot={-5} cor="#fff" />
      <Vinheta o={0.28} />
    </Palco>
  );
};
export const BuscaCama: C = ({ T }) => (
  <Palco t={T} cam={{ x: 540, y: 1010, z: kf(T, [[19.2, 1.02], [20.1, 1.1, 'lin']]) }}>
    <Camada><EmbaixoDaCama t={T} parte="fundo" />
      <Personagem d={LEO} t={T} x={kf(T, [[19.2, 560], [20.1, 540]])} y={kf(T, [[19.2, 60], [19.45, 236, 'back'], [20.1, 230]])} s={1.0} rot={180} sombra={false} semPisca expr={[[0, 'foco'], [19.75, 'confusao']]} olhar={kf2(T, [[19.4, [0.9, 0]], [19.62, [0.9, 0]], [19.72, [-0.9, 0]], [20, [-0.9, 0]]])} p={{ maoE: [-190, -150], maoD: [190, -150], cotE: -1, cotD: -1, formaE: 'aberta', formaD: 'aberta' }} />
      <Orelha t={T} x={870} y={1330} s={0.8} corpo={0} expr="neutro" sombra={false} coleiraSolta={-60 + osc(T, 0.8, 6)} /><EmbaixoDaCama t={T} parte="saia" /></Camada>
    <Foco x={540} y={1000} r={500} cor="#FFE9B0" o={0.4} /><Vinheta o={0.7} cor="#0E0828" r={44} />
  </Palco>
);
/** 20,08 – 20,72 · relógio: três horas voam */
export const TresHoras: C = ({ T }) => {
  const p = ramp(T, 20.08, 20.66, 'io'); const h = p * 3; const cor = p < 0.4 ? '#7FD4F2' : p < 0.75 ? '#FFB25E' : '#4A3A8C';
  return (
    <Palco t={T} cam={{ x: 540, y: 960, z: kf(T, [[20, 1.06], [20.7, 1.16, 'lin']]) }} tremor={2.4}>
      <Camada><rect x={-400} y={-400} width={1900} height={2800} fill={cor} /><Raios t={T * 3} c1={cor} c2="#ffffff22" cx={540} cy={860} n={18} vel={0.5} />
        <circle cx={540} cy={860} r={390} fill="#F0483E" {...S} strokeWidth={16} /><circle cx={540} cy={860} r={318} fill="#FFFDF6" {...S} strokeWidth={9} />{Array.from({ length: 12 }, (_, i) => <text key={i} x={540 + Math.sin((i * Math.PI) / 6) * 260} y={884 - Math.cos((i * Math.PI) / 6) * 260} textAnchor="middle" fontFamily="Poppins" fontWeight={900} fontSize={64} fill={COR.linha}>{i || 12}</text>)}
        <path d="M0 26 L0 -150" transform={`translate(540 860) rotate(${60 + h * 30})`} {...S} strokeWidth={30} /><path d="M0 40 L0 -228" transform={`translate(540 860) rotate(${h * 360})`} {...S} strokeWidth={20} /><circle cx={540} cy={860} r={26} fill={COR.amarelo} {...S} />
        <path d="M250 520 A120 120 0 0 1 420 440 Z M830 520 A120 120 0 0 0 660 440 Z" fill={COR.amarelo} {...S} strokeWidth={12} /></Camada>
      <Etiqueta txt={`+${Math.min(3, Math.floor(h + 0.05))}H`} x={540} y={270} t={T} t0={19.9} tam={170} rot={-4} />
    </Palco>
  );
};
/** 20,72 – 23,86 · sofá: a coleira está ali desde o começo; ele reaparece com toda a calma */
export const Sofazinho: C = ({ T }) => {
  const ap = kf(T, [[22.86, 0], [23.16, 1, 'io']]); const senta = kf(T, [[20.6, 0], [21.05, 1, 'in']]);
  return (
    <Palco t={T} cam={{ x: kf(T, [[20.7, 400], [22.3, 420], [22.85, 560, 'io'], [23.9, 580]]), y: kf(T, [[20.7, 1120], [23.9, 1130]]), z: kf(T, [[20.7, 1.24], [22.3, 1.34, 'lin'], [22.85, 1.12, 'io'], [23.9, 1.2, 'lin']]) }}>
      <Camada prof={0.8}><SalaDia t={T} tarde={1} semPorta /></Camada>
      <Camada><g transform={`translate(0 ${eco(T, 21.05, 3, 6) * -12})`}><Sofa x={540} y={1580} s={1.12} /></g>
        {/* bolha do Léo: é ela que desliga o poder do cachorro */}
        <Bolha x={420} y={1150} r={440} t={T} o={0.28 * ramp(T, 22.7, 22.95) * (1 - ramp(T, 23.2, 23.6))} />
        <Personagem d={LEO} t={T} x={360} y={1660 - (1 - senta) * 130} s={0.92} vira={kf(T, [[20.7, -0.1], [23.2, -0.1], [23.42, 0.6, 'back']])} sombra={false} expr={[[0, 'esforco'], [21.1, 'decepcao'], [23.34, 'surpresa'], [23.6, 'decepcao']]} olhar={kf2(T, [[20.7, [0, 0.6]], [22, [-0.2, 0.5]], [23.2, [0, 0.3]], [23.36, [0.95, 0.2]]])} p={{ quadril: 74, peE: [-30, 0, 0], peD: [30, 0, 0], maoE: [-140, 160], maoD: [130, 170], cabRot: kf(T, [[20.7, 10], [21.1, 14], [23.2, 12], [23.45, 2, 'back']]), sq: 1 - eco(T, 21.05, 3, 6) * 0.06 + osc(T, 0.7, 0.012) }} />
        <Orelha t={T} x={760} y={1372} s={0.92} sombra={false} corpo={ap} expr={[[0, 'inocente'], [23.4, 'linguinha']]} olhar={T < 23.5 ? [0, 0] : [-0.9, -0.2]} cabRot={kf(T, [[22.8, 0], [23.45, 0], [23.6, -8, 'back']])} rabo={0.8} /></Camada>
      <Vinheta o={0.42} cor="#4A1A2C" />
    </Palco>
  );
};
/** 23,86 – 27,22 · descobre o rodízio: panfleto na cara, pupilas de picanha */
export const Descobre: C = ({ T }) => {
  const bate = 24.62; const p = ramp(T, 24.1, bate, 'in'); const desc = ramp(T, 25.1, 25.42, 'io'); const hip = ramp(T, 25.9, 26.12, 'back');
  const fx = mix(1400, 540, p), fy = mix(420, 900, p) + desc * 560;
  return (
    <Palco t={T} cam={{ x: 540, y: kf(T, [[23.8, 1060], [25.85, 1040], [26.15, 960, 'back'], [27.2, 930]]), z: kf(T, [[23.8, 1.0], [25.85, 1.1, 'lin'], [26.15, 1.5, 'back'], [27.2, 1.78, 'lin']]) }} tremor={T > bate ? 9 * Math.exp(-9 * (T - bate)) + hip * 1.2 : 0}>
      <Camada prof={0.85}>{hip > 0.02 ? <Raios t={T} c1="#F0483E" c2="#FF7A45" cx={540} cy={960} n={22} vel={0.2} /> : <><Ceu t={T} /><Quintal t={T} nome="ORELHA" /></>}</Camada>
      <Camada>
        {hip > 0.02 && Array.from({ length: 7 }, (_, i) => { const a = i * 0.9 + T * 0.7; return <Picanha key={i} x={540 + Math.cos(a) * 330 * hip} y={930 + Math.sin(a) * 440 * hip} rot={osc(T, 0.5, 20, i * 0.2)} s={0.85 * hip} />; })}
        <Orelha t={T} x={540} y={1480} s={1.24} semPisca={T > 25.9} pupila={hip > 0.4 ? <Picanha s={0.44} /> : undefined} expr={[[0, 'neutro'], [24.4, 'panico'], [25.0, 'desconfiado'], [25.9, 'hipnotizado']]} olhar={T < bate ? [mix(-0.4, 0.8, p), -0.4] : T < 25.9 ? [0, 0.9] : [0, 0]} cabRot={eco(T, bate, 3, 5) * -14} sq={1 - eco(T, bate, 3.4, 6) * 0.08 + eco(T, 25.92, 3, 5) * 0.12} rabo={hip > 0.3 ? 2.4 : 0.5} tremor={hip * 0.8} />
        {T > 24.05 && T < 27.2 && <g transform={`translate(${fx} ${fy}) rotate(${mix(260, -6, p) + eco(T, bate, 4, 5) * 10 + desc * 10}) scale(${mix(0.8, 1.12, p) - desc * 0.1})`} opacity={1 - ramp(T, 26.0, 26.2)}><rect x={-190} y={-240} width={380} height={480} rx={8} fill="#FFC933" {...S} strokeWidth={9} /><text y={-160} textAnchor="middle" fontFamily="Poppins" fontWeight={900} fontSize={40} fill={COR.linha}>{NOME}</text><text y={-84} textAnchor="middle" fontFamily="Poppins" fontWeight={900} fontSize={72} fill="#F0483E">RODÍZIO</text><Picanha y={30} s={1.5} /><text y={156} textAnchor="middle" fontFamily="Poppins" fontWeight={900} fontSize={44} fill={COR.linha}>COMA ATÉ CAIR</text><text y={204} textAnchor="middle" fontFamily="Poppins" fontWeight={700} fontSize={28} fill={COR.linha}>(menos cachorro)</text></g>}
      </Camada>
      <Onomatopeia txt="PLAFT!" x={300} y={440} t={T} t0={bate} dur={0.4} tam={140} />
      <Vinheta o={0.38} />
    </Palco>
  );
};
/** 27,22 – 30,08 · família chega à churrascaria */
export const Chegada: C = ({ T }) => {
  const u = T - 27.22; const f = T * 1.35; const anda = (H: number, k: number) => { const w = Math.sin((f + k) * Math.PI * 2); return { peE: [0, -Math.max(0, w) * 40, 0] as [number, number, number], peD: [0, -Math.max(0, -w) * 40, 0] as [number, number, number], quadril: -Math.abs(w) * 8, inclina: w * 2.4, maoE: [-34, H * 0.76 - w * 16] as [number, number], maoD: [34, H * 0.76 + w * 16] as [number, number] }; };
  const ab = kf(T, [[28.55, 0], [28.95, 1, 'back']]); const z = kf(T, [[27.2, 0], [29.0, 1, 'io'], [30.1, 1.25]]);
  const G: [any, number, number, any, number][] = [[PAI, 300, 0, 'orgulho', 0.76], [MAE, 520, 0.3, 'feliz', 0.76], [IRMAO, 700, 0.55, 'radiante', 0.72], [LEO, 850, 0.8, 'feliz', 0.72]];
  return (
    <Palco t={T} cam={{ x: 540, y: kf(u, [[-0.2, 700], [1.2, 960, 'io'], [2.9, 990]]), z: kf(u, [[-0.2, 1.05], [1.2, 0.98, 'io'], [2.9, 1.12, 'lin']]) }}>
      <Camada prof={0.2}><Ceu t={T} /></Camada>
      <Camada><rect x={-600} y={1330} width={2400} height={900} fill="#D8C4AC" /><path d="M-600 1330 H1800" {...S} strokeWidth={9} />{[1440, 1590, 1800].map((y) => <path key={y} d={`M-600 ${y} H1800`} stroke="#BFA88E" strokeWidth={7} />)}
        <Fachada t={T} aberta={ab} />
        {G.map(([d, x, k, e, s], i) => { const px = mix(x - 60, mix(x, 540, 0.45), z), py = mix(1700, 1500, z), ss = s * mix(1.05, 0.78, z); return <Personagem key={i} d={d} t={T} x={px} y={py} s={ss} vista="costas" expr={e} p={anda(d.tronco, k)} />; })}
        {/* no canto: moita que anda */}
        <g transform={`translate(${mix(1250, 860, ramp(T, 28.3, 30))} ${1640 - Math.abs(osc(T, 2.4, 14))})`}><ellipse cy={6} rx={130} ry={18} fill={COR.linha} opacity={0.2} /><circle cx={-60} cy={-50} r={66} fill="#4FAF5E" {...S} /><circle cx={60} cy={-50} r={66} fill="#4FAF5E" {...S} /><circle cy={-90} r={80} fill="#5FC06E" {...S} /><path d="M-86 -140 C-110 -200 -110 -240 -96 -262 C-66 -240 -44 -200 -38 -166 Z" fill="#B86F2C" {...S} /></g>
      </Camada>
      <Etiqueta txt="DOMINGO" x={540} y={250} t={T} t0={27.34} fim={28.6} tam={100} rot={-4} />
      <Vinheta o={0.28} />
    </Palco>
  );
};
/** 30,08 – 32,12 · "deixamos em casa": dor na janela */
export const NaJanela: C = ({ T }) => (
  <Palco t={T} cam={{ x: 540, y: kf(T, [[30, 960], [32.2, 930]]), z: kf(T, [[30, 1.0], [32.2, 1.16, 'lin']]) }}>
    <Camada><rect x={-500} y={-400} width={2100} height={2800} fill="#7FB8E0" />{Array.from({ length: 28 }, (_, i) => <path key={i} d={`M-500 ${-380 + i * 96} H1600`} stroke="#6BA6D2" strokeWidth={8} />)}
      <rect x={130} y={420} width={820} height={860} rx={20} fill="#FFF6E2" {...S} strokeWidth={12} /><rect x={190} y={480} width={700} height={740} fill="#FFD9A0" {...S} strokeWidth={9} />
      <clipPath id="jan"><rect x={190} y={480} width={700} height={740} /></clipPath>
      <g clipPath="url(#jan)"><rect x={190} y={960} width={700} height={300} fill="#C98A5E" /><path d="M190 480 C260 700 200 900 190 1220 L280 1220 C300 900 350 640 380 480 Z M890 480 C820 700 880 900 890 1220 L800 1220 C780 900 730 640 700 480 Z" fill="#F2735E" {...S} />
        <Orelha t={T} x={540} y={1370} s={1.24} sombra={false} expr={[[0, 'triste'], [31.72, 'triste'], [31.8, 'sapeca']]} olhar={kf2(T, [[30, [0.3, 0.2]], [31.0, [-0.5, 0.2]], [31.6, [0, 0]]])} pataE={[-40, -150]} pataD={[40, -150]} rabo={0} cabY={kf(T, [[30, 0], [31.72, 26], [31.85, 0, 'back']])} /></g>
      <path d="M540 480 V700" {...S} strokeWidth={9} opacity={0} /><path d="M250 560 L370 480 M240 700 L420 540" stroke="#fff" strokeWidth={16} opacity={0.4} strokeLinecap="round" /><rect x={90} y={1270} width={900} height={60} rx={12} fill="#FFF6E2" {...S} strokeWidth={10} />
      {[190, 420, 660, 890].map((x, i) => <g key={i} transform={`translate(${x} 1270)`}><path d="M0 0 V-60" stroke="#3E8E5A" strokeWidth={12} /><circle cy={-72} r={26} fill={i % 2 ? '#FFC933' : '#EE6C8A'} {...S} strokeWidth={5} /></g>)}
    </Camada>
    <Tinta cor="#2A3B8C" o={0.16 * (1 - ramp(T, 31.72, 31.84))} />
    <Vinheta o={0.44} />
  </Palco>
);
void E; void mola; void Relogio; void Pegada; void SalaDia;
