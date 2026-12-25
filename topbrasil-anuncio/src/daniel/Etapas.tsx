/** Cena 4: a linha do tempo de um anúncio de verdade. Cada faixa entra quando a voz fala dela; no fim tudo vira três peças prontas. */
import { siInstagram, siWhatsapp } from "simple-icons";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { assenta, cruza, mix, passo, pulso } from "../cenas/base";
import { CENA, dita, Frase, LILAS, ROXO, txt, useTempo } from "./base";
import ondas from "./ondas.json";

const X = 72, W = 936, ALT = 138;
const Onda: React.FC<{ v: number[]; cor: string; n: number }> = ({ v, cor, n }) => (
  <svg width={W} height={ALT}>{v.slice(0, n).map((h, i) => { const a = Math.max(5, h * (ALT - 34)); return <rect key={i} x={i * (W / n) + 2} y={(ALT - a) / 2} width={W / n - 4.4} height={a} rx={2.4} fill={cor} />; })}</svg>
);
const FALAS: [string, number][] = [["Quanto esforço custou", 392], ["Agora, proteja.", 280], ["Imprevistos", 226]];
const FILME = ["placas/abre/0018.png", "placas/malha-p/0120.png", "placas/abre/0054.png", "placas/vitrine/0040.png", "placas/abre/0110.png", "placas/malha-p/0070.png"];

export const Etapas: React.FC = () => {
  const t = useTempo(), v = (f: number, p: number) => dita(f, p) - CENA.etapas, fecha = v(4, 0) - 0.08;
  const faixas: { nome: string; em: number; fundo: string; dentro: React.ReactNode }[] = [
    { nome: "Roteiro", em: v(3, 0), fundo: "transparent", dentro: <div style={{ display: "flex", gap: 12, height: "100%" }}>{FALAS.map(([s, w]) => <div key={s} style={{ ...txt, width: w, flex: "none", boxSizing: "border-box", height: "100%", borderRadius: 22, background: "#F4EFFF", color: "#1A0B38", fontWeight: 600, fontSize: 33, letterSpacing: "-0.03em", lineHeight: `${ALT}px`, paddingLeft: 24, overflow: "hidden" }}>{s}</div>)}</div> },
    { nome: "Animação 3D", em: v(3, 1), fundo: "#120B20", dentro: <div style={{ display: "flex", height: "100%" }}>{FILME.map((s, i) => <div key={i} style={{ width: W / 6, height: "100%", overflow: "hidden", position: "relative", borderRight: "3px solid #050505" }}><Img src={staticFile(s)} style={{ position: "absolute", width: 250, left: -52, top: s.includes("abre") ? -224 : -212 }} /></div>)}</div> },
    { nome: "Narração", em: v(3, 3), fundo: "#2A1457", dentro: <Onda v={ondas.voz} cor={LILAS} n={104} /> },
    { nome: "Trilha", em: v(3, 5), fundo: ROXO, dentro: <Onda v={ondas.trilha} cor="#fff" n={104} /> },
  ];
  const junta = passo(t, fecha - 0.1, fecha + 0.34, cruza), agulha = mix(X, X + W, passo(t, 0.1, fecha, (q) => q)), f = v(4, 2);
  const pecas: [string, string, string | null][] = [["placas/abre/0054.png", "Instagram", siInstagram.path], ["placas/vitrine/0040.png", "Status", siWhatsapp.path], ["placas/abre/0126.png", "Anúncios", null]];
  return (
    <AbsoluteFill style={{ background: "radial-gradient(90% 50% at 50% 55%, #150A2B, #050505 100%)", overflow: "hidden" }}>
      {junta < 1 && faixas.map((x, i) => {
        const k = passo(t, x.em - 0.08, x.em + 0.55, assenta), y = 268 + i * 312, luz = pulso(t, x.em + 0.05, 0.08, 0.35);
        if (t < x.em - 0.1) return null;
        return (
          <div key={x.nome} style={{ position: "absolute", left: X, top: mix(y, 900, junta), width: W, opacity: 1 - passo(junta, 0.45, 1), transform: `scale(${mix(1, 0.8, junta)})` }}>
            <div style={{ ...txt, fontSize: 92, height: 112, opacity: passo(t, x.em - 0.06, x.em + 0.1) * (1 - passo(junta, 0, 0.4)), transform: `translateY(${(1 - k) * 40}px)` }}>{x.nome}</div>
            <div style={{ height: ALT, borderRadius: 22, overflow: "hidden", background: x.fundo, clipPath: `inset(0 ${(1 - k) * 100}% 0 0 round 22px)`, filter: luz > 0.02 ? `brightness(${1 + 0.6 * luz})` : undefined }}>{x.dentro}</div>
          </div>
        );
      })}
      {/* agulha de reprodução */}
      <div style={{ position: "absolute", left: agulha - 2.5, top: 236, width: 5, height: 1240, borderRadius: 3, background: "#fff", boxShadow: "0 0 26px rgba(185,138,255,.95)", opacity: passo(t, 0.05, 0.25) * (1 - passo(junta, 0, 0.35)) }}><div style={{ position: "absolute", left: -13, top: -14, width: 31, height: 31, borderRadius: "50%", background: "#fff" }} /></div>
      <Frase tam={118} y={262} linhas={[[{ s: "Você recebe", t: v(4, 0) }], [{ s: "pronto pra postar.", t: v(4, 2), cor: LILAS }]]} />
      {t > fecha && pecas.map(([src, nome, icone], i) => {
        const de = fecha + 0.12 + i * 0.09, k = passo(t, de, de + 0.75, assenta), w = 300, meio = i === 1;
        return (
          <div key={nome} style={{ position: "absolute", left: 72 + i * 318, top: meio ? 640 : 690, width: w, opacity: passo(t, de, de + 0.16), transform: `translateY(${(1 - k) * 380}px) rotate(${(i - 1) * mix(9, 0, k)}deg)` }}>
            <div style={{ width: w, height: 533, borderRadius: 34, overflow: "hidden", position: "relative", boxShadow: "0 40px 90px rgba(0,0,0,.6), 0 0 0 3px rgba(255,255,255,.14)" }}><Img src={staticFile(src)} style={{ width: "100%" }} /></div>
            <div style={{ ...txt, marginTop: 28, display: "flex", gap: 13, justifyContent: "center", alignItems: "center", fontSize: 46, fontWeight: 600, letterSpacing: "-0.035em", opacity: passo(t, f + i * 0.08, f + 0.2 + i * 0.08) }}>{icone && <svg width={42} height={42} viewBox="0 0 24 24"><path d={icone} fill="#fff" /></svg>}{nome}</div>
          </div>
        );
      })}
    </AbsoluteFill>
  );
};
