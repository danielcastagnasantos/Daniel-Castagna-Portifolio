// Capa do EP02: um minuto, uma fogueira e a pior arma do mundo.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import C from './config.json';
import {Ator, LUZ, Palco, ancora} from '../../mundo';
import {PERTO, TELA, ator} from '../../plano';
import {pose} from '../../rig/base';
import {Pedrinha} from '../../pecas/Pedrinha';
import {Brasas, Fogueira} from '../../fx/fogueira';
import {OURO, Relogio} from '../../ui/Ui';
import {Simbolo} from '../../ui/Simbolo';
import {COND, carregaFontes} from '../../ui/fontes';
import {AMARRADA, Raios, palma} from './base';
carregaFontes();
export const Capa: React.FC = () => { const t = 2.2, c = 'patiofogo';
  const lia = ator('lia', t, pose({...AMARRADA, vira: -.3, olhar: [-.8, .7], boca: 'grito', sob: 20, sobY: 1, olho: 1.3, cab: 6, lean: 2, saia: 10}), [0, .735, 4.12], c, {luz: {amb: [1.1, .86, .68], rim: '#ffb43a', sombra: .42, forca: 1.15}, extra: {cordas: 1}, sombra: 0});
  const nilo = ator('nilo', t, pose({vira: .1, olhar: [0, 0], olho: 1.12, sob: -22, sobY: -.2, boca: 'dentes', suor: 1, cab: -4, lean: -2, bN: [-14, -112], mN: 'punho', bL: [10, 26]}), [-.185, -.33, 1.95], '', {cam: PERTO, espelha: true, luz: {amb: [1.0, .90, .92], rim: '#ffb43a', sombra: .46, forca: 1.3, lado: -1}}); const m = palma(nilo, 26), q = ancora(nilo);
  return <AbsoluteFill><Palco fundo={c} t={t} u={0} mov={{zoom: [1, 1]}} limpo tochas={false} escuro={.06} sobreFundo={<g transform="translate(0 -505) scale(1.45)"><Palco2 lia={lia} t={t} /></g>} frente={<g>
      <g textAnchor="middle" fontFamily={COND} fontWeight={800} stroke="#0a0608" strokeLinejoin="round" style={{paintOrder: 'stroke', filter: 'drop-shadow(0 12px 4px rgba(0,0,0,.65))'}}><text x={540} y={432} fontSize={232} fill="#fff" strokeWidth={36}>1 MINUTO</text><text x={540} y={706} fontSize={218} fill="#ffc93c" strokeWidth={36}>PEDRINHA</text><g transform="translate(540 494) rotate(-4)"><rect x={-118} y={-44} width={236} height={82} rx={20} fill="#0b0912" stroke={OURO} strokeWidth={6} /><text y={25} fontSize={74} fill="#fff" stroke="none">E UMA</text></g></g>
      <Relogio s={3} t={t} x={262} y={850} k={1.08} />
      <g transform="translate(540 1755)"><rect x={-150} y={-52} width={300} height={100} rx={24} fill="#0b0912" opacity={.9} stroke={OURO} strokeWidth={5} /><g transform="translate(-84 -4)"><Simbolo k={.2} uid="cp" /></g><text x={44} y={26} textAnchor="middle" fontFamily={COND} fontWeight={800} fontSize={76} fill="#fff">{C.capa.selo}</text></g></g>}>
    <Raios x={m[0]} y={m[1]} R={520} t={t} op={.5} /><Ator {...nilo} /><circle cx={m[0]} cy={m[1]} r={210} fill="url(#brilhoOuro)" opacity={.85} style={TELA} /><Pedrinha x={m[0]} y={m[1] - 40} r={84} t={t} brilho={1} /><Brasas t={t} n={40} /></Palco></AbsoluteFill>; };
const Palco2: React.FC<{lia: ReturnType<typeof ator>; t: number}> = ({lia, t}) => <><Fogueira x={540} y={1500} l={640} h={560} t={t} camada="tras" /><Ator {...lia} /><Fogueira x={540} y={1506} l={660} h={430} t={t} camada="frente" /></>;
