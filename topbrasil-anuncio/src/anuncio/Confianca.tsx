/** Cena 4: imprevistos, apoio e benefícios em linhas que se desenham. Tempos a partir do plano dos quatro juntos. */
import { AbsoluteFill } from "remotion";
import { acelera, assenta, cruza, passo } from "../cenas/base";
import { COR } from "../dados/anuncio";
import { base, Titulo, useTempo } from "./Titulo";

type Traco = { d: string; laranja?: boolean };
/** Ícones próprios, 64 × 64, traço único. */
const ICONES: { tracos: Traco[]; texto: [string, string] }[] = [
  { texto: ["Assistência", "24 horas"], tracos: [{ d: "M32 8a24 24 0 1 0 24 24" }, { d: "M56 32 A24 24 0 0 0 44 11.2" }, { d: "M32 18v14l10 6", laranja: true }] },
  { texto: ["Proteção contra", "roubo e furto"], tracos: [{ d: "M32 6 L54 14 V31 C54 44 45 53 32 58 C19 53 10 44 10 31 V14 Z" }, { d: "M32 27.5 m-5 0 a5 5 0 1 0 10 0 a5 5 0 1 0 -10 0 M32 32.5 V41", laranja: true }] },
  { texto: ["Suporte quando", "você mais precisa"], tracos: [{ d: "M11 39 V31 a21 21 0 0 1 42 0 V39" }, { d: "M11 35 h4 a3 3 0 0 1 3 3 v8 a3 3 0 0 1 -3 3 h-1 a3 3 0 0 1 -3 -3 Z M53 35 h-4 a3 3 0 0 0 -3 3 v8 a3 3 0 0 0 3 3 h1 a3 3 0 0 0 3 -3 Z" }, { d: "M53 49 v2 a6 6 0 0 1 -6 6 H36", laranja: true }] },
];

const Icone: React.FC<{ i: number; de: number; sai: number }> = ({ i, de, sai }) => {
  const t = useTempo(), { tracos, texto } = ICONES[i], some = passo(t, sai, sai + 0.22, acelera), k = passo(t, de + 0.22, de + 0.8, assenta);
  return (
    <div style={{ width: 316, display: "flex", flexDirection: "column", alignItems: "center", opacity: 1 - some, transform: `translateY(${-some * 26}px)` }}>
      <svg width={92} height={92} viewBox="0 0 64 64" fill="none" strokeWidth={2.7} strokeLinecap="round" strokeLinejoin="round" style={{ overflow: "visible" }}>
        {tracos.map((q, j) => {
          const p = passo(t, de + j * 0.1, de + 0.62 + j * 0.12, cruza);
          return p > 0 && <path key={j} d={q.d} pathLength={1} strokeDasharray="1 1.2" strokeDashoffset={1 - p} stroke={q.laranja ? COR.laranja : COR.branco} />;
        })}
      </svg>
      <div style={{ ...base, marginTop: 16, textAlign: "center", fontSize: 33, lineHeight: 1.2, fontWeight: 560, letterSpacing: "-0.018em", opacity: k, transform: `translateY(${(1 - k) * 16}px)` }}>{texto[0]}<br />{texto[1]}</div>
    </div>
  );
};

export const Confianca: React.FC<{ aviso: string }> = ({ aviso }) => {
  const t = useTempo(), sai = 6.18, av = passo(t, 4.5, 4.9) * (1 - passo(t, sai, sai + 0.2));
  return (
    <AbsoluteFill>
      <Titulo tam={134} y={330} sai={3.42} empurra={1.04} linhas={[[{ s: "Imprevistos", t: 2.42 }], [{ s: "acontecem.", t: 2.66 }]]} />
      <Titulo tam={92} y={262} sai={sai} empurra={1.04} linhas={[[{ s: "Você", t: 3.62 }, { s: "não", t: 3.7 }, { s: "precisa", t: 3.78 }], [{ s: "enfrentar", t: 3.92 }, { s: "sozinho.", t: 4.06, cor: "laranja" }]]} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 490, display: "flex", justifyContent: "center" }}>{[0, 1, 2].map((i) => <Icone key={i} i={i} de={3.9 + i * 0.15} sai={sai} />)}</div>
      <div style={{ ...base, position: "absolute", left: 0, right: 0, top: 706, textAlign: "center", fontSize: 30, fontWeight: 520, letterSpacing: "-0.005em", opacity: av * 0.74 }}>{aviso}</div>
    </AbsoluteFill>
  );
};
