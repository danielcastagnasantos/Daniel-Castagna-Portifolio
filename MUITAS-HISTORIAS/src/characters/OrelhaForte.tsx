import React from 'react';
import { COR } from '../config/tema';
import { osc } from '../animations/anim';
import { CabecaOrelha } from './Orelha';
const S = { stroke: COR.linha, strokeWidth: 9, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const };
/** Orelha com músculos exagerados, roupão de seda, relógio de ouro e óculos escuros. Origem = quadril; ~900 de altura. */
export const OrelhaForte: React.FC<{ t: number; x?: number; y?: number; s?: number; flex?: number }> = ({ t, x = 0, y = 0, s = 1, flex = 0 }) => {
  const c1 = '#E39A4B', c2 = '#FBE3C2'; const p = 1 + osc(t, 1.4, 0.025) + flex * 0.06;
  const braco = (l: -1 | 1) => <g transform={`scale(${l} 1)`}>
    <path d={`M230 -520 C330 -590 440 -540 ${452 * p} -440 C${470 * p} -360 420 -310 350 -320 C280 -330 220 -400 230 -520 Z`} fill={c1} {...S} /><path d="M300 -500 C350 -520 400 -490 410 -440" fill="none" stroke="#fff" strokeOpacity={0.5} strokeWidth={13} strokeLinecap="round" />
    <path d={`M${440 * p} -420 C${520 * p} -500 ${520 * p} -620 440 -720 C400 -750 350 -730 356 -690 C390 -600 390 -540 350 -440 Z`} fill={c1} {...S} />
    <path d="M352 -700 C330 -780 380 -830 430 -816 C490 -800 494 -730 450 -696 Z" fill={c2} {...S} /><path d="M380 -806 V-770 M414 -812 V-772 M446 -796 V-764" {...S} strokeWidth={7} />
    {l > 0 && <g transform="translate(414 -664) rotate(12)"><rect x={-58} y={-22} width={116} height={44} rx={12} fill="#FFC933" {...S} strokeWidth={7} /><circle r={36} fill="#FFE27A" {...S} strokeWidth={8} /><circle r={24} fill="#fff" {...S} strokeWidth={5} /><path d="M0 -14 V0 L10 6" {...S} strokeWidth={6} fill="none" /></g>}
  </g>;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {braco(-1)}{braco(1)}
      <path d={`M-150 0 C-170 -140 ${-300 * p} -280 ${-290 * p} -470 C-280 -570 -150 -600 0 -600 C150 -600 280 -570 ${290 * p} -470 C${300 * p} -280 170 -140 150 0 Z`} fill={c1} {...S} />
      <path d={`M-12 -470 C-60 -540 -210 -530 ${-226 * p} -440 C-230 -350 -100 -330 -12 -370 Z M12 -470 C60 -540 210 -530 ${226 * p} -440 C230 -350 100 -330 12 -370 Z`} fill={c2} {...S} />
      {[0, 1, 2].map((i) => <g key={i}><rect x={-96 + i * 8} y={-320 + i * 84} width={88 - i * 8} height={70} rx={24} fill={c2} {...S} strokeWidth={7} /><rect x={8} y={-320 + i * 84} width={88 - i * 8} height={70} rx={24} fill={c2} {...S} strokeWidth={7} /></g>)}
      <path d="M-290 -490 C-250 -590 -150 -620 -90 -620 C-170 -470 -170 -200 -120 10 L-250 30 C-290 -150 -240 -260 -290 -490 Z M290 -490 C250 -590 150 -620 90 -620 C170 -470 170 -200 120 10 L250 30 C290 -150 240 -260 290 -490 Z" fill="#7A3FF2" {...S} /><path d="M-90 -620 C-170 -470 -170 -200 -120 10 M90 -620 C170 -470 170 -200 120 10" fill="none" stroke="#FFD93B" strokeWidth={17} strokeLinecap="round" />
      <path d="M-210 -40 H210 L216 22 H-216 Z" fill="#5B2FD0" {...S} />
      <path d="M-96 -590 C-70 -500 70 -500 96 -590" fill="none" stroke={COR.linha} strokeWidth={38} strokeLinecap="round" /><path d="M-96 -590 C-70 -500 70 -500 96 -590" fill="none" stroke="#FFC933" strokeWidth={22} strokeDasharray="4 24" strokeLinecap="round" /><circle cy={-492} r={40} fill="#FFC933" {...S} /><text y={-476} textAnchor="middle" fontFamily="Poppins" fontWeight={900} fontSize={46} fill="#9A6212">O</text>
      <CabecaOrelha t={t} y={-690} s={1.05} expr="heroi" oculos={0} semPisca cabRot={osc(t, 0.7, 3)} />
    </g>
  );
};
