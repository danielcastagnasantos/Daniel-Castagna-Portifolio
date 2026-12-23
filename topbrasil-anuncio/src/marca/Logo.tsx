/**
 * Logomarca Top Brasil. Os contornos foram extraídos dos pixels do arquivo original
 * (ferramentas/marca/vetorizar.py), sem usar nenhuma fonte parecida: proporções e desenho
 * são os da arte enviada. Aqui cada parte pode ser animada.
 */
import dados from "./logo.json";
import { SIMBOLO } from "../cenas/base";

type Letra = { d: string; x: number; x1: number; y: number; y1: number };
const LETRAS = dados.letras as Record<"top" | "brasil" | "protecao", Letra[]>;
export const S = dados.simbolo;
/** caixa da marca dentro da arte original (554 × 554) */
export const CAIXA = { x: 72.8, y: S.cy - (SIMBOLO.dist + SIMBOLO.raio) * S.L, x1: 476.5, y1: 392.9 };

/** Símbolo centrado na origem, com a barra medindo L. `barra` e `ponto` vão de 0 a 1 na construção. */
export const Simbolo: React.FC<{ L: number; cor?: string; barra?: [number, number, number]; ponto?: number; op?: number }> = ({ L, cor = "#fff", barra = [1, 1, 1], ponto = 1, op }) => {
  const h = SIMBOLO.esp * L;
  return (
    <g fill={cor} opacity={op}>
      {[0, 45, -45].map((a, i) => barra[i] > 0 && <rect key={a} x={(-L / 2) * barra[i]} y={-h / 2} width={L * barra[i]} height={h} transform={`rotate(${a})`} />)}
      {ponto > 0 && [1, -1].map((s) => <circle key={s} cy={s * SIMBOLO.dist * L * (0.55 + 0.45 * ponto)} r={SIMBOLO.raio * L * ponto} />)}
    </g>
  );
};

/** Letras da marca; `k(i, linha)` devolve o progresso de revelação de cada uma. */
export const Letras: React.FC<{ cor?: string; k?: (i: number, linha: "top" | "brasil" | "protecao") => number }> = ({ cor = "#000", k = () => 1 }) => (
  <g fill={cor}>
    {(Object.keys(LETRAS) as (keyof typeof LETRAS)[]).map((linha) => {
      const y1 = linha === "top" ? 251.8 : linha === "brasil" ? 340.2 : 394, y0 = linha === "top" ? 190.6 : linha === "brasil" ? 279 : 351;
      return (
        <g key={linha} clipPath={`url(#corte-${linha})`}>
          <clipPath id={`corte-${linha}`}><rect x={60} y={y0} width={430} height={y1 - y0} /></clipPath>
          {LETRAS[linha].map((l, i) => {
            const p = k(i, linha);
            return p > 0 && <path key={i} d={l.d} fillRule="evenodd" transform={p < 1 ? `translate(0 ${(1 - p) * (y1 - y0) * 1.05})` : undefined} />;
          })}
        </g>
      );
    })}
  </g>
);

/** Marca completa e parada, na largura pedida. */
export const Logo: React.FC<{ largura: number; letras?: string; simbolo?: string; style?: React.CSSProperties }> = ({ largura, letras = "#000", simbolo = "#fff", style }) => {
  const w = CAIXA.x1 - CAIXA.x, h = CAIXA.y1 - CAIXA.y;
  return (
    <svg width={largura} height={(largura * h) / w} viewBox={`${CAIXA.x} ${CAIXA.y} ${w} ${h}`} style={style}>
      <Letras cor={letras} />
      <g transform={`translate(${S.cx} ${S.cy})`}><Simbolo L={S.L} cor={simbolo} /></g>
    </svg>
  );
};
