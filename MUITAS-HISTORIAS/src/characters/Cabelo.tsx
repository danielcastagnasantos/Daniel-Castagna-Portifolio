import React from 'react';
import { Def } from '../config/personagens';
import { COR, TRACO } from '../config/tema';

const S = { stroke: COR.linha, strokeWidth: TRACO, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const };
const Brilho = ({ d, o = 0.28 }: { d: string; o?: number }) => <path d={d} fill="none" stroke="#fff" strokeOpacity={o} strokeWidth={9} strokeLinecap="round" />;

/** Parte de trás do cabelo (desenhada antes da cabeça). b = balanço em graus */
export const CabeloTras: React.FC<{ d: Def; b: number }> = ({ d, b }) => {
  const c = d.cabelo;
  switch (d.estilo) {
    case 'longo':
      return <g transform={`rotate(${b * 0.7} 0 -60)`}><path d="M-186 -40 C-226 60 -214 190 -176 238 C-120 262 -60 236 0 236 C60 236 120 262 178 236 C214 190 226 60 186 -40 Z" fill={c} {...S} /><path d="M-176 90 C-180 150 -170 190 -156 214 M176 90 C180 150 170 190 156 214" stroke={COR.linha} strokeOpacity={0.35} strokeWidth={5} fill="none" /></g>;
    case 'black':
      return <path d="M0 -262 C70 -286 128 -250 150 -212 C206 -198 236 -140 220 -84 C252 -36 236 40 196 62 C170 104 -170 104 -196 62 C-236 40 -252 -36 -220 -84 C-236 -140 -206 -198 -150 -212 C-128 -250 -70 -286 0 -262 Z" fill={c} {...S} />;
    case 'rabo':
      return <g transform={`rotate(${b * 1.8} 120 -110)`}><path d="M118 -128 C190 -200 268 -150 262 -60 C258 0 236 50 244 104 C196 84 172 30 176 -30 C176 -70 150 -90 118 -92 Z" fill={c} {...S} /></g>;
    case 'coque':
      return <g transform={`rotate(${b * 0.6} 0 -150)`}><circle cx={0} cy={-206} r={70} fill={c} {...S} /><Brilho d="M-34 -232 C-20 -250 6 -254 24 -246" o={0.2} /></g>;
    case 'coqueTia':
      return <g transform={`rotate(${b * 0.6} 0 -150)`}><path d="M-186 30 C-206 -40 -190 -120 -120 -160 L120 -160 C190 -120 206 -40 186 30 C184 66 170 84 150 92 L-150 92 C-170 84 -184 66 -186 30 Z" fill={c} {...S} /><circle cx={0} cy={-226} r={66} fill={c} {...S} /><path d="M-38 -250 q34 -34 74 -6 M-46 -216 q40 30 88 6" fill="none" stroke={COR.linha} strokeOpacity={0.35} strokeWidth={6} strokeLinecap="round" /><path d="M-60 -178 Q0 -160 60 -178" fill="none" stroke="#7A3FF2" strokeWidth={19} strokeLinecap="round" /></g>;
    case 'chanel':
      return <path d="M-188 -30 C-214 60 -206 118 -178 142 L178 142 C206 118 214 60 188 -30 Z" fill={c} {...S} />;
    default:
      return null;
  }
};

/** Frente do cabelo. */
export const CabeloFrente: React.FC<{ d: Def; b: number }> = ({ d, b }) => {
  const c = d.cabelo;
  const r = `rotate(${b * 0.5} 0 -90)`;
  switch (d.estilo) {
    case 'leo':
      return (
        <g transform={r}>
          <path d="M-179 14 C-198 -74 -184 -146 -132 -182 L-164 -222 C-124 -218 -96 -214 -74 -204 L-86 -262 C-44 -244 -14 -228 6 -212 L44 -270 C54 -238 66 -218 78 -200 L136 -228 C132 -202 134 -186 144 -168 C184 -124 194 -62 180 14 C174 -20 168 -46 156 -70 L138 -44 C128 -70 114 -88 96 -98 L70 -62 C56 -88 36 -102 14 -106 L-18 -58 C-34 -86 -54 -98 -74 -102 L-104 -52 C-118 -72 -134 -78 -150 -78 C-166 -52 -174 -20 -179 14 Z" fill={c} {...S} />
          <Brilho d="M-120 -140 C-92 -168 -52 -180 -18 -182" o={0.24} />
          <path d="M44 -262 C44 -236 40 -218 30 -200 M-84 -254 C-72 -232 -62 -214 -44 -200" stroke={COR.linha} strokeOpacity={0.4} strokeWidth={5} fill="none" strokeLinecap="round" />
        </g>
      );
    case 'leoCrianca':
      return (
        <g transform={r}>
          <path d="M-179 14 C-200 -90 -140 -190 -20 -204 L-30 -252 C0 -242 18 -226 26 -204 L64 -236 C70 -218 70 -208 68 -196 C160 -170 200 -80 180 14 C174 -20 166 -46 152 -68 C122 -82 92 -88 72 -86 L42 -56 C32 -76 18 -88 0 -90 L-34 -54 C-46 -76 -62 -86 -80 -88 L-108 -52 C-122 -70 -138 -76 -152 -76 C-166 -50 -174 -20 -179 14 Z" fill={c} {...S} />
          <Brilho d="M-116 -132 C-90 -160 -50 -172 -20 -174" o={0.24} />
        </g>
      );
    case 'curto':
      return <g transform={r}><path d="M-178 0 C-196 -110 -120 -186 0 -190 C120 -186 196 -110 178 0 C170 -36 158 -62 140 -84 C60 -104 -60 -104 -140 -84 C-158 -62 -170 -36 -178 0 Z" fill={c} {...S} /><Brilho d="M-104 -138 C-70 -158 -30 -164 6 -162" o={0.2} /></g>;
    case 'topete':
      return <g transform={r}><path d="M-178 4 C-192 -90 -170 -150 -118 -170 C-110 -236 20 -262 96 -222 C166 -206 200 -100 178 4 C172 -34 162 -58 146 -76 C96 -70 10 -78 -52 -124 C-76 -92 -112 -74 -146 -70 C-162 -50 -172 -30 -178 4 Z" fill={c} {...S} /><Brilho d="M-66 -188 C-20 -218 50 -214 92 -190" o={0.26} /></g>;
    case 'longo':
      return <g transform={r}><path d="M-184 40 C-214 -110 -120 -204 4 -200 C130 -204 214 -110 184 40 C176 -20 160 -60 128 -88 C76 -76 8 -92 -34 -140 C-56 -96 -104 -70 -140 -62 C-164 -34 -176 0 -184 40 Z" fill={c} {...S} /><Brilho d="M-96 -146 C-60 -172 -10 -178 34 -172" o={0.26} /></g>;
    case 'black':
      return <g transform={r}><path d="M-176 -14 C-190 -120 -110 -182 0 -184 C110 -182 190 -120 176 -14 C166 -48 146 -72 120 -84 C96 -70 76 -88 52 -90 C30 -72 -4 -74 -24 -90 C-50 -74 -78 -76 -98 -88 C-134 -74 -160 -50 -176 -14 Z" fill={c} {...S} /><path d="M-150 -182 a22 22 0 0 1 36 -20 M60 -232 a24 24 0 0 1 42 6 M168 -120 a20 20 0 0 1 20 26" stroke="#fff" strokeOpacity={0.16} strokeWidth={8} fill="none" strokeLinecap="round" /></g>;
    case 'rabo':
      return <g transform={r}><path d="M-178 6 C-200 -110 -110 -192 0 -192 C116 -192 198 -110 178 6 C168 -40 150 -66 124 -82 C60 -70 -40 -84 -96 -122 C-116 -80 -146 -56 -160 -46 C-170 -30 -174 -12 -178 6 Z" fill={c} {...S} /><path d="M104 -150 l34 -14 l8 40 l-32 12 Z" fill={d.cor} {...S} /><Brilho d="M-90 -146 C-60 -166 -20 -172 14 -170" /></g>;
    case 'cacheado':
      return <g transform={r}><path d="M-176 0 C-216 -30 -206 -92 -170 -108 C-184 -160 -122 -206 -80 -186 C-60 -232 14 -234 34 -198 C74 -226 134 -200 132 -156 C182 -146 206 -92 178 -56 C196 -36 192 -10 176 0 C166 -30 158 -52 138 -66 C118 -44 90 -52 80 -76 C62 -48 26 -50 14 -76 C-6 -46 -44 -50 -54 -78 C-74 -48 -112 -48 -126 -68 C-150 -52 -166 -28 -176 0 Z" fill={c} {...S} /><path d="M-120 -150 a26 22 0 0 1 44 -6 M-10 -182 a24 20 0 0 1 42 6 M84 -152 a22 20 0 0 1 36 12" stroke="#fff" strokeOpacity={0.22} strokeWidth={8} fill="none" strokeLinecap="round" /></g>;
    case 'bone':
      return <g transform={r}><path d="M-176 -8 C-178 -34 -172 -54 -164 -66 L-150 -20 Z M176 -8 C178 -34 172 -54 164 -66 L150 -20 Z" fill="#2B1B1E" {...S} /><path d="M-180 -52 C-186 -160 -100 -206 0 -206 C100 -206 186 -160 180 -52 C100 -78 -100 -78 -180 -52 Z" fill={c} {...S} /><path d="M-148 -62 C-150 -10 60 -34 214 -34 C232 -54 200 -84 160 -78 C60 -92 -70 -90 -148 -62 Z" fill={c} {...S} /><path d="M-148 -62 C-150 -10 60 -34 214 -34 C232 -54 200 -84 160 -78 C60 -92 -70 -90 -148 -62 Z" fill="#000" opacity={0.16} /><circle cx={0} cy={-206} r={13} fill={c} {...S} /><circle cx={2} cy={-134} r={27} fill="#fff" {...S} strokeWidth={5} /><path d="M-8 -132 l10 -18 l-2 14 l12 0 l-14 20 l4 -16 Z" fill="#F2614C" /></g>;
    case 'careca':
      return <g><path d="M-178 14 C-200 -20 -196 -70 -160 -96 C-150 -60 -156 -20 -160 14 Z M178 14 C200 -20 196 -70 160 -96 C150 -60 156 -20 160 14 Z" fill={c} {...S} /><path d="M-60 -122 C-30 -140 6 -144 34 -140" stroke="#fff" strokeOpacity={0.6} strokeWidth={13} fill="none" strokeLinecap="round" /></g>;
    case 'franja':
      return <g transform={r}><path d="M-180 26 C-204 -100 -120 -198 0 -198 C120 -198 204 -100 180 26 C176 -8 168 -32 156 -50 L120 -44 L112 -56 L60 -44 L48 -58 L-4 -44 L-16 -58 L-70 -44 L-82 -56 L-150 -46 C-166 -28 -176 -4 -180 26 Z" fill={c} {...S} /><path d="M-110 -118 C-70 -152 20 -160 90 -134" stroke="#8FA8FF" strokeOpacity={0.45} strokeWidth={13} fill="none" strokeLinecap="round" /></g>;
    case 'chanel':
      return <g transform={r}><path d="M-190 60 C-220 -110 -120 -198 0 -198 C120 -198 220 -110 190 60 C182 0 166 -48 140 -76 C60 -56 -60 -56 -140 -76 C-166 -48 -182 0 -190 60 Z" fill={c} {...S} /><Brilho d="M-104 -138 C-60 -166 0 -172 40 -166" o={0.5} /></g>;
    case 'coqueTia':
      return <g transform={r}><path d="M-182 44 C-212 -100 -124 -190 0 -190 C124 -190 212 -100 182 44 C178 0 170 -34 150 -58 C104 -72 34 -92 -26 -142 C-62 -100 -110 -74 -150 -58 C-170 -34 -178 0 -182 44 Z" fill={c} {...S} /><path d="M-26 -142 C-10 -164 14 -178 40 -184" fill="none" stroke={COR.linha} strokeOpacity={0.35} strokeWidth={6} strokeLinecap="round" /><path d="M20 -128 C70 -96 118 -80 156 -70 M-60 -128 C-90 -100 -124 -84 -156 -70" fill="none" stroke="#fff" strokeOpacity={0.4} strokeWidth={10} strokeLinecap="round" /></g>;
    case 'vilao':
      return (
        <g transform={r}>
          <path d="M-178 14 C-196 -60 -190 -110 -160 -140 C-190 -190 -220 -210 -250 -214 C-190 -250 -130 -246 -96 -222 C-90 -270 -60 -300 -30 -316 C-20 -280 0 -256 24 -244 C70 -290 130 -300 172 -290 C146 -262 140 -238 144 -214 C190 -160 196 -70 178 14 C172 -30 160 -62 142 -84 C100 -92 50 -84 0 -30 C-50 -84 -100 -92 -142 -84 C-160 -62 -172 -30 -178 14 Z" fill={c} {...S} />
          <path d="M-24 -300 C-34 -220 -20 -120 0 -46 C16 -120 14 -190 8 -250 Z" fill="#9B4DFF" stroke={COR.linha} strokeWidth={5} strokeLinejoin="round" />
          <Brilho d="M-120 -160 C-112 -190 -92 -206 -70 -212 M84 -214 C110 -204 126 -180 134 -156" o={0.22} />
        </g>
      );
    default:
      return null;
  }
};

/** Cabeça vista por trás: o cabelo cobre tudo. */
export const CabeloCostas: React.FC<{ d: Def; b: number }> = ({ d, b }) => {
  const c = d.estilo === 'bone' ? '#2C6FD1' : d.cabelo;
  const top = d.estilo === 'leo'
    ? 'M-172 60 C-206 -60 -190 -146 -132 -182 L-164 -222 C-124 -218 -96 -214 -74 -204 L-86 -262 C-44 -244 -14 -228 6 -212 L44 -270 C54 -238 66 -218 78 -200 L136 -228 C132 -202 134 -186 144 -168 C192 -124 206 -60 172 60 L150 104 L118 88 L92 128 L52 100 L20 138 L-22 102 L-58 132 L-96 92 L-130 116 Z'
    : 'M-172 60 C-206 -110 -120 -198 0 -198 C120 -198 206 -110 172 60 C160 110 100 128 0 128 C-100 128 -160 110 -172 60 Z';
  return (
    <g transform={`rotate(${b * 0.5} 0 -90)`}>
      {d.estilo === 'careca' ? <path d="M-184 0 C-190 60 -150 110 0 112 C150 110 190 60 184 0 C120 30 -120 30 -184 0Z" fill={c} {...S} /> : <path d={top} fill={c} {...S} />}
      <Brilho d="M-120 -120 C-92 -156 -52 -172 -8 -174" o={0.18} />
      <path d="M-60 40 C-54 66 -44 84 -34 94 M20 30 C22 60 24 84 26 104 M90 30 C88 54 86 70 82 86" stroke={COR.linha} strokeOpacity={0.35} strokeWidth={5} fill="none" strokeLinecap="round" />
    </g>
  );
};
