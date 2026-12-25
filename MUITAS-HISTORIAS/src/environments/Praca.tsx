import React from 'react';
import { Camada } from '../camera/Camera';
import { COR } from '../config/tema';
import { Arvore, Banco, Pipoca, Poste } from '../props/Objetos';
import { Bandeirinhas, Calcadao, Ceu, Morros, Predios } from './Cidade';

/** Praça central, o palco principal da cidade. k = quanto o céu já escureceu. */
export const Praca: React.FC<{ t: number; k?: number; desf?: number; moveis?: boolean; seed?: number; arvores?: boolean; bandeiras?: boolean }> = ({ t, k = 0, desf = 0, moveis = true, seed = 3, arvores = true, bandeiras = true }) => (
  <>
    <Camada prof={0.12} desf={desf}><Ceu t={t} k={k} /></Camada>
    <Camada prof={0.3} desf={desf}><Morros y={1010} c1={k > 0.5 ? '#6B4AA0' : '#A6DCC8'} c2={k > 0.5 ? '#553788' : '#86CBAE'} /></Camada>
    <Camada prof={0.5} desf={desf}><Predios seed={seed + 8} y={1060} n={11} w={190} hMin={360} hMax={640} x0={-460} /><rect x={-900} y={1000} width={2900} height={160} fill="#7F78A0" /><rect x={-900} y={300} width={2900} height={860} fill={k > 0.4 ? '#5E2FA0' : '#CDEBFA'} opacity={k > 0.4 ? 0.42 : 0.4} /></Camada>
    <Camada prof={0.74} desf={desf * 0.8}><rect x={-900} y={1080} width={2900} height={900} fill="#B9A79C" /><Predios seed={seed} y={1120} n={9} w={250} hMin={430} hMax={660} lojas x0={-560} />{k > 0.05 && <rect x={-900} y={300} width={2900} height={900} fill="#3A1A7A" opacity={k * 0.3} />}</Camada>
    <Camada prof={0.9} desf={desf * 0.7}>
      <Calcadao y={1130} />
      {bandeiras && <Bandeirinhas y={560} t={t} />}
      <Poste x={150} y={1180} s={0.8} aceso={k > 0.5} /><Poste x={930} y={1180} s={0.8} aceso={k > 0.5} />
      {arvores && <><Arvore x={-40} y={1220} s={1.05} t={t} cor="#F7C531" /><Arvore x={1090} y={1225} s={1.1} t={t} cor="#E77BC0" seed={3} /></>}
      {moveis && <><Banco x={300} y={1230} s={0.72} /><Pipoca x={790} y={1232} s={0.72} /></>}
    </Camada>
    {k > 0.02 && <Camada prof={0}><rect x={-800} y={-60} width={2700} height={2040} fill={COR.noite} opacity={k * 0.2} /></Camada>}
  </>
);
