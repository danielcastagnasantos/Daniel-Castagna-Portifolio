import React from 'react';
import { eco, kf, kf2, mola, osc, ramp } from '../../../animations/anim';
import { Camada, Palco } from '../../../camera/Camera';
import { Personagem, poseAndar } from '../../../characters/Personagem';
import { caminhada } from '../../../animations/anim';
import { BARBEIRO, FLORISTA, HOM1, HOM2, HOM3, MEDICO, NAM1, NAM2, NAM3, PADEIRO, PREFEITO } from '../../../config/personagens';
import { COR } from '../../../config/tema';
import { Foco, Raios, Vinheta } from '../../../effects/Efeitos';
import { Cama, Chuvisco, PalcoPraca, Portas, PracaNoite, QuartoNando, VisaoNoturna } from '../../../environments/FideliaNoite';
import { Txt } from '../../../props/Festa';
import { Buque, ChapeuPadeiro } from '../../../props/Fidelia';
import { Bolo3, Palpebras, Veu, Zs } from '../../../props/Sono';
import { b, fim, pal } from '../voz';
import { badala, C, Marina, NandoP, S } from './comum';
/** Imagem da câmera: 22:01, todo mundo no chão. Um levanta. */
export const DezEUm: C = ({ T }) => { const l = b(79.7), r = kf(T, [[l, -90], [l + 0.45, 6, 'in'], [l + 0.6, 0, 'out']]); return (
  <Palco t={T} cam={{ x: 540, y: 1040, z: kf(T, [[b(77.9), 1.02], [b(80.8), 1.1]]) }}>
    <PracaNoite T={T} hora="22:01" som={1} seed={4} /><Foco x={540} y={1330} r={480} o={0.4} />
    <Camada>{[{ d: BARBEIRO, x: 60, y: 1300, s: 0.52, r: 90 }, { d: NAM3, x: 1040, y: 1310, s: 0.55, r: -90 }, { d: MEDICO, x: -70, y: 1700, s: 0.72, r: 90 }, { d: NAM1, x: 1150, y: 1700, s: 0.74, r: -90 }].map((g, i) => <Personagem key={i} d={g.d} t={T} x={g.x} y={g.y - 40} s={g.s} rot={g.r} semPisca sombra={false} expr="dormindo" p={{ maoE: [-150, 120], maoD: [130, 110] }} />)}
      <Personagem d={HOM1} t={T} x={560} y={1490 - 60 * Math.min(1, -r / 90)} s={0.86} rot={Math.min(0, r)} semPisca sombra={false} expr="dormindo" p={{ maoE: [-60, 190], maoD: [60, 190], cotE: 0.2, cotD: 0.2, cabRot: T > l + 0.5 ? 14 : 0 }} /></Camada>
    <VisaoNoturna T={T} hora={`22:01:${String(12 + Math.floor((T - b(77.9)) * 1)).padStart(2, '0')}`} bat={0.72} falha={T < b(78.3) ? 1 - (T - b(77.9)) / b(0.4) : 0} /><Vinheta o={0.5} />
  </Palco>); };
/** uma porta, outra, todas */
export const PortasCena: C = ({ T }) => { const t1 = pal(18, 2), t2 = pal(18, 4), t3 = pal(18, 6), ab = (i: number) => ramp(T, i === 4 ? t1 : i === 2 ? t2 : t3 + [0, 0.12, 0, 0.05, 0, 0.16, 0.08, 0.2, 0.1][i], (i === 4 ? t1 : i === 2 ? t2 : t3 + 0.1) + 0.34, 'back'), D = [HOM2, NAM1, BARBEIRO, HOM3, MEDICO, NAM2, NAM3, HOM1, FLORISTA]; return (
  <Palco t={T} tremor={T > t3 + 0.2 ? 9 * Math.exp(-(T - t3 - 0.2) * 4) : 0} cam={{ x: kf(T, [[b(80.8), 540], [t2 - 0.16, 540], [t2 + 0.1, 800, 'out'], [t3 - 0.12, 780], [t3 + 0.2, 540, 'out']]), y: kf(T, [[b(80.8), 900], [t2 - 0.16, 900], [t2 + 0.1, 480, 'out'], [t3 - 0.12, 500], [t3 + 0.2, 890, 'out']]), z: kf(T, [[b(80.8), 1.7], [t2 - 0.16, 1.86], [t2 + 0.1, 1.8], [t3 - 0.12, 1.86], [t3 + 0.2, 0.98, 'outExpo'], [b(89.6), 1.03]]) }}>
    <Camada><Portas T={T} abre={ab} dentro={(i) => <Personagem d={D[i]} t={T} x={0} y={0} s={0.52} semPisca sombra={false} expr="dormindo" p={{ maoE: [-120, 60], maoD: [120, 60], cabRot: [12, -10, 14, -12, 10, -14, 12, -10, 8][i] + osc(T, 0.36, 3, i * 0.2) }} />} /></Camada>
    <VisaoNoturna T={T} hora={`22:0${T < t3 ? 2 : 3}`} bat={0.6} o={0.8} zoom={T < t3 ? '4x' : undefined} falha={T < b(81.1) ? 0.8 : 0} /><Vinheta o={0.5} />
  </Palco>); };
/** a procissão */
export const Andando: C = ({ T }) => { const a = b(89.6), cx = 200 + (T - a) * 230, L = [{ d: MEDICO, dx: -430, y: 1330, s: 0.62 }, { d: NAM2, dx: 60, y: 1320, s: 0.6 }, { d: HOM2, dx: 420, y: 1330, s: 0.62 }, { d: PREFEITO, dx: -330, y: 1540, s: 0.86, faixa: 'PREFEITO' }, { d: FLORISTA, dx: 20, y: 1560, s: 0.88, it: <Buque y={-30} s={0.95} /> }, { d: PADEIRO, dx: 380, y: 1550, s: 0.86, ch: <ChapeuPadeiro />, bolo: true }, { d: BARBEIRO, dx: 720, y: 1560, s: 0.88 }] as any[]; const v = pal(19, 6); return (
  <Palco t={T} cam={{ x: cx, y: kf(T, [[a, 1010], [v - 0.1, 1000], [v + 0.18, 930, 'out'], [b(96.6), 940]]), z: kf(T, [[a, 1.02], [v - 0.1, 1.05], [v + 0.18, 1.5, 'back'], [b(96.6), 1.54]]) }}>
    <PracaNoite T={T} hora="22:04" som={1} seed={5} torre={700} /><Foco x={540} y={1200} r={620} o={0.3} />
    <Camada>{L.map((g, i) => { const w = poseAndar(caminhada(T * 0.72 + i * 0.19, 60, 34)); return <g key={i}><Personagem d={g.d} t={T} vista="lado" x={cx + g.dx} y={g.y} s={g.s} semPisca expr="dormindo" faixa={g.faixa} p={{ ...w, cabRot: 10 + osc(T, 0.72, 4, i * 0.2), maoE: g.bolo ? [70, -200] : [170, 0 + osc(T, 0.72, 10, i * 0.2)], maoD: g.bolo ? [110, -200] : g.it ? [120, 40] : [180, 24 + osc(T, 0.72, 10, i * 0.2 + 0.1)], cotE: 0.2, cotD: 0.2, formaE: 'relax' }} itemD={g.it} chapeu={g.ch} />{g.bolo && <Bolo3 T={T} x={cx + g.dx + 74} y={g.y - 640} s={0.62} />}</g>; })}</Camada>
    <VisaoNoturna T={T} hora="22:04" bat={0.5} /><Vinheta o={0.5} />
  </Palco>); };
const Plateia: React.FC<{ T: number; ergue: number }> = ({ T, ergue }) => <>{[HOM1, NAM2, HOM3, NAM1, MEDICO].map((d, i) => <Personagem key={i} d={d} t={T} vista="costas" x={40 + i * 250} y={1700 + (i % 2) * 70} s={0.72} p={{ cabRot: 12 * (i % 2 ? 1 : -1), maoE: ergue > 0 ? [-150, 60 - ergue * 250] : undefined, maoD: ergue > 0 ? [150, 60 - ergue * 250] : undefined, formaE: 'aberta', formaD: 'aberta' }} />)}</>;
/** Marina de véu no fundo do palco, quase fora da luz */
const Vulto: React.FC<{ T: number; x?: number; o?: number }> = ({ T, x = 800, o = 1 }) => <g opacity={o} style={{ filter: 'brightness(.62)' }}><Marina T={T} x={x} y={1176} s={0.66} semPisca expr="neutro" olhar={[0, 0]} cracha={0} e={0} d={0} p={{ maoE: [-50, 110], maoD: [50, 110], naFrente: false }} chapeu={<Veu T={T} frente={1} />} /></g>;
/** todo mundo obedecendo */
export const Obedecendo: C = ({ T }) => { const v = pal(20, 2), h = kf(T, [[v - 0.2, 0], [v + 0.12, 1, 'back'], [v + 0.9, 1], [v + 1.15, 0.1, 'out'], [b(102.6), 0.1], [b(102.6) + 0.2, 1, 'back']]), e = kf(T, [[v + 0.08, 0], [v + 0.34, 1, 'back'], [v + 1.1, 1], [v + 1.35, 0, 'out'], [b(102.9), 0], [b(102.9) + 0.22, 1, 'back']]); return (
  <Palco t={T} cam={{ x: 540, y: kf(T, [[b(96.6), 1180], [b(103.7), 1000]]), z: kf(T, [[b(96.6), 1.3], [b(99.5), 1.06, 'io'], [b(103.7), 1.12]]) }}>
    <PracaNoite T={T} hora="22:09" torre={180} seed={5} som={1} /><Foco x={540} y={860} r={420} cor="#fff" o={0.5} />
    <Camada><PalcoPraca T={T} txt="" /><circle cx={540} cy={830} r={250} fill="#FFF6D0" opacity={0.75} /><g style={{ filter: 'brightness(.1)' }}><NandoP T={T} grav mudo x={540} y={1182} s={0.76} semPisca expr="dormindo" p={{ maoE: [-170 - h * 80, 90 - h * 200], maoD: [170 + h * 80, 90 - h * 200], cotE: 1 - h * 0.7, cotD: 1 - h * 0.7, formaE: 'aberta', formaD: 'aberta' }} /></g></Camada>
    <Camada prof={1.08}><Plateia T={T} ergue={e} /></Camada><VisaoNoturna T={T} hora="22:09" bat={0.4} /><Vinheta o={0.5} />
  </Palco>); };
const Vultao: React.FC<{ T: number; x: number; y: number; s: number; luz: number; grav?: boolean }> = ({ T, x, y, s, luz }) => <g style={{ filter: `brightness(${luz})` }}><NandoP T={T} grav mudo arroz={0} x={x} y={y} s={s} semPisca expr="dormindo" p={{ maoE: [-160, -60 + osc(T, 0.5, 20)], maoD: [160, 40 + osc(T, 0.5, 20, 0.4)], formaE: 'aberta', formaD: 'aberta', cabRot: osc(T, 0.4, 4) }} /></g>;
const fundoPalco = (T: number, desf = 0) => <><PracaNoite T={T} torre={-200} seed={5} desf={6} bandeiras={false} postes={false} /><Camada desf={desf}><PalcoPraca T={T} txt="" /></Camada></>;
/** zoom */
export const Zoom1: C = ({ T }) => { const v = pal(21, 2), z = kf(T, [[b(103.7), 1.12], [v, 1.16], [v + 0.22, 1.9, 'outExpo'], [b(106.7), 1.96]]); return (
  <Palco t={T} cam={{ x: 540, y: 860, z }}>
    {fundoPalco(T, T > v && T < v + 0.35 ? 9 : 1)}<Camada desf={kf(T, [[v, 0], [v + 0.1, 16], [v + 0.5, 5]])}><circle cx={540} cy={830} r={250} fill="#FFF6D0" opacity={0.75} /><Vultao T={T} x={540} y={1182} s={0.76} luz={0.12} /></Camada>
    <VisaoNoturna T={T} hora="22:10" bat={0.35} zoom={T > v + 0.1 ? '8x' : '2x'} falha={T > v && T < v + 0.25 ? 0.8 : 0} /><Vinheta o={0.55} />
  </Palco>); };
export const Zoom2: C = ({ T }) => { const v = pal(22, 1), z = kf(T, [[b(106.7), 2.0], [v, 2.05], [v + 0.22, 3.3, 'outExpo'], [b(111), 3.45]]); return (
  <Palco t={T} cam={{ x: 540, y: kf(T, [[b(106.7), 830], [v + 0.22, 800]]), z }}>
    {fundoPalco(T, 3)}<Camada desf={kf(T, [[v, 5], [v + 0.1, 20], [v + 0.7, 9], [b(111), 5]])}><circle cx={540} cy={800} r={250} fill="#FFF6D0" opacity={0.75} /><Vultao T={T} x={540} y={1182} s={0.76} luz={kf(T, [[v, 0.12], [b(111), 0.24]])} /></Camada>
    <VisaoNoturna T={T} hora="22:10" bat={0.3} zoom={T > v + 0.1 ? '32x' : '8x'} falha={T > v && T < v + 0.25 ? 1 : 0} /><Vinheta o={0.6} />
  </Palco>); };
/** era eu: o rosto acende */
export const EraEu: C = ({ T }) => { const v = pal(23, 1), l = kf(T, [[b(111), 0.2], [v - 0.12, 0.3], [v, 1.05, 'out']]); return (
  <Palco t={T} tremor={T > v ? 6 * Math.exp(-(T - v) * 4) : 0} cam={{ x: 540, y: 900, z: kf(T, [[b(111), 1.1], [v - 0.1, 1.14], [v + 0.1, 1.26, 'back'], [b(113.7), 1.32]]) }}>
    <Camada prof={0.7}><rect x={-600} y={-600} width={2400} height={3200} fill="#2B1B66" /><Raios t={T} c1="#34227A" c2="#251758" cx={540} cy={860} vel={0.03} /></Camada><Foco x={540} y={820} r={520} cor="#fff" o={T > v ? 0.6 : 0.3} />
    <Camada><g style={{ filter: `brightness(${l})` }}><NandoP T={T} grav mudo bolha={T > v} arroz={8} x={540} y={2010} s={1.72} semPisca expr="dormindo" p={{ maoE: [-190, -60 + osc(T, 0.5, 14)], maoD: [190, 40 + osc(T, 0.5, 14, 0.4)], formaE: 'aberta', formaD: 'aberta', cabRot: osc(T, 0.4, 5) }} /></g></Camada>
    <VisaoNoturna T={T} hora="22:10" bat={0.3} zoom="64x" o={0.7} falha={T < b(111.2) ? 0.8 : 0} /><Vinheta o={0.5} />
  </Palco>); };
/** do lado de cá da tela */
export const Reacao: C = ({ T }) => (
  <Palco t={T} cam={{ x: 540, y: 880, z: kf(T, [[b(113.7), 1.1], [b(115.7), 1.3, 'in']]) }}>
    <QuartoNando T={T} noite={0.95} hora="06:14" /><Foco x={540} y={900} r={520} cor="#9BF0C8" o={0.6} /><Camada><Cama parte="fundo" /><NandoP T={T} grav olheira arroz={10} mudo x={540} y={1840} s={1.42} semPisca expr="susto" olhar={[0, 0.2]} luzRosto={{ cor: '#7DFFC0', o: 0.4 }} tremor={0.5} p={{ maoE: [-150, -140], maoD: [150, -140], cotE: -0.9, cotD: -0.9, naFrente: true, formaE: 'aberta', formaD: 'aberta' }} /><Cama parte="frente" y={1500} /></Camada><Vinheta o={0.6} />
  </Palco>);
/** "Shhh… ele tá filmando." */
export const FilmandoCena: C = ({ T }) => { const h = b(116), v = pal(24, 1), m = fim(24) - 0.1, a = ramp(T, v, m, 'io'), t = ramp(T, m, m + 0.4, 'in'); return T > m + 0.42 ? <Palco t={T}><Chuvisco T={T} /></Palco> : (
  <Palco t={T} cam={{ x: 540, y: 960, z: 1.02 }}>
    {fundoPalco(T, 2)}<Foco x={540} y={820} r={560} cor="#fff" o={0.34} /><Camada desf={2}><Vulto T={T} x={815} /></Camada>
    <Camada><NandoP T={T} grav arroz={8} x={kf(T, [[b(115.7), 400], [v, 400], [m, 500]])} y={1250 + a * 800} s={0.84 + a * 0.86} semPisca expr="dormindo" vira={kf(T, [[h, 0.8], [h + 0.5, 0, 'io']])} p={{ cabRot: kf(T, [[h, 0], [h + 0.5, 16, 'io'], [v, 10]]), maoE: [-150, 170], maoD: T < v ? kf2(T, [[h + 0.2, [150, 120]], [h + 0.6, [24, -44], 'back']]) : [mixa(24, 170, t), mixa(-44, 40, t)], formaD: 'aponta', rotD: -90, naFrente: true }} />
      {t > 0 && <g transform={`translate(${mixa(760, 540, t)} ${mixa(1500, 960, t)}) scale(${0.6 + t * 5.6})`}>{[-44, -15, 15, 44].map((r, i) => <g key={i} transform={`rotate(${r})`}><path d="M0 0 V-120" {...S} strokeWidth={56} /><path d="M0 0 V-120" stroke="#EDB98D" strokeWidth={43} strokeLinecap="round" /></g>)}<circle r={72} fill="#EDB98D" {...S} /></g>}</Camada>
    <VisaoNoturna T={T} hora="22:11" bat={0.2} falha={T > m ? 0.7 : 0} o={0.8} /><Vinheta o={0.5} />
  </Palco>); };
const mixa = (a: number, c: number, u: number) => a + (c - a) * u;
/** não vou dormir */
export const NaoVou: C = ({ T }) => { const d = b(129.2), j = pal(25, 6), c = kf(T, [[pal(25, 10), 0], [d - 0.15, 0.36, 'io'], [d, 0.2, 'out'], [d + 0.55, 0.62], [d + 0.7, 0.5], [d + 1.0, 1.04, 'in']]); return (
  <Palco t={T} tremor={T > d ? 7 * Math.exp(-(T - d) * 4) : 0} cam={{ x: 540, y: 960, z: kf(T, [[b(122.2), 1.02], [j, 1.12], [j + 0.15, 1.26, 'back'], [d + 1, 1.4]]) }}>
    <QuartoNando T={T} noite={0.8} hora={T < d ? '21:59' : '22:00'} som={T > d ? 1 : 0} /><Foco x={540} y={900} r={560} cor="#FFE2A8" o={0.5} />
    <Camada><Cama parte="fundo" /><NandoP T={T} olheira x={540} y={1800} s={1.34} semPisca expr={[[0, 'susto'], [pal(25, 10), 'medo'], [d + 0.5, 'dormindo']]} olhar={[osc(T, 0.7, 0.4), 0]} tremor={T < d ? 0.4 : 0} p={{ maoE: T < d ? [-150, -190] : [-150, 120], maoD: T < d ? [150, -190] : [150, 120], formaE: 'punho', formaD: 'punho', cotE: -0.9, cotD: -0.9, naFrente: true, cabRot: kf(T, [[d, 0], [d + 0.8, 24, 'in']]) }} /><Cama parte="frente" y={1480} /></Camada>
    <Vinheta o={0.5} /><Palpebras p={c} />
  </Palco>); };
/** cartão: a cena que ele não reparou */
export const Parte2: C = ({ T }) => { const a = b(131.2), z = kf(T, [[a, 1.1], [a + 0.5, 1.34, 'io'], [b(135), 1.42]]), m = mola(T, a + 0.42, 3, 8); return (
  <Palco t={T} cam={{ x: kf(T, [[a, 560], [a + 0.5, 640, 'io']]), y: kf(T, [[a, 900], [a + 0.5, 960, 'io']]), z }}>
    {fundoPalco(4, 1)}<Foco x={760} y={860} r={420} cor="#fff" o={0.5} /><Camada><Vulto T={4} x={815} /><NandoP T={4} grav mudo arroz={8} x={430} y={1250} s={0.84} semPisca expr="dormindo" vira={0.1} p={{ cabRot: 16, maoE: [-150, 170], maoD: [24, -44], formaD: 'aponta', rotD: -90, naFrente: true }} />
</Camada>
    <VisaoNoturna T={T} hora="22:11" bat={0.2} o={0.7} /><Vinheta o={0.5} /><Camada>
      {T > a + 0.3 && <path d="M800 640 C980 640 1010 1190 810 1200 C620 1200 640 640 830 650" fill="none" stroke="#FF3B3B" strokeWidth={20} strokeLinecap="round" pathLength={100} strokeDasharray={`${ramp(T, a + 0.3, a + 0.62, 'out') * 100} 200`} />}</Camada>
    {T > a + 0.42 && <g transform={`translate(540 1530) rotate(-4) scale(${m})`}><rect x={-372} y={-118} width={760} height={246} rx={52} fill="#F0483E" {...S} strokeWidth={14} /><rect x={-390} y={-136} width={760} height={246} rx={52} fill={COR.amareloForte} {...S} strokeWidth={14} /><Txt x={-10} y={42} tam={156}>PARTE 2</Txt></g>}
  </Palco>); };
void eco; void Zs; void badala;
