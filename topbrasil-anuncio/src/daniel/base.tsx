/** Identidade e tipografia do anúncio do Daniel: roxo, preto e Space Grotesk, como no portfólio. */
import { cancelRender, continueRender, delayRender, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { acelera, assenta, passo, pulso } from "../cenas/base";
import falas from "./falas.json";

export const ROXO = "#7C3AED", LILAS = "#B98AFF", FUNDO = "#050505";
/** Tudo o que se troca sem mexer em animação. */
export const CONTATO = { nome: "Daniel Castagna", instagram: "@danielcastagna_", whatsapp: "(27) 99872-3273", chamada: "Peça seu orçamento", mensagem: "Oi, Daniel! Quero um anúncio assim." };
/** cenas, em segundos. 100 BPM: todo corte cai no tempo da música */
export const CENA = { impacto: 2.4, vitrine: 4.8, celular: 9, facil: 14.4, etapas: 17.4, contato: 21.6, total: 28.8 };

const FONTE = "Space Grotesk Anuncio";
if (typeof document !== "undefined") {
  const espera = delayRender("fonte do Daniel");
  new FontFace(FONTE, `url(${staticFile("fontes/space-grotesk.woff2")}) format("woff2")`, { weight: "300 700" }).load().then((f) => { document.fonts.add(f); continueRender(espera); }, cancelRender);
}
export const txt: React.CSSProperties = { fontFamily: FONTE, color: "#fff", fontWeight: 700, letterSpacing: "-0.045em", lineHeight: 1.0, whiteSpace: "nowrap", WebkitFontSmoothing: "antialiased", textRendering: "geometricPrecision" };
/** tempo do vídeo inteiro ou da cena atual, em segundos */
export const useTempo = () => useCurrentFrame() / useVideoConfig().fps;
/** instante em que a palavra é dita: frase, palavra */
export const dita = (f: number, p: number) => falas[f][p].t;

export type P = { s: string; t: number; cor?: string };
/** Frase em que cada palavra entra junto com a voz. Tempos relativos à cena. */
export const Frase: React.FC<{ linhas: P[][]; tam: number; y: number; sai?: number; esquerda?: number }> = ({ linhas, tam, y, sai = 99, esquerda }) => {
  const t = useTempo(), some = passo(t, sai, sai + 0.22, acelera);
  if (some >= 1) return null;
  return (
    <div style={{ ...txt, position: "absolute", left: esquerda ?? 0, right: 0, top: y, fontSize: tam, textAlign: esquerda === undefined ? "center" : "left", opacity: 1 - some, transform: `translateY(${-some * 40}px)`, filter: some > 0 ? `blur(${some * 8}px)` : undefined, textShadow: "0 4px 40px rgba(0,0,0,.55)" }}>
      {linhas.map((l, i) => (
        <div key={i}>
          {l.map((p, j) => {
            const k = passo(t, p.t - 0.06, p.t + 0.42, assenta), luz = p.cor ? pulso(t, p.t + 0.1, 0.12, 0.5) : 0;
            return <span key={j} style={{ display: "inline-block", whiteSpace: "pre", color: p.cor, opacity: passo(t, p.t - 0.06, p.t + 0.08), transform: `translateY(${(1 - k) * 0.42}em)`, filter: k < 0.99 ? `blur(${(1 - k) * 0.09}em)` : undefined, textShadow: luz > 0.02 ? `0 0 ${0.5 * luz}em rgba(139,77,255,${0.9 * luz})` : undefined }}>{p.s}{j < l.length - 1 ? " " : ""}</span>;
          })}
        </div>
      ))}
    </div>
  );
};
