import React from 'react';
import { Camada, Palco } from '../../../camera/Camera';
import { clamp, eco, kf, kf2, mola, osc, ramp } from '../../../animations/anim';
import { Personagem } from '../../../characters/Personagem';
import { BARBEIRO, FLORISTA, HOM1, HOM2, HOM3, MEDICO, NAM1, NAM2, NAM3, PREFEITO } from '../../../config/personagens';
import { Foco, Onomatopeia, Raios, Tinta, Vinheta } from '../../../effects/Efeitos';
import { Estatua } from '../../../environments/Fidelia';
import { Praca } from '../../../environments/Praca';
import { Carimbada, Ficha, Fone, Mensagem, Nota, Prancheta } from '../../../props/Fidelia';
import { BAT, fala, pulso } from '../voz';
import { C, ConfeteFesta, Marina, Nando, Padeiro, Prefeito, Riscos } from './comum';
/** Instantes em que cada celular toca (na batida). */
export const TOQUES = [43.93, 45.2, 45.46, 45.71];
const vib = (T: number) => osc(T, 17, 7);
/** 43,42 – 44,45 · um celular toca */
export const UmToca: C = ({ T }) => { const u = T > TOQUES[0]; return (
  <Palco t={T} cam={{ x: kf(T, [[43.4, 540], [TOQUES[0], 540], [44.2, 430, 'io']]), y: kf(T, [[43.4, 1000], [TOQUES[0], 1000], [44.2, 1090, 'io']]), z: kf(T, [[43.4, 1.06], [TOQUES[0], 1.08], [44.2, 1.5, 'io'], [44.5, 1.56, 'lin']]) }}>
    <Praca t={T} moveis={false} k={0.5} arvores={false} /><Tinta cor="#171434" o={0.34} />
    <Camada><Personagem d={BARBEIRO} t={T} x={820} y={1740} s={1} expr={u ? 'susto' : 'medo'} semPisca vira={u ? -0.4 : 0} olhar={u ? [-0.8, 0.4] : [0, 0]} /><Padeiro T={T} x={370} y={1740} s={1.02} expr={u ? 'desespero' : 'medo'} semPisca olhar={kf2(T, [[43.4, [0, 0]], [TOQUES[0], [0, 0]], [44.05, [0.3, 0.9], 'out']])} p={{ maoD: kf2(T, [[43.4, [160, 200]], [44.0, [160, 200]], [44.2, [120, 110], 'back']]), formaD: 'segura' }} itemD={u ? <Fone y={-60} s={1.1} rot={vib(T)} /> : undefined} tremor={u ? 0.5 : 0} /></Camada>
    <Onomatopeia txt="PLIM" x={620} y={940} t={T} t0={TOQUES[0]} dur={0.45} tam={110} rot={-8} /><Vinheta o={0.56} />
  </Palco>
); };
/** 44,45 – 45,2 · a mensagem */
export const AMensagem: C = ({ T }) => (
  <Palco t={T} cam={{ x: 540, y: 920, z: kf(T, [[44.4, 0.98], [44.62, 1.06, 'back'], [45.3, 1.12, 'lin']]) }}>
    <Praca t={T} moveis={false} k={0.5} arvores={false} desf={8} /><Tinta cor="#171434" o={0.5} /><Foco x={540} y={800} r={640} cor="#CDB6FF" o={0.5} />
    <Camada><Mensagem T={T} t0={44.56} x={540} y={960} s={1.06} rot={-2} /></Camada><Vinheta o={0.5} />
  </Palco>
);
/** 45,2 – 46,23 · todos tocam, até o da estátua */
export const TodosTocam: C = ({ T }) => { const on = (i: number) => T > 45.2 + i * 0.1; const G = [[HOM1, 110, 1500, 0.72], [HOM3, 960, 1500, 0.72], [MEDICO, 300, 1610, 0.84], [HOM2, 790, 1610, 0.84], [BARBEIRO, 90, 1790, 0.98], [PREFEITO, 990, 1790, 0.98]] as const; const est = T > 45.7; return (
  <Palco t={T} cam={{ x: 540, y: kf(T, [[45.2, 1130], [45.62, 1110], [45.84, 850, 'back']]), z: kf(T, [[45.2, 1.0], [45.62, 1.03, 'lin'], [45.84, 1.24, 'back'], [46.3, 1.3, 'lin']]) }} tremor={2.5}>
    <Praca t={T} moveis={false} k={0.5} arvores={false} /><Tinta cor="#171434" o={0.24} />
    <Camada prof={0.92}><Estatua T={T} x={540} y={1330} s={0.8} fone={est ? 1 : 0} toca={est ? 1 : 0} expr={est ? 'susto' : 'orgulho'} /></Camada>
    <Camada>{G.map(([d, x, y, s], i) => <Personagem key={i} d={d} t={T} x={x} y={y} s={s} expr={on(i) ? 'susto' : 'medo'} semPisca olhar={on(i) ? [x < 540 ? 0.5 : -0.5, 0.6] : [0, 0]} p={{ maoD: on(i) ? [110, 70] : undefined, formaD: 'segura', sq: 1 + eco(T, 45.2 + i * 0.1, 4, 7) * 0.07 }} itemD={on(i) ? <Fone y={-60} rot={vib(T + i * 0.05)} /> : undefined} />)}<Padeiro T={T} x={540} y={1840} s={0.98} expr="desespero" semPisca p={{ maoD: [110, 70], formaD: 'segura' }} itemD={<Fone y={-60} rot={vib(T)} />} /></Camada>
    <Onomatopeia txt="PLIM" x={260} y={960} t={T} t0={45.22} dur={0.4} tam={88} rot={-10} /><Onomatopeia txt="PLIM" x={820} y={940} t={T} t0={45.46} dur={0.4} tam={88} rot={9} cor="#FF8FB4" /><Onomatopeia txt="PLIM" x={800} y={560} t={T} t0={45.74} dur={0.45} tam={120} rot={8} cor="#C9CDD9" />
    <Vinheta o={0.5} />
  </Palco>
); };
/** 46,23 – 48,53 · "Todo mundo traía a namorada…" */
export const CaiuAFicha: C = ({ T }) => (
  <Palco t={T} cam={{ x: 540, y: kf(T, [[46.2, 860], [48.5, 790, 'lin']]), z: kf(T, [[46.2, 1.24], [48.5, 1.62, 'lin']]) }}>
    <Praca t={T} moveis={false} k={0.55} arvores={false} desf={5} /><Tinta cor="#171434" o={0.42} />
    <Camada prof={0.9}>{[[HOM1, 90], [HOM3, 990]].map(([d, x]: any, i) => <Personagem key={i} d={d} t={T} x={x} y={1600} s={0.9} expr="medo" semPisca p={{ maoD: [110, 70] }} itemD={<Fone y={-60} />} />)}</Camada>
    <Camada><Nando T={T} x={540} y={1540} s={1.2} medalha={1} semPisca expr={[[0, 'surpresa'], [46.9, 'confusao'], [47.9, 'medo']]} olhar={kf2(T, [[46.2, [-0.9, 0]], [46.7, [-0.9, 0]], [46.95, [0.9, 0], 'io'], [47.4, [0.9, 0]], [47.65, [0, 0], 'io']])} vira={kf(T, [[46.2, -0.3], [46.7, -0.3], [46.95, 0.3, 'io'], [47.4, 0.3], [47.65, 0, 'io']])} p={{ maoE: [-120, 190], maoD: [120, 190], sq: 1 - ramp(T, 47.9, 48.5) * 0.05 }} /></Camada>
    <Foco x={540} y={760} r={420} o={0.3} /><Vinheta o={0.66} r={0.6} />
  </Palco>
);
/** 48,53 – 49,55 · COM A MINHA?! */
export const ComAMinha: C = ({ T }) => (
  <Palco t={T} cam={{ x: 540, y: 960, z: kf(T, [[48.5, 0.94], [48.7, 1.2, 'back'], [49.6, 1.3, 'lin']]) }} tremor={14 * Math.exp(-2.2 * Math.max(0, T - 48.6))}>
    <Raios t={T * 2} c1="#F0483E" c2="#FF7A45" cy={760} n={18} />
    <Camada><Nando T={T} x={540} y={1650} s={1.34} medalha={1} bal={osc(T, 3, 22)} semPisca expr="desespero" olhar={[0, 0]} fala={fala(T, 'd') * 1.5} p={{ maoE: kf2(T, [[48.5, [-90, 150]], [48.68, [-210, -150], 'back']]), maoD: kf2(T, [[48.5, [90, 150]], [48.68, [210, -150], 'back']]), formaE: 'aberta', formaD: 'aberta', sq: 1 + eco(T, 48.64, 4, 5) * 0.12 }} /></Camada>
    <Riscos T={T} t0={48.64} x={540} y={880} r={440} n={22} cor="#FFF3B0" /><Vinheta o={0.4} cor="#5A0F1E" />
  </Palco>
);
/** 49,55 – 52,1 · cada um olha para um lado, um por batida */
export const Disfarca: C = ({ T }) => { const t0 = 97 * BAT; const v = (i: number) => mola(T, t0 + BAT * (0.5 + i), 3, 7); const L = [[PREFEITO, 180, 1560, 0.86, -1], [MEDICO, 900, 1560, 0.86, 1], [null, 300, 1780, 1.02, 1], [BARBEIRO, 760, 1780, 1.02, -1]] as const; const ord = [2, 3, 0, 1]; return (
  <Palco t={T} cam={{ x: 540 + osc(T, 0.49, 18), y: 1040, z: kf(T, [[49.5, 1.04], [52.2, 1.14, 'lin']]) }}>
    <Praca t={T} moveis={false} k={0.35} arvores={false} />
    <Camada>{L.map(([d, x, y, s, l], i) => { const k = v(ord.indexOf(i)); const q = { t: T, x, y, s, semPisca: true, vira: l * k * 0.85, olhar: [l * k * 0.9, -0.7 * k] as [number, number], expr: (k > 0.4 ? 'neutro' : 'medo') as any, fala: k > 0.4 ? 0.22 : 0, p: { maoE: [-110, 190] as [number, number], maoD: [110, 190] as [number, number], atrasE: true, atrasD: true, cabRot: l * k * 9, sq: 1 - pulso(T) * 0.03, quadril: pulso(T) * 14 * l } }; return d ? <Personagem key={i} d={d} {...q} /> : null; })}
      {(() => { const k = v(0); return <Padeiro T={T} x={300} y={1780} s={1.02} semPisca vira={-k * 0.85} olhar={[-k * 0.9, -0.7 * k]} expr={k > 0.4 ? 'neutro' : 'medo'} fala={k > 0.4 ? 0.22 : 0} p={{ maoE: [-110, 190], maoD: [110, 190], atrasE: true, atrasD: true, cabRot: -k * 9, sq: 1 - pulso(T) * 0.03, quadril: pulso(T) * 14 }} />; })()}
      {[[150, 900], [880, 860], [120, 640], [960, 620]].map(([x, y], i) => { const a = t0 + BAT * (1 + i); if (T < a) return null; const u = (T - a) % 1.4; return <Nota key={i} x={x + osc(T, 0.8, 20, i * 0.3)} y={y - u * 190} s={1.1 * clamp(u * 6) * (1 - ramp(u, 1.0, 1.4))} rot={osc(T, 0.98, 12, i * 0.2)} cor={['#FFC933', '#FF8FB4', '#8FD8E8', '#fff'][i]} />; })}</Camada>
    <Vinheta o={0.42} />
  </Palco>
); };
/** 52,1 – 53,64 · a estátua esconde o telefone */
export const EstatuaDisfarca: C = ({ T }) => { const g = 103 * BAT; const f = 1 - ramp(T, g, g + 0.18, 'back'); return (
  <Palco t={T} cam={{ x: kf(T, [[52, 560], [53.7, 540]]), y: kf(T, [[52, 900], [53.7, 860]]), z: kf(T, [[52, 1.16], [g, 1.2, 'lin'], [g + 0.2, 1.32, 'back'], [53.7, 1.36, 'lin']]) }}>
    <Praca t={T} moveis={false} k={0.35} arvores={false} />
    <Camada prof={0.9}><Estatua T={T} x={600} y={1420} s={1.0} sozinho={false} fone={f} toca={0} expr={T > g ? 'neutro' : 'medo'} vira={T > g ? mola(T, g, 3, 7) * 0.8 : 0} /></Camada>
    <Camada><Nando T={T} x={230} y={1800} s={0.94} medalha={1} vira={0.55} expr={[[0, 'decepcao'], [g + 0.2, 'desconfianca']]} olhar={[0.7, -0.6]} p={{ cabRot: -6, sq: 1 - pulso(T) * 0.02 }} />{T > g + 0.1 && <Nota x={830 + osc(T, 0.8, 20)} y={700 - (T - g) * 150} s={1.2} cor="#C9CDD9" rot={osc(T, 0.98, 12)} />}</Camada>
    <Vinheta o={0.44} />
  </Palco>
); };
/** 53,64 – 55,68 · "Calma, gente. Eu tô trabalhando." */
export const Chega: C = ({ T }) => { const ab = ramp(T, 53.62, 54.0, 'back'); return (
  <Palco t={T} cam={{ x: 540, y: kf(T, [[53.6, 1060], [55.7, 1000]]), z: kf(T, [[53.6, 1.0], [55.7, 1.18, 'lin']]) }}>
    <Praca t={T} moveis={false} k={0.24} arvores={false} /><Foco x={540} y={1050} r={560} cor="#FFF3C9" o={0.6} />
    <Camada><Marina T={T} x={540} y={1700} s={1.1} expr={[[0, 'orgulho'], [53.9, 'feliz'], [54.6, 'orgulho']]} olhar={kf2(T, [[53.6, [0, 0]], [54.5, [0, 0]], [54.65, [-0.6, 0]], [55.0, [0.6, 0], 'io'], [55.4, [0, 0], 'io']])} p={{ maoE: [-60, 120], maoD: kf2(T, [[53.6, [170, 60]], [53.85, [190, -90], 'back'], [54.45, [190, -80]], [54.7, [120, 60], 'back']]), formaD: 'aberta', cotD: 0.6, cabRot: osc(T, 0.5, 3) }} itemE={<Prancheta s={0.95} />} />
      <g><Prefeito T={T} x={310 - ab * 260} y={1800} s={1.0} vira={0.6} expr="medo" olhar={[0.8, 0]} p={{ inclina: -8 * ab, maoD: [60, 20], formaD: 'punho' }} /><Personagem d={BARBEIRO} t={T} x={770 + ab * 260} y={1800} s={1.0} vira={-0.6} expr="medo" olhar={[-0.8, 0]} p={{ inclina: 8 * ab, maoE: [-60, 20], formaE: 'punho' }} /></g></Camada>
    <Vinheta o={0.4} />
  </Palco>
); };
/** 55,68 – 57,72 · as namoradas contrataram */
export const Contrataram: C = ({ T }) => { const a = (i: number) => mola(T, 55.78 + i * 0.16, 3, 7); return (
  <Palco t={T} cam={{ x: 540, y: kf(T, [[55.6, 1000], [57.8, 970]]), z: kf(T, [[55.6, 1.0], [57.0, 1.04, 'lin'], [57.2, 1.16, 'back'], [57.8, 1.2, 'lin']]) }}>
    <Praca t={T} moveis={false} k={0.2} arvores={false} />
    <Camada>{[[NAM1, 130, 0], [NAM3, 950, 1], [NAM2, 330, 2], [FLORISTA, 760, 3]].map(([d, x, i]: any) => <Personagem key={i} d={d} t={T} x={x} y={1640 + (1 - a(i)) * 900 + (i > 1 ? 0 : -60)} s={0.92} vira={x < 540 ? 0.35 : -0.35} expr={T > 57.05 ? 'raiva' : 'desconfianca'} olhar={[0, 0]} p={{ maoE: [74, 96], maoD: [-74, 116], formaE: 'punho', formaD: 'punho', naFrente: true, cabRot: osc(T, 0.98, 2, i * 0.2) }} />)}
      <Marina T={T} x={540} y={1800} s={1.08} cracha={ramp(T, 55.9, 56.25, 'io')} expr={[[0, 'feliz'], [57.0, 'orgulho']]} olhar={[0, 0]} p={{ maoE: [-150, 90], maoD: kf2(T, [[55.6, [130, 190]], [57.0, [130, 180]], [57.2, [200, -50], 'back']]), formaD: 'aberta', cabRot: osc(T, 0.5, 3) }} itemE={<Prancheta s={0.85} />} /></Camada>
    <Vinheta o={0.38} />
  </Palco>
); };
const FichaCena: React.FC<{ T: number; a: number; nome: string; cor: string; fundo: string; retrato: React.ReactNode; carimbos: [number, number, number][] }> = ({ T, a, nome, cor, fundo, retrato, carimbos }) => { const b = carimbos.reduce((s, [t0]) => s + (T > t0 ? Math.exp(-9 * (T - t0)) : 0), 0); return (
  <Palco t={T} cam={{ x: 540, y: 930, z: 1 + b * 0.05 + (T - a) * 0.012 }} tremor={b * 13}>
    <Raios t={T} c1={cor} c2={fundo} cy={820} n={16} />
    <Camada><Ficha nome={nome} x={540 + (1 - ramp(T, a - 0.02, a + 0.3, 'back')) * 1100} y={840} s={1.06 - b * 0.03} rot={-3 + (1 - ramp(T, a, a + 0.34, 'back')) * 22} fundo="#CFEFF2">{retrato}</Ficha>{carimbos.map(([t0, y, r], i) => <Carimbada key={i} T={T} t0={t0} txt="REPROVADO" x={540 + (i % 2 ? 40 : -20)} y={y} rot={r} tam={118} />)}</Camada>
    <Vinheta o={0.36} />
  </Palco>
); };
/** 57,72 – 64,11 · os reprovados */
export const F1: C = ({ T }) => <FichaCena T={T} a={57.72} nome="PADEIRO" cor="#FFC933" fundo="#FFD96A" carimbos={[[59.06, 1010, -12]]} retrato={<Padeiro T={T} y={610} s={1.18} expr={[[0, 'feliz'], [59.06, 'desespero']]} olhar={[0, 0]} p={{ sq: 1 + eco(T, 59.06, 4, 5) * 0.08 }} />} />;
export const F2: C = ({ T }) => <FichaCena T={T} a={59.77} nome="BARBEIRO" cor="#3FC1C9" fundo="#6FD6DC" carimbos={[[60.83, 1010, 9]]} retrato={<Personagem d={BARBEIRO} t={T} y={650} s={1.18} expr={[[0, 'orgulho'], [60.83, 'vergonha']]} olhar={[0, 0]} />} />;
export const F3: C = ({ T }) => <FichaCena T={T} a={61.55} nome="PREFEITO" cor="#7A3FF2" fundo="#9560FA" carimbos={[[62.62, 640, -10], [62.98, 850, 8], [63.38, 1080, -6]]} retrato={<Prefeito T={T} y={620} s={1.16} expr={[[0, 'orgulho'], [62.62, 'susto'], [63.38, 'desespero']]} olhar={[0, 0]} />} />;
/** 64,11 – 64,87 · "E eu?" */
export const EEu: C = ({ T }) => (
  <Palco t={T} cam={{ x: 540, y: 1180, z: kf(T, [[64.1, 0.98], [64.9, 1.05, 'lin']]) }}>
    <Praca t={T} moveis={false} k={0.3} arvores={false} /><Foco x={540} y={1500} r={420} cor="#FFF3C9" o={0.75} />
    <Camada><Nando T={T} x={540} y={1690} s={0.6} medalha={1} expr="medo" olhar={[0, -0.4]} p={{ maoD: kf2(T, [[64.1, [100, 190]], [64.3, [50, 90], 'back']]), maoE: [-90, 180], sq: 0.97 }} /></Camada>
    <Vinheta o={0.55} />
  </Palco>
);
/** 64,87 – 67,17 · aprovado */
export const Aprovado: C = ({ T }) => { const c = 65.42; const b = T > c ? Math.exp(-8 * (T - c)) : 0; return (
  <Palco t={T} cam={{ x: 540, y: 960, z: kf(T, [[64.8, 1.0], [c, 1.05, 'lin'], [c + 0.14, 1.16, 'back'], [67.2, 1.1, 'lin']]) }} tremor={b * 12}>
    <Raios t={T} c1="#4FBF67" c2="#7BD98C" cy={860} n={18} />
    <Camada><Marina T={T} x={820} y={1790} s={0.98} cracha={1} vira={-0.4} expr={[[0, 'feliz'], [c, 'radiante']]} olhar={[-0.6, 0]} p={{ maoE: kf2(T, [[64.8, [-90, 60]], [c - 0.15, [-120, -120], 'io'], [c, [-190, 40], 'out']]), formaE: 'punho', maoD: [130, 170] }} />
      <Nando T={T} x={360} y={1760} s={1.08} medalha={1} bal={osc(T, 1.96, 10)} expr={[[0, 'medo'], [c, 'radiante']]} olhar={[0, 0]} p={T > c ? { maoE: [-200, -160 - pulso(T) * 40], maoD: [200, -160 - pulso(T) * 40], formaE: 'punho', formaD: 'punho', sq: 1 + eco(T, c, 3, 5) * 0.1 - pulso(T) * 0.04 } : { maoE: [-46, 40], maoD: [46, 40] }} />
      <Carimbada T={T} t0={c} txt="APROVADO" cor="#1E9E4A" x={540} y={560} rot={-7} tam={134} /></Camada>
    <ConfeteFesta T={T} t0={c} n={90} /><Vinheta o={0.3} />
  </Palco>
); };
/** 67,17 – 69,73 · "Peraí…" a festa congela */
export const Perai: C = ({ T }) => { const solta = 68.72; return (
  <Palco t={T} cam={{ x: 540, y: kf(T, [[67.1, 960], [69.8, 860, 'lin']]), z: kf(T, [[67.1, 1.1], [67.4, 1.16, 'back'], [69.8, 1.5, 'lin']]) }}>
    <Raios t={67.17} c1="#4FBF67" c2="#7BD98C" cy={860} n={18} /><Tinta cor="#171434" o={ramp(T, 67.17, 67.5) * 0.55} />
    <Camada><Nando T={T} x={540} y={1650} s={1.18} medalha={1} bal={eco(T, 67.2, 1.4, 3) * 14} expr={[[0, 'radiante'], [67.3, 'confusao'], [68.6, 'desconfianca']]} olhar={kf2(T, [[67.1, [0, 0]], [67.4, [0.8, -0.5], 'out'], [68.5, [0.8, -0.5]], [68.72, [0, 0], 'out']])} p={{ maoE: kf2(T, [[67.17, [-200, -160]], [67.4, [-200, -160]], [68.1, [-130, 190], 'io']]), maoD: kf2(T, [[67.17, [200, -160]], [67.4, [200, -160]], [68.5, [200, -140]], [68.74, [34, 90], 'back']]), formaD: 'punho', cabRot: kf(T, [[67.2, 0], [67.45, -9, 'back'], [68.6, -9], [68.8, 0, 'back']]) }} /></Camada>
    <ConfeteFesta T={T} t0={65.42} para={67.17} solta={solta} n={90} /><Foco x={540} y={820} r={400} o={0.28} /><Vinheta o={0.6} r={0.64} />
  </Palco>
); };
