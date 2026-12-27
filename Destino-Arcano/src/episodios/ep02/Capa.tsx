import React from 'react';
import {AbsoluteFill} from 'remotion';
import C from './config.json';
import {AtorP, Ator, LUZ, Palco, ancora} from '../../mundo';
import {PERTO, TELA, ator} from '../../plano';
import {V, add, pose, rot} from '../../rig/base';
import {dir} from '../../rig/Boneco';
import {Desfaz} from '../../fx/memoria';
import {OURO} from '../../ui/Ui';
import {Simbolo} from '../../ui/Simbolo';
import {COND, carregaFontes} from '../../ui/fontes';
carregaFontes();
const palma = (a: AtorP): V => { const q = ancora(a); return q.px(add(q.e.mN, dir(q.e.aN, 26))); };
export const Capa: React.FC = () => { const t = 2.2;
  const ivo = ator('ivo', t, pose({vira: -.12, olhar: [0, 0], olho: 1.02, sob: 3, sobY: .3, boca: 'neutra', cab: 4, bN: [2, 14], bL: [6, 14]}), [.355, -.255, 2.62], '', {cam: PERTO, espelha: true, luz: {amb: [.90, .90, 1.0], rim: '#c79bff', sombra: .5, forca: 1.1, lado: -1}, extra: {semEscudo: 1}});
  const lia = ator('lia', t, pose({vira: .3, olhar: [.3, 0], olho: 1.0, sob: 16, sobY: .7, boca: 'triste', cab: -4, bN: [4, 14], bL: [10, 20]}), [-.385, -.14, 2.66], '', {cam: PERTO, luz: {...LUZ.claro, rim: '#ffd9a0'}});
  const nilo = ator('nilo', t, pose({vira: .1, olhar: [0, 0], olho: 1.3, sob: 20, sobY: 1, boca: 'dentes', suor: 1, cab: -3, bN: [-30, -128], mN: 'palma', rN: -12, bL: [26, 120], mL: 'aberta'}), [-.01, -.215, 2.36], '', {cam: PERTO, marca: 1, luz: {...LUZ.violeta, amb: [.98, .88, .92], rim: '#c08bff', lado: -1}});
  const m = palma(nilo), q = ancora(ivo), tp = q.px(add(q.e.cab, rot([-10, -170], q.e.angCab))); const nome = (x: number, s: string, cor: string) => <g transform={`translate(${x} 1590)`}><rect x={-150} y={-62} width={300} height={104} rx={22} fill="#0b0912" opacity={.9} stroke={cor} strokeWidth={6} /><text y={20} textAnchor="middle" fontFamily={COND} fontWeight={800} fontSize={78} fill="#fff">{s}</text></g>;
  return <AbsoluteFill><Palco fundo="tunelfundo" t={t} u={0} mov={{zoom: [1.12, 1.12], foco: [540, 960]}} corPoeira="#c9a0ff" escuro={.12} tom="#7a2bff" tomOp={.28} limpo frente={<g>
      <text x={540} y={424} textAnchor="middle" fontFamily={COND} fontWeight={800} fontSize={236} fill="#fff" stroke="#0a0608" strokeWidth={36} strokeLinejoin="round" style={{paintOrder: 'stroke', filter: 'drop-shadow(0 12px 4px rgba(0,0,0,.65))'}}><tspan x={540}>QUEM É</tspan><tspan x={540} dy={214} fill="#ffc93c">LIA?</tspan></text>
      {nome(210, '???', '#b98aff')}{nome(870, 'IVO', '#6aa8ff')}
      <g transform="translate(540 1755)"><rect x={-150} y={-52} width={300} height={100} rx={24} fill="#0b0912" opacity={.9} stroke={OURO} strokeWidth={5} /><g transform="translate(-84 -4)"><Simbolo k={.2} uid="cp" /></g><text x={44} y={26} textAnchor="middle" fontFamily={COND} fontWeight={800} fontSize={76} fill="#fff">{C.capa.selo}</text></g></g>}>
    <Desfaz a={lia} some={.475} rosto t={t} vento={[230, -340]} uid="cd" /><Ator {...ivo} />{[0, 1, 2, 3, 4, 5, 6, 7].map(i => { const v = (i + .5) / 8; return <circle key={i} cx={tp[0] - 26 - v * 60 + Math.sin(i * 2.3) * 30} cy={tp[1] - 40 - v * 190} r={11 - 8 * v} fill={i % 2 ? '#c79bff' : '#fff'} style={TELA} />; })}<Ator {...nilo} /><circle cx={m[0]} cy={m[1]} r={250} fill="url(#gVioleta)" opacity={.65} style={TELA} /></Palco></AbsoluteFill>; };
