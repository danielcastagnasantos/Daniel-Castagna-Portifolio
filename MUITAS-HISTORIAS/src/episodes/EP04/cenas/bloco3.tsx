import React from 'react';
import { Camada, Palco } from '../../../camera/Camera';
import { Craude } from '../../../characters/Craude';
import { Gato, Pata } from '../../../characters/Gato';
import { Personagem } from '../../../characters/Personagem';
import { Sherex } from '../../../characters/Sherex';
import { NARRADOR } from '../../../config/personagens';
import { COR } from '../../../config/tema';
import { eco, mix, mola, osc, ramp, rand } from '../../../animations/anim';
import { Etiqueta, Foco, Raios, Tinta, Vinheta } from '../../../effects/Efeitos';
import { MesaB, QuartoB } from '../../../environments/Quarto';
import { Barra, Chamada, Chat, Contador, Contrato, Cursor, Disco, JanErro, Janela, Mesa, Print } from '../../../props/Computador';
import { Txt } from '../../../props/Festa';
import { fala } from '../voz';
import { C, clamp, E, Faca, Garfo, kf, Lixeira, naMao, Noite, Prato, pulso, S } from './comum';

/* ───────── O banquete: um cenário só, vários enquadramentos ───────── */
const GX = 742, GY = 1262; // Sherex sentado
const Toalha: React.FC<{ T: number }> = ({ T }) => <g>
  <path d="M-80 1236 H1160 V1960 H-80 Z" fill="#FFFDF6" {...S} strokeWidth={10} />{Array.from({ length: 11 }, (_, i) => <path key={i} d={`M${-60 + i * 112} 1240 h54 L${-14 + (i - 5) * 11 + i * 112} 1440 h-62 Z`} fill="#F0483E" opacity={0.42} />)}{[0, 1].map((i) => <rect key={i} x={-80} y={1268 + i * 92} width={1240} height={34 + i * 10} fill="#F0483E" opacity={0.3} />)}
  {Array.from({ length: 11 }, (_, i) => <rect key={i} x={-80 + i * 124} y={1446} width={62} height={560} fill="#F0483E" opacity={0.75} />)}{[0, 1, 2].map((i) => <rect key={i} x={-80} y={1520 + i * 130} width={1240} height={62} fill="#F0483E" opacity={0.42} />)}
  <path d={`M-80 1428 H1160 V1446 ${Array.from({ length: 13 }, () => 'q-50 44 -100 0').join(' ')} Z`} fill="#FFFDF6" {...S} />
  <g transform="translate(560 1290)">{[0].map((k) => <g key={k}><path d="M-10 0 V-96 H10 V0 Z" fill="#FFF1D2" {...S} strokeWidth={6} /><path d="M-34 4 H34 L22 -16 H-22 Z" fill={COR.amarelo} {...S} strokeWidth={6} /><path d={`M0 -100 C-20 -124 ${osc(T, 3, 5)} -140 ${osc(T, 4, 7)} -164 C20 -136 22 -120 0 -100 Z`} fill="#FFB03A" {...S} strokeWidth={5} /></g>)}</g>
</g>;
const Fundo: React.FC<{ T: number }> = ({ T }) => <g><Mesa T={T} c1="#2B1D72" c2="#33248A" /></g>;
export const Banquete: C = ({ T }) => {
  const g = fala(T, 'g'), k = fala(T, 'k'), puxando = T > 50.5 && T < 52.45; const cam = T < 50.5 ? { x: 540, y: 930, z: mix(1.34, 1.0, ramp(T, 47.35, 47.9, 'outExpo')) } : { x: 446, y: 1050, z: 1.18 + ramp(T, 50.5, 52.4) * 0.07 };
  const cab = osc(T, 2.1, 1) * (puxando ? 1 : 0); const px = puxando ? 452 + cab * 34 + pulso(T, 51.35, 0.5) * 40 : 470; const chega = mola(T, 47.4, 3, 7); const engole = kf(T, [[48.2, 0], [48.5, 1, 'out'], [48.78, 0.1, 'in']]) + kf(T, [[49.3, 0], [49.6, 1, 'out'], [49.85, 0, 'in']]);
  const ps = [[48.2, 48.72], [49.3, 49.8]] as const;
  return (
    <Palco t={T} cam={{ ...cam, x: cam.x + (puxando ? cab * 7 : 0) }} tremor={g * 4 + pulso(T, 48.74, 0.2) * 5 + pulso(T, 49.82, 0.2) * 5}>
      <Camada prof={0.85}><Fundo T={T} /><Foco x={640} y={880} r={780} cor="#FFB0A0" o={0.45} /></Camada>
      <Camada>
        <Sherex T={T} x={GX} y={GY} s={1.0} sy={0.8 + chega * 0.2} babador boca={puxando ? 0.12 : engole} mastiga={engole > 0.3 ? 0 : 1} lingua={engole * 0.5} olhar={puxando ? [-0.8, 0.5] : [-0.3, 0.2]} maoE={puxando ? [px + 120 - GX, 1290 - GY] : [-290, -330 + osc(T, 3, 14)]} maoD={[272, -330 - osc(T, 3, 14)]} itemE={puxando ? undefined : <Garfo rot={-10} />} itemD={<Faca rot={12} />} />
        {!puxando && ps.map(([a, b], i) => { const u = clamp((T - a) / (b - a)); if (T < a || u >= 1) return null; return <JanErro key={i} x={mix(260, GX, u)} y={mix(1120, GY - 330, u) - Math.sin(u * Math.PI) * 210} s={mix(0.36, 0.12, u)} sx={1 - u * 0.4} skew={u * 24} rot={u * 40} linhas={['Erro ao salvar', 'o print']} />; })}
        <Toalha T={T} />
        <Prato x={px} y={1314} s={0.92} rot={cab * 4}>{[0, 1, 2].map((i) => <Print key={i} x={-20 + i * 18} y={-44 - i * 26} s={0.72} rot={-9 + i * 9 + cab * 3} cor={[COR.vermelho, '#F08A24', '#7A3FF2'][i]} />)}</Prato>
        <Craude T={T} x={puxando ? 196 + cab * 12 : 180} y={1420} s={puxando ? 0.96 : 0.86} inclina={puxando ? -13 + cab * 5 : kf(T, [[48, 0], [48.2, 9, 'out'], [48.5, 0], [49.2, 0], [49.35, 9, 'out'], [49.7, 0]])} pensa={T > 50.24 && T < 50.66 ? 1 : 0} olhos={[[0, 'normal'], [50.66, 'atento'], [51.6, 'doce']]} fala={k} olhar={puxando ? [0.7, 0.2] : [0.5, -0.5]} maoE={puxando ? [(px - 128 - 196) / 0.96 - 6, 1314 - 1420 + 196] : undefined} maoD={puxando ? [(px - 116 - 196) / 0.96 + 4, 1306 - 1420 + 176] : [112, 28]} naFrente={puxando} />
      </Camada>
      <Camada prof={1.03}>
        {T < 50.5 && <Chamada T={T} x={318 + kf(T, [[47.5, 0], [50, 20]])} y={512} w={620} h={540} s={0.88 * mola(T, 47.36, 3, 9)} rot={-2} grita={g} semBotoes><Gato T={T} y={14} s={0.74} expr="furia" fala={g} semPisca olhar={[0.7, 0.7]} pataD={[256, 90 - g * 70]} aponta /></Chamada>}
        {T < 50.5 ? <g transform={`translate(0 ${-60 * (1 - ramp(T, 47.5, 47.75, 'back'))})`}><Disco T={T} p={0.98} txt="28 GB" x={540} y={176} w={960} /></g> : null}
      </Camada>
      {T > 50.5 && <Disco T={T} p={0.985} txt="28 GB" x={540} y={212} w={900} />}
      <Vinheta o={0.52} />
    </Palco>
  );
};
export const DandoMais: C = ({ T }) => (
  <Palco t={T} cam={{ x: 540, y: 890, z: 1.2 + ramp(T, 52.45, 54.1) * 0.08 }}>
    <Camada prof={0.75}><QuartoB T={T} luz="noite" /></Camada><Noite x={540} y={860} r={820} brilho={0.55} />
    <Camada><Personagem d={NARRADOR} t={T} x={540} y={1580} s={1.4} sombra={false} expr={[[0, 'confusao'], [53.2, 'desconfianca']]} fala={fala(T, 'n')} olhar={[-0.1, 0.3]} luzRosto={{ cor: '#FF9A9A', o: 0.35 }} p={{ maoE: [mix(-120, -196, ramp(T, 52.6, 52.85, 'back')), 40 + osc(T, 1.6, 8)], maoD: [mix(120, 196, ramp(T, 52.6, 52.85, 'back')), 40 + osc(T, 1.6, 8, 0.3)], formaE: 'aberta', formaD: 'aberta', cabRot: kf(T, [[52.6, 0], [53.1, -7], [53.7, 5]]) }} /></Camada>
    <Camada prof={1.04}><MesaB y={1260} tinta="#3A1F4A" /></Camada><Vinheta o={0.55} />
  </Palco>
);
/** O Craude serve o print da conversa. O Sherex engole e se limpa na lixeira do sistema. */
export const PrintDaConversa: C = ({ T }) => {
  const k = fala(T, 'k'); const vai = kf(T, [[54.25, 0], [54.9, 1, 'io']]); const hop = clamp((T - 55.5) / 0.3); const boca = kf(T, [[55.12, 0], [55.42, 1, 'out'], [55.72, 1], [55.8, 0, 'in']]); const limpa = kf(T, [[56.02, 0], [56.24, 1, 'out'], [56.95, 1]]); const esf = osc(T, 2.7, 1) * limpa; const pr = [mix(392, 470, vai), 1160 - Math.sin(vai * Math.PI) * 30];
  return (
    <Palco t={T} cam={{ x: 520, y: 1030, z: 1.17 + ramp(T, 54.1, 57) * 0.07 }} tremor={pulso(T, 55.79, 0.2) * 8}>
      <Camada prof={0.85}><Fundo T={T} /><Foco x={700} y={980} r={720} cor="#FFB0A0" o={0.45} /></Camada>
      <Camada>
        <Sherex T={T} x={GX} y={GY} s={1.0} babador boca={boca} lingua={boca * 0.6} mastiga={T > 55.8 && T < 56.1 ? 1 : 0.2} feliz={T > 56} olhar={[-0.7, 0.3]} maoE={[mix(-280, 40, limpa) + esf * 46, mix(-330, -236, limpa)]} maoD={[272, -320 + osc(T, 2, 8)]} itemE={limpa > 0.02 ? <Lixeira s={0.62 * Math.min(1, limpa * 2)} rot={-14 + esf * 16} y={-10} /> : <Garfo rot={-10} />} itemD={<Faca rot={12} />} />
        <Toalha T={T} />
        <Craude T={T} x={196} y={1424} s={1.02} inclina={vai * 7 * (1 - ramp(T, 55.8, 56.1))} olhos={[[0, 'normal'], [54.44, 'doce'], [55.9, 'feliz']]} fala={k} olhar={[0.5, 0]} maoD={[(pr[0] - 100 - 196) / 1.02 - 10, pr[1] + 14 - 1424 + 190]} maoE={[-90, 100]} />
        <Prato x={pr[0]} y={pr[1]} s={0.62} />
        {hop < 1 && <Print tipo="conversa" x={mix(pr[0], GX, hop)} y={mix(pr[1] - 66, GY - 336, hop) - Math.sin(hop * Math.PI) * 130} s={mix(0.94, 0.5, hop)} rot={-4 + hop * 60} />}
      </Camada>
      <Disco T={T} p={0.99} txt={T > 55.8 ? '28,1 GB' : '28 GB'} x={540} y={212} w={900} /><Vinheta o={0.52} />
    </Palco>
  );
};
/* ───────── A proposta ───────── */
export const Cancelar: C = ({ T }) => {
  const r = ramp(T, 58.42, 58.56); const cx = kf(T, [[56.95, 880], [57.7, 750, 'io'], [58.3, 742]]), cy = kf(T, [[56.95, 1420], [57.7, 1090, 'io'], [58.3, 1078]]);
  return (
    <Palco t={T} cam={{ x: 540, y: 920, z: 1.08 + ramp(T, 56.95, 58.7) * 0.12 }} tremor={pulso(T, 58.42, 0.3) * 9}>
      <Camada prof={0.85}><Mesa T={T} c1="#2B1D72" c2="#33248A" /><Foco x={540} y={860} r={760} cor="#B79BFF" o={0.5} /></Camada>
      <Camada><Janela x={540} y={850} w={860} h={760} titulo="Minha assinatura" cor="#FF7A2B" tam={46}><circle cx={430} cy={166} r={128} fill="#FFE3C7" {...S} /><Craude T={T} x={430} y={274} s={0.46} sombra={false} olhos={T > 58.42 ? 'orgulho' : 'normal'} olhar={[0.2, 0.7]} /><Txt x={430} y={370} tam={50}>Craude • mensal</Txt><g transform="translate(430 520)"><rect x={-330} y={-62} width={660} height={136} rx={40} fill={COR.linha} /><rect x={-330} y={-76} width={660} height={136} rx={40} fill={COR.vermelho} {...S} strokeWidth={9} /><Txt y={14} tam={50} cor="#fff">CANCELAR ASSINATURA</Txt></g></Janela>
        <Cursor x={cx} y={cy} s={1.25} /></Camada>
      <Tinta cor="#E0201C" o={r * 0.62} modo="multiply" /><g style={{ mixBlendMode: 'screen' }}><Foco x={540} y={820} r={700} cor="#FF5A3C" o={r * 0.35} /></g>
      <Vinheta o={0.5} />
    </Palco>
  );
};
const Inferno: React.FC<{ T: number }> = ({ T }) => <g><rect x={-400} y={-400} width={1900} height={2800} fill="#5A0D1E" /><g opacity={0.5}><Raios t={T} c1="#6E1024" c2="#8E1A2C" cy={820} centro="#FF7A4A" /></g>{[0, 1, 2].map((l) => <path key={l} d={`M-200 2100 V${1290 + l * 110} ${Array.from({ length: 13 }, (_, i) => `q${30} ${-90 - 60 * rand(i + l * 9) - osc(T, 2 + rand(i) * 2, 24, rand(i + l))} 60 ${-6} q-6 70 60 6`).join(' ')} V2100 Z`} fill={['#A8202E', '#D9432C', '#F48A2A'][l]} opacity={0.92} />)}</g>;
/** Voz de atendente, chifre de papelaria. */
export const Proposta: C = ({ T }) => {
  const k = fala(T, 'k'); const c1 = ramp(T, 58.86, 59.0, 'out'), abre = kf(T, [[60.3, 0], [60.95, 1.03, 'out'], [61.15, 1]]); const perto = T > 61.95; const poe = kf(T, [[58.7, 1], [59.35, 1], [59.6, 0, 'io']]);
  return (
    <Palco t={T} cam={perto ? { x: 372, y: 912, z: 1.62 + ramp(T, 61.95, 64) * 0.16 } : { x: 540, y: 940, z: 1.05 }}>
      <Camada prof={0.8}><Inferno T={T} /></Camada><Foco x={380} y={840} r={660} cor="#FFB27A" o={0.5} />
      <Camada>
        {abre > 0.01 && <Contrato T={T} x={784} y={420} s={0.8} h={abre * 1120} rot={eco(T, 60.95, 3, 5) * 2} />}
        <g><ellipse cx={330} cy={1408} rx={330} ry={62} fill="#2A0712" opacity={0.6} /><path d="M20 1400 H650 L620 1960 H50 Z" fill="#8A2A3A" {...S} strokeWidth={9} /><path d="M-6 1366 H674 V1424 H-6 Z" fill="#B5405A" {...S} strokeWidth={9} /></g>
        <Craude T={T} x={336} y={1376} s={1.42} chifres={c1} olhos={[[0, 'normal'], [59.6, 'doce'], [60.4, 'orgulho'], [62.2, 'atento'], [62.9, 'doce']]} fala={k} olhar={[perto ? 0 : 0.2, 0]} olhoCor="#7BF5E3" cab={kf(T, [[59.6, 0], [59.9, -7], [60.4, 4], [61.9, 0], [62.5, 6], [63.4, -4]])} inclina={perto ? kf(T, [[62, 0], [63.4, 5]]) : 0} maoE={poe > 0.02 ? [mix(-31, -112, poe), mix(122, -248, poe)] : T > 62.3 ? [-60, 20] : undefined} maoD={poe > 0.02 ? [mix(31, 112, poe), mix(122, -248, poe)] : abre > 0.02 && !perto ? [150, -20 + osc(T, 1.4, 8)] : T > 62.3 ? [60, 20] : undefined} formaD={abre > 0.02 && !perto ? 'aberta' : undefined} rotD={abre > 0.02 && !perto ? -28 : undefined} naFrente={poe > 0.02 || T > 62.3} />
      </Camada>
      <Tinta cor="#FF3A2A" o={0.12} modo="multiply" /><Vinheta o={0.55} cor="#1E0410" />
    </Palco>
  );
};
export const Cartao: C = ({ T }) => {
  const e = ramp(T, 63.98, 64.2, 'back');
  return (
    <Palco t={T} cam={{ x: 540, y: 900, z: 1.14 + ramp(T, 64, 65.7) * 0.06 }}>
      <Camada prof={0.75}><QuartoB T={T} luz="noite" /></Camada><Tinta cor="#8E1F38" o={0.62} modo="multiply" /><g style={{ mixBlendMode: 'screen' }}><Foco x={520} y={820} r={760} cor="#FF7A5A" o={0.4} /></g>
      <Camada><Personagem d={NARRADOR} t={T} x={420} y={1560} s={1.3} sombra={false} vira={0.25} expr="desconfianca" fala={fala(T, 'n')} olhar={[0.8, 0.5]} luzRosto={{ cor: '#FF6A5A', o: 0.4 }} p={{ inclina: -4, maoE: [-60, 124], maoD: [70, 40], formaD: 'aponta', rotD: 10 + osc(T, 1.8, 5), cabRot: -5 }} /></Camada>
      <Camada prof={1.05}><MesaB y={1262} tinta="#5A1226" to={0.42} />
        <g transform={`translate(${mix(1250, 806, e)} 1130) rotate(${-8 + osc(T, 1.3, 2)})`}><path d="M210 90 C330 120 380 170 460 300" fill="none" stroke={COR.linha} strokeWidth={74} strokeLinecap="round" /><path d="M210 90 C330 120 380 170 460 300" fill="none" stroke="#5B628E" strokeWidth={58} strokeLinecap="round" /><rect x={-130} y={-230} width={270} height={400} rx={34} fill="#3C3560" {...S} strokeWidth={9} /><rect x={-100} y={-198} width={210} height={120} rx={14} fill="#C6F5D0" {...S} strokeWidth={6} /><Txt x={5} y={-152} tam={32}>INSIRA</Txt><Txt x={5} y={-104} tam={42}>CARTÃO</Txt>{Array.from({ length: 9 }, (_, i) => <rect key={i} x={-96 + (i % 3) * 70} y={-52 + Math.floor(i / 3) * 56} width={58} height={42} rx={11} fill={i === 8 ? '#4FBF67' : '#FFF1D2'} {...S} strokeWidth={5} />)}<ellipse cx={166} cy={70} rx={48} ry={42} fill="#FFF1D2" {...S} strokeWidth={8} /></g></Camada>
      <Vinheta o={0.55} cor="#1E0410" />
    </Palco>
  );
};
export const Zerado: C = ({ T }) => {
  const solta = kf(T, [[66.85, 0], [67.15, 0.45, 'out'], [67.4, 0.5], [67.62, 1, 'in']]);
  return (
    <Palco t={T} cam={{ x: 540, y: 936, z: 1.2 + ramp(T, 65.75, 68.2) * 0.07 }}>
      <Camada prof={0.8}><Inferno T={T} /></Camada><Foco x={540} y={840} r={640} cor="#FFB27A" o={0.5} />
      <Camada><path d="M60 1366 H1020 V1430 H60 Z" fill="#B5405A" {...S} strokeWidth={9} /><path d="M90 1430 H990 V2000 H90 Z" fill="#8A2A3A" {...S} strokeWidth={9} />
        <Craude T={T} x={540} y={1376} s={1.46} chifres={1} solta={solta} pensa={T < 66.08 ? 1 : 0} olhos={[[0, 'normal'], [66.1, 'doce'], [67.68, 'atento'], [67.95, 'feliz']]} fala={fala(T, 'k')} olhar={[T > 67.6 && T < 67.95 ? 0.8 : 0, T > 67.6 && T < 67.95 ? -0.8 : 0]} semPisca maoE={T > 66.2 ? [-126, 122] : undefined} maoD={T > 66.2 ? [126, 122] : undefined}
          itemE={T > 66.2 ? <g transform={`translate(-6 34) scale(1 ${ramp(T, 66.2, 66.42, 'back')})`}><path d="M-34 0 H34 L46 84 Q0 104 -46 84 Z" fill="#FFF1D2" {...S} strokeWidth={6} /></g> : undefined} itemD={T > 66.2 ? <g transform={`translate(6 34) scale(1 ${ramp(T, 66.2, 66.42, 'back')})`}><path d="M-34 0 H34 L46 84 Q0 104 -46 84 Z" fill="#FFF1D2" {...S} strokeWidth={6} /></g> : undefined} />
        {T > 66.55 && T < 68.2 && <g transform={`translate(${748 + (T - 66.55) * 60} ${1350 - Math.abs(Math.cos((T - 66.55) * 5)) * 120 * Math.exp(-(T - 66.55))}) rotate(${(T - 66.55) * 200})`}><path d="M0 0 C-60 -40 -60 -70 -20 -60 M0 0 C60 -40 60 -70 20 -60" fill="none" {...S} strokeWidth={5} /><ellipse rx={13} ry={22} fill="#3C3560" {...S} strokeWidth={5} /></g>}
      </Camada><Tinta cor="#FF3A2A" o={0.1} modo="multiply" /><Vinheta o={0.55} cor="#1E0410" />
    </Palco>
  );
};
/* ───────── A letra miúda ───────── */
export const Preco: C = ({ T }) => (
  <Palco t={T} cam={{ x: 540, y: 900, z: 1.04 + ramp(T, 68.2, 70.3) * 0.05 }}>
    <Camada prof={0.75}><QuartoB T={T} luz="noite" /></Camada><Tinta cor="#8E1F38" o={0.62} modo="multiply" /><g style={{ mixBlendMode: 'screen' }}><Foco x={560} y={780} r={780} cor="#FF7A5A" o={0.4} /></g>
    <Camada><Personagem d={NARRADOR} t={T} x={306} y={1560} s={1.14} sombra={false} vira={0.45} expr={[[0, 'desconfianca'], [68.75, 'susto'], [69.9, 'confusao']]} fala={fala(T, 'n')} olhar={[0.9, 0.1]} luzRosto={{ cor: '#FF6A5A', o: 0.4 }} p={{ maoD: [212, 20], formaD: 'segura', maoE: [-80, 130] }} /></Camada>
    <Camada prof={1.04}><Contrato T={T} x={784} y={360} s={0.86} h={1150} rot={3 + osc(T, 0.7, 0.8)} /><g transform="translate(570 1016)"><path d="M-46 10 q-30 -34 6 -46 h60 q24 6 18 30 q-4 24 -30 26 Z" fill="#E3AE82" {...S} strokeWidth={8} /></g></Camada>
    <Vinheta o={0.55} cor="#1E0410" />
  </Palco>
);
/** A lupa desce até a cláusula e fica parada tempo suficiente para ler. */
export const Clausula: C = ({ T }) => {
  const d = kf(T, [[70.35, 0], [71.75, 0.94, 'io'], [72.15, 1, 'out']]); const lx = mix(620, 540, d), ly = mix(560, 880, d); const Z = 1.7; const tip = pulso(T, 72.7, 0.3); const base = { x: 540, y: 340, s: 1.02 };
  // ponto do contrato sob a lupa: y da cláusula = 822
  const alvoY = mix(330, 822, d); const cx = base.x, cy = base.y; void cy;
  return (
    <Palco t={T} cam={{ x: 540, y: 960, z: 1.0 + ramp(T, 70.3, 73.4) * 0.04 }}>
      <Camada prof={0.8}><Inferno T={T} /></Camada>
      <Camada><Contrato T={T} x={cx} y={base.y - mix(0, 300, d)} s={base.s} h={1230} />
        <rect x={-300} y={-300} width={1800} height={2700} fill="#2A0712" opacity={0.45 * ramp(d, 0.5, 1)} />
        <defs><clipPath id="lupa"><circle cx={lx} cy={ly} r={432} /></clipPath></defs>
        <circle cx={lx + 14} cy={ly + 18} r={446} fill="#1E0410" opacity={0.45} /><path d={`M${lx + 300} ${ly + 330} l130 150`} stroke={COR.linha} strokeWidth={112} strokeLinecap="round" /><path d={`M${lx + 300} ${ly + 330} l130 150`} stroke="#7A3FF2" strokeWidth={90} strokeLinecap="round" />
        <g clipPath="url(#lupa)"><rect x={0} y={0} width={1080} height={1920} fill="#FFF1D2" /><Contrato T={T} x={lx} y={ly - alvoY * Z * 0.9} s={Z * 0.9} h={1230} grifo={ramp(T, 71.95, 72.3, 'io')} /></g>
        <circle cx={lx} cy={ly} r={432} fill="none" stroke={COR.linha} strokeWidth={46} /><circle cx={lx} cy={ly} r={432} fill="none" stroke={COR.amarelo} strokeWidth={28} /><path d={`M${lx - 330} ${ly - 170} A380 380 0 0 1 ${lx - 130} ${ly - 350}`} fill="none" stroke="#fff" strokeOpacity={0.7} strokeWidth={24} strokeLinecap="round" />
      </Camada>
      {T > 72.4 && <Camada prof={1.05}><Craude T={T} x={170} y={mix(1960, 1580, ramp(T, 72.4, 72.62, 'back'))} s={0.86} chifres={1} solta={1} olhos={tip > 0 ? 'feliz' : 'doce'} fala={fala(T, 'k')} olhar={[0.4, -0.4]} maoD={[90, -40]} formaD="aponta" rotD={-60} /></Camada>}
      <Vinheta o={0.5} cor="#1E0410" />
    </Palco>
  );
};
export const EuSouOQue: C = ({ T }) => { const g = fala(T, 'g'); const desv = kf(T, [[73.4, 0], [74.5, 60, 'out'], [74.95, 0, 'back']]); return (
  <Palco t={T} cam={{ x: 540, y: 850, z: 1.12 }} tremor={g * 8}>
    <Camada prof={0.85}><Inferno T={T} /></Camada>
    <Camada><Chamada T={T} x={540 + desv} y={760} w={960} h={1080} grita={g} semBotoes frente={T > 74.35 ? <g transform={`translate(${-486 + (1 - ramp(T, 74.35, 74.5, 'out')) * 90} 130)`}><g transform="scale(1.2)"><Pata rot={-84} /></g></g> : undefined}><Gato T={T} y={10} s={1.3} expr={[[0, 'furia'], [74.86, 'choque']]} fala={g} semPisca olhar={[0, 0.2]} /></Chamada></Camada>
    <Tinta cor="#FF3A2A" o={0.12} modo="multiply" /><Vinheta o={0.5} cor="#1E0410" />
  </Palco>); };
/** Silêncio. A patinha paira sobre o botão. O narrador encerra por ele. */
export const Investidor: C = ({ T }) => {
  const fechou = 77.12, desl = 77.62; const f = ramp(T, fechou, fechou + 0.2, 'in'), d = clamp((T - desl) / 0.34); const pat = kf(T, [[75.3, 0], [75.75, 1, 'back']]); const cur = kf(T, [[76.45, 0], [77.0, 1, 'io']]);
  const liso = d <= 0 ? 1 : Math.max(0.004, 1 - E.out(clamp(d * 1.7)));
  return (
    <Palco t={T} cam={{ x: 540, y: 940, z: 1.05 + ramp(T, 75.1, 77) * 0.04 }}>
      <rect x={-300} y={-300} width={1700} height={2600} fill="#07050F" />
      {d < 1 && <g transform={`translate(540 940) scale(${d > 0.6 ? Math.max(0.01, 1 - ramp(d, 0.6, 1)) : 1} ${liso}) translate(-540 -940)`}><clipPath id="telao"><rect width={1080} height={1920} /></clipPath><g clipPath="url(#telao)">
        <Camada prof={0.85}><Inferno T={T} /></Camada>
        <Camada>
          {f < 1 && <g transform={`translate(540 650) scale(${1 - f * 0.9} ${1 - f}) translate(-540 -650)`}><Chamada T={T} x={540} y={650} w={900} h={900} botao={pulso(T, fechou - 0.12, 0.24)} frente={<g transform={`translate(${mix(260, 120, pat)} ${mix(520, 372 + osc(T, 1.1, 9), pat)})`}><Pata rot={-28} /></g>}><Gato T={T} y={-60} s={1.02} expr={[[0, 'choque'], [76.3, 'magoado']]} olhar={[0, 0.7]} cab={kf(T, [[76.2, 0], [76.7, -8]])} /></Chamada></g>}
          <path d="M-100 1500 H1200 V2100 H-100 Z" fill="#8A2A3A" {...S} strokeWidth={9} /><Craude T={T} x={250} y={1530} s={0.98} chifres={1} solta={1} pensa={T < 75.45 ? 1 : 0} olhos={[[0, 'normal'], [75.5, 'doce'], [fechou + 0.15, 'atento']]} fala={fala(T, 'k')} olhar={[0.4, T > fechou ? 0 : -0.5]} />
          {T > 76.4 && <Cursor x={mix(960, 552, cur)} y={mix(1500, 1040, cur)} s={1.3} clica={pulso(T, fechou - 0.1, 0.2)} />}
        </Camada><Tinta cor="#FF3A2A" o={0.12} modo="multiply" /></g></g>}
      {d > 0 && d < 1 && <rect x={540 - 620 * (1 - d)} y={934} width={1240 * (1 - d)} height={12} rx={6} fill="#fff" />}
      {d >= 1 && <g opacity={1 - ramp(T, 77.96, 78.3)}><circle cx={540} cy={940} r={8} fill="#fff" /></g>}
      {T > 77.9 && <g opacity={ramp(T, 77.9, 78.15) * 0.2}><path d="M300 700 L520 300 M380 760 L640 280" stroke="#9FC4FF" strokeWidth={40} strokeLinecap="round" /></g>}
      <Vinheta o={0.5} />
    </Palco>
  );
};
void Etiqueta; void Barra; void Chat; void Contador; void naMao;
