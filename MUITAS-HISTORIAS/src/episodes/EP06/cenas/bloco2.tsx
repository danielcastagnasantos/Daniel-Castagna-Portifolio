import React from 'react';
import { Camada, Palco } from '../../../camera/Camera';
import { caminhada, eco, kf, kf2, mix, mola, osc, ramp, velocidade } from '../../../animations/anim';
import { Personagem, poseAndar } from '../../../characters/Personagem';
import { VOCIDA_JOVEM, ZECA, ZECA_CRIANCA, ZECA_JOVEM } from '../../../config/personagens';
import { Foco, LinhasVel, Poof, Raios, Tinta, Vinheta } from '../../../effects/Efeitos';
import { FachadaVo, SalaVo } from '../../../environments/CasaVo';
import { Praca } from '../../../environments/Praca';
import { Txt } from '../../../props/Festa';
import { FichaZeca, Foice, Pedra } from '../../../props/Zeca';
import { b, fim, pal } from '../voz';
import { C, danca, MesaPosta, Morte, Riscos, S, Vo, Zeca } from './comum';
const FotoZ: React.FC = () => <Personagem d={ZECA} t={1} semPisca x={-170} y={250} s={0.72} expr="feliz" sombra={false} />;
/** a prancheta caiu na mão dele */
export const LiAFicha: C = ({ T }) => (
  <Palco t={T} cam={{ x: kf(T, [[28.3, 560], [30.7, 480]]), y: 1000, z: kf(T, [[28.3, 1.04], [30.7, 1.2, 'lin']]) }}>
    <Praca t={T} moveis={false} k={0.3} desf={3} /><Tinta cor="#4A3F9A" o={0.16} />
    <Camada><Morte T={T} x={840} y={1690} s={1.02} foice="" vira={-0.3} expr={[[0, 'dormindo'], [29.6, 'surpresa']]} olhar={T > 29.6 ? [-1, 0.3] : [0.4, 0.6]} p={{ cabRot: T > 29.6 ? -6 : 9, maoE: [-170, 110], maoD: [120, 230] }} />
      <Zeca T={T} x={330} y={1720} s={1.08} semPisca expr={[[0, 'neutro'], [29.3, 'confusao']]} olhar={[osc(T, 1.3, 0.35), 0.8]} p={{ maoE: [-124, 190], maoD: [124, 190], cotE: 0.6, cotD: 0.6, naFrente: true, cabRot: 5, cabY: 8 }} />
      <g transform={`translate(332 ${1440 + osc(T, 0.4, 4)}) rotate(${-3 + eco(T, 28.4, 3, 5) * 6}) scale(.36)`}><rect x={-390} y={-520} width={780} height={1040} rx={24} fill="#8FA0C9" {...S} strokeWidth={18} /><rect x={-120} y={-560} width={240} height={90} rx={20} fill="#C9CEDB" {...S} strokeWidth={16} /><path d="M-240 200 h120 M-200 260 h90" stroke="#6E7590" strokeWidth={18} strokeLinecap="round" /></g></Camada>
    <Vinheta o={0.34} />
  </Palco>);
/** a ficha em tela cheia. `nome` revela a assinatura */
const Ficha: React.FC<{ T: number; carimbo: number; nome: number }> = ({ T, carimbo, nome }) => <g transform={`translate(540 900) rotate(${1.5 + osc(T, 0.4, 0.6)}) scale(1.12)`}><FichaZeca carimbo={carimbo} nome={nome} foto={<FotoZ />} />{[[250, 452, 13], [282, 430, 9], [300, 462, 11], [226, 436, 7]].map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} fill={i % 2 ? '#5A2E1C' : '#F59A3C'} stroke="#2A2044" strokeWidth={4} />)}</g>;
export const Bloqueado: C = ({ T }) => { const h = pal(17) - 0.1, q = pal(17, 1); return (
  <Palco t={T} tremor={T > h ? 12 * Math.exp(-(T - h) * 6) : 0} cam={{ x: 540, y: kf(T, [[30.35, 860], [h, 960, 'out'], [q, 980], [32.4, 1010]]), z: kf(T, [[30.35, 1.1], [h, 1.0], [h + 0.1, 1.12, 'back'], [q, 1.12], [32.4, 1.24]]) }}>
    <Praca t={T} moveis={false} k={0.3} desf={9} /><Tinta cor="#4A3F9A" o={0.35} />
    <Camada><Ficha T={T} carimbo={ramp(T, h - 0.1, h + 0.05, 'in')} nome={0} /></Camada>
    <Riscos T={T} t0={h} x={540} y={1000} r={420} cor="#FF9C92" />
    <Vinheta o={0.4} />
  </Palco>); };
export const Ih: C = ({ T }) => (
  <Palco t={T} cam={{ x: 540, y: 960, z: kf(T, [[32.4, 1.14], [33.6, 1.26, 'lin']]) }}>
    <Praca t={T} moveis={false} k={0.35} desf={5} /><Tinta cor="#4A3F9A" o={0.3} /><Foco x={540} y={940} r={460} cor="#C9B4FF" o={0.4} />
    <Camada><Morte T={T} x={540} y={1760} s={1.34} foice="" semPisca expr={[[0, 'surpresa'], [32.7, 'medo']]} vira={kf(T, [[32.4, 0.5], [32.6, 0, 'back'], [33.1, 0.4]])} olhar={kf2(T, [[32.55, [-1, 0]], [32.95, [-1, 0]], [33.05, [1, -0.2], 'out'], [33.4, [1, -0.2]]])} p={{ maoD: [80, 116], cotD: 1, cabRot: -5, cabY: 14 }} />
      {[0, 1].map((i) => { const p = ((T - 32.4) * 0.9 + i * 0.5) % 1; return <path key={i} d="M0 -26 C16 0 18 20 0 24 C-18 20 -16 0 0 -26 Z" transform={`translate(${i ? 742 : 350} ${800 + p * 190}) scale(1.2)`} fill="#8FD8F2" {...S} opacity={1 - p * p} />; })}</Camada>
    <Vinheta o={0.42} />
  </Palco>);
export const DonaCida: C = ({ T }) => { const a = pal(19), z = 34.8; return (
  <Palco t={T} cam={{ x: kf(T, [[33.4, 540], [a, 520], [z, 550]]), y: kf(T, [[33.4, 1000], [a + 0.1, 1130, 'out']]), z: kf(T, [[33.4, 1.06], [a + 0.1, 1.2, 'out'], [35.3, 1.27, 'lin']]) }}>
    <Praca t={T} moveis={false} k={0.3} desf={9} /><Tinta cor="#4A3F9A" o={0.35} />
    <Camada><Ficha T={T} carimbo={1} nome={ramp(T, a, z, 'io')} /></Camada>
    <Vinheta o={0.44} />
  </Palco>); };
export const AMinhaVo: C = ({ T }) => { const h = pal(20, 2); return (
  <Palco t={T} cam={{ x: 540, y: 900, z: kf(T, [[35.2, 1.2], [h, 1.26], [h + 0.1, 1.56, 'back'], [36.3, 1.6]]) }} tremor={T > h ? 9 * Math.exp(-(T - h) * 3) : 0}>
    <Camada prof={0.6}><rect x={-300} y={-200} width={1700} height={2400} fill="#F0483E" /><Raios t={T * 2} c1="#F0483E" c2="#FF6B5E" cx={540} cy={920} centro="#FFD9A0" /></Camada>
    <Camada><Zeca T={T} x={540} y={1560} s={1.18} semPisca expr={[[0, 'surpresa'], [h, 'susto']]} olhar={[0, 0]} p={{ maoE: [-190, kf(T, [[35.2, 160], [h, 0, 'back']])], maoD: [190, kf(T, [[35.2, 160], [h, 0, 'back']])], formaE: 'aberta', formaD: 'aberta', rotE: -110, rotD: -70, cotE: -0.4, cotD: -0.4 }} /></Camada>
    <Vinheta o={0.36} cor="#5A0F1E" />
  </Palco>); };
/** correm até a casa da vó; a Morte vai atrás segurando a saia */
export const Corrida: C = ({ T }) => { const t0 = b(71), f = 1.75, v = velocidade(f, 92), x = 40 + (T - t0) * v * 0.8, k = ramp(T, t0, t0 + 1.4); return (
  <Palco t={T} cam={{ x: 340 + (T - t0) * v * 0.62, y: 1040, z: 1.02 }}>
    <Praca t={T} moveis={false} k={0.3 + k * 0.6} /><Tinta cor="#1B1650" o={k * 0.35} /><LinhasVel t={T} o={0.28} />
    <Camada><g transform={`translate(${x - 230} ${1330 + osc(T, 1.75, 20)}) rotate(${-34 + osc(T, 1.75, 8)}) scale(.9)`}><Foice /></g><Morte T={T} vista="lado" x={x - 150} y={1690} s={0.92} expr="esforco" olhar={[0.9, 0]} p={{ ...poseAndar(caminhada(T * f + 0.3, 50, 40), 300), inclina: 12, maoE: [-60, 250], maoD: [70, 240], quadril: -Math.abs(osc(T, f, 26)) }} />
      <Zeca T={T} vista="lado" x={x + 340} y={1700} s={0.98} expr="susto" olhar={[1, 0]} p={{ ...poseAndar(caminhada(T * f, 92, 80)), inclina: 15, quadril: -Math.abs(osc(T, f, 22)) }} /></Camada>
    <Vinheta o={0.42} />
  </Palco>); };
export const Chegada: C = ({ T }) => { const t0 = b(75), u = ramp(T, t0, t0 + 0.75, 'out'); return (
  <Palco t={T} cam={{ x: kf(T, [[t0, 560], [b(77), 640]]), y: kf(T, [[t0, 1050], [b(77), 1120]]), z: kf(T, [[t0, 1.0], [b(77), 1.24, 'in']]) }}>
    <Praca t={T} moveis={false} k={0.9} arvores={false} /><Tinta cor="#1B1650" o={0.4} />
    <Camada><FachadaVo x={600} y={1600} s={1.25} /><Foco x={420} y={1270} r={330} cor="#FFE28A" o={0.6} />
      <Zeca T={T} x={mix(-60, 590, u)} y={1700} s={0.84} vista="costas" p={{ quadril: -Math.abs(osc(T, 2.4, 16)) * (1 - u), maoD: [170, kf(T, [[t0 + 0.7, 160], [t0 + 0.85, -70, 'back']])], formaD: 'punho', cabRot: eco(T, t0 + 0.75, 3, 5) * 6 }} />
      <Morte T={T} x={mix(-380, 270, u)} y={1740} s={0.88} vista="costas" p={{ quadril: -Math.abs(osc(T, 2.4, 16)) * (1 - u) }} /></Camada>
    <Vinheta o={0.48} />
  </Palco>); };
/** a porta abre e a luz da sala ocupa o quadro */
export const PortaAbre: C = ({ T }) => { const t0 = b(77), a = kf(T, [[t0 + 0.2, 0], [t0 + 0.75, 1, 'back']]); return (
  <Palco t={T} cam={{ x: 540, y: 960, z: kf(T, [[t0, 1.0], [b(79), 1.16, 'io']]) }}>
    <SalaVo t={T} /><Camada><Vo T={T} x={540} y={1500} s={1.12} expr="decepcao" semPisca p={{ maoE: [-150, 150], maoD: [150, 150], cotE: 1.5, cotD: 1.5, formaE: 'punho', formaD: 'punho', cabRot: -5 }} /></Camada>
    <Camada prof={1.1}><rect x={-600} y={-300} width={760} height={2600} fill="#3E2F78" {...S} strokeWidth={12} /><rect x={920} y={-300} width={760} height={2600} fill="#3E2F78" {...S} strokeWidth={12} /><rect x={-600} y={-300} width={2300} height={560} fill="#3E2F78" {...S} strokeWidth={12} />
      {a < 0.98 && <g transform={`translate(160 0) scale(${Math.max(0.02, 1 - a)} 1) skewY(${a * -5})`}><rect x={0} y={260} width={760} height={2000} fill="#7A3FF2" {...S} strokeWidth={14} /><rect x={90} y={380} width={580} height={420} rx={20} fill="#6530D0" {...S} /><rect x={90} y={880} width={580} height={620} rx={20} fill="#6530D0" {...S} /><circle cx={670} cy={1060} r={34} fill="#FFD93B" {...S} /></g>}</Camada>
    <Foco x={540} y={900} r={760} cor="#FFE9A8" o={a * 0.4} /><Tinta cor="#1B1650" o={0.4 * (1 - a)} />
    <Vinheta o={0.42} />
  </Palco>); };
export const Atrasada: C = ({ T }) => (
  <Palco t={T} cam={{ x: kf(T, [[40.3, 470], [42.5, 440]]), y: 1040, z: kf(T, [[40.3, 1.1], [42.5, 1.24, 'lin']]) }}>
    <SalaVo t={T} />
    <Camada><Vo T={T} x={400} y={1500} s={1.16} vira={0.3} semPisca expr={[[0, 'raiva'], [41.4, 'decepcao']]} olhar={T > 41.2 ? [0.5, 0.7] : [0.7, -0.1]} p={{ maoE: [-150, 150], cotE: 1.5, formaE: 'punho', maoD: kf2(T, [[40.3, [150, -40]], [41.25, [150, -40]], [41.45, [190, 120], 'back']]), rotD: T > 41.3 ? 40 : -80 + osc(T, 5, 12), formaD: 'aponta', cotD: T > 41.3 ? 1 : -0.4, cabRot: kf(T, [[40.3, 5], [41.4, -4, 'back']]) }} /><MesaPosta T={T} n={0} frio /></Camada>
    <Vinheta o={0.4} cor="#3A1206" />
  </Palco>);
export const NemAvisei: C = ({ T }) => (
  <Palco t={T} cam={{ x: 540, y: 990, z: kf(T, [[42.3, 1.1], [44.2, 1.2, 'lin']]) }}>
    <SalaVo t={T} /><Camada prof={0.95}><rect x={200} y={200} width={680} height={1160} fill="#1F1B4A" {...S} strokeWidth={16} /><rect x={170} y={170} width={740} height={60} fill="#8A5230" {...S} /></Camada>
    <Camada><Morte T={T} x={760} y={1600} s={0.98} expr="vergonha" vira={-0.2} olhar={[0.7, 0.6]} p={{ maoE: [-60, 110], maoD: [60, 110], cotE: 1, cotD: 1, cabRot: 6 }} /><Zeca T={T} x={420} y={1690} s={1.12} vira={-0.2} semPisca expr={[[0, 'confusao']]} olhar={[-0.7, 0]} p={{ maoE: [-190, 60 + osc(T, 1.4, 10)], maoD: [190, 60 - osc(T, 1.4, 10)], formaE: 'aberta', formaD: 'aberta', rotE: -130, rotD: -50, cabRot: osc(T, 0.98, 3) }} /></Camada>
    <Vinheta o={0.42} cor="#3A1206" />
  </Palco>);
export const NaoEComVoce: C = ({ T }) => (
  <Palco t={T} cam={{ x: 520, y: 1000, z: kf(T, [[44.1, 1.24], [45.3, 1.34]]) }}>
    <SalaVo t={T} />
    <Camada><Vo T={T} x={480} y={1560} s={1.24} vira={0.35} semPisca expr="decepcao" olhar={[0.8, 0]} p={{ maoE: [-150, 150], cotE: 1.5, formaE: 'punho', maoD: [170, 20 + osc(T, 2.6, 26)], formaD: 'aberta', rotD: -30 + osc(T, 2.6, 24), cabRot: osc(T, 2, 5) }} /></Camada>
    <Vinheta o={0.42} cor="#3A1206" />
  </Palco>);
/** a Morte já está em casa: pendura a foice no cabideiro */
export const EhComEla: C = ({ T }) => { const t0 = b(88.5), u = kf(T, [[t0 + 0.55, 0], [t0 + 0.85, 1, 'back']]); return (
  <Palco t={T} cam={{ x: kf(T, [[t0, 300], [t0 + 0.22, 600, 'out'], [b(91.5), 590]]), y: 980, z: kf(T, [[t0, 1.0], [t0 + 0.25, 1.16, 'out'], [b(91.5), 1.24]]) }}>
    <SalaVo t={T} />
    <Camada><g transform="translate(880 1690)"><path d="M0 0 V-900 M-90 0 H90" {...S} strokeWidth={38} /><path d="M0 0 V-900 M-90 0 H90" stroke="#8A5230" strokeWidth={22} strokeLinecap="round" /><path d="M0 -860 q-80 -10 -86 -80 M0 -860 q80 -10 86 -80" fill="none" {...S} strokeWidth={24} /></g><g transform="translate(850 1130) rotate(-8) scale(.92)"><Foice /></g>
      <Morte T={T} x={560} y={1690} s={1.16} semPisca vira={kf(T, [[t0, 0.4], [t0 + 0.75, -0.2, 'back']])} expr={[[0, 'neutro'], [t0 + 0.6, 'vergonha'], [t0 + 0.95, 'feliz']]} olhar={T > t0 + 0.6 ? [-0.8, 0] : [0.7, 0.2]} p={{ maoD: kf2(T, [[t0 + 0.3, [250, 10]], [t0 + 0.65, [140, 180]]]), maoE: [mix(-190, -300, u), mix(200, -10, u)], formaE: 'aberta', rotE: -110 + osc(T, 4, 16) * u, cotE: -0.4, cabRot: u * -7 }} /></Camada>
    <Vinheta o={0.42} cor="#3A1206" />
  </Palco>); };
export const SeConhecem: C = ({ T }) => { const v = kf(T, [[46.7, 0], [46.95, -0.8, 'back'], [47.3, -0.8], [47.45, 0.8, 'back'], [47.75, 0.8], [47.9, 0, 'back']]); return (
  <Palco t={T} cam={{ x: 540, y: 1000, z: kf(T, [[46.7, 1.0], [47.9, 1.06], [48.05, 1.16, 'back']]) }}>
    <SalaVo t={T} />
    <Camada><Vo T={T} x={150} y={1590} s={1} vira={0.3} expr="orgulho" olhar={[0.8, 0]} p={{ maoE: [-50, 110], maoD: [60, 110], cotE: 1, cotD: 1 }} /><Morte T={T} x={930} y={1620} s={0.94} vira={-0.3} expr="feliz" olhar={[-0.9, 0.1]} p={{ maoE: [-60, 150], cotE: 1, maoD: [60, 150], cotD: 1 }} /><Zeca T={T} x={540} y={1760} s={1.02} vira={v} semPisca expr={[[0, 'surpresa'], [47.35, 'susto']]} olhar={[v * 1.1, 0]} p={{ maoE: [-190, 100], maoD: [190, 100], formaE: 'aponta', formaD: 'aponta', rotE: 180, rotD: 0, cotE: 0.4, cotD: 0.4 }} /></Camada>
    <Vinheta o={0.38} cor="#3A1206" />
  </Palco>); };
/** meia-noite: ela na porta do quarto, a vó já esperando com a caixa */
export const TodaNoite: C = ({ T }) => { const h = b(97.2); return (
  <Palco t={T} cam={{ x: kf(T, [[48.4, 530], [50.4, 560]]), y: 1000, z: kf(T, [[48.4, 1.04], [50.4, 1.13, 'lin']]) }}>
    <SalaVo t={T} luz={0} /><Tinta cor="#161048" o={0.66} /><Foco x={860} y={1000} r={430} cor="#A98BFF" o={0.5} />
    <Camada>      {[0, 1, 2].map((i) => { const p = ((T - 48) * 0.6 + i / 3) % 1; return <Txt key={i} x={230 - p * 60} y={1230 - p * 260} tam={60 + p * 50} cor="#fff" borda="#2A2044">z</Txt>; })}
      <Morte T={T} x={850} y={1660} s={1.05} foice="" vira={-0.35} semPisca expr={[[0, 'maldade'], [h, 'surpresa']]} olhar={T > h ? [0.2, 0.7] : [-1, 0.3]} p={{ maoE: [-190, 60], maoD: [130, 200], inclina: T < h ? -5 : 0, cabRot: T > h ? 6 : 0 }} />
      <g transform="translate(270 1680)"><path d="M-300 -220 V60 M400 -150 V60" {...S} strokeWidth={40} /><g transform="translate(150 -170) rotate(-90)"><Zeca T={T} x={0} y={330} s={0.9} sombra={false} expr="dormindo" semPisca p={{ sq: 1 + osc(T, 0.4, 0.02) }} /></g><path d={`M-40 -260 Q200 ${-330 + osc(T, 0.4, 10)} 380 -190 V0 H-60 Z`} fill="#5C7BE0" {...S} strokeWidth={9} /><path d="M0 -200 L360 -120 M-20 -110 L370 -60" stroke="#8FA6F5" strokeWidth={14} /></g>
      <Vo T={T} x={kf(T, [[h - 0.25, 1400], [h + 0.05, 890, 'back']])} y={1850} s={0.88} vira={-0.4} expr="maldade" olhar={[-0.6, -0.7]} p={{ maoE: [-120, 30], maoD: [40, 60], cotE: 0.6 }} itemE={<g transform="translate(-20 -10)"><rect x={-100} y={-56} width={200} height={112} rx={14} fill="#F0483E" {...S} strokeWidth={9} /><Txt y={16} tam={34} cor="#fff">DOMINÓ</Txt></g>} /></Camada>
    <Vinheta o={0.55} />
  </Palco>); };
/** a pedra bate na mesa em cima da palavra */
export const JogaDomino: C = ({ T }) => { const h = fim(27) + 0.02, pu = T > h ? Math.exp(-(T - h) * 7) : 0; return (
  <Palco t={T} cam={{ x: 540, y: kf(T, [[50.2, 1000], [h, 1050], [h + 0.1, 1080, 'out']]), z: kf(T, [[50.2, 1.0], [h - 0.05, 1.08], [h + 0.08, 1.18, 'back'], [52.7, 1.2]]) }} tremor={pu * 14}>
    <SalaVo t={T} />
    <Camada><Vo T={T} x={230} y={1470} s={1.08} vira={0.3} semPisca expr={[[0, 'foco'], [h, 'orgulho']]} olhar={T > h ? [0.8, -0.1] : [0.6, 0.8]} p={{ maoE: [-90, 200], maoD: kf2(T, [[h - 0.5, [120, 160]], [h - 0.14, [150, -150], 'out'], [h, [190, 196], 'in']]), cotD: T < h - 0.05 ? -0.4 : 0.6, inclina: kf(T, [[h - 0.2, -5], [h, 9, 'in']]) }} itemD={T < h ? <Pedra a={5} b={1} s={0.8} rot={-20} /> : undefined} /><Morte T={T} x={850} y={1500} s={1.02} vira={-0.35} semPisca expr={[[0, 'foco'], [h + 0.05, 'susto'], [h + 0.45, 'decepcao']]} olhar={[-0.6, 0.8]} p={{ maoE: [-100, 230], maoD: [100, 230], cabRot: osc(T, 0.98, 3), quadril: pu * -20 }} />
      <MesaPosta T={T} n={T > h ? 3 : 2} pulo={pu} /></Camada>
    <Riscos T={T} t0={h} x={500} y={1330} r={170} />
    <Vinheta o={0.42} cor="#3A1206" />
  </Palco>); };
export const VoceFica: C = ({ T }) => { const f = pal(28, 3); return (
  <Palco t={T} cam={{ x: 540, y: kf(T, [[52.6, 1000], [55, 960]]), z: kf(T, [[52.6, 1.18], [55, 1.36, 'io']]) }}>
    <SalaVo t={T} /><Tinta cor="#3A1206" o={0.22} /><Foco x={540} y={940} r={520} cor="#FFE9A8" o={0.6} />
    <Camada><Vo T={T} x={540} y={1530} s={1.3} semPisca expr={[[0, 'foco'], [f - 0.1, 'orgulho']]} olhar={kf2(T, [[f - 0.3, [0.25, 0.9]], [f - 0.05, [0, 0], 'out']])} p={{ maoE: [-60, 176], maoD: [60, 130], cotE: 1, cotD: 1, cabRot: kf(T, [[f - 0.2, 5], [f + 0.1, -4, 'back']]) }} itemD={<Pedra a={6} b={6} s={0.95} y={-20} rot={8} />} /></Camada>
    <Vinheta o={0.5} cor="#3A1206" />
  </Palco>); };
export const DesdeQuando: C = ({ T }) => (
  <Palco t={T} cam={{ x: 540, y: 960, z: kf(T, [[54.9, 1.22], [56.3, 1.32]]) }}>
    <SalaVo t={T} /><Tinta cor="#3A1206" o={0.24} /><Foco x={540} y={900} r={500} cor="#FFE9A8" o={0.45} />
    <Camada><Zeca T={T} x={540} y={1640} s={1.24} vira={-0.15} semPisca expr="surpresa" olhar={[-0.5, 0]} p={{ maoE: [-150, 220], maoD: [150, 220], cabRot: -4, cabY: osc(T, 0.4, 3) }} /></Camada>
    <Vinheta o={0.5} cor="#3A1206" />
  </Palco>);
/** o mesmo enquadramento por 25 anos: berço, 7, 15 e 25 */
export const Anos: C = ({ T }) => { const E0 = [b(110), b(113), b(115), b(117)], i = T < E0[1] ? 0 : T < E0[2] ? 1 : T < E0[3] ? 2 : 3, t0 = E0[i], g = ['1', '2.555', '5.475', '9.125'][i], pu = Math.exp(-(T - t0) * 6), jovem = i < 2; return (
  <Palco t={T} cam={{ x: 540, y: 1000, z: kf(T, [[b(110), 1.0], [b(119), 1.1, 'lin']]) }} tremor={i ? pu * 5 : 0}>
    <SalaVo t={T} placar={`${g} × 0`} /><Tinta cor={['#C98A4A', '#D9A05A', '#8A7BD9', '#000'][i]} o={[0.3, 0.2, 0.14, 0][i]} />
    <Camada>
      {i === 0 && <g transform={`translate(540 1262) rotate(${osc(T, 0.5, 4)} 0 160)`}><path d="M-190 -190 Q0 -380 190 -190" fill="none" {...S} strokeWidth={24} /><Personagem d={ZECA_CRIANCA} t={T} x={0} y={70} s={0.62} sombra={false} expr="feliz" olhar={[osc(T, 0.7, 0.6), 0]} chapeu={<g><path d="M-170 -40 C-180 -200 180 -200 170 -40 Q0 -110 -170 -40 Z" fill="#BFE6F5" {...S} strokeWidth={9} /><circle cy={-166} r={28} fill="#fff" {...S} /><circle cy={86} r={30} fill="#FF8FB4" {...S} /></g>} /><path d="M-230 -130 H230 L180 120 H-180 Z" fill="#fff" {...S} strokeWidth={9} /></g>}
      {i === 1 && <Personagem d={ZECA_CRIANCA} t={T} x={535} y={1430} s={0.98} expr="radiante" p={{ maoE: [-150, -60], maoD: [150, -60], formaE: 'aberta', formaD: 'aberta', cotE: -0.4, cotD: -0.4, quadril: -Math.abs(osc(T, 1.96, 24)) }} />}
      {i === 2 && <Personagem d={ZECA_JOVEM} t={T} x={535} y={1500} s={0.94} expr="decepcao" olhar={[0, 0.9]} p={{ maoE: [-40, 110], maoD: [40, 110], cotE: 1, cotD: 1, cabRot: 5 }} itemD={<g transform="translate(-20 -10)"><rect x={-38} y={-60} width={76} height={120} rx={14} fill="#2A2044" {...S} /><circle cy={-30} r={9} fill="#8FA0C9" /></g>} />}
      {i === 3 && <Zeca T={T} x={520} y={1500} s={0.94} expr="dormindo" semPisca p={{ cabRot: -11 + osc(T, 0.4, 3), cabX: -10, maoE: [-110, 230], maoD: [110, 230] }} />}
      <Personagem d={jovem ? VOCIDA_JOVEM : { ...VOCIDA_JOVEM, cabelo: '#F4F1FA', cor: '#B24BC9' }} t={T} x={160} y={1450} s={1} vira={0.35} semPisca expr={i % 2 ? 'orgulho' : 'foco'} olhar={[0.7, 0.5]} p={{ ...danca(T), maoE: [-90, 200], maoD: [150, mix(190, -70, pu)], cotD: 0.6 }} itemD={<Pedra a={(i * 2) % 7} b={3} s={0.7} />} />
      <Morte T={T} x={918} y={1500} s={0.95} vira={-0.35} semPisca expr={(['decepcao', 'feliz', 'foco', 'decepcao'] as const)[i]} olhar={[-0.7, 0.6]} p={{ ...danca(T, 0.5), maoE: [-90, 220], maoD: [100, 220] }} />
      <MesaPosta T={T} n={i + 2} pulo={i ? pu * 0.6 : 0} /></Camada>
    {i > 0 && T - t0 < 0.12 && <Tinta cor="#FFFDF2" o={0.7 * (1 - (T - t0) / 0.12)} />}
    <g transform={`translate(540 430) rotate(-4) scale(${mola(T, t0, 3.4, 9)})`}><rect x={-206} y={-74} width={420} height={148} rx={36} fill="#7A3FF2" {...S} /><rect x={-216} y={-86} width={420} height={148} rx={36} fill="#FFC933" {...S} strokeWidth={9} /><Txt x={-6} y={18} tam={86}>{['BEBÊ', '7 ANOS', '15 ANOS', '25 ANOS'][i]}</Txt></g>
    <Vinheta o={0.42} cor="#3A1206" />
  </Palco>); };
export const NoveMil: C = ({ T }) => { const u = ramp(T, b(119), 62.0, 'out'), n = Math.round(9125 * u).toLocaleString('pt-BR'); return (
  <Palco t={T} cam={{ x: 540, y: 900, z: kf(T, [[b(119), 1.1], [62.7, 1.2, 'lin']]) }}>
    <Camada><rect x={-200} y={-200} width={1500} height={2400} fill="#F3C79A" />{Array.from({ length: 30 }, (_, i) => <circle key={i} cx={-60 + (i % 6) * 240} cy={60 + Math.floor(i / 6) * 420} r={26} fill="#EFBB88" />)}<Foco x={540} y={820} r={640} cor="#FFF3C9" o={0.6} />
      <g transform={`translate(540 510) rotate(${-2 + osc(T, 0.4, 0.8)}) scale(.92)`}><rect x={-440} y={-330} width={880} height={660} rx={34} fill="#8A5230" {...S} strokeWidth={12} /><rect x={-396} y={-286} width={792} height={572} rx={20} fill="#2F6F55" {...S} strokeWidth={9} /><path d="M0 -190 V230" stroke="#fff" strokeOpacity={0.6} strokeWidth={7} strokeDasharray="22 16" /><Txt x={-196} y={-150} tam={84} cor="#fff">CIDA</Txt><Txt x={196} y={-150} tam={84} cor="#fff">ELA</Txt><Txt x={-196} y={90} tam={128} cor="#FFE28A">{n}</Txt><Txt x={196} y={100} tam={190} cor="#FF9C92">0</Txt></g>
      <Morte T={T} x={830} y={1630} s={0.94} vira={-0.2} expr="decepcao" olhar={[-0.5, -0.9]} p={{ maoE: [-120, 220], maoD: [120, 220] }} /><Vo T={T} x={260} y={1575} s={1.02} expr="radiante" olhar={[0.6, -0.8]} p={{ ...danca(T), maoE: [-150, -90], maoD: [150, 100], formaE: 'punho', cotE: -0.5 }} /></Camada>
    <Vinheta o={0.4} cor="#3A1206" />
  </Palco>); };
export const PerdeuUma: C = ({ T }) => { const h = fim(32), pu = T > h ? Math.exp(-(T - h) * 6) : 0; return (
  <Palco t={T} cam={{ x: kf(T, [[62.5, 480], [64.4, 420]]), y: 1020, z: kf(T, [[62.5, 1.16], [h, 1.24], [h + 0.1, 1.4, 'back'], [64.4, 1.42]]) }} tremor={pu * 14}>
    <SalaVo t={T} />
    <Camada><Morte T={T} x={900} y={1500} s={1.02} vira={-0.4} expr={[[0, 'foco'], [h, 'decepcao']]} olhar={[-0.7, 0.7]} p={{ maoE: [-90, 220], maoD: [100, 220] }} /><Vo T={T} x={390} y={1470} s={1.16} semPisca expr={[[0, 'maldade'], [h + 0.1, 'orgulho']]} olhar={T < h ? [0.7, 0.3] : [0, 0]} p={{ maoE: [-90, 190], maoD: kf2(T, [[62.6, [80, 40]], [h - 0.2, [130, -170], 'out'], [h, [150, 190], 'in']]), cotD: T < h - 0.05 ? -0.4 : 0.6, inclina: kf(T, [[h - 0.2, -5], [h, 8, 'in']]) }} itemD={T < h ? <Pedra a={4} b={6} s={0.85} rot={12} /> : undefined} /><MesaPosta T={T} n={T > h ? 6 : 5} pulo={pu} /></Camada>
    <Riscos T={T} t0={h} x={560} y={1330} r={170} /><Poof x={560} y={1320} p={ramp(T, h, h + 0.5, 'lin')} s={0.9} />
    <Vinheta o={0.42} cor="#3A1206" />
  </Palco>); };
