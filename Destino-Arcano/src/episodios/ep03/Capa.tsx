// Capa do EP03: o Nilo rindo no meio de doze espadas e, atrás dele, a Lia sentindo.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import C from './config.json';
import {Ator, Palco, ancora} from '../../mundo';
import {TELA} from '../../plano';
import {pose} from '../../rig/base';
import {Brasas} from '../../fx/fogueira';
import {OURO, Vida} from '../../ui/Ui';
import {Simbolo} from '../../ui/Simbolo';
import {COND, carregaFontes} from '../../ui/fontes';
import {Casca, DOURADA, DefsDor, EspadaEm, FRIA, Raios, lia, nilo} from './base';
carregaFontes();
export const Capa: React.FC = () => { const t = 2.2;
  const n = nilo(t, pose({vira: .1, olhar: [0, 0], aperta: 1, olho: .3, sob: -6, sobY: .7, boca: 'riso', cab: -6, lean: -3, bN: [-54, -104], mN: 'aberta', bL: [54, 104], mL: 'aberta'}), -.17, 2.0, -.12, {luz: DOURADA}); const q = ancora(n);
  const l = lia(t, pose({vira: -.2, olhar: [-.5, -.1], olho: 1.1, sob: 30, sobY: .9, boca: 'dentes', choro: 1, lean: 12, cab: 5, bN: [30, 100], mN: 'plana', bL: [20, 30]}), .33, 2.55, -.16, {luz: {...FRIA, amb: [1.0, .66, .70]}}); const ql = ancora(l);
  return <AbsoluteFill><Palco fundo="patioclosefim" t={t} u={0} mov={{zoom: [1.05, 1.05], foco: [540, 960]}} limpo tochas={false} tom="#ff8a1e" tomOp={.18} escuro={.10} frente={<g>
      <g textAnchor="middle" fontFamily={COND} fontWeight={800} stroke="#0a0608" strokeLinejoin="round" style={{paintOrder: 'stroke', filter: 'drop-shadow(0 12px 4px rgba(0,0,0,.65))'}}><text x={540} y={392} fontSize={250} fill="#fff" strokeWidth={40}>NEM</text><text x={540} y={622} fontSize={262} fill="#ffc93c" strokeWidth={40}>DOEU</text></g>
      <g transform="translate(540 1755)"><rect x={-150} y={-52} width={300} height={100} rx={24} fill="#0b0912" opacity={.9} stroke={OURO} strokeWidth={5} /><g transform="translate(-84 -4)"><Simbolo k={.2} uid="cp" /></g><text x={44} y={26} textAnchor="middle" fontFamily={COND} fontWeight={800} fontSize={76} fill="#fff">{C.capa.selo}</text></g></g>}>
    <DefsDor /><Raios x={430} y={1080} R={1300} t={t} op={.5} /><circle cx={ql.peito[0]} cy={ql.peito[1]} r={420} fill="url(#dorVerm)" opacity={.8} style={TELA} /><Ator {...l} /><Vida em={[925, ql.topo[1] - 44]} vida={1} max={100} w={250} k={1.05} /><Casca x={q.peito[0]} y={q.peito[1] - 60} rx={330} ry={470} t={t} golpes={[t - .06]} /><Ator {...n} />{[[-168, 105, 900], [-142, 150, 760], [-108, 285, 690], [-66, 560, 730], [172, 110, 1130], [148, 165, 1390], [122, 270, 1560], [62, 560, 1570]].map(([g, x, y], i) => <EspadaEm key={i} c={[x, y]} g={g} fora={6} k={1.15} />)}<Brasas t={t} n={30} /></Palco></AbsoluteFill>; };
