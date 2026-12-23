/** Tipografia do anúncio. As palavras acendem como se um farol passasse por elas e saem levadas pela câmera. */
import { useCurrentFrame, useVideoConfig } from "remotion";
import { acelera, assenta, passo, pulso } from "../cenas/base";
import { COR, type Bloco } from "../dados/anuncio";
import { FONTE } from "./fonte";

export const base: React.CSSProperties = { fontFamily: FONTE, fontOpticalSizing: "auto", color: COR.branco, WebkitFontSmoothing: "antialiased", fontKerning: "normal", textRendering: "geometricPrecision" };
export const useTempo = () => useCurrentFrame() / useVideoConfig().fps;

export const Titulo: React.FC<Bloco & { peso?: number; entre?: number; altura?: number; empurra?: number }> = ({ linhas, tam, y, sai, peso = 640, entre = -0.038, altura = 1.04, empurra = 1.1 }) => {
  const t = useTempo(), some = passo(t, sai, sai + 0.26, acelera);
  if (some >= 1) return null;
  const inicio = linhas[0][0].t, deriva = 1 + 0.012 * passo(t, inicio, sai, (x) => x);
  return (
    <div style={{ ...base, position: "absolute", left: 0, right: 0, top: y, textAlign: "center", fontSize: tam, fontWeight: peso, letterSpacing: `${entre}em`, lineHeight: altura, opacity: 1 - some, transform: `scale(${deriva * (1 + (empurra - 1) * some)})`, transformOrigin: `50% ${960 - y}px`, filter: some > 0 ? `blur(${some * 9}px)` : undefined }}>
      {linhas.map((l, i) => (
        <div key={i} style={{ whiteSpace: "nowrap" }}>
          {l.map((p, j) => {
            const k = passo(t, p.t, p.t + 0.62, assenta), op = passo(t, p.t, p.t + 0.24), luz = pulso(t, p.t + 0.12, 0.1, 0.26);
            const cor = p.cor === "laranja" ? COR.laranja : COR.branco, brilho = p.cor === "laranja" ? "255,120,30" : "255,255,255";
            return (
              <span key={j} style={{ display: "inline-block", whiteSpace: "pre", color: cor, opacity: op, transform: `translateY(${(1 - k) * 0.32}em)`, filter: k < 0.995 ? `blur(${(1 - k) * 0.11}em)` : undefined, textShadow: luz > 0.01 ? `0 0 ${0.32 * luz}em rgba(${brilho},${0.75 * luz})` : undefined }}>
                {p.s}{j < l.length - 1 ? " " : ""}
              </span>
            );
          })}
        </div>
      ))}
    </div>
  );
};

/** Legenda da narração: pequena, com a palavra falada em destaque, sobre uma penumbra que garante a leitura em qualquer plano. */
export const Legenda: React.FC<{ fala: { s: string; t: number }[]; ate: number; y?: number }> = ({ fala, ate, y = 1452 }) => {
  const t = useTempo(), de = fala[0].t - 0.12, op = passo(t, de, de + 0.2) * (1 - passo(t, ate, ate + 0.2));
  if (op <= 0) return null;
  return (
    <div style={{ ...base, position: "absolute", left: 0, right: 0, top: y - 150, padding: "150px 90px", textAlign: "center", fontSize: 44, lineHeight: 1.26, fontWeight: 600, letterSpacing: "-0.014em", opacity: op, textWrap: "balance", textShadow: "0 0 4px rgba(0,0,0,.6), 0 2px 18px rgba(0,0,0,.7)", background: "radial-gradient(64% 50% at 50% 50%, rgba(0,0,0,.74) 0%, rgba(0,0,0,.62) 34%, rgba(0,0,0,.28) 68%, rgba(0,0,0,0) 100%)" }}>
      {fala.map((p, i) => (
        <span key={i} style={{ opacity: 0.6 + 0.4 * passo(t, p.t - 0.05, p.t + 0.1) }}>{p.s}{i < fala.length - 1 ? " " : ""}</span>
      ))}
    </div>
  );
};
