/** A linha do tempo de um anúncio de verdade: cada faixa entra quando a voz fala dela. */
import { AbsoluteFill, Img, staticFile } from "remotion";
import { assenta, mix, passo, pulso } from "../cenas/base";
import { CENA, dita, Frase, LILAS, ROXO, txt, useTempo } from "./base";
import ondas from "./ondas.json";

const X = 72, W = 936, ALT = 138;
const Onda: React.FC<{ v: number[]; cor: string; n: number }> = ({ v, cor, n }) => (
  <svg width={W} height={ALT}>{v.slice(0, n).map((h, i) => { const a = Math.max(5, h * (ALT - 34)); return <rect key={i} x={i * (W / n) + 2} y={(ALT - a) / 2} width={W / n - 4.4} height={a} rx={2.4} fill={cor} />; })}</svg>
);
const FALAS: [string, number][] = [["Quanto esforço custou", 392], ["Agora, proteja.", 280], ["Imprevistos", 226]];
const FILME = ["placas/abre/0018.png", "placas/malha-p/0120.png", "placas/abre/0054.png", "placas/vitrine/0040.png", "placas/abre/0110.png", "placas/malha-p/0070.png"];

export const Etapas: React.FC = () => {
  const t = useTempo(), v = (f: number, p: number) => dita(f, p) - CENA.etapas;
  const faixas: { nome: string; em: number; fundo: string; dentro: React.ReactNode }[] = [
    { nome: "Roteiro", em: v(7, 2), fundo: "transparent", dentro: <div style={{ display: "flex", gap: 12, height: "100%" }}>{FALAS.map(([s, w]) => <div key={s} style={{ ...txt, width: w, flex: "none", boxSizing: "border-box", height: "100%", borderRadius: 22, background: "#F4EFFF", color: "#1A0B38", fontWeight: 600, fontSize: 33, letterSpacing: "-0.03em", lineHeight: `${ALT}px`, paddingLeft: 24, overflow: "hidden" }}>{s}</div>)}</div> },
    { nome: "Animação 3D", em: v(7, 3), fundo: "#120B20", dentro: <div style={{ display: "flex", height: "100%" }}>{FILME.map((s, i) => <div key={i} style={{ width: W / 6, height: "100%", overflow: "hidden", position: "relative", borderRight: "3px solid #050505" }}><Img src={staticFile(s)} style={{ position: "absolute", width: 250, left: -52, top: s.includes("abre") ? -224 : -212 }} /></div>)}</div> },
    { nome: "Narração", em: v(7, 4), fundo: "#2A1457", dentro: <Onda v={ondas.voz} cor={LILAS} n={104} /> },
    { nome: "Trilha", em: v(7, 6), fundo: ROXO, dentro: <Onda v={ondas.trilha} cor="#fff" n={104} /> },
  ];
  const agulha = mix(X, X + W, passo(t, 0.1, CENA.contato - CENA.etapas, (q) => q));
  return (
    <AbsoluteFill style={{ background: "radial-gradient(90% 50% at 50% 55%, #1A0D36, #050505 100%)", overflow: "hidden" }}>
      <Frase tam={136} y={196} esquerda={X} linhas={[[{ s: "Recebe", t: v(7, 0) }, { s: "pronto:", t: v(7, 1), cor: LILAS }]]} />
      {faixas.map((x, i) => {
        const k = passo(t, x.em - 0.08, x.em + 0.55, assenta), luz = pulso(t, x.em + 0.05, 0.08, 0.35);
        if (t < x.em - 0.1) return null;
        return (
          <div key={x.nome} style={{ position: "absolute", left: X, top: 412 + i * 286, width: W }}>
            <div style={{ ...txt, fontSize: 80, height: 100, opacity: passo(t, x.em - 0.06, x.em + 0.1), transform: `translateY(${(1 - k) * 40}px)` }}>{x.nome}</div>
            <div style={{ height: ALT, borderRadius: 22, overflow: "hidden", background: x.fundo, clipPath: `inset(0 ${(1 - k) * 100}% 0 0 round 22px)`, filter: luz > 0.02 ? `brightness(${1 + 0.6 * luz})` : undefined }}>{x.dentro}</div>
          </div>
        );
      })}
      {/* agulha de reprodução */}
      <div style={{ position: "absolute", left: agulha - 2.5, top: 384, width: 5, height: 1150, borderRadius: 3, background: "#fff", boxShadow: "0 0 26px rgba(185,138,255,.95)", opacity: passo(t, 0.05, 0.25) }}><div style={{ position: "absolute", left: -13, top: -14, width: 31, height: 31, borderRadius: "50%", background: "#fff" }} /></div>
    </AbsoluteFill>
  );
};
