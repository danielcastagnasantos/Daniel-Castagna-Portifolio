// Capa do EP04: o Nilo chorando de coroa, preso na corrente, e a Lia no sol sem saber quem ele é.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import C from './config.json';
import {Ator, Fundo, Palco, ancora} from '../../mundo';
import {TELA} from '../../plano';
import {pose} from '../../rig/base';
import {OURO} from '../../ui/Ui';
import {Simbolo} from '../../ui/Simbolo';
import {COND, carregaFontes} from '../../ui/fontes';
import {ComCoroa, DENTRO, Duvida, Presas, SOL, noTopo, perto} from './base';
carregaFontes();
export const Capa: React.FC = () => { const t = 2.2, X = 560;
  const n = perto('nilo', t, pose({vira: .35, olhar: [.7, 0], olho: 1.05, sob: 34, sobY: 1, boca: 'triste', choro: 1, cab: 4, lean: 3, bN: [10, 26], bL: [40, 104], mL: 'palma'}), -.24, 1.86, -.24, {luz: {...DENTRO, amb: [.90, .80, 1.0], rim: '#ffd68a', forca: 1.4}});
  const l = perto('lia', t, pose({vira: .45, olhar: [.7, 0], olho: 1.1, sob: 16, sobY: .8, boca: 'neutra', cab: 8, bN: [10, 24], bL: [14, 24]}), .36, 2.25, -.17, {espelha: true, luz: SOL}); const q = ancora(l), no = noTopo(n);
  return <AbsoluteFill><Palco fundo="foraclose" t={t} u={0} mov={{zoom: [1.04, 1.04], foco: [540, 960]}} limpo tochas={false} sobreFundo={<g><defs><clipPath id="metade"><path d={`M-100 -100H${X + 30}L${X - 30} 2020H-100Z`} /></clipPath></defs><g clipPath="url(#metade)"><Fundo nome="patioclosefim" /><rect x={-100} y={-100} width={1300} height={2200} fill="#150c34" opacity={.5} /></g></g>} frente={<g>
      <g textAnchor="middle" fontFamily={COND} fontWeight={800} stroke="#0a0608" strokeLinejoin="round" style={{paintOrder: 'stroke', filter: 'drop-shadow(0 12px 4px rgba(0,0,0,.65))'}}><text x={540} y={372} fontSize={210} fill="#fff" strokeWidth={40}>ELA ME</text><text x={540} y={588} fontSize={232} fill="#ffc93c" strokeWidth={40}>ESQUECEU</text></g>
      <g transform="translate(540 1755)"><rect x={-150} y={-52} width={300} height={100} rx={24} fill="#0b0912" opacity={.9} stroke={OURO} strokeWidth={5} /><g transform="translate(-84 -4)"><Simbolo k={.2} uid="cp" /></g><text x={44} y={26} textAnchor="middle" fontFamily={COND} fontWeight={800} fontSize={76} fill="#fff">{C.capa.selo}</text></g></g>}>
    <path d={`M${X + 30} -100L${X - 30} 2020`} stroke="#ffd877" strokeWidth={70} opacity={.25} style={TELA} /><path d={`M${X + 30} -100L${X - 30} 2020`} stroke="#fff3c8" strokeWidth={8} opacity={.9} style={TELA} /><circle cx={q.peito[0]} cy={q.peito[1] - 220} r={520} fill="url(#brilhoOuro)" opacity={.4} style={TELA} /><Ator {...l} /><Presas de={no} para={[[-60, 1500], [-40, 1900]]} t={t} u={1} tens={.6} k={1} /><ComCoroa a={n} t={t} brilho={.3} /><Duvida x={q.topo[0] + 40} y={q.topo[1] - 24} u={1} t={t} f={190} /></Palco></AbsoluteFill>; };
