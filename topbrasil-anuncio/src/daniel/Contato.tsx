/** Fechamento: a pergunta, a mensagem pronta para enviar e o número. Fica na tela por sete segundos. */
import { AbsoluteFill, Img, staticFile } from "remotion";
import { assenta, bezier, cruza, mix, passo, pulso } from "../cenas/base";
import { WhatsApp } from "../marca/WhatsApp";
import { CENA, CONTATO, dita, Frase, LILAS, ROXO, txt, useTempo } from "./base";

export const Contato: React.FC = () => {
  const t = useTempo(), v = (p: number) => dita(8, p) - CENA.contato, M = CONTATO.mensagem;
  const abre = passo(t, 0.04, 0.6, bezier(0.6, 0, 0.12, 1)), entra = (de: number): React.CSSProperties => { const k = passo(t, de, de + 0.6, assenta); return { opacity: passo(t, de, de + 0.18), transform: `translateY(${(1 - k) * 50}px)` }; };
  const zap = pulso(t, v(5) + 0.1, 0.12, 0.4), cta = pulso(t, v(14) + 0.1, 0.18, 0.45) + 0.7 * pulso(t, 5.9, 0.2, 0.45), brilho = passo(t, v(11), v(11) + 0.9, cruza), brilho2 = passo(t, 5.6, 6.5, cruza);
  const letras = Math.round(passo(t, v(6) - 0.15, v(10) + 0.42, (q) => q) * M.length), foi = passo(t, v(10) + 0.5, v(10) + 0.75, assenta), digitando = t > 1 && foi === 0;
  return (
    <AbsoluteFill style={{ background: `linear-gradient(160deg,#9B5CFF,${ROXO} 50%,#4A17B0)`, overflow: "hidden" }}>
      <AbsoluteFill style={{ background: "#050505", clipPath: `inset(${(1 - abre) * 100}% 0 0 0)` }}>
        <Img src={staticFile("placas/vitrine/0305.png")} style={{ position: "absolute", left: 160, top: -72, width: 760, transform: `scale(${mix(1.12, 1, passo(t, 0, 1.4, assenta)) + 0.006 * t})`, transformOrigin: "50% 56%", maskImage: "linear-gradient(90deg, transparent, #000 13%, #000 87%, transparent)" }} />
        <AbsoluteFill style={{ background: "linear-gradient(180deg, #050505 0%, rgba(5,5,5,.8) 19%, rgba(5,5,5,0) 25%, rgba(5,5,5,0) 51%, #050505 57%)" }} />
        <AbsoluteFill style={{ background: "radial-gradient(80% 30% at 50% 100%, rgba(124,58,237,.6), rgba(124,58,237,0))" }} />
      </AbsoluteFill>
      <Frase tam={120} y={180} linhas={[[{ s: "Quer um", t: 0.14 }, { s: "assim", t: 0.22, cor: LILAS }], [{ s: "pra sua empresa?", t: 0.34 }]]} />
      {/* a mensagem que a pessoa só precisa enviar */}
      <div style={{ position: "absolute", left: 60, top: 1024, width: 960, height: 124, display: "flex", gap: 20, alignItems: "center", ...entra(0.9) }}>
        <div style={{ flex: 1, height: 116, borderRadius: 58, background: foi > 0.5 ? "#0B6B4F" : "#1D2529", boxShadow: "0 24px 60px rgba(0,0,0,.5)", display: "flex", alignItems: "center", paddingLeft: 42, overflow: "hidden" }}>
          <span style={{ ...txt, fontSize: 45, fontWeight: 500, letterSpacing: "-0.035em", color: letras ? "#fff" : "rgba(255,255,255,.5)" }}>{letras ? M.slice(0, letras) : "Mensagem"}</span>
          {digitando && letras > 0 && <span style={{ width: 4, height: 54, marginLeft: 6, background: "#25D366", opacity: Math.floor(t * 4) % 2 && letras === M.length ? 0 : 1 }} />}
        </div>
        <div style={{ width: 116, height: 116, flex: "none", borderRadius: "50%", background: "#25D366", display: "flex", alignItems: "center", justifyContent: "center", transform: `scale(${1 - 0.16 * pulso(t, v(10) + 0.5, 0.06, 0.2)})` }}><svg width={56} height={56} viewBox="0 0 24 24" style={{ transform: `translate(${4 + 90 * passo(foi, 0, 0.5) - 90 * passo(foi, 0.5, 1)}px)`, opacity: foi > 0 && foi < 1 ? 0.4 : 1 }}><path d="M3 20.5 22 12 3 3.5V10l12 2-12 2Z" fill="#fff" /></svg></div>
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 1194, height: 126, display: "flex", alignItems: "center", justifyContent: "center", gap: 24, ...entra(0.6) }}>
        <WhatsApp tam={100} style={{ transform: `scale(${1 + 0.18 * zap}) rotate(${-8 * zap}deg)`, filter: zap > 0.02 ? `drop-shadow(0 0 ${28 * zap}px rgba(37,211,102,.8))` : undefined }} />
        <span style={{ ...txt, fontSize: 110, letterSpacing: "-0.05em" }}>{CONTATO.whatsapp}</span>
      </div>
      <div style={{ position: "absolute", left: 110, width: 860, top: 1352, height: 132, borderRadius: 66, background: `linear-gradient(180deg,#9458FF,${ROXO})`, overflow: "hidden", display: "flex", alignItems: "center", justifyContent: "center", ...entra(0.74), scale: `${1 + 0.035 * cta}` }}>
        <span style={{ ...txt, fontSize: 66, letterSpacing: "-0.035em" }}>{CONTATO.chamada}</span>
        {[brilho, brilho2].map((b, i) => <div key={i} style={{ position: "absolute", top: 0, bottom: 0, width: 200, left: mix(-260, 940, b), background: "linear-gradient(100deg,transparent,rgba(255,255,255,.5),transparent)", transform: "skewX(-16deg)" }} />)}
      </div>
      <div style={{ position: "absolute", left: 60, right: 60, top: 1518, display: "flex", justifyContent: "center", alignItems: "baseline", gap: 22, ...entra(0.86) }}><span style={{ ...txt, fontSize: 50 }}>{CONTATO.nome}</span><span style={{ ...txt, fontSize: 42, fontWeight: 500, letterSpacing: "-0.03em", color: "rgba(255,255,255,.8)" }}>{CONTATO.instagram}</span></div>
    </AbsoluteFill>
  );
};
