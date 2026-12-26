import React from 'react';
import {AbsoluteFill} from 'remotion';
import C from './config.json';
import {camera} from '../../cenarios/camera';
import {Ator, AtorP, LUZ, Palco, ancora} from '../../mundo';
import {add, n2, pose} from '../../rig/base';
import {dir} from '../../rig/Boneco';
import {Vida, OURO} from '../../ui/Ui';
import {Simbolo} from '../../ui/Simbolo';
import {COND, carregaFontes} from '../../ui/fontes';
import {juntas} from './PlanosCastelo';
carregaFontes();
export const Capa: React.FC = () => { const c = camera('luta'), t = 2.2;
  const nilo: AtorP = {id: 'nilo', t, em: [-.27, 0, 1.5], cam: c, marca: 1, luz: {...LUZ.claro, rim: '#c08bff', lado: -1}, pose: pose({bN: [-26, -132], mN: 'palma', rN: -12, bL: [22, 128], mL: 'aberta', vira: .12, olhar: [0, 0], olho: 1.25, sob: 16, sobY: .9, boca: 'dentes', suor: 1, cab: -3})};
  const ivo: AtorP = {id: 'ivo', t, em: [.40, 0, 2.05], cam: c, sol: 1, brilho: .8, luz: {...LUZ.violeta, lado: -1}, pose: pose({vira: -.35, frenteL: true, sob: 14, sobY: .7, olho: 1.2, boca: 'grito', olhar: [-.6, 0], mL: 'punho', bL: [44, 50], bN: [40, 96], mN: 'aberta', escudo: 0})};
  const lia: AtorP = {id: 'lia', t, em: [-.66, 0, 2.05], cam: c, luz: {...LUZ.passagem, lado: -1}, pose: pose({vira: .4, sob: 14, sobY: .7, olho: 1.2, boca: 'grito', olhar: [.6, 0], bN: [24, 60], bL: [104, 30], mL: 'aberta', mN: 'punho'})};
  const q = ancora(nilo), m = q.px(add(q.e.mN, dir(q.e.aN, 26))); const L = juntas(c, -2.4, 2.4, .7, 5.2); const nome = (x: number, s: string, cor: string) => <g transform={`translate(${x} 1590)`}><rect x={-150} y={-62} width={300} height={104} rx={22} fill="#0b0912" opacity={.9} stroke={cor} strokeWidth={6} /><text y={20} textAnchor="middle" fontFamily={COND} fontWeight={800} fontSize={78} fill="#fff">{s}</text></g>;
  return <AbsoluteFill><Palco fundo="luta" t={t} u={0} mov={{zoom: [1.34, 1.34], foco: [540, 960], pan: [[0, -60], [0, -60]]}} corPoeira="#ffd9a0" escuro={.12} limpo frente={<g>
      <text x={540} y={424} textAnchor="middle" fontFamily={COND} fontWeight={800} fontSize={212} fill="#fff" stroke="#0a0608" strokeWidth={34} strokeLinejoin="round" style={{paintOrder: 'stroke', filter: 'drop-shadow(0 12px 4px rgba(0,0,0,.65))'}}><tspan x={540}>AMIGO</tspan><tspan x={540} dy={196} fill="#ffc93c">OU IRMÃ?</tspan></text>
      {nome(210, 'LIA', '#ff8a3c')}{nome(870, 'IVO', '#6aa8ff')}
      <g transform="translate(540 1755)"><rect x={-150} y={-52} width={300} height={100} rx={24} fill="#0b0912" opacity={.9} stroke={OURO} strokeWidth={5} /><g transform="translate(-84 -4)"><Simbolo k={.2} uid="cp" /></g><text x={44} y={26} textAnchor="middle" fontFamily={COND} fontWeight={800} fontSize={76} fill="#fff">{C.capa.selo}</text></g></g>}
    sobreFundo={<g>{L.map((l, k) => { const D = 'M' + l.map(p => p.map(n2).join(' ')).join('L'); return <g key={k}><path d={D} stroke="#7a2bff" strokeWidth={50} opacity={.25} style={{mixBlendMode: 'screen'}} fill="none" /><path d={D} stroke="#120818" strokeWidth={20} fill="none" /><path d={D} stroke="#7d35e6" strokeWidth={9} fill="none" opacity={.8} /></g>; })}</g>}>
    <Ator {...lia} /><Ator {...ivo} /><Ator {...nilo} /><circle cx={m[0]} cy={m[1]} r={240} fill="url(#gVioleta)" opacity={.6} style={{mixBlendMode: 'screen'}} />
    <Vida em={[q.topo[0], q.topo[1] - 34]} vida={C.vida.depois} w={330} k={1.1} /></Palco></AbsoluteFill>; };
export const Avatar: React.FC = () => <AbsoluteFill><svg viewBox="0 0 1080 1080"><defs><radialGradient id="av" cx=".5" cy=".5" r=".72"><stop offset="0" stopColor="#3a2470" /><stop offset=".55" stopColor="#1a1236" /><stop offset="1" stopColor="#0a0716" /></radialGradient></defs><rect width={1080} height={1080} fill="url(#av)" /><g transform="translate(536 548)"><Simbolo k={2.15} uid="a" simples /></g></svg></AbsoluteFill>;
