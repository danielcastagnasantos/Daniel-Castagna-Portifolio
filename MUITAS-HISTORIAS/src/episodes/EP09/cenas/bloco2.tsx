import React from 'react';
import { eco, kf, kf2, mola, osc, ramp } from '../../../animations/anim';
import { Camada, Palco } from '../../../camera/Camera';
import { Personagem } from '../../../characters/Personagem';
import { BARBEIRO, HOM1, MEDICO, NAM3 } from '../../../config/personagens';
import { Foco, LinhasVel, Raios, Vinheta } from '../../../effects/Efeitos';
import { Floricultura, Padaria } from '../../../environments/Fidelia';
import { Cama, PosteSom, PracaNoite, QuartoNando, VisaoNoturna } from '../../../environments/FideliaNoite';
import { Praca } from '../../../environments/Praca';
import { Digital } from '../../../props/Data';
import { Prancheta, Rosa } from '../../../props/Fidelia';
import { Arroz, Bolo3, Camerazinha, Moita, Olheiras, Zs } from '../../../props/Sono';
import { b, fim, pal, pulso } from '../voz';
import { badala, C, Florista, Marina, NandoP, Padeiro, S, SUJO } from './comum';
/** o bolo que ninguém lembra de ter assado */
export const BoloTres: C = ({ T }) => { const v = pal(10, 7); return (
  <Palco t={T} tremor={T > v ? 5 * Math.exp(-(T - v) * 5) : 0} cam={{ x: kf(T, [[b(39.4), 330], [b(41), 400], [v - 0.1, 480], [v + 0.25, 560, 'back']]), y: kf(T, [[b(39.4), 1000], [v - 0.1, 960], [v + 0.25, 930, 'out']]), z: kf(T, [[b(39.4), 1.5], [b(40), 1.32, 'out'], [v - 0.1, 1.28], [v + 0.25, 1.04, 'back'], [b(44.5), 1.08]]) }}>
    <Padaria /><Foco x={620} y={900} r={620} o={0.42} />
    <Camada><Padeiro T={T} x={250} y={1660} s={1.08} semPisca expr={[[0, 'confusao'], [pal(10, 3), 'susto'], [v, 'desespero']]} olhar={[0.9, kf(T, [[b(40), 0.3], [v, -0.8]])]} vira={0.35} p={{ maoE: [-150, -150 + osc(T, 3, 8)], maoD: [170, -60 + osc(T, 2.6, 14)], formaE: 'aberta', formaD: 'aberta', cabRot: osc(T, 2, 4) }} /></Camada><Padaria parte="frente" />
    <Camada><g transform={`translate(0 0)`}><Bolo3 T={T * 1.6} x={740} y={1312} s={1.2} /></g>{T > v && [0, 1, 2].map((i) => <g key={i} transform={`translate(${470} ${1200 - i * 212}) scale(${mola(T, v + i * 0.13, 3.4, 8) * 0.8})`}><circle r={52} fill="#FFD93B" {...S} strokeWidth={9} /><text y={24} textAnchor="middle" fontFamily="Poppins" fontWeight={900} fontSize={68} fill="#2A2044">{i + 1}</text></g>)}</Camada><Vinheta o={0.34} />
  </Palco>); };
/** cadê as flores */
export const Flores: C = ({ T }) => { const v = pal(11, 1); return (
  <Palco t={T} cam={{ x: 540, y: kf(T, [[b(44.5), 900], [v, 960]]), z: kf(T, [[b(44.5), 1.02], [v, 1.06], [v + 0.16, 1.3, 'back'], [b(49), 1.36]]), rot: osc(T, 1.2, 1.4) }}>
    <Floricultura vazia /><Foco x={540} y={1000} r={600} o={0.42} />
    <Camada><Florista T={T} x={540} y={1690} s={1.16} semPisca expr={[[0, 'susto'], [v, 'desespero']]} lagrima={T > v ? 0.7 : 0} olhar={[osc(T, 1.7, 0.9), -0.2]} p={{ maoE: [-150, -200], maoD: [150, -200], cotE: -0.9, cotD: -0.9, rotE: -70, rotD: -110, naFrente: true, cabRot: osc(T, 1.7, 12) }} /></Camada><Floricultura parte="frente" />
    <Camada>{[0, 1].map((i) => <g key={i} transform={`translate(${130 + i * 820} 1304)`}><path d="M-62 -110 H62 L48 0 H-48 Z" fill="#6FC9F0" {...S} strokeWidth={9} /><path d="M-40 -84 l8 60" stroke="#fff" strokeWidth={9} strokeLinecap="round" strokeOpacity={0.7} /></g>)}{[0, 1, 2, 3].map((i) => { const u = (T * 0.5 + i * 0.25) % 1; return <path key={i} d="M0 -16 C22 -14 22 14 0 16 C-14 8 -14 -8 0 -16 Z" fill="#FF8FB4" {...S} strokeWidth={5} transform={`translate(${170 + i * 250 + osc(T, 0.7, 40, i * 0.2)} ${600 + u * 640}) rotate(${T * 120 + i * 60})`} opacity={Math.sin(u * Math.PI)} />; })}</Camada><Vinheta o={0.36} />
  </Palco>); };
/** no meio dos acabados, só a Marina brilha */
export const Namorada: C = ({ T }) => { const x = kf(T, [[b(49), -160], [b(51.4), 520, 'out'], [b(53.2), 540]]), L = [{ d: BARBEIRO, x: 190, y: 1460, s: 0.8 }, { d: NAM3, x: 890, y: 1460, s: 0.78 }, { d: HOM1, x: 330, y: 1300, s: 0.62 }, { d: MEDICO, x: 760, y: 1300, s: 0.62 }]; return (
  <Palco t={T} cam={{ x: 540, y: 1000, z: kf(T, [[b(49), 1.04], [b(51.4), 1.1], [b(53.2), 1.24]]) }}>
    <Praca t={T} moveis={false} arvores={false} /><Camada prof={0.9}><PosteSom x={90} y={1210} s={0.86} T={T} aceso={false} /><PosteSom x={990} y={1210} s={0.86} T={T} aceso={false} /></Camada><Foco x={x} y={1130} r={480} cor="#FFF6C8" o={0.62} />
    <Camada><g style={{ filter: 'saturate(.55) brightness(.86)' }}>{L.map(({ d, ...q }, i) => <Personagem key={i} d={{ ...d, sapato: SUJO }} t={T} {...q} semPisca expr={i % 2 ? 'dormindo' : 'decepcao'} olhar={[0, 0.6]} rot={osc(T, 0.5, 4, i * 0.3)} p={{ cabRot: osc(T, 0.45, 13, i * 0.27), inclina: 6 * (i % 2 ? 1 : -1) }} chapeu={<Olheiras />} />)}</g>
      <Marina T={T} x={x} y={1690 - Math.abs(osc(T, 1.96, 38))} s={1.02} semPisca expr="radiante" olhar={[0, 0]} rot={osc(T, 0.98, 4)} p={{ maoE: [-170, -40 + osc(T, 0.98, 30)], maoD: [130, 60], formaE: 'aberta' }} itemD={<Prancheta y={10} s={0.72} />} />
      {[[-230, -560], [250, -470], [-260, -240], [240, -760]].map(([dx, dy], i) => <path key={i} d="M0 -44 Q6 -6 44 0 Q6 6 0 44 Q-6 6 -44 0 Q-6 -6 0 -44 Z" fill="#fff" {...S} strokeWidth={5} transform={`translate(${x + dx} ${1690 + dy}) scale(${0.5 + 0.5 * Math.abs(osc(T, 1.4, 1, i * 0.22))}) rotate(${T * 60})`} />)}</Camada><Vinheta o={0.32} />
  </Palco>); };
/** "Eu? Dormi feito uma pedra." Sorriso grande demais e um grão de arroz na prancheta. */
export const Pedra: C = ({ T }) => { const v = pal(13, 4), g = fim(13) + 0.05; return (
  <Palco t={T} cam={{ x: 540, y: kf(T, [[b(53.2), 900], [b(58.2), 880]]), z: kf(T, [[b(53.2), 1.16], [v, 1.24], [v + 0.16, 1.36, 'back'], [b(58.2), 1.4]]) }}>
    <Praca t={T} moveis={false} desf={5} arvores={false} /><Camada prof={0.9} desf={3}><PosteSom x={960} y={1210} s={0.9} T={T} aceso={false} /></Camada><Foco x={600} y={900} r={520} o={0.5} />
    <Camada><Marina T={T} x={600} y={1860} s={1.34} semPisca expr={[[0, 'surpresa'], [pal(13, 1), 'feliz'], [v, 'radiante'], [g + 0.12, 'vergonha']]} olhar={kf2(T, [[b(53.2), [-0.8, 0]], [pal(13, 1), [-0.6, 0]], [pal(13, 2), [0.9, -0.3], 'out'], [g, [0.9, -0.4]], [g + 0.14, [0, 0.9], 'out']])} vira={kf(T, [[b(53.2), -0.2], [pal(13, 2), 0.2]])} p={{ maoD: [150, 70], maoE: kf2(T, [[b(53.2), [-60, -20]], [pal(13, 1), [-170, 10], 'back']]), formaE: 'aberta', cabRot: osc(T, 0.98, 4) }} itemD={<Prancheta y={-10} s={0.95} rot={T > g ? 18 : 4} />} />
      <NandoP T={T} grav olheira x={150} y={1930} s={1.16} semPisca expr="desconfianca" olhar={[0.9, 0]} vira={0.4} p={{ maoE: [-120, 220], maoD: [120, 220] }} />{T > g && <Arroz T={T} t0={g - 0.05} x={840} y={1420} n={16} raio={90} s={1.5} queda={900} />}</Camada><Vinheta o={0.34} />
  </Palco>); };
/** esconde a câmera na moita */
export const CameraCena: C = ({ T }) => { const v = pal(14, 4), q = ramp(T, v - 0.35, v + 0.1, 'back'); return (
  <Palco t={T} cam={{ x: kf(T, [[b(58.2), 540], [v + 0.4, 540], [b(62.4), 600]]), y: kf(T, [[b(58.2), 1000], [v, 1080], [b(62.4), 1180]]), z: kf(T, [[b(58.2), 1.02], [v, 1.12], [v + 0.4, 1.3, 'io'], [b(62.4), 1.62]]) }}>
    <PracaNoite T={T} hora="21:40" som={0} seed={4} /><Foco x={600} y={1240} r={520} cor="#FFE9B0" o={0.42} />
    <Camada><NandoP T={T} x={400} y={1560} s={1.0} semPisca expr={[[0, 'medo'], [v, 'foco']]} olhar={kf2(T, [[b(58.2), [-0.9, 0]], [b(59.1), [0.9, 0], 'out'], [v - 0.3, [0.7, 0.8], 'out']])} vira={0.3} p={{ quadril: 66, peE: [-40, 0, 0], peD: [40, 0, 0], inclina: 12, maoD: [160, 110], maoE: [-60, 150], formaD: 'relax', naFrente: true, atrasE: true }} />
      <Moita T={T} x={640} y={1600} s={1.25} /><g transform={`translate(${640} ${1380 - (1 - q) * 90}) scale(${0.95 * q})`}><Camerazinha T={T} /></g><path d="M490 1470 q40 -70 90 -20 q50 -60 100 -6 q60 -50 110 20 l-20 150 H500 Z" fill="#46A868" {...S} strokeWidth={8} /></Camada><Vinheta o={0.5} cy={0.6} />
  </Palco>); };
/** "I just stay in my room too long": espera disfarçado, 21:57, 21:58, 21:59 */
export const Espera: C = ({ T }) => { const i = Math.min(2, Math.floor((T - b(62.4)) / b(1.53))), t0 = b(62.4 + i * 1.53); return (
  <Palco t={T} cam={{ x: 540, y: 960, z: kf(T, [[t0, 1.14], [t0 + 0.2, 1, 'out'], [t0 + 0.8, 1.04]]), rot: [-3, 3, 0][i] }}>
    <Camada prof={0.6}><rect x={-600} y={-600} width={2400} height={3200} fill="#2B2468" /><Raios t={T} c1="#332B7A" c2="#241D5A" cx={540} cy={1000} vel={0.14} /></Camada><Foco x={540} y={1000} r={600} o={0.42} />
    <Camada><Digital x={540} y={500} s={1.16 + pulso(T) * 0.03} txt={['21:57', '21:58', '21:59'][i]} pisca={(T * 3) % 1 < 0.7 ? 1 : 0.5} rot={eco(T, t0, 4, 6) * 5} />
      <NandoP T={T} x={540} y={1850 + [0, 0, 60][i]} s={[1.12, 1.24, 1.5][i]} semPisca expr={(['foco', 'medo', 'susto'] as const)[i]} olhar={[[0.9, 0], [osc(T, 1.96, 0.9), 0], [0, 0]][i] as [number, number]} p={{ maoE: [-70, 30], maoD: [70, 30], naFrente: true, quadril: pulso(T) * 14, cabRot: osc(T, 0.98, 5) }} chapeu={<g transform="translate(0 -96) scale(.62)"><Moita T={T} /></g>} /></Camada><Vinheta o={0.46} />
  </Palco>); };
/** filmando a si mesmo: DONG e some do quadro */
export const DezDaNoite: C = ({ T }) => { const d = b(69.5), q = kf(T, [[d + 0.12, 0], [d + 0.5, 0.1], [d + 0.95, 1, 'in']]), dor = T > d + 0.14; return (
  <Palco t={T} tremor={T > d && T < d + 1.4 ? 8 * Math.exp(-(T - d) * 4) + (T > d + 0.95 ? 10 * Math.exp(-(T - d - 0.95) * 5) : 0) : 0} cam={{ x: 540, y: 960, z: kf(T, [[b(66.9), 1.14], [d, 1.04], [b(72.8), 1.0]]) }}>
    <PracaNoite T={T} hora={T < d ? '21:59' : '22:00'} sino={badala(T, d)} som={kf(T, [[d + 0.2, 0], [d + 0.7, 1]])} seed={4} /><Foco x={540} y={900} r={560} cor="#FFE9B0" o={0.4} />
    <Camada>{[{ d: BARBEIRO, x: 120, y: 1400, s: 0.55, r: 90 }, { d: NAM3, x: 975, y: 1440, s: 0.55, r: -90 }].map((g, i) => { const k = kf(T, [[d + 0.2 + i * 0.12, 0], [d + 0.55 + i * 0.12, 1, 'in']]); return <Personagem key={i} d={g.d} t={T} x={g.x} y={g.y - k * 50} s={g.s} rot={g.r * k} semPisca expr={k > 0 ? 'dormindo' : 'feliz'} p={{ maoE: [-150, k ? 120 : -40], maoD: [130, 110] }} />; })}{T > d + 1.2 && <><Zs T={T} x={420} y={1330} s={0.6} /><Zs T={T} x={690} y={1340} s={0.6} k={0.4} lado={-1} /></>}</Camada>
    <Camada><NandoP T={T} x={540 - q * 260} y={2260 + q * 1200} s={1.86} rot={-q * 46} semPisca expr={dor ? 'dormindo' : [[0, 'foco'], [fim(15), 'medo']]} olhar={kf2(T, [[b(66.9), [0, 0]], [fim(15) + 0.1, [0, 0]], [fim(15) + 0.25, [-0.9, 0], 'out'], [fim(15) + 0.5, [0.9, 0], 'out'], [fim(15) + 0.75, [0, -0.6], 'out']])} p={{ cabRot: osc(T, 0.5, 3), maoE: [-150, 200], maoD: [150, 200] }} chapeu={<g transform="translate(0 -96) scale(.62)"><Moita T={T} /></g>} /></Camada>
    <VisaoNoturna T={T} hora={T < d ? '21:59' : '22:00'} bat={0.8} o={0.62} /><Vinheta o={0.4} />
  </Palco>); };
/** aperta o PLAY */
export const Play: C = ({ T }) => { const v = pal(16, 6), q = ramp(T, v - 0.12, v + 0.03, 'in') - ramp(T, v + 0.12, v + 0.4, 'out'); return (
  <Palco t={T} cam={{ x: 540, y: kf(T, [[b(72.8), 980], [v, 1000]]), z: kf(T, [[b(72.8), 1.04], [v, 1.2], [v + 0.12, 1.3, 'back'], [b(77.9), 1.5, 'in']]) }}>
    <QuartoNando T={T} noite={0.9} hora="06:10" /><Foco x={540} y={1100} r={560} cor="#BFE9FF" o={0.6} />
    <Camada><Cama parte="fundo" /><NandoP T={T} grav olheira arroz={10} x={540} y={1700} s={1.14} semPisca expr={[[0, 'foco'], [v, 'medo']]} olhar={[0, 0.75]} luzRosto={{ cor: '#8FE3FF', o: 0.34 }} p={{ inclina: osc(T, 0.4, 2), maoE: [-120, 170], maoD: [90, 60 + q * 110], formaD: 'aponta', rotD: 100, naFrente: true, cabRot: 2 }} /><Cama parte="frente" y={1450} />
      <g transform="translate(540 1500)"><path d="M-290 0 H290 L330 60 H-330 Z" fill="#8C93A8" {...S} strokeWidth={9} /><path d="M-280 0 L-262 -270 Q-260 -290 -240 -290 H240 Q260 -290 262 -270 L280 0 Z" fill="#C9CEDB" {...S} strokeWidth={11} /><path d="M-26 -178 L46 -136 L-26 -94 Z" fill="#fff" {...S} strokeWidth={8} transform={`scale(${1 + 0.4 * Math.max(0, eco(T, v, 3, 5))})`} /></g></Camada>{T > v && <LinhasVel t={T} o={0.24} />}<Vinheta o={0.55} />
  </Palco>); };
void Rosa;
