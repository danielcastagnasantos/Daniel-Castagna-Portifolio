import React from 'react';
import { Camada, Palco } from '../../../camera/Camera';
import { caminhada, clamp, eco, kf, kf2, mix, mola, osc, ramp } from '../../../animations/anim';
import { COR } from '../../../config/tema';
import { CLI1, CRIANCA, DONATHOR, ELEGANTE, JOAQUIM, LEO, MARCIA, VET, VOVO1 } from '../../../config/personagens';
import { Personagem, poseAndar } from '../../../characters/Personagem';
import { CabecaOrelha, Orelha } from '../../../characters/Orelha';
import { Comodo, Janela, QuintalFesta } from '../../../environments/Vizinhanca';
import { Quintal } from '../../../environments/Interiores';
import { Ceu, Morros } from '../../../environments/Cidade';
import { BalaoFesta, Bolo, Cadeira, ChapeuFesta, Cracha, Envelope, Gravata, Lembrancinha, Moldura, Txt } from '../../../props/Festa';
import { Confete, Foco, LinhasVel, Tinta, Vinheta } from '../../../effects/Efeitos';
import { boca } from '../voz';
import { C, naMao, Riscos, S, Social } from './comum';

/** 0 – 2,4 · cinco retratos de família batem na parede; o quinto cobre a foto do Léo */
export const Retratos: C = ({ T }) => {
  const F: [number, number, number, number, any, string, React.ReactNode, any][] = [
    [212, 420, -5, 1.05, MARCIA, '#BDEBFA', <ChapeuFesta key="a" y={-112} s={0.9} rot={8} />, 'feliz'],
    [868, 420, 4, 1.24, DONATHOR, '#FFE08A', undefined, 'heroi'],
    [196, 858, 4, 1.44, CRIANCA, '#FFC9DC', undefined, 'linguinha'],
    [884, 858, -4, 1.64, JOAQUIM, '#CFE7B8', undefined, 'satisfeito'],
    [540, 372, 2, 1.96, VET, '#D9C6FF', undefined, 'inocente']];
  const pt = F.map((f) => f[3]); const sus = pt.reduce((a, q) => a + eco(T, q, 5, 9), 0);
  return (
    <Palco t={T} cam={{ x: 540, y: kf(T, [[0, 905], [0.9, 900], [1.96, 950, 'out'], [2.4, 955]]), z: kf(T, [[0, 1.22], [0.9, 1.16, 'lin'], [1.64, 1.02, 'out'], [1.92, 1.0], [2.02, 1.09, 'back'], [2.4, 1.12]]) }} tremor={pt.reduce((a, q) => a + (T > q ? 13 * Math.exp(-12 * (T - q)) : 0), 0)}>
      <Camada prof={0.9}><Comodo parede="#7F6BE0" listra="#8E7BEA" roda="#5B47B8" chao="#C98A5E" /></Camada>
      <Camada>
        <Foco x={540} y={760} r={820} cor="#FFF3C9" o={0.45} />
        <Moldura id="m0" x={540} y={400} w={430} h={470} rot={eco(T, 1.96, 3, 3) * 5} placa="MEU CACHORRO" fundo="#FFD9A0"><Personagem d={LEO} t={T} x={-84} y={420} s={0.62} expr="radiante" sombra={false} /><Orelha t={T} x={92} y={214} s={0.8} expr="linguinha" sombra={false} /></Moldura>
        {F.map(([x, y, r, q, d, fundo, ch, ex], i) => { if (T < q - 0.12) return null; const p = ramp(T, q - 0.12, q, 'in'); const s = mix(2.5, 1, p) * (1 + eco(T, q, 5, 8) * 0.05); const ult = i === 4; return <Moldura key={i} id={`m${i + 1}`} x={x} y={y} s={s * (ult ? 1.24 : 1)} rot={r + eco(T, q, 2.6, 4) * 9} w={340} h={390} cor={['#19A79A', '#F2317F', '#FF8A3D', '#7A5A3C', '#59C3B4'][i]} fundo={fundo} placa={`FAMÍLIA Nº ${i + 1}`}><Personagem d={d} t={T} x={-62} y={d.id === 'crianca' ? 250 : 340} s={d.id === 'crianca' ? 0.66 : 0.56} expr="radiante" sombra={false} /><Orelha t={T + i} x={78} y={186} s={0.66} expr={ex} sombra={false} acess={ch} /></Moldura>; })}
        <Personagem d={LEO} t={T} x={540} y={1830} s={1.12} expr={[[0, 'decepcao'], [0.7, 'desconfianca'], [1.05, 'surpresa'], [1.44, 'susto'], [1.96, 'desespero']]} fala={boca(T, 0, 2.35)} olhar={T < 0.9 ? [0, 0] : [[-0.8, -0.7], [0.8, -0.7], [-0.9, -0.1], [0.9, -0.1], [0, -1]][clamp(pt.filter((q) => T > q).length - 1, 0, 4)] as [number, number]} p={{ maoE: [-120, T > 1 ? 60 : 190], maoD: [120, T > 1 ? 60 : 190], formaE: 'aberta', formaD: 'aberta', sq: 1 - sus * 0.05, cabY: -sus * 6 }} tremor={T > 1.9 ? 1 : 0} />
      </Camada>
      {pt.map((q, i) => <Riscos key={i} T={T} t0={q} x={F[i][0]} y={F[i][1]} r={210} />)}
      <Vinheta o={0.4} />
    </Palco>
  );
};
/** 2,4 – 5,1 · o envelope abre e a foto do aniversariante sobe */
export const Convite: C = ({ T }) => {
  const abre = ramp(T, 2.75, 3.1, 'io'), sobe = kf(T, [[3.1, 0], [3.38, 0.28, 'back'], [3.95, 0.3], [4.18, 1.62, 'back']]);
  return (
    <Palco t={T} cam={{ x: 540, y: kf(T, [[2.4, 1060], [3.9, 1030], [4.2, 850, 'io'], [5.1, 830]]), z: kf(T, [[2.4, 1.12], [3.9, 1.18, 'lin'], [4.2, 1.22, 'back'], [5.1, 1.32, 'lin']]) }} tremor={T > 4.16 ? 8 * Math.exp(-7 * (T - 4.16)) : 0}>
      <Camada prof={0.85}><Comodo parede="#FFD9A0" listra="#FFCE86" roda="#C98A5E" chao="#E3A871"><Janela x={60} y={360} /></Comodo></Camada>
      <Camada>
        <Personagem d={LEO} t={T} x={810} y={1740} s={1.0} vira={-0.45} expr={[[0, 'neutro'], [3.0, 'surpresa'], [4.22, 'susto'], [4.75, 'confusao']]} fala={boca(T, 2.4, 5.1)} olhar={[-0.8, mix(0.4, -0.2, sobe)]} p={{ maoE: [-270, -30], maoD: [60, 60], formaE: 'relax', naFrente: true, cabRot: eco(T, 4.18, 3, 6) * -6 }} />
        <g transform={`translate(396 1190) rotate(${osc(T, 0.5, 2) - 4}) scale(${mola(T, 2.4, 2.6, 7) * 0.92})`}>
          <Envelope abre={abre} sobe={sobe}><g transform="translate(0 200)"><rect x={-262} y={-250} width={524} height={560} rx={14} fill="#FFFDF2" {...S} /><Txt y={-176} tam={58} cor={COR.vermelho}>CONVITE</Txt><circle cy={-10} r={132} fill="#7FD1C7" {...S} /><clipPath id="cv"><circle cy={-10} r={129} /></clipPath><g clipPath="url(#cv)"><CabecaOrelha t={T} y={20} s={0.94} expr="linguinha" acess={<ChapeuFesta y={-108} s={0.72} rot={6} />} /></g><Txt y={176} tam={46}>ANIVERSÁRIO</Txt><Txt y={222} tam={34} cor={COR.roxo} peso={800}>TRAJE: SOCIAL</Txt></g></Envelope>
        </g>
      </Camada>
      <Riscos T={T} t0={4.16} x={400} y={760} r={330} /><Vinheta o={0.32} />
    </Palco>
  );
};
/** 5,1 – 7,0 · entrevista de documentário: dois zooms desajeitados e o olhar para a câmera */
export const Convidado: C = ({ T }) => {
  const m = naMao(T); const z = kf(T, [[5.1, 1.0], [5.3, 1.0], [5.42, 1.3, 'out'], [5.8, 1.3], [5.92, 1.86, 'out'], [6.02, 1.74], [6.44, 1.74], [6.52, 2.06, 'out'], [6.66, 1.98], [7, 1.98]]);
  return (
    <Palco t={T} cam={{ x: 540 + m.dx + kf(T, [[5.8, 0], [5.92, 26, 'out'], [6.1, 0]]), y: kf(T, [[5.1, 1060], [5.42, 1080], [5.92, 1110, 'out'], [6.05, 1090], [7, 1090]]) + m.dy, z, rot: osc(T, 0.4, 0.5) }}>
      <Camada prof={0.7} desf={5}><Comodo parede="#B9C4CE" listra="#C6D0D9" roda="#8E9BA8" chao="#7F8894"><Janela x={620} y={320} cort="#8FA0B2" /><g transform="translate(130 1290)"><path d="M-70 0 L-54 -130 H54 L70 0 Z" fill="#D9674E" {...S} />{[-60, -28, 0, 30, 62].map((a) => <path key={a} d="M0 -120 C-34 -240 -20 -330 0 -380 C20 -330 34 -240 0 -120 Z" transform={`rotate(${a} 0 -120)`} fill="#4FBF67" {...S} />)}</g></Comodo></Camada>
      <Camada>
        <rect x={330} y={900} width={420} height={700} rx={60} fill="#5C7CFA" {...S} strokeWidth={9} />
        <Personagem d={LEO} t={T} x={540} y={1720} s={1.06} vira={kf(T, [[5.1, 0.5], [5.36, 0.5], [5.46, 0]])} expr={[[0, 'decepcao'], [5.75, 'susto'], [6.3, 'decepcao']]} fala={boca(T, 5.1, 6.6)} olhar={kf2(T, [[5.1, [0.8, 0]], [5.36, [0.8, 0]], [5.46, [0, 0]], [7, [0, 0]]])} semPisca={T > 6.2 && T < 6.8} p={{ maoE: [-110, 200], maoD: [110, 200], cabRot: eco(T, 5.86, 3, 6) * 4 }} peito={<Cracha txt="CONVIDADO" rot={-3} s={0.94} />} />
      </Camada>
      <g opacity={ramp(T, 5.14, 5.24)} transform="translate(0 -960)"><rect x={60} y={1216} width={690} height={132} rx={10} fill={COR.linha} opacity={0.92} /><rect x={60} y={1216} width={18} height={132} fill={COR.amarelo} /><Txt x={108} y={1274} tam={54} meio={false} cor="#fff">LÉO</Txt><Txt x={108} y={1326} tam={39} meio={false} cor={COR.amarelo} peso={700}>ex-único dono do cachorro</Txt><circle cx={980} cy={1110} r={20} fill={Math.floor(T * 2) % 2 ? '#F0483E' : '#7A2A2A'} /><Txt x={940} y={1126} tam={44} fim cor="#fff" borda={COR.linha}>REC</Txt></g>
      <Vinheta o={0.42} />
    </Palco>
  );
};
/** 7,0 – 9,7 · dona Márcia brota atrás da cerca */
export const Vizinha: C = ({ T }) => {
  const sb = kf(T, [[7.5, 760], [7.9, 0, 'back'], [9.7, 0]]); const av = kf2(T, [[8.6, [170, 130]], [8.85, [190, -120], 'back'], [9.7, [190, -120]]]);
  return (
    <Palco t={T} cam={{ x: kf(T, [[7, 500], [7.6, 510], [7.95, 600, 'io'], [9.7, 620]]), y: kf(T, [[7, 1040], [8.0, 940, 'io'], [9.7, 930]]), z: kf(T, [[7, 1.16], [7.6, 1.18], [7.95, 1.02, 'back'], [9.7, 1.16, 'lin']]) }}>
      <Camada prof={0.15}><Ceu t={T} /></Camada><Camada prof={0.4}><Morros y={900} /></Camada>
      <Camada prof={0.98}>
        <g transform={`translate(0 ${sb})`}><Personagem d={MARCIA} t={T} x={700} y={1240} s={1.08} expr={[[0, 'radiante'], [8.7, 'feliz']]} vira={-0.35} olhar={[-0.6, 0.3]} fala={T > 8.6 && T < 9.6 ? Math.max(0, osc(T, 3, 0.8)) : 0} p={{ maoD: av, formaD: 'aberta', rotD: -80 + osc(T, 2.4, 18), cotD: -1, maoE: [-140, 130], formaE: 'punho', inclina: osc(T, 1.2, 2.4) }} chapeu={<g>{[[-110, -118], [-40, -160], [40, -160], [110, -118]].map(([a, b], i) => <g key={i} transform={`translate(${a} ${b}) rotate(${a * 0.3})`}><rect x={-38} y={-24} width={76} height={48} rx={22} fill={['#FF8FB8', '#FFD93B'][i % 2]} {...S} strokeWidth={6} /><path d="M-18 -22 V22 M2 -22 V22 M20 -22 V22" stroke={COR.linha} strokeOpacity={0.4} strokeWidth={5} /></g>)}</g>} /></g>
        <g transform="translate(0 190)"><Quintal t={T} nome="ORELHA" varal={false} /></g>
      </Camada>
      <Camada><Personagem d={LEO} t={T} x={250} y={1760} s={0.98} vira={0.4} expr={[[0, 'neutro'], [7.7, 'surpresa'], [8.4, 'confusao']]} fala={boca(T, 7, 9.5) * 0.8} olhar={[0.7, -0.4]} p={{ maoE: [-90, 170], maoD: kf2(T, [[7, [100, 180]], [7.7, [100, 180]], [7.85, [120, 40], 'back']]), formaD: 'aberta', inclina: -eco(T, 7.75, 2.4, 5) * 8, sq: 1 - Math.max(0, eco(T, 7.74, 3, 7)) * 0.08 }} />
        <g transform="translate(110 1810) scale(1.2)"><rect x={-90} y={-160} width={180} height={150} rx={20} fill="#8FC1F5" {...S} /><path d="M80 -120 L170 -190 M150 -206 l40 26" {...S} strokeWidth={14} /></g></Camada>
      <Vinheta o={0.26} />
    </Palco>
  );
};
/** 9,7 – 12,1 · como o Léo imaginou o Roberto */
export const Roberto: C = ({ T }) => {
  const b = mola(T, 9.9, 2.4, 7); const v = T > 11.3;
  return (
    <Palco t={T} cam={{ x: 540, y: kf(T, [[9.7, 1000], [11.1, 960], [11.36, 720, 'io'], [12.1, 700]]), z: kf(T, [[9.7, 1.06], [11.1, 1.1, 'lin'], [11.36, 1.42, 'back'], [12.1, 1.5, 'lin']]) }}>
      <Camada><rect x={-500} y={-600} width={2100} height={3200} fill="#8E7BEA" />{Array.from({ length: 14 }, (_, i) => <circle key={i} cx={(i * 257) % 1300 - 100} cy={(i * 409) % 1900} r={70 + (i % 3) * 40} fill="#9C8AF2" />)}
        <Personagem d={LEO} t={T} x={540} y={1960} s={1.02} expr={[[0, 'neutro'], [10.6, 'feliz']]} olhar={[0, -0.9]} fala={boca(T, 9.7, 12)} p={{ maoD: [40, -40], cotD: -1, naFrente: true, formaD: 'punho', maoE: [-60, 150], cabRot: -4 }} />
        <g transform={`translate(540 640) scale(${b})`}><circle cx={-60} cy={560} r={22} fill="#fff" {...S} /><circle cx={-20} cy={490} r={38} fill="#fff" {...S} /><path d="M-400 90 C-500 20 -470 -170 -330 -190 C-330 -340 -110 -400 0 -310 C110 -400 330 -340 330 -190 C470 -170 500 20 400 90 C420 260 240 380 110 340 C40 430 -90 420 -130 340 C-290 390 -430 250 -400 90 Z" fill="#fff" {...S} strokeWidth={11} />
          <g transform={`translate(0 ${osc(T, 0.5, 5)}) scale(${1 + eco(T, 11.37, 3, 6) * 0.07})`}>
            <path d="M-210 330 C-230 170 -120 110 0 110 C120 110 230 170 210 330 Z" fill="#2A2044" {...S} /><path d="M-60 116 L0 250 L60 116 Z" fill="#fff" {...S} /><g transform="translate(0 150)"><path d="M0 0 L-64 -32 V32 Z M0 0 L64 -32 V32 Z" fill={COR.vermelho} {...S} /><circle r={15} fill={COR.vermelho} {...S} /></g>
            <path d="M-150 -170 C-220 -200 -240 -110 -186 -70 Z M150 -170 C220 -200 240 -110 186 -70 Z" fill="#8E95A8" {...S} /><path d="M0 -210 C120 -210 176 -130 176 -40 C216 10 200 110 130 124 C80 140 -80 140 -130 124 C-200 110 -216 10 -176 -40 C-176 -130 -120 -210 0 -210 Z" fill="#A9B0C2" {...S} strokeWidth={9} /><path d="M-128 40 C-128 -30 -50 -30 0 -4 C50 -30 128 -30 128 40 C128 110 40 104 0 60 C-40 104 -128 110 -128 40 Z" fill="#fff" {...S} />{[-1, 1].map((l) => <path key={l} d={`M${l * 60} 76 l${l * 12} -34 l${l * 14} 28`} fill="#fff" {...S} strokeWidth={5} />)}<path d="M-34 -26 Q0 -48 34 -26 Q26 10 0 14 Q-26 10 -34 -26 Z" fill="#2A1A2A" />
            <circle cx={-74} cy={-88} r={30} fill="#fff" {...S} /><circle cx={-70} cy={-82} r={15} fill={COR.linha} /><path d="M-116 -116 L-36 -108" {...S} strokeWidth={14} /><path d="M36 -116 L116 -124" {...S} strokeWidth={14} /><circle cx={76} cy={-88} r={42} fill="#CFEFFF" stroke="#E0A020" strokeWidth={13} /><circle cx={76} cy={-88} r={48} fill="none" {...S} strokeWidth={5} /><circle cx={78} cy={-84} r={16} fill={COR.linha} /><path d="M118 -80 Q170 20 130 160" fill="none" stroke="#E0A020" strokeWidth={7} strokeDasharray="4 10" strokeLinecap="round" />
            <g transform="translate(0 -196) rotate(-5)"><path d="M-150 6 H150" {...S} strokeWidth={34} /><path d="M-96 0 L-100 -170 H100 L96 0 Z" fill="#2A2044" {...S} /><rect x={-98} y={-50} width={196} height={34} fill={COR.vermelho} /></g>
          </g></g>
        {v && <g transform={`translate(540 905) rotate(-4) scale(${mola(T, 11.37, 3, 8)})`}><rect x={-250} y={-66} width={500} height={132} rx={30} fill={COR.amareloForte} {...S} strokeWidth={10} /><Txt y={30} tam={86}>ROBERTO?</Txt></g>}
      </Camada><Vinheta o={0.3} />
    </Palco>
  );
};
/** 12,1 – 15,1 · chicotes: balão, bolo, faixa, lembrancinha */
export const Chegada: C = ({ T }) => {
  const P: [number, number, number, number][] = [[12.1, 540, 1000, 1.0], [12.66, 540, 1000, 1.05], [12.8, 1960, 640, 1.5], [13.2, 1990, 640, 1.56], [13.34, 2900, 1080, 1.6], [13.54, 2920, 1080, 1.66], [13.68, 3860, 700, 1.24], [14.08, 3890, 700, 1.28], [14.24, 4800, 1130, 1.62], [15.1, 4820, 1120, 1.8]];
  const k = (j: 1 | 2 | 3) => kf(T, P.map((p, i) => [p[0], p[j], i % 2 === 0 && i ? 'io' : 'lin'] as any)); const mov = [12.66, 13.2, 13.54, 14.08].some((q) => T > q && T < q + 0.15);
  return (
    <Palco t={T} cam={{ x: 540, y: k(2), z: k(3) }}>
      <QuintalFestaSimples T={T} />
      <Camada><g transform={`translate(${540 - k(1)} 0)`}>
        <Personagem d={LEO} t={T} x={560} y={1660} s={0.96} vista="lado" expr={[[0, 'feliz'], [12.6, 'surpresa']]} vira={0.6} fala={boca(T, 12.1, 13)} p={T < 12.5 ? poseAndar(caminhada(T * 1.3, 90, 40), LEO.tronco, 0.8) : { maoD: [110, 40], formaD: 'aberta', maoE: [-40, 180] }} />
        {[[1700, 860, 0], [1870, 760, 1], [2060, 720, 2], [2230, 850, 3], [1780, 1010, 4], [2140, 1010, 5], [1960, 950, 1]].map(([x, y, c], i) => <BalaoFesta key={i} x={x} y={y + 40 * (1 - mola(T, 12.72 + i * 0.03, 2.6, 7))} t={T} seed={i} cor={['#F0483E', '#FFC933', '#7A3FF2', '#3FC1C9', '#4FBF67', '#FF5FA2'][c]} s={1.25} />)}
        <g transform="translate(2920 1290)"><rect x={-420} y={-20} width={840} height={600} fill="#fff" {...S} /><Bolo t={T} y={-30} s={1.5 * (1 + eco(T, 13.36, 4, 7) * 0.05)} velas={3} nome="ROBERTO" /></g>
        <g transform={`translate(3890 640) rotate(${osc(T, 0.4, 1.4) + eco(T, 13.7, 3, 5) * 5}) scale(.86)`}><path d="M-480 -120 Q0 40 480 -120" {...S} fill="none" />{'ROBERTO'.split('').map((l, i) => { const x = -390 + i * 130, y = -96 + (1 - Math.pow((i - 3) / 3, 2)) * 62; return <g key={i} transform={`translate(${x} ${y}) rotate(${osc(T, 0.7, 5, i * 0.17)})`}><path d="M-60 0 H60 V130 L0 172 L-60 130 Z" fill={['#F0483E', '#FFC933', '#7A3FF2', '#3FC1C9', '#4FBF67', '#FF5FA2', '#F08A24'][i]} {...S} /><Txt y={106} tam={92} cor="#fff" borda={COR.linha}>{l}</Txt></g>; })}</g>
        <g transform="translate(4820 1330)"><rect x={-460} y={0} width={920} height={600} fill="#FFE08A" {...S} />{[-240, 240].map((x, i) => <Lembrancinha key={i} x={x} y={6} s={1.0} cor={['#B79CF0', '#F48C7F'][i]} />)}<Lembrancinha y={16} s={1.35 * (1 + eco(T, 14.26, 4, 7) * 0.06)} rosto={<g><clipPath id="lb"><circle cy={-84} r={59} /></clipPath><g clipPath="url(#lb)"><CabecaOrelha t={T} y={-74} s={0.42} expr="heroi" /></g></g>} />{T > 14.62 && <g transform={`translate(150 -230) scale(${mola(T, 14.62, 3, 7)})`}><Txt tam={170} cor={COR.amareloForte} borda={COR.linha} rot={10}>?</Txt></g>}</g>
      </g></Camada>
      {mov && <LinhasVel t={T} o={0.75} />}<Vinheta o={0.24} />
    </Palco>
  );
};
const QuintalFestaSimples: C = ({ T }) => <QuintalFesta t={T} mesa={-999} cacho={false} faixa="" />;
/** 15,1 – 19,7 · a cadeira gira devagar; o rosto; depois a gravata */
export const Trono: C = ({ T }) => {
  const g = ramp(T, 16.72, 17.12, 'io'), frente = g > 0.5, sx = Math.abs(Math.cos(g * Math.PI)); const grav = T > 18.3;
  const y = kf(T, [[15.1, 1060], [16.7, 1010, 'lin'], [17.14, 960, 'io'], [18.26, 950], [18.42, 1246, 'out'], [18.5, 1222], [19.0, 1220], [19.7, 1212]]), z = kf(T, [[15.1, 0.96], [16.7, 1.2, 'lin'], [17.14, 1.62, 'back'], [18.26, 1.78, 'lin'], [18.42, 2.9, 'out'], [19.7, 3.12, 'lin']]);
  return (
    <Palco t={T} cam={{ x: 540, y, z }} tremor={(T > 17.1 ? 10 * Math.exp(-7 * (T - 17.1)) : 0) + (T > 18.42 ? 14 * Math.exp(-7 * (T - 18.42)) : 0)}>
      <QuintalFesta t={T} mesa={1180} />
      <Camada>
        <Foco x={540} y={1050} r={620} cor="#FFF3C0" o={0.6} />
        <g transform={`translate(540 1420) scale(${Math.max(0.04, sx)} 1)`}>{frente ? <><Cadeira /><Social t={T} y={-10} sombra={false} expr={[[0, 'neutro'], [17.3, 'heroi'], [18.0, 'satisfeito']]} olhar={[0, 0]} rabo={0} bal={eco(T, 18.42, 1.6, 2.4) * 24 + osc(T, 0.5, 2)} acess={<ChapeuFesta y={-108} s={0.8} rot={-10} cor="#F0483E" />} cabRot={eco(T, 17.12, 2, 5) * 6} /></> : <g><Cadeira /><path d="M-166 10 L-186 -410 C-186 -500 -100 -540 0 -566 C100 -540 186 -500 186 -410 L166 10 Z" fill="#A8283B" {...S} /><Txt y={-250} tam={52} cor="#FFC933">RESERVADO</Txt><path d="M-60 -580 C-112 -640 -120 -700 -100 -740 C-60 -720 -20 -660 -8 -600 Z" fill="#C97B34" {...S} opacity={T > 16.0 ? 1 : 0} transform={`rotate(${osc(T, 2, 4)} -40 -580)`} /></g>}</g>
        {[[120, 1660, VOVO1, 0.4], [960, 1660, CLI1, -0.4]].map(([x, yy, d, v]: any, i) => <Personagem key={i} d={d} t={T} x={x} y={yy + 70} s={0.84} vista="costas" expr="feliz" vira={v} p={{ maoE: [-50, 60 + osc(T, 3, 16)], maoD: [50, 60 - osc(T, 3, 16)] }} chapeu={<ChapeuFesta y={-120} s={0.8} cor={i ? '#3FC1C9' : '#FFC933'} cor2="#fff" />} />)}
      </Camada>
      {grav && <><Riscos T={T} t0={18.42} x={540} y={980} r={430} cor={COR.amareloForte} n={18} /><g transform={`translate(${kf(T, [[18.9, 380], [19.25, 700, 'lin']])} 980) rotate(24)`} opacity={T > 18.9 && T < 19.25 ? 0.5 : 0}><rect x={-30} y={-400} width={60} height={900} fill="#fff" /></g></>}
      <Confete t={T} t0={16.9} n={18} /><Vinheta o={0.34 + (grav ? 0.24 : 0)} />
    </Palco>
  );
};
/** 19,7 – 20,75 · "Eu olhei pra ele." */
export const Olhei: C = ({ T }) => (
  <Palco t={T} cam={{ x: 540, y: kf(T, [[19.6, 900], [20.8, 880]]), z: kf(T, [[19.6, 1.5], [20.8, 1.86, 'lin']]) }}>
    <QuintalFesta t={T} mesa={1300} /><Tinta cor="#1B1040" o={0.24} />
    <Camada><Personagem d={LEO} t={T} x={540} y={1560} s={1.1} expr="desconfianca" semPisca olhar={[0.02, 0]} fala={boca(T, 19.7, 20.7) * 0.7} p={{ maoE: [-100, 180], maoD: [100, 180] }} chapeu={<ChapeuFesta x={36} y={-150} s={0.8} rot={18} cor="#4FBF67" cor2="#fff" />} /></Camada>
    <Vinheta o={0.6} r={0.62} />
  </Palco>
);
/** 20,75 – 22,65 · olhar de lado: só as pupilas andam, a cabeça não */
export const OlharDeLado: C = ({ T }) => {
  const ox = kf(T, [[20.75, 0.1], [20.95, 0.1], [21.3, -1.05, 'io'], [21.86, -1.05], [22.4, 1.15, 'io'], [22.7, 1.15]]);
  return (
    <Palco t={T} cam={{ x: 540, y: kf(T, [[20.7, 1010], [22.65, 1018]]), z: kf(T, [[20.7, 1.9], [21.3, 2.1, 'lin'], [22.65, 2.95, 'lin']]) }}>
      <QuintalFesta t={T} mesa={1300} /><Tinta cor="#1B1040" o={0.2 + ramp(T, 21.2, 22) * 0.2} />
      <Camada><g transform="translate(540 1420)"><Cadeira /><Orelha t={20.8} y={-10} semPisca sombra={false} rabo={0} expr="desconfiado" olhar={[ox, 0.05]} pescoco={<Gravata />} acess={<ChapeuFesta y={-108} s={0.8} rot={-10} cor="#F0483E" />} /></g>
        {[0, 1].map((i) => { const p = clamp((T - 21.5 - i * 0.4) / 0.9); return p > 0 && p < 1 && <path key={i} d="M0 -14 C9 0 10 11 0 12 C-10 11 -9 0 0 -14 Z" transform={`translate(${654 + i * 12} ${970 + p * 90})`} fill="#9BE0FF" {...S} strokeWidth={4} opacity={1 - p * p} />; })}</Camada>
      <Vinheta o={0.66} r={0.6} />
    </Palco>
  );
};
/** 22,65 – 24,5 · disfarça: assobia com o cardápio de cabeça para baixo */
export const Finge: C = ({ T }) => {
  const sobe = mola(T, 22.75, 2.6, 7);
  return (
    <Palco t={T} cam={{ x: kf(T, [[22.6, 540], [24.5, 560]]), y: 1080, z: kf(T, [[22.6, 1.24], [24.5, 1.44, 'lin']]) }}>
      <QuintalFesta t={T} mesa={1300} />
      <Camada>
        <Foco x={600} y={1060} r={560} cor="#FFF3C0" o={0.5} />
        <Personagem d={LEO} t={T} x={170} y={1700} s={0.96} vira={0.5} expr={[[0, 'surpresa'], [23.4, 'raiva']]} fala={boca(T, 22.6, 24.4)} olhar={[0.9, 0.1]} p={{ maoD: [180, -20], formaD: 'aberta', maoE: [-100, 120], formaE: 'punho', inclina: 6 }} chapeu={<ChapeuFesta x={36} y={-150} s={0.8} rot={18} cor="#4FBF67" cor2="#fff" />} />
        <g transform="translate(660 1440)"><Cadeira /><Social t={T} y={-10} sombra={false} expr="inocente" olhar={[0.9, -0.7]} vira={0.5} cabRot={7} rabo={0.3} fala={0.12} pataE={[-26, -92]} pataD={[-24, -58]} acess={<ChapeuFesta y={-108} s={0.8} rot={-10} cor="#F0483E" />} />
          <g transform={`translate(-34 ${mix(200, -96, sobe)}) rotate(${-4 + osc(T, 0.6, 1.5)})`}><g transform="rotate(180)"><path d="M-150 -96 L0 -76 L150 -96 V96 L0 116 L-150 96 Z" fill="#7A2A3C" {...S} strokeWidth={9} /><path d="M0 -76 V116" {...S} /><Txt x={-74} y={10} tam={35} cor="#FFD93B">MENU</Txt><Txt x={74} y={0} tam={26} cor="#FFD93B">BUFFET</Txt><Txt x={74} y={34} tam={26} cor="#FFD93B">DO DOG</Txt></g></g></g>
        {[0, 1, 2].map((i) => { const p = ((T - 22.8) * 0.8 + i / 3) % 1; return T > 22.9 && <g key={i} transform={`translate(${790 + p * 150} ${1000 - p * 260 + osc(T, 1.4, 14, i / 3)}) rotate(${osc(T, 1, 14, i)}) scale(${0.8 + p * 0.5})`} opacity={Math.sin(p * Math.PI)}><path d="M0 0 V-86 L46 -100 V-14" fill="none" {...S} strokeWidth={13} /><ellipse cx={-16} rx={20} ry={14} fill={COR.linha} /><ellipse cx={30} cy={-14} rx={20} ry={14} fill={COR.linha} /></g>; })}
      </Camada><Vinheta o={0.3} />
    </Palco>
  );
};
/** 24,5 – 26,1 · "Que deselegante." */
export const Deselegante: C = ({ T }) => {
  const m = naMao(T, 0.7);
  return (
    <Palco t={T} cam={{ x: 540 + m.dx, y: 900 + m.dy, z: kf(T, [[24.4, 1.24], [24.56, 1.24], [24.7, 1.56, 'out'], [25.5, 1.6], [25.62, 1.94, 'out'], [26.1, 1.96]]) }}>
      <QuintalFesta t={T} mesa={1300} />
      <Camada>
        <Personagem d={VOVO1} t={T} x={930} y={1700} s={0.86} vira={-0.4} expr="surpresa" olhar={[-0.8, 0.1]} chapeu={<ChapeuFesta y={-140} s={0.8} cor="#3FC1C9" cor2="#fff" />} />
        <Personagem d={ELEGANTE} t={T} x={520} y={1600} s={1.08} vira={kf(T, [[24.4, 0.6], [25.5, 0.55], [25.62, 0]])} expr={[[0, 'decepcao'], [25.5, 'desconfianca']]} semPisca={T > 25.5} fala={boca(T, 24.48, 25.7)} olhar={T < 25.55 ? [0.9, 0.2] : [0, 0]} p={{ cabRot: osc(T, 1.1, 3) * (T < 25.5 ? 1 : 0.2), maoE: [-60, 60], formaE: 'aberta', cotE: -1, rotE: -30, maoD: [150, 10], cotD: 1 }} itemD={<g transform="translate(10 -30)"><path d="M-34 -120 L-24 -10 H24 L34 -120 Z" fill="#CFEFFF" fillOpacity={0.85} {...S} /><path d="M-30 -84 L-24 -10 H24 L30 -84 Z" fill="#F7A234" /></g>} peito={<g>{[-60, -36, -12, 12, 36, 60].map((x, i) => <circle key={i} cx={x} cy={-104 + (1 - Math.pow(x / 60, 2)) * 34} r={14} fill="#fff" {...S} strokeWidth={5} />)}</g>} />
      </Camada><Vinheta o={0.42} />
    </Palco>
  );
};
