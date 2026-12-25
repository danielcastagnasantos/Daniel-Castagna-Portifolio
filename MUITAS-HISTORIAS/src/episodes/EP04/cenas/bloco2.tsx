import React from 'react';
import { Camada, Palco } from '../../../camera/Camera';
import { Craude } from '../../../characters/Craude';
import { Gato } from '../../../characters/Gato';
import { Personagem, poseAndar } from '../../../characters/Personagem';
import { OlhoJanela, Sherex } from '../../../characters/Sherex';
import { NARRADOR } from '../../../config/personagens';
import { COR } from '../../../config/tema';
import { caminhada, eco, mix, mola, osc, ramp, rand, velocidade } from '../../../animations/anim';
import { Etiqueta, Foco, Poeira, Tinta, Vinheta } from '../../../effects/Efeitos';
import { MesaB, QuartoB } from '../../../environments/Quarto';
import { Cascata, Chamada, Contador, Craude as _c, Disparo, JanErro, Mesa, Barra, Print } from './reexporta';
import { Txt } from '../../../props/Festa';
import { fala } from '../voz';
import { C, clamp, kf, Lixeira, naMao, Noite, pulso, queda, reta, S } from './comum';
void _c; void Print; void Lixeira;

const CHAO = 1290, PULO = 26.92, POUSO = 28.98;
const PREDIOS = [['#FF8FB8', 210, 470], ['#FFC933', 180, 330], ['#7FB4F2', 230, 560], ['#B48CFF', 190, 400], ['#FF9F5B', 220, 500], ['#7CD6B4', 180, 360], ['#F2788F', 210, 540], ['#8FA3FF', 200, 420]] as const;
const Predio: React.FC<{ i: number }> = ({ i }) => { const [c, w, h] = PREDIOS[((i % 8) + 8) % 8]; return <g><rect x={-w / 2} y={-h} width={w} height={h} fill={c} {...S} strokeWidth={8} /><rect x={w / 2 - 34} y={-h + 4} width={30} height={h - 4} fill={COR.linha} opacity={0.16} />{Array.from({ length: Math.floor(h / 90) * 2 }, (_, k) => <rect key={k} x={(k % 2 ? 1 : -1) * w * 0.22 - 22} y={-h + 34 + Math.floor(k / 2) * 88} width={44} height={50} rx={5} fill={rand(k + i * 3) > 0.4 ? '#FFF6C9' : '#5E79C9'} {...S} strokeWidth={5} />)}<path d={`M${-w / 2 - 10} ${-h} H${w / 2 + 10}`} {...S} strokeWidth={15} />{i % 3 === 0 && <path d={`M0 ${-h} V${-h - 70} M-24 ${-h - 50} H24`} {...S} strokeWidth={8} />}</g>; };
const Carro: React.FC<{ cor: string }> = ({ cor }) => <g><path d="M-120 -30 Q-118 -70 -70 -74 L-40 -120 H46 L78 -74 Q122 -70 122 -30 Z" fill={cor} {...S} strokeWidth={8} /><path d="M-30 -110 H2 V-76 H-54 Z M14 -110 H40 L62 -76 H14 Z" fill="#CFF1FF" {...S} strokeWidth={5} /><circle cx={-66} cy={-26} r={27} fill="#2A2044" /><circle cx={-66} cy={-26} r={11} fill="#D9D6E3" /><circle cx={70} cy={-26} r={27} fill="#2A2044" /><circle cx={70} cy={-26} r={11} fill="#D9D6E3" /></g>;
const Fps: React.FC<{ v: number; T: number; x?: number; y?: number }> = ({ v, T, x = 792, y = 262 }) => { const bom = v > 55; return <g transform={`translate(${x + (v < 20 ? osc(T, 6, 3) : 0)} ${y}) scale(${bom ? 1 + pulso(T, POUSO, 0.3) * 0.2 : 1})`}><rect x={-172} y={-64} width={344} height={132} rx={30} fill={bom ? '#4FBF67' : COR.vermelho} {...S} strokeWidth={9} /><Txt y={v >= 100 ? 25 : 28} tam={v >= 100 ? 70 : 84} cor="#fff" borda={COR.linha}>{`${Math.round(v)} FPS`}</Txt></g>; };
/** Céu e janela do jogo fictício. */
const Ceu: React.FC<{ T: number; vazio?: number }> = ({ T, vazio = 0 }) => <g><rect x={-400} y={-400} width={1900} height={2800} fill="#7FD3F7" /><rect x={-400} y={700} width={1900} height={1700} fill="#C6F0FF" /><circle cx={230} cy={420} r={92} fill="#FFE27A" {...S} strokeWidth={8} />{[0, 1, 2, 3].map((i) => <g key={i} transform={`translate(${((i * 380 + 1500 - T * 26 * (1 + i * 0.2)) % 1500) - 200} ${470 + (i % 2) * 150}) scale(${0.8 + i * 0.12})`}><path d="M-90 20 C-120 -20 -60 -50 -40 -30 C-20 -76 50 -66 48 -26 C90 -40 110 10 80 20 Z" fill="#fff" {...S} strokeWidth={6} /></g>)}{vazio > 0 && <g opacity={vazio * 0.5}>{Array.from({ length: 12 }, (_, i) => <path key={i} d={`M${-400 + i * 170} 1200 V2300 M-400 ${1300 + i * 90} H1500`} stroke="#7FB4DC" strokeWidth={4} />)}</g>}</g>;
const Moldura: React.FC<{ txt?: string }> = ({ txt = 'meu_jogo.exe' }) => <g><path d="M-20 -20 H1100 V170 H-20 Z" fill="#2E8F8A" {...S} strokeWidth={10} /><Txt x={56} y={134} tam={52} meio={false} cor="#fff" peso={800}>{txt}</Txt>{[COR.amarelo, '#7BF5E3', COR.vermelho].map((c, i) => <circle key={c} cx={900 + i * 58} cy={116} r={19} fill={c} {...S} strokeWidth={6} />)}</g>;
const Azulejo: React.FC<{ x: number; y: number; rot?: number }> = ({ x, y, rot = 0 }) => <g transform={`translate(${x} ${y}) rotate(${rot})`}><rect x={-90} y={0} width={180} height={64} rx={10} fill="#8D93AD" {...S} strokeWidth={8} /><rect x={-90} y={0} width={180} height={20} rx={8} fill="#7CC872" {...S} strokeWidth={6} /></g>;
/** O jogo roda travado de verdade: antes do pouso tudo é desenhado em 12 quadros por segundo. */
const Mundo: React.FC<{ T: number }> = ({ T }) => {
  const t = T < POUSO ? Math.floor(T * 12) / 12 : T; const vel = 330, sc = 0.44, c = 1.75; const anda = Math.min(t, PULO); const xw = (anda - 23.4) * vel; const cai = 27.36; const ar = T >= PULO - 0.08;
  const cy = ar ? kf(t, [[PULO, 0], [27.42, -430, 'out'], [28.42, -452], [POUSO, 0, 'in']]) : 0; const f = (anda - 23) * c * 1.35;
  const itens = Array.from({ length: 9 }, (_, i) => i + Math.floor(xw * 0.6 / 232) - 2);
  return <g>
    <Ceu T={t} vazio={ramp(T, 27.6, 28.6)} />
    {itens.map((i) => { const k = ((i % 9) + 9) % 9, sx = i * 232 - xw * 0.6 + 60; const t0 = cai + rand(k + 2) * 0.62, q = queda(t, t0, 3600, -120); return q > 1500 ? null : <g key={k} transform={`translate(${sx} ${CHAO + q}) rotate(${(t > t0 ? (t - t0) * (rand(k) - 0.5) * 90 : 0)})`}><Predio i={i} /></g>; })}
    {Array.from({ length: 9 }, (_, k) => { const i = k + Math.floor(xw / 180) - 1, sx = i * 180 - xw; const fim = t >= PULO; const base = Math.floor(((PULO * 1 - 23.4) * vel) / 180) - 1; const ult = fim && k === 3; const t0 = cai + 0.3 + Math.abs(k - 3) * 0.02 + (8 - k) * 0.055; const q = ult ? 0 : queda(t, t0, 3400, -60); void base; return q > 1100 ? null : <Azulejo key={k} x={sx + 90} y={CHAO + q} rot={ult ? eco(T, POUSO, 4, 7) * 3 : t > t0 ? (t - t0) * (k % 2 ? 70 : -60) : 0} />; })}
    {[['#F0483E', 240, 0.3], ['#5C7CFA', 900, 0.52]].map(([c2, x, d], i) => { const t0 = cai + +d, q = queda(t, t0, 3000, -420); const px = ((+x - xw * 1.0 + t * 90 + 6000) % 1500) - 180; return q > 1300 ? null : <g key={i} transform={`translate(${px} ${CHAO + 4 + q}) rotate(${t > t0 ? (t - t0) * 160 : 0}) scale(0.8)`}><Carro cor={c2 as string} /></g>; })}
    {/* o boneco é o narrador em miniatura */}
    <Personagem d={NARRADOR} t={t} x={heroiX} y={CHAO + cy} s={sc} vista={ar ? 'frente' : 'lado'} vira={ar ? 0.3 : 0.8} sombra={!ar || T > POUSO} expr={T < 27.75 ? 'radiante' : T < POUSO ? 'susto' : 'surpresa'} olhar={T > 27.7 ? [0, 1] : [0.4, 0]} semPisca
      p={ar ? T < POUSO ? { maoE: [-190, -70 + osc(t, 2.4, 60)], maoD: [190, -70 - osc(t, 2.4, 60)], formaE: 'aberta', formaD: 'aberta', peE: [-24, -30 + osc(t, 2.4, 40), -20], peD: [24, -30 - osc(t, 2.4, 40), 20] } : { sq: 1 - eco(T, POUSO, 4, 8) * 0.22, maoE: [-150, 90], maoD: [150, 90], formaE: 'aberta', formaD: 'aberta' } : poseAndar(caminhada(f, 110, 70))} />
    <Poeira x={heroiX} y={CHAO} p={(T - POUSO) / 0.4} s={0.6} />
  </g>;
};
// posição do herói: exatamente no meio do azulejo que sobra (k = 3)
const xwP = (Math.floor(PULO * 12) / 12 - 23.4) * 330; const heroiX = (3 + Math.floor(((PULO - 23.4) * 330) / 180) - 1) * 180 - (PULO - 23.4) * 330 + 90; void xwP;
export const Jogo: C = ({ T }) => (
  <Palco t={T < POUSO ? 0 : T} cam={{ x: 540, y: 960 - ramp(T, PULO, 27.5) * 90 + ramp(T, 28.4, POUSO, 'in') * 90, z: 1.02 + ramp(T, 26.9, 27.5) * 0.06 }} tremor={pulso(T, POUSO, 0.2) * 10}>
    <Camada><Mundo T={T} /></Camada>
    <Moldura /><Fps T={T} v={T < 28.3 ? 12 + Math.round(osc(Math.floor(T * 3), 0.37, 0.7)) : kf(T, [[28.3, 14], [POUSO, 600, 'in']])} />
    <Vinheta o={0.3} />
  </Palco>
);
/** O que sobrou da cidade: um azulejo e um rapaz. */
const Resto: React.FC<{ T: number; y?: number }> = ({ T, y = 1290 }) => <g><Ceu T={T} vazio={1} /><Azulejo x={heroiX} y={y} /></g>;
export const Apagou: C = ({ T }) => {
  const g = fala(T, 'g');
  return (
    <Palco t={T} cam={{ x: 540, y: 960, z: 1.03 + g * 0.012 }} tremor={g * 7}>
      <Camada><Resto T={T} /><Personagem d={NARRADOR} t={T} x={heroiX} y={1290} s={0.44} expr="medo" olhar={[0, -0.9]} p={{ maoE: [-60, 60], maoD: [60, 60], sq: 0.94 }} /></Camada>
      <Camada prof={1.03}><Chamada T={T} x={540 + kf(T, [[29.3, 0], [31, 50]])} y={560} w={880} h={760} s={mola(T, 29.12, 3.2, 8) * 0.96} grita={g} semBotoes><Gato T={T} y={0} s={1.0} expr={[[0, 'furia'], [31.36, 'mandao']]} fala={g} semPisca olhar={[0, 0.4]} pataD={[250, 110 - g * 60]} aponta pataE={T > 29.9 ? [-250, 110 - g * 50] : undefined} /></Chamada></Camada>
      <Fps T={T} v={600} x={806} y={1150} /><Vinheta o={0.4} />
    </Palco>
  );
};
export const Grafico: C = ({ T }) => {
  const b = kf(T, [[32.75, 0.02], [33.35, 1.06, 'out'], [33.55, 1]]); const h = 40 + b * 860;
  return (
    <Palco t={T} cam={{ x: 540, y: 960 - ramp(T, 32.75, 33.5) * 40, z: 1.02 + ramp(T, 31.7, 34) * 0.04 }}>
      <Camada><Resto T={T} y={2600} /><Foco x={330} y={900} r={620} cor="#FFF6CF" o={0.8} /></Camada>
      <Camada>
        <Sherex T={T} x={1000} y={1424} s={0.24} boca={0.35 + 0.35 * osc(T, 2.2)} mastiga={1} olhar={[-0.6, 0]} /><g transform="translate(918 1372) scale(0.16) rotate(-20)"><Predio i={2} /></g>
        <g transform="translate(720 1240)"><rect x={-270} y={-720} width={560} height={800} rx={26} fill="#FFFDF6" {...S} strokeWidth={11} />{[1, 2, 3, 4].map((i) => <path key={i} d={`M-240 ${-i * 150} H260`} stroke="#D9D3EA" strokeWidth={6} />)}
          <rect x={-190} y={-26} width={150} height={26} fill={COR.vermelho} {...S} strokeWidth={7} /><Txt x={-115} y={-46} tam={48}>12</Txt><Txt x={-115} y={54} tam={36} peso={800}>antes</Txt>
          <rect x={50} y={-h} width={160} height={h} fill="#4FBF67" {...S} strokeWidth={9} /><rect x={62} y={-h + 10} width={26} height={h - 20} rx={10} fill="#fff" opacity={0.35} /><Txt x={130} y={54} tam={36} peso={800}>depois</Txt>{b > 0.5 && <Txt x={130} y={-h + 96} tam={74} cor="#fff" borda={COR.linha}>600</Txt>}<path d="M-250 0 H270" {...S} strokeWidth={10} /></g>
        <Craude T={T} x={264} y={1404} s={1.16} pensa={T < 31.86 ? 1 : 0} olhos={[[0, 'normal'], [32.6, 'orgulho'], [33.3, 'feliz']]} fala={fala(T, 'k')} olhar={[0.3, -0.1]} inclina={kf(T, [[32.6, 0], [32.85, -7, 'out'], [33.2, 3, 'back'], [33.6, 0]])} cab={kf(T, [[31.9, 0], [32.2, -5], [33.3, -8]])} maoD={kf(T, [[32.65, 0], [32.95, 1, 'back']]) > 0.3 ? [214, -40 + osc(T, 1.6, 7)] : undefined} formaD={T > 32.75 ? 'aponta' : undefined} rotD={T > 32.75 ? -24 : undefined} maoE={T > 32.9 ? [-112, 74] : undefined} />
      </Camada>
      <Vinheta o={0.34} />
    </Palco>
  );
};
export const Vazio: C = ({ T }) => { const q = queda(T, 34.22, 2100); return (
  <Palco t={T} cam={{ x: heroiX, y: 1000, z: 1.12 - ramp(T, 34.1, 35.3) * 0.12 }}>
    <Camada><Resto T={T} y={1200} /><g transform={`translate(${heroiX + 330} ${-60 + q}) rotate(${(T - 34.2) * 130}) scale(0.7)`}><Carro cor="#FFC933" /></g><Personagem d={NARRADOR} t={T} x={heroiX} y={1200} s={0.62} expr={[[0, 'neutro'], [34.75, 'desconfianca']]} olhar={[kf(T, [[34.4, 0], [34.6, 0.9]]), kf(T, [[34.4, -0.5], [34.95, 0.9]])]} p={{ cabRot: kf(T, [[34.5, 0], [35, 8]]) }} /></Camada>
    <Moldura /><Fps T={T} v={600} /><Vinheta o={0.3} />
  </Palco>); };
const Relogio: React.FC<{ x: number; y: number; h: string }> = ({ x, y, h }) => <g transform={`translate(${x} ${y})`}><rect x={-118} y={-52} width={236} height={104} rx={20} fill="#171434" {...S} strokeWidth={9} /><text textAnchor="middle" y={26} fontFamily="Poppins" fontWeight={800} fontSize={70} fill="#FF6B5A" letterSpacing={3}>{h}</text></g>;
export const BoaNoite: C = ({ T }) => { const b = kf(T, [[35.35, 0], [35.75, 1, 'io'], [36.3, 1], [36.7, 0, 'io']]); return (
  <Palco t={T} cam={{ x: 560, y: 930, z: 1.05 + ramp(T, 35.2, 37.4) * 0.05 }}>
    <Camada prof={0.75}><QuartoB T={T} luz="noite" /><Sherex T={T} x={250} y={1240} s={0.36} opaco={0.96} olhar={[0.5, 0]} mastiga={0.8} boca={0.2} /></Camada><Noite x={540} y={860} r={840} brilho={0.55} />
    <Camada><Personagem d={NARRADOR} t={T} x={470} y={1552} s={1.24} sombra={false} expr={[[0, 'neutro'], [35.4, 'dormindo'], [36.6, 'decepcao']]} fala={Math.max(fala(T, 'n'), b * 0.5)} olhar={[0.2, 0.3]} luzRosto={{ cor: '#9FC4FF', o: 0.35 }} p={{ maoE: [mix(-130, -170, b), mix(120, -150, b)], maoD: [mix(130, 176, b), mix(120, -130, b)], formaE: 'punho', formaD: 'punho', cotE: 1, cotD: 1, sq: 1 + b * 0.05, cabRot: b * -7 }} /></Camada>
    <Camada prof={1.04}><MesaB y={1250} tinta="#1B1F5A" /><Craude T={T} x={880} y={1372} s={0.84} olhos="doce" olhar={[-0.7, -0.4]} /><Relogio x={204} y={1312} h="23:40" /></Camada>
    <Vinheta o={0.55} />
  </Palco>); };
export const Pedido: C = ({ T }) => { const ap = kf(T, [[38.55, 0], [38.75, 1, 'back'], [40.5, 1], [40.9, 0.3]]); return (
  <Palco t={T} cam={{ x: 560 + ramp(T, 37.35, 41) * 20, y: 900, z: 1.16 + ramp(T, 37.35, 41) * 0.06 }}>
    <Camada prof={0.75}><QuartoB T={T} luz="noite" /><Sherex T={T} x={150} y={1290} s={0.42} opaco={0.97} olhar={[0.7, 0]} boca={T > 40 ? 0.5 * ramp(T, 40, 40.3) : 0.05} /></Camada><Noite x={600} y={860} r={820} brilho={0.55} />
    <Camada><Personagem d={NARRADOR} t={T} x={380} y={1540} s={1.26} sombra={false} vira={0.4} expr={[[0, 'decepcao'], [38.3, 'neutro'], [40.0, 'feliz']]} fala={fala(T, 'n')} olhar={[0.85, 0.25]} luzRosto={{ cor: '#9FC4FF', o: 0.35 }} p={{ inclina: 7, maoD: [150 + ap * 46, 120 - ap * 70], formaD: 'aponta', rotD: mix(60, -8, ap) + osc(T, 2.2, 5 * ap), maoE: [-130, 150] }} /></Camada>
    <Camada prof={1.04}><MesaB y={1250} tinta="#1B1F5A" /><Craude T={T} x={830} y={1346} s={1.02} olhos={[[0, 'normal'], [38.6, 'atento'], [40.2, 'doce']]} olhar={[-0.8, -0.5]} cabY={pulso(T, 38.95, 0.3) * 16 + pulso(T, 39.8, 0.3) * 16 + pulso(T, 40.5, 0.3) * 16} /></Camada>
    <Vinheta o={0.55} />
    <g transform="translate(0 0)"><Etiqueta txt="SE DER ERRO: PRINT" x={552} y={262} t={T} t0={39.35} tam={58} rot={-3} /></g>
  </Palco>); };
export const ComPrazer: C = ({ T }) => { const r = kf(T, [[41.05, 0], [41.35, 1, 'out'], [41.75, 0.9], [41.95, 0]]); const off = T > 41.74 ? 1 : 0; return (
  <Palco t={T} cam={{ x: 600, y: 880, z: 1.3 }}>
    <Camada prof={0.75}><QuartoB T={T} luz="noite" /></Camada><Noite x={620} y={860} r={760} brilho={off ? 0 : 0.6} />
    <Camada><MesaB y={1250} tinta="#1B1F5A" /><Craude T={T} x={600} y={1330} s={1.36} pensa={T < 41.08 ? 1 : 0} olhos={[[0, 'normal'], [41.3, 'feliz'], [41.74, 'atento']]} semPisca fala={fala(T, 'k')} inclina={r * 9} cab={r * 9} cabY={r * 12} maoD={[31 + r * 20, 122 - r * 30]} maoE={[-31 - r * 90, 122 + r * 10]} /></Camada>
    {off === 1 && <g><rect width={1080} height={1920} fill="#0B0822" opacity={0.9} /><Camada prof={0.75}><OlhoJanela x={196} y={870} s={0.62} ab={ramp(T, 41.86, 41.94)} rot={-5} /><OlhoJanela x={296} y={870} s={0.62} ab={ramp(T, 41.86, 41.94)} rot={5} /></Camada><Camada><g transform={`translate(600 860)`}>{[-1, 1].map((l) => <g key={l} transform={`translate(${l * 70} 0)`}><rect x={-50} y={-76} width={100} height={152} rx={50} fill="#7BF5E3" opacity={0.18} /><rect x={-26} y={-52} width={52} height={104} rx={24} fill="#7BF5E3" /></g>)}</g></Camada></g>}
    <Vinheta o={0.6} />
  </Palco>); };

/** Um print do erro do print do erro. */
const P1 = 42.72, E2 = 43.12, P2 = 43.66, E3 = 44.02, P3 = 44.84, AC = 45.02, FIM = 46.55;
export const Logica: C = ({ T }) => {
  const ac = clamp((T - AC) / (FIM - AC)), n = T < P1 ? 0 : T < P2 ? 1 : T < P3 ? 2 : T < AC ? 3 : 3 + 7900 * Math.pow(ac, 2.6), jan = 3 + 62 * Math.pow(ac, 1.45); const cam = kf(T, [[42.1, 1.18], [44.9, 1.24, 'lin'], [45.5, 1.02, 'io'], [46.55, 0.96, 'in']]);
  const tam = kf(T, [[42.1, 0.17], [P1 + 0.35, 0.17], [P1 + 0.5, 0.25, 'back'], [P2 + 0.35, 0.25], [P2 + 0.5, 0.36, 'back'], [P3 + 0.2, 0.36], [45.6, 0.92], [46.55, 1.72, 'in']]); const sx = kf(T, [[42.1, 912], [45, 890], [46.2, 600, 'io']]), sy = kf(T, [[42.1, 1404], [45, 1404], [46.55, 1700, 'in']]);
  const bm = (t0: number) => pulso(T, t0, 0.24); const boca = T < AC ? Math.min(1, bm(P1 + 0.26) + bm(P2 + 0.26) + bm(P3 + 0.12)) : 0.55 + 0.45 * osc(T, 4 + ac * 2.4) * (1 - ac * 0.4); const M: [number, number] = [sx, sy - 330 * tam];
  const fatia = (t0: number, i: number) => { const u = clamp((T - t0) / 0.3); if (T < t0 || u >= 1) return null; const p = reta([540, 760], M, u * u); return <JanErro key={`v${i}`} x={p[0]} y={p[1] - Math.sin(u * Math.PI) * 170} s={mix(0.7, 0.1, u)} sx={1 - u * 0.4} skew={u * 26} rot={u * 40} linhas={i ? ['Erro ao salvar', 'o print'] : ['Cidade não', 'encontrada']} />; };
  const voam = T < AC ? [] : Array.from({ length: 7 }, (_, k) => k);
  return (
    <Palco t={T} cam={{ x: 540, y: 960 - (cam - 1) * 420, z: cam }} tremor={ac * 9}>
      <Camada prof={0.85}><Mesa T={T} c1="#2B1D72" c2="#33248A" /><Foco x={540} y={760} r={820} cor="#B79BFF" o={0.5} /></Camada>
      <Camada>
        <Barra hora={T < AC ? '23:58' : `0${Math.floor((ac * 187) / 60)}:${String(Math.floor((ac * 187) % 60)).padStart(2, '0')}`} y={1640} />
        {tam > 0.5 && <Sherex T={T} x={sx} y={sy} s={tam} sy={1 + boca * 0.04} boca={boca} mastiga={1} lingua={clamp(ac * 2 - 0.8) * 0.8} olhar={[0, 0.2]} />}
        {T < AC ? <>{T > 42.16 && <JanErro x={540} y={750} s={0.92 * mola(T, 42.16, 3.2, 14)} rot={-1} linhas={['Cidade não', 'encontrada']} />}{T > E2 && <JanErro x={566} y={800} s={0.92 * mola(T, E2, 3.2, 14)} rot={1} cor="#F08A24" titulo="AVISO" linhas={['Erro ao salvar', 'o print']} />}{T > E3 && <JanErro x={596} y={852} s={0.92 * mola(T, E3, 3.2, 14)} rot={-1} linhas={['Erro ao salvar', 'o print']} />}</> : <Cascata n={jan} max={14} cx={540} cy={kf(T, [[45, 800], [45.75, 540, 'io'], [46.4, 500]])} abre={1 - ac * 0.35} s={0.8 - ac * 0.36} />}
        {/* cada clique vira mordida: a janela encolhe em perspectiva até a boca */}
        {fatia(P1 + 0.04, 0)}{fatia(P2 + 0.04, 1)}{fatia(P3 + 0.02, 2)}
        {voam.map((k) => { const r = 2.6 + ac * 1.6, u = (T * r + k / 7) % 1; const x0 = 540 + (rand(k + Math.floor(T * r + k / 7) * 3) - 0.5) * 760, y0 = 560 - ac * 130 + rand(k + 9) * 200; const p = reta([x0, y0], M, u * u); return <JanErro key={`f${k}`} x={p[0]} y={p[1] - Math.sin(u * Math.PI) * 120} s={mix(0.5 - ac * 0.12, 0.07, u) * Math.min(1, u * 8) * (0.7 + ac * 0.5)} sx={1 - u * 0.45} skew={u * 30 * (x0 > M[0] ? -1 : 1)} rot={(x0 > M[0] ? -1 : 1) * u * 34} cor={[COR.vermelho, '#7A3FF2', '#F08A24', '#2E8F8A'][k % 4]} linhas={['Erro ao salvar', 'o print']} />; })}
        {tam <= 0.5 && <Sherex T={T} x={sx} y={sy} s={tam} boca={boca} mastiga={pulso(T, P1 + 0.5, 0.4) + pulso(T, P2 + 0.5, 0.4)} olhar={[-0.7, -0.4]} />}
        <Craude T={T} x={kf(T, [[44.9, 250], [46, 170]])} y={1420} s={kf(T, [[44.9, 0.86], [46.4, 0.62]])} olhos={[[0, 'normal'], [E2 + 0.1, 'atento'], [P3, 'feliz']]} pensa={T > E3 + 0.2 && T < P3 - 0.08 ? 1 : 0} olhar={[0.6, -0.6]} cab={kf(T, [[E3 + 0.1, 0], [E3 + 0.35, 14, 'back'], [P3, 0, 'back']])} maoD={[96, 6 + (pulso(T, P1 - 0.06, 0.18) + pulso(T, P2 - 0.06, 0.18) + pulso(T, P3 - 0.06, 0.18) + (T > AC ? Math.max(0, osc(T, 7)) : 0)) * 22]} maoE={[-96, 30]} itemD={<g transform="translate(20 -30)"><rect x={-66} y={-44} width={132} height={88} rx={16} fill="#3C3560" {...S} /><rect x={-26} y={-62} width={52} height={24} rx={7} fill="#3C3560" {...S} strokeWidth={6} /><circle r={30} fill="#6FE9FF" {...S} /><circle cx={-8} cy={-8} r={8} fill="#fff" /><circle cx={50} cy={-28} r={7} fill={COR.vermelho} /></g>} />
        {[P1, P2, P3].map((p, i) => <Disparo key={p} T={T} t0={p} x={540 + i * 28} y={750 + i * 34} w={800} h={450 - i * 46} />)}
      </Camada>
      <Contador T={T} n={n} x={540} y={186} s={0.98 + (pulso(T, P1, 0.2) + pulso(T, P2, 0.2) + pulso(T, P3, 0.2)) * 0.12 + ac * 0.12} />
      <Vinheta o={0.5} />
    </Palco>
  );
};
void naMao; void Tinta; void velocidade;
