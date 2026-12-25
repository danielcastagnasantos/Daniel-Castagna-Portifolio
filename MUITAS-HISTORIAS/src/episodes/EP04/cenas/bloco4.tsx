import React from 'react';
import { Camada, Palco } from '../../../camera/Camera';
import { Personagem } from '../../../characters/Personagem';
import { OlhoJanela } from '../../../characters/Sherex';
import { NARRADOR } from '../../../config/personagens';
import { COR } from '../../../config/tema';
import { mola, osc, ramp } from '../../../animations/anim';
import { Foco, Tinta, Vinheta } from '../../../effects/Efeitos';
import { Armario, MAPA, MesaB, QuartoA, QuartoB } from '../../../environments/Quarto';
import { Cursor, Janela, Mesa } from '../../../props/Computador';
import { Txt } from '../../../props/Festa';
import { fala } from '../voz';
import { C, kf, naMao, pulso, S } from './comum';

const Manha: React.FC<{ x?: number; y?: number; r?: number; o?: number }> = ({ x = 620, y = 780, r = 820, o = 0.4 }) => <g><Tinta cor="#7F93B8" o={0.62} modo="multiply" /><g style={{ mixBlendMode: 'screen' }}><Foco x={x} y={y} r={r} cor="#D6E6FF" o={o} /></g></g>;

/** Print 8.001: a cama vista de cima do guarda-roupa. Cabeceira à direita, como na vista B; o luar da janela entra pela esquerda. */
const VistaDeCima: React.FC<{ T: number }> = ({ T }) => (
  <g>
    <rect x={-60} y={-60} width={1100} height={1300} fill="#A8743F" />{Array.from({ length: 12 }, (_, i) => <path key={i} d={`M${-60 + i * 96} 1240 L${220 + i * 52} -60`} stroke="#7E532B" strokeWidth={6} />)}
    <path d="M-60 -60 H1040 V120 H-60 Z" fill="#5E86C9" {...S} /><path d="M120 1000 Q420 900 800 980 Q900 1040 780 1120 Q420 1180 140 1100 Q60 1050 120 1000 Z" fill="#F2A65A" {...S} /><path d="M170 1016 Q430 940 760 1000" fill="none" stroke="#FFE0A3" strokeWidth={12} strokeLinecap="round" />
    <path d="M34 250 H884 L960 800 H-26 Z" fill="#7A4A2A" {...S} strokeWidth={10} /><path d="M52 268 H868 L932 760 H0 Z" fill="#FFFDF6" {...S} /><path d="M610 300 Q640 276 830 288 Q872 300 896 690 Q890 726 846 730 Q660 742 636 716 Q600 640 610 300 Z" fill="#fff" {...S} strokeWidth={9} /><path d="M676 330 Q662 500 684 680" fill="none" stroke={COR.linha} strokeOpacity={0.2} strokeWidth={9} />
    <g transform="translate(150 520) rotate(88)"><Personagem d={NARRADOR} t={0.4} x={0} y={0} s={0.98} semPisca sombra={false} expr="dormindo" p={{ cabRot: 5, maoE: [-60, 90], maoD: [60, 90] }} /></g>
    <path d={`M26 262 H470 C560 300 ${548 + osc(T, 0.25, 5)} 420 556 520 C566 640 520 740 480 772 H-10 Z`} fill="#3D6CF0" {...S} strokeWidth={10} /><path d={`M470 264 C556 300 ${546 + osc(T, 0.25, 5)} 420 552 520 C562 640 518 740 480 770`} fill="none" stroke="#FFFDF6" strokeWidth={30} /><path d="M100 380 q110 50 230 10 M80 590 q130 46 280 0" fill="none" stroke={COR.linha} strokeOpacity={0.3} strokeWidth={9} strokeLinecap="round" />
    <Tinta cor="#3A4CA8" o={0.55} modo="multiply" />
    <path d="M-60 60 L700 330 L640 760 L-60 900 Z" fill="#BFD4FF" opacity={0.26} />
    {/* tampo do guarda-roupa em primeiro plano, com alguém deitado na beirada */}
    <path d="M-60 1092 H1040 V1300 H-60 Z" fill="#6E4120" {...S} strokeWidth={10} /><path d="M-60 1092 H1040 V1122 H-60 Z" fill="#9A6233" /><path d="M-60 1230 C-40 1040 40 1110 60 1020 C96 1080 140 1030 158 1090 C210 1060 230 1120 250 1230 Z" fill="#160B2C" stroke="#2A2044" strokeWidth={7} strokeLinejoin="round" />
    <Txt x={914} y={62} tam={40} cor="#fff" fim meio={false} peso={700}>04:16</Txt><circle cx={762} cy={48} r={11} fill={COR.vermelho} />
  </g>
);
export const DeManha: C = ({ T }) => { const m = naMao(T, 0.5); const e = mola(T, 79.0, 3, 8), dc = pulso(T, 80.55, 0.12) + pulso(T, 80.72, 0.12); return (
  <Palco t={T} cam={{ x: 556 + ramp(T, 78.3, 81) * 16 + m.dx, y: 880 + m.dy, z: 1.05 + ramp(T, 78.3, 81) * 0.09 }}>
    <Camada><QuartoA T={T} luz="manha" tela={<g><Mesa T={T} />
      <g transform={`translate(20 -20) scale(${Math.max(0.01, e) * 1.25})`}><rect x={-120} y={-92} width={240} height={204} rx={20} fill="#fff" opacity={T > 80.2 ? 0.32 : 0} /><path d="M-52 -78 H28 L54 -52 V50 H-52 Z" fill="#fff" {...S} strokeWidth={6} /><path d="M28 -78 V-52 H54" fill="none" {...S} strokeWidth={6} /><path d="M-38 34 L-14 -6 L6 20 L20 4 L40 34 Z" fill="#7A3FF2" /><circle cx={22} cy={-28} r={9} fill={COR.amarelo} /><Txt y={92} tam={34} cor="#fff" borda={COR.linha} peso={800}>print_8001.png</Txt></g>
      <Cursor x={kf(T, [[79.5, 250], [80.3, 66, 'io']])} y={kf(T, [[79.5, 170], [80.3, -66, 'io']])} s={0.6} clica={dc} /></g>} /></Camada>
    <Manha x={742} y={840} r={720} o={0.5} />
    <Camada prof={1.08}><Personagem d={NARRADOR} t={T} x={276} y={1640} s={1.1} sombra={false} vira={0.55} vista="frente" expr={[[0, 'decepcao'], [79.1, 'confusao'], [80.0, 'medo']]} fala={fala(T, 'n') * 0.75} olhar={[0.95, -0.1]} luzRosto={{ cor: '#BFD4FF', o: 0.35 }} p={{ inclina: 5, maoE: [-90, 130], maoD: [90, 110], cabY: 10 }} /></Camada>
    <Vinheta o={0.5} />
  </Palco>); };
export const EraEu: C = ({ T }) => { const a = mola(T, 80.95, 2.8, 15), z = ramp(T, 81.2, 83.5, 'io'); return (
  <Palco t={T} cam={{ x: 540 + z * 8, y: 940 - z * 30, z: 1 + z * 0.06 }}>
    <Camada prof={0.85}><Mesa T={T} c1="#3A2A7A" c2="#44338C" /></Camada>
    <Camada><Janela x={540} y={800} s={Math.max(0.01, a)} w={980} h={1240} titulo="print_8001.png" cor="#3C3560" tam={46} recorta><VistaDeCima T={T} /></Janela></Camada>
    <Vinheta o={0.55} />
  </Palco>); };
/** O mesmo quarto, a mesma peça de fita: só a câmera chega perto. */
export const Tampada: C = ({ T }) => { const w = MAPA.webcam; const m = naMao(T, 0.16); return (
  <Palco t={T} cam={{ x: w.x + 6 + m.dx, y: w.y + 66 + m.dy, z: 3.9 - ramp(T, 83.4, 86.2, 'io') * 0.75 }}>
    <Camada><QuartoA T={T} luz="manha" tela={<g><Mesa T={T} c1="#3A2A7A" c2="#44338C" /><g transform="translate(0 74) scale(0.5)"><Janela w={820} h={700} titulo="print_8001.png" cor="#3C3560" tam={42} recorta><g transform="translate(-10 -20) scale(0.86)"><VistaDeCima T={T} /></g></Janela></g></g>} />
      <g transform={`translate(${kf(T, [[84.3, 1010], [84.95, 838, 'out'], [85.45, 832], [85.9, 980, 'in']])} ${kf(T, [[84.3, 760], [84.95, 640, 'out'], [85.45, 638], [85.9, 760, 'in']])}) rotate(-160) scale(0.46)`}><path d="M-260 66 Q-120 44 -40 16" fill="none" stroke={COR.linha} strokeWidth={96} strokeLinecap="round" /><path d="M-260 66 Q-120 44 -40 16" fill="none" stroke="#2F7BF2" strokeWidth={78} strokeLinecap="round" /><path d="M8 -8 H98" stroke={COR.linha} strokeWidth={42} strokeLinecap="round" /><path d="M8 -8 H98" stroke="#E3AE82" strokeWidth={28} strokeLinecap="round" /><circle r={46} fill="#E3AE82" {...S} strokeWidth={8} /><path d="M20 14 q18 6 8 22 M0 24 q18 6 6 20" fill="none" {...S} strokeWidth={6} /></g></Camada>
    <Manha x={540} y={640} r={620} o={0.4} /><Vinheta o={0.5} />
  </Palco>); };
/** O guarda-roupa fica no alto à direita dele, fora do quadro até a câmera subir. */
export const NoArmario: C = ({ T }) => {
  const olho = kf(T, [[86.3, 0], [86.9, 1, 'io']]), sobe = kf(T, [[86.75, 0], [87.45, 1, 'io']]); const ab = kf(T, [[87.42, 0], [87.52, 1, 'out'], [87.8, 1], [87.86, 0.04], [87.94, 1]]);
  return (
    <Palco t={T} cam={{ x: 540 + sobe * 700, y: 860 - sobe * 800, z: 1.24 + sobe * 0.5 }}>
      <Camada><rect x={-500} y={-1200} width={3000} height={800} fill="#F2EBDD" /><rect x={1500} y={-500} width={1000} height={1700} fill="#5E86C9" /><QuartoB T={T} luz="manha" /><rect x={-500} y={-420} width={3000} height={30} fill="#F7E8C8" {...S} strokeWidth={6} />
        <Armario x={1260} y={1380} h={1230} w={440} /></Camada>
      <Manha x={500} y={760} r={760} o={0.4} />
      <Camada><rect x={-500} y={-1200} width={3000} height={784} fill="#8D93B8" /><clipPath id="vao"><rect x={700} y={-420} width={1200} height={544} /></clipPath><defs><radialGradient id="breu"><stop offset="0" stopColor="#090416" stopOpacity={1} /><stop offset="0.62" stopColor="#0D0720" stopOpacity={0.96} /><stop offset="1" stopColor="#0D0720" stopOpacity={0} /></radialGradient></defs><g clipPath="url(#vao)"><ellipse cx={1260} cy={60} rx={318} ry={500} fill="url(#breu)" /></g><g opacity={sobe}><OlhoJanela x={1178} y={26} s={1} ab={ab} rot={-6} /><OlhoJanela x={1316} y={26} s={1} ab={ab} rot={6} /></g></Camada>
      <Camada prof={1.05}><Personagem d={NARRADOR} t={T} x={520} y={1560} s={1.36} sombra={false} vira={olho * 0.35} semPisca expr={[[0, 'confusao'], [86.75, 'medo']]} olhar={[olho * 0.8, -olho * 0.62]} luzRosto={{ cor: '#BFD4FF', o: 0.35 }} p={{ cabRot: olho * 9, cabY: -olho * 8, maoE: [-100, 130], maoD: [100, 130], sq: 1 - olho * 0.02 }} /><MesaB y={1290} /></Camada>
      <Vinheta o={0.6} />
    </Palco>
  );
};
export const Preto: C = ({ T }) => { const o = ramp(T, 88.42, 88.5); return <Palco t={0} cam={{ x: 540, y: 960, z: 1 }}><rect x={-100} y={-100} width={1300} height={2200} fill="#000" /><g opacity={o}><Txt x={540} y={900} tam={104} cor="#fff">Parte 2?</Txt><g transform="translate(540 1040) rotate(-3)"><rect x={-394} y={-76} width={800} height={152} rx={30} fill={COR.roxo} /><rect x={-406} y={-90} width={800} height={152} rx={30} fill={COR.amareloForte} {...S} /><Txt x={-6} y={14} tam={74}>Comenta CRAUDE</Txt></g></g></Palco>; };
