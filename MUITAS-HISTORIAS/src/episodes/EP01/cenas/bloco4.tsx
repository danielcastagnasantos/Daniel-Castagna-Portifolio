import React from 'react';
import { clamp, E, eco, kf, kf2, mix, mola, osc, ramp, rand, ruido } from '../../../animations/anim';
import { Camada, Palco } from '../../../camera/Camera';
import { Cachorro } from '../../../characters/Cachorro';
import { Personagem } from '../../../characters/Personagem';
import { BIA, CAIO, FAISCA, GELO, GRAVITUS, LEO, LEO6, NINA, PROFA, PROFE, VOADOR } from '../../../config/personagens';
import { COR } from '../../../config/tema';
import { Anel, Bolha, Foco, Fogo, Onomatopeia, Particulas, Poeira, Poof, Raio, Raios, Tinta, Vapor, Vinheta } from '../../../effects/Efeitos';
import { Patio, Sala, Sofa } from '../../../environments/Interiores';
import { Praca } from '../../../environments/Praca';
import { Controle, Miojo, Onibus } from '../../../props/Objetos';
import { boca } from '../voz';
import { Solto } from './bloco1';
type C = React.FC<{ T: number }>;
const S = { stroke: COR.linha, strokeWidth: 8, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const };

/** 36 · pausa seca + 37 · "Sei lá, cara. Eu só quero ir embora." */
export const SeiLa: C = ({ T }) => {
  const u = T - 57.5; const v = T - 59.45; const f = boca(T, 59.45, 61.75);
  const pt = T > 59.4; // plano fechado na resposta
  const om = ramp(v, 0.02, 0.2, 'back') * (1 - ramp(v, 0.72, 0.92)); // dá de ombros
  const pol = ramp(v, 0.95, 1.15, 'back');
  const leo = {
    expr: [[0, 'confusao'], [58.35, 'decepcao'], [58.95, 'confusao'], [59.5, 'decepcao'], [60.35, 'triste'], [61.15, 'decepcao']] as any,
    olhar: kf2(T, [[57.5, [0.8, -0.5]], [58.0, [0.8, -0.5]], [58.12, [0, 0.1]], [58.5, [0, 0.1]], [58.62, [0.8, -0.4]], [60.25, [0.7, -0.4]], [60.45, [-0.9, -0.1]], [60.85, [-0.9, -0.1]], [61.0, [0.7, -0.3]]]),
    p: { maoE: [mix(-112, mix(-200, -250, pol), Math.max(om, pol)), mix(212, mix(96, -10, pol), Math.max(om, pol))] as [number, number], maoD: [mix(112, 200, om), mix(212, 96, om)] as [number, number], formaE: (pol > 0.3 ? 'joinha' : om > 0.3 ? 'aberta' : 'relax') as any, formaD: (om > 0.3 ? 'aberta' : 'relax') as any, rotE: pol > 0.3 ? 270 : om > 0.3 ? 200 : undefined, rotD: om > 0.3 ? -20 : undefined, cotE: 1, cabRot: om * 9 - pol * 5 + osc(T, 0.5, 1.5), cabY: om * 16, inclina: -2 - pol * 4 },
  };
  if (!pt) {
    const pausa = u;
    return (
      <Palco t={T} cam={{ x: 520, y: 1040, z: kf(pausa, [[0, 1.0], [1.95, 1.07, 'lin']]) }}>
        <Praca t={T} k={0.2} moveis={false} arvores={false} />
        <Camada prof={0.92}><Onibus x={70} y={1330} s={0.56} t={T} alunos={[]} /></Camada>
        <Camada>
          <Personagem d={GRAVITUS} t={T} x={776} y={1690} s={0.86} vira={-0.5} capa={0.15} tremor={0.8} brilhoOlhos={0} expr={[[0, 'medo'], [58.6, 'susto']]} olhar={[-0.8, 0.35]} p={{ maoE: [-380, 16], formaE: 'aponta', rotE: 168, maoD: [110, 110], formaD: 'aberta', rotD: 210, inclina: 7 }} />
          <Personagem d={LEO} t={T} x={278} y={1740} s={0.86} vira={0.5} semPisca={u > 0.3 && u < 0.5} {...leo} />
          {/* folha seca atravessa o silêncio */}
          <path d="M-26 0 C-14 -20 14 -20 28 0 C14 18 -14 18 -26 0 Z M-26 0 L-44 6" transform={`translate(${mix(-120, 1240, clamp((u - 0.2) / 1.7))} ${1560 - Math.abs(Math.sin(u * 5)) * 130}) rotate(${u * 420})`} fill="#E0903A" {...S} strokeWidth={6} />
        </Camada>
        <Vinheta o={0.38} />
      </Palco>
    );
  }
  return (
    <Palco t={T} cam={{ x: kf(v, [[0, 520], [1.0, 510], [1.25, 480]]), y: 960, z: kf(v, [[0, 1.0], [2.35, 1.1, 'lin']]) }}>
      <Praca t={T} k={0.15} desf={6} moveis={false} arvores={false} />
      <Camada prof={0.9} desf={3}><Onibus x={60} y={1420} s={0.72} t={T} alunos={[]} /></Camada>
      <Camada><Foco x={560} y={960} r={640} o={0.35} /><Personagem d={LEO} t={T} x={590} y={1960} s={1.34} vira={0.3} fala={f} {...leo} /></Camada>
      <Camada prof={1.2} desf={4}><g opacity={0.95}><Personagem d={GRAVITUS} t={T} x={1130} y={2350} s={1.5} vista="costas" sombra={false} tremor={0.6} p={{ inclina: -6 }} /></g></Camada>
      <Vinheta o={0.42} />
    </Palco>
  );
};

/** 38 · a ficha cai */
export const Descobre: C = ({ T }) => {
  const u = T - 61.8; const ab = ramp(u, 1.1, 1.7, 'back');
  return (
    <Palco t={T} cam={{ x: 540, y: kf(u, [[0, 1040], [2.65, 990]]), z: kf(u, [[0, 1.24], [1.1, 1.32, 'lin'], [1.7, 1.0, 'io'], [2.65, 1.05, 'lin']]) }}>
      <Praca t={T} k={0.1 * (1 - ab)} moveis={false} />
      <Camada prof={0.92}>
        {[[150, BIA, 0.52], [930, PROFA, 0.52], [330, NINA, 0.46], [770, CAIO, 0.5]].map(([x, d, s], i) => <Personagem key={i} d={d as any} t={T} x={x as number} y={1340 + (i % 2) * 20} s={s as number} expr={[[0, 'confusao'], [63.0 + i * 0.12, 'surpresa'], [63.8, 'radiante']]} olhar={[(540 - (x as number)) / 420, 0.3]} p={{ maoE: ab > 0.6 && i % 2 === 0 ? [-170, -120 + osc(T, 2.2, 20)] : undefined, maoD: ab > 0.6 && i % 2 ? [170, -120 + osc(T, 2.2, 20)] : undefined }} />)}
      </Camada>
      <Camada>
        <Foco x={540} y={1130} r={620} o={0.3 + ab * 0.4} />
        <Bolha x={540} y={1230} r={(100 + ab * 380) * ramp(u, 0.5, 0.8)} t={T} o={0.95} />
        {[0, 1].map((i) => <Anel key={i} x={540} y={1230} p={(u - 1.15 - i * 0.2) / 0.8} r={900} cor="#FFF1B0" w={26} />)}
        <Personagem d={LEO} t={T} x={540} y={1690} s={0.98} luzRosto={{ cor: '#FFE98A', o: ab * 0.16 }} expr={[[0, 'confusao'], [62.55, 'surpresa'], [63.95, 'orgulho']]} olhar={kf2(u, [[0, [-0.5, 0.9]], [0.5, [-0.5, 0.9]], [0.65, [0.5, 0.9]], [1.05, [0.4, 0.8]], [1.3, [0, 0]]])}
          p={{ maoE: kf2(u, [[0, [-96, 84]], [1.05, [-96, 90]], [1.6, [-210, 40], 'back']]), maoD: kf2(u, [[0, [96, 84]], [1.05, [96, 90]], [1.6, [210, 40], 'back']]), formaE: 'aberta', formaD: 'aberta', rotE: u < 1.2 ? -90 : 220, rotD: u < 1.2 ? -90 : -40, naFrente: true, cabRot: kf(u, [[0, -7], [0.5, -7], [0.7, 7], [1.2, 0]]), cabY: kf(u, [[0, 14], [1.1, 14], [1.5, -8, 'back']]) }} />
        <Particulas t={T} modo="flutua" cor="#FFF1A8" n={14} o={ab} />
      </Camada>
      <Vinheta o={0.34} />
    </Palco>
  );
};

/** 39 · como funciona: tudo morre na borda */
export const Diagrama: C = ({ T }) => {
  const u = T - 64.45; const cx = 540, cy = 1000, R = 300 * mola(u, 0.15, 2, 6) + osc(T, 0.8, 6);
  const F = (i: number) => 0.75 + i * 0.45; // instante em que cada poder tenta entrar
  const prox = (i: number) => ramp(u, F(i), F(i) + 0.3, 'out'); const apaga = (i: number) => ramp(u, F(i) + 0.34, F(i) + 0.5);
  const voo = kf2(u, [[0, [1250, 330]], [F(3), [1010, 480], 'out'], [F(3) + 0.28, [740, 720], 'in'], [F(3) + 0.62, [560, 1370], 'in']]);
  const chao = u > F(3) + 0.62;
  return (
    <Palco t={T} cam={{ x: 540, y: 960, z: kf(u, [[0, 1.16], [0.7, 1.0], [3.4, 1.05, 'lin']]) }} tremor={[0, 1, 2, 3].reduce((m, i) => m + (u > F(i) + 0.3 ? 6 * Math.exp(-10 * (u - F(i) - 0.3)) : 0), 0)}>
      <Raios t={T * 0.6} c1="#1F4E8C" c2="#285FA6" cx={cx} cy={cy} centro="#9BDCFA" n={20} />
      <Camada>
        {[1, 2, 3].map((k) => <circle key={k} cx={cx} cy={cy} r={300 + k * 150} fill="none" stroke="#fff" strokeWidth={5} strokeDasharray="4 26" strokeLinecap="round" opacity={0.3 - k * 0.06} />)}
        {/* fogo */}
        <Personagem d={FAISCA} t={T} x={200} y={700} s={0.52} vira={0.4} olhar={[0.7, 0.4]} expr={[[0, 'maldade'], [64.45 + F(0) + 0.45, 'surpresa']]} p={{ maoD: [190, 30], formaD: 'aberta', rotD: 20, maoE: [-110, 150], inclina: prox(0) * 6 }} />
        {prox(0) > 0 && apaga(0) < 1 && [0, 1, 2, 3].map((i) => <Fogo key={i} x={mix(320, cx - R * 0.78, (i / 3) * prox(0))} y={mix(520, cy - R * 0.62, (i / 3) * prox(0)) + 20} s={(0.42 + i * 0.09) * (1 - apaga(0))} rot={118} t={T + i} />)}
        <Poof x={cx - R * 0.78} y={cy - R * 0.62} p={(u - F(0) - 0.33) / 0.45} s={0.95} cor="#D9D6E3" n={7} />
        {/* raio */}
        <Personagem d={BIA} t={T} x={190} y={1450} s={0.54} vira={0.4} olhar={[0.7, -0.4]} expr={[[0, 'maldade'], [64.45 + F(1) + 0.45, 'surpresa']]} p={{ maoD: [190, -50], formaD: 'aponta', rotD: -40, maoE: [-110, 150] }} />
        {prox(1) > 0 && apaga(1) < 1 && <Raio a={[310, 1212]} b={[mix(310, cx - R * 0.74, prox(1)), mix(1212, cy + R * 0.66, prox(1))]} t={T} amp={26} w={14} o={1 - apaga(1)} />}
        <Poof x={cx - R * 0.74} y={cy + R * 0.66} p={(u - F(1) - 0.33) / 0.45} s={0.95} cor="#CFF6FF" n={7} />
        {/* gelo */}
        <Personagem d={GELO} t={T} x={892} y={1450} s={0.54} vira={-0.4} olhar={[-0.7, -0.4]} expr={[[0, 'maldade'], [64.45 + F(2) + 0.45, 'surpresa']]} p={{ maoE: [-190, -40], formaE: 'aberta', rotE: 210, maoD: [110, 150] }} />
        {prox(2) > 0 && apaga(2) < 1 && [0, 1, 2, 3, 4].map((i) => { const q = (i / 4) * prox(2); return <path key={i} d="M0 -34 L16 0 L0 34 L-16 0 Z" transform={`translate(${mix(780, cx + R * 0.76, q)} ${mix(1212, cy + R * 0.64, q)}) rotate(${50 + i * 14}) scale(${(0.8 + i * 0.16) * (1 - apaga(2))})`} fill="#D6F5FF" {...S} strokeWidth={6} />; })}
        {u > F(2) + 0.33 && [0, 1, 2].map((i) => { const v = u - F(2) - 0.33; return v < 0.7 && <path key={i} d="M0 -16 C10 -3 11 6 0 9 C-11 6 -10 -3 0 -16 Z" transform={`translate(${cx + R * 0.76 + (i - 1) * 34} ${cy + R * 0.64 + v * v * 900}) scale(1.5)`} fill="#8FD8FF" {...S} strokeWidth={4} opacity={1 - v / 0.7} />; })}
        <Bolha x={cx} y={cy} r={R} t={T} />
        {[0, 1, 2, 3].map((i) => <Anel key={i} x={cx} y={cy} p={(u - F(i) - 0.32) / 0.5} r={R * 1.5} cor="#FFF1B0" w={20} />)}
        <Personagem d={LEO} t={T} x={cx} y={cy + 262} s={0.62} expr={[[0, 'orgulho'], [64.45 + F(1), 'surpresa'], [64.45 + F(2) + 0.2, 'orgulho']]} olhar={kf2(u, [[F(0), [-0.7, -0.5]], [F(1), [-0.7, 0.5]], [F(2), [0.7, 0.5]], [F(3), [0.7, -0.6]], [F(3) + 0.6, [0.7, 0.3]], [3.1, [0, 0]]])} p={{ maoE: [-130, 110], maoD: [130, 110], formaE: 'punho', formaD: 'punho', cotE: 1.2, cotD: 1.2 }} />
        {/* voador entra na bolha e perde o voo */}
        {!chao ? <Solto d={VOADOR} t={T} cx={voo[0]} cy={voo[1]} s={0.5} giro={u > F(3) + 0.28 ? mix(-60, -10, ramp(u, F(3) + 0.28, F(3) + 0.6)) : -62} flip vista="lado" vira={0.5} expr={[[0, 'radiante'], [64.45 + F(3) + 0.26, 'desespero']]} p={{ cabRot: -40, maoD: [16, -228], formaD: 'punho', atrasD: true, maoE: [-70, 190] }} />
          : <Personagem d={VOADOR} t={T} x={560} y={1490} s={0.52} expr="confusao" p={{ quadril: 150 - Math.max(0, eco(u, F(3) + 0.62, 3, 6)) * 40, peE: [-86, -14, -34], peD: [86, -14, 34], maoE: [-150, 190], maoD: [150, 190], cabRot: eco(u, F(3) + 0.62, 2, 2.5) * 12 }} />}
        <Poeira x={560} y={1490} p={(u - F(3) - 0.6) / 0.45} s={0.9} />
      </Camada>
      <Onomatopeia txt="PUF!" x={250} y={880} t={u} t0={F(0) + 0.34} dur={0.45} tam={88} cor="#fff" /><Onomatopeia txt="FZZT!" x={190} y={1010} t={u} t0={F(1) + 0.34} dur={0.45} tam={84} cor="#8FF3FF" /><Onomatopeia txt="PLIC!" x={890} y={1010} t={u} t0={F(2) + 0.34} dur={0.45} tam={84} cor="#D6F5FF" /><Onomatopeia txt="OPS!" x={740} y={1270} t={u} t0={F(3) + 0.62} dur={0.5} tam={92} />
      <Vinheta o={0.42} cor="#0A1C40" />
    </Palco>
  );
};

/** luz da TV, piscando */
const luzTV = (T: number) => 0.6 + ruido(T * 9, 5) * 0.16 + (rand(Math.floor(T * 11)) > 0.8 ? 0.22 : 0);
/** 40 · naquela noite */
export const Noite: C = ({ T }) => {
  const u = T - 67.85; const liga = ramp(u, 1.3, 1.42); const l = luzTV(T) * (0.5 + liga * 0.7);
  return (
    <Palco t={T} cam={{ x: kf(u, [[0, 500], [1.3, 530], [1.5, 560, 'back'], [2.65, 570]]), y: kf(u, [[0, 1080], [2.65, 1110]]), z: kf(u, [[0, 1.0], [1.3, 1.08, 'lin'], [1.5, 1.2, 'back'], [2.65, 1.27, 'lin']]) }}>
      <Camada prof={0.75}><Sala t={T} luz={l} /></Camada>
      <Camada>
        <Sofa x={500} y={1560} s={0.98} />
        <g><Personagem d={LEO} t={T} x={570} y={1610} s={0.92} vira={0.45} sombra={false} luzRosto={{ cor: liga > 0.5 ? '#FF9AA8' : '#8FD0FF', o: l * 0.34 }} expr={[[0, 'decepcao'], [69.2, 'surpresa'], [70.0, 'susto']]} olhar={kf2(u, [[0, [0.6, 0.3]], [0.5, [0.1, 0.8]], [1.0, [0.1, 0.8]], [1.36, [0.8, -0.1]]])} p={{ quadril: 66, peE: [-24, 0, 0], peD: [24, 0, 0], maoE: kf2(u, [[0, [-70, 150]], [0.35, [-70, 150]], [0.7, [-34, 60]], [1.05, [-70, 150]]]), maoD: [128, 150], formaD: 'segura', cabRot: kf(u, [[0, 5], [0.6, -4], [1.2, -2], [1.45, 4, 'back']]) }} itemD={<Controle s={0.8} rot={20} />} />
          <g transform="translate(512 1398)"><Miojo t={T} s={0.36} /></g><Vapor x={512} y={1350} t={T} s={0.45} o={0.6} /></g>
        <Cachorro x={230} y={1420} s={0.62} t={T} corpo={kf(T, [[67.8, 1], [68.5, 1], [68.62, 0.06], [69.1, 0.06], [69.22, 1]])} feliz={false} />
        {/* TV de costas para nós, luz na sala */}
        <g transform="translate(985 1560)"><path d="M-120 0 L-60 -330 L150 -330 L150 0 Z" fill="#5A3A66" {...S} /><path d="M-100 -350 L-60 -760 L170 -800 L170 -330 Z" fill="#1B1734" {...S} strokeWidth={10} /></g>
        <path d="M884 1220 L925 780 L-300 500 L-300 1560 Z" fill={liga > 0.5 ? '#FF7C8E' : '#9AD6FF'} opacity={l * 0.13} />
      </Camada>
      <Tinta cor="#0E0A2C" o={0.2 - liga * 0.06} />
      <Onomatopeia txt="PLANTÃO!" x={400} y={420} t={u} t0={1.38} dur={0.85} tam={128} cor="#FF8A97" />
      <Vinheta o={0.66} cor="#080518" />
    </Palco>
  );
};

/** tela da TV; fase 1 = recompensa, fase 2 = foto */
const Tela: React.FC<{ T: number; children: React.ReactNode; tarja: string }> = ({ T, children, tarja }) => (
  <g>
    <defs><linearGradient id="tvf" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7A1029" /><stop offset="1" stopColor="#C2203A" /></linearGradient></defs>
    <rect x={-400} y={-400} width={1900} height={2800} fill="#221B4A" />{Array.from({ length: 20 }, (_, i) => <path key={i} d={`M${-400 + i * 100} -400 L${-400 + i * 100} 1640`} stroke="#2A2258" strokeWidth={34} />)}<Foco x={540} y={860} r={1150} cor="#FF6A7C" o={0.38 + osc(T, 3, 0.03)} /><rect x={-400} y={1640} width={1900} height={900} fill="#5A3A66" {...S} /><path d="M-400 1720 L1500 1720 M540 1720 L540 2400" {...S} /><path d="M400 1640 L440 1430 L640 1430 L680 1640 Z" fill="#151130" {...S} />
    <rect x={40} y={300} width={1000} height={1130} rx={44} fill="#1B1734" {...S} strokeWidth={12} />
    <clipPath id="tvc"><rect x={76} y={336} width={928} height={1040} rx={22} /></clipPath>
    <g clipPath="url(#tvc)">
      <rect x={76} y={336} width={928} height={1040} fill="url(#tvf)" />
      {Array.from({ length: 12 }, (_, i) => <path key={i} d={`M${-400 + i * 170 + ((T * 60) % 170)} 336 l90 0 l-420 1040 l-90 0 Z`} fill="#fff" opacity={0.045} />)}
      <rect x={76} y={336} width={928} height={104} fill="#fff" /><rect x={76} y={336} width={326} height={104} fill="#F0483E" /><text x={239} y={408} textAnchor="middle" fontFamily="Poppins" fontWeight={900} fontSize={56} fill="#fff">URGENTE</text><text x={430} y={406} fontFamily="Poppins" fontWeight={800} fontSize={46} fill={COR.linha}>PLANTÃO DA CIDADE</text>
      {children}
      <rect x={76} y={1290} width={928} height={86} fill={COR.linha} /><text x={1020 - ((T * 190) % 1900)} y={1347} fontFamily="Poppins" fontWeight={700} fontSize={42} fill="#FFE08A" style={{ whiteSpace: 'pre' }}>{tarja}</text>
      {/* linhas da TV */}
      {Array.from({ length: 52 }, (_, i) => <rect key={i} x={76} y={336 + i * 20} width={928} height={6} fill="#000" opacity={0.055} />)}
      <rect x={76} y={336 + ((T * 260) % 1100)} width={928} height={70} fill="#fff" opacity={0.05} />
      <path d="M76 336 L560 336 L180 1376 L76 1376 Z" fill="#fff" opacity={0.05} />
    </g>
    <circle cx={986} cy={1404} r={8} fill="#F0483E" />
  </g>
);
/** 41 · cem milhões */
export const Recompensa: C = ({ T }) => {
  const u = T - 70.5; const cont = ramp(T, 71.2, 72.5, 'io'); const v = Math.round(100000000 * cont / 10000) * 10000; const fim = cont >= 1;
  return (
    <Palco t={T} cam={{ x: 540, y: kf(u, [[0, 900], [3.1, 960]]), z: kf(u, [[0, 0.98], [1.9, 1.02, 'lin'], [2.02, 1.08, 'back'], [3.15, 1.1, 'lin']]) }} tremor={T > 72.5 ? 15 * Math.exp(-6 * (T - 72.5)) : 0}>
      <Camada>
        <Tela T={T} tarja="RECOMPENSA HISTÓRICA • QUEM ENCONTRAR DEVE LIGAR IMEDIATAMENTE • RECOMPENSA HISTÓRICA •">
          <g transform={`translate(540 545) rotate(-4) scale(${mola(u, 0.12, 3, 9)})`}><rect x={-376} y={-76} width={752} height={150} rx={18} fill="#FFFDF6" stroke="#F0483E" strokeWidth={13} /><text y={40} textAnchor="middle" fontFamily="Poppins" fontWeight={900} fontSize={104} fill="#F0483E">PROCURADO</text></g>
          <g transform={`translate(540 835) scale(${mola(u, 0.34, 2.6, 8)})`}><rect x={-150} y={-168} width={300} height={336} rx={18} fill="#3A3557" {...S} /><circle cy={-30} r={74} fill="#5A5480" /><path d="M-118 160 C-112 50 112 50 118 160 Z" fill="#5A5480" /><text y={42} textAnchor="middle" fontFamily="Poppins" fontWeight={900} fontSize={210} fill="#FFD93B" transform={`rotate(${osc(T, 0.8, 5)})`}>?</text></g>
          <g transform={`translate(540 1140) scale(${ramp(T, 71.0, 71.2, 'back') * (1 + eco(T, 72.5, 3, 6) * 0.2)})`}><text y={-54} textAnchor="middle" fontFamily="Poppins" fontWeight={800} fontSize={54} fill="#fff" letterSpacing={8}>RECOMPENSA</text><text y={56} textAnchor="middle" fontFamily="Poppins" fontWeight={900} fontSize={102} fill="#FFD93B" stroke={COR.linha} strokeWidth={18} strokeLinejoin="round" paintOrder="stroke">R$ {v.toLocaleString('pt-BR')}</text></g>
          {fim && [0, 1, 2, 3, 4, 5, 6, 7].map((i) => { const w = T - 72.5; return <g key={i} transform={`translate(${130 + i * 118} ${430 + ((w * (500 + rand(i) * 500) + rand(i + 4) * 300) % 900)}) rotate(${w * 200 * (i % 2 ? 1 : -1)})`}><rect x={-40} y={-20} width={80} height={40} rx={6} fill="#5FCB7A" {...S} strokeWidth={5} /><circle r={11} fill="#CFF5D6" /></g>; })}
        </Tela>
      </Camada>
      <Tinta cor="#fff" o={0.7 * (1 - ramp(u, 0, 0.14))} />
      <Vinheta o={0.6} cor="#080518" />
    </Palco>
  );
};
/** 42 · não foi o dinheiro */
export const NaoFoi: C = ({ T }) => {
  const u = T - 73.65; const l = luzTV(T);
  return (
    <Palco t={T} cam={{ x: 540, y: 960, z: kf(u, [[0, 1.0], [2, 1.2, 'lin']]) }}>
      <Camada prof={0.7} desf={9}><Sala t={T} luz={l} /></Camada>
      <Camada><g transform="translate(0 420)"><Sofa x={540} y={1960} s={1.7} /></g><Foco x={760} y={880} r={760} cor="#FF9AA8" o={l * 0.5} />
        <Personagem d={LEO} t={T} x={540} y={1890} s={1.5} sombra={false} vira={0.2} luzRosto={{ cor: '#FF9AA8', o: l * 0.36 }} semPisca={u > 1.1} expr={[[0, 'surpresa'], [74.45, 'confusao'], [75.1, 'medo']]} olhar={kf2(u, [[0, [0.35, 0]], [0.7, [0.35, 0]], [0.82, [-0.1, 0.1]], [1.2, [-0.1, 0.1]], [1.32, [0.35, 0]]])} p={{ cabRot: kf(u, [[0, -3], [0.8, 4], [1.4, -2]]), inclina: ramp(u, 0.9, 1.9) * 4 }} /></Camada>
      <Tinta cor="#0E0A2C" o={0.16} /><Vinheta o={0.66} cor="#080518" />
    </Palco>
  );
};
/** retrato do Léo com 6 anos, na foto da TV */
const Retrato: React.FC<{ T: number; w: number; h: number; id: string }> = ({ T, w, h, id }) => <g><clipPath id={id}><rect x={-w / 2} y={-h / 2} width={w} height={h} rx={10} /></clipPath><g clipPath={`url(#${id})`}><g transform={`scale(${w / 1080}) translate(-540 -760)`}><Patio /></g><Personagem d={LEO6} t={74.2 + (T - 74.2) * 0} x={0} y={h * 0.7} s={w / 500} expr="feliz" congelado semPisca sombra={false} /><rect x={-w / 2} y={-h / 2} width={w} height={h} fill="#E0A050" opacity={0.2} /></g><rect x={-w / 2} y={-h / 2} width={w} height={h} rx={10} fill="none" {...S} /></g>;
/** 43 · a foto · 44 · seis anos */
export const Foto: C = ({ T }) => {
  const u = T - 75.65; const nit = ramp(T, 76.35, 76.72); const v = T - 77.4; const perto = ramp(T, 77.35, 77.75, 'io');
  const cola = 1 - nit; // cortina de blocos sobre a foto
  return (
    <Palco t={T} cam={{ x: kf(T, [[75.6, 540], [77.35, 540], [77.75, 540]]), y: kf(T, [[75.6, 920], [76.3, 930], [77.35, 940], [77.8, 940], [80.3, 955]]), z: kf(T, [[75.6, 0.96], [76.3, 1.04, 'lin'], [76.6, 1.07, 'back'], [77.35, 1.09, 'lin'], [77.8, 1.02], [80.3, 1.09, 'lin']]) }} tremor={eco(T, 76.62, 1, 6) * 5}>
      <Camada>
        <Tela T={T} tarja="FOTO DE REGISTRO DIVULGADA • ARQUIVO Nº 0001 • FOTO DE REGISTRO DIVULGADA • ARQUIVO Nº 0001 •">
          <g transform={`translate(540 ${mix(800, 740, perto)}) rotate(${mix(-3, -2, perto) + eco(T, 76.62, 2.4, 4) * 4})`}>
            <rect x={-300} y={-300} width={600} height={mix(600, 580, perto)} rx={16} fill="#FFFDF6" {...S} />
            <g transform="translate(0 -24)"><Retrato T={T} w={540} h={500} id="ret" />
              {cola > 0 && Array.from({ length: 48 }, (_, i) => { const cxx = i % 8, cy = Math.floor(i / 8); const s = clamp((cola * 1.8 - rand(i) * 0.8)); return s > 0 && <rect key={i} x={-270 + cxx * 67.5 + (67.5 * (1 - s)) / 2 - 0.5} y={-250 + cy * 83.4 + (83.4 * (1 - s)) / 2 - 0.5} width={68.5 * s} height={84.4 * s} fill={['#6B5A8E', '#8E7BA8', '#5A5480', '#A08FB8'][Math.floor(rand(i + Math.floor(T * 7)) * 4)]} />; })}
            </g>
          </g>
          {v > -0.05 && <g><g transform={`translate(540 1105) scale(${mola(T, 77.5, 3, 9)})`}><rect x={-400} y={-52} width={800} height={104} rx={14} fill="#FFFDF6" {...S} /><text y={20} textAnchor="middle" fontFamily="Poppins" fontWeight={900} fontSize={56} fill={COR.linha}>REGISTRO: 14/03/2015</text></g>
            <g transform={`translate(540 1222) rotate(-2) scale(${mola(T, 78.55, 3, 8)})`}><rect x={-300} y={-52} width={600} height={104} rx={14} fill="#FFD93B" {...S} /><text y={22} textAnchor="middle" fontFamily="Poppins" fontWeight={900} fontSize={62} fill="#D0262F">HÁ 11 ANOS</text></g></g>}
        </Tela>
        {/* círculo desenhado em volta da data */}
        <path d="M150 1100 C160 1010 930 1010 936 1104 C930 1196 160 1200 146 1092" fill="none" stroke="#FFD93B" strokeWidth={14} strokeLinecap="round" pathLength={100} strokeDasharray={`${ramp(T, 78.0, 78.4) * 101} 200`} opacity={T > 78 ? 1 : 0} />
      </Camada>
      <Vinheta o={0.6} cor="#080518" />{u < 0 && null}
    </Palco>
  );
};
/** 45 · o controle escapa da mão */
export const ControleCai: C = ({ T }) => {
  const u = T - 79.05; const c = 0.52; const q = clamp((u - 0.12) / (c - 0.12)); const l = luzTV(T);
  const y = mix(1340, 1580, q * q) - (u > c ? Math.abs(Math.sin((u - c) * 13)) * 90 * Math.exp(-6 * (u - c)) : 0);
  return (
    <Palco t={T} cam={{ x: 540, y: kf(u, [[0, 900], [c, 1160, 'in'], [1.3, 1180]]), z: kf(u, [[0, 1.2], [c, 1.06], [1.3, 1.14, 'lin']]) }} tremor={u > c ? 9 * Math.exp(-9 * (u - c)) : 0}>
      <Camada prof={0.75} desf={5}><Sala t={T} luz={l} /></Camada>
      <Camada><g transform="translate(-330 -60)"><Sofa x={540} y={1560} s={1.3} /></g>
        <ellipse cx={600} cy={1600} rx={90 + q * 60} ry={22} fill="#080518" opacity={0.2 + q * 0.3} />
        <Personagem d={LEO} t={T} x={330} y={1610} s={1.55} sombra={false} vira={0.3} expr="susto" luzRosto={{ cor: '#FF9AA8', o: l * 0.3 }} olhar={[0.5, 0]} p={{ maoD: [176, 176], formaD: 'aberta', rotD: 60, maoE: [-120, 200], peE: [0, 0, 0], peD: [20, 0, 0] }} />
        <Controle x={630 - q * 10} y={y - 80} rot={u < 0.12 ? 10 : 10 + q * 250 + (u > c ? eco(u, c, 3, 6) * 20 : 0)} s={1.35} />
        <Poeira x={620} y={1600} p={(u - c) / 0.4} s={0.6} cor="#8E7BA8" />
      </Camada>
      <Onomatopeia txt="toc" x={800} y={1290} t={u} t0={c} dur={0.45} tam={110} cor="#fff" rot={8} />
      <Tinta cor="#0E0A2C" o={0.2} /><Vinheta o={0.66} cor="#080518" />
    </Palco>
  );
};
/** 46 · eles já sabiam */
export const Olhos: C = ({ T }) => {
  const u = T - 80.3; const l = luzTV(T);
  return (
    <Palco t={T} cam={{ x: 540, y: 960, z: kf(u, [[0, 1.0], [1.05, 1.16, 'lin']]) }}>
      <Raios t={T * 0.2} c1="#120D30" c2="#17113B" cy={900} />
      <Camada><Personagem d={LEO} t={T} x={540} y={2800} s={3.5} sombra={false} semPisca luzRosto={{ cor: '#FF9AA8', o: l * 0.5 }} expr={[[0, 'medo'], [80.62, 'susto']]} olhar={[ruido(T * 8, 2) * 0.06, ruido(T * 8, 3) * 0.05]} tremor={0.35} />
        {/* a TV refletida nos olhos */}
        {[-1, 1].map((s) => <g key={s} transform={`translate(${540 + s * 232} 795) rotate(-6)`} opacity={0.5 + l * 0.35}><rect x={-46} y={26} width={62} height={44} rx={6} fill="#FF6A7C" /><rect x={-38} y={33} width={24} height={30} fill="#FFFDF6" /></g>)}</Camada>
      <Tinta cor="#0E0A2C" o={0.18} /><Vinheta o={0.8} cor="#050310" r={0.72} />
    </Palco>
  );
};
/** 47 · preto */
export const Preto: C = () => <div style={{ position: 'absolute', inset: 0, background: '#000' }} />;
void PROFE; void E;
