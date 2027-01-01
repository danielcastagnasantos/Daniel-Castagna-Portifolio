import React, { useId } from 'react';
import { clamp, eco, kf, osc, ramp } from '../../../animations/anim';
import { caminhada } from '../../../animations/anim';
import { Camada, Palco } from '../../../camera/Camera';
import { Personagem, poseAndar } from '../../../characters/Personagem';
import { PADEIRO16, PADEIRO16B } from '../../../config/personagens';
import { COR } from '../../../config/tema';
import { Foco, LinhasVel, Onomatopeia, Raios, Tinta, Vinheta } from '../../../effects/Efeitos';
import { Padaria } from '../../../environments/Fidelia';
import { Pensa, QuartoCima, RuaDia } from '../../../environments/Procurado';
import { Botao } from '../../../props/Bilhetes';
import { Txt } from '../../../props/Festa';
import { ChapeuPadeiro, PaoCora } from '../../../props/Fidelia';
import { Giroflex, Pao } from '../../../props/Fiado';
import { CartazLua, Globo, PaoQueijo, Suporte } from '../../../props/Procurado';
import { b, fala, pal } from '../voz';
import { C, Leleco, Luz, Padeiro, Queijo, S } from './comum';
import { BalcaoPerto, Heli, Mira, PadariaPorta } from './lugares';
/** 1 · "Eu fui comprar PÃO… e voltei PROCURADO pela polícia." O primeiro quadro já é o cerco; o cartaz bate na tela na palavra. */
export const Abertura: C = ({ T }) => { const q = pal(0, 6) - 0.04, u = clamp((T - q + 0.16) / 0.16); return (
  <Palco t={T} tremor={T > q ? 13 * Math.exp(-(T - q) * 5) : 2} cam={{ x: kf(T, [[0, 560], [q, 540]]), y: kf(T, [[0, 1040], [q, 1090], [b(6.1), 1100]]), z: kf(T, [[0, 1.1], [pal(0, 3), 1.16], [pal(0, 3) + 0.16, 1.24, 'back'], [q, 1.28], [b(6.1), 1.34]]), rot: kf(T, [[0, -3], [q, 0], [q + 0.14, 2.5, 'back']]) }}>
    <Mira T={T}><Camada><Heli T={T} x={800} y={150} s={0.62} ang={12} /><Leleco T={T} mudo x={540} y={1420} s={0.98} semPisca expr={[[0, 'vesgo'], [pal(0, 3), 'medo'], [q, 'desespero']]} olhar={T < q ? [0, 0.1] : [0, 0]} p={{ maoE: [-236, -70 + osc(T, 5, 5)], maoD: [236, -76 + osc(T, 5, 5, 0.4)], cotE: -0.4, cotD: -0.4, formaE: 'aberta', formaD: 'segura' }} itemD={<Queijo s={0.9} brilha={0.7} />} /></Camada></Mira>
    <Tinta cor="#2A1F78" o={0.3} modo="multiply" /><Luz x={540} y={980} r={600} o={0.62} /><Giroflex t={T} o={0.55} /><Vinheta o={0.55} />
    {T > q - 0.16 && <Camada prof={0}><CartazLua id="c1" t={T} vis={-1} x={540} y={820} s={(2.3 - 1.02 * u * u) * (1 + eco(T, q, 5, 7) * 0.05)} rot={kf(T, [[q - 0.16, -24], [q, -5, 'in'], [b(6.1), -3]])} /></Camada>}</Palco>); };
/** 2 · "E o pior: eu não lembrava de NADA." A memória dele, sem sinal. */
export const Nada: C = ({ T }) => { const a = b(6.1), q = pal(1, 6), o = kf(T, [[pal(1, 3) - 0.1, 0], [pal(1, 3) + 0.18, 1, 'back']]); return (
  <Palco t={T} cam={{ x: 540, y: kf(T, [[a, 1000], [b(10.4), 960]]), z: kf(T, [[a, 1.14], [b(10.4), 1.02]]), rot: kf(T, [[a, 3], [b(10.4), -2]]) }}>
    <Camada prof={0}><g transform="scale(1.2) translate(-90 -160)"><Raios t={T} c1="#3A2F8C" c2="#33297C" cy={1100} n={18} vel={0.03} /></g></Camada><Foco x={540} y={1120} r={700} cor="#9C8BFF" o={0.5} />
    <Camada><Leleco T={T} mudo x={500} y={1830} s={1.42} vira={0.1} olhar={T < q ? [0.5, -0.8] : [0, 0]} expr={[[a, 'confusao'], [q, 'vesgo'], [q + 0.35, 'neutro']]} p={{ maoE: [-196, -150 + osc(T, 3.4, 12)], cotE: -0.5, formaE: 'aponta', naFrente: true, cabRot: -5 }} />
      <Pensa x={610} y={470} s={o * 0.98} rabo={[-70, 330]}>{T < q ? <g>{Array.from({ length: 8 }, (_, r) => <path key={r} d={`M-260 ${-150 + r * 42} h520`} stroke="#8C86B8" strokeWidth={17} strokeDasharray={`${20 + ((r * 37 + Math.floor(T * 30) * 53) % 70)} ${14 + ((r * 61 + Math.floor(T * 30) * 29) % 50)}`} opacity={0.75} />)}</g> : <g><rect x={-240} y={-100} width={480} height={190} rx={24} fill="#2F5BEA" {...S} strokeWidth={9} /><Txt y={10} tam={76} cor="#fff">SEM SINAL</Txt><Txt y={62} tam={34} cor="#BBD0FF" peso={800}>ontem, 23h às 8h</Txt></g>}</Pensa></Camada>
    <Vinheta o={0.5} /></Palco>); };
/** 3 · "Eu acordei chapado, com uma ideia só na CABEÇA." As três pistas estão no quadro e ninguém fala delas. */
export const Acordei: C = ({ T }) => { const a = b(10.4), o = pal(2, 1) + 0.1; return (
  <Palco t={T} cam={{ x: kf(T, [[a, 540], [b(16.3), 560]]), y: kf(T, [[a, 1040], [b(16.3), 900]]), z: kf(T, [[a, 0.94], [o, 0.98], [b(16.3), 1.18]]), rot: kf(T, [[a, -9], [b(16.3), 5]]) }}>
    <QuartoCima t={T} /><Camada><g transform={`translate(0 ${eco(T, o, 2, 5) * 14})`}><Leleco T={T} mudo x={550} y={1440} s={1.02} rot={-4} sombra={false} semPisca expr={[[a, 'dormindo'], [o, 'vesgo'], [o + 0.5, 'confusao'], [pal(2, 6), 'calma']]} olhar={[osc(T, 0.5, 0.5), -0.2]} p={{ maoE: [-190, -60], maoD: [170, 60], cotE: -0.5, cotD: 0.6, formaE: 'aberta', peE: [-60, -30, -24], peD: [70, 6, 26], cabRot: kf(T, [[a, 12], [o, 12], [o + 0.16, -6, 'back'], [o + 0.6, 2]]) }} /></g>
      {T < o && [0, 1, 2].map((i) => { const u = ((T * 0.7 + i / 3) % 1 + 1) % 1; return <Txt key={i} x={720 + u * 120} y={640 - u * 200} tam={50 + u * 60} cor="#fff" borda={COR.linha}>Z</Txt>; })}</Camada>
    <Tinta cor="#3A2A78" o={0.24} modo="multiply" /><Foco x={560} y={780} r={560} cor="#FFF0B8" o={0.62} /><Vinheta o={0.5} /></Palco>); };
/** 4 · "Pão." Amor verdadeiro. */
export const PaoAmor: C = ({ T }) => { const a = b(16.3), q = pal(3) - 0.05, o = kf(T, [[a, 0], [a + 0.24, 1, 'back']]); return (
  <Palco t={T} cam={{ x: 540, y: kf(T, [[a, 1010], [b(19.1), 980]]), z: kf(T, [[a, 1.02], [q, 1.04], [b(19.1), 1.13]]) }}>
    <Camada prof={0}><g transform="scale(1.2) translate(-90 -160)"><Raios t={T} c1="#FFD166" c2="#FFC145" cy={560} n={18} vel={0.05} /></g></Camada>
    <Camada><g transform={`translate(540 ${500 + osc(T, 0.7, 14)}) scale(${o})`}><circle r={330} fill="#FFF9DC" opacity={0.5} /><Pao s={2.1} rot={-8 + osc(T, 0.5, 4)} />{[0, 1, 2, 3, 4].map((i) => <path key={i} d="M0 -26 L7 -7 L26 0 L7 7 L0 26 L-7 7 L-26 0 L-7 -7 Z" transform={`translate(${Math.cos(i * 1.256 + T) * 330} ${Math.sin(i * 1.256 + T) * 200}) scale(${0.9 + osc(T, 1.4, 0.4, i * 0.2)})`} fill="#fff" {...S} strokeWidth={4} />)}</g><Leleco T={T} x={540} y={1950} s={1.44} semPisca expr={[[a, 'surpresa'], [q + 0.1, 'comovida']]} olhar={[0, -0.9]} p={{ maoE: [-34, 20], maoD: [34, 20], cotE: 0.9, cotD: 0.9, cabRot: osc(T, 0.5, 5) }} /></Camada>
    <Foco x={540} y={560} r={520} cor="#FFFBE0" o={0.55} /><Vinheta o={0.36} /></Palco>); };
/** 5 · "Desci de chinelo e CUECA." A câmera sobe do chinelo; o vizinho passa sem luminária e o poste está apagado de dia, como devia. */
export const Desci: C = ({ T }) => { const a = b(19.1), q = pal(4, 4) - 0.04, d = (T - a) * 250, c = caminhada(T * 1.7, 78, 40); return (
  <Palco t={T} cam={{ x: 560, y: kf(T, [[a, 1310], [pal(4, 2) + 0.2, 1290], [q + 0.1, 1000, 'out'], [b(22.7), 985]]), z: kf(T, [[a, 2.3], [pal(4, 2) + 0.2, 2.1], [q + 0.1, 1.06, 'out'], [b(22.7), 1.1]]), rot: kf(T, [[a, 2], [b(22.7), -2]]) }}>
    <RuaDia t={T} desf={d} seed={2} gente={0.05} meio={<g transform={`translate(${860 - d * 0.8} 470)`}><Suporte t={T} fio x={-60} y={-40} s={0.9} /></g>} /><Foco x={560} y={980} r={620} cor="#FFF6CF" o={0.5} />
    <Camada><Leleco T={T} mudo vista="lado" x={540} y={1500} s={1.08} expr="orgulho" p={{ ...poseAndar(c, 244), cabRot: osc(T, 1.7, 5) }} /></Camada>
    <Onomatopeia txt="PLEC" x={T < a + 0.5 ? 340 : 760} y={1290} t={T} t0={T < a + 0.5 ? a + 0.18 : a + 0.5} dur={0.3} tam={76} cor="#6FE9FF" /><Vinheta o={0.4} /></Palco>); };
/** 6 · "Bom dia!" Freguês educado. */
export const BomDia: C = ({ T }) => { const a = b(22.7), q = pal(5, 0); return (
  <Palco t={T} cam={{ x: 540, y: kf(T, [[a, 1060], [b(24.3), 1030]]), z: kf(T, [[a, 1.02], [b(24.3), 1.12]]), rot: -1 }}>
    <PadariaPorta T={T} abre={1 - ramp(T, a + 0.25, a + 0.7)} /><Foco x={540} y={1000} r={600} cor="#FFF3C0" o={0.5} />
    <Camada><Leleco T={T} x={540} y={1690 - Math.abs(eco(T, a, 2, 4)) * 30} s={1.12} expr="feliz" p={{ maoD: [140, kf(T, [[a, 100], [q + 0.1, -150, 'back']])], cotD: -0.8, formaD: 'aberta', rotD: -90 + osc(T, 4, 20), cabRot: osc(T, 1, 5) }} /></Camada><BalcaoPerto /><Camada prof={1.08}><PaoCora x={170} y={1420} s={1.1} /><PaoCora x={310} y={1434} s={0.95} rot={12} /></Camada>
    <Vinheta o={0.4} /></Palco>); };
/** O padeiro perde a cor de cima para baixo. */
const Palido: React.FC<Omit<React.ComponentProps<typeof Personagem>, 'd'> & { T: number; k: number }> = ({ T, k, t, ...q }) => { const id = 'pal' + useId().replace(/[^a-zA-Z0-9]/g, ''), s = q.s ?? 1, y = q.y ?? 0, h = 760 * s; return <g><Personagem {...q} d={PADEIRO16} t={t} fala={fala(T, 'b') * 1.25} chapeu={<ChapeuPadeiro />} />{k > 0 && <><clipPath id={id}><rect x={-400} y={y - h} width={1900} height={h * k} /></clipPath><g clipPath={`url(#${id})`}><Personagem {...q} d={PADEIRO16B} t={t} fala={fala(T, 'b') * 1.25} chapeu={<ChapeuPadeiro />} /></g></>}</g>; };
/** 7 · "Me vê um…" Ele se vira e fica branco, de cima para baixo. */
export const Vira: C = ({ T }) => { const a = b(24.3), v = pal(5, 4) - 0.06; return (
  <Palco t={T} cam={{ x: kf(T, [[a, 600], [v, 590], [b(26.3), 560]]), y: kf(T, [[a, 1000], [b(26.3), 960]]), z: kf(T, [[a, 1.04], [v, 1.08], [v + 0.18, 1.26, 'back'], [b(26.3), 1.32]]), rot: kf(T, [[a, 2], [b(26.3), -2]]) }}>
    <Padaria /><Foco x={560} y={900} r={560} cor="#FFF3C0" o={0.5} />
    <Camada>{T < v ? <Padeiro T={T} mudo vista="costas" x={560} y={1560} s={1.1} p={{ maoE: [-90, -120 + osc(T, 2, 16)], cotE: -0.6, inclina: osc(T, 2, 3) }} /> : <Palido T={T} t={T} k={ramp(T, v + 0.1, v + 0.62)} x={560} y={1560 - eco(T, v, 3, 6) * 20} s={1.1} semPisca expr={[[v, 'neutro'], [v + 0.16, 'desespero']]} p={{ maoE: [-150, -30], maoD: [150, -40], cotE: -0.6, cotD: -0.6, formaE: 'aberta', formaD: 'aberta' }} />}{T > v && [0, 1, 2, 3].map((i) => { const u = T - v - 0.05 - i * 0.05; return u > 0 ? <Pao key={i} x={[190, 300, 820, 930][i] + (i - 1.5) * u * 90} y={900 - u * 520 + u * u * 1500} s={0.6} rot={u * 320 * (i % 2 ? 1 : -1)} /> : null; })}</Camada><Padaria parte="frente" />
    <Vinheta o={0.45} /></Palco>); };
/** 8 · "Você teve CORAGEM… de voltar AQUI?" A padaria vira filme de terror. */
export const Coragem: C = ({ T }) => { const a = b(26.3), q = pal(6, 2), r = pal(6, 5); return (
  <Palco t={T} tremor={1.6} cam={{ x: 560, y: kf(T, [[a, 900], [b(32.6), 850]]), z: kf(T, [[a, 1.4], [q, 1.46], [q + 0.16, 1.58, 'back'], [r, 1.64], [r + 0.16, 1.82, 'back'], [b(32.6), 1.9]]), rot: kf(T, [[a, 0], [b(32.6), -6]]) }}>
    <Padaria /><Tinta cor="#1E1450" o={kf(T, [[a, 0.2], [q, 0.5], [r, 0.66]])} modo="multiply" /><Foco x={560} y={820} r={kf(T, [[a, 620], [r, 430]])} cor="#DCEBFF" o={0.7} />
    <Camada><Palido T={T} t={T} k={1} x={560} y={1560} s={1.1} tremor={1.5} semPisca expr={[[a, 'medo'], [q, 'desespero'], [q + 0.7, 'medo'], [r, 'desespero']]} olhar={[0, 0.1]} p={{ maoE: [-90, 30], maoD: [90, 30], cotE: 0.9, cotD: 0.9, formaE: 'punho', formaD: 'punho' }} />{[0, 1, 2].map((i) => { const u = ((T * 0.9 + i * 0.37) % 1 + 1) % 1; return <path key={i} d="M0 -18 Q14 6 0 16 Q-14 6 0 -18 Z" transform={`translate(${430 + i * 130} ${660 + u * 260}) scale(1.2)`} fill="#8FE3F5" {...S} strokeWidth={4} opacity={1 - u * 0.6} />; })}</Camada><Padaria parte="frente" />
    <Vinheta o={0.66} /></Palco>); };
/** 9 · "Tá tão ruim assim o PÃO?" Ele pega o da cesta e prova. */
export const TaoRuim: C = ({ T }) => { const a = b(32.6), q = pal(7, 5); return (
  <Palco t={T} cam={{ x: kf(T, [[a, 520], [b(36.5), 560]]), y: 1040, z: kf(T, [[a, 1.14], [b(36.5), 1.24]]), rot: kf(T, [[a, -3], [b(36.5), 1]]) }}>
    <PadariaPorta T={T} /><Foco x={540} y={980} r={600} cor="#FFF3C0" o={0.5} />
    <Camada><Leleco T={T} x={540} y={1690} s={1.16} vira={-0.15} expr={[[a, 'triste'], [q, 'confusao']]} olhar={[-0.3, kf(T, [[a, 0.6], [pal(7, 3), 0.6], [q, 0]])]} p={{ maoE: [-60, kf(T, [[a, 110], [a + 0.3, 40, 'back'], [q - 0.1, 40], [q + 0.1, 6, 'back']])], cotE: 0.9, formaE: 'segura', maoD: [110, 100], cabRot: kf(T, [[a, 8], [q, 8], [q + 0.16, -8, 'back']]) }} itemE={<Pao s={0.9} y={-20} rot={-16} />} /></Camada><BalcaoPerto />
    <Vinheta o={0.42} /></Palco>); };
/** 10 · "Aí ele apertou um BOTÃO." */
export const OBotao: C = ({ T }) => { const a = b(36.5), q = pal(8, 4) + 0.16, k = ramp(T, q - 0.1, q, 'in'); return (
  <Palco t={T} tremor={T > q ? 12 * Math.exp(-(T - q) * 5) : 1} cam={{ x: 540, y: 960, z: kf(T, [[a, 1], [q - 0.1, 1.14], [q, 1.24, 'out'], [b(40.2), 1.28]]), rot: kf(T, [[a, -4], [q, 2]]) }}>
    <Camada prof={0.9}><rect x={-600} y={-400} width={2300} height={2900} fill="#7A4630" />{[0, 1, 2, 3].map((i) => <rect key={i} x={-420 + i * 520} y={-200} width={440} height={2400} rx={24} fill="#8F563A" {...S} />)}<rect x={-600} y={-400} width={2300} height={560} fill="#FFF3D9" {...S} strokeWidth={12} /><g transform="translate(540 300) rotate(-3)"><rect x={-330} y={-64} width={660} height={128} rx={14} fill="#FFF6D8" {...S} /><Txt y={18} tam={56}>SÓ SE ELE VOLTAR</Txt></g></Camada>
    <Tinta cor="#1E1450" o={0.4} modo="multiply" /><Foco x={540} y={1000} r={560} cor={T > q ? '#FF8A7A' : '#FFF3C0'} o={0.66} />
    <Camada><Botao x={540} y={1060} s={1.7} aperta={k} tampa={1} brilho={T > q ? 0.5 + osc(T, 3, 0.5) : 0.15} /><g transform={`translate(${600 + osc(T, 9, T < q ? 5 : 0)} ${kf(T, [[a, 300], [a + 0.5, 660, 'out'], [q - 0.1, 610], [q, 920, 'in'], [q + 0.3, 900]])})`}><path d="M300 -900 L60 -60" stroke={COR.linha} strokeWidth={170} strokeLinecap="round" /><path d="M300 -900 L60 -60" stroke="#FFFDF6" strokeWidth={150} strokeLinecap="round" /><path d="M-40 -10 L-40 118" stroke={COR.linha} strokeWidth={76} strokeLinecap="round" /><path d="M-40 -10 L-40 118" stroke="#F6F4FB" strokeWidth={60} strokeLinecap="round" /><circle r={92} cx={14} cy={-20} fill="#F6F4FB" {...S} strokeWidth={9} /><path d="M60 20 q30 20 2 48 M30 44 q26 20 -2 42" fill="none" {...S} strokeOpacity={0.5} /></g></Camada>
    <Onomatopeia txt="CLIC" x={330} y={720} t={T} t0={q} dur={0.6} tam={130} /><Vinheta o={0.55} /></Palco>); };
/** 11 · "É no DÉBITO." O cartão sai do gorro; a rua atrás dele já está vermelha e azul. */
export const Debito: C = ({ T }) => { const a = b(40.2), q = pal(9, 2), l = ramp(T, b(41.9), b(42.4)); return (
  <Palco t={T} cam={{ x: kf(T, [[a, 560], [b(43.5), 540]]), y: 1020, z: kf(T, [[a, 1.1], [q, 1.14], [q + 0.14, 1.22, 'back'], [b(43.5), 1.28]]) }}>
    <PadariaPorta T={T} luz={l} /><Foco x={540} y={980} r={560} cor="#FFF3C0" o={0.55 - l * 0.2} />
    <Camada><Leleco T={T} x={520} y={1690} s={1.14} expr={[[a, 'calma'], [q, 'orgulho'], [b(42.5), 'desconfianca']]} olhar={T > b(42.5) ? [0.9, 0] : [0, 0]} p={{ maoD: kf(T, [[a, 0], [a + 0.32, 1, 'back']]) > 0.5 ? [150, -20] : [70, -230], cotD: -0.5, formaD: 'segura', cabRot: kf(T, [[a, -6], [q, 4, 'back'], [b(42.4), 4], [b(42.7), 12, 'back']]) }} itemD={<g transform="rotate(-10)"><rect x={-20} y={-96} width={170} height={108} rx={14} fill="#3FC1C9" {...S} /><rect x={-20} y={-74} width={170} height={22} fill={COR.linha} /><rect x={2} y={-38} width={38} height={28} rx={5} fill="#FFC933" {...S} strokeWidth={4} /></g>} /></Camada><BalcaoPerto />
    <Giroflex t={T} o={l * 0.5} /><Vinheta o={0.45} /></Palco>); };
export { LinhasVel, Globo, PaoQueijo };
