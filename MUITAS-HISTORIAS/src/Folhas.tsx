import React from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import { Personagem, poseAndar, PropsPers } from './characters/Personagem';
import { Cachorro } from './characters/Cachorro';
import * as P from './config/personagens';
import { EXPR, NomeExpr } from './config/expressoes';
import { caminhada } from './animations/anim';

const Txt = ({ x, y, c }: { x: number; y: number; c: string }) => <text x={x} y={y} textAnchor="middle" fontFamily="Poppins" fontWeight={700} fontSize={24} fill="#2A2044">{c}</text>;
/** Folha de expressões do protagonista */
export const FolhaExpressoes: React.FC = () => {
  const t = useCurrentFrame() / 60 + 0.7;
  const ns = Object.keys(EXPR) as NomeExpr[];
  return <AbsoluteFill style={{ background: '#EDE7FF' }}><svg viewBox="0 0 1920 1480">{ns.map((n, i) => { const x = 170 + (i % 7) * 262, y = 440 + Math.floor(i / 7) * 470; return <g key={n}><svg x={x - 130} y={y - 400} width={260} height={400} viewBox="-190 -940 380 585"><Personagem d={P.LEO} t={t} expr={n} semPisca /></svg><Txt x={x} y={y + 36} c={n} /></g>; })}</svg></AbsoluteFill>;
};
/** Folha de poses do protagonista */
export const FolhaPoses: React.FC = () => {
  const t = useCurrentFrame() / 60 + 0.7;
  const w = (f: number) => poseAndar(caminhada(f));
  const L: [string, Partial<PropsPers>][] = [
    ['frente', { expr: 'feliz' }], ['3/4', { vira: 0.6, expr: 'neutro' }], ['perfil', { vista: 'lado', vira: 0.8 }], ['costas', { vista: 'costas' }],
    ['andar 1', { vista: 'lado', p: w(0) }], ['andar 2', { vista: 'lado', p: w(0.2) }], ['andar 3', { vista: 'lado', p: w(0.5) }], ['correr', { vista: 'lado', expr: 'desespero', p: { ...poseAndar(caminhada(0.95, 130, 90)), inclina: 14, maoD: [120, 40], maoE: [-120, 70] } }],
    ['pular', { y: -150, expr: 'radiante', sombra: false, p: { maoE: [-210, -110], maoD: [210, -110], formaE: 'aberta', formaD: 'aberta', peE: [-26, -30, -20], peD: [26, -30, 20], sq: 1.05 } }],
    ['apontar', { expr: 'feliz', p: { maoD: [330, -10], formaD: 'aponta', rotD: 0, cotD: 0.4 } }], ['segurar', { expr: 'orgulho', p: { maoE: [-70, 120], maoD: [70, 120], formaE: 'segura', formaD: 'segura' } }],
    ['braços cruzados', { expr: 'desconfianca', p: { maoE: [66, 104], maoD: [-66, 128] } }], ['cair', { rot: 40, y: -120, x: -150, s: 0.8, sombra: false, expr: 'desespero', p: { maoE: [-190, -90], maoD: [200, -60], formaE: 'aberta', formaD: 'aberta', peE: [-60, -20, -30], peD: [70, -40, 30] } }],
    ['flutuar', { y: -140, flutua: true, rot: -10, expr: 'susto', p: { maoE: [-200, 20], maoD: [200, -40], formaE: 'aberta', formaD: 'aberta' } }], ['medo', { expr: 'medo', tremor: 1, p: { maoE: [-44, 76], maoD: [44, 76], cabY: 16, sq: 0.95 } }], ['ombros', { expr: 'confusao', p: { maoE: [-190, 90], maoD: [190, 90], formaE: 'aberta', formaD: 'aberta', cabRot: 10, cabY: 14 } }],
  ];
  return <AbsoluteFill style={{ background: '#FFF3D6' }}><svg viewBox="0 0 1920 1480">{L.map(([n, q], i) => { const x = 130 + (i % 8) * 237, y = 600 + Math.floor(i / 8) * 730; const { x: qx = 0, y: qy = 0, ...r } = q; return <g key={n}><g transform={`translate(${x} ${y}) scale(.5)`}><Personagem d={P.LEO} t={t} semPisca {...r} x={qx} y={qy} /></g><Txt x={x} y={y + 50} c={n} /></g>; })}</svg></AbsoluteFill>;
};
/** Elenco completo */
export const FolhaElenco: React.FC = () => {
  const t = useCurrentFrame() / 60 + 0.7;
  const L = Object.entries(P.ELENCO);
  return <AbsoluteFill style={{ background: '#DDF3F0' }}><svg viewBox="0 0 1920 1480">{L.map(([n, d], i) => { const x = 130 + (i % 8) * 237, y = 640 + Math.floor(i / 8) * 700; return <g key={n}><Personagem d={d} t={t} x={x} y={y} s={0.52} expr={n === 'GRAVITUS' ? 'maldade' : 'feliz'} semPisca vista="frente" /><Txt x={x} y={y + 46} c={n} /></g>; })}<Cachorro x={960} y={1440} s={0.4} t={t} /><Cachorro x={1200} y={1440} s={0.4} t={t} corpo={0} /></svg></AbsoluteFill>;
};
