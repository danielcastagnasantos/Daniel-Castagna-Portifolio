import React from 'react';
import { AbsoluteFill } from 'remotion';
import { Personagem } from './characters/Personagem';
import { Crianca, DANCARINOS, Delegado, Guarda, Leleco, macarena, Motoboy, Padeiro, Piloto, Velhinha } from './episodes/EP16/cenas/comum';
import { Bicicleta, CartazLua, Helicoptero, Moto, Pa, PaoQueijo, Saco, ViaturaFrente, ViaturaLado } from './props/Procurado';
/** Folha de modelos do EP16: elenco, veículos e os 16 passos da coreografia. */
export const FolhaEP16: React.FC = () => <AbsoluteFill style={{ background: '#8FA6EE' }}><svg viewBox="0 0 1920 1900" width={1920} height={1900}>
  <Leleco T={1} mudo x={120} y={540} s={0.62} semPisca expr="calma" /><Guarda T={1} mega mudo x={360} y={540} s={0.62} semPisca expr="furia" /><Padeiro T={1} x={600} y={540} s={0.62} semPisca expr="medo" /><Velhinha T={1} x={800} y={540} s={0.62} semPisca expr="feliz" /><Motoboy T={1} x={990} y={540} s={0.62} semPisca expr="feliz" /><Crianca T={1} x={1160} y={540} s={0.62} semPisca expr="radiante" /><Delegado T={1} x={1370} y={540} s={0.62} semPisca expr="desconfianca" /><CartazLua id="cf" x={1700} y={300} s={0.58} />
  <ViaturaFrente x={200} y={840} s={0.6} k={1} /><ViaturaLado x={640} y={840} s={0.6} /><Helicoptero id="hf" t={1} x={1130} y={740} s={0.62} dentro={<Piloto T={1} x={120} y={330} s={0.5} semPisca expr="foco" />} /><Bicicleta x={1480} y={850} s={0.62} /><Moto x={1740} y={1000} s={0.5} /><PaoQueijo x={1400} y={960} /><Saco x={1540} y={1030} s={0.5} luz={1} /><Pa x={1240} y={1030} s={0.5} />
  {Array.from({ length: 16 }, (_, k) => { const g = k % 2 ? DANCARINOS.leleco : k % 4 ? DANCARINOS.guarda : DANCARINOS.motoboy; return <Personagem key={k} {...g} t={1} x={120 + (k % 8) * 240} y={k < 8 ? 1420 : 1860} s={0.56} semPisca expr="foco" p={macarena(k + (k === 15 ? 0.35 : 0.2), g.d)} />; })}
</svg></AbsoluteFill>;
