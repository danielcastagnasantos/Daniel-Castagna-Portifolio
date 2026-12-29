// Capa do EP03: o rosto do Nilo com o sorriso do rei, a coroa na mão dele e o Nilo de verdade atrás.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import C from './config.json';
import {Ator, Palco} from '../../mundo';
import {TELA} from '../../plano';
import {pose} from '../../rig/base';
import {Brasas} from '../../fx/fogueira';
import {OURO} from '../../ui/Ui';
import {Simbolo} from '../../ui/Simbolo';
import {COND, carregaFontes} from '../../ui/fontes';
import {Quem, Raios, acima, eu, vilao} from './base';
carregaFontes();
export const Capa: React.FC = () => { const t = 2.2;
  const v = vilao(t, pose({vira: .1, olhar: [0, 0], olho: .92, sob: -26, sobY: -.3, boca: 'riso', cab: 6, lean: 3, bN: [30, 60], bL: [14, 40]}), -.17, 1.55, -.30);
  const r = eu(t, pose({vira: .2, olhar: [.7, .2], olho: 1.4, sob: 26, sobY: 1, boca: 'grito', suor: 1, cab: -6, bN: [-60, -90], mN: 'aberta', bL: [60, 90], mL: 'aberta'}), .34, 2.55, -.42);
  return <AbsoluteFill><Palco fundo="patioclosefim" t={t} u={0} mov={{zoom: [1.05, 1.05], foco: [540, 960]}} limpo tochas={false} tom="#7a2bff" tomOp={.26} escuro={.10} frente={<g>
      <g textAnchor="middle" fontFamily={COND} fontWeight={800} stroke="#0a0608" strokeLinejoin="round" style={{paintOrder: 'stroke', filter: 'drop-shadow(0 12px 4px rgba(0,0,0,.65))'}}><text x={540} y={390} fontSize={186} fill="#fff" strokeWidth={36}>ELE ROUBOU</text><text x={540} y={582} fontSize={194} fill="#ffc93c" strokeWidth={36}>MEU CORPO</text></g>
      <g transform="translate(540 1755)"><rect x={-150} y={-52} width={300} height={100} rx={24} fill="#0b0912" opacity={.9} stroke={OURO} strokeWidth={5} /><g transform="translate(-84 -4)"><Simbolo k={.2} uid="cp" /></g><text x={44} y={26} textAnchor="middle" fontFamily={COND} fontWeight={800} fontSize={76} fill="#fff">{C.capa.selo}</text></g></g>}>
    <Raios x={430} y={1050} R={1300} t={t} op={.4} cor="#9a5cff" /><Ator {...r} /><circle cx={400} cy={1060} r={640} fill="url(#gVioleta)" opacity={.6} style={TELA} /><Ator {...v} /><Quem em={acima(r, 10)} quem="eu" t={t} k={.95} /><Brasas t={t} n={30} /></Palco></AbsoluteFill>; };
