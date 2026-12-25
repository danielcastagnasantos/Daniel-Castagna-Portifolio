import React from 'react';
import { Camada, Palco } from '../../../camera/Camera';
import { clamp, eco, kf, kf2, mix, mola, osc, ramp } from '../../../animations/anim';
import { COR } from '../../../config/tema';
import { CRIANCA, DONATHOR, ELEGANTE, JOAQUIM, LEO, MARCIA, VOVO1 } from '../../../config/personagens';
import { Personagem } from '../../../characters/Personagem';
import { CabecaOrelha, Orelha } from '../../../characters/Orelha';
import { ArCond, Comodo, Corredor, Janela, QuintalFesta } from '../../../environments/Vizinhanca';
import { Aviso, Cadeira, ChapeuFesta, Cracha, Gravata, Grupo, Msg, Ossinho, Txt } from '../../../props/Festa';
import { Celular } from '../../../props/Policia';
import { Foco, Onomatopeia, Raios, Tinta, Vinheta } from '../../../effects/Efeitos';
import { boca } from '../voz';
import { C, Clarao, naMao, Riscos, S, Social } from './comum';
const Chapeu = <ChapeuFesta x={36} y={-150} s={0.8} rot={18} cor="#4FBF67" cor2="#fff" />;
const ChapeuO = <ChapeuFesta y={-108} s={0.8} rot={-10} cor="#F0483E" />;

/** 26,1 – 28,25 · "ORELHA?" congela a festa; ele vira a cara */
export const Grita: C = ({ T }) => {
  const g = T > 26.52; const v = kf(T, [[27.2, 0], [27.36, -0.1], [27.62, 1, 'back']]);
  return (
    <Palco t={T} cam={{ x: kf(T, [[26.1, 430], [26.5, 420], [26.62, 400], [27.2, 410], [27.42, 700, 'io'], [28.25, 710]]), y: 1040, z: kf(T, [[26.1, 1.1], [26.5, 1.08], [26.62, 1.5, 'back'], [27.2, 1.5], [27.42, 1.56, 'io'], [28.25, 1.7, 'lin']]) }} tremor={g ? 17 * Math.exp(-5 * (T - 26.52)) : 0}>
      <QuintalFesta t={g ? 26.52 : T} mesa={1300} />
      <Camada>
        <Personagem d={MARCIA} t={g ? 26.52 : T} congelado={g} x={960} y={1560} s={0.9} vira={-0.3} expr={g ? 'surpresa' : 'radiante'} p={{ maoE: [-120, 20], formaE: 'aberta', maoD: [120, 60] }} chapeu={<ChapeuFesta y={-150} s={0.8} cor="#FFC933" />} />
        <g transform="translate(700 1440)"><Cadeira /><Social t={T} y={-10} sombra={false} expr={[[0, 'inocente'], [26.6, 'panico'], [27.3, 'heroi']]} olhar={[mix(-0.8, 1, clamp(v)), -0.1]} vira={v * 0.95} cabRot={-v * 11} rabo={0} acess={ChapeuO} bal={eco(T, 27.5, 1.8, 4) * 22} /></g>
        <Personagem d={LEO} t={T} x={300} y={1720} s={1.04} vira={0.45} expr={[[0, 'raiva'], [26.5, 'furia'], [27.5, 'decepcao']]} fala={boca(T, 26.1, 27.3) * 1.2} olhar={[0.8, 0]} p={{ maoD: kf2(T, [[26.1, [120, 120]], [26.42, [90, 60]], [26.56, [216, -20], 'back']]), formaD: g ? 'aponta' : 'punho', maoE: [-110, 110], formaE: 'punho', inclina: kf(T, [[26.1, 0], [26.44, -7], [26.58, 11, 'back']]), sq: 1 + eco(T, 26.54, 3, 5) * 0.06 }} chapeu={Chapeu} />
      </Camada>
      {g && <Riscos T={T} t0={26.54} x={390} y={1000} r={390} n={18} />}<Onomatopeia txt="HUNF" x={820} y={560} t={T} t0={27.5} dur={0.62} tam={110} rot={7} cor="#fff" /><Vinheta o={0.34} />
    </Palco>
  );
};
/** 28,25 – 32,85 · "dá a patinha pro moço" e ele dá, em câmera lenta com luz divina */
export const Patinha: C = ({ T }) => {
  const div = ramp(T, 31.75, 31.95) * (1 - ramp(T, 32.7, 32.85)); const pt = kf2(T, [[30.9, [0, 0]], [31.5, [0, 0]], [31.8, [-16, -40], 'out'], [32.28, [-128, -160], 'io'], [32.8, [-130, -156 + osc(T, 3, 4)]]]);
  return (
    <Palco t={T} cam={{ x: kf(T, [[28.2, 620], [30.9, 600], [31.6, 470, 'io'], [32.85, 456]]), y: kf(T, [[28.2, 1000], [30.9, 1010], [31.6, 1130, 'io'], [32.85, 1120]]), z: kf(T, [[28.2, 1.06], [30.9, 1.16, 'lin'], [31.6, 1.72, 'io'], [32.3, 1.9, 'lin'], [32.42, 2.02, 'back'], [32.85, 2.04]]) }}>
      <QuintalFesta t={T} mesa={1300} />
      {div > 0 && <g opacity={div * 0.9}><Raios t={T * 0.6} c1="#FFE27A" c2="#FFF7D0" cx={500} cy={1050} n={18} /></g>}
      <Camada>
        <Personagem d={MARCIA} t={T} x={890} y={1600} s={1.0} vira={-0.35} expr={[[0, 'feliz'], [32.2, 'radiante']]} fala={boca(T, 29.1, 31.6)} olhar={[-0.7, 0.3]} p={{ maoE: kf2(T, [[28.2, [-100, 120]], [30.4, [-100, 120]], [30.6, [-150, 40], 'back']]), formaE: 'aberta', maoD: [120, 100], inclina: -5 + osc(T, 1.1, 2) }} chapeu={<ChapeuFesta y={-150} s={0.8} cor="#FFC933" />} />
        {div > 0 && <Foco x={440} y={1230} r={420} cor="#FFFDF0" o={div * 0.9} />}
        <g transform="translate(610 1490)"><Cadeira s={0.92} /><Social t={T} y={-10} sombra={false} expr={[[0, 'heroi'], [28.8, 'desconfiado'], [31.6, 'inocente'], [32.3, 'linguinha']]} olhar={kf2(T, [[28.2, [0.9, -0.2]], [30.95, [0.9, -0.2]], [31.2, [-0.9, 0], 'io']])} vira={kf(T, [[28.2, 0.9], [30.95, 0.9], [31.25, -0.5, 'io']])} pataE={pt} rabo={T > 32.3 ? 1.6 : 0.2} acess={ChapeuO} /></g>
        <Personagem d={LEO} t={T} x={190} y={1740} s={1.0} vira={0.45} expr={[[0, 'raiva'], [30.9, 'confusao'], [31.9, 'susto'], [32.35, 'decepcao']]} olhar={[0.8, T > 31.7 ? 0.5 : 0]} p={{ maoD: kf2(T, [[28.2, [110, 170]], [31.3, [110, 170]], [31.7, [238, 24], 'back'], [32.24, [238, 20]], [32.3, [236, 40], 'out'], [32.45, [238, 22]]]), formaD: 'aberta', rotD: -8, cotD: 0.4, maoE: [-100, 170], inclina: 3 }} chapeu={Chapeu} />
      </Camada>
      {div > 0 && [0, 1, 2, 3, 4, 5].map((i) => { const p = ((T - 31.8) * 0.8 + i / 6) % 1; return <path key={i} d="M0 -34 L8 -8 L34 0 L8 8 L0 34 L-8 8 L-34 0 L-8 -8 Z" transform={`translate(${250 + i * 116} ${1180 - p * 460 + (i % 2) * 120}) scale(${Math.sin(p * Math.PI) * 1.1})`} fill="#fff" opacity={div} />; })}
      <Vinheta o={0.3} />
    </Palco>
  );
};
/** 32,85 – 34,4 · "PRO MOÇO, CARA." — o crachá muda na cara dele */
export const Moco: C = ({ T }) => {
  const m = naMao(T); const tr = T > 33.12;
  return (
    <Palco t={T} cam={{ x: 540 + m.dx, y: kf(T, [[32.8, 1140], [33.7, 1140], [33.82, 1150, 'out'], [34.4, 1150]]) + m.dy, z: kf(T, [[32.8, 1.34], [33.06, 1.34], [33.16, 1.52, 'out'], [33.72, 1.54], [33.82, 2.1, 'out'], [33.92, 2.0], [34.4, 2.04]]) }} tremor={tr ? 10 * Math.exp(-7 * (T - 33.12)) : 0}>
      <QuintalFesta t={T} mesa={1300} /><Tinta cor="#1B1040" o={0.18} />
      <Camada><Personagem d={LEO} t={T} x={540} y={1720} s={1.12} expr={[[0, 'decepcao'], [33.1, 'desespero'], [33.8, 'decepcao']]} fala={boca(T, 32.8, 34.3) * 1.1} olhar={[0, 0]} semPisca={T > 33.8} p={{ maoE: kf2(T, [[32.8, [-150, 130]], [33.0, [-140, 150]], [33.14, [-206, 40], 'back']]), maoD: kf2(T, [[32.8, [150, 130]], [33.0, [140, 150]], [33.14, [206, 40], 'back']]), formaE: 'aberta', formaD: 'aberta', cabRot: eco(T, 33.82, 3, 6) * 5 }} chapeu={Chapeu} peito={<g>{tr ? <g transform={`rotate(${-5 + eco(T, 33.12, 3, 5) * 12}) scale(${1.05 + eco(T, 33.12, 4, 7) * 0.2})`}><Cracha txt="MOÇO" cor="#5C5487" /></g> : <Cracha txt="DONO" cor="#4FBF67" />}</g>} /></Camada>
      <Vinheta o={0.5} r={0.66} />
    </Palco>
  );
};
/** 34,4 – 36,15 · álbum: filhote, mamadeira, violino */
export const DesdePequeno: C = ({ T }) => {
  const p2 = ramp(T, 35.2, 35.4, 'io');
  return (
    <Palco t={T} cam={{ x: 540, y: kf(T, [[34.4, 930], [36.2, 910]]), z: kf(T, [[34.4, 1.06], [36.2, 1.24, 'lin']]), rot: kf(T, [[34.4, -2], [36.2, 1.5, 'lin']]) }}>
      <Camada><rect x={-600} y={-600} width={2300} height={3300} fill="#6E4A8E" />{Array.from({ length: 20 }, (_, i) => <path key={i} d={`M${-600 + i * 130} -600 V2700`} stroke="#7B569C" strokeWidth={40} />)}
        {[0, 1].map((k) => { const a = k ? p2 : 1; if (a <= 0) return null; return <g key={k} transform={`translate(${mix(1500, 540 + (k ? 26 : -16), a)} ${790 + (k ? 20 : 0)}) rotate(${(k ? 5 : -4) + (1 - a) * 30})`}><rect x={-388} y={-430} width={800} height={960} fill={COR.linha} opacity={0.3} /><rect x={-400} y={-450} width={800} height={960} rx={8} fill="#FFFDF2" {...S} strokeWidth={9} /><clipPath id={`al${k}`}><rect x={-356} y={-406} width={712} height={730} /></clipPath><g clipPath={`url(#al${k})`}><rect x={-356} y={-406} width={712} height={730} fill={k ? '#BDEBFA' : '#FFD9A0'} />{k ? <><rect x={-356} y={210} width={712} height={200} fill="#8ED16F" {...S} /><Personagem d={LEO} t={T} x={-90} y={320} s={0.86} expr="radiante" sombra={false} p={{ maoE: [-130, 40], maoD: [150, -10], formaD: 'punho', cotD: -1 }} /><g transform="translate(180 90)"><Orelha t={T} s={0.62} y={110} expr="linguinha" pataE={[-30, -120]} pataD={[30, -120]} rabo={2} sombra={false} /></g></> : <><Personagem d={LEO} t={T} x={-60} y={520} s={1.05} expr="feliz" sombra={false} olhar={[0.5, 0.8]} vira={0.2} p={{ maoE: [-20, 130], maoD: [150, 100], naFrente: true }} /><g transform={`translate(110 290) rotate(${-14 + osc(T, 0.8, 3)})`}><path d="M-150 40 C-170 -70 150 -90 160 30 C150 110 -130 110 -150 40 Z" fill="#8FC1F5" {...S} /><CabecaOrelha t={T} x={0} y={-90} s={0.9} expr="hipnotizado" olhar={[-0.4, 0.2]} /><g transform="translate(-40 -26) rotate(-62)"><rect x={-34} y={10} width={68} height={120} rx={20} fill="#fff" {...S} /><rect x={-34} y={60} width={68} height={70} rx={20} fill="#FFF3D9" /><path d="M-20 10 L-10 -20 H10 L20 10 Z" fill="#F2A08C" {...S} strokeWidth={5} /></g></g></>}</g><rect x={-356} y={-406} width={712} height={730} fill="none" {...S} /><Txt y={430} tam={62} cor={COR.linha} rot={-1}>{k ? 'melhores amigos' : '45 dias de vida'}</Txt></g>; })}
        <path d="M-10 -26 C14 0 18 22 0 24 C-20 22 -18 0 -10 -26 Z" transform={`translate(${kf(T, [[35.5, 760], [36.1, 750]])} ${kf(T, [[35.5, 700], [36.1, 1240, 'in']])}) scale(1.6)`} opacity={T > 35.5 ? 1 : 0} fill="#9BE0FF" {...S} strokeWidth={5} />
      </Camada>
      <Tinta cor="#FFD9A0" o={0.18} modo="soft-light" /><Vinheta o={0.5} />
    </Palco>
  );
};
/** A foto mandada no grupo: Orelha de gravata, flagrado */
const FotoGrupo: React.FC<{ T: number; w?: number; h?: number }> = ({ T, w = 470, h = 440 }) => <g><clipPath id="fg"><rect x={-w / 2} y={-h / 2} width={w} height={h} rx={20} /></clipPath><g clipPath="url(#fg)"><rect x={-w / 2} y={-h / 2} width={w} height={h} fill="#DB935B" />{[-2, -1, 0, 1, 2].map((i) => <path key={i} d={`M${i * 100} -300 V300`} {...S} />)}<g transform="translate(0 260) scale(.94)"><Cadeira y={0} /><Orelha t={27} semPisca y={-10} sombra={false} expr="desconfiado" olhar={[0.9, -0.2]} pescoco={<Gravata />} acess={ChapeuO} /></g></g><rect x={-w / 2} y={-h / 2} width={w} height={h} rx={20} fill="none" {...S} /></g>;
void FotoGrupo;
/** 36,15 – 37,5 · clique */
export const Foto: C = ({ T }) => (
  <Palco t={T} cam={{ x: 540, y: kf(T, [[36.1, 1000], [37.5, 990]]), z: kf(T, [[36.1, 1.1], [36.86, 1.16, 'lin'], [36.95, 1.26, 'out'], [37.5, 1.3]]) }}>
    <QuintalFesta t={T} mesa={1300} />
    <Camada>
      <Personagem d={LEO} t={T} x={540} y={1800} s={1.14} expr={[[0, 'raiva'], [36.5, 'foco']]} fala={boca(T, 36.1, 37.5) * 0.6} olhar={[0, 0.05]} p={{ maoE: [-104, -10], maoD: [104, -10], naFrente: true, formaE: 'punho', formaD: 'punho' }} chapeu={Chapeu} />
      <g transform={`translate(540 ${1310 + eco(T, 36.88, 4, 8) * 10})`}><rect x={-132} y={-190} width={264} height={420} rx={36} fill="#7A3FF2" {...S} strokeWidth={10} /><rect x={-104} y={-164} width={100} height={130} rx={28} fill="#5B2FD0" {...S} strokeWidth={6} />{[-128, -72].map((y) => <g key={y}><circle cx={-54} cy={y} r={22} fill="#1B1630" {...S} strokeWidth={5} /><circle cx={-61} cy={y - 6} r={6} fill="#fff" /></g>)}<circle cx={44} cy={-128} r={14} fill="#FFF6D5" {...S} strokeWidth={5} /><Ossinho y={90} s={0.7} /></g>
    </Camada>
    <Clarao T={T} t0={36.86} /><Vinheta o={0.32} />
  </Palco>
);
const Figurinha: React.FC<{ T: number }> = ({ T }) => <g transform={`rotate(${-4 + osc(T, 0.5, 2)})`}><path d="M-190 -120 C-120 -190 120 -190 190 -120 C230 0 200 130 100 160 C0 190 -140 180 -190 110 C-220 40 -220 -60 -190 -120 Z" fill="#fff" stroke="#fff" strokeWidth={26} /><circle r={104} cy={-22} fill="#FFD93B" {...S} />{Array.from({ length: 12 }, (_, i) => <path key={i} d="M-16 -116 L0 -156 L16 -116 Z" transform={`translate(0 -22) rotate(${i * 30 + T * 20})`} fill="#F08A24" {...S} strokeWidth={5} />)}<circle cx={-34} cy={-40} r={12} fill={COR.linha} /><circle cx={34} cy={-40} r={12} fill={COR.linha} /><path d="M-40 -6 Q0 40 40 -6" {...S} fill="none" /><Txt y={132} tam={60} cor={COR.vermelho} borda="#fff">BOM DIA, GRUPO</Txt></g>;
/** 37,5 – 42,15 · o grupo do condomínio */
const MSGS: Msg[] = [
  { t: 0, nome: 'Cláudio 302', cor: '#3D6CB5', linhas: ['Quem parou na minha', 'vaga???'], flor: 6 },
  { t: 0, nome: 'Dona Ivete', cor: '#FF5FA2', tipo: 'fig', h: 380, flor: 5 },
  { t: 0, nome: 'Seu Osvaldo', cor: '#F08A24', tipo: 'audio', flor: 8 },
  { t: 37.6, nome: 'Léo', cor: '#C98A2E', meu: true, tipo: 'foto', h: 480, arte: null },
  { t: 38.4, nome: 'Léo', cor: '#C98A2E', meu: true, linhas: ['Alguém conhece', 'esse cachorro?'], tam: 54 },
  { t: 39.5, nome: 'Dona Ivete', cor: '#FF5FA2', linhas: ['COMO TIRA ISSO', 'DAQUI'], tam: 52, flor: 5 },
  { t: 40.05, nome: 'Cláudio 302', cor: '#3D6CB5', linhas: ['ele que tá na', 'minha vaga?'], tam: 52, flor: 6 },
];
export const GrupoCena: C = ({ T }) => {
  const msgs = MSGS.map((m) => (m.tipo === 'fig' ? { ...m, arte: <Figurinha T={T} /> } : m.tipo === 'foto' ? { ...m, arte: <FotoGrupo T={T} /> } : m));
  return (
    <Palco t={T} cam={{ x: kf(T, [[40.6, 540], [40.9, 500, 'io'], [42.2, 500]]), y: kf(T, [[37.4, 960], [40.6, 960], [40.9, 1180, 'io'], [42.2, 1190]]), z: kf(T, [[37.4, 1.05], [37.8, 1], [40.6, 1.03, 'lin'], [40.9, 1.34, 'back'], [42.2, 1.46, 'lin']]) }} tremor={T > 40.68 ? 7 * Math.exp(-6 * (T - 40.68)) : 0}>
      <Camada><Grupo T={T} msgs={msgs} digitando={{ t: 40.62, txt: '5 pessoas digitando' }} base={1392} />
        <rect x={-300} y={1424} width={1700} height={1200} fill="#D9CCFF" /><path d="M-300 1424 H1400" {...S} /><rect x={50} y={1610} width={820} height={110} rx={54} fill="#fff" {...S} /><Txt x={110} y={1682} tam={46} meio={false} cor="#A89BD0" peso={700}>Mensagem</Txt><circle cx={960} cy={1665} r={60} fill={COR.roxo} {...S} /><path d="M936 1636 L996 1665 L936 1694 L946 1665 Z" fill="#fff" /></Camada>
      <Tinta cor="#0C2A2E" o={ramp(T, 41.4, 42.15) * 0.55} /><Vinheta o={0.24 + ramp(T, 41.2, 42.1) * 0.5} />
    </Palco>
  );
};
/** 42,15 – 43,85 · "Mãe… eu tô com medo." */
export const Medo: C = ({ T }) => (
  <Palco t={T} cam={{ x: 540, y: kf(T, [[42.1, 1000], [43.9, 1090]]), z: kf(T, [[42.1, 1.0], [43.9, 1.36, 'lin']]), rot: kf(T, [[42.1, -4], [43.9, 5, 'lin']]) }} tremor={2.4}>
    <Camada prof={0.75}><Corredor t={T} /></Camada>
    <Camada prof={0.9}>{[[180, 560, -9], [890, 640, 8], [150, 880, 5], [930, 960, -6], [520, 470, 2]].map(([x, y, r], i) => { const q = 42.18 + i * 0.13; const e = mola(T, q, 2.2, 5); return <g key={i} transform={`translate(${x + osc(T, 0.7, 14, i * 0.3)} ${y + osc(T, 0.5, 18, i * 0.2)}) rotate(${r}) scale(${Math.max(0, e) * (0.9 + (T - 42.1) * 0.16)})`}><path d="M-150 -70 H150 q30 0 30 30 V40 q0 30 -30 30 H-90 L-140 118 L-130 70 H-150 q-30 0 -30 -30 V-40 q0 -30 30 -30 Z" fill="#24404A" {...S} strokeWidth={9} />{[-44, 44].map((c) => <g key={c}><path d={`M${c - 34} 0 Q${c} -40 ${c + 34} ${c > 0 ? -16 : 0} Q${c} 30 ${c - 34} 0 Z`} fill="#D9FF8A" {...S} strokeWidth={5} /><ellipse cx={c} cy={-3} rx={7} ry={16} fill="#111" /></g>)}</g>; })}</Camada>
    <Camada>
      <Foco x={540} y={1240} r={520} cor="#9BFFD0" o={0.5} />
      <Personagem d={LEO} t={T} x={540} y={1770} s={1.0} semPisca expr="medo" olhar={[osc(T, 1.3, 0.9), osc(T, 0.9, 0.3)]} tremor={2.4} fala={boca(T, 42.1, 43.7)} luzRosto={{ cor: '#9BFFD0', o: 0.8 }} p={{ maoE: [-46, 66], maoD: [46, 66], naFrente: true, formaE: 'punho', formaD: 'punho', cabY: 26, sq: 0.96 }} chapeu={<path d="M-196 160 C-250 20 -210 -210 0 -220 C210 -210 250 20 196 160 L160 170 C190 20 150 -130 0 -134 C-150 -130 -190 20 -160 170 Z" fill="#3F6E8C" {...S} strokeWidth={9} />} />
      <g transform="translate(540 1500)"><path d="M-240 200 C-270 0 -200 -120 -110 -150 L0 -20 L110 -150 C200 -120 270 0 240 200 Z" fill="#3F6E8C" {...S} strokeWidth={9} /><path d="M-160 -60 L-190 180 M160 -60 L190 180 M-60 60 V190 M70 50 V190" stroke="#2E5670" strokeWidth={14} strokeLinecap="round" /></g>
    </Camada>
    <Vinheta o={0.72} cor="#020608" r={0.66} />
  </Palco>
);
/** 43,85 – 45,65 · "Esse é o meu Thor." */
export const Thor: C = ({ T }) => (
  <Palco t={T} cam={{ x: 540, y: 1000, z: kf(T, [[43.8, 1.2], [44.4, 1.06, 'out'], [45.7, 1.16, 'lin']]) }}>
    <Camada prof={0.85}><Comodo parede="#FFB03A" listra="#FFBE5C" roda="#3A2D74" chao="#4B4478"><Txt x={540} y={690} tam={150} cor="#FFD07E">SEM DOR</Txt><g transform="translate(150 1290)">{[0, 1, 2].map((i) => <g key={i} transform={`translate(0 ${-i * 74})`}><path d="M-110 -40 H110" {...S} strokeWidth={20} />{[-110, 110].map((x) => <rect key={x} x={x - 26} y={-74} width={52} height={68} rx={10} fill={['#F0483E', '#3FC1C9', '#7A3FF2'][i]} {...S} />)}</g>)}</g></Comodo></Camada>
    <Camada>
      <Personagem d={DONATHOR} t={T} x={340} y={1660} s={1.04} vira={0.15} expr={[[0, 'radiante'], [45.0, 'orgulho']]} fala={boca(T, 44.35, 45.6)} p={{ maoE: [-190, -90 + osc(T, 1.6, 10)], cotE: 1.4, formaE: 'punho', maoD: [70, 40], formaD: 'punho', cotD: 1 }} />
      <Orelha t={T} x={780} y={1650} s={1.05} vista="empe" expr="heroi" capa={0.5 + osc(T, 0.6, 0.12)} pataE={[-40, -150 + Math.max(0, osc(T, 1.6, 20))]} pataD={[56, -128 - Math.max(0, osc(T, 1.6, 20))]} acess={<g><path d="M-124 -58 C-60 -96 60 -96 124 -58 L122 -26 C60 -64 -60 -64 -122 -26 Z" fill="#F2317F" {...S} />{[-1, 1].map((l) => <path key={l} d={`M${l * 96} -74 C${l * 170} -100 ${l * 190} -170 ${l * 176} -210 C${l * 146} -180 ${l * 110} -150 ${l * 70} -88 Z`} fill="#fff" {...S} />)}</g>} />
      <g transform={`translate(${780} ${1100 - Math.max(0, osc(T, 1.6, 20))})`}><path d="M-200 -8 H200" {...S} strokeWidth={24} /><path d="M-200 -8 H200" stroke="#D9D6E3" strokeWidth={11} />{[-190, 190].map((x) => <rect key={x} x={x - 26} y={-76} width={52} height={136} rx={14} fill="#3FC1C9" {...S} />)}</g>
    </Camada>
    <Aviso T={T} t0={43.95} nome="Bianca 104" txt={['Esse é o meu', 'THOR!!!']} cor="#F2317F" y={370} s={0.92} /><Vinheta o={0.28} />
  </Palco>
);
/** 45,65 – 48,05 · "Meu Deus, o Paçoca!" */
export const Pacoca: C = ({ T }) => (
  <Palco t={T} cam={{ x: 540, y: kf(T, [[45.6, 1100], [48.1, 1080]]), z: kf(T, [[45.6, 1.32], [46.1, 1.12, 'out'], [46.95, 1.16], [47.1, 1.2, 'back'], [48.1, 1.26, 'lin']]) }}>
    <Camada prof={0.85}><Comodo parede="#FFC9DC" listra="#FFB4CF" roda="#B79CF0" chao="#F6E3A6" tipo="bola"><Janela x={620} y={560} w={280} h={320} cort="#7A3FF2" /><g transform="translate(150 1080)"><path d="M-120 0 V-190 L0 -280 L120 -190 V0 Z" fill="#fff" {...S} /><path d="M-140 -180 L0 -290 L140 -180" fill="none" stroke="#FF5FA2" strokeWidth={26} strokeLinecap="round" /><rect x={-34} y={-90} width={68} height={90} fill="#FF5FA2" {...S} /></g></Comodo></Camada>
    <Camada>
      <g transform={`translate(690 1650) rotate(${osc(T, 0.9, 1.6)})`}><path d="M-150 -170 C-160 -330 60 -420 170 -300 L60 -170 Z" fill="#8FC1F5" {...S} strokeWidth={9} /><Orelha t={T} x={-20} y={-60} s={0.94} sombra={false} expr={[[0, 'inocente'], [47.05, 'panico'], [47.5, 'linguinha']]} olhar={[-0.7, 0]} rabo={0} acess={<g><path d="M-138 40 C-160 -110 -80 -150 0 -150 C80 -150 160 -110 138 40" fill="none" stroke={COR.linha} strokeWidth={46} /><path d="M-138 40 C-160 -110 -80 -150 0 -150 C80 -150 160 -110 138 40" fill="none" stroke="#FFF3D9" strokeWidth={32} /></g>} pescoco={<g><path d="M0 0 L-70 -34 V38 Z M0 0 L70 -34 V38 Z" fill="#FF5FA2" {...S} /><circle r={18} fill="#FF5FA2" {...S} /></g>} /><path d="M-190 -190 H150 C150 -70 90 -50 -20 -50 C-130 -50 -180 -80 -190 -190 Z" fill="#5C7CFA" {...S} strokeWidth={9} /><path d="M-190 -190 C-240 -210 -260 -270 -300 -280" fill="none" {...S} strokeWidth={16} />{[-100, 80].map((x) => <g key={x} transform={`translate(${x} -20) rotate(${T * 60})`}><circle r={40} fill="#fff" {...S} strokeWidth={12} /><path d="M-30 0 H30 M0 -30 V30" {...S} strokeWidth={6} /></g>)}</g>
      <Personagem d={CRIANCA} t={T} x={270} y={1670} s={1.18} vira={0.3} expr={[[0, 'feliz'], [46.05, 'surpresa'], [47.0, 'radiante']]} fala={boca(T, 46, 48)} olhar={[0.6, 0]} p={{ maoE: kf2(T, [[45.6, [-90, 100]], [46.95, [-90, 100]], [47.1, [-120, -90], 'back']]), formaE: 'aberta', maoD: [100, 10], formaD: 'punho', quadril: -Math.abs(osc(T, 1.6, 26)) * (T > 47 ? 1 : 0.1) }} />
    </Camada>
    <Aviso T={T} t0={45.8} nome="Sofia 201" txt={['Meu Deus,', 'o PAÇOCA!']} cor="#FF8A3D" y={360} s={0.92} flor={7} /><Vinheta o={0.26} />
  </Palco>
);
/** 48,05 – 53,95 · seu Joaquim cata milho; Alexandre no trono da poltrona */
export const Joaquim: C = ({ T }) => {
  const d = T > 50.0; const tec = T < 50 ? Math.max(0, osc(T, 1.9, 1)) : 0;
  return (
    <Palco t={T} cam={{ x: kf(T, [[48, 420], [49.9, 400], [50.3, 520, 'io'], [51.4, 540], [51.9, 700, 'io'], [54, 730]]), y: kf(T, [[48, 1050], [49.9, 1070], [50.3, 1010, 'io'], [54, 1060]]), z: kf(T, [[48, 1.3], [49.9, 1.5, 'lin'], [50.3, 1.1, 'back'], [51.4, 1.12], [51.9, 1.4, 'io'], [54, 1.6, 'lin']]) }}>
      <Camada prof={0.85}><Comodo parede="#CFE7B8" listra="#C1DDA6" roda="#8A5A3C" chao="#B5683F"><ArCond x={760} y={420} t={T} /><g transform="translate(180 560)"><rect x={-130} y={-120} width={260} height={210} fill="#8A5230" {...S} /><rect x={-104} y={-94} width={208} height={158} fill="#F5E9C8" {...S} strokeWidth={5} /><Txt y={-26} tam={40}>1949</Txt><Txt y={24} tam={29} cor={COR.roxo}>CAMPEÃO</Txt><Txt y={54} tam={24} cor={COR.roxo}>DE DOMINÓ</Txt></g></Comodo></Camada>
      <Camada>
        <g transform="translate(830 1600)"><path d="M-220 -40 V-330 C-220 -480 220 -480 220 -330 V-40 Z" fill="#8F5A36" {...S} strokeWidth={9} /><g fill="#6E4327">{[[-90, -330], [0, -360], [90, -330], [-50, -250], [50, -250]].map(([a, b], i) => <circle key={i} cx={a} cy={b} r={9} />)}</g></g>
        <Orelha t={T} x={830} y={1510} s={0.96} sombra={false} expr={[[0, 'satisfeito'], [51.0, 'heroi'], [52.6, 'satisfeito']]} olhar={[0, 0]} rabo={0.5} pescoco={<g><path d="M-86 -40 C-130 40 -120 150 -100 190 L-30 200 L0 20 L30 200 L100 190 C120 150 130 40 86 -40 L20 0 L0 16 L-20 0 Z" fill="#7A5A3C" {...S} /><circle cx={20} cy={110} r={9} fill="#FFD93B" {...S} strokeWidth={4} /></g>} acess={<g><path d="M-120 -78 C-110 -150 110 -156 122 -82 L150 -66 C60 -100 -60 -96 -134 -62 Z" fill="#5E6F86" {...S} strokeWidth={8} /><g transform="translate(0 -20)" fill="none"><circle cx={-52} r={44} {...S} strokeWidth={9} /><circle cx={52} r={44} {...S} strokeWidth={9} /></g></g>} />
        <g transform="translate(830 1600)"><rect x={-250} y={-170} width={110} height={210} rx={44} fill="#A56A42" {...S} strokeWidth={9} /><rect x={140} y={-170} width={110} height={210} rx={44} fill="#A56A42" {...S} strokeWidth={9} /><rect x={-190} y={-86} width={380} height={130} rx={24} fill="#A56A42" {...S} strokeWidth={9} /></g>
        <Personagem d={JOAQUIM} t={T} x={380} y={1700} s={1.06} vira={d ? 0.1 : -0.05} expr={[[0, 'foco'], [50.0, 'feliz'], [51.4, 'orgulho']]} fala={boca(T, 50, 53.6)} olhar={d ? [0.1, 0] : [0, 0.95]} p={d ? { maoD: kf2(T, [[50, [60, 30]], [50.75, [60, 30]], [50.92, [206, 0], 'back']]), formaD: 'aberta', maoE: [-120, 110], cabRot: osc(T, 0.7, 2) } : { maoE: [-40, 80], formaE: 'punho', maoD: [70, 40 + tec * 26], formaD: 'aponta', rotD: 112, naFrente: true, cabRot: 5, cabY: 12 }} itemE={undefined} />
        {!d && <Celular x={356} y={1330} s={0.62} rot={-8}><Txt y={-70} tam={76}>{'ESSE'.slice(0, clamp(Math.floor((T - 48.1) * 4), 0, 4))}</Txt><Txt y={20} tam={76}>{'AÍ É'.slice(0, clamp(Math.floor((T - 49.1) * 4), 0, 4))}</Txt></Celular>}
      </Camada>
      <Aviso T={T} t0={50.1} nome="Seu Joaquim 101" txt={T > 51.5 ? ['Mora comigo', 'desde 2022.'] : ['Esse aí é o', 'ALEXANDRE.']} cor="#19A79A" y={300} s={0.94} flor={6} />
      <Vinheta o={0.32} />
    </Palco>
  );
};
void ELEGANTE; void VOVO1; void ramp;
