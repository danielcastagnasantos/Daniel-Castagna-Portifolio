import React from 'react';
import {AbsoluteFill} from 'remotion';
import C from './config.json';
import {camera, projeta} from '../../cenarios/camera';
import {Ator, AtorP, LUZ, Palco, ancora} from '../../mundo';
import {add, n2, pose, rot} from '../../rig/base';
import {dir} from '../../rig/Boneco';
import {Espada} from '../../personagens/elenco';
import {Faiscas} from '../../fx/efeitos';
import {Vida, OURO} from '../../ui/Ui';
import {Simbolo} from '../../ui/Simbolo';
import {COND, carregaFontes} from '../../ui/fontes';
import {juntas} from './Episodio';
carregaFontes();
export const Capa: React.FC = () => { const c = camera('luta'), t = 2.2; const nilo: AtorP = {id: 'nilo', t, em: [-.52, 0, 1.9], cam: c, marca: 1, luz: {...LUZ.claro, rim: '#c08bff', lado: -1}, pose: pose({bN: [-30, -126], mN: 'palma', rN: -14, bL: [26, 70], mL: 'aberta', vira: -.45, olhar: [-1.1, .3], olho: 1.25, sob: 16, sobY: .9, boca: 'dentes', suor: 1, cab: -7, pN: [-70, 0, 0], pL: [56, 0, 0]})};
  const ivo: AtorP = {id: 'ivo', t, em: [-.02, 0, 2.45], cam: c, sol: 1, brilho: .8, luz: LUZ.claro, pose: pose({vira: 1, frenteL: true, sob: -18, boca: 'dentes', olhar: [.9, -.2], mL: 'punho', mN: 'punho', bL: [104, 44], lean: 4, hy: 50, pN: [-130, 0, 0], pL: [90, 0, 0], bN: [-30, 50], escudo: -8, saia: -30})};
  const q = ancora(nilo), i = ancora(ivo), m = q.px(add(q.e.mN, dir(q.e.aN, 26))); const ct = [i.maoL[0] + 60, i.maoL[1] - 120]; const L = juntas(c, -2.4, 2.4, .7, 5.2);
  const olhos = [[.28, 1.72], [.75, 2.58], [-.82, 3.44], [1.25, 3.44], [-.8, 1.72], [.95, 1.72]].map(([x, z]) => projeta(c, [x, 0, z]));
  return <AbsoluteFill><Palco fundo="luta" t={t} u={0} mov={{zoom: [1.24, 1.24], foco: [400, 960], pan: [[0, -200], [0, -200]]}} corPoeira="#ffd9a0" limpo frente={<g>
      <text x={540} y={440} textAnchor="middle" fontFamily={COND} fontWeight={800} fontSize={182} fill="#fff" stroke="#0a0608" strokeWidth={30} strokeLinejoin="round" style={{paintOrder: 'stroke', filter: 'drop-shadow(0 12px 4px rgba(0,0,0,.65))'}} xmlSpace="preserve">SÓ <tspan fill="#ff4a3c">4</tspan> DE VIDA</text>
      <g transform="translate(540 1755)"><rect x={-150} y={-52} width={300} height={100} rx={24} fill="#0b0912" opacity={.9} stroke={OURO} strokeWidth={5} /><g transform="translate(-84 -4)"><Simbolo k={.2} uid="cp" /></g><text x={44} y={26} textAnchor="middle" fontFamily={COND} fontWeight={800} fontSize={76} fill="#fff">{C.capa.selo}</text></g></g>}
    sobreFundo={<g>{L.map((l, k) => { const D = 'M' + l.map(p => p.map(n2).join(' ')).join('L'); return <g key={k}><path d={D} stroke="#7a2bff" strokeWidth={50} opacity={.25} style={{mixBlendMode: 'screen'}} fill="none" /><path d={D} stroke="#120818" strokeWidth={20} fill="none" /><path d={D} stroke="#7d35e6" strokeWidth={9} fill="none" opacity={.8} /></g>; })}{olhos.map((o, k) => <g key={k} transform={`translate(${n2(o.x)} ${n2(o.y)})`}><ellipse rx={190} ry={80} fill="url(#gVioleta)" style={{mixBlendMode: 'screen'}} /><path d="M-96 0L-52 -15H52L96 0L52 15H-52Z" fill="#0b0512" />{[-30, 30].map(x => <g key={x}><circle cx={x} r={44} fill="url(#gVioleta)" /><ellipse cx={x} rx={15} ry={11} fill="#fbf4ff" /></g>)}</g>)}</g>}>
    <Ator {...ivo} /><g transform={`translate(${ct[0] + 250} ${ct[1] - 330}) rotate(37) scale(1.5)`}><Espada comp={270} /></g><Faiscas x={ct[0]} y={ct[1]} t={.05} t0={0} n={40} k={.85} /><Faiscas x={ct[0]} y={ct[1]} t={.2} t0={0} n={46} k={1.2} />
    <Ator {...nilo} /><circle cx={m[0]} cy={m[1]} r={260} fill="url(#gVioleta)" opacity={.6} style={{mixBlendMode: 'screen'}} />
    <Vida em={[q.topo[0] + 10, q.topo[1] - 56]} vida={C.vida.depois} w={380} k={1.25} /></Palco></AbsoluteFill>; };
export const Avatar: React.FC = () => <AbsoluteFill><svg viewBox="0 0 1080 1080"><defs><radialGradient id="av" cx=".5" cy=".5" r=".72"><stop offset="0" stopColor="#3a2470" /><stop offset=".55" stopColor="#1a1236" /><stop offset="1" stopColor="#0a0716" /></radialGradient></defs><rect width={1080} height={1080} fill="url(#av)" /><g transform="translate(536 548)"><Simbolo k={2.15} uid="a" simples /></g></svg></AbsoluteFill>;
