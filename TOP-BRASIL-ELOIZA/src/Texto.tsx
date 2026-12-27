import { entre, mix, pousa, sai, vai } from "./ritmo";
export const FONTE = "InterEloiza";
type Fala = { p: string; t: number; forte?: boolean };

/** Legenda da narração: a frase inteira já se lê sem som; cada palavra acende quando é dita. */
export const Legenda: React.FC<{ f: number; de: number; ate: number; falas: Fala[] }> = ({ f, de, ate, falas }) => {
  if (f < de - 6 || f >= ate) return null;
  const fim = entre(f, ate - 9, ate, vai);
  return (
    <div style={{ position: "absolute", left: 60, right: 60, top: 1462, textAlign: "center", fontFamily: FONTE, fontSize: 61, lineHeight: 1.2, letterSpacing: "-0.022em", color: "#fff", opacity: entre(f, de - 6, de + 8) * (1 - fim), transform: `translateY(${-10 * fim}px)`, whiteSpace: "nowrap", textShadow: "0 2px 22px rgba(0,0,0,.75), 0 0 3px rgba(0,0,0,.5)" }}>
      {falas.map((w, i) => { const k = entre(f, w.t - 5, w.t + 17, pousa); return (
        <span key={i} style={{ display: "inline-block", marginRight: "0.25em", fontVariationSettings: `"wght" ${w.forte ? 700 : 500}, "opsz" 32`, opacity: mix(0.3, 1, k), transform: `translateY(${mix(7, 0, k)}px)` }}>{w.p}</span>); })}
    </div>
  );
};

/** Título: sobe por trás de uma máscara; a luz laranja atravessa a palavra-chave. */
export const Titulo: React.FC<{ f: number; t: number; ate?: number; linhas?: string[][]; chave?: string; tam?: number; topo?: number }> = ({ f, t, ate = 1e6, linhas = [["Quanto", "vale"], ["a", "sua", "conquista?"]], chave = "conquista?", tam = 114, topo = 352 }) => {
  if (f < t || f >= ate) return null; let n = 0; const total = linhas.flat().length, luz = entre(f, t + 16, t + 62, vai);
  return (
    <div style={{ position: "absolute", left: 40, right: 40, top: topo, textAlign: "center", fontFamily: FONTE, fontSize: tam, lineHeight: 1.06, letterSpacing: "-0.045em", color: "#fff", fontVariationSettings: '"wght" 620, "opsz" 32', transform: `scale(${mix(1, 1.018, entre(f, t, t + 100))})`, filter: "drop-shadow(0 3px 26px rgba(0,0,0,.45))" }}>
      {linhas.map((l, i) => (
        <div key={i} style={{ whiteSpace: "nowrap" }}>
          {l.map((p, j) => { const q = n++, a = t + q * 3, s = ate - 13 + q * (5 / total), k = entre(f, a, a + 32, pousa), v = (entre(f + 1, a, a + 32, pousa) - k) * tam * 1.2, x = entre(f, s, s + 8, sai), alvo = p === chave;
            return (
              <span key={p} style={{ display: "inline-block", overflow: "hidden", padding: "0.05em 0.06em 0.2em", margin: "-0.05em 0 -0.2em", marginRight: j < l.length - 1 ? "0.13em" : 0, verticalAlign: "top" }}>
                <span style={{ display: "inline-block", transform: `translateY(${mix(118, 0, k) - 118 * x}%) rotate(${mix(5, 0, k)}deg)`, transformOrigin: "0 100%", filter: v > 0.6 ? `blur(${Math.min(5, v * 0.35)}px)` : undefined,
                  ...(alvo ? { backgroundImage: "linear-gradient(100deg, #ff6a13 0%, #ff8a3c 44%, #ffe9d8 49.5%, #fff 53%, #fff 100%)", backgroundSize: "320% 100%", backgroundPosition: `${mix(100, 8, luz)}% 0`, WebkitBackgroundClip: "text", backgroundClip: "text", color: "transparent" } : {}) }}>{p}</span>
              </span>); })}
        </div>))}
    </div>
  );
};
