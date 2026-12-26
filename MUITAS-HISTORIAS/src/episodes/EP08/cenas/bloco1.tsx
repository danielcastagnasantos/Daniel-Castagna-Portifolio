import React from 'react';
import { eco, kf, kf2, mix, mola, osc, ramp } from '../../../animations/anim';
import { Camada, Palco } from '../../../camera/Camera';
import { Personagem } from '../../../characters/Personagem';
import { BRUNO, CHEFE, CLI1, CLI2, CLI4, Def, JOAQUIM, LIA, PASTEL, TEO, VITO, VOCIDA } from '../../../config/personagens';
import { COR } from '../../../config/tema';
import { Foco, LinhasVel, Onomatopeia, Raios, Tinta, Vinheta } from '../../../effects/Efeitos';
import { Relogio, Sofa } from '../../../environments/Interiores';
import { SalaDia } from '../../../environments/Casa';
import { Praca } from '../../../environments/Praca';
import { SalaVo } from '../../../environments/CasaVo';
import { Comodo, Janela } from '../../../environments/Vizinhanca';
import { Alface, Barra, Data, Gata, PastelP, Torre } from '../../../props/Data';
import { Moeda, Txt } from '../../../props/Festa';
import { Fala, Pensa } from '../../../props/Ipe';
import { b, fala, fim, pal, pulso } from '../voz';
import { C, Cida, danca, Juca, S, Vito } from './comum';
/** Data de quem assiste: pende na frente da lente, com a aba VOCÊ. */
export const DataVoce: React.FC<{ t: number; x: number; y: number; s: number }> = ({ t, x, y, s }) => <g transform={`translate(${x} ${y + osc(t, 0.4, 8)}) rotate(${osc(t, 0.5, 2.2)}) scale(${s})`}><rect x={-92} y={-208} width={184} height={70} rx={20} fill="#FFD93B" {...S} strokeWidth={8} /><Txt y={-162} tam={42}>VOCÊ</Txt><Data x={0} y={0} t={t} txt="HOJE" letra="de curiosidade" cor="hoje" flut={0} /></g>;
/** Punho apontando para a lente: fica por cima da mão do próprio Vito (o braço é o dele). */
export const DedoLente: React.FC<{ x: number; y: number; s: number; t: number }> = ({ x, y, s, t }) => <g transform={`translate(${x} ${y + osc(t, 1.96, 6)}) scale(${s})`}><rect x={-96} y={-70} width={210} height={190} rx={74} fill={VITO.pele} {...S} strokeWidth={12} /><path d="M20 40 h72 M16 82 h70" {...S} strokeWidth={9} fill="none" /><circle cx={-44} cy={-14} r={70} fill={VITO.pele} {...S} strokeWidth={12} /><path d="M-82 -30 Q-44 -66 -6 -30 Q-2 10 -44 10 Q-86 10 -82 -30 Z" fill="#FFE1C4" stroke={COR.linha} strokeOpacity={0.4} strokeWidth={6} /></g>;
const Gente: React.FC<{ T: number; d: Def; x: number; y: number; s: number; v: number; k: number; txt: string; letra: string; cor?: 'normal' | 'breve' | 'hoje'; t0: number; flip?: boolean }> = ({ T, d, x, y, s, v, k, txt, letra, cor, t0, flip }) => { const f = osc(T, 1.96, 1, k), xx = x + v * T; return <><Personagem d={d} t={T} x={xx} y={y} s={s} vista="lado" flip={flip} expr="feliz" p={{ peD: [f * 60, -Math.max(0, osc(T, 1.96, 26, k + 0.25)), 0], peE: [-f * 60, -Math.max(0, osc(T, 1.96, 26, k + 0.75)), 0], quadril: Math.abs(f) * 10, maoE: [-f * 80, 200], maoD: [f * 80, 200] }} /><Data x={xx + (flip ? -14 : 14) * s} y={y - 775 * s} t={T} t0={t0} txt={txt} letra={letra} cor={cor} s={s * 1.12} k={k * 7} /></>; };
/** 0–4 batidas · gancho: ele fala com você e olha para cima da SUA cabeça. É o quadro em que o vídeo termina. */
export const Abertura: C = ({ T }) => { const m = pal(0, 8); return (
  <Palco t={T} tremor={T > m ? 10 * Math.exp(-(T - m) * 4) : 0} cam={{ x: 540, y: kf(T, [[0, 960], [m - 0.05, 940], [m + 0.12, 900, 'out']]), z: kf(T, [[0, 1], [m - 0.05, 1.07], [m + 0.12, 1.24, 'back'], [b(4), 1.28, 'lin']]) }}>
    <Praca t={T} desf={5} moveis={false} /><Tinta cor="#2A1A6A" o={0.3} /><Foco x={540} y={980} r={700} o={0.5} />
    <Camada><Vito T={T} x={500} y={2010} s={1.8} sombra={false} semPisca expr={[[0, 'desconfianca'], [pal(0, 1), 'surpresa'], [m, 'desespero']]} olhar={kf2(T, [[0, [0, -0.9]], [pal(0, 5), [0, -0.9]], [pal(0, 6), [0, 0.05], 'out'], [m, [0, 0]]])} p={{ inclina: 3, cabRot: kf(T, [[0, -6], [m, 3], [m + 0.15, -8, 'back']]), maoD: kf2(T, [[0.5, [150, 210]], [0.75, [172, -10], 'back']]) }} /></Camada>
    <Camada prof={1.25}><DataVoce t={T} x={540} y={kf(T, [[0, 470], [0.05, 478], [m, 470], [m + 0.12, 520, 'back']])} s={kf(T, [[0, 1.5], [m, 1.55], [m + 0.12, 1.75, 'back']])} />{T > 0.5 && <DedoLente t={T} x={kf(T, [[0.5, 775], [0.75, 812, 'back']])} y={kf(T, [[0.5, 1745], [0.75, 1345, 'back']])} s={kf(T, [[0.5, 0.5], [0.75, 1.12, 'back']])} />}</Camada>
    {T > m && <Vinheta o={0.6} cor="#5A0A2A" />}<Vinheta o={0.4} />
  </Palco>); };
/** a rua inteira com data */
export const Aparece: C = ({ T }) => { const u = T - b(4); return (
  <Palco t={T} cam={{ x: kf(T, [[b(4), 380], [b(8), 700]]), y: kf(T, [[b(4), 1080], [b(5), 960, 'out'], [b(8), 940]]), z: kf(T, [[b(4), 1.35], [b(5), 1.02, 'out'], [b(8), 1.06]]) }}>
    <Praca t={T} moveis={false} /><Foco x={540} y={900} r={760} o={0.35} />
    <Camada prof={0.92}>
      <Gente T={u} d={LIA} x={940} y={1330} s={0.66} v={-70} flip k={0.1} txt="2081" letra="de amor" t0={b(0.5)} />
      <Gente T={u} d={JOAQUIM} x={60} y={1330} s={0.66} v={60} k={0.4} txt="2042" letra="de saudade" t0={b(1)} />
      <Gente T={u} d={CLI1} x={520} y={1340} s={0.68} v={50} k={0.7} txt="2067" letra="de fofoca" t0={b(1.5)} />
    </Camada>
    <Camada>
      <Gente T={u} d={CLI2} x={1130} y={1720} s={0.95} v={-110} flip k={0.3} txt="2059" letra="de calor" t0={b(2)} />
      <Gente T={u} d={TEO} x={-40} y={1740} s={0.95} v={70} k={0.8} txt="2075" letra="de tanto pensar" t0={b(2.5)} />
      <Vito T={T} x={560} y={1860} s={1.1} semPisca expr="susto" olhar={[osc(T, 0.6, 0.9), -0.8]} p={{ cabRot: osc(T, 0.6, 8), maoE: [-120, 150], maoD: [120, 150] }} />
    </Camada><Vinheta o={0.36} />
  </Palco>); };
/** o cara do pastel */
const CenaPastel: React.FC<{ T: number; placa?: boolean }> = ({ T, placa = true }) => <><Comodo parede="#FFC98A" listra="#FFBE74" roda="#F0483E" chao="#C98A55" />{placa && <g transform="translate(540 230)"><rect x={-360} y={-84} width={720} height={160} rx={26} fill="#F0483E" {...S} strokeWidth={11} /><Txt y={34} tam={96} cor="#FFF3C9" borda={COR.linha}>PASTEL</Txt></g>}{[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M${120 + i * 170} 330 q30 40 0 80 t0 80`} stroke="#fff" strokeOpacity={0.35 + osc(T, 0.6, 0.15, i * 0.2)} strokeWidth={13} fill="none" strokeLinecap="round" />)}</>;
export const Pastel: C = ({ T }) => { const n = pal(2, 7), mor = (T * 1.96) % 1; return (
  <Palco t={T} tremor={T > n ? 6 * Math.exp(-(T - n) * 5) : 0} cam={{ x: 540, y: kf(T, [[b(8), 1180], [pal(2, 4) - 0.1, 1120], [pal(2, 4) + 0.15, 930, 'out']]), z: kf(T, [[b(8), 1.35], [pal(2, 4) - 0.1, 1.3], [pal(2, 4) + 0.15, 1, 'out'], [n + 0.12, 1.08, 'back'], [b(12.5), 1.1]]) }}>
    <Camada prof={0.85}><CenaPastel T={T} /></Camada><Foco x={540} y={1000} r={620} o={0.45} />
    <Camada><Personagem d={PASTEL} t={T} x={540} y={1760} s={1.14} semPisca expr={[[0, 'feliz'], [n, 'radiante']]} olhar={[0, 0.5]} fala={mor < 0.5 ? 0.5 : 0} p={{ cabRot: osc(T, 1.96, 3), maoD: [70, 20 + osc(T, 1.96, 8)], maoE: [-190, 60], cotD: 0.6, naFrente: true, inclina: 2 }} itemD={<PastelP s={0.92} rot={-24} mordida={1} />} itemE={<PastelP s={0.8} rot={20} />} />
      <Data x={540} y={870} t={T} t0={pal(2, 0)} txt="2090" letra="de sede" rola={[pal(2, 0), n + 0.05]} s={1.5} />
      <g>{Array.from({ length: 13 }, (_, i) => <PastelP key={i} x={130 + (i % 5) * 205 + (Math.floor(i / 5) % 2) * 60} y={1900 - Math.floor(i / 5) * 86 - (i % 3) * 12} s={0.86} rot={(i * 37) % 30 - 15} />)}</g></Camada><Vinheta o={0.36} />
  </Palco>); };
/** o cara da academia */
const CenaAcad: React.FC<{ placa?: boolean }> = ({ placa = true }) => <><Comodo parede="#5C6FB8" listra="#6478C2" roda="#2A2F66" chao="#3E3A5C" /><rect x={60} y={300} width={960} height={620} rx={18} fill="#AFC4EA" {...S} strokeWidth={13} /><path d="M160 860 L560 340 M320 880 L760 340" stroke="#fff" strokeOpacity={0.55} strokeWidth={36} />{placa && <Txt x={540} y={230} tam={92} cor="#FFD93B" borda={COR.linha}>FORÇA!</Txt>}</>;
export const Academia: C = ({ T }) => { const n = pal(3, 7), sobe = 0.5 - 0.5 * Math.cos(((T - b(13)) / b(2)) * 6.283), q = T > n ? 1 : sobe; return (
  <Palco t={T} tremor={T > n ? 8 * Math.exp(-(T - n) * 4) : 0} cam={{ x: 540, y: 960, z: kf(T, [[b(12.5), 1.16], [b(13.4), 1, 'out'], [n - 0.05, 1.05], [n + 0.12, 1.16, 'back'], [b(17.2), 1.18]]) }}>
    <Camada prof={0.85}><CenaAcad /></Camada><Foco x={540} y={980} r={640} o={0.4} />
    <Camada><Personagem d={BRUNO} t={T} x={540} y={1800} s={1.02} semPisca tremor={1.2} expr={[[0, 'esforco'], [n, 'orgulho'], [n + 0.45, 'desespero']]} olhar={T > n + 0.4 ? [0, -0.9] : [0, 0]} p={{ maoE: [-210, mix(40, -284, q)], maoD: [210, mix(40, -284, q)], formaE: 'punho', formaD: 'punho', cotE: 0.5, cotD: 0.5, naFrente: true, quadril: (1 - q) * 46 }} />
      <Barra x={540} y={1800 - 1.02 * (236 + 318 - 48) + 1.02 * mix(40, -284, q)} s={1.06} rot={osc(T, 5, 1.2)} />
      {[0, 1, 2].map((i) => { const p = (T * 1.5 + i / 3) % 1; return <path key={i} d="M0 -22 Q16 4 0 14 Q-16 4 0 -22 Z" fill="#8FE3FF" {...S} strokeWidth={5} transform={`translate(${540 + (i - 1) * 260 * (0.6 + p)} ${1010 + p * p * 260}) scale(${1.3 * (1 - p)})`} />; })}
      <Data x={540} y={mix(850, 640, q) - 40} t={T} t0={pal(3, 0)} txt="2090" letra="de fome" rola={[pal(3, 0), n + 0.02]} s={1.3} /></Camada><Vinheta o={0.42} />
  </Palco>); };
/** lado a lado: alface à toa */
export const Toa: C = ({ T }) => { const v = pal(4, 3), joga = v + 0.12, q = ramp(T, joga, joga + 0.55, 'out'), pega = ramp(T, v + 0.42, v + 0.62, 'back'); return (
  <Palco t={T} cam={{ x: kf(T, [[b(17.2), 690], [v, 640], [v + 0.5, 540, 'out']]), y: 990, z: kf(T, [[b(17.2), 1.16], [v, 1.2], [v + 0.5, 1.02, 'out']]) }}>
    <Camada prof={0.9}><g><CenaPastel T={T} placa={false} /></g><clipPath id="ac8"><path d="M560 -300 H1700 V2400 H480 Z" /></clipPath><g clipPath="url(#ac8)"><CenaAcad placa={false} /></g><path d="M560 -300 L480 2400" stroke="#fff" strokeWidth={22} /></Camada><Foco x={540} y={1000} r={640} o={0.35} />
    <Camada><Personagem d={PASTEL} t={T} x={258} y={1740} s={0.98} semPisca expr={[[0, 'feliz'], [v + 0.55, 'confusao']]} olhar={[T > v + 0.5 ? 0.9 : 0, 0.3]} fala={(T * 1.96) % 1 < 0.5 && T < v + 0.5 ? 0.5 : 0} p={{ maoD: [mix(80, 170, pega), 20], maoE: [-150, 60], cotD: 0.6, naFrente: true }} itemD={pega < 0.5 ? <PastelP s={0.76} rot={-20} mordida={1} /> : undefined} itemE={<PastelP s={0.66} rot={14} />} />
      <Personagem d={BRUNO} t={T} x={815} y={1760} s={0.92} semPisca lagrima={T > pal(4, 1) ? 1 : 0} expr={[[0, 'triste'], [v, 'furia'], [v + 0.6, 'feliz']]} olhar={[-0.9, 0.2]} vira={-0.3} fala={T < v ? (T * 1.96) % 1 < 0.5 ? 0.4 : 0 : (T * 3) % 1 < 0.5 ? 0.6 : 0} p={{ maoE: T < joga ? [-60, 20] : kf2(T, [[joga, [-60, 20]], [v + 0.4, [-330, 30], 'out'], [v + 0.62, [-330, 30]], [v + 0.8, [-50, 20], 'back']]), maoD: kf2(T, [[v, [150, 150]], [v + 0.15, [210, -120], 'back']]), formaD: T > v ? 'punho' : 'relax', cotE: 0.6, naFrente: true }} itemE={pega > 0.5 ? <PastelP s={0.76} rot={-20} mordida={1} /> : undefined} />
      <Alface x={T < joga ? 815 - 70 : mix(745, 1250, q)} y={T < joga ? 1310 + osc(T, 1.96, 6) : 1310 - 700 * q + 900 * q * q} s={0.82} rot={q * 540} />
      <Data x={258} y={962} t={T} txt="2090" letra="de sede" s={1.16} k={1} /><Data x={815} y={880} t={T} txt="2090" letra="de fome" s={1.16} k={3} rot={eco(T, v, 4, 5) * 6} />
      <Onomatopeia txt="NHAC!" x={640} y={560} t={T} t0={v + 0.72} dur={0.7} tam={130} /></Camada><Vinheta o={0.38} />
  </Palco>); };
/** chefe */
const Escr: React.FC = () => <><Comodo parede="#D9D3F2" listra="#E4DFF8" roda="#5B2A86" chao="#A89FD0" /><Janela x={60} y={420} w={300} h={380} cort="#7A3FF2" ceu="#9BDCFA" /><g transform="translate(860 560)"><rect x={-150} y={-170} width={300} height={330} rx={16} fill="#fff" {...S} strokeWidth={11} /><rect x={-150} y={-170} width={300} height={76} rx={16} fill="#F0483E" {...S} /><Txt y={-116} tam={42} cor="#fff">QUINTA</Txt><Txt y={90} tam={170}>25</Txt></g></>;
export const Chefe: C = ({ T }) => { const v = pal(5, 2); return (
  <Palco t={T} tremor={T > v ? 7 * Math.exp(-(T - v) * 4) : 0} cam={{ x: 540, y: kf(T, [[b(21.5), 1060], [v, 1000], [v + 0.15, 900, 'out']]), z: kf(T, [[b(21.5), 1.24], [v - 0.05, 1.1], [v + 0.12, 1.16, 'back'], [b(25.2), 1.2]]) }}>
    <Camada prof={0.85}><Escr /></Camada><Foco x={540} y={950} r={620} o={0.42} />
    <Camada><Personagem d={CHEFE} t={T} x={540} y={1760} s={1.18} semPisca expr="radiante" olhar={[0, 0]} p={{ maoE: [-216, 100], maoD: [110, 60 + osc(T, 1.96, 6)], formaD: 'joinha', rotD: 180, cotE: 0.9, naFrente: true, cabRot: osc(T, 0.98, 3) }} />
      <Data x={540} y={815} t={T} t0={v - 0.04} txt="SEXTA" letra="de vergonha" cor="breve" s={1.6} /></Camada><Vinheta o={0.4} />
  </Palco>); };
export const PagaHoje: C = ({ T }) => { const p = pal(7), f = fim(7); return (
  <Palco t={T} cam={{ x: kf(T, [[b(25.2), 640], [p - 0.05, 620], [p + 0.15, 420, 'out'], [f + 0.2, 470]]), y: 980, z: kf(T, [[b(25.2), 1.12], [p - 0.05, 1.18], [p + 0.15, 1.28, 'back'], [f, 1.3], [b(32.4), 1.34]]) }}>
    <Camada prof={0.85}><Escr /></Camada><Foco x={T > p ? 330 : 740} y={1000} r={560} o={0.45} />
    <Camada><Personagem d={CHEFE} t={T} fala={fala(T, 'h') * 1.2} x={780} y={1740} s={1.06} vira={-0.35} semPisca expr={[[0, 'radiante'], [pal(7, 1), 'confusao']]} olhar={[-0.9, 0.1]} p={{ maoE: T < p ? kf2(T, [[b(25.2), [-150, 160]], [b(26), [-270, 0], 'back']]) : [-150, 170], maoD: [160, 150], formaE: 'aberta', cabRot: osc(T, 0.98, 4) }} />
      <Vito T={T} x={285} y={1760} s={1.04} vira={0.3} semPisca expr={[[0, 'surpresa'], [p, 'desconfianca']]} olhar={T < p ? [0.7, -0.8] : [0.9, -0.1]} p={{ maoD: kf2(T, [[p - 0.05, [130, 190]], [p + 0.18, [250, 110], 'back']]), formaD: 'aberta', rotD: -28, cotD: 0.4, maoE: [-150, 170], cabRot: T > p ? 4 : -4, inclina: T > p ? 6 : 0 }} />
      <Data x={780} y={910} t={T} txt="SEXTA" letra="de vergonha" cor="breve" s={1.2} k={2} />
      {T > pal(7, 1) && <Moeda x={552} y={1262 - Math.abs(osc(T, 0.98, 60))} s={0.7 * mola(T, pal(7, 1), 3, 8)} v="?" />}</Camada><Vinheta o={0.4} />
  </Palco>); };
/** dona Cida: ri, "morri", e a primeira data é riscada (pista) */
export const CidaRi: C = ({ T }) => { const m = pal(8, 3); return (
  <Palco t={T} tremor={T > m ? 7 * Math.exp(-(T - m) * 3) : 1.4} cam={{ x: 540, y: kf(T, [[b(32.4), 1160], [m, 1120], [m + 0.2, 1000, 'out']]), z: kf(T, [[b(32.4), 1.5], [m - 0.1, 1.34], [m + 0.2, 1.06, 'back'], [b(39.8), 1.1]]) }}>
    <SalaVo t={T} /><Foco x={540} y={1050} r={600} o={0.35} />
    <Camada><Cida T={T} x={540} y={1690} s={1.16} semPisca rot={T > m ? eco(T, m, 3, 4) * 6 : 0} expr={[[0, 'radiante'], [m, 'susto'], [m + 0.3, 'radiante']]} lagrima={1} olhar={[0, -0.2]} p={{ inclina: osc(T, 3.9, 4), sq: 1 + osc(T, 7.8, 0.025), cabRot: T < m ? osc(T, 3.9, 6) : -10, maoE: [-60, 130], maoD: T < m ? kf2(T, [[b(33), [180, 150]], [b(34), [150, 40 + osc(T, 3.9, 26)]]]) : [240, -40], formaD: 'aberta', cotE: 0.6 }} />
      <Torre x={540} y={1690 - 1.16 * 640} t={T} s={0.86} risca={(i) => (i === 0 ? m + 0.34 : 1e9)} />
      {T < m && [0, 1, 2, 3].map((i) => <Onomatopeia key={i} txt="HA!" x={[265, 815, 262, 818][i]} y={[710, 650, 890, 850][i]} t={T} t0={b(33 + i)} dur={0.6} tam={104} rot={i % 2 ? 12 : -12} />)}</Camada><Vinheta o={0.4} />
  </Palco>); };
export const SeteDatas: C = ({ T }) => { const s = pal(9, 4), base = 1430; return (
  <Palco t={T} cam={{ x: 540, y: kf(T, [[b(39.8), 1190], [b(40.3), 1160], [s + 0.3, 900, 'io'], [b(43.5), 880]]), z: kf(T, [[b(39.8), 1.12], [s + 0.3, 1.0], [b(43.5), 1.04]]) }}>
    <SalaVo t={T} /><Tinta cor="#2A1A6A" o={0.34} /><Foco x={540} y={760} r={760} o={0.45} />
    <Camada><Cida T={T} x={540} y={base + 640} s={1.16} semPisca expr="radiante" olhar={[0, -0.5]} p={{ inclina: osc(T, 2, 2) }} /><Torre x={540} y={base - 100} t={T} s={1.24} risca={(i) => (i ? 1e9 : 0)} /></Camada>
    {T > s && <g transform="translate(935 560)"><Placa n={Math.min(7, 1 + Math.floor((T - s) / 0.075))} t={T} /></g>}<Vinheta o={0.4} />
  </Palco>); };
const Placa: React.FC<{ n: number; t: number }> = ({ n, t }) => <g transform={`scale(${1 + 0.1 * pulso(t)}) rotate(8)`}><circle r={118} fill="#FFD93B" {...S} strokeWidth={13} /><Txt y={56} tam={160}>{n}</Txt></g>;
export const Gato: C = ({ T }) => { const g = pal(10, 6); return (
  <Palco t={T} cam={{ x: 540, y: 960, z: kf(T, [[b(43.5), 1.12], [g - 0.05, 1.04], [g + 0.14, 1.14, 'back'], [b(47.5), 1.18]]) }}>
    <SalaVo t={T} /><Foco x={400} y={1100} r={600} o={0.4} />
    <Camada><Cida T={T} x={800} y={1700} s={1.0} semPisca vira={-0.3} expr={[[0, 'confusao'], [g + 0.2, 'desconfianca']]} olhar={[-0.9, 0.7]} p={{ cabRot: T > g ? 9 : 0, maoE: [-140, 60], maoD: [150, 70], cotE: 0.9, cotD: 0.9 }} />
      <Vito T={T} x={290} y={1760} s={1.0} vira={0.35} expr="feliz" semPisca olhar={[0.8, -0.1]} p={{ inclina: 16, quadril: 40, maoD: [220, 210], maoE: [-60, 200], formaD: 'aberta', rotD: 0 }} />
      <g transform="translate(590 1650)"><path d="M-110 -30 H110 L76 40 H-76 Z" fill="#8FE3FF" {...S} strokeWidth={9} /><ellipse cy={-30} rx={110} ry={26} fill="#fff" {...S} strokeWidth={8} /></g>
      <Pensa x={400} y={530} w={330} h={270} t={T} t0={pal(10, 1)} de={[300, 960]} cor="#FFE3EE"><Personagem d={VOCIDA} t={T} y={T > g - 0.05 ? 470 : 470} s={0.74} sombra={false} semPisca expr={T > g ? 'radiante' : 'neutro'} chapeu={T > g - 0.05 ? <Gata /> : undefined} p={T > g ? { maoD: [130, -30 + osc(T, 1.96, 22)], formaD: 'punho', maoE: [-120, 60], formaE: 'punho', cabRot: osc(T, 0.98, 6) } : {}} /></Pensa>
      <Onomatopeia txt="MIAU" x={800} y={520} t={T} t0={g + 0.1} dur={0.9} tam={130} /></Camada><Vinheta o={0.38} />
  </Palco>); };
/** espelho: a dele não aparece */
export const Espelho: C = ({ T }) => { const v = pal(11, 5); return (
  <Palco t={T} cam={{ x: 540, y: kf(T, [[b(47.5), 1000], [v, 860]]), z: kf(T, [[b(47.5), 1.02], [v, 1.12], [v + 0.14, 1.2, 'back'], [b(52.5), 1.24]]) }}>
    <Camada prof={0.9}><rect x={-600} y={-600} width={2400} height={3200} fill="#BFE9F2" />{Array.from({ length: 16 }, (_, i) => <path key={i} d={`M-500 ${-300 + i * 150} H1700 M${-420 + i * 140} -500 V2400`} stroke="#fff" strokeOpacity={0.75} strokeWidth={8} />)}<rect x={120} y={170} width={840} height={1180} rx={90} fill="#8A5230" {...S} strokeWidth={14} /><rect x={166} y={216} width={748} height={1088} rx={60} fill="#DFF6FF" {...S} /></Camada>
    <Camada><clipPath id="esp8"><rect x={196} y={246} width={688} height={1028} rx={50} /></clipPath><g clipPath="url(#esp8)"><Foco x={540} y={760} r={520} o={0.7} /><Vito T={T} x={540} y={1560} s={1.1} semPisca expr={[[0, 'desconfianca'], [v, 'decepcao']]} olhar={[osc(T, 0.8, 0.5), -0.95]} p={{ cabRot: osc(T, 0.8, 9), maoD: [212, -70], formaD: 'aponta', rotD: -86, cotD: 0.5, naFrente: true }} />
      <g transform={`translate(540 ${560 + osc(T, 0.5, 9)})`} opacity={0.5 + osc(T, 2.3, 0.18)}><rect x={-190} y={-170} width={380} height={170} rx={40} fill="#C9D2E6" stroke="#8E93B8" strokeWidth={9} strokeDasharray="26 18" /><Txt y={-40} tam={118} cor="#7C82AA">???</Txt></g><path d="M230 560 L560 250 M260 760 L860 260" stroke="#fff" strokeOpacity={0.5} strokeWidth={34} /></g></Camada>
    <Camada prof={1.3}><Personagem d={VITO} t={T} x={560} y={2380} s={1.5} vista="costas" sombra={false} p={{ cabRot: osc(T, 0.8, 9), maoE: [-210, 200] }} /></Camada><Vinheta o={0.36} />
  </Palco>); };
/** sofá do Juca */
export const SalaJ: React.FC<{ T: number; noite?: boolean }> = ({ T, noite }) => <Camada prof={0.88}><SalaDia t={T} noite={noite} semPorta /><g transform="translate(850 520)"><rect x={-150} y={-190} width={300} height={380} rx={14} fill="#7A3FF2" {...S} strokeWidth={10} /><Txt y={-60} tam={62} cor="#FFD93B">SÓ</Txt><Txt y={16} tam={62} cor="#fff">MAIS</Txt><Txt y={92} tam={62} cor="#fff">UMA</Txt></g></Camada>;
const Controle: React.FC = () => <g><path d="M-86 -24 Q-60 -50 0 -46 Q60 -50 86 -24 Q112 44 74 48 Q48 40 34 18 H-34 Q-48 40 -74 48 Q-112 44 -86 -24 Z" fill="#fff" {...S} strokeWidth={8} /><circle cx={50} cy={-14} r={10} fill="#F0483E" /><circle cx={30} cy={2} r={10} fill="#7A3FF2" /><path d="M-60 -8 h28 M-46 -22 v28" {...S} strokeWidth={8} /></g>;
export const NoSofa: React.FC<{ T: number; x?: number; expr?: any; olhar?: [number, number]; joga?: boolean; cabRot?: number }> = ({ T, x = 620, expr = 'feliz', olhar = [-0.2, 0.3], joga = true, cabRot = 0 }) => <><Sofa x={x} y={1640} s={1.06} /><Juca T={T} x={x} y={1650} s={1.0} semPisca expr={expr} olhar={olhar} p={{ quadril: 76, peE: [-26, 12, 0], peD: [26, 12, 0], maoE: [-72, 66 + (joga ? osc(T, 7.8, 4) : 0)], maoD: [72, 66 + (joga ? osc(T, 7.8, 4, 0.5) : 0)], cotE: 0.9, cotD: 0.9, cabRot: cabRot + osc(T, 0.98, joga ? 4 : 1), naFrente: false }} /><g transform={`translate(${x} ${1650 - 240 + (joga ? osc(T, 7.8, 4) : 0)})`}><Controle /></g></>;
export const Amigo: C = ({ T }) => { const a = pal(12, 7); return (
  <Palco t={T} cam={{ x: kf(T, [[b(52.5), 250], [pal(12, 4), 300], [a + 0.1, 640, 'io'], [b(57.7), 660]]), y: kf(T, [[b(52.5), 1010], [a + 0.1, 1060, 'io'], [b(57.7), 1080]]), z: kf(T, [[b(52.5), 1.3], [a + 0.1, 1.36], [b(57.7), 1.5]]) }}>
    <SalaJ T={T} /><Foco x={620} y={1100} r={560} o={0.45} />
    <Camada><NoSofa T={T} x={650} expr="radiante" /><Vito T={T} x={150} y={1680} s={1.0} vira={0.35} expr={[[0, 'feliz'], [a + 0.2, 'surpresa']]} olhar={T > a ? [0.9, -0.7] : [0.9, 0.1]} p={{ maoD: [110, 80], formaD: 'segura', cotD: 0.8 }} itemD={<g><rect x={-50} y={-90} width={100} height={130} rx={12} fill="#F0483E" {...S} /><Txt y={-8} tam={30} cor="#fff">SUCO</Txt></g>} /></Camada><Vinheta o={0.38} />
  </Palco>); };
/** HOJE: silêncio, tudo escurece */
export const Hoje: C = ({ T }) => { const h = pal(13), q = ramp(T, h - 0.03, h + 0.12, 'out'); return (
  <Palco t={T} tremor={T > h ? 9 * Math.exp(-(T - h) * 3) : 0} cam={{ x: 650, y: kf(T, [[b(57.7), 1060], [h, 1050], [h + 0.14, 1060, 'out'], [b(61), 1050]]), z: kf(T, [[b(57.7), 1.16], [h - 0.02, 1.2], [h + 0.14, 1.42, 'back'], [b(61), 1.56, 'lin']]) }}>
    <SalaJ T={T} /><Tinta cor="#140C3A" o={0.25 + 0.5 * q} /><Foco x={560} y={760} r={600} cor={q > 0.5 ? '#FF8A7A' : '#FFF3C9'} o={0.4} />
    <Camada><NoSofa T={T} x={650} expr="radiante" />{<Data x={650} y={990} t={T} t0={h - 0.05} txt="HOJE" letra="de rir" cor="hoje" s={1.36} flut={0.5} />}</Camada><Vinheta o={0.5 + 0.2 * q} />
  </Palco>); };
export const QueCara: C = ({ T }) => { const n = pal(15), v = T > n - 0.06; return (
  <Palco t={T} tremor={v ? 8 * Math.exp(-(T - n) * 3) : 0} cam={{ x: v ? 240 : kf(T, [[b(61), 440], [b(64.2), 470]]), y: v ? 1000 : 1060, z: v ? kf(T, [[n - 0.06, 1.5], [n + 0.14, 1.72, 'back'], [b(66.5), 1.78]]) : kf(T, [[b(61), 1.1], [b(64.2), 1.2]]) }}>
    <SalaJ T={T} /><Foco x={v ? 240 : 640} y={1000} r={560} o={0.45} />{v && <Tinta cor="#F0483E" o={0.16} />}
    <Camada><NoSofa T={T} x={700} expr={[[0, 'feliz'], [pal(14) - 0.15, 'desconfianca']]} olhar={T > pal(14) - 0.2 ? [-0.95, -0.2] : [-0.2, 0.3]} joga={T < pal(14) - 0.2} cabRot={T > pal(14) - 0.2 ? -9 : 0} /><Data x={700} y={990} t={T} txt="HOJE" letra="de rir" cor="hoje" s={1.05} />
      <Vito T={T} x={200} y={1690} s={1.02} vira={0.25} semPisca tremor={v ? 2.6 : 1} expr={[[0, 'medo'], [n - 0.08, 'desespero']]} olhar={v ? [osc(T, 5, 0.9), 0] : [0.9, -0.6]} p={v ? { maoE: [-190, -60 + osc(T, 6, 16)], maoD: [190, -60 + osc(T, 6, 16, 0.5)], formaE: 'aberta', formaD: 'aberta', cotE: 0.4, cotD: 0.4 } : { maoE: [-60, 60], maoD: [60, 60], naFrente: true }} />
      {v && [0, 1, 2, 3].map((i) => <path key={i} d="M0 -22 Q16 4 0 14 Q-16 4 0 -22 Z" fill="#8FE3FF" {...S} strokeWidth={5} transform={`translate(${[70, 370, 50, 392][i]} ${[1010, 1000, 1110, 1120][i] + ((T * 2 + i * 0.3) % 1) * 50}) scale(${1.5 - ((T * 2 + i * 0.3) % 1)})`} />)}</Camada><Vinheta o={0.46} />
  </Palco>); };
export { Raios, LinhasVel, Relogio, CLI4, danca, Fala };
