/** Gancho: a dor de quem anuncia. Anúncios iguais passam sem ninguém ver, até um deles parar o dedo. */
import { AbsoluteFill, Img, staticFile } from "remotion";
import { bezier, passo } from "../cenas/base";
import { dita, Frase, txt, useTempo } from "./base";

const PASSA = [0.3, 0.75, 1.2, 1.65, 2.08], curva = bezier(0.5, 0, 0.12, 1);
const onde = (t: number) => PASSA.reduce((s, a, i) => s + passo(t, a, i === 4 ? 2.4 : a + 0.34, curva), 0);
/** artes genéricas de propósito: cor lavada, foto vazia e a mesma promessa de sempre */
const COMUNS: [string, string, string, string][] = [["PROMOÇÃO", "Aproveite", "#8f9aa3", "#c9ced2"], ["OFERTA", "Só hoje", "#a39a86", "#d6cfbf"], ["CONFIRA", "Novidades", "#8c9c90", "#c8d1ca"], ["COMPRE JÁ", "Não perca", "#a18f92", "#d4c8ca"], ["PROMOÇÃO", "Aproveite", "#8f94a6", "#cacdd6"]];

const Comum: React.FC<{ a: (typeof COMUNS)[number] }> = ({ a: [titulo, sub, fundo, claro] }) => (
  <div style={{ position: "absolute", inset: 0, background: fundo }}>
    <div style={{ position: "absolute", left: 110, right: 110, top: 690, height: 560, background: claro, borderRadius: 12 }}>
      <svg width={860} height={560}><circle cx={300} cy={190} r={48} fill={fundo} opacity={0.6} /><path d="M160 430 380 240 520 360 610 290 720 430Z" fill={fundo} opacity={0.6} /></svg>
    </div>
    <div style={{ ...txt, position: "absolute", left: 0, right: 0, top: 1300, textAlign: "center", fontSize: 128, letterSpacing: "-0.01em", color: claro }}>{titulo}</div>
    <div style={{ ...txt, position: "absolute", left: 330, width: 420, top: 1470, height: 110, lineHeight: "110px", textAlign: "center", fontSize: 52, fontWeight: 500, color: fundo, background: claro, borderRadius: 10 }}>{sub}</div>
  </div>
);

export const Feed: React.FC = () => {
  const t = useTempo(), y = onde(t), v = Math.abs(onde(t + 1 / 120) - onde(t - 1 / 120)) * 1920, borra = Math.min(60, v * 0.22);
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <svg width={0} height={0} style={{ position: "absolute" }}><filter id="deslize" x="0" y="-10%" width="100%" height="120%"><feGaussianBlur stdDeviation={`0 ${borra.toFixed(2)}`} /></filter></svg>
      <AbsoluteFill style={{ filter: borra > 0.5 ? "url(#deslize)" : undefined }}>
        {[...COMUNS, null].map((a, i) => Math.abs(i - y) < 1 && (
          <div key={i} style={{ position: "absolute", left: 0, top: (i - y) * 1920, width: 1080, height: 1920, overflow: "hidden" }}>
            {a ? <><Comum a={a} /><AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(5,5,8,.9) 0%, rgba(5,5,8,.8) 30%, rgba(5,5,8,.3) 46%, rgba(5,5,8,.42) 100%)" }} /></> : <Img src={staticFile("placas/abre/0000.png")} style={{ width: "100%" }} />}
          </div>
        ))}
      </AbsoluteFill>
      <Frase tam={124} y={206} sai={2.12} linhas={[[{ s: "Seu cliente", t: -1 }], [{ s: "passa direto", t: -1 }, { s: "por", t: dita(0, 4) - 0.25 }], [{ s: "anúncio", t: dita(0, 5) - 0.2 }, { s: "comum.", t: dita(0, 6) - 0.2 }]]} />
    </AbsoluteFill>
  );
};
