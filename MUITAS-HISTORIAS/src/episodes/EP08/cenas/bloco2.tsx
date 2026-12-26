import React from 'react';
import { eco, kf, kf2, mix, mola, osc, ramp } from '../../../animations/anim';
import { Camada, Palco } from '../../../camera/Camera';
import { Foco, LinhasVel, Onomatopeia, Poof, Raios, Tinta, Vinheta } from '../../../effects/Efeitos';
import { Banana, Cacto, CaixaDomino, Data, Digital, Lupa, Rolo, Skate } from '../../../props/Data';
import { Txt } from '../../../props/Festa';
import { Pensa } from '../../../props/Ipe';
import { Bigorna, Foice, Piano, Tubarao } from '../../../props/Zeca';
import { b, fim, pal, pulso } from '../voz';
import { NoSofa, SalaJ } from './bloco1';
import { Armado, C, danca, DESESPERO, Juca, Morte, Rolinho, S, SalaFofa, Vito } from './comum';
const Perigo: React.FC<{ x: number; y: number; t: number; t0: number; s?: number }> = ({ x, y, t, t0, s = 1 }) => t < t0 ? null : <g transform={`translate(${x} ${y}) rotate(${osc(t, 3, 5)}) scale(${s * mola(t, t0, 3, 7)})`}><path d="M0 -86 L92 72 H-92 Z" fill="#FFD93B" {...S} strokeWidth={15} /><path d="M0 -34 V22" {...S} strokeWidth={21} /><circle cy={52} r={11} fill="#2A2044" /></g>;
/** "I don't know what to do": corre de um lado para o outro atrás do sofá */
export const PanicoA: C = ({ T }) => { const u = (T - b(66.5)) / b(1), x = 540 + 470 * Math.sin(u * 1.57), v = Math.cos(u * 1.57); return (
  <Palco t={T} cam={{ x: 540 + 60 * Math.sin(u * 1.57), y: 1000, z: kf(T, [[b(66.5), 1.2], [b(67.2), 1, 'out'], [b(70.8), 1.06]]) }}>
    <SalaJ T={T} /><Foco x={560} y={1080} r={640} o={0.35} />
    <Camada><Vito T={T} x={x} y={1500 - Math.abs(osc(T, 1.96, 34))} s={0.98} vista="lado" flip={v < 0} semPisca expr="desespero" rot={v * 6} p={{ ...DESESPERO, maoE: [-110, -200], maoD: [130, -200], atrasE: true, peD: [osc(T, 1.96, 90), -Math.max(0, osc(T, 1.96, 50, 0.25)), 0], peE: [osc(T, 1.96, 90, 0.5), -Math.max(0, osc(T, 1.96, 50, 0.75)), 0] }} />
      <NoSofa T={T} x={540} expr="radiante" /><Data x={540} y={1000} t={T} txt="HOJE" letra="de rir" cor="hoje" s={1.05} />
      <Perigo x={330} y={1330} t={T} t0={b(67.5)} s={0.8} /><Perigo x={760} y={1300} t={T} t0={b(68)} s={0.8} /><Perigo x={900} y={840} t={T} t0={b(69)} s={0.9} /><Perigo x={180} y={760} t={T} t0={b(69.5)} s={0.9} /><Perigo x={540} y={620} t={T} t0={b(70)} s={1.05} /></Camada><Vinheta o={0.42} />
  </Palco>); };
/** "I don't know what to say": imagina três fins */
export const PanicoB: C = ({ T }) => { const k = Math.min(2, Math.floor((T - b(70.8)) / b(1.4))), t0 = b(70.8 + k * 1.4), Q = [<Piano key={0} s={0.52} y={kf(T, [[t0, -160], [t0 + 0.4, 130, 'in']])} rot={-6} />, <Tubarao key={1} t={T} s={0.56} y={170} boca={0.5 + osc(T, 3, 0.5)} />, <Bigorna key={2} s={0.6} y={kf(T, [[t0, -140], [t0 + 0.35, 120, 'in']])} />]; return (
  <Palco t={T} tremor={3 * pulso(T)} cam={{ x: 540, y: 980, z: kf(T, [[b(70.8), 1.14], [b(75), 1.02]]) }}>
    <Camada prof={0.6}><rect x={-600} y={-600} width={2400} height={3200} fill="#5B2A86" /><Raios t={T} c1="#6A33A0" c2="#4C2178" cx={540} cy={1000} vel={0.2} /></Camada><Foco x={540} y={1060} r={600} o={0.42} />
    <Camada><Vito T={T} x={540 + osc(T, 0.98, 26)} y={1900} s={1.36} semPisca expr={k === 1 ? 'desespero' : 'medo'} olhar={[osc(T, 1.96, 0.9), -0.7]} p={{ ...DESESPERO, cabRot: osc(T, 0.98, 11), sq: 1 - 0.05 * pulso(T) }} />
      <Pensa x={540} y={500} w={380} h={270} t={T} t0={t0} de={[540, 960]} cor={['#FFE3EE', '#DDF3FF', '#FFF1B8'][k]} k={k}><g transform="translate(-150 0)">{Q[k]}</g><g transform="translate(180 250)"><Juca T={T} s={0.5} sombra={false} expr={k === 1 ? 'susto' : 'feliz'} semPisca olhar={[-0.8, -0.6]} /></g></Pensa></Camada><Vinheta o={0.5} />
  </Palco>); };
/** até a meia-noite */
export const MeiaNoite: C = ({ T }) => { const m = pal(16, 4), g = kf(T, [[b(75), 90], [m - 0.1, 300], [m + 0.18, 359.5, 'back']]); return (
  <Palco t={T} tremor={T > m ? 8 * Math.exp(-(T - m) * 4) : 0} cam={{ x: 540, y: 960, rot: kf(T, [[b(75), -4], [b(78), 3]]), z: kf(T, [[b(75), 1.16], [m, 1.02], [m + 0.14, 1.12, 'back']]) }}>
    <Camada prof={0.6}><rect x={-600} y={-600} width={2400} height={3200} fill="#1F1B4A" /><Raios t={T} c1="#262160" c2="#1B173F" cx={540} cy={760} /></Camada><Foco x={540} y={740} r={640} o={0.5} />
    <Camada><g transform="translate(540 740)"><circle r={440} fill="#F0483E" {...S} strokeWidth={18} /><circle r={372} fill="#FFFDF6" {...S} strokeWidth={9} />{g < 359 && <path d={`M0 0 L${Math.sin(g / 57.3) * 350} ${-Math.cos(g / 57.3) * 350} A350 350 0 ${g > 180 ? 0 : 1} 1 0 -350 Z`} fill="#FFD93B" opacity={0.75} />}{Array.from({ length: 12 }, (_, i) => <path key={i} d={`M0 -340 V${i % 3 ? -310 : -286}`} {...S} strokeWidth={i % 3 ? 11 : 20} transform={`rotate(${i * 30})`} />)}<Txt y={-196} tam={96}>12</Txt><path d="M0 40 V-226" {...S} strokeWidth={34} transform={`rotate(${g})`} /><path d="M0 40 V-306" {...S} strokeWidth={20} transform={`rotate(${g * 12})`} /><circle r={30} fill="#F0483E" {...S} strokeWidth={9} /></g>
      <Vito T={T} x={540} y={1900} s={0.82} semPisca expr="medo" olhar={[0, -0.95]} p={{ maoE: [-60, 50], maoD: [60, 50], naFrente: true, cabRot: osc(T, 0.98, 5) }} /></Camada><Vinheta o={0.5} />
  </Palco>); };
/** embrulha */
export const Embrulha: C = ({ T }) => { const v = pal(17, 4), q = ramp(T, v - 0.1, b(81.7), 'io'), volta = Math.sin(q * 6.283 * 3), fr = Math.cos(q * 6.283 * 3); return (
  <Palco t={T} cam={{ x: kf(T, [[b(78), 420], [v - 0.1, 440], [v + 0.2, 560, 'out']]), y: kf(T, [[b(78), 1000], [v, 1030]]), z: kf(T, [[b(78), 1.3], [v - 0.1, 1.24], [v + 0.2, 1.04, 'out']]) }}>
    <SalaJ T={T} /><Foco x={T < v ? 330 : 640} y={1020} r={580} o={0.45} />{q > 0 && <LinhasVel t={T} o={0.35} />}
    <Camada>{fr <= 0 && q > 0 && <Vito T={T} x={650 + volta * 330} y={1640} s={0.9} expr="esforco" semPisca rot={volta * 5} p={{ maoD: [150, 90], maoE: [-150, 90], naFrente: true }} />}
      {q > 0.92 ? <Rolinho T={T} x={650} y={1720} s={1.04} semPisca expr="confusao" olhar={[-0.6, -0.4]} p={{ cabRot: osc(T, 3, 6) }} /> : <Juca T={T} x={650} y={1720} s={1.04} plast={Math.min(0.59, q * 0.62)} semPisca expr={[[0, 'neutro'], [v, 'confusao']]} olhar={[-0.8, 0.1]} p={{ cabRot: q > 0 ? volta * 8 : 0, maoE: q > 0 ? [-80, 190] : undefined, maoD: q > 0 ? [80, 190] : undefined, cotE: 0.2, cotD: 0.2 }} />}
      {q > 0 && q < 1 && <path d={`M${650 + volta * 330} ${1330} Q650 ${1330 + fr * 200} ${650 - volta * 150} 1360`} fill="none" stroke="#CFEFFF" strokeWidth={90} strokeOpacity={0.85} strokeLinecap="round" />}
      {(fr > 0 || q === 0) && <Vito T={T} x={q > 0 ? 650 + volta * 330 : 285} y={1800} s={1.06} expr={q > 0 ? 'esforco' : 'orgulho'} semPisca rot={volta * 5} olhar={q > 0 ? [0.5, 0] : [0, 0]} p={{ maoE: [-120, 170], maoD: q > 0 ? [150, 90] : [170, 60], cabRot: q > 0 ? 0 : -5 }} />}
      {(fr > 0 || q === 0) && <Rolo x={q > 0 ? 650 + volta * 330 + 170 : 470} y={1400} s={0.86} gira={T * 6} />}
      <Data x={650} y={890} t={T} txt="HOJE" letra="de rir" cor="hoje" s={1.1} /></Camada><Vinheta o={0.38} />
  </Palco>); };
export const Mexer: C = ({ T }) => { const v = pal(18, 4), o = pal(19), f = T > o - 0.05; return (
  <Palco t={T} cam={{ x: f ? 330 : 640, y: f ? 1000 : 1040, z: f ? kf(T, [[o - 0.05, 1.3], [o + 0.14, 1.52, 'back'], [b(89), 1.56]]) : kf(T, [[b(81.7), 1.1], [v, 1.2], [v + 0.15, 1.32, 'back'], [o, 1.36]]) }}>
    <SalaJ T={T} /><Foco x={f ? 330 : 660} y={1040} r={580} o={0.45} />{f && <Raios t={T} c1="#FFD93B" c2="#FFC933" cx={330} cy={1000} />}
    <Camada><Rolinho T={T} x={690} y={1740 - Math.abs(T > v && !f ? osc(T, 3.9, 46) : 0)} s={1.08} rot={T > v && !f ? osc(T, 3.9, 9) : 0} semPisca expr={[[0, 'confusao'], [v, 'esforco'], [o, 'raiva']]} olhar={[-0.9, 0]} p={{ cabRot: osc(T, 2, 5) }} /><Data x={690} y={910} t={T} txt="HOJE" letra="de rir" cor="hoje" s={1.05} />
      {f && <Vito T={T} x={300} y={1780} s={1.1} semPisca expr="radiante" olhar={[0.4, 0]} p={{ maoE: [-150, 20], maoD: [170, 30], formaE: 'joinha', formaD: 'joinha', rotE: 0, rotD: 180, naFrente: true, cabRot: 6 }} />}
      {!f && [0, 1].map((i) => <Onomatopeia key={i} txt="ploc" x={[470, 900][i]} y={[1150, 1060][i]} t={T} t0={v + i * 0.24} dur={0.4} tam={70} cor="#CFEFFF" />)}</Camada><Vinheta o={0.38} />
  </Palco>); };
/** joga tudo para fora, por cima do ombro */
const Voa: React.FC<{ T: number; t0: number; k: number; children: React.ReactNode }> = ({ T, t0, k, children }) => { const u = (T - t0) / 0.75; return u < 0 || u > 1 ? null : <g transform={`translate(${mix(420, 1180, u)} ${1240 - Math.sin(u * 3) * (760 + k * 60) + u * u * 300}) rotate(${u * 420}) scale(${0.72})`}>{children}</g>; };
const Torrada: React.FC = () => <g><rect x={-100} y={-90} width={200} height={150} rx={40} fill="#C9CEDB" {...S} strokeWidth={10} /><path d="M-60 -90 q30 -60 60 0 M10 -90 q30 -60 56 0" fill="#E0A060" {...S} /></g>;
const Tesourao: React.FC = () => <g><path d="M-20 30 L70 -130 M20 30 L-70 -130" {...S} strokeWidth={34} /><path d="M-20 30 L70 -130 M20 30 L-70 -130" stroke="#DDE3F0" strokeWidth={20} strokeLinecap="round" />{[-34, 34].map((x) => <circle key={x} cx={x} cy={64} r={34} fill="none" stroke="#F0483E" strokeWidth={18} />)}</g>;
const Sopa: React.FC = () => <g><path d="M-110 -20 H110 Q100 70 0 74 Q-100 70 -110 -20 Z" fill="#7A3FF2" {...S} strokeWidth={9} /><ellipse cy={-20} rx={110} ry={26} fill="#FF8A3D" {...S} strokeWidth={8} /></g>;
export const Tirei: C = ({ T }) => { const L = [<Banana key={0} />, <Skate key={1} />, <Torrada key={2} />, <Cacto key={3} />, <Tesourao key={4} />, <Sopa key={5} />, <Bigorna key={6} s={0.5} />]; const ult = Math.max(0, ...[0, 1, 2, 3, 4, 5, 6].map((i) => b(89.3 + i * 0.5)).filter((x) => x < T)); return (
  <Palco t={T} cam={{ x: kf(T, [[b(89), 480], [b(92.4), 560]]), y: 980, z: kf(T, [[b(89), 1.12], [b(92.4), 1.02]]) }}>
    <SalaJ T={T} /><Foco x={440} y={1040} r={620} o={0.42} />
    <Camada><Rolinho T={T} x={170} y={1580} s={0.8} semPisca expr="confusao" olhar={[0.9, -0.5]} p={{ cabRot: osc(T, 1.96, 6) }} /><Data x={170} y={970} t={T} txt="HOJE" letra="de rir" cor="hoje" s={0.85} />
      <Vito T={T} x={520} y={1790} s={1.12} semPisca expr="orgulho" olhar={[-0.2, 0.1]} vira={-0.2} p={{ maoD: kf2(T, [[ult, [40, 210]], [ult + 0.09, [150, 0]], [ult + 0.2, [190, -150], 'out'], [ult + 0.255, [40, 210]]]), maoE: kf2(T, [[ult, [-60, 210]], [ult + 0.2, [-160, 60], 'out'], [ult + 0.255, [-60, 210]]]), cotD: 0.6, inclina: eco(T, ult, 4, 5) * 7, sq: 1 - 0.04 * pulso(T, 0.5) }} />
      {L.map((c, i) => <Voa key={i} T={T} t0={b(89.3 + i * 0.5)} k={i % 3}>{c}</Voa>)}</Camada>
    <g transform={`translate(800 1240) rotate(7) scale(${mola(T, b(89.3), 3, 8)})`}><rect x={-160} y={-76} width={320} height={150} rx={26} fill="#4FBF67" {...S} strokeWidth={11} /><Txt y={-8} tam={48} cor="#fff">PERIGO</Txt><Txt y={50} tam={48} cor="#fff">ZERO</Txt></g><Vinheta o={0.38} />
  </Palco>); };
/** o perigo volta: banana, skate, cacto */
export const Volta: C = ({ T }) => { const a = b(92.9), c = b(94), d = b(95.2), x = kf(T, [[b(92.4), 160], [a, 330], [c, 400, 'out'], [d, 900, 'in']]), y = kf(T, [[a, 1700], [(a + c) / 2, 1330, 'out'], [c, 1650, 'in'], [d, 1650]]), r = kf(T, [[a, 0], [c, -360, 'lin'], [d, -350]]); return (
  <Palco t={T} tremor={14 * Math.max(0, eco(T, d, 6, 5), T > c ? Math.exp(-(T - c) * 9) : 0)} cam={{ x: kf(T, [[b(92.4), 380], [c, 460], [d, 700, 'in'], [b(95.9), 700]]), y: 1040, z: kf(T, [[b(92.4), 1.1], [d - 0.05, 1.04], [d + 0.12, 1.24, 'back']]) }}>
    <SalaJ T={T} /><Foco x={560} y={1100} r={640} o={0.35} />{T > c && T < d && <LinhasVel t={T} o={0.55} ang={180} />}
    <Camada><Rolinho T={T} x={160} y={1560} s={0.74} semPisca expr={[[0, 'neutro'], [a + 0.1, 'surpresa']]} olhar={[0.9, 0]} />{T < a ? <Banana x={370} y={1700} s={0.9} /> : <Banana x={mix(370, 60, ramp(T, a, a + 0.4, 'out'))} y={1700 - Math.sin(ramp(T, a, a + 0.4, 'lin') * 3.14) * 500} rot={T * 700} s={0.9} />}
      <Skate x={T < c ? 470 : x + 20} y={1722} /><Cacto x={930} y={1720} s={1.05} rot={T > d ? 22 * Math.exp(-(T - d) * 3) : 0} />
      <g transform={`rotate(${r} ${x} ${y - 330})`}><Vito T={T} x={x} y={y} s={0.94} semPisca vista={T < a ? 'lado' : 'frente'} expr={[[0, 'orgulho'], [a, 'susto'], [c, 'desespero']]} p={T < a ? { peD: [osc(T, 2.4, 70), 0, 0], peE: [osc(T, 2.4, -70), 0, 0], maoD: [60, 190] } : { maoE: [-200, -60 + osc(T, 6, 30)], maoD: [200, -60 + osc(T, 6, 30, 0.5)], peE: [-60, -30, 20], peD: [60, -30, -20], cotE: 0.2, cotD: 0.2 }} /></g>
      <Onomatopeia txt="VUPT!" x={330} y={760} t={T} t0={a + 0.03} dur={0.45} tam={130} /><Onomatopeia txt="ESPETO!" x={640} y={640} t={T} t0={d + 0.02} dur={0.5} tam={140} cor="#8ED16F" /></Camada><Vinheta o={0.4} />
  </Palco>); };
export const EmMim: C = ({ T }) => { const m = pal(21, 4), p = pal(21, 2); return (
  <Palco t={T} tremor={T > m ? 10 * Math.exp(-(T - m) * 4) : 0} cam={{ x: 540, y: kf(T, [[b(95.9), 1160], [m, 1120]]), z: kf(T, [[b(95.9), 1.26], [p, 1.14], [m - 0.04, 1.18], [m + 0.13, 1.34, 'back']]) }}>
    <SalaJ T={T} /><Tinta cor="#2A1A6A" o={0.24} /><Foco x={540} y={1160} r={560} o={0.5} />
    <Camada><Vito T={T} x={540} y={1690} s={1.18} semPisca expr={[[0, 'decepcao'], [m + 0.03, 'susto'], [m + 0.32, 'decepcao']]} olhar={T > m ? [0, -0.8] : [0, 0]} p={{ quadril: 160, peE: [-110, 0, -20], peD: [110, 0, 20], maoE: [-180, 200], maoD: [170, 60], cabRot: osc(T, 0.4, 3) }} itemD={<g transform="translate(20 -10) rotate(20) scale(.62)"><Cacto /></g>}
        chapeu={<g><g transform={`translate(0 ${kf(T, [[m - 0.12, -900], [m + 0.03, -120, 'in']])}) scale(.95)`}><g transform="translate(0 10) scale(1 -1)"><Sopa /></g>{T > m + 0.05 && <path d={`M-90 20 q-10 ${120 * ramp(T, m, m + 0.8)} -30 ${150 * ramp(T, m, m + 0.8)} q-24 -10 -10 -60 M70 20 q20 ${70 * ramp(T, m, m + 0.8)} 34 ${110 * ramp(T, m, m + 0.8)} q26 -20 0 -70`} fill="#FF8A3D" {...S} strokeWidth={6} />}</g></g>} />
      <Banana x={215} y={1720} s={0.9} rot={-10} /><Skate x={860} y={1740} rot={-14} s={0.9} />
      <Onomatopeia txt="PLOFT!" x={540} y={640} t={T} t0={m + 0.04} dur={0.7} tam={140} cor="#FF8A3D" />
      <Rolinho T={T} x={985} y={1560} s={0.66} semPisca expr="confusao" olhar={[-0.9, 0.2]} /></Camada><Vinheta o={0.46} />
  </Palco>); };
export const PossoIr: C = ({ T }) => { const a = pal(23) - 0.05, f = T > a; const h = Math.abs(osc(T, 1.96, 40)); return (
  <Palco t={T} tremor={f ? 6 * Math.exp(-(T - a) * 3) : 0} cam={{ x: f ? 480 : kf(T, [[b(99.8), 700], [a, 600]]), y: 1010, z: f ? kf(T, [[a, 1.1], [a + 0.14, 1.3, 'back'], [b(105.3), 1.34]]) : 1.08 }}>
    <SalaJ T={T} /><Camada prof={0.88}><g transform="translate(180 1300)"><rect x={-190} y={-790} width={380} height={790} rx={14} fill="#7CC3D6" {...S} strokeWidth={13} /><rect x={-120} y={-690} width={240} height={150} rx={18} fill="#fff" {...S} /><Txt y={-594} tam={58}>WC</Txt><circle cx={136} cy={-370} r={26} fill="#FFD93B" {...S} /></g></Camada><Foco x={f ? 440 : 700} y={1060} r={600} o={0.42} />{f && <Tinta cor="#F0483E" o={0.14} />}
    <Camada><Rolinho T={T} x={f ? 830 : kf(T, [[b(99.8), 900], [a, 700]])} y={1740 - (f ? 0 : h)} s={1.02} semPisca rot={f ? 4 : osc(T, 1.96, 5)} expr={[[0, 'esforco'], [a + 0.1, 'decepcao']]} olhar={[-0.9, 0]} p={{ peE: [40, 0, 0], peD: [-40, 0, 0], cabRot: osc(T, 1.96, 5) }} /><Data x={f ? 830 : kf(T, [[b(99.8), 900], [a, 700]])} y={950 - (f ? 0 : h)} t={T} txt="HOJE" letra="de rir" cor="hoje" />
      {f && <Vito T={T} x={mix(-200, 330, ramp(T, a, a + 0.14, 'back'))} y={1770} s={1.1} semPisca expr="desespero" olhar={[0.5, 0]} vira={0.15} p={{ maoE: [-215, -30], maoD: [215, -30], formaE: 'aberta', formaD: 'aberta', cotE: 0.2, cotD: 0.2, naFrente: true, cabRot: osc(T, 5, 3) }} />}
      {f && [0, 1, 2, 3].map((i) => <path key={i} d="M0 -40 Q30 8 0 26 Q-30 8 0 -40 Z" fill="#6FC9F2" {...S} transform={`translate(${[120, 700, 90, 760][i]} ${[560, 520, 880, 760][i] + osc(T, 1.4, 12, i * 0.3)}) scale(${1.3 * mola(T, pal(23, 1) + i * 0.05, 3, 8)})`} />)}</Camada><Vinheta o={0.42} />
  </Palco>); };
/** "I just stay in my room too long" */
const HORAS = ['16:20', '18:45', '20:30', '22:10', '23:40', '23:58'];
export const Trancados: C = ({ T }) => { const u = (T - b(105.3)) / b(5.4), h = HORAS[Math.min(5, Math.floor(u * 6.4))]; return (
  <Palco t={T} cam={{ x: kf(T, [[b(105.3), 330], [b(107), 420], [b(110.7), 600, 'io']]), y: kf(T, [[b(105.3), 1060], [b(110.7), 990]]), z: kf(T, [[b(105.3), 1.34], [b(107), 1.16], [b(110.7), 1.0, 'io']]) }}>
    <SalaFofa T={T} hora={h} /><Tinta cor="#1B1440" o={0.1 + u * 0.24} /><Foco x={560} y={1000} r={680} o={0.42} />
    <Camada><Rolinho T={T} x={770} y={1760} s={1.0} semPisca expr="decepcao" olhar={[osc(T, 0.49, 0.8), -0.2]} p={{ ...danca(T, 0.3, 1.3) }} /><Data x={770} y={985} t={T} txt="HOJE" letra="de rir" cor="hoje" />
      <Armado T={T} x={390} y={1780} s={1.02} semPisca expr="desconfianca" olhar={[Math.sign(osc(T, 0.98, 1)) * 0.9, 0]} p={{ ...danca(T, 0, 1.4), maoE: [-190, 60 + osc(T, 0.98, 24)], maoD: [190, 60 - osc(T, 0.98, 24)], formaE: 'punho', formaD: 'punho', cotE: 0.7, cotD: 0.7 }} /></Camada><Vinheta o={0.5} />
  </Palco>); };
export const Onze: C = ({ T }) => (
  <Palco t={T} cam={{ x: 540, y: kf(T, [[b(110.7), 720], [b(114.2), 860]]), z: kf(T, [[b(110.7), 1.34], [b(114.2), 1.12]]) }}>
    <SalaFofa T={T} relogio={false} porta={false} cortina={false} luz={0.62} /><Foco x={540} y={640} r={620} cor="#FF8A7A" o={0.55} />
    <Camada><Digital x={540} y={620} s={1.42} txt="23:59" pisca={(T / b(1)) % 1 < 0.6 ? 1 : 0.55} /><Armado T={T} x={290} y={1960} s={1.0} semPisca expr="medo" tremor={1.6} olhar={[0.4, -0.95]} p={{ maoE: [-60, 40], maoD: [60, 40], naFrente: true }} /><Rolinho T={T} x={790} y={1960} s={1.0} semPisca expr="dormindo" p={{ cabRot: 14 }} /></Camada><Vinheta o={0.6} />
  </Palco>);
/** três batidas; a tranca cai sozinha */
export const TOCS = [118.6, 119.3, 120].map(b);
export const Bateram: C = ({ T }) => { const toc = TOCS.reduce((a, t) => Math.max(a, T >= t ? Math.exp(-(T - t) * 12) : 0), 0), cai = T > b(120.5) ? T - b(120.5) : -1, ab = ramp(T, b(120.9), b(121.5), 'io'); return (
  <Palco t={T} tremor={16 * toc} cam={{ x: kf(T, [[b(114.2), 640], [pal(25, 4), 560], [pal(25, 4) + 0.3, 420, 'io'], [b(121.5), 400]]), y: 980, z: kf(T, [[b(114.2), 1.02], [pal(25, 4), 1.06], [pal(25, 4) + 0.3, 1.2, 'io'], [b(121.5), 1.3]]) }}>
    <SalaFofa T={T} hora="23:59" porta={false} luz={0.42} />
    <Camada prof={0.9}><g transform={`translate(${330 + toc * 6} 1400)`}><rect x={-190} y={-830} width={380} height={830} fill="#EAF3FF" {...S} strokeWidth={13} />{ab > 0 && <path d="M-180 0 L-480 900 H760 L180 0 Z" fill="#DDEBFF" opacity={0.5 * ab} />}<g transform={`translate(-190 0) scale(${1 - 0.86 * ab} 1)`}><rect x={0} y={-830} width={380} height={830} fill="#8A5230" {...S} strokeWidth={11} /><rect x={46} y={-776} width={288} height={310} rx={12} fill="#A9683C" {...S} /><rect x={46} y={-410} width={288} height={350} rx={12} fill="#A9683C" {...S} /><circle cx={328} cy={-440} r={28} fill="#FFD93B" {...S} /></g>
      {[[0, -620, 7], [0, -300, -9]].map(([x, y, r], i) => <g key={i} transform={`translate(${x} ${y + (cai > 0 ? cai * cai * 3800 : 0)}) rotate(${r + (cai > 0 ? cai * (i ? 200 : -240) : toc * 3)})`}><path d="M-260 0 H260" {...S} strokeWidth={66} /><path d="M-260 0 H260" stroke="#E0A060" strokeWidth={47} strokeLinecap="round" /></g>)}</g></Camada>
    <Foco x={560} y={1000} r={640} cor="#CFE0FF" o={0.3 + ab * 0.3} />
    <Camada><Armado T={T} x={690} y={1770} s={1.0} vira={-0.35} semPisca tremor={2 + toc * 2} expr={[[0, 'medo'], [TOCS[0], 'susto'], [b(120.6), 'desespero']]} olhar={[-0.95, -0.2]} p={{ maoE: [-60, 40], maoD: [60, 40], naFrente: true, sq: 1 - toc * 0.06 }} /><Rolinho T={T} x={930} y={1720} s={0.86} semPisca expr={[[0, 'dormindo'], [TOCS[0], 'neutro']]} olhar={[-0.9, 0]} p={{ cabRot: T < TOCS[0] ? 12 : 0 }} />
      {TOCS.map((t, i) => <Onomatopeia key={i} txt="TOC" x={[250, 470, 300][i]} y={[520, 600, 760][i]} t={T} t0={t + 0.01} dur={0.55} tam={150} rot={[-10, 9, -5][i]} cor="#fff" />)}</Camada><Vinheta o={0.62} />
  </Palco>); };
/** a Morte na porta */
const Porta: React.FC<{ T: number; luz?: number }> = ({ T, luz = 0.4 }) => <><SalaFofa T={T} hora="23:59" porta={false} cortina={false} relogio={false} luz={luz} /><Camada prof={0.92}><rect x={230} y={250} width={620} height={1140} fill="#CFE0FF" {...S} strokeWidth={16} /><rect x={262} y={282} width={556} height={1108} fill="#EAF3FF" />{[0, 1, 2, 3, 4].map((i) => <ellipse key={i} cx={330 + i * 105 + osc(T, 0.2, 40, i * 0.2)} cy={1360 + osc(T, 0.3, 12, i * 0.3)} rx={150} ry={62} fill="#fff" opacity={0.9} />)}</Camada></>;
export const BoaNoite: C = ({ T }) => (
  <Palco t={T} cam={{ x: 540, y: kf(T, [[b(121.5), 1120], [b(124.7), 1000]]), z: kf(T, [[b(121.5), 1.0], [b(124.7), 1.16]]) }}>
    <Porta T={T} /><Foco x={540} y={820} r={620} cor="#DDE9FF" o={0.6} />
    <Camada><Morte T={T} x={540} y={1560 + osc(T, 0.35, 8)} s={1.08} semPisca expr="neutro" olhar={[0, 0.1]} p={{ maoD: [250, 120], maoE: [-160, 200], cotE: 0.6 }} itemD={<Foice s={0.95} />} /></Camada><Vinheta o={0.66} />
  </Palco>);
export const LevaEu: C = ({ T }) => { const v = pal(27), q = ramp(T, v - 0.2, v + 0.12, 'out'); return (
  <Palco t={T} tremor={T > v ? 11 * Math.exp(-(T - v) * 3) : 0} cam={{ x: 560, y: 1010, z: kf(T, [[b(124.7), 1.02], [v - 0.1, 1.06], [v + 0.16, 1.24, 'back'], [b(128.2), 1.3]]) }}>
    <SalaFofa T={T} hora="23:59" porta={false} luz={0.3} />{T > v && <LinhasVel t={T} o={0.4} />}<Foco x={480} y={1000} r={620} o={0.48} />
    <Camada><Rolinho T={T} x={770} y={1720} s={0.96} semPisca expr={[[0, 'confusao'], [v + 0.2, 'surpresa']]} olhar={[-0.8, 0]} /><Data x={770} y={980} t={T} txt="HOJE" letra="de rir" cor="hoje" />
      <Armado T={T} x={mix(980, 430, q)} y={1790 - Math.sin(q * 3.14) * 260} s={1.12} semPisca expr="desespero" olhar={[-0.2, 0]} rot={mix(-14, 0, q)} murcha={0} p={{ maoE: [-215, -70], maoD: [215, -70], formaE: 'aberta', formaD: 'aberta', cotE: 0.2, cotD: 0.2, naFrente: true, cabRot: osc(T, 6, 2), peE: [-40, 0, 0], peD: [40, 0, 0] }} /></Camada><Vinheta o={0.5} />
  </Palco>); };
export const Domino: C = ({ T }) => { const v = pal(28, 6), e = pal(28, 3); return (
  <Palco t={T} cam={{ x: kf(T, [[b(128.2), 620], [e, 560], [v + 0.1, 500, 'out']]), y: 1000, z: kf(T, [[b(128.2), 1.04], [v - 0.1, 1.08], [v + 0.12, 1.22, 'back'], [b(134.2), 1.24]]) }}>
    <Porta T={T} luz={0.24} /><Foco x={450} y={900} r={620} cor="#DDE9FF" o={0.5} />
    <Camada><Armado T={T} x={930} y={1800} s={0.92} vira={-0.35} semPisca expr={[[0, 'medo'], [v, 'confusao']]} olhar={[-0.95, -0.2]} p={{ maoE: T < v ? [-190, -40] : [-150, 150], maoD: T < v ? [190, -40] : [150, 150], formaE: 'aberta', formaD: 'aberta', cotE: 0.3, cotD: 0.3 }} />
      <Morte T={T} x={420} y={1600 + osc(T, 0.35, 7)} s={1.1} semPisca vira={0.2} expr={[[0, 'susto'], [pal(28, 2) + 0.2, 'desconfianca'], [v, 'orgulho']]} olhar={T < e ? [0.9, 0.5] : [0.2, 0.1]} p={{ maoE: [-240, 130], maoD: kf2(T, [[v - 0.2, [170, 210]], [v + 0.1, [250, 110], 'back']]), cabX: T < e ? kf(T, [[b(128.2), 0], [b(128.7), -22, 'out']]) : 0 }} itemE={<Foice s={0.9} />} itemD={<CaixaDomino y={-30} s={1.12} />} /></Camada><Vinheta o={0.5} />
  </Palco>); };
export const DataDele: C = ({ T }) => { const v = pal(29, 5); return (
  <Palco t={T} tremor={T > v ? 7 * Math.exp(-(T - v) * 3) : 0} cam={{ x: 560, y: kf(T, [[b(134.2), 1010], [v, 980], [v + 0.14, 900, 'out']]), z: kf(T, [[b(134.2), 1.1], [v - 0.04, 1.14], [v + 0.14, 1.28, 'back'], [b(137.8), 1.32]]) }}>
    <SalaFofa T={T} hora="23:59" porta={false} relogio={false} luz={0.2} /><Foco x={700} y={860} r={600} o={0.5} />
    <Camada><Rolinho T={T} x={730} y={1740} s={1.04} semPisca expr="confusao" olhar={[T > v ? 0 : -0.8, T > v ? -0.95 : 0]} /><Data x={730} y={935} t={T} txt="HOJE" letra="de rir" cor="hoje" s={1.3 + 0.2 * (T > v ? Math.exp(-(T - v) * 3) : 0)} rot={T > v ? eco(T, v, 4, 4) * 9 : 0} />
      <Armado T={T} x={330} y={1790} s={1.06} vira={0.2} semPisca expr="desespero" olhar={[0.5, 0]} p={{ maoD: [190, T > v - 0.1 ? -170 + osc(T, 9, 8) : -100], formaD: 'aponta', rotD: -48, cotD: 0.3, maoE: [-180, 30], formaE: 'aberta', naFrente: true, cabRot: osc(T, 5, 3) }} /></Camada><Vinheta o={0.48} />
  </Palco>); };
/** silêncio: "Você leu a letra MIÚDA?" */
export const NaoEhMeu: C = ({ T }) => { const l = pal(31), v = pal(31, 4); return (
  <Palco t={T} cam={{ x: 540, y: kf(T, [[b(137.8), 960], [v, 900]]), z: kf(T, [[b(137.8), 1.22], [l, 1.26], [v, 1.2], [b(145.7), 1.22]]) }}>
    <Porta T={T} luz={0.3} /><Foco x={540} y={840} r={600} cor="#DDE9FF" o={0.55} />
    <Camada><Morte T={T} x={540} y={1620 + osc(T, 0.35, 6)} s={1.14} semPisca expr={[[0, 'neutro'], [l, 'desconfianca'], [v + 0.2, 'orgulho']]} olhar={T < l ? [0.8, -0.3] : [0, 0]} p={{ cabRot: T > l ? 7 : -3, maoE: [-250, 150], maoD: kf2(T, [[v - 0.35, [150, 230]], [v - 0.05, [246, 70], 'back']]) }} itemE={<g transform="translate(0 0)"><CaixaDomino s={0.9} y={-20} /></g>} itemD={T > v - 0.35 ? <Lupa r={82} y={-170} /> : undefined} /></Camada><Vinheta o={0.62} />
  </Palco>); };
export { Poof, fim };
