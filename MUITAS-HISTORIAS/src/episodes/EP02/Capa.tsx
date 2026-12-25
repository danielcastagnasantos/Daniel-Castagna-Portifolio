import React from 'react';
import { AbsoluteFill } from 'remotion';
import { Camada, Palco } from '../../camera/Camera';
import { Orelha } from '../../characters/Orelha';
import { Personagem } from '../../characters/Personagem';
import { GARCOM, GARCOM2, LEO } from '../../config/personagens';
import { COR } from '../../config/tema';
import { Foco, Raios, Vinheta } from '../../effects/Efeitos';
import { Salao } from '../../environments/Churrascaria';
import { Costela, Picanha, Prato } from '../../props/Comida';

/** Capa 1080×1920. O essencial fica dentro do recorte 3:4 da grade do perfil (y 240 a 1680). */
export const CapaEP02: React.FC = () => {
  const t = 1.02; const S = (n: number) => ({ stroke: COR.linha, strokeWidth: n, strokeLinejoin: 'round' as const, paintOrder: 'stroke' as const });
  return (
    <AbsoluteFill>
      <Palco t={0} cam={{ x: 540, y: 960, z: 1 }}>
        <Camada><Salao t={t} grelhas={[540]} /><g opacity={0.5}><Raios t={t} c1="#FFB52E00" c2="#FFE08A" cx={540} cy={1180} n={22} vel={0} /></g></Camada>
        <Camada>
          <Personagem d={GARCOM} t={t} x={170} y={1500} s={0.82} rot={-5} semPisca vira={0.4} olhar={[0.7, 0.6]} expr="desespero" p={{ maoE: [-150, -190], maoD: [130, -170], cotE: 0.7, cotD: -0.7, formaE: 'aberta', formaD: 'aberta', rotE: -90, rotD: -90 }} />
          <Personagem d={GARCOM2} t={t} x={930} y={1500} s={0.82} rot={5} semPisca vira={-0.4} olhar={[-0.7, 0.6]} expr="susto" p={{ maoE: [-130, -170], maoD: [150, -190], cotE: -0.7, cotD: 0.7, formaE: 'aberta', formaD: 'aberta', rotE: -90, rotD: -90 }} />
          <Personagem d={LEO} t={t} x={540} y={1430} s={0.9} semPisca expr="desespero" olhar={[0, 0.35]} p={{ maoE: [-150, -46], maoD: [150, -46], cotE: -1, cotD: -1, formaE: 'aberta', formaD: 'aberta', naFrente: true }} />
          <Foco x={540} y={1400} r={520} cor="#FFF3B8" o={0.9} />
          <g transform="translate(300 770) rotate(-24)"><Prato s={0.9} com="nada" /></g><Picanha x={792} y={780} rot={30} s={0.72} />
          <Orelha t={t} x={540} y={1965} s={1.72} semPisca expr="sapeca" olhar={[0, 0]} cabRot={-4} item={<Costela s={1.12} rot={184} />} />
        </Camada>
        <Vinheta o={0.34} />
        <g transform="translate(0 20)" fontFamily="Poppins" fontWeight={900} textAnchor="middle">
          <g transform="rotate(-3 540 400)"><text x={540} y={352} fontSize={118} fill="#fff" {...S(38)}>MEU CACHORRO</text><text x={540} y={494} fontSize={150} fill={COR.amareloForte} {...S(44)}>ASSALTOU</text></g>
          <g transform="translate(540 606) rotate(-3)"><rect x={-486} y={-72} width={988} height={158} rx={36} fill={COR.roxo} stroke={COR.linha} strokeWidth={12} /><rect x={-496} y={-84} width={988} height={158} rx={36} fill="#F0483E" stroke={COR.linha} strokeWidth={12} /><text x={-2} y={29} fontSize={83} fill="#fff" {...S(22)}>UMA CHURRASCARIA!</text></g>
        </g>
      </Palco>
    </AbsoluteFill>
  );
};
