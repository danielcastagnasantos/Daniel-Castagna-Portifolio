import React from 'react';
import { Camada, Palco } from '../../../camera/Camera';
import { Craude } from '../../../characters/Craude';
import { Gato, Pata } from '../../../characters/Gato';
import { Personagem } from '../../../characters/Personagem';
import { Sherex } from '../../../characters/Sherex';
import { NARRADOR } from '../../../config/personagens';
import { COR } from '../../../config/tema';
import { caminhada, eco, mola, osc, ramp, rand, velocidade } from '../../../animations/anim';
import { Etiqueta, Foco, LinhasVel, Poeira, Raios, Tinta, Vinheta } from '../../../effects/Efeitos';
import { CobertaFrente, MesaB, QuartoA, QuartoB } from '../../../environments/Quarto';
import { Barra, Cascata, Chamada, Chat, Contador, Cursor, JanErro, Janela, Mesa } from '../../../props/Computador';
import { Txt } from '../../../props/Festa';
import { fala } from '../voz';
import { Aviso, C, clamp, E, kf, naMao, Noite, pulso, S } from './comum';

/** 03:07. Serve para a abertura e para a volta (sem fala). `t0` = instante zero do plano. */
const Abertura: React.FC<{ T: number; t0: number; volta?: boolean }> = ({ T, t0, volta }) => {
  const u = T - t0, g = volta ? 0 : fala(T, 'g'); const salta = 0.12; const n = kf(u, [[0, volta ? 7990 : 5200], [volta ? 0.3 : 0.95, 8000, 'out']]); const trava = t0 + (volta ? 0.3 : 0.95);
  const acorda = kf(u, [[0, 0], [0.34, 1.12, 'out'], [0.5, 1]]); const cj = mola(u, salta, 2.9, 8); const luz = kf(u, [[0, 0.1], [0.1, 0.95], [0.25, 0.6], [4, 0.62]]);
  const puxa = kf(u, [[1.95, 0], [2.12, 0.12, 'out'], [2.3, 0.08], [2.62, 1, 'in']]); const lx = 880 + puxa * 460, ly = 1130 + puxa * 210;
  const desv = volta ? 0 : kf(u, [[0.3, 0], [2.0, 64, 'out'], [2.42, 70], [2.66, -14, 'out'], [2.8, 0]]);
  return (
    <Palco t={T} cam={{ x: 540, y: 960 - ramp(u, 0, 3) * 10, z: 1.02 + ramp(u, 0, 3) * 0.05 }} tremor={g * 5 + pulso(u, 0.12, 0.25) * 6}>
      <Camada prof={0.9}><QuartoA T={T} luz="noite" tela={<rect x={-300} y={-200} width={600} height={400} fill="#BFD4FF" />} /></Camada>
      <Noite o={0.8} x={620} y={700} r={1100} brilho={luz * 0.75} />
      <Camada prof={0.96}>
        <Cascata n={9 + n / 260 + u * 3} max={15} cx={560} cy={760} s={0.62 + cj * 0.02} />
        <g transform="translate(596 1086)"><rect x={-126} y={-54} width={252} height={108} rx={20} fill="#171434" {...S} strokeWidth={9} /><text textAnchor="middle" y={28} fontFamily="Poppins" fontWeight={800} fontSize={76} fill="#FF6B5A" letterSpacing={3}>03:07</text></g>
        <JanErro x={lx} y={ly} s={0.42 * (1 - puxa * 0.45)} rot={-8 + puxa * 60} skew={puxa * 22} linhas={['Erro ao salvar', 'o print']} />
        {u > 1.95 && u < 2.7 && <path d={`M1180 1420 C1120 1370 ${lx + 200} ${ly + 160} ${lx + 40} ${ly + 40} Q${lx - 50} ${ly - 10} ${lx - 40} ${ly + 44} Q${lx - 10} ${ly + 130} 1120 1500 Z`} fill="#140A2C" stroke="#6E4BC2" strokeWidth={8} strokeLinejoin="round" />}
      </Camada>
      <Camada prof={1.04}>
        <Chamada T={T} x={560 + desv} y={694} s={0.8 * cj} rot={-2 + desv * 0.05} grita={g} semBotoes h={820}
          frente={!volta && u > 2.08 && u < 2.95 ? <g transform={`translate(${-448 + (1 - ramp(u, 2.08, 2.24, 'out')) * 90} 60)`}><Pata rot={-84} /></g> : undefined}>
          <Gato T={T} y={20} s={1.02} expr={volta ? 'choque' : 'furia'} fala={g} semPisca olhar={[0.1, volta ? 0.4 : 0.1]} pataD={!volta && u < 2.05 ? [250 + osc(T, 5, 8 * g), 190 - g * 60] : undefined} />
        </Chamada>
        <Contador T={T} n={n} trava={trava} x={540} y={168} s={0.98} />
      </Camada>
      <Camada prof={1.1}>
        <Personagem d={NARRADOR} t={T} x={236 - eco(u, 0.15, 3, 5) * 12} y={1830 - acorda * 176} s={0.84} vira={kf(u, [[0, -0.1], [0.5, 0.5, 'back']])} expr={[[0, 'dormindo'], [t0 + 0.16, 'susto'], [t0 + 1.9, 'medo']]} olhar={[0.7, -0.55]} semPisca p={{ sq: kf(u, [[0.05, 0.9], [0.3, 1.08, 'out'], [0.5, 1]]), maoE: [-86, 118], maoD: [86, 118] }} sombra={false} luzRosto={{ cor: '#9FC4FF', o: 0.5 }} />
        <CobertaFrente T={T} y={1400} sobe={acorda * 26} />
      </Camada>
      <Vinheta o={0.55} cx={0.52} cy={0.4} />
      {!volta && <Aviso T={T} a={0.3} b={9} y={-6} />}
    </Palco>
  );
};
export const Flagrante: C = ({ T }) => <Abertura T={T} t0={0} />;
export const Volta: C = ({ T }) => <Abertura T={T} t0={46.55} volta />;

/** Tudo volta para trás até sobrar a janela de boas-vindas. */
export const Rebobina: C = ({ T }) => {
  const u = T - 3.2, r = clamp(u / 0.95), n = 46 * (1 - E.io(r)); const min = 3 * 60 + 7 - 720 * E.io(r); const mm = ((min % 1440) + 1440) % 1440; const hora = `${String(Math.floor(mm / 60)).padStart(2, '0')}:${String(Math.floor(mm % 60)).padStart(2, '0')}`; const w = mola(T, 3.85, 2.6, 7), rb = 1 - ramp(T, 4.05, 4.25);
  return (
    <Palco t={T} cam={{ x: 540, y: 960, z: 1 + ramp(u, 0, 1.6) * 0.05 }}>
      <Camada><Mesa T={T} /><Foco x={540} y={760} r={760} cor="#D9C6FF" o={0.55} />
        {w > 0.01 && <Janela x={540} y={770} s={Math.max(0.01, w)} w={860} h={700} titulo="Craude • teste de 24 horas" cor="#FF7A2B" tam={44}>
          <circle cx={430} cy={250} r={186} fill="#FFE3C7" /><Craude T={T} x={430} y={440} s={0.86} sombra={false} olhos="feliz" ligado={ramp(T, 4.1, 4.2)} maoD={[150, -100 + osc(T, 3, 18)]} formaD="aberta" rotD={-80} /><Txt x={430} y={550} tam={54}>Muito prazer!</Txt></Janela>}
        {n > 1.2 && <Cascata n={n} max={15} cx={540} cy={760} s={0.72 * (1 - ramp(r, 0.9, 1) * 0.6)} />}
        <Barra hora={hora} y={1640} />
      </Camada>
      {rb > 0 && <g opacity={rb}>{Array.from({ length: 9 }, (_, i) => { const y = (((i * 260 + T * 2600) % 2200) + 2200) % 2200 - 140; return <rect key={i} y={y} width={1080} height={16 + rand(i) * 40} fill="#fff" opacity={0.16 + rand(i + 3) * 0.16} />; })}<rect width={1080} height={1920} fill="#2A2044" opacity={0.14} /></g>}
      <Vinheta o={0.4} />
      <Etiqueta txt="12 HORAS ANTES" x={540} y={196} t={T} t0={3.3} tam={66} />
      <Aviso T={T} a={-1} b={4.9} y={40} />
    </Palco>
  );
};
/** O Craude se muda, com malinha e tapete. */
export const Mudanca: C = ({ T }) => {
  const c = 2.3, chega = 5.82, x0 = 800, x = T < chega ? x0 + (chega - T) * velocidade(c, 70) * 0.86 : x0; const f = T < chega ? (chega - T) * c : 0; const m = naMao(T, 0.6); const senta = kf(T, [[chega, 0], [chega + 0.08, 0.14], [chega + 0.3, 0, 'back']]);
  return (
    <Palco t={T} cam={{ x: 548 + ramp(T, 4.72, 6.7) * 24 + m.dx, y: 940 + m.dy, z: 1.04 + ramp(T, 5.6, 6.7) * 0.07 }} fundo="#5E86C9">
      <Camada prof={0.75}><QuartoB T={T} luz="tarde" /></Camada>
      <Tinta cor="#FFB56B" o={0.16} modo="multiply" /><Foco x={430} y={760} r={620} cor="#FFF0C8" o={0.6} />
      <Camada><Personagem d={NARRADOR} t={T} x={360} y={1532} s={1.2} sombra={false} vira={kf(T, [[4.8, -0.2], [5.7, 0.35]])} expr={[[0, 'radiante'], [5.2, 'feliz']]} fala={fala(T, 'n')} olhar={[0.6, 0.6]} p={{ maoE: [-150, 60 - pulso(T, 5.7, 0.5) * 60], maoD: [150, 100], formaE: 'joinha', rotE: -20, cabRot: osc(T, 1.2, 3), inclina: kf(T, [[5, -2], [6, 5]]) }} /></Camada>
      <Camada prof={1.04}><MesaB y={1240} />
        <g transform="translate(800 1366)"><path d="M-190 -14 H190 L216 34 H-216 Z" fill="#7A3FF2" {...S} /><Txt y={24} tam={38} cor="#fff">BEM-VINDO</Txt></g>
        <Craude T={T} x={x} y={1346} s={0.96} passo={f} inclina={T < chega ? -5 : 0} olhos={[[0, 'atento'], [chega + 0.2, 'feliz']]} ligado={1} cabY={senta * 60} olhar={[-0.4, -0.3]} maoE={T < chega ? [-140, 118] : [-150, 126]} maoD={T < chega ? [120, 80] : [150, -96 + osc(T, 3, 16) * ramp(T, chega + 0.2, chega + 0.4)]} formaD={T > chega + 0.2 ? 'aberta' : undefined} rotD={T > chega + 0.2 ? -76 : undefined}
          itemE={<g transform={`translate(0 24) rotate(${T < chega ? osc(T, c, 8) : eco(T, chega, 3, 5) * 12})`}><path d="M-26 6 Q0 -34 26 6" fill="none" {...S} strokeWidth={11} /><rect x={-74} y={4} width={148} height={100} rx={16} fill="#2E8F8A" {...S} strokeWidth={8} /><path d="M-40 4 V104 M40 4 V104" {...S} strokeWidth={6} /><circle cx={0} cy={54} r={17} fill={COR.amarelo} {...S} strokeWidth={5} /></g>} />
        <Poeira x={800} y={1346} p={(T - chega) / 0.4} s={0.6} />
      </Camada>
      <Vinheta o={0.36} cor="#5A2A1E" />
    </Palco>
  );
};
/** Enquanto o Craude se apresenta, ele cola a fita na webcam. Ninguém comenta. */
export const FitaNaCam: C = ({ T }) => {
  const fita = ramp(T, 7.55, 8.05, 'io'); const vai = kf(T, [[6.75, 0], [7.35, 1, 'out'], [8.35, 1], [8.75, 0.2, 'io']]); const hx = 860 - fita * -12 - vai * 78 + (T > 7.55 ? ramp(T, 7.55, 8.05, 'io') * 70 : 0);
  return (
    <Palco t={T} cam={{ x: 640 + ramp(T, 6.75, 9) * 14, y: 880, z: 1.2 }}>
      <Camada><QuartoA T={T} luz="tarde" fita={fita} led tela={<g><rect x={-300} y={-200} width={600} height={400} fill="#6B3BE4" /><Janela x={30} y={0} s={0.5} w={860} h={560} titulo="Craude • teste de 24 horas" cor="#FF7A2B" tam={44}><Txt x={430} y={230} tam={76}>Muito prazer!</Txt></Janela></g>} />
        <Personagem d={NARRADOR} t={T} x={1016} y={1420} s={1.24} sombra={false} vira={-0.55} expr={T < 8.1 ? 'foco' : 'feliz'} olhar={[-0.8, -0.2]} p={{ maoE: [(hx - 1016) / 1.24, (640 - 906 + (1 - vai) * 260) / 1.24], cotE: -0.7, formaE: 'aponta', rotE: 196, maoD: [110, 150], inclina: -5 * vai }} />
      </Camada>
      <Tinta cor="#FFB56B" o={0.14} modo="multiply" /><Foco x={400} y={820} r={560} cor="#FFF0C8" o={0.55} />
      <Camada prof={1.05}><Craude T={T} x={446} y={1236} s={1.36} olhos={[[0, 'normal'], [7.35, 'doce'], [8.0, 'atento']]} fala={fala(T, 'k')} olhar={[0.1, 0.1]} inclina={kf(T, [[6.8, 0], [7.0, 7, 'out'], [7.4, 0]])} cab={kf(T, [[7.5, 0], [8.0, 6]])} maoD={kf(T, [[6.8, 0], [7, 1], [8.7, 1], [8.95, 0]]) > 0.5 ? [120, 10 + osc(T, 1.4, 8)] : undefined} formaD={T > 6.9 && T < 8.8 ? 'aberta' : undefined} rotD={T > 6.9 && T < 8.8 ? -24 : undefined} /></Camada>
      <Vinheta o={0.4} cx={0.42} cy={0.44} cor="#5A2A1E" />
    </Palco>
  );
};
export const Nao: C = ({ T }) => (
  <Palco t={T} cam={{ x: 540, y: 860, z: 1.18 + ramp(T, 9, 10.1) * 0.06 }}>
    <Camada prof={0.75}><QuartoB T={T} luz="tarde" /><Sherex T={T} x={96} y={510} s={0.12} opaco={0.9} /></Camada><Tinta cor="#FFB56B" o={0.14} modo="multiply" /><Foco x={540} y={760} r={600} cor="#FFF0C8" o={0.6} />
    <Camada><Personagem d={NARRADOR} t={T} x={540} y={1600} s={1.46} sombra={false} expr={[[0, 'neutro'], [9.12, 'feliz'], [9.75, 'orgulho']]} fala={fala(T, 'n')} olhar={[0, 0.05]} p={{ maoE: [-60, 130], maoD: [60, 130], sq: 1 + pulso(T, 9.1, 0.25) * 0.04, cabRot: kf(T, [[9.08, 0], [9.2, -8], [9.4, 7], [9.62, 0]]) }} /></Camada>
    <Camada prof={1.04}><MesaB y={1250} /></Camada><Vinheta o={0.4} cor="#5A2A1E" />
  </Palco>
);
/** Meio segundo pensando, a verdade com educação e a aba cheia de erros sumindo. */
export const QueBom: C = ({ T }) => {
  const fecha = 12.42, k = ramp(T, fecha, fecha + 0.12, 'in'); const br = kf(T, [[11.9, 0], [12.35, 1, 'io'], [12.55, 1], [12.85, 0, 'io']]);
  return (
    <Palco t={T} cam={{ x: 640, y: 880, z: 1.4 + ramp(T, 10.05, 12.6) * 0.08 }}>
      <Camada><QuartoA T={T} luz="tarde" tela={<g><rect x={-300} y={-200} width={600} height={400} fill="#1D2347" /><g>{['#7BF5E3', '#FFC933', '#B48CFF', '#7BF5E3', '#FF8FB8', '#7BF5E3', '#FFC933'].map((c, i) => <path key={i} d={`M${-60 + (i % 3) * 30} ${-120 + i * 42} h${90 + rand(i) * 130}`} stroke={c} strokeWidth={13} strokeLinecap="round" />)}</g>
        {k < 1 && <g transform={`translate(190 -140) scale(${1 - k}) translate(-190 140)`}><Janela x={52} y={4} s={0.56} w={600} h={600} titulo="47 erros" cor={COR.vermelho} tam={50}>{[0, 1, 2, 3, 4, 5].map((i) => <g key={i} transform={`translate(40 ${64 + i * 78})`}><circle cx={20} r={24} fill={COR.vermelho} {...S} strokeWidth={5} /><path d="M11 -9 l18 18 M29 -9 l-18 18" stroke="#fff" strokeWidth={8} strokeLinecap="round" /><path d={`M70 0 h${220 + rand(i) * 230}`} stroke="#F0483E" strokeOpacity={0.55} strokeWidth={18} strokeLinecap="round" /></g>)}</Janela></g>}</g>} />
        <Sherex T={T} x={976} y={1150} s={0.15} opaco={0.95} olhar={[-0.6, -0.4]} /></Camada>
      <Tinta cor="#FFB56B" o={0.12} modo="multiply" /><Foco x={400} y={820} r={560} cor="#FFF0C8" o={0.5} />
      <Camada><Craude T={T} x={480} y={1216} s={1.14} pensa={T < 10.44 ? 1 : 0} olhos={[[0, 'feliz'], [11.2, 'doce'], [12.75, 'normal']]} fala={fala(T, 'k')} olhar={[kf(T, [[11.9, 0], [12.2, 0.9], [12.6, 0.9], [12.8, 0]]), 0]} cab={kf(T, [[10.44, 0], [10.6, -6, 'out'], [11.2, 0], [12.9, 3]])} maoD={[31 + br * 310, 122 - br * 372]} formaD={br > 0.15 ? 'aponta' : undefined} rotD={br > 0.15 ? -10 : undefined} /></Camada>
      <Vinheta o={0.42} cx={0.4} cy={0.44} cor="#5A2A1E" />
    </Palco>
  );
};
const Foto: React.FC<{ T: number; t0: number; x: number; y: number; rot: number; cor: string; id: string; children: React.ReactNode; leg: string }> = ({ T, t0, x, y, rot, cor, id, children, leg }) => { if (T < t0) return null; const u = T - t0, s = kf(u, [[0, 1.9], [0.12, 0.96, 'in'], [0.22, 1.03], [0.32, 1]]); return <g transform={`translate(${x} ${y}) rotate(${rot + eco(T, t0 + 0.12, 4, 7) * 4}) scale(${s})`}><rect x={-262} y={-262} width={540} height={590} fill={COR.linha} opacity={0.4} /><rect x={-274} y={-280} width={548} height={590} rx={10} fill="#FFFDF6" {...S} strokeWidth={9} /><clipPath id={id}><rect x={-246} y={-252} width={492} height={450} rx={6} /></clipPath><g clipPath={`url(#${id})`}><rect x={-260} y={-260} width={520} height={480} fill={cor} />{children}</g><rect x={-246} y={-252} width={492} height={450} rx={6} fill="none" {...S} /><Txt y={266} tam={46}>{leg}</Txt></g>; };
/** Currículo do especialista: três brigas com máquinas. */
export const Especialista: C = ({ T }) => (
  <Palco t={T} cam={{ x: 540, y: 960, z: 1 + ramp(T, 13, 16.5) * 0.05 }} tremor={(pulso(T, 13.62, 0.2) + pulso(T, 14.32, 0.2) + pulso(T, 15.02, 0.2)) * 8}>
    <Camada prof={0.6}><Raios t={T} c1="#5B2FD0" c2="#6B3BE4" cy={860} centro="#C9A8FF" /></Camada>
    <Camada>
      <Foto T={T} t0={13.5} x={294} y={560} rot={-6} cor="#FFD98A" id="ft1" leg="vs. aspirador"><Gato T={T} x={-70} y={-40} s={0.62} expr="furia" fala={0.5 + 0.4 * osc(T, 2.4)} semPisca olhar={[0.8, 0.8]} pataD={[270, 150]} aponta /><g transform={`translate(${132 + osc(T, 3, 7)} 130)`}><ellipse cy={26} rx={104} ry={34} fill={COR.linha} opacity={0.3} /><path d="M-100 0 V20 Q0 62 100 20 V0 Z" fill="#8F96B5" {...S} /><ellipse rx={100} ry={36} fill="#DDE3F5" {...S} /><circle cx={-24} cy={-4} r={9} fill="#3FC1C9" /><circle cx={24} cy={-4} r={9} fill="#3FC1C9" /><path d="M-12 12 Q0 6 12 12" fill="none" {...S} strokeWidth={5} /></g></Foto>
      <Foto T={T} t0={14.2} x={794} y={690} rot={5} cor="#9FE3D6" id="ft2" leg="vs. caixinha"><Gato T={T} x={-60} y={-30} s={0.62} expr={[[0, 'choque'], [14.9, 'furia']]} fala={T > 14.9 ? 0.6 + 0.3 * osc(T, 2.7) : 0} semPisca olhar={[0.9, 0.5]} /><g transform="translate(150 60)"><path d="M-62 -80 V110 Q0 142 62 110 V-80 Z" fill="#4F4776" {...S} /><ellipse cy={-80} rx={62} ry={22} fill="#3C3560" {...S} /><ellipse cy={-80} rx={44} ry={13} fill="none" stroke="#6FE9FF" strokeWidth={9} opacity={0.6 + 0.4 * osc(T, 2)} /><g transform={`translate(-8 -190) scale(${mola(T, 14.55, 3, 8)})`}><path d="M-96 -46 H86 Q104 -46 104 -28 V24 Q104 42 86 42 H20 L6 74 L-14 42 H-96 Q-112 42 -112 24 V-28 Q-112 -46 -96 -46 Z" fill="#fff" {...S} strokeWidth={6} /><Txt x={-4} y={14} tam={40}>calma.</Txt></g></g></Foto>
      <Foto T={T} t0={14.9} x={316} y={1136} rot={-3} cor="#FFB3C7" id="ft3" leg="vs. torradeira"><Gato T={T} x={-64} y={-30} s={0.62} expr="magoado" olhar={[0.6, 0.5]} semPisca /><g transform="translate(142 90)"><path d="M-92 60 V-40 Q-92 -72 -58 -72 H58 Q92 -72 92 -40 V60 Z" fill="#E6EAF6" {...S} strokeWidth={8} /><path d="M-64 -72 H64" {...S} strokeWidth={15} />{T > 15.5 && <g transform={`translate(0 ${-90 - Math.sin(clamp((T - 15.5) / 0.8) * Math.PI) * 110}) rotate(${(T - 15.5) * 90})`}><path d="M-44 40 V-20 Q-60 -52 -24 -54 H24 Q60 -52 44 -20 V40 Z" fill="#E0A458" {...S} /></g>}<rect x={-50} y={-30} width={100} height={52} rx={10} fill="#1D2347" {...S} strokeWidth={5} /><Txt y={10} tam={36} cor="#7BF5E3">1 x 0</Txt></g></Foto>
    </Camada>
    <Vinheta o={0.42} /><Etiqueta txt="ESPECIALISTA" x={540} y={196} t={T} t0={13.12} tam={76} />
  </Palco>
);
const COMENT = [{ t: 16.9, nome: 'bia.exe', txt: 'chegou bravo', cor: '#FF8FB8' }, { t: 18.3, nome: 'tostado7', txt: 'baixa o volume', cor: '#FFC933' }, { t: 22.5, nome: 'bia.exe', txt: 'ih', cor: '#FF8FB8' }, { t: 22.82, nome: 'zé do lag', txt: 'hoje ele pede demissão', cor: '#7BF5E3' }];
/** Chamada + botão PUBLICAR. Três enquadramentos do mesmo cenário. */
export const Publicar: C = ({ T }) => {
  const g = fala(T, 'g'), cl = 22.22, ok = T > cl; const cam = T < 18.95 ? { x: 540, y: 884, z: 1.03 + g * 0.02 } : T < 21.45 ? { x: 446, y: 1090, z: 1.36 + ramp(T, 18.95, 21.4) * 0.06 } : { x: 540, y: 880, z: 1.05 + ramp(T, 22.3, 23.45) * 0.03 };
  const desv = kf(T, [[16.5, 0], [18.3, 70, 'out'], [18.5, 74], [18.72, -12, 'out'], [18.86, 0]]); const oc = kf(T, [[21.5, 0], [21.72, 0], [21.95, 1, 'back']]); const pat = T > 21.45 && T < 22.35; const ap = pulso(T, cl - 0.07, 0.2); const br = kf(T, [[21.6, 0], [22.15, 0.8, 'io'], [cl, 1, 'in'], [22.5, 1], [22.9, 0.1, 'io']]);
  return (
    <Palco t={T} cam={cam} tremor={g * 4}>
      <Camada prof={0.9}><Mesa T={T} /><Foco x={540} y={640} r={800} cor="#D9C6FF" o={0.5} /></Camada>
      <Camada>
        <Chamada T={T} x={540 + desv} y={620} w={900} h={840} s={mola(T, 16.36, 3, 9)} rot={desv * 0.03} grita={g} semBotoes chat={<Chat T={T} ms={COMENT} x={-416} y={296} w={620} s={0.95} />}
          frente={T > 18.32 && T < 18.95 ? <g transform={`translate(${-466 + (1 - ramp(T, 18.32, 18.44, 'out')) * 90} 90)`}><Pata rot={-84} /></g> : undefined}>
          <Gato T={T} x={60} y={-20} s={0.98} expr={[[0, 'mandao'], [16.6, 'furia'], [18.72, 'mandao'], [21.5, 'esnobe'], [22.05, 'mandao'], [cl + 0.12, 'choque'], [22.6, 'vazio']]} fala={T > 22.02 && T < cl + 0.08 ? 0.3 : g} oculos={oc} semPisca olhar={T < 21.9 ? [0, 0.1] : [-0.1, 0.55]} cab={kf(T, [[21.5, 0], [21.9, -5], [22.1, 0]])} pataD={pat ? [kf(T, [[21.45, 190], [21.7, 142, 'out'], [22.05, 138], [22.35, 220, 'in']]), kf(T, [[21.45, 330], [21.7, 42, 'out'], [21.95, 14, 'out'], [22.05, 20], [22.35, 380, 'in']])] : T < 18.9 ? [262, 160 - g * 70] : undefined} aponta={T < 18.9 || pat} />
        </Chamada>
        <Janela x={712} y={1226} w={600} h={300} titulo="meu_jogo.exe" cor="#2E8F8A" tam={40}><g transform={`translate(300 ${106 + ap * 10}) scale(${1 - ap * 0.06})`}><rect x={-240} y={-56} width={480} height={124} rx={40} fill={COR.linha} /><rect x={-240} y={-72 + ap * 12} width={480} height={124} rx={40} fill={ok ? COR.amareloForte : '#4FBF67'} {...S} strokeWidth={9} /><Txt y={14 + ap * 12} tam={64} cor={ok ? COR.linha : '#fff'} borda={ok ? undefined : COR.linha}>{ok ? 'NO AR!' : 'PUBLICAR'}</Txt></g></Janela>
        <Craude T={T} x={236} y={1390} s={0.9} pensa={T > 18.7 && T < 19.15 ? 1 : 0} olhos={[[0, 'normal'], [19.15, 'atento'], [20.2, 'doce'], [21.5, 'normal'], [cl, 'feliz']]} fala={fala(T, 'k')} olhar={[T > 21.5 ? 0.7 : 0.2, T < 18.9 ? -0.7 : -0.2]} cab={kf(T, [[19.2, -5], [20.2, 7, 'io'], [21.4, 0]])} maoD={T > 21.5 ? [31 + br * 240, 122 - br * 150] : T > 19.2 && T < 21.3 ? [116, 24 + osc(T, 1.2, 9)] : undefined} formaD={T > 21.6 && T < 22.9 ? 'aponta' : T > 19.2 && T < 21.3 ? 'aberta' : undefined} rotD={T > 21.6 && T < 22.9 ? 8 : T > 19.2 && T < 21.3 ? -30 : undefined} maoE={T > 20 && T < 21.3 ? [-116, 30 + osc(T, 1.2, 9, 0.5)] : undefined} formaE={T > 20 && T < 21.3 ? 'aberta' : undefined} rotE={T > 20 && T < 21.3 ? 210 : undefined} />
      </Camada>
      {g > 0.2 && <LinhasVel t={T} ang={90} o={0.1} n={8} />}
      <Vinheta o={0.42} />
    </Palco>
  );
};
