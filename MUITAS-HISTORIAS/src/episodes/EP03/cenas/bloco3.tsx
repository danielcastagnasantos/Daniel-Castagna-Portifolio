import React from 'react';
import { Camada, Palco } from '../../../camera/Camera';
import { clamp, eco, kf, kf2, mix, mola, osc, ramp, rand } from '../../../animations/anim';
import { COR } from '../../../config/tema';
import { Def, JOAQUIM, LEO, LEO_DET, MARCIA, VET, VOVO1, VOVO2, VOVO3 } from '../../../config/personagens';
import { Personagem } from '../../../characters/Personagem';
import { CabecaOrelha, Orelha } from '../../../characters/Orelha';
import { OrelhaForte } from '../../../characters/OrelhaForte';
import { Comodo, Mural, Piscina } from '../../../environments/Vizinhanca';
import { Carteira, Espaguete, Moeda, Ossinho, Touca, Txt } from '../../../props/Festa';
import { Prato } from '../../../props/Comida';
import { Foco, Particulas, Raios, Tinta, Vinheta } from '../../../effects/Efeitos';
import { boca } from '../voz';
import { C, Papel, Riscos, S } from './comum';

/** 53,95 – 55,35 · "ALEXANDRE?" com três ecos */
export const Eco: C = ({ T }) => {
  const Q = [53.98, 54.3, 54.62]; const n = Q.filter((q) => T > q).length;
  const Rosto = (o: number, s: number, k: string) => <g key={k} opacity={o} transform={`translate(540 960) scale(${s}) translate(-540 -960)`}><Personagem d={LEO} t={T} x={540} y={1760} s={1.36} sombra={false} expr={[[0, 'susto'], [54.9, 'confusao']]} semPisca olhar={[0, 0]} fala={boca(T, 53.9, 54.9) * 1.2} p={{ maoE: [-190, -10], maoD: [190, -10], formaE: 'aberta', formaD: 'aberta' }} /></g>;
  return (
    <Palco t={T} cam={{ x: 540, y: 960, z: kf(T, [[53.9, 1.0], [54.02, 1.14, 'back'], [54.28, 1.16], [54.34, 1.3, 'back'], [54.6, 1.32], [54.66, 1.48, 'back'], [55.35, 1.54, 'lin']]), rot: kf(T, [[53.9, 0], [54.02, -3], [54.34, 3], [54.66, -2], [55.35, 0]]) }} tremor={Q.reduce((a, q) => a + (T > q ? 11 * Math.exp(-7 * (T - q)) : 0), 0)}>
      <Raios t={T * 0.7} c1="#4B2390" c2="#35186E" cx={540} cy={980} /><Camada prof={0}><Foco x={540} y={1000} r={760} cor="#C79BFF" o={0.5} /></Camada>
      <Camada>{n > 1 && T < 55.2 && Rosto(0.2 * (1 - ramp(T, 54.7, 55.2)), 1.5 + (T - 54.3) * 0.35, 'b')}{T < 54.9 && Rosto(0.3 * (1 - ramp(T, 54.3, 54.9)), 1.2 + (T - 53.98) * 0.3, 'a')}{Rosto(1, 1, 'c')}</Camada>
      <Vinheta o={0.6} />
    </Palco>
  );
};
/** 55,35 – 57,4 · contas na cabeça */
export const Contas: C = ({ T }) => {
  const des = (t0: number, d = 0.35) => ({ pathLength: 1, strokeDasharray: `${ramp(T, t0, t0 + d, 'lin')} 2` }); const f = { fill: 'none', stroke: '#E9FBFF', strokeWidth: 8, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const };
  const it = (t0: number, x: number, y: number, r: number, el: React.ReactNode, k: number) => T > t0 && <g key={k} transform={`translate(${x + osc(T, 0.3, 16, k * 0.2)} ${y + osc(T, 0.24, 16, k * 0.3)}) rotate(${r}) scale(${mola(T, t0, 3, 9)})`}>{el}</g>;
  const n = (s: string, tam = 60, cor = '#fff') => <Txt tam={tam} cor={cor} borda="#101A3E">{s}</Txt>;
  return (
    <Palco t={T} cam={{ x: 540, y: kf(T, [[55.3, 1000], [57.4, 960]]), z: kf(T, [[55.3, 1.0], [57.4, 1.16, 'lin']]) }}>
      <Camada prof={0.8}><Comodo parede="#3D5A8C" listra="#456497" roda="#2B4470" chao="#24365C" /></Camada>
      <Camada><Foco x={540} y={1130} r={560} cor="#BFE8FF" o={0.35} />
        <Personagem d={LEO} t={T} x={540} y={1800} s={1.16} expr={[[0, 'furia'], [56.35, 'confusao']]} fala={boca(T, 55.3, 57)} olhar={kf2(T, [[55.3, [0, 0]], [55.8, [-0.8, -0.6]], [56.3, [0.8, -0.7]], [56.8, [0, -1]], [57.4, [-0.6, -0.8]]])} p={{ maoE: [-120, 150], maoD: kf2(T, [[55.3, [180, -10]], [56.2, [180, -10]], [56.4, [40, -46], 'back']]), cotD: -1, naFrente: true, formaD: T > 56.3 ? 'punho' : 'aberta', cabRot: osc(T, 0.5, 4) }} />
      </Camada>
      <Tinta cor="#0B1C52" o={0.3} />
      <Camada prof={1.15}>
        {it(55.45, 540, 330, -2, <g>{n('5 famílias × 3 refeições', 66, '#FFF15C')}<g transform="translate(0 92)">{T > 55.95 && n('= 15 refeições por dia', 74, '#FFF15C')}</g></g>, 0)}
        {it(55.8, 250, 660, -8, <g><path d="M-120 90 V-100 M-120 90 H130" {...f} /><path d="M-110 76 Q-20 60 30 0 T120 -110" {...f} stroke="#FF7A6B" strokeWidth={13} {...des(55.95)} /><g transform="translate(0 144)">{n('PESO DO ORELHA', 34)}</g></g>, 1)}
        {it(56.05, 830, 660, 7, <g><circle r={92} {...f} /><path d="M0 0 V-92 A92 92 0 1 1 -88 -28 Z" {...f} fill="#FF7A6B" fillOpacity={0.8} /><g transform="translate(0 144)">{n('83% MENTIRA', 36)}</g></g>, 2)}
        {it(56.3, 215, 1000, 10, <g><path d="M-90 70 L90 70 L-90 -80 Z" {...f} {...des(56.3)} />{n('?', 54)}</g>, 3)}
        {it(56.5, 850, 990, -7, <g>{n('ALEXANDRE', 44)}<g transform="translate(0 56)">{n('∉ {nomes de', 40)}</g><g transform="translate(0 104)">{n('cachorro}', 40)}</g></g>, 4)}
        {[...Array(14)].map((_, i) => <text key={i} x={rand(i) * 1080} y={1500 - ((T * 90 + rand(i + 5) * 1500) % 1500)} fontFamily="Poppins" fontWeight={700} fontSize={26 + rand(i + 2) * 26} fill="#BFE8FF" opacity={0.38}>{['π', '√5', '15×365', 'x²', '÷4', 'Δ', '+1', 'R$', '∑', '37', '=5.475', '%', '∞', '5!'][i]}</text>)}
      </Camada>
      <Vinheta o={0.5} />
    </Palco>
  );
};
const ChapeuDet = <g transform="translate(0 -92) rotate(-5)"><path d="M-206 26 C-120 -14 120 -14 206 26 C120 62 -120 62 -206 26 Z" fill="#8A6A3A" {...S} strokeWidth={9} /><path d="M-160 14 C-176 -190 -80 -236 -20 -196 C30 -236 164 -200 160 14 C60 40 -60 40 -160 14 Z" fill="#C39A5B" {...S} strokeWidth={9} /><path d="M-162 -22 C-60 10 60 10 162 -22 V14 C60 42 -60 42 -162 14 Z" fill={COR.linha} /></g>;
/** 57,4 – 59,0 · a lâmpada acende e o título carimba */
export const Investigar: C = ({ T }) => {
  const on = T > 57.62 ? (T < 57.7 || T > 57.76 ? 1 : 0.2) : 0; const a = osc(T, 0.42, 9), k = T > 58.02;
  return (
    <Palco t={T} fundo="#0A0A18" cam={{ x: 540, y: kf(T, [[57.4, 1010], [59, 970]]), z: kf(T, [[57.4, 1.16], [58.0, 1.08, 'lin'], [58.06, 1.2, 'back'], [59, 1.26, 'lin']]) }} tremor={k ? 13 * Math.exp(-7 * (T - 58.02)) : 0}>
      <Camada prof={0.8}><rect x={-600} y={-600} width={2300} height={3300} fill="#1C2340" />{[...Array(9)].map((_, i) => <path key={i} d={`M-600 ${380 + i * 70} H1700`} stroke="#0F1530" strokeWidth={30} />)}</Camada>
      <Camada><g transform={`rotate(${a * 0.6} 540 -300)`}><path d="M540 -300 V360" {...S} strokeWidth={9} />{on > 0 && <path d="M470 400 L40 1900 H1040 L610 400 Z" fill="#FFF3B0" opacity={0.34 * on} />}<path d="M430 420 C440 330 640 330 650 420 Z" fill="#3E8E5A" {...S} /><circle cx={540} cy={432} r={30} fill={on ? '#FFFBE0' : '#555'} {...S} /></g>
        <g opacity={0.2 + 0.8 * on}><Personagem d={LEO_DET} t={T} x={540} y={1800} s={1.12} expr={[[0, 'desconfianca'], [58.1, 'foco']]} fala={boca(T, 57.4, 58.6)} olhar={[osc(T, 0.7, 0.6), 0.05]} luzRosto={{ cor: '#FFE08A', o: 0.5 }} chapeu={ChapeuDet} p={{ maoE: [-120, 170], maoD: kf2(T, [[57.4, [90, 170]], [57.9, [90, 170]], [58.05, [110, -10], 'back']]), naFrente: true, cotD: -1 }} itemD={<g transform="translate(-20 -60) rotate(-20)"><path d="M0 40 V130" {...S} strokeWidth={26} /><path d="M0 40 V130" stroke="#8A5230" strokeWidth={13} strokeLinecap="round" /><circle r={64} cy={-20} fill="#CFEFFF" fillOpacity={0.45} {...S} strokeWidth={15} /><path d="M-32 -40 q12 -22 34 -22" stroke="#fff" strokeWidth={10} fill="none" strokeLinecap="round" /></g>} /></g>
      </Camada>
      {k && <g transform={`translate(540 640) rotate(-5) scale(${kf(T, [[58.02, 2.2], [58.1, 0.94, 'in'], [58.2, 1]])})`}><rect x={-480} y={-130} width={960} height={250} rx={12} fill="none" stroke="#FF4B3E" strokeWidth={16} /><Txt y={-28} tam={72} cor="#FF4B3E" borda="#12081A" esp={6}>OPERAÇÃO</Txt><Txt y={76} tam={104} cor="#FF4B3E" borda="#12081A" esp={4}>CARAMELO</Txt></g>}
      <Vinheta o={0.72} cor="#04040C" />
    </Palco>
  );
};
/** Imagem de câmera de segurança presa no mural. */
const Cam: React.FC<{ T: number; x: number; y: number; rot: number; n: string; h: string; id: string; children: React.ReactNode }> = ({ T, x, y, rot, n, h, id, children }) => <g transform={`translate(${x} ${y}) rotate(${rot})`}><rect x={-386} y={-406} width={796} height={850} fill={COR.linha} opacity={0.35} /><rect x={-400} y={-426} width={800} height={850} rx={8} fill="#fff" {...S} strokeWidth={9} /><clipPath id={id}><rect x={-370} y={-396} width={740} height={730} /></clipPath><g clipPath={`url(#${id})`}>{children}{[...Array(18)].map((_, i) => <rect key={i} x={-370} y={-396 + ((i * 41 + T * 30) % 740)} width={740} height={6} fill="#0B1C2E" opacity={0.12} />)}<Txt x={-346} y={-346} tam={40} meio={false} cor="#fff" borda="#0B1C2E">{`CAM ${n}`}</Txt><Txt x={346} y={-346} tam={40} fim cor="#fff" borda="#0B1C2E">{h}</Txt><circle cx={-330} cy={296} r={14} fill={Math.floor(T * 2.5) % 2 ? '#FF4B3E' : '#5A1A1A'} /><Txt x={-306} y={310} tam={34} meio={false} cor="#fff" borda="#0B1C2E">REC</Txt></g><rect x={-370} y={-396} width={740} height={730} fill="none" {...S} /></g>;
const Pino: React.FC<{ x: number; y: number }> = ({ x, y }) => <g transform={`translate(${x} ${y})`}><ellipse cx={8} cy={10} rx={18} ry={12} fill={COR.linha} opacity={0.4} /><circle r={21} fill="#F0483E" {...S} strokeWidth={6} /><circle cx={-6} cy={-7} r={6} fill="#fff" /></g>;
const Nota: React.FC<{ x: number; y: number; rot: number; cor?: string; l: string[]; tam?: number }> = ({ x, y, rot, cor = '#FFE27A', l, tam = 40 }) => { const w = Math.max(...l.map((a) => a.length)) * tam * 0.66 + 50, h = l.length * tam * 1.2 + 44; return <g transform={`translate(${x} ${y}) rotate(${rot})`}><rect x={-w / 2 + 8} y={-h / 2 + 12} width={w} height={h} fill={COR.linha} opacity={0.3} /><rect x={-w / 2} y={-h / 2} width={w} height={h} fill={cor} {...S} strokeWidth={6} />{l.map((a, i) => <Txt key={i} y={-h / 2 + tam * 1.1 + 10 + i * tam * 1.2} tam={tam}>{a}</Txt>)}</g>; };
/** 59,0 – 65,45 · o quadro de cortiça: café, almoço, nutrição */
export const Quadro: C = ({ T }) => {
  const x = kf(T, [[59, 200], [61.12, 236, 'lin'], [61.42, 1180, 'io'], [62.62, 1210, 'lin'], [62.92, 2160, 'io'], [65.45, 2210, 'lin']]); const F: [number, number][] = [[200, 470], [700, 330], [1180, 500], [1690, 340], [2180, 470]]; const fio = kf(T, [[59.0, 0.02], [61.1, 0.25, 'lin'], [61.42, 0.5, 'io'], [62.6, 0.72], [62.95, 1, 'io']]);
  const mastiga = Math.max(0, osc(T, 3, 1));
  return (
    <Palco t={T} fundo="#1B1630" cam={{ x: 540, y: kf(T, [[59, 960], [59.3, 930], [65.45, 930]]), z: kf(T, [[59, 1.3], [59.3, 1.1, 'out'], [61.12, 1.16, 'lin'], [61.27, 1.0], [61.42, 1.12], [62.62, 1.18, 'lin'], [62.77, 1.0], [62.92, 1.1], [65.45, 1.24, 'lin']]), rot: kf(T, [[59, -1.4], [61.4, 1], [62.9, -1], [65.4, 0.6]]) }}>
      <Camada><g transform={`translate(${540 - x} 0)`}><Mural />
        {/* mapa do bairro e ficha do suspeito, entre as provas */}
        <g transform="translate(690 1180) rotate(-4)"><Papel w={330} h={360} cor="#DDEFC8"><path d="M-160 -60 H160 M-160 70 H160 M-40 -176 V176 M80 -176 V176" stroke="#fff" strokeWidth={30} />{[[-100, -120], [20, 0], [120, 120], [-100, 130], [120, -120]].map(([a, b], i) => <path key={i} d={`M${a - 20} ${b - 20} l40 40 m0 -40 l-40 40`} stroke="#F0483E" strokeWidth={13} strokeLinecap="round" />)}</Papel></g>
        <g transform="translate(1690 760) rotate(3)"><Papel w={400} h={560}><rect x={-170} y={-240} width={340} height={330} fill="#D9DEE8" {...S} /><CabecaOrelha t={T} y={-70} s={0.96} expr="inocente" /><Txt y={146} tam={42} cor="#F0483E">SUSPEITO</Txt><Txt y={190} tam={32}>ALTAMENTE</Txt><Txt y={230} tam={32}>PERIGOSO</Txt></Papel></g>
        <Nota x={-60} y={1130} rot={-5} l={['07h02', 'CAFÉ Nº 1']} /><Nota x={420} y={1190} rot={4} cor="#FFB4CF" l={['repetiu', '3 vezes']} /><Nota x={1010} y={1210} rot={-3} cor="#BFE8C4" l={['12h15', 'ALMOÇO']} /><Nota x={1390} y={1150} rot={5} l={['e a sobremesa', 'ERA PUDIM']} tam={36} /><Nota x={2010} y={1180} rot={-4} cor="#BFE8FF" l={['aqui ele é', '“CLÉBER”']} tam={46} /><Nota x={2440} y={1150} rot={5} cor="#FFB4CF" l={['5º dono!']} tam={46} />
        <Cam T={T} x={200} y={620} rot={-2} n="01" h="07:02" id="c1"><g transform="translate(-540 -900)"><Comodo parede="#BFEAF0" listra="#CFF2F6" roda="#19A79A" chao="#E9B27C" /></g><Personagem d={MARCIA} t={T} x={-190} y={470} s={0.98} vira={0.4} expr="radiante" sombra={false} olhar={[0.7, 0.2]} p={{ maoD: [170, 0], formaD: 'segura', maoE: [-110, 150] }} itemD={<g transform="rotate(26)"><path d="M-46 -60 H40 L52 50 H-56 Z" fill="#F0483E" {...S} /><path d="M40 -40 L96 -66 L48 0 Z" fill="#F0483E" {...S} /></g>} /><Orelha t={T} x={160} y={300} s={0.98} sombra={false} expr={[[0, 'satisfeito'], [60.4, 'guloso']]} acess={undefined} rabo={1.2} /><rect x={-120} y={230} width={600} height={300} fill="#fff" {...S} strokeWidth={9} />{[0, 1, 2, 3, 4].map((i) => <rect key={i} x={250 + (i % 2) * 8} y={196 - i * 30} width={96} height={30} rx={9} fill="#E0A060" {...S} strokeWidth={5} />)}<g transform="translate(60 230)"><path d="M-44 -72 H44 L34 0 H-34 Z" fill="#FFD93B" {...S} /><path d="M44 -56 q36 4 -6 40" fill="none" {...S} strokeWidth={9} /><path d={`M-10 -84 q${14 + osc(T, 1, 6)} -26 0 -50`} stroke="#fff" strokeWidth={11} fill="none" strokeLinecap="round" /></g></Cam>
        <Cam T={T} x={1180} y={640} rot={2} n="02" h="12:15" id="c2"><g transform="translate(-540 -900)"><Comodo parede="#CFE7B8" listra="#C1DDA6" roda="#8A5A3C" chao="#B5683F" /></g><Personagem d={JOAQUIM} t={T} x={200} y={470} s={0.98} vira={-0.4} expr="feliz" sombra={false} olhar={[-0.7, 0.3]} p={{ maoE: [-150, 40 + osc(T, 1.2, 10)], maoD: [120, 150] }} itemE={<g transform="translate(-10 -10)"><path d="M0 0 L-60 40" {...S} strokeWidth={15} /><ellipse cx={-76} cy={52} rx={38} ry={20} fill="#D9D6E3" {...S} /></g>} /><Orelha t={T} x={-150} y={300} s={0.98} sombra={false} expr="guloso" cabY={mastiga * 8} pescoco={<path d="M-70 -20 L70 -20 L60 110 Q0 140 -60 110 Z" fill="#fff" {...S} />} rabo={1.6} /><rect x={-480} y={230} width={640} height={300} fill="#F0483E" {...S} strokeWidth={9} /><Prato x={-150} y={236} s={1.1} com="carne" /></Cam>
        <Cam T={T} x={2180} y={610} rot={-1.5} n="03" h="15:30" id="c3"><g transform="translate(-540 -900)"><Comodo parede="#E3F3F6" listra="#EEF9FB" roda="#59C3B4" chao="#9BC7C2" /></g><g transform="translate(236 -190)"><rect x={-104} y={-110} width={208} height={220} rx={10} fill="#fff" {...S} /><path d="M0 -84 L88 80 H-88 Z" fill="#FFE27A" {...S} strokeWidth={5} /><path d="M-30 -28 H30 M-58 26 H58" {...S} strokeWidth={5} /><Txt y={-46} tam={0.1}> </Txt><Txt y={14} tam={26}>PICANHA</Txt><Txt y={62} tam={26}>PICANHA</Txt></g><Personagem d={VET} t={T} x={-200} y={480} s={0.98} vira={0.4} expr={[[0, 'neutro'], [64.4, 'orgulho']]} sombra={false} olhar={[0.6, 0.4]} p={{ maoD: [120, 60], maoE: [-100, 120], naFrente: false }} itemD={<g transform="translate(20 -20) rotate(6)"><rect x={-70} y={-96} width={150} height={180} rx={10} fill="#8A5230" {...S} /><rect x={-56} y={-74} width={122} height={146} fill="#fff" {...S} strokeWidth={5} /><Txt x={4} y={-34} tam={24}>PACIENTE:</Txt><Txt x={4} y={0} tam={30} cor={COR.vermelho}>CLÉBER</Txt><path d="M-34 26 H44 M-34 48 H24" stroke="#A9B0C6" strokeWidth={7} /></g>} /><Orelha t={T} x={130} y={270} s={0.98} sombra={false} expr={[[0, 'inocente'], [64.4, 'heroi']]} rabo={0.9} barriga={0.35} pescoco={undefined} acess={<path d="M-128 -30 C-150 -140 150 -140 128 -30" fill="none" stroke="#2B4470" strokeWidth={0.1} />} /><g transform="translate(130 300)"><rect x={-180} y={-30} width={360} height={160} rx={20} fill="#D9E3EC" {...S} strokeWidth={9} /><rect x={-104} y={4} width={208} height={72} rx={12} fill="#17324A" {...S} strokeWidth={6} /><Txt y={54} tam={44} cor="#7CFFB0">{T > 64.45 ? 'NOTA 10' : `${(12 + Math.abs(osc(T, 1.9, 9))).toFixed(1)} KG`}</Txt></g></Cam>
        <path d={`M${F.map((p) => p.map((v, i) => (i ? v - 270 : v)).join(' ')).join(' L')}`} fill="none" stroke="#7A1531" strokeWidth={15} pathLength={1} strokeDasharray={`${fio} 2`} strokeLinejoin="round" /><path d={`M${F.map((p) => p.map((v, i) => (i ? v - 270 : v)).join(' ')).join(' L')}`} fill="none" stroke="#F0483E" strokeWidth={9} pathLength={1} strokeDasharray={`${fio} 2`} strokeLinejoin="round" />
        {F.map(([a, b], i) => <Pino key={i} x={a} y={b - 270} />)}
      </g></Camada>
      <Tinta cor="#FFB04A" o={0.1} modo="multiply" /><Vinheta o={0.56} cor="#0A0614" />
    </Palco>
  );
};
/** 65,45 – 67,85 · toda quarta-feira… o calendário */
export const Quarta: C = ({ T }) => {
  const Q = [65.55, 65.75, 65.95, 66.15, 66.35];
  return (
    <Palco t={T} cam={{ x: 540, y: kf(T, [[65.4, 960], [66.4, 930], [67.85, 900]]), z: kf(T, [[65.4, 1.0], [66.4, 1.08, 'lin'], [67.2, 1.5, 'io'], [67.85, 1.72, 'lin']]) }} tremor={Q.reduce((a, q) => a + (T > q + 0.1 ? 5 * Math.exp(-14 * (T - q - 0.1)) : 0), 0)}>
      <Camada><g transform="translate(-300 0)"><Mural /></g>
        <g transform={`translate(540 850) rotate(${-1.5 + osc(T, 0.3, 0.6)})`}><Papel w={900} h={1040}><rect x={-450} y={-520} width={900} height={190} rx={10} fill="#D8344A" {...S} strokeWidth={9} /><Txt y={-392} tam={112} cor="#fff">AGENDA</Txt>{[-300, -100, 100, 300].map((x) => <path key={x} d={`M${x} -560 V-480`} {...S} strokeWidth={26} />)}
          {['D', 'S', 'T', 'Q', 'Q', 'S', 'S'].map((l, i) => <Txt key={i} x={-372 + i * 124} y={-262} tam={58} cor={i === 3 ? COR.vermelho : '#8C86A8'}>{l}</Txt>)}
          {[...Array(35)].map((_, i) => { const d = i - 1; const c = i % 7, r = Math.floor(i / 7); return d > 0 && d < 32 && <Txt key={i} x={-372 + c * 124} y={-150 + r * 142} tam={62} cor={c === 3 ? COR.linha : '#A9A3C0'}>{d}</Txt>; })}
          {Q.map((q, r) => T > q && <g key={r} transform={`translate(0 ${-172 + r * 142}) rotate(${(r % 2 ? 6 : -8)})`}><ellipse rx={62} ry={58} fill="none" stroke="#F0483E" strokeWidth={14} pathLength={1} strokeDasharray={`${ramp(T, q, q + 0.16, 'lin')} 2`} strokeLinecap="round" /></g>)}
        </Papel></g>
        <Personagem d={LEO_DET} t={T} x={250} y={2010} s={1.0} vista="costas" expr="neutro" vira={0.4} chapeu={ChapeuDet} p={{ maoD: kf2(T, [[65.4, [150, -60]], [66.5, [170, -90]], [67.2, [160, 60]]]), formaD: 'aponta', rotD: -80 }} />
      </Camada>
      <Tinta cor="#0A0614" o={ramp(T, 66.6, 67.8) * 0.3} /><Vinheta o={0.5 + ramp(T, 66.6, 67.8) * 0.3} cor="#0A0614" cy={0.44} />
    </Palco>
  );
};
const ToucaVovo: React.FC<{ cor: string; flor: string }> = ({ cor, flor }) => <g><path d="M-186 -16 C-196 -150 -100 -196 0 -196 C100 -196 196 -150 186 -16 C90 -70 -90 -70 -186 -16 Z" fill={cor} {...S} strokeWidth={9} /><path d="M-184 -20 C-90 -72 90 -72 184 -20" fill="none" stroke="#fff" strokeOpacity={0.7} strokeWidth={13} />{[[-104, -120], [-6, -148], [100, -118]].map(([a, b], i) => <g key={i} transform={`translate(${a} ${b})`}>{[0, 72, 144, 216, 288].map((r) => <ellipse key={r} cy={-20} rx={13} ry={19} fill={flor} stroke={COR.linha} strokeWidth={4} transform={`rotate(${r})`} />)}<circle r={11} fill="#FFD93B" /></g>)}</g>;
/** 67,85 – 70,05 · HIDROGINÁSTICA. */
export const Hidro: C = ({ T }) => {
  const bt = (f: number, amp = 1) => { const u = osc(T, 1.15, 1, f); return { l: Math.sign(u) * Math.pow(Math.abs(u), 0.5) * amp, b: Math.abs(osc(T, 1.15, 1, f)) }; };
  const vovo = (d: Def, x: number, y: number, s: number, f: number, cor: string, flor: string, cansada = false) => { const { l, b } = bt(f, cansada ? 0.5 : 1); const mE: [number, number] = [-128 + l * 70, cansada ? 0 + l * 40 : -150 - b * 40], mD: [number, number] = [128 + l * 70, cansada ? 20 - l * 40 : -150 - b * 40]; const Y = y - 577 * s + 112 * s + 48 * s; return <g key={x}><Personagem d={d} t={T} x={x + l * 14} y={y - b * (cansada ? 6 : 26)} s={s} sombra={false} expr={cansada ? [[0, 'esforco'], [69.1, 'desespero']] : 'radiante'} olhar={cansada ? [-0.9, 0] : undefined} p={{ maoE: mE, maoD: mD, formaE: 'punho', formaD: 'punho', cotE: 1, cotD: 1, inclina: l * 7, cabRot: l * 6 }} chapeu={<ToucaVovo cor={cor} flor={flor} />} />{!cansada && <Espaguete a={[x + l * 14 + (mE[0] - 20) * s, Y + mE[1] * s - b * 26]} b={[x + l * 14 + (mD[0] + 20) * s, Y + mD[1] * s - b * 26]} c={[x + l * 40, Y - 620 * s]} cor={flor === '#FFF15C' ? '#FF8FB8' : '#B6F03C'} />}</g>; };
  const o = bt(0);
  return (
    <Palco t={T} cam={{ x: kf(T, [[67.8, 420], [68.0, 440], [69.0, 500, 'io'], [69.35, 700, 'io'], [70, 720]]), y: kf(T, [[67.8, 1000], [69.0, 960, 'io'], [70, 980]]), z: kf(T, [[67.8, 1.9], [67.98, 1.5, 'back'], [68.4, 1.5], [68.9, 1.02, 'io'], [69.35, 1.24, 'io'], [70, 1.32, 'lin']]) }}>
      <Camada prof={0.9}><Piscina t={T} parte="fundo" /></Camada>
      <Camada>
        {vovo(VOVO1, 140, 1420, 0.92, 0, '#F0483E', '#FFF15C')}
        {vovo(VOVO3, 1000, 1420, 0.9, 0.36, '#3FC1C9', '#FFFFFF', true)}
        {vovo(VOVO2, 730, 1440, 0.92, 0, '#7A3FF2', '#FFB4CF')}
        <Orelha t={T} x={430 + o.l * 20} y={1400 - o.b * 34} s={1.24} vista="empe" sombra={false} expr={[[0, 'foco'], [68.5, 'linguinha']]} olhar={[0, 0]} cabRot={o.l * 9} rot={o.l * 5} pataE={[-60 + o.l * 30, -56 - o.b * 50]} pataD={[60 + o.l * 30, -56 - o.b * 50]} acess={<Touca />} />
        <Espaguete a={[190 + o.l * 50, 1130 - o.b * 60]} b={[680 + o.l * 50, 1130 - o.b * 60]} c={[430 + o.l * 70, 1310 - o.b * 60]} cor="#FFD93B" />
        <Piscina t={T} parte="agua" />
        {[...Array(18)].map((_, i) => { const p = (T * 1.15 * 2 + rand(i) * 0.3) % 1; const x = [140, 430, 730][i % 3] + (rand(i + 4) - 0.5) * 380; return <path key={i} d="M0 -18 C11 0 13 14 0 16 C-13 14 -11 0 0 -18 Z" transform={`translate(${x} ${1140 - Math.sin(p * Math.PI) * (90 + rand(i) * 120)}) rotate(${(rand(i) - 0.5) * 60})`} fill="#E9FBFF" {...S} strokeWidth={4} opacity={1 - p} />; })}
        <g transform={`translate(${kf(T, [[67.8, 1240], [70, 900, 'lin']])} ${1190 + osc(T, 0.9, 10)})`}><ellipse rx={70} ry={34} fill="#FFD93B" {...S} /><circle cx={-40} cy={-40} r={32} fill="#FFD93B" {...S} /><path d="M-70 -42 l-32 8 l32 10 Z" fill="#F08A24" {...S} strokeWidth={5} /><circle cx={-48} cy={-48} r={6} fill={COR.linha} /></g>
      </Camada>
      <Riscos T={T} t0={67.92} x={540} y={760} r={420} n={20} /><Vinheta o={0.2} />
    </Palco>
  );
};
/** 70,05 – 71,95 · Léo conta moedas para a ração */
export const Moedas: C = ({ T }) => {
  const Q = [70.4, 70.75, 71.1, 71.45]; const n = Q.filter((q) => T > q).length;
  return (
    <Palco t={T} cam={{ x: 540, y: kf(T, [[70, 1080], [72, 1060]]), z: kf(T, [[70, 1.1], [72, 1.26, 'lin']]) }}>
      <Camada prof={0.85}><Comodo parede="#5B6B8C" listra="#637396" roda="#465473" chao="#4B4B66"><g transform="translate(250 560)"><rect x={-120} y={-150} width={240} height={270} fill="#fff" {...S} /><Txt y={-70} tam={44} cor={COR.vermelho}>CONTA</Txt><Txt y={-14} tam={36}>VENCIDA</Txt><Txt y={60} tam={30} cor="#8C86A8">(de novo)</Txt></g></Comodo></Camada>
      <Camada><Foco x={540} y={1200} r={540} cor="#FFE9B0" o={0.42} />
        <Personagem d={LEO} t={T} x={500} y={1760} s={1.06} expr={[[0, 'decepcao'], [71.5, 'triste']]} fala={boca(T, 70, 72)} olhar={[mix(-0.3, 0.4, (T - 70) / 2), 0.9]} lagrima={clamp((T - 71) * 1.4)} p={{ cabRot: 7, cabY: 8, inclina: 4, maoE: [-150, 130], maoD: kf2(T, [[70, [40, 110]], ...Q.flatMap((q) => [[q - 0.16, [30, 96], 'out'], [q, [150, 128], 'in'], [q + 0.1, [150, 124]]] as any)] as any), formaD: 'aponta', rotD: 60 }} />
        <rect x={-300} y={1390} width={1700} height={900} fill="#8A5230" {...S} strokeWidth={10} /><path d="M-300 1450 H1400" stroke="#6E3F22" strokeWidth={8} />
        <g transform="translate(870 1400)"><path d="M-130 0 L-140 -310 q140 40 280 0 L130 0 Z" fill="#D8344A" {...S} strokeWidth={9} /><rect x={-110} y={-230} width={220} height={150} rx={14} fill="#FFFDF2" {...S} /><Txt y={-174} tam={48}>RAÇÃO</Txt><Txt y={-118} tam={34} cor={COR.vermelho}>(1 KG)</Txt><Ossinho y={-40} s={0.6} /></g>
        <g transform="translate(180 1396)">{Q.map((q, i) => T > q && <g key={i} transform={`translate(${i * 4} ${-20 - i * 22})`}><ellipse rx={52} ry={19} fill="#E0A020" cy={8} {...S} /><ellipse rx={52} ry={19} fill="#FFC933" {...S} /></g>)}<Txt y={-160} tam={54} cor="#fff" borda={COR.linha}>{`R$ 0,${['00', '05', '10', '15', '20'][n]}`}</Txt></g>
        {T > 71.3 && <Moeda x={kf(T, [[71.3, 470], [71.95, 760, 'in']])} y={1352} s={0.8} rot={(T - 71.3) * 700} v="5" />}
      </Camada>
      <Tinta cor="#1C2A5C" o={0.16} /><Vinheta o={0.6} />
    </Palco>
  );
};
/** 71,95 – 73,45 · cachorro forte × dono triste */
export const ForteTriste: C = ({ T }) => (
  <Palco t={T} cam={{ x: 540, y: 960, z: kf(T, [[71.9, 1.12], [72.1, 1, 'out'], [73.45, 1.05, 'lin']]) }} tremor={8 * Math.exp(-7 * (T - 71.98))}>
    <Camada>
      <clipPath id="ft1"><path d="M-200 -200 H760 L560 2200 H-200 Z" /></clipPath><clipPath id="ft2"><path d="M760 -200 H1400 V2200 H560 Z" /></clipPath>
      <g clipPath="url(#ft1)"><Raios t={T} c1="#FFC933" c2="#FFB02E" cx={340} cy={900} n={20} />{[...Array(9)].map((_, i) => { const p = (T * 0.5 + rand(i)) % 1; return <g key={i} transform={`translate(${rand(i + 3) * 640} ${-100 + p * 1800}) rotate(${T * 90 + i * 50})`}><rect x={-46} y={-24} width={92} height={48} rx={6} fill="#8ED16F" {...S} strokeWidth={5} /><circle r={13} fill="#4C9A44" /></g>; })}<g transform={`translate(${kf(T, [[71.9, -420], [72.14, 0, 'back']])} 0)`}><OrelhaForte t={T} x={322} y={1420} s={0.62} flex={Math.max(0, eco(T, 72.2, 2, 2))} /></g></g>
      <g clipPath="url(#ft2)"><rect x={300} y={-300} width={1200} height={2700} fill="#5E7090" />{[...Array(26)].map((_, i) => { const p = (T * 1.8 + rand(i)) % 1; return <path key={i} d={`M${600 + rand(i + 3) * 560} ${p * 2000} l-14 70`} stroke="#A9C3E6" strokeWidth={8} strokeLinecap="round" opacity={0.7} />; })}<rect x={300} y={1500} width={1200} height={900} fill="#46546E" /><g transform="translate(866 850)"><path d="M-130 40 C-190 36 -186 -30 -128 -32 C-124 -84 -50 -100 -20 -62 C10 -104 92 -88 92 -32 C150 -34 164 36 108 40 Z" fill="#8E98B0" {...S} /></g><Personagem d={LEO} t={T} x={866} y={1560} s={0.62} expr="triste" lagrima={1} olhar={[0, 0.9]} p={{ maoE: [-60, 96], maoD: [60, 96], cabRot: 8, cabY: 14, inclina: 3, sq: 0.95, naFrente: true }} /><Carteira x={866} y={1382} s={0.5} t={T} /></g>
      <path d="M760 -200 L560 2200" {...S} strokeWidth={26} /><path d="M760 -200 L560 2200" stroke="#fff" strokeWidth={11} />
      <Txt x={300} y={390} tam={104} cor="#fff" borda={COR.linha} rot={-5}>ELE</Txt><Txt x={900} y={640} tam={70} cor="#DDE6F5" borda={COR.linha} rot={4}>eu</Txt>
    </Camada><Vinheta o={0.26} />
  </Palco>
);
void Particulas; void eco;
/** 70,95 – 71,4 · corte seco: enquanto ele conta moeda, a aula continua */
export const HidroVolta: C = ({ T }) => <Hidro T={T - 70.95 + 68.72} />;
