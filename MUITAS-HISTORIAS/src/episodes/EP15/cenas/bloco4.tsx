import React from 'react';
import { clamp, eco, kf, osc, rand, ramp } from '../../../animations/anim';
import { Camada, Palco } from '../../../camera/Camera';
import { COR } from '../../../config/tema';
import { Foco, Poeira, Tinta, Vinheta } from '../../../effects/Efeitos';
import { BancoPraca, Chafariz, Praca15 } from '../../../environments/Fiado';
import { Txt } from '../../../props/Festa';
import { Giroflex, NotaDin, Pao } from '../../../props/Fiado';
import { b, fim, pal } from '../voz';
import { Abertura } from './bloco1';
import { C, Guarda, Leleco, Nil, Px, S } from './comum';
/** 36 · "Todo mundo me JOGA pão…" As migalhas vêm de sombras sem rosto. */
export const Joga: C = ({ T }) => { const a = b(138.1), q = pal(27, 3); return (
  <Palco t={T} cam={{ x: 540, y: kf(T, [[a, 1010], [b(142.3), 1000]]), z: kf(T, [[a, 1.06], [b(142.3), 1.22]]) }}>
    <Praca15 t={T} ceu={0.7} ax={1500} /><Tinta cor="#2A1F78" o={0.36} modo="multiply" /><Foco x={540} y={1060} r={480} cor="#FFD98A" o={0.65} />
    <Camada><BancoPraca x={540} y={1480} s={1.1} /><Nil T={T} x={540} y={1310} s={0.98} sombra={false} olhar={[0, kf(T, [[a, 0.1], [q, 0.2], [q + 0.4, 0.8]])]} bravo={0} triste={0.8} palp={0.4} cabRot={kf(T, [[a, 0], [q, 0], [q + 0.4, -6]])} asaE={6} asaD={6} /><BancoPraca x={540} y={1480} s={1.1} parte="frente" />
      {Array.from({ length: 22 }, (_, i) => { const l = i % 2 ? 1 : -1, t0 = q - 0.35 + (i >> 1) * 0.13, p = clamp((T - t0) / 0.55), x = 540 + l * (430 - 350 * p + rand(i) * 50 * p), y = 930 - 330 * Math.sin(p * Math.PI * 0.62) + 640 * p * p + (rand(i + 4) * 90 + 20) * p; return p > 0 ? <path key={i} d="M-15 0 q4 -18 18 -14 q18 2 12 16 q-14 12 -30 -2 Z" transform={`translate(${x} ${y}) rotate(${p * 400 + i * 40})`} fill="#FFE0A8" {...S} strokeWidth={5} /> : null; })}</Camada>
    <Camada prof={1.5}>{[-1, 1].map((l) => <g key={l} transform={`translate(${540 + l * 470} 960) scale(${-l} 1)`}><path d={`M-420 700 V-40 Q-380 -170 -250 -150 L${-60 + osc(T, 1.6, 26, l > 0 ? 0 : 0.5)} -70 q36 24 6 58 L-210 -10 V700 Z`} fill="#15102E" /><circle cx={-330} cy={-290} r={150} fill="#15102E" /></g>)}</Camada><Vinheta o={0.56} /></Palco>); };
/** 37 · "Ninguém nunca DIVIDIU." Tira os óculos e o mundo cala. */
export const Dividiu: C = ({ T }) => { const a = b(142.3), q = pal(28, 2), o = 1 - ramp(T, a + 0.12, a + 0.5, 'back'); return (
  <Palco t={T} cam={{ x: 540, y: kf(T, [[a, 900], [b(148.6), 850, 'io']]), z: kf(T, [[a, 1.1], [q, 1.24], [b(148.6), 1.42, 'io']]) }}>
    <Praca15 t={T} ceu={0.7} ax={1500} /><Tinta cor="#2A1F78" o={0.4} modo="multiply" /><Foco x={540} y={800} r={500} cor="#FFD98A" o={0.7} />
    <Camada><Nil T={T} x={540} y={1590} s={1.7} oculos={o} olhar={[kf(T, [[q + 0.7, 0], [q + 1.0, -0.6, 'io'], [q + 1.9, -0.6], [q + 2.1, 0]]), kf(T, [[a, 0.2], [q, 0.5], [q + 0.7, 0.4]])]} bravo={0} triste={1} palp={0.34} lagrima={clamp((T - q - 0.35) / 1.5)} cabRot={kf(T, [[a, 0], [q, -4], [b(148.6), -7]])} asaE={6} asaD={6} sq={1 + osc(T, 0.4, 0.012)} /></Camada><Vinheta o={0.6} /></Palco>); };
/** 38 · "Toma, NILSON." O guarda, pela terceira vez, atrás da árvore. */
export const Toma: C = ({ T }) => { const a = b(148.6), q = pal(29, 1), parte = kf(T, [[a, 0], [q - 0.34, 0], [q - 0.16, 1, 'back']]), da = kf(T, [[q, 0], [q + 0.36, 1, 'back']]), f = fim(29), morde = T > f + 0.55; return (
  <Palco t={T} cam={{ x: kf(T, [[a, 500], [b(155.4), 540]]), y: kf(T, [[a, 1010], [b(155.4), 980]]), z: kf(T, [[a, 1.24], [q, 1.2], [b(155.4), 1.02, 'io']]) }}>
    <Praca15 t={T} ceu={1} ax={965} arvore={<g transform="translate(-34 12)"><Guarda T={T} x={0} y={0} s={0.6} expr="desconfianca" olhar={[-0.7, 0.2]} semPisca /></g>} /><Tinta cor="#2A1F78" o={0.22} modo="multiply" /><Foco x={490} y={1060} r={560} cor="#FFD98A" o={0.62} />
    <Camada><BancoPraca x={455} y={1480} s={1.16} /><Leleco T={T} x={285} y={1500} s={0.98} peruca sombra={false} semPisca={false} vira={0.3} expr={[[a, 'calma'], [q, 'feliz'], [f + 0.6, 'calma']]} olhar={T < f + 0.5 ? [0.8, 0.1] : [0.1, -0.4]} p={{ maoE: morde ? [-60, 40] : [-34 - parte * 46, 72], cotE: 0.7, formaE: 'segura', maoD: [40 + parte * 40 + da * 96, 72 - da * 20], cotD: 0.6, formaD: 'segura', peE: [-20, -40, 0], peD: [26, -40, 0], naFrente: true, cabRot: osc(T, 0.5, 2) }} itemE={parte > 0.5 ? <Pao lado={-1} s={0.62} /> : undefined} itemD={da < 0.98 && parte > 0.5 ? <Pao lado={1} s={0.62} /> : undefined} />{parte <= 0.5 && <Pao x={289} y={1175} s={0.66} />}
      <Nil T={T} mudo x={640} y={1305} s={0.9} sombra={false} vira={-0.3} olhar={T < f + 0.6 ? [-0.7, T < q ? 0.3 : 0.7] : [0, -0.4]} bravo={0} triste={kf(T, [[q, 1], [f + 0.5, 0.2]])} palp={0.34} lagrima={T < f + 1 ? 1 : 0} asaE={kf(T, [[q + 0.1, 8], [q + 0.4, 62, 'back']])} asaD={8} itemE={da >= 0.98 ? <Pao lado={1} s={0.62} /> : undefined} cabRot={kf(T, [[f + 0.3, 0], [f + 0.9, -13, 'back']])} />
      <BancoPraca x={455} y={1480} s={1.16} parte="frente" />{[0, 1, 2, 3].map((i) => { const p = clamp((T - q + 0.2 - i * 0.03) / 0.7); return p > 0 && p < 1 ? <circle key={i} cx={289 + (rand(i) - 0.5) * 150 * p} cy={1190 + p * p * 240} r={8} fill="#FFE0A8" {...S} strokeWidth={4} /> : null; })}</Camada><Vinheta o={0.5} /></Palco>); };
/** O chafariz às 4:20: cueca, peruca de papel e um pombo no colo. */
const Fonte: React.FC<{ T: number; expr: React.ComponentProps<typeof Leleco>['expr']; olhar?: [number, number]; mudo?: boolean; pombo?: React.ReactNode; p?: React.ComponentProps<typeof Leleco>['p'] }> = ({ T, expr, olhar = [0, 0], mudo, pombo, p }) => <Camada><Chafariz t={T} parte="tras" x={540} y={1530} s={0.98} /><Leleco T={T} mudo={mudo} peruca x={575} y={1600} s={1.08} sombra={false} semPisca expr={expr} olhar={olhar} p={{ maoE: [-54, 116], cotE: 0.8, maoD: [100, 112], cotD: 0.7, formaD: 'segura', ...p }} itemD={<Pao lado={-1} s={0.5} />} /><Chafariz t={T} parte="frente" x={540} y={1530} s={0.98} />{pombo ?? <Nil T={T} mudo x={205} y={1366} s={0.62} sombra={false} olhar={[0.5, 0]} bravo={0} palp={0.4} vira={0.3} />}</Camada>;
/** 39 · "E foi isso, seu GUARDA." A câmera se afasta e a história inteira muda de lugar. */
export const SeuGuarda: C = ({ T }) => { const a = b(155.4), q = pal(30, 4), k = ramp(T, q, q + 0.7, 'out'); return (
  <Palco t={T} cam={{ x: kf(T, [[a, 560], [q, 560], [q + 0.7, 540, 'out'], [b(160.9), 545]]), y: kf(T, [[a, 905], [q, 900], [q + 0.7, 1040, 'out'], [b(160.9), 1035]]), z: kf(T, [[a, 2.05], [q, 1.9], [q + 0.7, 0.94, 'out'], [b(160.9), 0.98]]) }}>
    <Praca15 t={T} relogio ax={1150} ceu={1 - k} /><Tinta cor="#2A1F78" o={0.24} modo="multiply" /><Foco x={500} y={1000} r={560} cor="#FFE9A8" o={0.6} />
    <Fonte T={T} mudo expr={[[a, 'calma'], [b(159.6), 'calma']]} olhar={T < q ? [0.2, -0.4] : [0.6, -0.05]} />
    <Camada prof={1.12}>{k > 0 && <Guarda T={T} vista="costas" x={kf(T, [[q, 1500], [q + 0.7, 905, 'out']])} y={1900} s={1.3} />}</Camada>{k > 0 && <Camada prof={0}><Giroflex t={T} o={k} /></Camada>}<Vinheta o={0.5} /></Palco>); };
/** 40 · "O senhor fumou o QUÊ?" */
export const Fumou: C = ({ T }) => { const a = b(160.9), q = pal(31, 4); return (
  <Palco t={T} cam={{ x: 540, y: kf(T, [[a, 880], [b(165.4), 860]]), z: kf(T, [[a, 1.04], [q, 1.12], [q + 0.12, 1.24, 'back'], [b(165.4), 1.28]]) }}>
    <Praca15 t={T} ax={-200} relogio /><Tinta cor="#2A1F78" o={0.24} modo="multiply" /><Foco x={540} y={820} r={520} cor="#FFE9A8" o={0.6} />
    <Camada><Guarda T={T} x={540} y={1740} s={1.5} semPisca expr={[[a, 'desconfianca'], [q, 'confusao'], [q + 0.7, 'desconfianca']]} olhar={T < q - 0.5 ? [0, 0.8] : [0, 0.1]} anota={T < q - 0.3} p={{ maoE: [-60, 96], cotE: 0.7, formaE: 'segura', maoD: [60 + (T < q - 0.3 ? osc(T, 3.4, 9) : 0), 84], cotD: 0.7, formaD: 'segura', cabRot: kf(T, [[a, 3], [q, -6, 'back']]), naFrente: true }} /></Camada><Camada prof={0}><Giroflex t={T} o={0.8} /></Camada><Vinheta o={0.5} /></Palco>); };
/** 41 · "HOJE?" Atrás do guarda passa correndo o que ninguém mais viu. */
export const Hoje: C = ({ T }) => { const a = b(165.4), q = pal(32, 0), f = fim(32), u = (T - f - 0.12) / 0.95; return (
  <Palco t={T} cam={{ x: 540, y: kf(T, [[a, 950], [b(169.4), 960]]), z: kf(T, [[a, 1.18], [q, 1.24], [f, 1.24], [f + 0.24, 1.02, 'out']]) }}>
    <Praca15 t={T} relogio ax={1240} /><Tinta cor="#2A1F78" o={0.24} modo="multiply" /><Foco x={500} y={980} r={560} cor="#FFE9A8" o={0.6} />
    <Fonte T={T} expr={[[a, 'calma'], [q, 'confusao'], [f + 0.3, 'calma']]} olhar={u > 0 && u < 1.1 ? [1 - 2 * u, -0.1] : [T < q ? 0 : 0.3, -0.3]} pombo={<Nil T={T} mudo x={205} y={1366} s={0.62} sombra={false} vira={0.2} olhar={u > 0 && u < 1.1 ? [1 - 2 * u, -0.2] : [0, 0]} bravo={0} palp={0.4} />} p={{ cabRot: kf(T, [[a, 0], [q, 8, 'back'], [f + 0.2, 0]]) }} />
    <Camada>{u > -0.1 && u < 1.2 ? <g><Px T={T} x={1260 - u * 1460} y={1700} s={1.02} corre={T * 3} vira={-0.5} rot={-8} feliz={1} />{[0, 1, 2].map((i) => <Poeira key={i} x={1360 - u * 1460 + i * 70} y={1700} p={(T * 2.4 + i / 3) % 1} s={1.1} />)}</g> : null}</Camada>
    <Camada prof={0}><Giroflex t={T} o={0.7} /></Camada><Vinheta o={0.48} /></Palco>); };
/** 42 · "A fiança é TREZENTOS." */
export const Fianca: C = ({ T }) => { const a = b(169.4), q = pal(33, 3), k = kf(T, [[q - 0.12, 0], [q + 0.08, 1, 'back']]); return (
  <Palco t={T} cam={{ x: 540, y: kf(T, [[a, 880], [b(172.8), 900]]), z: kf(T, [[a, 1.1], [q, 1.14], [q + 0.1, 1.24, 'back']]) }}>
    <Praca15 t={T} ax={-200} relogio /><Tinta cor="#2A1F78" o={0.3} modo="multiply" /><Foco x={540} y={900} r={520} cor="#FFE9A8" o={0.65} />
    <Camada><Guarda T={T} x={540} y={1610} s={1.4} semPisca expr={[[a, 'neutro'], [q, 'foco']]} olhar={[0, 0]} anota={false} p={{ maoE: [-130, 100], maoD: [130, 100], cotE: 0.6, cotD: 0.6 }} />{k > 0 && <g transform={`translate(540 1105) scale(${0.3 + k * 0.62}) rotate(${-5 + eco(T, q, 3, 4) * 5})`}><rect x={-250} y={-190} width={500} height={350} rx={18} fill="#FFFDF6" {...S} strokeWidth={11} />{[-180, -90, 0, 90, 180].map((x) => <path key={x} d={`M${x} -170 v-46`} {...S} strokeWidth={11} />)}<Txt y={-70} tam={62}>FIANÇA</Txt><Txt y={90} tam={136} cor="#F0483E" borda={COR.linha}>R$ 300</Txt></g>}</Camada><Camada prof={0}><Giroflex t={T} o={0.6} /></Camada><Vinheta o={0.5} /></Palco>); };
/** 43 · "Deixa que eu PAGO." O pombo desce os óculos. */
export const Pago: C = ({ T }) => { const a = b(172.8), q = pal(34, 3), o = kf(T, [[a, 0], [q + 0.12, 0], [q + 0.3, 1, 'back']]); return (
  <Palco t={T} cam={{ x: 590, y: kf(T, [[a, 1130], [b(176.2), 1080]]), z: kf(T, [[a, 1.2], [q, 1.28], [q + 0.12, 1.42, 'back'], [b(176.2), 1.48]]) }}>
    <Praca15 t={T} ax={-300} /><Tinta cor="#2A1F78" o={0.44} modo="multiply" /><Foco x={540} y={1040} r={440} cor="#FFD98A" o={0.75} />
    <Camada><Nil T={T} x={540} y={1430} s={1.02} oculos={o} olhar={[0, 0]} bravo={kf(T, [[a, 0], [q, 0.3], [q + 0.3, 1]])} palp={0.44} asaD={kf(T, [[a, 10], [a + 0.5, 10], [a + 0.75, 146, 'back']])} asaE={10} itemD={<g transform="rotate(-60)">{[-1, 0, 1].map((i) => <NotaDin key={i} x={34} y={i * 26} s={0.72} rot={i * 20} />)}</g>} cabRot={kf(T, [[a, 0], [q, 5, 'back']])} />{T > q + 0.3 && <path d="M0 -46 L10 -10 L46 0 L10 10 L0 46 L-10 10 L-46 0 L-10 -10 Z" transform={`translate(612 965) scale(${Math.max(0, Math.sin(clamp((T - q - 0.3) / 0.5) * Math.PI)) * 1.3})`} fill="#fff" {...S} strokeWidth={5} />}</Camada><Vinheta o={0.6} /></Palco>); };
/** 44 · "Ai, CARALHO." A sombra sobe de novo e emenda no primeiro quadro. */
const VOLTA = b(179.35), DUR = b(181.2);
export const AiCaralho: C = ({ T }) => { const a = b(176.2), q = pal(35, 1), k = ramp(T, a + 0.1, q + 0.3, 'io'); if (T >= VOLTA) return <Abertura T={T - DUR} />; return (
  <Palco t={T} cam={{ x: 570, y: kf(T, [[a, 960], [VOLTA, 900]]), z: kf(T, [[a, 1.2], [q, 1.34], [q + 0.12, 1.56, 'back'], [VOLTA, 1.62]]), rot: kf(T, [[a, 0], [q + 0.12, -3, 'back']]) }}>
    <Praca15 t={T} ax={1240} /><Tinta cor="#2A1F78" o={0.24 + 0.2 * k} modo="multiply" /><Foco x={505} y={930} r={520} cor="#FFE9A8" o={0.7} />
    <Fonte T={T} expr={[[a, 'calma'], [a + 0.5, 'confusao'], [q, 'desespero']]} olhar={[0.5 * k, -0.9 * k]} pombo={<g />} />
    <Camada><g style={{ filter: 'brightness(0)' }} opacity={0.5 * k}><Nil T={T} mudo x={860} y={2560 - k * 700} s={2.1} sombra={false} asaE={120 * k} asaD={120 * k} /></g></Camada><Vinheta o={0.5 + 0.1 * k} /></Palco>); };
