/** Cena 3: a tela cheia recua e vira um story no celular. Primeiro com a marca de um cliente, depois com a de quem assiste. */
import { AbsoluteFill } from "remotion";
import { assenta, bezier, mix, passo, pulso } from "../cenas/base";
import { COR } from "../dados/anuncio";
import { Logo } from "../marca/Logo";
import { CENA, dita, Frase, LILAS, ROXO, txt, useTempo } from "./base";
import { Vitrine } from "./Vitrine";

const L = 540, A = 960, BARRA = 176;
const cheio: React.CSSProperties = { position: "absolute", inset: 0, overflow: "hidden" };
const Nome: React.FC<{ a: string; b: string; cor: string; y: number }> = ({ a, b, cor, y }) => <div style={{ ...txt, position: "absolute", left: 44, top: y, fontSize: 92, color: cor }}><div style={{ fontWeight: 500 }}>{a}</div><div>{b}</div></div>;

const Loja: React.FC = () => <div style={{ ...cheio, background: "#F3ECE2" }}><div style={{ position: "absolute", left: 120, top: 250, width: 620, height: 620, borderRadius: "50%", background: "#E5383B" }} /><div style={{ position: "absolute", left: 250, top: 380, width: 360, height: 360, borderRadius: "50%", border: "34px solid #F3ECE2" }} /><Nome a="Sua" b="loja" cor="#16110D" y={120} /></div>;
const Restaurante: React.FC = () => <div style={{ ...cheio, background: "#0D3B2C" }}>{[660, 500, 340].map((d, i) => <div key={d} style={{ position: "absolute", left: L / 2 - d / 2, top: 640 - d / 2, width: d, height: d, borderRadius: "50%", background: ["#F2E3BF", "#E9D3A0", "#E8752B"][i] }} />)}<Nome a="Seu" b="restaurante" cor="#F2E3BF" y={110} /></div>;
const Clinica: React.FC = () => <div style={{ ...cheio, background: "#D8E8FF" }}>{[0, 90].map((g) => <div key={g} style={{ position: "absolute", left: 60, top: 525, width: 420, height: 150, borderRadius: 75, background: "#1D5CFF", transform: `rotate(${g}deg)`, opacity: 0.92 }} />)}<Nome a="Sua" b="clínica" cor="#0A1E4F" y={120} /></div>;
const SuaMarca: React.FC<{ t: number }> = ({ t }) => {
  const k = passo(t, 0.02, 0.6, assenta);
  return (
    <div style={{ ...cheio, background: `linear-gradient(165deg, #9B5CFF, ${ROXO} 45%, #3B0F8C)` }}>
      <svg width={L} height={A} style={{ position: "absolute" }}>
        <g transform={`translate(270 400) scale(${mix(0.7, 1, k)})`} fill="none" stroke="#fff" strokeWidth={7} strokeLinecap="round">
          <rect x={-120} y={-120} width={240} height={240} rx={54} strokeDasharray="30 22.6" strokeDashoffset={-t * 34} />
          <path d={`M${-44 * k} 0H${44 * k}M0 ${-44 * k}V${44 * k}`} />
        </g>
      </svg>
      <div style={{ ...txt, position: "absolute", left: 0, right: 0, top: 590, textAlign: "center", fontSize: 112 }}><div style={{ fontWeight: 500, opacity: passo(t, 0, 0.12) }}>Sua</div><div style={{ opacity: passo(t, 0.08, 0.2) }}>marca</div></div>
    </div>
  );
};

/** quando cada tela entra, em segundos da cena */
const T = { cliente: 0.9, loja: 1.5, restaurante: 1.8, clinica: 2.1, marca: 2.42 };

export const Celular: React.FC = () => {
  const t = useTempo(), v = (f: number, p: number) => dita(f, p) - CENA.celular;
  const k = passo(t, 0, 0.95, bezier(0.6, 0, 0.1, 1)), vira = passo(t, 0.1, 1.3, assenta), bate = pulso(t, T.marca, 0.06, 0.3);
  const telas: [number, React.ReactNode, string][] = [
    [-1, <div key="v" style={{ position: "absolute", width: 1080, height: 1920, transform: "scale(.5)", transformOrigin: "0 0" }}><Vitrine soma={CENA.celular - CENA.vitrine} /></div>, "139,77,255"],
    [T.cliente, <div key="c" style={{ ...cheio, background: `linear-gradient(180deg,#F27A1C,${COR.laranja} 50%,#C94F00)` }}><Logo largura={400} style={{ position: "absolute", left: 70, top: 340 }} /></div>, "235,102,9"],
    [T.loja, <Loja key="l" />, "229,56,59"], [T.restaurante, <Restaurante key="r" />, "40,150,110"], [T.clinica, <Clinica key="k" />, "29,92,255"], [T.marca, <SuaMarca key="m" t={t - T.marca} />, "139,77,255"],
  ];
  const n = telas.reduce((q, x, i) => (t >= x[0] ? i : q), 0), luz = telas[n][2];
  return (
    <AbsoluteFill style={{ background: "#050308", perspective: 2400, perspectiveOrigin: "50% 55%" }}>
      <AbsoluteFill style={{ background: `radial-gradient(56% 40% at 50% 60%, rgba(${luz},.42), rgba(${luz},0) 100%)`, opacity: k * (1 + 0.5 * bate) }} />
      <div style={{ position: "absolute", left: 270, top: mix(480, 600, k), width: L, height: A + BARRA, transformOrigin: `50% ${A / 2}px`, transformStyle: "preserve-3d", transform: `scale(${mix(2, 1, k) * (1 + 0.035 * bate)}) rotateY(${k * mix(-20, 7, passo(t, 0.3, 3.6, (x) => x)) * vira}deg) rotateX(${3 * k}deg)` }}>
        {/* aparelho */}
        <div style={{ position: "absolute", inset: -17, borderRadius: 84, background: "linear-gradient(120deg,#8d8a96,#2a2830 18%,#17161b 60%,#6a6773)", boxShadow: `0 60px 140px rgba(0,0,0,.7), 0 0 120px rgba(${luz},${0.22 + 0.3 * bate})` }} />
        <div style={{ position: "absolute", inset: -11, borderRadius: 78, background: "#000" }} />
        <div style={{ position: "absolute", inset: 0, borderRadius: mix(0, 66, passo(t, 0, 0.3)), overflow: "hidden", background: "#000" }}>
          <div style={{ position: "absolute", left: 0, top: 0, width: L, height: A, overflow: "hidden", borderRadius: "0 0 22px 22px" }}>
            {telas.map(([de, tela], i) => {
              if (t < de || i < n - 1) return null;
              const e = i === 0 ? 1 : passo(t, de, de + 0.2, assenta);
              return <div key={i} style={{ position: "absolute", inset: 0, transform: `translateX(${(1 - e) * 100}%)` }}>{tela}</div>;
            })}
            <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: 150, background: "linear-gradient(180deg,rgba(0,0,0,.42),transparent)", opacity: k }} />
            <div style={{ position: "absolute", left: 22, right: 22, top: 26, display: "flex", gap: 6, opacity: k }}>
              {telas.map((x, i) => { const fim = telas[i + 1]?.[0] ?? 3.7; return <div key={i} style={{ flex: 1, height: 5, borderRadius: 3, background: "rgba(255,255,255,.38)", overflow: "hidden" }}><div style={{ width: `${passo(t, Math.max(0, x[0]), fim, (q) => q) * 100}%`, height: "100%", background: "#fff" }} /></div>; })}
            </div>
          </div>
          <div style={{ position: "absolute", left: 24, top: A + 24, width: 400, height: 76, borderRadius: 38, border: "2.5px solid rgba(255,255,255,.4)", ...txt, fontWeight: 500, fontSize: 28, letterSpacing: "-0.02em", lineHeight: "72px", paddingLeft: 28, boxSizing: "border-box", color: "rgba(255,255,255,.75)" }}>Enviar mensagem</div>
          <svg width={52} height={52} viewBox="0 0 24 24" style={{ position: "absolute", left: 456, top: A + 37 }}><path d="M12 20.5S3.5 15.6 3.5 9.4A4.6 4.6 0 0 1 12 6.9a4.6 4.6 0 0 1 8.5 2.5c0 6.2-8.5 11.1-8.5 11.1Z" fill="none" stroke="#fff" strokeWidth={1.9} strokeLinejoin="round" /></svg>
          {/* reflexo do vidro */}
          <div style={{ position: "absolute", inset: 0, background: "linear-gradient(112deg, rgba(255,255,255,.16), rgba(255,255,255,0) 34%)", opacity: k }} />
        </div>
      </div>
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(5,3,8,.9) 0%, rgba(5,3,8,.7) 24%, rgba(5,3,8,0) 34%, rgba(5,3,8,0) 80%, #050308 100%)", opacity: k }} />
      <Frase tam={112} y={190} linhas={[[{ s: "Agora imagina", t: v(2, 0) }], [{ s: "um assim", t: v(2, 2) }, { s: "com", t: v(2, 4) }], [{ s: "a sua marca.", t: v(2, 6), cor: LILAS }]]} />
    </AbsoluteFill>
  );
};
