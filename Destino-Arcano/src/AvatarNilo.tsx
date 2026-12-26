// Foto de perfil com o Nilo. Tudo que importa cabe no círculo de recorte das redes.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Boneco, DefsRig} from './rig/Boneco';
import {pose} from './rig/base';
import {ELENCO} from './personagens/elenco';
import {DefsFx} from './fx/efeitos';
import {D20Tela, comFace, gira, mul} from './pecas/D20';
import {Vortice} from './pecas/Vortice';
import {carregaFontes} from './ui/fontes';
carregaFontes();
const K = 2.42, P = pose({vira: .42, olhar: [.35, -.05], olho: 1.02, sob: -9, sobY: .25, boca: 'canto', cab: -3, lean: 2, bN: [-14, 10], bL: [20, 14]});
export const AvatarNilo: React.FC = () => <AbsoluteFill style={{background: '#0a0716'}}><svg width={1080} height={1080} viewBox="0 0 1080 1080"><DefsFx /><DefsRig id="av" k={K * .8} luz={{amb: [1.06, .98, .98], rim: '#c79bff', sombra: .34, forca: 1, lado: 1}} /><defs><radialGradient id="avv" cx=".5" cy=".46" r=".62"><stop offset=".55" stopColor="#0a0420" stopOpacity="0" /><stop offset="1" stopColor="#0a0420" stopOpacity=".9" /></radialGradient></defs>
  <Vortice x={520} y={430} R={1000} t={.62} miolo={1.5} /><circle cx={520} cy={430} r={560} fill="url(#gVioleta)" opacity={.55} style={{mixBlendMode: 'screen'}} /><rect width={1080} height={1080} fill="url(#avv)" />
  <g filter="url(#av)"><Boneco f={ELENCO.nilo} p={P} t={.4} x={478} y={704 + 740 * K} k={K} sombra={0} /></g>
  <D20Tela x={800} y={800} R={142} rot={mul(gira([0, 0, 1], 10), comFace(20, [0, 0, -1], [0, 1, 0]))} brilho={.85} aceso={1} linha={7} /></svg></AbsoluteFill>;
