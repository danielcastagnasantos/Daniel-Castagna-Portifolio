import React from 'react';
import { caminhada, clamp, E, eco, kf, kf2, mix, mola, osc, P2, ramp, rand, ruido } from '../../../animations/anim';
import { Camada, Palco } from '../../../camera/Camera';
import { Personagem, poseAndar, PropsPers } from '../../../characters/Personagem';
import { BIA, CAIO, DONA, GRAVITUS, LEO, NINA, PROFA, PROFE, TOM, Def } from '../../../config/personagens';
import { COR } from '../../../config/tema';
import { Anel, Bolha, Etiqueta, Foco, LinhasVel, Onomatopeia, Particulas, Poeira, Poof, Raio, Raios, Tinta, Vinheta } from '../../../effects/Efeitos';
import { Calcadao, Predios } from '../../../environments/Cidade';
import { Praca } from '../../../environments/Praca';
import { Arvore, Banco, Carro, Mochila, Onibus, Pipoca } from '../../../props/Objetos';
import { boca } from '../voz';
import { Solto } from './bloco1';
type C = React.FC<{ T: number }>;
const NOITE = '#12042E';

/** Qualquer coisa que a gravidade soltou: cada uma tem peso (atraso), altura e giro próprios. */
const Leve: React.FC<{ T: number; t0: number; x: number; y: number; h: number; peso?: number; giro?: number; dx?: number; seed?: number; piv?: number; children: React.ReactNode }> = ({ T, t0, x, y, h, peso = 1, giro = 20, dx = 0, seed = 1, piv = 100, children }) => {
  const u = Math.max(0, T - t0) / peso; const k = 1 - Math.exp(-u * u * 1.5);
  const trem = T < t0 + 0.05 ? ruido(T * 30, seed) * 4 : 0;
  return <g transform={`translate(${x + dx * k + ruido(T * 0.7, seed) * 16 * k + trem} ${y - h * k - osc(T, 0.42 / peso, 16, seed * 0.3) * k - Math.min(u, 3) * 16})`}><g transform={`rotate(${giro * (k * 0.5 + u * 0.55) + osc(T, 0.3, 4, seed) * k} 0 ${-piv})`}>{children}</g></g>;
};
/** aluno flutuando de verdade: braços e pernas soltos */
const Boiando: React.FC<Omit<PropsPers, 't'> & { T: number; cx: number; cy: number; giro: number; k: number }> = ({ T, k, ...q }) => (
  <Solto {...q} t={T} flutua p={{ maoE: [-190 + osc(T, 0.8, 24, k), -60 + osc(T, 1.1, 60, k + 0.2)], maoD: [190 + osc(T, 0.9, 24, k + 0.5), -40 + osc(T, 1.2, 64, k + 0.6)], formaE: 'aberta', formaD: 'aberta', cotE: osc(T, 0.7, 0.8, k), cotD: osc(T, 0.7, 0.8, k + 0.4), cabRot: osc(T, 0.6, 7, k), ...q.p }} />
);

/** 20 · levanta a mão: a onda atravessa a praça */
export const Mao: C = ({ T }) => {
  const u = T - 30.9; const g = 1.28;
  const abre = ramp(u, 1.22, 1.55, 'out');
  return (
    <Palco t={T} cam={{ x: 540, y: kf(u, [[0, 780], [1.2, 740], [1.6, 980, 'out'], [2.1, 1000]]), z: kf(u, [[0, 1.42], [1.15, 1.6, 'lin'], [1.55, 0.98, 'outExpo'], [2.1, 1.02]]) }} tremor={u > g ? 14 * Math.exp(-3 * (u - g)) : ramp(u, 0.7, 1.2) * 4}>
      <Praca t={T} k={1} />
      <Camada>
        <Foco x={540} y={640} r={620} cor="#D79BFF" o={0.7} />
        <Solto d={GRAVITUS} t={T} cx={540} cy={680} s={0.74} flutua capa={0.8 + abre * 0.4} contraluz="#E3B8FF" brilhoOlhos={1 + abre * 0.5} semPisca expr={[[0, 'maldade'], [31.7, 'desconfianca'], [32.18, 'furia']]}
          p={{ maoD: kf2(u, [[0, [110, 240]], [0.35, [110, 240]], [0.9, [250, -120], 'back'], [1.18, [215, -40]], [1.3, [270, -190], 'outExpo']]), cotD: u > 0.55 ? -0.7 : 1, formaD: u > 1.2 ? 'aberta' : u > 0.4 ? 'punho' : 'relax', rotD: u > 0.5 ? -78 : undefined, maoE: [-150, 190], formaE: 'punho', naFrente: true, inclina: kf(u, [[0, 0], [0.9, -4], [1.18, -8], [1.35, 7, 'back']]), cabRot: kf(u, [[0, 0], [1.1, 6], [1.35, -6, 'back']]) }} />
        {u > 0.45 && u < g && <><Particulas t={T} modo="suga" cor="#E3B8FF" cx={735} cy={440} r={330} n={16} /><circle cx={735} cy={440} r={Math.max(0, ramp(u, 0.5, 1.2) * 54 + osc(T, 12, 5))} fill="#B06CFF" stroke="#fff" strokeWidth={8} opacity={0.9} /></>}
        {[0, 0.14, 0.3, 0.5].map((a, i) => <Anel key={i} x={735} y={440 + i * 40} p={(u - g - a) / 0.8} r={1900} cor={i % 2 ? '#fff' : '#C78BFF'} w={52} achat={0.8} />)}
        {[[180, BIA], [380, CAIO], [720, NINA], [910, TOM]].map(([x, d], i) => { const b = ramp(u, g + 0.18 + i * 0.05, g + 0.34 + i * 0.05, 'out'); const D = d as Def; return <Personagem key={i} d={D} t={T} x={x as number} y={1560 + (i % 2) * 60 - b * 60 * ramp(u, 1.7, 2.1, 'in')} s={0.6} expr={[[0, 'medo'], [32.3, 'desespero']]} olhar={[(540 - (x as number)) / 500, -0.8]} p={{ inclina: b * (i < 2 ? -10 : 10), maoE: [mix(-60, -170, b), mix(90, 0, b)], maoD: [mix(60, 170, b), mix(90, 0, b)], formaE: 'aberta', formaD: 'aberta' }} />; })}
      </Camada>
      <Tinta cor="#E9CCFF" o={u > g ? 0.75 * Math.exp(-14 * (u - g)) : 0} />
      <Onomatopeia txt="VUOOOM!" x={540} y={1240} t={u} t0={g + 0.06} dur={0.62} tam={168} cor="#E3B8FF" />
      <Vinheta o={0.5} cor={NOITE} />
    </Palco>
  );
};

/** 21 · carros, árvores, bancos: tudo perde o chão */
export const CaosCarros: C = ({ T }) => {
  const u = T - 32.95; const a = 32.9;
  return (
    <Palco t={T} cam={{ x: kf(u, [[0, 540], [1.9, 560]]), y: kf(u, [[0, 1150], [1.9, 900]]), z: kf(u, [[0, 1.18], [1.9, 1.0]]), rot: kf(u, [[0, 0], [1.9, 3]]) }} tremor={5}>
      <Praca t={T} k={1} moveis={false} arvores={false} />
      <Camada prof={0.95}>
        <Leve T={T} t0={a + 0.35} x={60} y={1240} h={420} peso={1.5} giro={-9} seed={3} piv={200}><Arvore raiz t={T} s={0.95} /></Leve>
        <Leve T={T} t0={a + 0.75} x={1000} y={1250} h={360} peso={1.6} giro={8} seed={4} piv={200}><Arvore raiz t={T} s={1.0} cor="#E77BC0" /></Leve>
        <Leve T={T} t0={a + 0.05} x={350} y={1290} h={520} peso={0.7} giro={-32} seed={5} piv={80}><Banco s={0.8} /></Leve>
        <Leve T={T} t0={a + 0.5} x={760} y={1270} h={560} peso={1} giro={22} seed={6} piv={150}><Pipoca s={0.8} /></Leve>
      </Camada>
      <Camada>
        <Particulas t={T} modo="sobe" cor="#A79BB8" n={20} pedra />
        <Leve T={T} t0={a + 0.1} x={270} y={1560} h={420} peso={1.25} giro={-14} seed={7} piv={110}><Carro cor="#F0483E" roda={T * 200} s={0.9} /></Leve>
        <Leve T={T} t0={a + 0.45} x={800} y={1640} h={390} peso={1.4} giro={12} seed={8} piv={110}><Carro cor="#3FC1C9" roda={-T * 140} s={0.98} flip /></Leve>
        {[0, 1, 2, 3].map((i) => <Leve key={i} T={T} t0={a + 0.1 + i * 0.12} x={150 + i * 250} y={1700 - (i % 2) * 120} h={760 - i * 90} peso={0.6} giro={60 * (i % 2 ? 1 : -1)} seed={i + 20} piv={60}><Mochila cor={['#F0483E', '#7A3FF2', '#4FBF67', '#FFC933'][i]} s={0.8} /></Leve>)}
      </Camada>
      <Camada prof={1.2}><Leve T={T} t0={a} x={980} y={1980} h={900} peso={1.1} giro={-60} seed={31} piv={60}><g fill="#8E7BA8" stroke={COR.linha} strokeWidth={8}><path d="M-60 -20 L0 -70 L70 -20 L50 40 L-30 50 Z" /></g></Leve></Camada>
      <Vinheta o={0.5} cor={NOITE} />
    </Palco>
  );
};
/** 22 · a turma também */
export const CaosTurma: C = ({ T }) => {
  const u = T - 34.85; const g = (a: number, t0: number) => ramp(u, t0, t0 + 1.6, 'out') * a;
  return (
    <Palco t={T} cam={{ x: 540, y: kf(u, [[0, 1060], [1.55, 880]]), z: kf(u, [[0, 1.16], [1.55, 1.02]]), rot: kf(u, [[0, 3], [1.55, -3]]) }} tremor={5}>
      <Praca t={T} k={1} moveis={false} arvores={false} />
      <Camada prof={0.9}><Boiando T={T} k={0.9} d={DONA} s={0.4} cx={130} cy={820 - g(260, 0)} giro={-30 - u * 26} expr="susto" /><Leve T={T} t0={33.6} x={930} y={1100} h={420} giro={20} seed={4}><Carro s={0.5} cor="#FFC933" /></Leve></Camada>
      <Camada>
        <Particulas t={T} modo="sobe" cor="#A79BB8" n={16} pedra />
        <Boiando T={T} k={0.1} d={CAIO} s={0.68} cx={260} cy={1180 - g(320, -0.2)} giro={150 + u * 34} expr="desespero" />
        <Boiando T={T} k={0.6} d={NINA} s={0.7} cx={820} cy={1230 - g(300, 0)} giro={-34 - u * 30} expr="desespero" olhar={[-0.4, 0.6]} />
        <Boiando T={T} k={0.35} d={TOM} s={0.74} cx={770} cy={620 - g(120, 0)} giro={24 + u * 16} expr="susto" olhar={[-0.5, 0.8]} />
        <Boiando T={T} k={0.8} d={BIA} s={0.94} cx={440} cy={1330 - g(200, 0)} giro={-10 + u * 18} expr={[[0, 'surpresa'], [35.2, 'desespero']]} olhar={[0.3, 0.7]} />
        <Mochila cor="#7A3FF2" x={620 + ruido(T, 3) * 20} y={980 - g(200, 0)} rot={T * 60} s={0.8} /><Mochila cor="#4FBF67" x={130} y={1500 - g(300, 0)} rot={-T * 80} s={0.75} />
      </Camada>
      <Onomatopeia txt="AAAAH!" x={330} y={420} t={u} t0={0.5} dur={0.85} tam={128} rot={-9} cor="#fff" />
      <Vinheta o={0.5} cor={NOITE} />
    </Palco>
  );
};

/** 23 · os professores tentam impedir */
export const Professores: C = ({ T }) => {
  const u = T - 36.4; const tiro = u > 0.42 && u < 1.12; const fal = ramp(u, 1.05, 1.2, 'back');
  const cur = ramp(u, 0.62, 0.95); // a gravidade dobra o raio
  const pt: P2[] = Array.from({ length: 9 }, (_, i) => { const q = i / 8; return [mix(350, 700 + cur * 120, q), mix(1090, mix(560, 1500, cur), q * q * cur + q * (1 - cur)) - Math.sin(q * Math.PI) * 220 * cur]; });
  return (
    <Palco t={T} cam={{ x: 540, y: kf(u, [[0, 1010], [1.45, 960]]), z: kf(u, [[0, 1.0], [0.4, 1.08, 'back'], [1.45, 1.14]]) }} tremor={tiro ? 7 : 2}>
      <Praca t={T} k={1} moveis={false} arvores={false} />
      <Camada prof={0.95}><Foco x={760} y={560} r={430} cor="#D79BFF" o={0.75} /><Solto d={GRAVITUS} t={T} cx={770} cy={560} s={0.52} flutua capa={0.9} brilhoOlhos={1} expr={u > 0.7 ? 'maldade' : 'decepcao'} vira={-0.3} olhar={[-0.6, 0.7]} p={{ maoE: [-300, kf(u, [[0, 80], [0.5, 80], [0.8, -40, 'back']])], formaE: 'aberta', maoD: [170, 170], formaD: 'punho' }} /></Camada>
      <Camada>
        {tiro && pt.slice(1).map((p, i) => <Raio key={i} a={pt[i]} b={p} t={T} seed={i} amp={20} w={16} />)}
        {cur > 0.9 && tiro && <Anel x={820} y={1500} p={((u - 0.92) / 0.3) % 1} r={190} cor="#8FF3FF" achat={0.4} />}
        <Personagem d={PROFE} t={T} x={690} y={1660 - ramp(u, 1.1, 1.45, 'in') * 130} s={0.76} vira={0.2} expr={[[0, 'raiva'], [37.05, 'esforco'], [37.45, 'susto']]} olhar={[0.1, -0.8]} p={{ maoE: [mix(-190, -150, fal), mix(-110, 0, fal)], maoD: [mix(190, 150, fal), mix(-110, 0, fal)], formaE: 'aberta', formaD: 'aberta', rotE: -110, rotD: -70, inclina: fal * 6 }} />
        <path d={`M430 1130 Q690 ${830 + fal * 90} 950 1130`} fill="none" stroke="#8FF3FF" strokeWidth={Math.max(0, 26 * (1 - fal))} strokeLinecap="round" opacity={0.85} strokeDasharray={fal > 0.1 ? '40 60' : undefined} />
        <Personagem d={PROFA} t={T} x={262} y={1700 - ramp(u, 1.05, 1.45, 'in') * 160} s={0.86} vira={0.35} expr={[[0, 'raiva'], [36.85, 'furia'], [37.4, 'desespero']]} olhar={[0.7, -0.7]} brilhoOlhos={0} p={{ maoD: kf2(u, [[0, [60, 60]], [0.28, [40, 90]], [0.42, [190, -60], 'outExpo'], [1.05, [190, -60]], [1.2, [170, 30]]]), formaD: 'aberta', rotD: -40, maoE: [-150, 90], formaE: 'punho', inclina: kf(u, [[0, -5], [0.28, -10], [0.42, 8, 'outExpo'], [1.05, 6], [1.2, -8]]) }} />
      </Camada>
      <Onomatopeia txt="ZAAAP!" x={300} y={620} t={u} t0={0.42} dur={0.5} tam={120} cor="#8FF3FF" />
      <Onomatopeia txt="fzzt…" x={400} y={820} t={u} t0={1.08} dur={0.4} tam={96} cor="#fff" />
      <Vinheta o={0.5} cor={NOITE} />
    </Palco>
  );
};
/** 24 · ninguém resiste ao poder dele */
export const Levados: C = ({ T }) => {
  const u = T - 37.85; const an = u * 1.15;
  const G: [Def, number][] = [[PROFA, 0], [CAIO, 1.05], [PROFE, 2.1], [BIA, 3.15], [NINA, 4.2], [TOM, 5.25]];
  const orb = G.map(([d, f], i) => { const a = an + f; return { d, i, x: 540 + Math.cos(a) * 400 * ramp(u, -0.2, 0.5, 'out'), y: 900 + Math.sin(a) * 210 + osc(T, 0.7, 24, i * 0.3), z: Math.sin(a) }; });
  const P = (o: (typeof orb)[number]) => <Boiando key={o.i} T={T} k={o.i * 0.23} d={o.d} cx={o.x} cy={o.y} s={0.44 + o.z * 0.12} giro={(o.i % 2 ? 1 : -1) * (u * 52 + o.i * 40)} expr={o.i % 2 ? 'desespero' : 'susto'} />;
  return (
    <Palco t={T} cam={{ x: 540, y: kf(u, [[0, 1050], [2.15, 900]]), z: kf(u, [[0, 1.0], [1.3, 1.06], [2.15, 1.3]]) }} tremor={3 + (u > 1.45 ? 5 : 0)}>
      <Raios t={T * 0.7} c1="#24114F" c2="#36197A" cy={880} centro="#9B5CFF" />
      <Camada prof={0.4}><Predios seed={3} y={2000} n={8} w={270} hMin={420} hMax={560} x0={-520} noite /></Camada>
      <Camada>
        <Particulas t={T} modo="sobe" cor="#8E7BA8" n={22} pedra />
        {[0, 1, 2].map((i) => <Anel key={i} x={540} y={940} p={((u * 0.8 + i / 3) % 1)} r={760} cor="#C78BFF" w={18} achat={0.45} />)}
        {orb.filter((o) => o.z < 0).sort((a, b) => a.z - b.z).map(P)}
        <Solto d={GRAVITUS} t={T} cx={540} cy={840} s={0.76} flutua capa={1.1} contraluz="#E3B8FF" brilhoOlhos={1.2} semPisca expr={[[0, 'maldade'], [39.3, 'furia']]} fala={u > 1.45 ? 0.4 + Math.abs(osc(T, 4.2, 0.6)) : 0} p={{ maoE: [-330, -70 + osc(T, 0.8, 16)], maoD: [330, -70 + osc(T, 0.8, 16, 0.3)], formaE: 'aberta', formaD: 'aberta', rotE: 230, rotD: -50, cabRot: u > 1.4 ? osc(T, 4.2, 4) : 0, cabY: u > 1.4 ? -8 + Math.abs(osc(T, 4.2, 9)) : 0 }} />
        {orb.filter((o) => o.z >= 0).sort((a, b) => a.z - b.z).map(P)}
      </Camada>
      <Onomatopeia txt="HA HA HA!" x={540} y={400} t={u} t0={1.42} dur={0.7} tam={126} cor="#E3B8FF" />
      <Vinheta o={0.6} cor={NOITE} />
    </Palco>
  );
};

const Destrocos: React.FC<{ T: number; v?: number }> = ({ T, v = 60 }) => <>{[[110, '#F0483E', 0], [930, '#4FBF67', 1], [200, '#7A3FF2', 2], [860, '#FFC933', 3]].map(([x, c, i]) => { const y = 1900 - ((T * v * (1 + rand(+i) * 0.8) + rand(+i + 5) * 2000) % 2100); return <Mochila key={i} x={+x} y={y} rot={T * 40 * (+i % 2 ? 1 : -1)} s={0.9} cor={c as string} />; })}</>;
/** 25 · Léo sente que tem algo estranho */
export const AlgoEstranho: C = ({ T }) => {
  const u = T - 40; const parte2 = ramp(u, 1.22, 1.5, 'out');
  return (
    <Palco t={T} cam={{ x: 540, y: kf(u, [[0, 980], [1.22, 980], [1.42, 1090, 'back']]), z: kf(u, [[0, 1.0], [1.22, 1.08, 'lin'], [1.42, 1.34, 'back'], [2.3, 1.44, 'lin']]) }}>
      <Praca t={T} k={1} desf={8} moveis={false} arvores={false} />
      <Camada prof={0.8} desf={4}><Destrocos T={T} v={90} /></Camada>
      <Camada><Foco x={540} y={900} r={720} o={0.32 + parte2 * 0.2} />
        <Personagem d={LEO} t={T} x={540} y={1950} s={1.5} expr={[[0, 'susto'], [40.95, 'confusao'], [41.6, 'surpresa'], [42.05, 'confusao']]} olhar={kf2(u, [[0, [-0.8, -0.8]], [0.35, [-0.8, -0.8]], [0.5, [0.8, -0.8]], [0.85, [0.8, -0.8]], [1.0, [0, 0]], [1.5, [0, 0]], [1.62, [-0.5, 0.1]], [1.95, [-0.5, 0.1]], [2.1, [0, 0.3]]])} vira={kf(u, [[0, -0.4], [0.35, -0.4], [0.52, 0.4], [0.85, 0.4], [1.02, 0]])} tremor={0.35 * (1 - parte2)}
          p={{ maoE: kf2(u, [[0, [-60, 90]], [1.2, [-60, 90]], [1.5, [-110, 190]]]), maoD: [64, 92], formaE: 'punho', formaD: 'punho', cotE: -1, cotD: -1, cabRot: kf(u, [[0, -7], [0.35, -7], [0.52, 7], [0.85, 7], [1.0, 0], [1.4, 11, 'back'], [2.0, 9]]) }} />
      </Camada>
      <Camada prof={1.3} desf={6}><Mochila x={1000} y={1700 - u * 420} rot={T * 50} s={1.6} cor="#F0483E" /></Camada>
      {/* o mundo perde a cor em volta dele */}
      <Vinheta o={0.5 + parte2 * 0.3} cor={NOITE} r={0.75 - parte2 * 0.1} />
    </Palco>
  );
};
/** 26 · "eu ainda estava com os pés no chão" */
export const PesNoChao: C = ({ T }) => {
  const u = T - 42.3; const d = ramp(u, 0.55, 1.35);
  return (
    <Palco t={T} cam={{ x: 540, y: mix(1060, 1560, d), z: kf(u, [[0, 1.42], [0.55, 1.5], [1.35, 1.62], [2.1, 1.72, 'lin']]) }}>
      <Praca t={T} k={1} desf={3} moveis={false} arvores={false} />
      <Camada>
        <ellipse cx={540} cy={1690} rx={300} ry={60} fill="#FFF3C9" opacity={0.5} />
        {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => { const x = [170, 260, 330, 800, 880, 740, 120, 950][i]; return <path key={i} d="M-20 -8 L0 -24 L22 -8 L18 12 L-10 16 Z" transform={`translate(${x} ${1560 - ((T * 60 + i * 90) % 420)}) rotate(${T * 50 * (i % 2 ? 1 : -1) + i * 40}) scale(${1 + rand(i) * 0.7})`} fill="#A79BB8" stroke={COR.linha} strokeWidth={6} strokeLinejoin="round" />; })}
        <Personagem d={LEO} t={T} x={540} y={1690} s={1.0} semPisca={u < 0.9} expr={[[0, 'confusao'], [42.55, 'confusao'], [42.75, 'surpresa']]} olhar={kf2(u, [[0, [0, 0]], [0.28, [0, 0]], [0.42, [0, 1]], [2, [0, 1]]])} p={{ cabRot: kf(u, [[0, 6], [0.4, 0]]), cabY: kf(u, [[0, 0], [0.4, 0], [0.62, 22]]), maoE: [-124, 200], maoD: [124, 200], formaE: 'aberta', formaD: 'aberta', peE: kf(u, [[1.55, 0], [1.65, 1, 'out'], [1.75, 0, 'in']]) > 0 ? [0, 0, -kf(u, [[1.55, 0], [1.65, 14, 'out'], [1.75, 0, 'in']])] : [0, 0, 0], peD: [0, 0, kf(u, [[1.75, 0], [1.85, 14, 'out'], [1.95, 0, 'in']])] }} />
        {/* seta e círculo desenhados à mão */}
        <g fill="none" strokeLinecap="round" strokeLinejoin="round">{[[COR.linha, 26], [COR.amareloForte, 13]].map(([c, w], i) => <g key={i} stroke={c as string} strokeWidth={w as number}><path d="M320 1668 C330 1590 760 1590 762 1674 C760 1752 310 1756 320 1664" pathLength={100} strokeDasharray={`${ramp(u, 1.42, 1.68, 'io') * 101} 200`} /></g>)}</g>
      </Camada>
      <Etiqueta txt="NO CHÃO?!" x={540} y={1370} t={u} t0={1.5} tam={104} rot={-5} />
      <Vinheta o={0.6} cor={NOITE} cy={0.52} />
    </Palco>
  );
};

/** 27 · o primeiro passo */
export const Passo: C = ({ T }) => {
  const u = T - 44.4; const c = 0.42; // contato
  const pe = kf2(u, [[0, [-150, 0]], [0.1, [-160, -10]], [0.28, [-20, -120], 'io'], [c, [150, 0], 'in']]);
  return (
    <Palco t={T} cam={{ x: kf(u, [[0, 500], [c, 560], [1.1, 580]]), y: 1290, z: kf(u, [[0, 1.0], [c, 1.08], [c + 0.08, 1.16, 'out'], [1.1, 1.1]]) }} tremor={u > c ? 9 * Math.exp(-7 * (u - c)) : 0}>
      <Praca t={T} k={1 - ramp(u, c + 0.1, 1.1) * 0.15} desf={6} moveis={false} arvores={false} />
      <Camada>
        {/* pedras no ar: as que a onda alcança caem */}
        {[0, 1, 2, 3, 4, 5, 6].map((i) => { const x = [130, 300, 760, 900, 1010, 430, 620][i]; const dist = Math.abs(x - 640), tq = c + 0.06 + dist / 2600; const y0 = 1240 - rand(i) * 260 + osc(T, 0.5, 10, i * 0.3); const cai = u > tq ? Math.min(1620, y0 + (u - tq) ** 2 * 5200) : y0; return <path key={i} d="M-24 -10 L0 -28 L26 -10 L20 14 L-12 18 Z" transform={`translate(${x} ${cai}) rotate(${cai >= 1620 ? i * 30 : T * 60 + i * 40}) scale(${1.1 + rand(i) * 0.8})`} fill="#A79BB8" stroke={COR.linha} strokeWidth={6} strokeLinejoin="round" />; })}
        <Bolha x={560} y={1300} r={u > c ? 620 * E.out(clamp((u - c) / 0.5)) : 0} t={T} o={0.55} />
        {[0, 0.13].map((a) => <Anel key={a} x={690} y={1640} p={(u - c - a) / 0.62} r={900} cor="#FFF3C9" w={36} achat={0.26} />)}
        <Personagem d={LEO} t={T} x={540 + ramp(u, 0.1, c) * 60} y={1640} s={1.9} vista="lado" vira={0.6} p={{ peD: [pe[0], pe[1], kf(u, [[0, 0], [0.1, 20], [0.28, 14], [c - 0.04, -18], [c + 0.05, 0]])], peE: [kf(u, [[0, 30], [c, -60]]), 0, kf(u, [[0, 0], [c, 0], [c + 0.3, 14]])], quadril: kf(u, [[0, 0], [0.25, -8], [c, 14, 'in'], [c + 0.25, 0]]), inclina: 4 }} expr="confusao" />
        <Poeira x={705} y={1640} p={(u - c) / 0.42} s={0.9} />
      </Camada>
      <Onomatopeia txt="TUM!" x={840} y={1060} t={u} t0={c} dur={0.5} tam={140} rot={8} cor="#FFF3C9" />
      <Vinheta o={0.5} cor={NOITE} />
    </Palco>
  );
};
/** 28 · um carro caiu */
export const CarroCai: C = ({ T }) => {
  const u = T - 45.5; const c = 0.43; const q = u < 0.14 ? 0 : clamp((u - 0.14) / (c - 0.14)); const y = mix(860, 1600, q * q) - (u > c ? Math.abs(Math.sin((u - c) * 11)) * 60 * Math.exp(-6 * (u - c)) : 0);
  return (
    <Palco t={T} cam={{ x: 540, y: kf(u, [[0, 960], [c, 1080, 'in'], [1, 1060]]), z: kf(u, [[0, 1.0], [c, 1.06], [c + 0.07, 1.16, 'out'], [1, 1.1]]) }} tremor={u > c ? 30 * Math.exp(-6 * (u - c)) : 0}>
      <Praca t={T} k={0.85} moveis={false} arvores={false} />
      <Camada prof={0.9}><Boiando T={T} k={0.2} d={CAIO} s={0.42} cx={180} cy={720} giro={160 + u * 30} expr="desespero" /><Boiando T={T} k={0.6} d={NINA} s={0.42} cx={900} cy={620} giro={-30 - u * 20} expr="susto" /></Camada>
      <Camada>
        <ellipse cx={540} cy={1606} rx={150 + q * 190} ry={30} fill={COR.linha} opacity={0.12 + q * 0.25} />
        {u > c && <path d="M250 1626 L330 1610 L380 1640 L470 1616 L560 1646 L640 1614 L730 1640 L800 1612 L860 1628" fill="none" stroke={COR.linha} strokeWidth={9} strokeLinejoin="round" strokeLinecap="round" />}
        <Carro x={540} y={y} s={1.25} rot={kf(u, [[0, -13], [0.14, -14], [c, 0, 'in']]) + eco(u, c, 5, 7) * 5} amassado={u > c ? 1.0 * Math.exp(-10 * (u - c)) + 0.12 : 0} roda={T * 100} />
        <Poeira x={540} y={1610} p={(u - c) / 0.55} s={1.9} />
        {u > c && [0, 1, 2, 3, 4, 5].map((i) => { const v = u - c; return <circle key={i} cx={540 + (i - 2.5) * (180 + v * 420)} cy={1570 - (520 + rand(i) * 420) * v + 1500 * v * v} r={12 + rand(i) * 9} fill="#D9D6E3" stroke={COR.linha} strokeWidth={6} />; })}
      </Camada>
      {q > 0 && q < 1 && <LinhasVel t={T} ang={-90} o={0.6} />}
      <Onomatopeia txt="CRASH!" x={540} y={760} t={u} t0={c} dur={0.55} tam={176} />
      <Vinheta o={0.45} cor={NOITE} />
    </Palco>
  );
};
/** 29 · mais dois passos: o alcance anda com ele */
export const DoisPassos: C = ({ T }) => {
  const u = T - 46.5; const cic = 1.0, passo = 104, s = 0.94; const f = Math.max(0, u - 0.02) * cic * 1.02;
  const w = caminhada(f + 0.0, passo, 58); const x = 330 + u * passo * 4 * cic * s * 0.6; // o cenário também recua (a câmera acompanha)
  const mundo = u * passo * 4 * cic * s * 0.4;
  const R = 470 + Math.min(1, u / 1.3) * 110;
  const coisa = (x0: number, y0: number, chao: number, el: (r: number) => React.ReactNode, i: number) => { const X = x0 - mundo; const tin = (x0 - 330 - R * 0.86) / (passo * 4 * cic * s); const v = u - Math.max(0, tin); const y = v > 0 ? Math.min(chao, y0 + v * v * 3600) : y0 + osc(T, 0.5, 14, i * 0.3); return <g key={i} transform={`translate(${X} ${y})`}>{el(v > 0 ? mix(24, 0, clamp(v * 4)) : 24 + u * 14)}{v > 0 && y >= chao && null}</g>; };
  return (
    <Palco t={T} cam={{ x: 540, y: 1225, z: kf(u, [[0, 1.12], [1.3, 1.02]]) }} tremor={(u % 0.49) < 0.12 ? 4 : 0}>
      <g transform={`translate(${-mundo * 0.7} 0)`}><Praca t={T} k={0.75} moveis={false} arvores={false} /></g>
      <Camada>
        {coisa(700, 1050, 1500, (r) => <Banco s={0.85} rot={-r} />, 1)}
        {coisa(860, 860, 1640, (r) => <Mochila s={0.95} rot={r * 2} cor="#7A3FF2" />, 2)}
        {coisa(1050, 1060, 1560, (r) => <Pipoca s={0.85} rot={r * 0.7} />, 3)}
        {coisa(1330, 980, 1600, (r) => <Carro s={0.8} rot={-r * 0.6} cor="#3FC1C9" flip />, 4)}
        <Bolha x={x} y={1280} r={R} t={T} o={0.85} />
        {[0, 1, 2].map((i) => { const tc = 0.0 + i * 0.49; return <Anel key={i} x={330 + tc * passo * 4 * s * 0.6 + 80} y={1650} p={(u - tc) / 0.6} r={640} cor="#FFF3C9" w={26} achat={0.24} />; })}
        <Personagem d={LEO} t={T} x={x} y={1650} s={s} vista="lado" vira={0.65} expr={[[0, 'surpresa'], [47.2, 'confusao']]} olhar={[0.7, -0.5]} p={{ ...poseAndar(w, 250, 0.8) }} />
      </Camada>
      <Vinheta o={0.42} cor={NOITE} />
    </Palco>
  );
};
/** 30 · a turma volta pro chão, cada um do seu jeito */
export const VoltaTurma: C = ({ T }) => {
  const u = T - 47.8;
  const q = (t0: number, y0: number, y1: number) => { const v = Math.max(0, u - t0); return Math.min(y1, y0 + v * v * 4200 + v * 200); };
  const tq = (t0: number, y0: number, y1: number) => t0 + (-200 + Math.sqrt(40000 + 16800 * (y1 - y0))) / 8400;
  const a = tq(0.12, 760, 1560), b = tq(0.36, 640, 1620), c = tq(0.62, 520, 1530);
  const caiu = (x: number) => ramp(u, x, x + 0.06, 'out');
  return (
    <Palco t={T} cam={{ x: 540, y: kf(u, [[0, 980], [0.5, 1060], [1.6, 1080]]), z: kf(u, [[0, 1.0], [1.6, 1.12, 'lin']]) }} tremor={[a, b, c].reduce((m, x) => m + (u > x ? 12 * Math.exp(-9 * (u - x)) : 0), 0)}>
      <Praca t={T} k={kf(u, [[0, 0.7], [1.6, 0.55]])} moveis={false} arvores={false} />
      <Camada>
        {u < b && <Solto d={BIA} t={T} s={0.8} cx={0 + 330} cy={q(0.36, 640, 1620) - 280} giro={mix(-40, 0, clamp(u / b))} expr="desespero" flutua p={{ maoE: [-190, -110], maoD: [190, -110], formaE: 'aberta', formaD: 'aberta' }} />}
        {u >= b && <Personagem d={BIA} t={T} x={330} y={1620} s={0.8} expr={[[0, 'surpresa'], [47.8 + b + 0.25, 'feliz']]} p={{ sq: 1 - Math.max(0, eco(u, b, 2.6, 7)) * 0.3, maoE: [-150, 120], maoD: [150, 120], formaE: 'aberta', formaD: 'aberta', quadril: (1 - ramp(u, b, b + 0.3)) * 40 }} />}
        {/* Caio cai de bumbum */}
        {u < a ? <Solto d={CAIO} t={T} s={0.74} cx={760} cy={q(0.12, 760, 1560) - 130} giro={mix(120, 0, clamp(u / a))} expr="desespero" flutua p={{ maoE: [-190, -60], maoD: [190, -60], formaE: 'aberta', formaD: 'aberta' }} />
          : <Personagem d={CAIO} t={T} x={760} y={1560 + 120} s={0.74} expr={[[0, 'esforco'], [47.8 + a + 0.35, 'surpresa']]} p={{ quadril: 158 - Math.max(0, eco(u, a, 3, 7)) * 50, peE: [-86, -14, -34], peD: [86, -14, 34], maoE: [-150, 190], maoD: [150, 190], sq: 1 - Math.max(0, eco(u, a, 3, 7)) * 0.3, cabRot: eco(u, a, 2.4, 3) * 12 }} />}
        {/* Nina cai em pé, orgulhosa */}
        {u < c ? <Solto d={NINA} t={T} s={0.66} cx={550} cy={q(0.62, 520, 1530) - 230} giro={mix(-30, 0, clamp(u / c))} expr="susto" flutua p={{ maoE: [-190, -120], maoD: [190, -120], formaE: 'aberta', formaD: 'aberta' }} />
          : <Personagem d={NINA} t={T} x={550} y={1530} s={0.66} expr={[[0, 'surpresa'], [47.8 + c + 0.2, 'radiante']]} p={{ maoE: kf2(u, [[c, [-120, 170]], [c + 0.2, [-180, -130], 'back']]), maoD: kf2(u, [[c, [120, 170]], [c + 0.2, [180, -130], 'back']]), formaE: 'aberta', formaD: 'aberta', sq: 1 - Math.max(0, eco(u, c, 3, 7)) * 0.25 }} />}
        <Poeira x={760} y={1670} p={(u - a) / 0.45} s={1.1} /><Poeira x={330} y={1622} p={(u - b) / 0.45} s={1.0} /><Poeira x={550} y={1532} p={(u - c) / 0.45} s={0.8} />
        {[a, b, c].map((x, i) => caiu(x) > 0 && <Anel key={i} x={[760, 330, 550][i]} y={[1670, 1620, 1530][i]} p={(u - x) / 0.5} r={330} cor="#FFF3C9" achat={0.25} />)}
      </Camada>
      <Onomatopeia txt="PLOFT!" x={790} y={900} t={u} t0={a} dur={0.5} tam={110} rot={7} />
      <Onomatopeia txt="TUF!" x={270} y={820} t={u} t0={b} dur={0.45} tam={92} cor="#fff" />
      <Vinheta o={0.42} cor={NOITE} />
    </Palco>
  );
};

/** 31 · chegando perto dele */
export const ChegaPerto: C = ({ T }) => {
  const u = T - 49.4; const f = u * 1.5; const b = Math.sin(f * Math.PI * 2);
  const ch = ramp(u, 0, 1.25);
  return (
    <Palco t={T} cam={{ x: 540, y: kf(u, [[0, 980], [1.25, 930]]), z: kf(u, [[0, 1.0], [1.25, 1.16, 'lin']]) }}>
      <Praca t={T} k={0.8} moveis={false} arvores={false} />
      <Camada prof={0.8}><Foco x={540} y={560} r={520} cor="#C78BFF" o={0.75 * (1 - ch * 0.4)} />{[0, 1, 2].map((i) => <Anel key={i} x={540} y={640} p={((T * 0.9 + i / 3) % 1)} r={520} cor="#C78BFF" w={18} achat={0.5} />)}<Solto d={GRAVITUS} t={T} cx={540} cy={590} s={0.56 + ch * 0.05} flutua capa={0.8} brilhoOlhos={1 - ch * 0.5} expr={[[0, 'maldade'], [50.05, 'confusao'], [50.45, 'surpresa']]} olhar={[0, 0.8]} p={{ maoE: [-300, 30], maoD: [300, 30], formaE: 'aberta', formaD: 'aberta' }} /></Camada>
      <Camada><Bolha x={540} y={1330} r={mix(430, 640, ch)} t={T} o={0.9} />
        <Personagem d={LEO} t={T} x={540} y={1790} s={1.06} vista="costas" p={{ peE: [0, Math.max(0, b) * -34, 0], peD: [0, Math.max(0, -b) * -34, 0], quadril: -Math.abs(b) * 10, inclina: b * 2.2, maoE: [-122, 214 - b * 20], maoD: [122, 214 + b * 20], cabRot: -b * 1.5 }} /></Camada>
      <Vinheta o={0.5} cor={NOITE} />
    </Palco>
  );
};
/** 32 · os poderes apagam e ele despenca */
export const PerdePoder: C = ({ T }) => {
  const u = T - 50.65; const t1 = 1.05, c = 1.42; const q = clamp((u - t1) / (c - t1)); const cai = u > t1;
  const pis = u < t1 ? (rand(Math.floor(T * 14)) > 0.25 + ramp(u, 0.3, t1) * 0.5 ? 1 : 0.15) : 0;
  return (
    <Palco t={T} cam={{ x: 540, y: kf(u, [[0, 900], [t1, 880], [c, 1090, 'in'], [2.25, 1120]]), z: kf(u, [[0, 1.12], [t1, 1.26, 'lin'], [c, 1.06, 'in'], [c + 0.08, 1.2, 'out'], [2.25, 1.26]]) }} tremor={u > c ? 32 * Math.exp(-6 * (u - c)) : ramp(u, 0.3, t1) * 5}>
      <Praca t={T} k={kf(u, [[0, 0.85], [t1, 0.8], [2.2, 0.35]])} moveis={false} arvores={false} />
      <Camada>
        <Foco x={540} y={850} r={600} cor="#C78BFF" o={0.75 * pis} />
        {!cai && [0, 1].map((i) => <Anel key={i} x={540} y={940} p={((T * 1.1 + i / 2) % 1)} r={520 * (1 - ramp(u, 0.2, t1) * 0.6)} cor="#C78BFF" w={18} achat={0.5} />)}
        <Bolha x={150} y={1500} r={mix(560, 830, ramp(u, 0, t1))} t={T} o={0.8} />
        {u < c ? (
          <Solto d={GRAVITUS} t={T} cx={540 + (cai ? 0 : ruido(T * 9, 3) * 9)} cy={mix(860, 1290, q * q) + (cai ? 0 : osc(T, 2.4, 14))} s={0.86} giro={cai ? mix(0, 14, q) : osc(T, 1.6, 4)} flutua capa={cai ? 1.2 : 0.7} brilhoOlhos={pis} semPisca expr={[[0, 'confusao'], [51.1, 'susto'], [51.65, 'desespero']]} olhar={[0, cai ? 0.9 : 0.4]} p={{ maoE: cai ? [-250, -190 + osc(T, 7, 40)] : [-250, 40], maoD: cai ? [250, -190 + osc(T, 7, 40, 0.5)] : [250, 40], formaE: 'aberta', formaD: 'aberta' }} />
        ) : (
          <Personagem d={GRAVITUS} t={T} x={540} y={1690} s={0.86} capa={0.7} capaAlt={0.62} brilhoOlhos={0} expr={[[0, 'esforco'], [52.5, 'confusao']]} p={{ quadril: 268 - Math.max(0, eco(u, c, 2.6, 5)) * 60, peE: [-120, -16, -34], peD: [120, -16, 34], maoE: [-190, 250], maoD: [190, 250], sq: 1 - Math.max(0, eco(u, c, 2.6, 5)) * 0.26, cabRot: eco(u, c, 2.1, 2.6) * 14, cabY: 10 }} />
        )}
        <Poeira x={540} y={1690} p={(u - c) / 0.6} s={2.1} />
        <Poof x={540} y={840} p={(u - t1) / 0.4} s={1.7} cor="#C9A6F2" />
      </Camada>
      {cai && u < c && <LinhasVel t={T} ang={-90} o={0.7} />}
      <Onomatopeia txt="pluft…" x={760} y={500} t={u} t0={t1} dur={0.42} tam={104} cor="#E3B8FF" />
      <Onomatopeia txt="BAQUE!" x={540} y={640} t={u} t0={c} dur={0.6} tam={170} />
      <Vinheta o={0.45} cor={NOITE} />
    </Palco>
  );
};

/** 33 · tenta de novo. e de novo. */
export const TentaDeNovo: C = ({ T }) => {
  const u = T - 52.9; const g1 = 0.62, g2 = 1.02;
  return (
    <Palco t={T} cam={{ x: 540, y: kf(u, [[0, 1000], [1.5, 960]]), z: kf(u, [[0, 1.0], [1.5, 1.14, 'lin']]) }}>
      <Praca t={T} k={0.3} desf={5} moveis={false} arvores={false} />
      <Camada>
        <Foco x={540} y={940} r={640} o={0.4} />
        <Personagem d={GRAVITUS} t={T} x={540} y={1980} s={1.12} capa={0.2} brilhoOlhos={0} tremor={0.25} expr={[[0, 'confusao'], [53.35, 'esforco'], [53.75, 'surpresa'], [53.98, 'furia'], [54.18, 'medo']]} olhar={kf2(u, [[0, [-0.6, 0.9]], [0.22, [0.6, 0.9]], [0.42, [0, 0.2]], [g1 + 0.1, [0.7, 0]], [1.0, [-0.6, 0]], [1.4, [0, 0.7]]])}
          p={{ maoE: kf2(u, [[0, [-120, 110]], [g1 + 0.16, [-120, 110]], [g2 - 0.06, [-90, 140]], [g2, [-410, -30], 'outExpo'], [1.3, [-370, 30]]]), maoD: kf2(u, [[0, [120, 110]], [0.42, [120, 110]], [g1 - 0.06, [90, 140]], [g1, [410, -50], 'outExpo'], [1.0, [350, 30]]]), formaE: 'aberta', formaD: 'aberta', rotE: u < g2 - 0.05 ? -70 : 190, rotD: u < g1 - 0.05 ? -110 : -10, naFrente: true, cabRot: kf(u, [[0, -6], [0.22, 6], [0.5, 0], [g1, 7, 'back'], [g2, -7, 'back']]), cabY: kf(u, [[0, 18], [0.5, 0]]) }} />
        <Poof x={1000} y={1190} p={(u - g1) / 0.36} s={0.8} cor="#D9C3E6" n={6} /><Poof x={80} y={1210} p={(u - g2) / 0.36} s={0.8} cor="#D9C3E6" n={6} />
      </Camada>
      <Onomatopeia txt="pff" x={890} y={1040} t={u} t0={g1} dur={0.36} tam={92} cor="#fff" rot={8} /><Onomatopeia txt="pff?" x={200} y={1040} t={u} t0={g2} dur={0.4} tam={92} cor="#fff" />
      <Vinheta o={0.44} cor={NOITE} />
    </Palco>
  );
};
/** 34 · apavorado */
export const Apavorado: C = ({ T }) => {
  const u = T - 54.4;
  return (
    <Palco t={T} cam={{ x: 540, y: kf(u, [[0, 950], [1.5, 930]]), z: kf(u, [[0, 1.0], [0.12, 1.12, 'back'], [1.5, 1.28, 'lin']]), rot: osc(T, 0.7, 1.4) }} tremor={2.5}>
      <Raios t={T * 0.8} c1="#3E2A6E" c2="#513892" cy={900} centro="#E9DDF5" />
      <Camada><Personagem d={GRAVITUS} t={T} x={540} y={2060} s={1.36} capa={0.1} tremor={1.5} brilhoOlhos={0} semPisca expr={[[0, 'medo'], [54.95, 'desespero'], [55.5, 'medo']]} olhar={[ruido(T * 7, 3) * 0.3, ruido(T * 7, 4) * 0.2]} p={{ maoE: [-190, 56], maoD: [190, 56], formaE: 'aberta', formaD: 'aberta', rotE: -120, rotD: -60, naFrente: true, cotE: 1, cotD: 1, inclina: osc(T, 0.6, 2), cabY: kf(u, [[0, -14], [0.4, 12]]), sq: 0.98 }} />
        {[0, 1, 2, 3].map((i) => { const p = (u * 1.4 + i * 0.27) % 1; return <path key={i} d="M0 -26 C16 -4 18 10 0 14 C-18 10 -16 -4 0 -26 Z" transform={`translate(${[210, 870, 160, 930][i]} ${560 + p * 380 + i * 30}) scale(1.6)`} fill="#A9E4FF" stroke={COR.linha} strokeWidth={5} opacity={Math.sin(p * Math.PI)} />; })}</Camada>
      <Vinheta o={0.6} cor={NOITE} />
    </Palco>
  );
};
/** 35 · "Como você está fazendo isso?" */
export const ComoAssim: C = ({ T }) => {
  const u = T - 55.9; const w = caminhada(u * 1.1, 40, 26); void w;
  const f = boca(T, 55.9, 57.5);
  return (
    <Palco t={T} cam={{ x: kf(u, [[0, 590], [1.6, 570]]), y: kf(u, [[0, 1060], [1.6, 1030]]), z: kf(u, [[0, 1.12], [1.6, 1.24, 'lin']]) }}>
      <Praca t={T} k={0.25} moveis={false} arvores={false} />
      <Camada>
        <Personagem d={GRAVITUS} t={T} x={748 + u * 26} y={1690} s={0.86} vira={-0.5} capa={0.15} tremor={0.7} brilhoOlhos={0} fala={f} expr={[[0, 'medo'], [56.5, 'susto'], [57.05, 'medo']]} olhar={[-0.8, 0.35]} p={{ maoE: kf2(u, [[0, [-150, 120]], [0.3, [-370, 20], 'back'], [0.8, [-340, 50]], [1.05, [-392, 6], 'back']]), formaE: 'aponta', rotE: 168, maoD: [110, 110], formaD: 'aberta', rotD: 210, inclina: 7, cabRot: osc(T, 1.6, 3) + f * 3 }} />
        <Personagem d={LEO} t={T} x={258} y={1740} s={0.84} vira={0.6} expr={[[0, 'surpresa'], [56.7, 'confusao']]} olhar={[0.8, -0.5]} p={{ maoE: [-110, 214], maoD: [110, 214], cabRot: -5, inclina: -3 }} />
      </Camada>
      <Vinheta o={0.4} cor={NOITE} />
    </Palco>
  );
};
void mola; void Onibus; void Calcadao;
