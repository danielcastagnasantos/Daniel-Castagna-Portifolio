import React from 'react';
import { Camada, Palco } from '../../../camera/Camera';
import { caminhada, clamp, E, eco, kf, kf2, mix, mola, osc, ramp, rand } from '../../../animations/anim';
import { COR } from '../../../config/tema';
import { CLI1, CLI2, CLI3, CLI4, GARCOM, GARCOM2, GERENTE, LEO, MAE, PAI, SEG1, SEG2 } from '../../../config/personagens';
import { Personagem, poseAndar } from '../../../characters/Personagem';
import { Orelha } from '../../../characters/Orelha';
import { Salao } from '../../../environments/Churrascaria';
import { Bolha, Etiqueta, Foco, LinhasVel, Onomatopeia, Particulas, Poeira, Poof, Raios, Tinta, Vinheta } from '../../../effects/Efeitos';
import { Costela, Linguica, Picanha, Prato } from '../../../props/Comida';
import { Solto } from '../../EP01/cenas/bloco1';
import { boca } from '../voz';
import { C, Ladrao, Mancha, MesaCom, Rastro, S, VULTO } from './comum';

const correr = (f: number, tronco: number) => { const c = caminhada(f, 170, 110); return poseAndar(c, tronco, 1.5); };
const Corredor: React.FC<{ d: any; T: number; x: number; y: number; s: number; k: number; expr: any; flip?: boolean; pega?: boolean; grito?: boolean }> = ({ d, T, x, y, s, k, expr, flip, pega, grito }) => { const f = T * 2.5 + k; const p = correr(f, d.tronco); return <Personagem d={d} t={T} x={x} y={y - Math.abs(Math.sin(f * Math.PI * 2)) * 30 * s} s={s} flip={flip} vista="lado" vira={0.4} expr={expr} fala={grito ? Math.max(0, osc(T, 3, 1, k)) : 0} p={{ ...p, inclina: 16, cabRot: -10 + Math.sin(f * 12) * 3, ...(pega ? { maoE: [180 + osc(T, 3, 20), -20], maoD: [210 + osc(T, 3, 20, 0.5), 10], formaE: 'aberta', formaD: 'aberta' } : {}) }} />; };
/** Prato girando no ar em arco: sai em t0 */
const PratoVoa: React.FC<{ T: number; t0: number; x: number; y: number; vx: number; vy: number; s?: number; com?: any }> = ({ T, t0, x, y, vx, vy, s = 1, com = 'nada' }) => { const u = T - t0; if (u < 0 || u > 1.6) return null; return <g transform={`translate(${x + vx * u} ${y - vy * u + 1500 * u * u}) rotate(${Math.sin(u * 9) * 40}) scale(${s} ${s * (0.4 + Math.abs(Math.cos(u * 14)) * 2.4)})`}><Prato com={com} /></g>; };

/** 55,14 – 56,52 · patas girando no lugar antes de disparar */
export const Arranca: C = ({ T }) => {
  const gira = ramp(T, 55.36, 55.5), sai = ramp(T, 55.98, 56.3, 'in'); const x = 430 - ramp(T, 55.42, 55.95, 'io') * 90 + sai * 1500;
  return (
    <Palco t={T} cam={{ x: kf(T, [[55, 560], [55.95, 510], [56.2, 640, 'in'], [56.5, 700]]), y: 1390, z: kf(T, [[55, 1.36], [55.95, 1.48, 'lin'], [56.2, 1.2, 'out']]) }} tremor={gira * 5}>
      <Camada prof={0.85}><Salao t={T} grelhas={[1000]} /></Camada>
      <Camada>
        <MesaCom x={970} y={1470} s={0.72} d={CLI1} t={T} expr={T > 56.05 ? 'susto' : 'confusao'} olhar={[-0.9, 0.8]} sobe={ramp(T, 56.05, 56.16, 'back')} bracos={T > 56.05} pulo={T > 56.08 ? Math.abs(eco(T, 56.08, 2, 2)) : 0} />
        <LinhasVel t={T} ang={0} o={sai * 0.9} />
        {gira > 0 && sai < 1 && [0, 1, 2, 3, 4].map((i) => { const p = (T * 3 + i / 5) % 1; return <g key={i} opacity={(1 - p) * gira * (1 - sai)}><circle cx={x - 170 - p * 220} cy={1660 - p * 90 + i * 8} r={26 + p * 50} fill="#F1DCC0" {...S} strokeWidth={5} /></g>; })}
        <Ladrao t={T} x={x} y={1690} s={0.98} corpo={1} fase={gira > 0 ? T * 6 : undefined} galope={gira} costela={1.2} sq={1 - ramp(T, 55.42, 55.9) * 0.1 + sai * 0.05} rot={sai > 0 ? -4 : 4 * gira} vira={T < 55.4 ? 0.1 : 0.82} olhar={T < 55.4 ? [0, 0] : [0.9, 0]} expr={[[0, 'panico'], [55.42, 'foco']]} />
        <Poof x={440} y={1600} p={ramp(T, 56.02, 56.6)} s={1.7} cor="#F6E6CF" />
      </Camada>
      <Onomatopeia txt="VRUUUM!" x={420} y={480} t={T} t0={56.0} dur={0.5} tam={150} />
      <Vinheta o={0.34} />
    </Palco>
  );
};
/** 56,52 – 57,92 · travelling rente ao chão: pés para cima, pratos girando, garçons mergulham */
export const Travelling: C = ({ T }) => {
  const u = T - 56.4; const x = u * 1560 - 300; const f = u * 4.2;
  const ms: [number, any, string][] = [[180, CLI1, '#F0483E'], [820, CLI2, '#3FA36B'], [1460, CLI3, '#F0483E'], [2060, CLI4, '#3FA36B']];
  const pulo = (cx: number) => { const q = (x - cx) / 260; return q > -1 && q < 1 ? 230 * (1 - q * q) : 0; };
  return (
    <Palco t={T} cam={{ x: x + 190 - 130 * ramp(T, 57.5, 57.9), y: 1350, z: 1.12, rot: osc(T, 1.1, 1.4) }} tremor={4}>
      <Camada prof={0.8}><Salao t={T} grelhas={[300, 1700]} /></Camada>
      <Camada>
        {ms.map(([mx, d, c], i) => { const q = x - (mx - 260); const v = clamp(q / 130) * (1 - clamp((q - 900) / 200)); return <MesaCom key={i} x={mx} y={1500} s={0.8} d={d} t={T} toalha={c} expr={v > 0.4 ? 'susto' : 'feliz'} sobe={E.back(v)} bracos={v > 0.4} pulo={v * Math.abs(osc(T, 2.4, 1, i * 0.2))} giro={osc(T, 3, 16 * v)} olhar={[clamp((x - mx) / 300, -1, 1), 0.8]} />; })}
        {ms.map(([mx], i) => <PratoVoa key={i} T={T} t0={56.4 + (mx - 120 + 300) / 1560} x={mx - 40} y={1200} vx={(i % 2 ? -1 : 1) * 190} vy={1050} s={0.9} com={i % 2 ? 'arroz' : 'carne'} />)}
        {/* garçom mergulha e passa por cima */}
        {(() => { const k = T - 56.98; if (k < -0.35 || k > 1) return null; const px = 1010 - k * 420, py = 1290 - Math.sin(clamp((k + 0.35) / 0.75) * Math.PI) * 190 + (k > 0.4 ? 330 : 0) * clamp((k - 0.2) * 5); return <Solto d={GARCOM} t={T} cx={px} cy={Math.min(1610, py)} s={0.8} giro={-82} vista="lado" vira={0.4} flip={false} expr="desespero" p={{ maoE: [90, -220], maoD: [40, -240], formaE: 'aberta', formaD: 'aberta', peE: [-20, 20, 30], peD: [20, -10, 30] }} />; })()}
        <Rastro a={[-300, 1716]} b={[2300, 1716]} n={34} p={(x + 300) / 2600} s={0.7} />
        <Ladrao t={T} x={x} y={1690} s={0.86} fase={f} corpo={0.55} pulo={pulo(1010)} rot={pulo(1010) ? (x - 1010) * 0.05 : 0} costela={1.2} expr="feliz" />
        {[0, 1, 2].map((i) => { const p = (T * 3.4 + i / 3) % 1; return <circle key={i} cx={x - 180 - p * 260} cy={1680 - p * 60} r={16 + p * 36} fill="#F6E6CF" {...S} strokeWidth={4} opacity={1 - p} />; })}
        <Corredor d={GARCOM2} T={T} x={x - 640} y={1700} s={0.88} k={0.2} expr="furia" pega />
      </Camada>
      <LinhasVel t={T} ang={0} o={0.55} />
      <Vinheta o={0.34} />
    </Palco>
  );
};
/** 57,92 – 59,88 · fica invisível, todo orgulhoso */
export const ModoInvisivel: C = ({ T }) => {
  const v = kf(T, [[58.72, 1], [58.8, 0.1], [58.88, 0.8], [58.98, VULTO, 'out']]);
  return (
    <Palco t={T} cam={{ x: 620, y: 1390, z: kf(T, [[57.8, 1.5], [58.7, 1.62, 'lin'], [59.0, 1.36, 'back'], [59.9, 1.42, 'lin']]) }}>
      <Camada prof={0.85}><Salao t={T} grelhas={[1200]} /></Camada>
      <Camada>
        <g transform="translate(180 1720)"><path d="M-130 0 L-100 -240 H100 L130 0 Z" fill="#D9674E" {...S} strokeWidth={9} /><path d="M0 -230 C-30 -420 -190 -500 -260 -430 C-220 -300 -90 -260 0 -230 C-20 -500 40 -660 130 -680 C190 -540 90 -360 0 -230 C80 -400 220 -470 300 -390 C260 -280 110 -230 0 -230" fill="#4FBF67" {...S} strokeWidth={9} /></g>
        <Ladrao t={T} x={560} y={1690} s={1.12} corpo={v} fase={undefined} galope={0} costela={1.05} vira={0.35} rabo={2} olhar={kf2(T, [[57.9, [-0.9, 0]], [58.25, [-0.9, 0]], [58.35, [0.9, 0]], [58.62, [0.2, 0]], [59.1, [0, 0]]])} expr={[[0, 'desconfiado'], [58.6, 'foco'], [59.0, 'sapeca']]} sq={1 + eco(T, 58.75, 4, 6) * 0.08} />
        <Poof x={620} y={1420} p={ramp(T, 58.72, 59.3)} s={1.9} cor="#E9F6FF" />
      </Camada>
      <Etiqueta txt="MODO INVISÍVEL" x={540} y={320} t={T} t0={58.95} tam={88} rot={-4} cor={COR.ciano} />
      <Vinheta o={0.4} />
    </Palco>
  );
};
/** 59,88 – 61,46 · todos olham a costela flutuando. Silêncio. Ela anda dois passos; as cabeças vão junto */
export const ACostelaNao: C = ({ T }) => {
  const x = kf(T, [[59.8, 400], [60.55, 400], [60.8, 560, 'io'], [60.98, 560], [61.2, 420, 'io']]); const o = clamp((x - 480) / 90, -1, 1);
  const G: [any, number, number, number][] = [[GARCOM, 90, 1520, 0.74], [GERENTE, 330, 1450, 0.7], [GARCOM2, 760, 1450, 0.72], [SEG1, 1000, 1530, 0.74]];
  return (
    <Palco t={T} cam={{ x: 540, y: kf(T, [[59.8, 1200], [61.5, 1280]]), z: kf(T, [[59.8, 0.98], [60.4, 1.0, 'lin'], [61.46, 1.16, 'lin']]) }}>
      <Camada prof={0.85}><Salao t={T} grelhas={[540]} /></Camada>
      <Camada>
        {G.map(([d, gx, gy, s], i) => <Personagem key={i} d={d} t={T} x={gx} y={gy} s={s} vira={clamp((x + 130 - gx) / 400, -0.7, 0.7)} expr={i === 1 ? 'furia' : 'desconfianca'} olhar={[clamp((x + 100 - gx) / 300, -1, 1), 0.75]} p={{ maoE: [-90, i % 2 ? 60 : 180], maoD: [90, i % 2 ? 60 : 180], formaE: 'punho', formaD: 'punho', inclina: clamp((x + 100 - gx) / 60, -7, 7) }} />)}
        <Foco x={x + 170} y={1430} r={460} cor="#FFF3C0" o={0.95} />
        <Orelha t={T} x={x} y={1716} s={1.0} vista="lado" corpo={VULTO * 0.8} fase={Math.abs(o) < 0.95 && T > 60.5 ? T * 2 : undefined} vira={0.4} olhar={[0, 0]} expr={[[0, 'panico'], [60.5, 'inocente']]} item={<Costela s={1.2} rot={180 + osc(T, 6, 1.4)} />} />
      </Camada>
      <Tinta cor="#24103E" o={0.26} />
      <Etiqueta txt="COSTELA: VISÍVEL" x={540} y={320} t={T} t0={60.5} tam={80} rot={3} cor={COR.vermelho} corTxt="#fff" />
      <Vinheta o={0.6} />
    </Palco>
  );
};
/** 61,46 – 63,08 · apito; seguranças disparam; um pisa no vinagrete e voa */
export const Segurancas: C = ({ T }) => {
  const p1 = T < 62.32; const esc = ramp(T, 62.62, 63.1, 'lin'); const u = T - 62.32;
  if (p1) { const ap = ramp(T, 61.6, 61.72, 'back'); return (
    <Palco t={T} cam={{ x: 540, y: 930, z: kf(T, [[61.4, 1.2], [61.7, 1.42, 'back'], [62.3, 1.52, 'lin']]) }} tremor={ap * 6}>
      <Camada><Raios t={T} c1="#F0483E" c2="#FF9A4A" n={20} cx={540} cy={860} vel={0.3} /></Camada>
      <Camada>
        <Personagem d={GERENTE} t={T} x={540} y={1530} s={1.02} semPisca expr="furia" fala={0.12} p={{ maoD: [mix(110, 26, ap), mix(160, -14, ap)], cotD: -1, formaD: 'punho', maoE: [-220, -20 + osc(T, 5, 10)], formaE: 'aponta', naFrente: true, cabRot: osc(T, 11, 3 * ap), sq: 1 + ap * 0.05 }} />
        <g transform={`translate(${552} ${1046}) rotate(${osc(T, 13, 5)})`} opacity={ap}><path d="M-10 -20 H60 V0 H40 A28 28 0 1 1 -10 0 Z" fill={COR.amareloForte} {...S} /></g>
        {[0, 1, 2].map((i) => { const p = (T * 2.6 + i / 3) % 1; return <g key={i} opacity={(1 - p) * ap}>{[-1, 1].map((l) => <path key={l} d={`M${540 + l * (170 + p * 260)} ${860 - 70 - p * 60} q${l * 50} ${70 + p * 60} 0 ${140 + p * 120}`} fill="none" stroke="#fff" strokeWidth={16} strokeLinecap="round" />)}</g>; })}
      </Camada>
      <Onomatopeia txt="PRIIIII!" x={540} y={330} t={T} t0={61.66} dur={0.66} tam={170} cor="#fff" />
      <Vinheta o={0.36} />
    </Palco>); }
  const gx = 260 + u * 900;
  return (
    <Palco t={T} cam={{ x: 540 + u * 330, y: 1250, z: 1.04 }} tremor={T > 62.98 ? 14 * Math.exp(-9 * (T - 62.98)) : 3}>
      <Camada prof={0.85}><Salao t={T} grelhas={[1250]} /></Camada>
      <Camada>
        <MesaCom x={940} y={1440} s={0.7} d={CLI3} t={T} expr="susto" sobe={1} bracos pulo={Math.abs(osc(T, 2, 0.7))} />
        <Mancha x={620} y={1706} s={1.2} />
        <Ladrao t={T} x={560 + u * 1500} y={1700} s={0.86} fase={T * 4} corpo={VULTO} costela={1.2} expr="feliz" />
        <Corredor d={SEG2} T={T} x={-80 + u * 820} y={1690} s={0.92} k={0.4} expr="esforco" pega />
        {esc <= 0 ? <Corredor d={SEG1} T={T} x={gx} y={1690} s={0.92} k={0} expr="furia" pega /> : <Solto d={SEG1} t={T} cx={530 + esc * 210} cy={1330 - Math.sin(esc * Math.PI * 0.9) * 260 + esc * esc * 180} s={0.92} giro={-esc * 104} vista="lado" vira={0.4} expr="desespero" p={{ maoE: [-190, -130 + osc(T, 6, 40)], maoD: [190, -130 - osc(T, 6, 40)], formaE: 'aberta', formaD: 'aberta', peE: [120, -90, -40], peD: [150, -30, -30] }} />}
        {esc > 0 && Array.from({ length: 9 }, (_, i) => <circle key={i} cx={620 + (rand(i) - 0.5) * 700 * esc} cy={1690 - Math.sin(clamp(esc * 1.3) * Math.PI) * (90 + rand(i + 3) * 260)} r={9 + rand(i + 5) * 14} fill={i % 3 ? '#E8523C' : '#5FBF5A'} {...S} strokeWidth={4} />)}
      </Camada>
      <LinhasVel t={T} ang={0} o={0.4} />
      <Onomatopeia txt="ESCORREGA!" x={540} y={430} t={T} t0={62.66} dur={0.44} tam={124} rot={6} />
      <Vinheta o={0.32} />
    </Palco>
  );
};
/** 63,08 – 65,42 · pai decola; entra na bolha do Léo; perde o poder; parede; escorre */
export const PaiVoando: C = ({ T }) => {
  const imp = 64.42; const voa = T < imp; const u = T - 63.08;
  const x = kf(T, [[63.0, -160], [63.3, 60, 'out'], [64.05, 560, 'lin'], [imp, 860, 'in']]), y = kf(T, [[63.0, 1290], [63.35, 980, 'out'], [64.0, 900], [imp, 880]]);
  const falha = ramp(T, 64.06, 64.16); const desce = kf(T, [[64.75, 0], [65.45, 250, 'in']]);
  const am = T >= imp ? 1 - 0.42 * Math.exp(-7 * (T - imp)) * Math.cos((T - imp) * 26) - 0.18 : 1;
  return (
    <Palco t={T} cam={{ x: kf(T, [[63, 330], [64.0, 540, 'io'], [64.36, 640], [64.5, 700, 'back'], [65.4, 700]]), y: kf(T, [[63, 1040], [64.4, 980], [65.4, 1030]]), z: kf(T, [[63, 1.05], [64.3, 1.1], [64.46, 1.36, 'back'], [65.4, 1.44, 'lin']]) }} tremor={voa ? 3 : 24 * Math.exp(-6 * (T - imp))}>
      <Camada prof={0.9}><Salao t={T} grelhas={[-200]} /><rect x={940} y={-500} width={900} height={1760} fill="#A65A36" {...S} strokeWidth={12} />{Array.from({ length: 22 }, (_, r) => <path key={r} d={`M946 ${-480 + r * 80} H1840`} stroke="#7E4024" strokeWidth={8} />)}</Camada>
      <Camada>
        <MesaCom x={250} y={1500} s={0.74} d={CLI4} t={T} expr="surpresa" sobe={0.6} olhar={[clamp((x - 250) / 300, -1, 1), -0.8]} />
        <Ladrao t={T} x={u * 760 - 100} y={1710} s={0.8} fase={T * 4} corpo={VULTO} expr="feliz" costela={1.2} />
        {!voa && <g opacity={1 - ramp(T, 65.2, 65.4)}>{[[0, -300, -40, -190], [60, 10, 150, -40], [20, 260, 120, 340], [90, -190, 190, -270], [100, 160, 210, 190]].map(([a, b, c2, d2], i) => <path key={i} d={`M${950 + a} ${900 + b} l${(c2 - a) * 0.5} ${(d2 - b) * 0.4 + 16} l${(c2 - a) * 0.5} ${(d2 - b) * 0.6 - 16}`} fill="none" stroke={COR.linha} strokeWidth={11} strokeLinecap="round" />)}</g>}
        <Bolha x={690} y={1230} r={360} t={T} o={0.5 * ramp(T, 63.9, 64.1) * (1 - ramp(T, 64.5, 64.9))} />
        <Personagem d={LEO} t={T} x={670} y={1690} s={0.72} vira={T < imp ? -0.4 : 0.6} expr={[[0, 'surpresa'], [63.95, 'medo'], [imp, 'vergonha']]} olhar={[clamp((x - 670) / 240, -1, 1), -0.7]} p={{ maoE: [-70, -90], maoD: [70, -90], cotE: -1, cotD: -1, naFrente: true, formaE: 'aberta', formaD: 'aberta', quadril: T > 63.9 && T < 64.7 ? 40 : 0 }} />
        {voa ? <><LinhasVel t={T} ang={0} o={0.5} n={14} /><Solto d={PAI} t={T} cx={x} cy={y + falha * osc(T, 7, 16)} s={0.86} giro={mix(74, 88, falha) + falha * osc(T, 6, 12)} vista="lado" vira={0.5} semPisca expr={[[0, 'orgulho'], [64.04, 'desespero']]} p={{ cabRot: -52, maoD: falha ? [60 + osc(T, 8, 60), -200] : [16, -240], maoE: falha ? [160, -120 + osc(T, 8, 60, 0.5)] : [-70, 210], atrasD: true, formaD: falha ? 'aberta' : 'punho', formaE: falha ? 'aberta' : 'relax', peE: [-8, 18, 20], peD: [8, -14, 24] }} /></>
          : <g transform={`translate(950 ${880 + desce}) scale(${am * 0.7} ${1.06 + (1 - am) * 0.2})`}><Solto d={PAI} t={T} cx={-92} cy={0} s={0.86} giro={-4} vista="lado" vira={0.7} semPisca expr={[[0, 'desespero'], [64.7, 'vergonha']]} p={{ maoE: [150, -200], maoD: [170, 60], formaE: 'aberta', formaD: 'aberta', peE: [60, -80, -30], peD: [90, 20, -20], cabRot: 8 }} /></g>}
        <Poeira x={930} y={1000} p={ramp(T, imp, imp + 0.7)} s={2} cor="#E9C9A6" />
        {!voa && [0, 1, 2, 3].map((i) => { const a = T * 4 + i * 1.57; return <path key={i} d="M0 -22 L6 -6 L22 0 L6 6 L0 22 L-6 6 L-22 0 L-6 -6 Z" transform={`translate(${830 + Math.cos(a) * 130} ${600 + desce + Math.sin(a) * 34})`} fill={COR.amareloForte} {...S} strokeWidth={5} opacity={ramp(T, 64.6, 64.8)} />; })}
      </Camada>
      <Onomatopeia txt="PÁÁÁ!" x={400} y={430} t={T} t0={imp} dur={0.6} tam={176} cor="#fff" />
      <Vinheta o={0.36} />
    </Palco>
  );
};
/** 65,42 – 67,36 · mãe tenta ler a mente */
export const MaeTenta: C = ({ T }) => (
  <Palco t={T} cam={{ x: kf(T, [[65.3, 540], [66.6, 520], [67.1, 470, 'io'], [67.36, 440, 'in']]), y: kf(T, [[65.3, 950], [66.6, 930], [67.1, 900], [67.36, 850]]), z: kf(T, [[65.3, 1.16], [66.6, 1.28, 'lin'], [67.1, 1.6, 'io'], [67.38, 3.4, 'in']]) }}>
    <Camada prof={0.85}><Salao t={T} grelhas={[1100]} /></Camada><Tinta cor="#3A1560" o={0.34} />
    <Camada>
      <Foco x={440} y={760} r={560} cor="#FF9AD0" o={0.55} />
      <Personagem d={MAE} t={T} x={440} y={1620} s={0.98} semPisca vira={0.35} olhar={[0.7, 0.3]} expr={[[0, 'foco'], [66.3, 'esforco'], [66.95, 'surpresa']]} p={{ maoE: [-196, -130], maoD: [196, -130], formaE: 'aponta', formaD: 'aponta', rotE: -20, rotD: 200, cotE: -1, cotD: -1, naFrente: true, cabRot: osc(T, 8, 1.4), inclina: 5 }} />
      {[0, 1, 2, 3].map((i) => { const p = (T * 1.6 + i / 4) % 1; return <path key={i} d={`M${600 + p * 280} ${780 + p * 460} q34 30 0 ${70 + p * 30}`} fill="none" stroke="#FF8FC4" strokeWidth={17} strokeLinecap="round" opacity={Math.sin(p * Math.PI)} transform={`rotate(-24 ${600 + p * 280} ${780 + p * 460})`} />; })}
      <Ladrao t={T} x={790} y={1640} s={0.74} galope={0} fase={undefined} corpo={VULTO} vira={0} costela={1} expr="guloso" />
      <g transform="translate(860 1640)"><path d="M-240 -330 H240 L270 -220 Q0 -180 -270 -220 Z" fill="#F0483E" {...S} strokeWidth={9} /><ellipse cy={-332} rx={246} ry={26} fill="#fff" {...S} /></g>
    </Camada>
    <Vinheta o={0.56} cor="#1E0838" />
  </Palco>
);
const Galaxia: React.FC<{ T: number; k?: number }> = ({ T, k = 1 }) => <g><rect x={-900} y={-900} width={2900} height={3800} fill="#2A0D4A" /><Foco x={300} y={500} r={760} cor="#B03A9E" o={0.6} /><Foco x={860} y={1300} r={820} cor="#F0483E" o={0.5} /><Foco x={540} y={900} r={500} cor="#FFB04A" o={0.4 * k} />{Array.from({ length: 90 }, (_, i) => <circle key={i} cx={-500 + rand(i) * 2100} cy={-400 + rand(i + 50) * 2800} r={2 + rand(i + 9) * 6} fill={i % 5 ? '#FFF6D5' : '#FFB4A0'} opacity={0.5 + osc(T, 0.5 + rand(i), 0.4, rand(i + 2))} />)}</g>;
/** Planeta de carne com anel */
const Planeta: React.FC<{ x: number; y: number; s: number; T: number }> = ({ x, y, s, T }) => <g transform={`translate(${x} ${y}) scale(${s}) rotate(${osc(T, 0.12, 6) - 14})`}><path d="M-250 0 A250 60 0 0 1 250 0" fill="none" stroke={COR.linha} strokeWidth={46} /><path d="M-250 0 A250 60 0 0 1 250 0" fill="none" stroke="#FFE3AE" strokeWidth={30} /><circle r={160} fill="#A9402B" {...S} strokeWidth={10} /><path d="M-150 -50 Q0 -110 150 -50 M-158 20 Q0 -40 158 20 M-130 90 Q0 40 130 90" fill="none" stroke="#E27A55" strokeWidth={18} strokeLinecap="round" /><path d="M-160 0 A160 160 0 0 1 60 -148 A190 190 0 0 0 -160 0" fill="#FFE3AE" opacity={0.9} /><path d="M-250 0 A250 60 0 0 0 250 0" fill="none" stroke={COR.linha} strokeWidth={46} strokeLinecap="round" /><path d="M-250 0 A250 60 0 0 0 250 0" fill="none" stroke="#FFE3AE" strokeWidth={30} strokeLinecap="round" /></g>;
const Trono: React.FC = () => <g><path d="M-300 0 C-340 -500 -280 -800 0 -900 C280 -800 340 -500 300 0 Z" fill="#A4452B" {...S} strokeWidth={11} /><path d="M-240 -40 C-270 -460 -220 -720 0 -810 C220 -720 270 -460 240 -40 Z" fill="#C9502F" {...S} strokeWidth={6} />{[-240, -150, -50, 50, 150, 240].map((x, i) => <g key={i} transform={`translate(${x} ${-820 + Math.abs(x) * 0.62}) rotate(${x * 0.16})`}><path d="M0 40 V-90" stroke={COR.linha} strokeWidth={50} strokeLinecap="round" /><path d="M0 40 V-90" stroke="#FFF3D9" strokeWidth={34} strokeLinecap="round" /></g>)}{[-1, 1].map((l) => <g key={l} transform={`translate(${l * 330} -170)`}><Linguica s={2.0} rot={90} /><Picanha y={-150} s={1.1} /></g>)}<path d="M-380 0 H380 L420 110 H-420 Z" fill="#D9713F" {...S} strokeWidth={10} /><path d="M-420 110 H420 L460 220 H-460 Z" fill="#A4452B" {...S} strokeWidth={10} />{[-3, -2, -1, 0, 1, 2, 3].map((i) => <Picanha key={i} x={i * 120} y={60} s={0.6} />)}</g>;
/** 67,36 – 75,06 · dentro da cabeça do Orelha: um universo de picanha, em quatro degraus */
export const MenteDoOrelha: C = ({ T }) => {
  const P = [69.85, 71.44, 72.52, 73.86]; const k = P.filter((p) => T >= p - 0.02).length; const fala = boca(T, 69.8, 74.7);
  const ent = ramp(T, 67.36, 68.0, 'out');
  const fase = T < 69.6 ? 0 : T < 71.38 ? 1 : T < 72.46 ? 2 : T < 73.78 ? 3 : 4;
  const bate = P.reduce((a, p) => a + (T > p ? Math.exp(-7 * (T - p)) : 0), 0);
  const cam = fase === 0 ? { x: 540, y: 960, z: kf(T, [[67.36, 0.72], [68.2, 0.95, 'out'], [69.6, 1.1, 'lin']]), rot: kf(T, [[67.36, -16], [68.4, 0, 'out'], [69.6, 4]]) }
    : fase === 1 ? { x: 540, y: kf(T, [[69.6, 1080], [71.4, 1000]]), z: kf(T, [[69.6, 0.9], [71.4, 1.0, 'lin']]) }
    : fase === 2 ? { x: 540, y: 870, z: kf(T, [[71.38, 1.5], [72.5, 1.66, 'lin']]) }
    : fase === 3 ? { x: 540, y: 935, z: kf(T, [[72.46, 2.5], [73.8, 3.0, 'lin']]) }
    : { x: 540, y: 1000, z: kf(T, [[73.78, 1.0], [75.1, 0.78, 'io']]), rot: kf(T, [[73.8, 0], [75.1, -7, 'lin']]) };
  const voando = (n: number, r0: number, sc: number, o = 0) => Array.from({ length: n }, (_, i) => { const a = i * 2.4 + T * (0.18 + rand(i) * 0.14) + o, r = r0 + rand(i + 4) * 420; return <Picanha key={i} x={540 + Math.cos(a) * r} y={940 + Math.sin(a) * r * 1.35} rot={T * 40 * (rand(i) - 0.5) + i * 40} s={sc * (0.6 + rand(i + 7) * 0.8)} />; });
  return (
    <Palco t={T} cam={cam} tremor={bate * 8}>
      <Camada prof={0.3}><Galaxia T={T} /></Camada>
      <Camada prof={0.6}><Planeta x={170} y={420} s={fase === 0 ? 1.1 : 0.7} T={T} /><Planeta x={930} y={1500} s={0.8} T={T + 3} />{voando(9, 430, 0.8)}</Camada>
      {fase === 0 ? <Camada>{voando(12, 300, 1.4, 1)}
        {/* costelas em cardume */}
        {[0, 1, 2].map((i) => <Costela key={i} x={-300 + ((T - 67) * 420 + i * 460) % 1700} y={620 + i * 330 + osc(T, 0.6, 30, i * 0.3)} s={0.62} rot={osc(T, 0.4, 14, i * 0.3)} />)}
      </Camada> : <Camada>
        {(fase === 4 || fase === 1) && <Raios t={T} c1="#FFB04A00" c2="#FFD93B33" cx={540} cy={900} n={18} vel={0.2} />}
        {fase === 4 && Array.from({ length: 8 }, (_, i) => { const a = (i / 8) * 6.283 + T * 0.9; const e = ramp(T, 73.86 + i * 0.05, 74.06 + i * 0.05, 'back'); return <Orelha key={i} t={T + i * 0.1} x={540 + Math.cos(a) * 560 * e} y={1180 + Math.sin(a) * 760 * e} s={0.5 * e} rot={osc(T, 1, 14, i * 0.2)} coroa expr="hipnotizado" fala={fala} sombra={false} />; })}
        <g transform="translate(540 1440)"><Trono /></g>
        <Orelha t={T} x={540} y={1420} s={1.18} semPisca coroa rabo={1.6} expr={fase === 1 ? 'satisfeito' : 'hipnotizado'} pupila={fase >= 3 ? <Picanha s={0.44} /> : undefined} fala={T > 69.8 ? fala : undefined} sq={1 + bate * 0.09} cabRot={fase === 2 ? osc(T, 1.4, 6) : 0} sombra={false} luz={{ cor: '#FFC870', o: 0.4 }} />
        {fase === 1 && voando(6, 520, 1.1, 2)}
      </Camada>}
      <Particulas t={T} modo="flutua" cor="#FFD9A0" n={18} cx={540} cy={960} r={760} o={0.8} />
      {P.map((p, i) => <Onomatopeia key={i} txt="PICANHA" x={540} y={i === 2 ? 300 : 330} t={T} t0={p} dur={[1.4, 0.95, 1.2, 1.15][i]} tam={[104, 132, 160, 190][i]} rot={[-4, 5, -6, 3][i]} cor={['#fff', '#FFE9A0', '#FFD93B', '#FF7A45'][i]} />)}
      <Tinta cor="#FFB4E0" o={(1 - ent) * 0.9} />
      <Vinheta o={0.5} cor="#14032A" />
    </Palco>
  );
  void k;
};
/** 75,06 – 77,38 · quarenta minutos de perseguição: trenzinho nos dois sentidos e por baixo da cadeira */
export const Trenzinho: C = ({ T }) => {
  const p1 = T < 76.24; const u = p1 ? T - 75.06 : T - 76.24; const min = Math.round(clamp((T - 75.2) / 1.7) * 40);
  const dir = p1 ? 1 : -1; const X = (atraso: number, v = 1250) => (p1 ? -120 + u * v - atraso : 1200 - u * v + atraso);
  const G: [any, any][] = [[GARCOM, 'desespero'], [SEG1, 'furia'], [GERENTE, 'furia'], [GARCOM2, 'esforco'], [CLI3, 'radiante']];
  return (
    <Palco t={T} cam={p1 ? { x: kf(u, [[0, 480], [1.18, 700, 'lin']]), y: 1270, z: 1.0, rot: -2 } : { x: kf(u, [[0, 640], [1.14, 420, 'lin']]), y: 1370, z: 1.2, rot: 2.5 }} tremor={4}>
      <Camada prof={0.85}><Salao t={T} grelhas={[p1 ? 900 : 100]} /></Camada>
      <Camada>
        {(p1 ? [[160, CLI4], [860, CLI1]] : [[930, CLI2]]).map(([x, d]: any, i) => <MesaCom key={i} x={x} y={1420} s={0.68} d={d} t={T} expr="susto" sobe={1} bracos pulo={Math.abs(osc(T, 1.7, 1, i * 0.3))} giro={osc(T, 3, 14)} toalha={i ? '#3FA36B' : '#F0483E'} />)}
        {[0, 1, 2].map((i) => <PratoVoa key={i} T={T} t0={(p1 ? 75.15 : 76.3) + i * 0.24} x={200 + i * 320} y={1230} vx={(i - 1) * 160} vy={1000} />)}
        {G.map(([d, e], i) => <Corredor key={i} d={d} T={T} x={X(380 + i * 290)} y={1690 - (i % 2) * 24} s={0.8} k={i * 0.21} expr={e} flip={!p1} pega={i < 2} grito={i === 2} />)}
        {/* cadeira: ele passa por baixo e ela dá um pulo */}
        {!p1 && (() => { const px = X(0); const q = (px - 420) / 170; const salto = Math.abs(q) < 1 ? 1 - q * q : 0; const dep = px < 420 ? eco(T, 76.24 + 780 / 1250, 3, 3) : 0; return <g transform={`translate(420 ${1700 - salto * 170}) rotate(${salto * -12 + dep * 9})`}><Personagem d={{ ...CLI4, pernas: 60 }} t={T} y={-240} s={0.8} sombra={false} expr="desespero" p={{ maoE: [-190, -130], maoD: [190, -130], cotE: -1, cotD: -1, formaE: 'aberta', formaD: 'aberta', peE: [-70, -40 - salto * 40, 0], peD: [70, -40 - salto * 40, 0] }} /><path d="M-140 -240 H140 M-124 -240 L-150 0 M124 -240 L150 0" stroke={COR.linha} strokeWidth={42} strokeLinecap="round" /><path d="M-140 -240 H140 M-124 -240 L-150 0 M124 -240 L150 0" stroke="#A8693C" strokeWidth={26} strokeLinecap="round" /></g>; })()}
        <Ladrao t={T} x={X(0)} y={1716} s={0.84} flip={!p1} fase={T * 4.2} corpo={VULTO + 0.12} expr="feliz" costela={1.2} sq={!p1 && Math.abs(X(0) - 420) < 220 ? 0.72 : 1} />
      </Camada>
      <LinhasVel t={T} ang={0} o={0.4} />
      <g transform={`translate(540 330) rotate(${osc(T, 1.2, 2)}) scale(${mola(T, 75.12, 3, 8)})`}><rect x={-250} y={-104} width={500} height={208} rx={44} fill={COR.linha} /><rect x={-228} y={-84} width={456} height={168} rx={30} fill="#3A0F1E" /><text y={52} textAnchor="middle" fontFamily="Poppins" fontWeight={900} fontSize={136} fill="#FF5A4A">{String(min).padStart(2, '0')}:{String(Math.floor((T * 97) % 60)).padStart(2, '0')}</text></g>
      <Vinheta o={0.32} />{dir ? null : null}
    </Palco>
  );
};
