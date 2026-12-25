import React from 'react';
import { Camada, Palco } from '../../../camera/Camera';
import { caminhada, clamp, eco, kf, kf2, mix, mola, osc, ramp } from '../../../animations/anim';
import { COR } from '../../../config/tema';
import { CLI1, CLI2, CLI3, CLI4, GARCOM, GARCOM2, IRMAO, LEO, MAE, PAI } from '../../../config/personagens';
import { Personagem, poseAndar } from '../../../characters/Personagem';
import { Orelha } from '../../../characters/Orelha';
import { Salao } from '../../../environments/Churrascaria';
import { Etiqueta, Foco, LinhasVel, Onomatopeia, Particulas, Poof, Raios, Tinta, Vapor, Vinheta } from '../../../effects/Efeitos';
import { Coracaozinho, Costela, EspetoPicanha, Fieira, Linguica, Picanha, Prato, Vinagrete } from '../../../props/Comida';
import { boca } from '../voz';
import { C, Ladrao, MesaCom, Placar, Rastro, S, Suor, VULTO } from './comum';

/** Mesas de fundo com gente comendo: dá vida ao salão. */
export const Fundo: React.FC<{ T: number; susto?: number; xs?: [number, any][] }> = ({ T, susto = 0, xs = [[-560, CLI4], [140, CLI3], [1240, CLI1], [1700, CLI2]] }) => <g>{xs.map(([x, d], i) => <MesaCom key={i} x={x} y={1420} s={0.56} d={d} t={T + i} expr={susto > 0.5 ? 'susto' : i % 2 ? 'feliz' : 'radiante'} sobe={susto} bracos={susto > 0.5} pulo={susto * Math.max(0, osc(T, 2, 1, i * 0.3)) * 0.6} toalha={i % 2 ? '#3FA36B' : '#F0483E'} garfo={susto > 0.5 ? undefined : <g transform={`rotate(${osc(T, 0.7, 14, i * 0.2)})`}><path d="M0 30 V-60 M-14 -60 V-90 M0 -60 V-92 M14 -60 V-90 M-14 -62 H14" stroke={COR.linha} strokeWidth={9} fill="none" /><Picanha y={-90} s={0.4} /></g>} />)}</g>;

/** 32,12 – 34,58 · a família entra; patinhas discretas entram atrás */
export const Entrada: C = ({ T }) => {
  const u = T - 32.12; const f = T * 1.3; const vai = kf(T, [[32, -180], [33.4, 260, 'lin'], [34.6, 560, 'lin']]);
  const G: [any, number, number, any][] = [[PAI, 520, 0, 'orgulho'], [MAE, 300, 0.3, 'feliz'], [IRMAO, 100, 0.55, 'radiante'], [LEO, -90, 0.8, 'feliz']];
  const px = kf(T, [[33.0, -300], [34.6, 470, 'lin']]);
  return (
    <Palco t={T} cam={{ x: kf(u, [[-0.2, 470], [1.0, 540], [1.55, 400, 'io'], [2.5, 520]]), y: kf(u, [[-0.2, 1000], [1.0, 1010], [1.55, 1330, 'io'], [2.5, 1320]]), z: kf(u, [[-0.2, 0.98], [1.0, 1.02], [1.55, 1.7, 'io'], [2.5, 1.78, 'lin']]) }}>
      <Camada prof={0.85}><Salao t={T} grelhas={[880]} /><Fundo T={T} xs={[[-60, CLI4], [480, CLI3], [1320, CLI1]]} /></Camada>
      <Camada>
        {G.map(([d, x, k, e], i) => <Personagem key={i} d={d} t={T} x={x + vai} y={1640} s={0.78} vista="lado" vira={0.45} expr={e} p={poseAndar(caminhada(f + k, 84, 40), d.tronco, 0.8)} />)}
        <Rastro a={[-300, 1740]} b={[620, 1740]} n={16} p={clamp((px + 330) / 940)} s={1.25} />
        <Orelha t={T} x={px} y={1690} s={0.62} vista="lado" fase={T * 1.7} corpo={VULTO * 0.55 * ramp(T, 33.2, 33.6)} expr={[[0, 'foco'], [34.0, 'sapeca']]} />
      </Camada>
      <Onomatopeia txt="tec tec tec" x={560} y={250} t={T} t0={33.66} dur={0.85} tam={82} rot={-4} cor="#fff" />
      <Vinheta o={0.34} />
    </Palco>
  );
};
/** 34,58 – 37,12 · espeto de picanha some pedaço por pedaço; o garçom descobre */
export const Garcom1: C = ({ T }) => {
  const M = [35.0, 35.32, 35.64, 35.94]; const n = 4 - M.filter((m) => T >= m + 0.06).length; const at = M.find((m) => T >= m - 0.08 && T < m + 0.06); const some = at ? ramp(T, at - 0.04, at + 0.06, 'in') : 0;
  const tranco = M.reduce((a, m) => a + eco(T, m, 7, 9), 0); const ve = ramp(T, 36.14, 36.3, 'back');
  const topo = -120 - (n - 1) * 136;
  return (
    <Palco t={T} cam={{ x: kf(T, [[34.4, 560], [36.1, 590], [36.35, 500, 'back'], [37.2, 500]]), y: kf(T, [[34.4, 1010], [36.1, 960], [36.35, 900, 'back'], [37.2, 890]]), z: kf(T, [[34.4, 1.02], [36.1, 1.12, 'lin'], [36.35, 1.5, 'back'], [37.2, 1.58, 'lin']]) }}>
      <Camada prof={0.85}><Salao t={T} grelhas={[60]} /><Fundo T={T} xs={[[640, CLI3], [1180, CLI1]]} /></Camada>
      <Camada>
        <Personagem d={GARCOM} t={T} x={440} y={1660} s={0.96} vira={kf(T, [[34.5, -0.3], [36.1, -0.3], [36.26, 0.5, 'back'], [36.66, 0.5], [36.76, -0.6, 'back'], [36.98, 0, 'back']])} expr={[[0, 'orgulho'], [36.2, 'confusao'], [36.5, 'medo'], [36.94, 'desespero']]} olhar={kf2(T, [[34.5, [-0.5, -0.2]], [36.14, [-0.5, -0.2]], [36.24, [0.9, -0.5]], [36.62, [0.9, 0]], [36.74, [-0.9, 0]], [36.95, [0, 0]]])} tremor={ve * 0.7} p={{ maoD: [206 + tranco * 5, 10 + tranco * 8], cotD: -1, formaD: 'segura', maoE: kf2(T, [[34.5, [-150, 40]], [36.5, [-150, 40]], [36.7, [-60, -150], 'back']]), cotE: T > 36.5 ? -1 : 1, naFrente: true, formaE: 'aberta', cabRot: kf(T, [[34.5, -6], [36.1, -6], [36.26, 8, 'back'], [36.74, -6, 'back']]), inclina: tranco * 1.6 }} itemD={<EspetoPicanha n={n} some={some} s={1.0} rot={4} />} />
        <Suor x={440} y={880} t={T} o={ve} s={1.1} />
        {/* o vulto pula e abocanha */}
        {M.map((m, i) => { const u = (T - m) / 0.16; if (u < -1 || u > 1) return null; const hh = 470 + i * 26 - (3 - i) * -20; return <Orelha key={i} t={T} x={860 - i * 6} y={1650} s={0.78} vista="lado" flip corpo={VULTO} expr="hipnotizado" pulo={hh * (1 - u * u) * 1.0} rot={u * 22} sombra={false} />; })}
        {M.map((m, i) => <Poof key={i} x={668} y={1000 + topo + 0 * i} p={ramp(T, m, m + 0.3)} s={0.7} cor="#FFE3AE" n={5} />)}
      </Camada>
      <Etiqueta txt="15 MIN DEPOIS" x={540} y={260} t={T} t0={34.68} fim={35.9} tam={80} rot={-4} />
      {M.map((m, i) => <Onomatopeia key={i} txt="NHAC!" x={[880, 850, 900, 860][i]} y={[430, 560, 690, 830][i]} t={T} t0={m} dur={0.3} tam={104} rot={[8, -6, 10, -4][i]} />)}
      <Vinheta o={0.34} />
    </Palco>
  );
};
/** 37,12 – 40,12 · garçom conta na mesa da família; Léo desconfia; sobe o placar */
export const Relato: C = ({ T }) => {
  const kg = clamp((T - 38.72) / 0.6) * 2; const des = kf(T, [[38.7, 0], [38.95, 1, 'io']]);
  return (
    <Palco t={T} cam={{ x: kf(T, [[37, 560], [39.2, 600], [39.5, 330, 'io'], [40.2, 320]]), y: kf(T, [[37, 1010], [39.2, 1000], [39.5, 1010, 'io']]), z: kf(T, [[37, 1.02], [39.2, 1.1, 'lin'], [39.5, 1.34, 'io'], [40.2, 1.4, 'lin']]) }}>
      <Camada prof={0.85}><Salao t={T} grelhas={[1150]} /><Fundo T={T} xs={[[420, CLI4], [900, CLI1]]} />
        {/* gag: farofa/linguiça flutuando ao fundo */}
        <g transform={`translate(${mix(1200, 100, clamp((T - 37.2) / 2.8))} ${1180 + osc(T, 1.8, 12)})`}><Linguica s={0.8} rot={osc(T, 1.8, 10)} /></g></Camada>
      <Camada>
        <Personagem d={GARCOM} t={T} x={860} y={1640} s={0.9} vira={-0.55} expr={[[0, 'desespero'], [38.2, 'medo'], [39.4, 'desespero']]} fala={Math.max(0, osc(T, 2.7, 0.8))} olhar={[-0.8, 0.1]} p={{ maoE: [-130 + osc(T, 1.6, 26), 20 + osc(T, 2.1, 26)], formaE: 'aberta', maoD: [120, 30 + osc(T, 1.3, 16)], formaD: 'segura', inclina: -6 + osc(T, 1.3, 2.5), cabRot: osc(T, 1.9, 5) }} itemD={<EspetoPicanha n={0} s={0.72} rot={12} />} />
        <Suor x={860} y={910} t={T} o={0.8} />
        <Personagem d={PAI} t={T} x={560} y={1590} s={0.72} vira={0.4} expr={[[0, 'surpresa'], [38.7, 'confusao']]} olhar={[0.8, -0.1]} p={{ quadril: 40, maoE: [-90, 170], maoD: [90, 170] }} />
        <Personagem d={LEO} t={T} x={250} y={1650} s={0.88} vira={kf(T, [[37, 0.55], [39.2, 0.55], [39.5, 0, 'back']])} expr={[[0, 'neutro'], [38.4, 'desconfianca'], [39.5, 'vergonha']]} olhar={kf2(T, [[37, [0.9, -0.1]], [39.1, [0.9, -0.1]], [39.4, [0.5, 0.8]], [39.75, [-0.5, 0.8]], [40, [0, 0]]])} p={{ quadril: 50, maoE: [-110, 150], maoD: kf2(T, [[37, [100, 160]], [39.4, [100, 160]], [39.65, [40, -92], 'back']]), cotD: T > 39.4 ? -1 : 1, naFrente: true, cabRot: kf(T, [[37, 3], [39.5, -6, 'back']]) }} />
        <g transform="translate(330 1700)"><path d="M-480 -210 H480 L520 60 Q0 110 -520 60 Z" fill="#F0483E" {...S} strokeWidth={9} /><ellipse cy={-212} rx={490} ry={44} fill="#fff" {...S} strokeWidth={8} /><Prato x={-240} y={-220} com="arroz" /><Prato x={40} y={-214} com="nada" /><Prato x={290} y={-222} com="carne" /></g>
      </Camada>
      <Placar nome="PICANHA" valor={`${kg.toFixed(1).replace('.', ',')} kg`} x={540} y={330} t={T} t0={38.62} icone={<Picanha />} bate={des * (1 - ramp(T, 39.3, 39.5)) * Math.abs(osc(T, 5, 1))} />
      <Vinheta o={0.32} />
    </Palco>
  );
};
/** 40,12 – 42,12 · fieira de oito linguiças arrancada da bandeja */
export const Linguicas: C = ({ T }) => {
  const u = T - 40.12; const puxa = ramp(T, 40.72, 41.95, 'in'); const n = Math.floor(clamp((T - 40.95) / 0.75) * 8 + 0.001);
  const pos = (i: number): [number, number, number] => { const q = puxa * 1900 - i * 104; if (q < 0) return [430, 1200, 0]; const x = 430 + q; const y = 1200 + clamp(q / 300) * 190 + Math.sin(q / 90 + T * 6) * 32; return [x, y, Math.cos(q / 90 + T * 6) * 18]; };
  const antes = puxa <= 0;
  return (
    <Palco t={T} cam={{ x: kf(u, [[-0.1, 480], [0.6, 500], [1.4, 640, 'io'], [2, 660]]), y: kf(u, [[0, 1000], [2, 1070]]), z: kf(u, [[-0.1, 1.2], [0.6, 1.26, 'lin'], [0.9, 1.05, 'back'], [2, 1.0]]) }}>
      <Camada prof={0.85}><Salao t={T} grelhas={[900]} /></Camada>
      <Camada>
        <MesaCom x={880} y={1560} s={0.8} d={CLI2} t={T} expr={[[0, 'feliz'], [40.98, 'susto']]} sobe={ramp(T, 40.98, 41.14, 'back')} bracos={T > 40.98} pulo={T > 41.0 ? Math.abs(eco(T, 41.0, 2.2, 2.4)) : 0} olhar={T > 40.95 ? [0.4, 0.9] : [-0.4, 0.1]} />
        <Personagem d={GARCOM2} t={T} x={280} y={1650} s={0.94} vira={0.4} expr={[[0, 'orgulho'], [40.86, 'surpresa'], [41.2, 'desespero']]} olhar={kf2(T, [[40, [0.6, 0]], [40.8, [0.6, 0.4]], [41.0, [0.9, 0.8]]])} p={{ maoD: [168 + eco(T, 40.74, 4, 6) * 40, 66], cotD: -1, cotE: -1, maoE: [-30, 100], formaE: 'aberta', formaD: 'aberta', naFrente: true, inclina: kf(T, [[40, 0], [40.72, 0], [40.86, 14, 'back'], [41.3, 6]]) }} />
        <g transform={`translate(420 1236) rotate(${eco(T, 40.74, 4, 5) * 9})`}><ellipse rx={190} ry={36} fill="#DDE3EC" {...S} strokeWidth={8} /></g>
        {antes ? [0, 1, 2, 3, 4, 5, 6, 7].map((i) => <Linguica key={i} x={330 + (i % 4) * 62} y={1214 - Math.floor(i / 4) * 34} rot={-8 + (i % 3) * 9} s={0.86} />) : <Fieira n={Array.from({ length: 8 }).filter((_, i) => puxa * 1900 - i * 104 > -60).length} pos={pos} s={0.98} />}
        {!antes && Array.from({ length: Math.max(0, 7 - Math.floor((puxa * 1900) / 104)) }, (_, i) => <Linguica key={i} x={330 + (i % 4) * 62} y={1214 - Math.floor(i / 4) * 34} rot={-8 + (i % 3) * 9} s={0.86} />)}
        <Orelha t={T} x={pos(0)[0] + (antes ? 160 : 20)} y={1660} s={0.8} vista="lado" fase={T * 2.6} galope={antes ? 0 : 1} corpo={VULTO} expr="sapeca" />
      </Camada>
      <Placar nome="LINGUIÇA" valor={`x${n}`} x={540} y={330} t={T} t0={40.9} icone={<Linguica rot={-24} />} bate={Math.abs(osc(T, 5.3, 1)) * (n > 0 && n < 8 ? 1 : 0)} />
      <Onomatopeia txt="VUPT!" x={820} y={620} t={T} t0={40.8} dur={0.42} tam={140} rot={8} />
      <Vinheta o={0.3} />
    </Palco>
  );
};
/** 42,12 – 43,52 · morde o palito vazio */
export const Coracao: C = ({ T }) => {
  const m = 42.8; const tem = 1 - ramp(T, m - 0.04, m + 0.04); const lev = ramp(T, 42.3, 42.72, 'io'); const morde = T > 43.0;
  return (
    <Palco t={T} cam={{ x: 540, y: 960, z: kf(T, [[42, 1.28], [42.8, 1.36, 'lin'], [42.95, 1.48, 'back'], [43.6, 1.54]]) }}>
      <Camada prof={0.8}><Salao t={T} grelhas={[1100]} /></Camada>
      <Camada>
        <Personagem d={CLI3} t={T} x={540} y={1720} s={0.96} vira={0.1} semPisca expr={[[0, 'radiante'], [42.72, 'surpresa'], [43.02, 'foco'], [43.2, 'confusao']]} olhar={T > 43.1 ? [0.5, 0.7] : [0.5, 0.2]} p={{ maoD: [mix(190, 214, lev), mix(120, 40, lev)], formaD: 'segura', maoE: [-90, 160], cabRot: morde ? 7 : -3, naFrente: true, cotD: -1 }} itemD={<Coracaozinho s={1.35} y={-50} x={-34} rot={-46} tem={tem} />} />
        <Orelha t={T} x={1010} y={1660 - 480 * Math.max(0, 1 - ((T - m) / 0.24) ** 2)} s={0.86} vista="lado" flip corpo={VULTO} expr="hipnotizado" sombra={false} />
        <Poof x={700} y={900} p={ramp(T, m, m + 0.35)} s={0.8} n={6} />
      </Camada>
      <Placar nome="CORAÇÃO" valor={T > m ? 'x1' : 'x0'} x={540} y={330} t={T} t0={42.2} icone={<Coracaozinho s={1.2} y={30} />} bate={T > m ? Math.max(0, eco(T, m, 3, 7)) : 0} />
      <Onomatopeia txt="NHAC!" x={840} y={620} t={T} t0={m} dur={0.36} tam={124} rot={8} />
      <Vinheta o={0.32} />
    </Palco>
  );
};
/** 43,52 – 46,74 · a tigela de vinagrete flutua; pausa cômica; lambe até o fim */
export const VinagreteFlutua: C = ({ T }) => {
  const sobe = ramp(T, 44.2, 44.9, 'io'); const come = kf(T, [[45.7, 1], [46.0, 0.6], [46.25, 0.6], [46.5, 0.12, 'io']]); const vira = kf(T, [[45.55, 0], [45.75, -13, 'back'], [46.2, -13], [46.42, -34, 'back']]);
  const y = 1190 - sobe * 230 + osc(T, 0.7, 10) * sobe;
  return (
    <Palco t={T} cam={{ x: 540, y: kf(T, [[43.4, 1010], [45.0, 990], [45.9, 940, 'io'], [46.8, 930]]), z: kf(T, [[43.4, 1.0], [45.0, 1.1, 'lin'], [45.9, 1.95, 'io'], [46.8, 2.02, 'lin']]) }}>
      <Camada prof={0.85}><Salao t={T} grelhas={[60]} /><MesaCom x={940} y={1420} s={0.6} d={CLI1} t={T} expr={[[0, 'feliz'], [44.8, 'confusao']]} olhar={[-0.8, -0.2]} toalha="#3FA36B" /></Camada>
      <Camada>
        <g transform="translate(540 1720)"><path d="M-560 -480 H560 V60 H-560 Z" fill="#8A5230" {...S} strokeWidth={9} /><rect x={-600} y={-530} width={1200} height={64} rx={16} fill="#F6E3C4" {...S} strokeWidth={9} />{[-420, -200, 200, 420].map((x, i) => <g key={i} transform={`translate(${x} -540)`}><path d="M-84 0 Q-74 60 0 60 Q74 60 84 0 Z" fill="#fff" {...S} /><path d="M-80 0 Q-40 -50 0 -46 Q50 -50 80 0 Z" fill={['#FFFDF2', '#E0A93A', '#6FBF5A', '#5B2A1E'][i]} {...S} /></g>)}<text x={-290} y={-376} textAnchor="middle" fontFamily="Poppins" fontWeight={900} fontSize={70} fill="#FFD9A0">SALADAS</text><text x={-290} y={-326} textAnchor="middle" fontFamily="Poppins" fontWeight={700} fontSize={32} fill="#E8B878">(intocadas desde 1998)</text></g>
        <Foco x={540} y={y} r={420} cor="#FFF3B8" o={0.7 * sobe} />
        <Orelha t={T} x={540} y={y + 640} s={1.2} corpo={VULTO * sobe} expr={[[0, 'inocente'], [45.7, 'linguinha'], [46.5, 'satisfeito']]} sombra={false} cabRot={vira * -0.2} />
        <Vinagrete x={540} y={y + 74} s={1.25} rot={vira * 0.35} cheio={come} t={T} />
      </Camada>
      <Placar nome="VINAGRETE" valor="???" x={540} y={330} t={T} t0={45.5} icone={<Vinagrete s={0.62} />} />
      <Onomatopeia txt="slurp…" x={810} y={730} t={T} t0={46.2} dur={0.5} tam={96} rot={6} cor="#fff" />
      <Vinheta o={0.3 + 0.24 * ramp(T, 45.0, 45.9)} />
    </Palco>
  );
};
/** 46,74 – 51,22 · A COSTELA. Câmera acompanha; cabeças viram; ela para; silêncio */
export const CostelaAnda: C = ({ T }) => {
  const x = kf(T, [[46.6, -900], [47.5, -420, 'lin'], [49.8, 900, 'lin'], [50.1, 960, 'out']]); const anda = T < 50.0; const f = (x + 900) / 330;
  const olha = T > 50.35;
  const ms: [number, any, string][] = [[-480, CLI4, '#F0483E'], [60, CLI1, '#3FA36B'], [600, CLI2, '#F0483E'], [1180, CLI3, '#3FA36B']];
  return (
    <Palco t={T} cam={{ x: kf(T, [[46.6, -780], [47.6, -330, 'lin'], [49.8, 850, 'lin'], [50.2, 960, 'out'], [51.3, 960]]), y: kf(T, [[46.6, 1300], [47.6, 1300], [48.6, 1230], [50.2, 1300, 'io'], [51.3, 1320]]), z: kf(T, [[46.6, 1.36], [47.6, 1.3], [48.4, 1.02, 'io'], [49.8, 1.04], [50.4, 1.5, 'io'], [51.3, 1.62, 'lin']]) }}>
      <Camada prof={0.85}><Salao t={T} grelhas={[-300, 1000]} /></Camada>
      <Camada>
        {ms.map(([mx, d, c], i) => { const viu = x > mx - 330; const passou = clamp((x - mx) / 420, -1, 1); return <MesaCom key={i} x={mx} y={1480} s={0.7} d={d} t={T + i * 0.4} toalha={c} expr={viu ? (x > mx + 120 ? 'susto' : 'confusao') : 'feliz'} olhar={viu ? [passou, 0.9] : [0, 0]} vira={viu ? passou * 0.6 : 0} />; })}
        <Personagem d={GARCOM} t={T} x={330} y={1500} s={0.8} vira={clamp((x - 330) / 300, -1, 1) * 0.6} expr={x > 60 ? 'desespero' : 'medo'} olhar={[clamp((x - 330) / 300, -1, 1), 0.8]} p={{ maoE: x > 60 ? [-116, -70] : [-90, 170], maoD: x > 60 ? [116, -70] : [90, 170], cotE: -1, cotD: -1, naFrente: true, formaE: 'aberta', formaD: 'aberta' }} />
        <Foco x={x + 130} y={1440} r={430} cor="#FFF0B0" o={0.75} />
        <Rastro a={[-900, 1716]} b={[960, 1716]} n={30} p={(x + 900) / 1860} s={0.8} />
        <Ladrao t={T} x={x} y={1710} s={0.94} galope={0} fase={anda ? f : undefined} corpo={VULTO} costela={1.18} expr={[[0, 'sapeca'], [50.05, 'panico']]} cabRot={kf(T, [[46, -4], [50.1, -4], [50.5, 0]])} vira={olha ? 0.1 : 0.82} olhar={olha ? [0, 0] : [0.7, 0]} rabo={anda ? 1.4 : 0} />
        <Vapor x={x + 170} y={1310} t={T} s={0.9} o={0.7} />
      </Camada>
      <Particulas t={T} modo="flutua" cor="#FFE08A" n={14} cx={540} cy={1200} r={420} o={0.7 * (T < 50 ? 1 : 0)} />
      <Etiqueta txt="?" x={250} y={380} t={T} t0={50.45} tam={200} rot={-10} cor="#fff" />
      <Vinheta o={0.34 + 0.3 * ramp(T, 49.9, 50.4)} />
    </Palco>
  );
};
/** 51,22 – 53,02 · Léo vira a cabeça devagar; super close nos olhos */
export const EuSabia: C = ({ T }) => (
  <Palco t={T} cam={{ x: 540, y: kf(T, [[51.2, 900], [52.4, 885], [52.62, 955, 'io'], [53.1, 965]]), z: kf(T, [[51.2, 1.5], [51.9, 1.9, 'io'], [52.4, 2.0, 'lin'], [52.62, 3.3, 'io'], [53.1, 3.6, 'lin']]) }}>
    <Camada prof={0.5}><Salao t={T} grelhas={[1200]} /></Camada><Tinta cor="#2A1040" o={0.42 * ramp(T, 51.3, 52.2)} />
    <Camada><Personagem d={LEO} t={T} x={540} y={1520} s={1.0} semPisca vira={kf(T, [[51.2, -0.8], [52.3, 0, 'io']])} expr={[[0, 'decepcao'], [52.5, 'desconfianca'], [52.86, 'raiva']]} olhar={kf2(T, [[51.2, [-0.9, 0]], [51.7, [0.4, 0.1]], [52.3, [0, 0]]])} p={{ cabRot: kf(T, [[51.2, -8], [52.4, 0, 'io']]) }} luzRosto={{ cor: '#FF7A45', o: 0.3 }} /></Camada>
    <Vinheta o={0.72} cor="#14061E" r={40} />
  </Palco>
);
/** 53,02 – 55,14 · ORELHAAAA! */
export const Grito: C = ({ T }) => {
  const g = ramp(T, 53.02, 53.14, 'out') * (1 - ramp(T, 54.66, 54.85)); const v = Math.max(boca(T, 53, 54.9), g * 0.82);
  return (
    <Palco t={T} cam={{ x: 540, y: kf(T, [[53, 880], [55.1, 860]]), z: kf(T, [[53, 1.0], [53.16, 1.5, 'back'], [54.7, 1.72, 'lin'], [55.1, 1.6]]), rot: kf(T, [[53, 0], [53.2, -4, 'back'], [54.7, 4, 'lin']]) }} tremor={g * 15}>
      <Camada><Raios t={T} c1="#F0483E" c2="#FF8A2B" cx={540} cy={860} n={24} vel={0.4} /></Camada>
      <LinhasVel t={T} ang={90} o={0.3 * g} />
      <Camada>
        {[[120, 1420, CLI4], [960, 1420, CLI2]].map(([x, y, d]: any, i) => <Personagem key={i} d={d} t={T} x={x} y={y + 330} s={0.62} expr="susto" rot={(i ? 1 : -1) * 14 * g} p={{ maoE: [-60, -90], maoD: [60, -90], cotE: -1, cotD: -1, naFrente: true, formaE: 'aberta', formaD: 'aberta' }} />)}
        <Personagem d={LEO} t={T} x={540} y={1500} s={0.94 + g * 0.05} expr={[[0, 'furia']]} fala={v} semPisca olhar={[0, 0.1]} p={{ maoE: [-190 - g * 20, 70], maoD: [190 + g * 20, 70], formaE: 'punho', formaD: 'punho', cabRot: osc(T, 9, 2.4 * g), sq: 1 + g * 0.06, inclina: 0, cabY: -g * 14 }} />
      </Camada>
      <Onomatopeia txt="ORELHAAAA!" x={540} y={300} t={T} t0={53.06} dur={1.75} tam={138} rot={-5} cor="#fff" />
      <Vinheta o={0.36} />
    </Palco>
  );
};
void mola; void Costela; void MAE; void IRMAO;
