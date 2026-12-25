/** Cena 5: quem faz e como chamar. Nome e número ficam na tela por mais de seis segundos. */
import { AbsoluteFill, Img, staticFile } from "remotion";
import { assenta, bezier, cruza, mix, passo, pulso } from "../cenas/base";
import { WhatsApp } from "../marca/WhatsApp";
import { CENA, CONTATO, dita, Frase, LILAS, ROXO, txt, useTempo } from "./base";

export const Contato: React.FC<{ parado?: boolean }> = ({ parado }) => {
  const agora = useTempo(), t = parado ? 5 : agora, v = (p: number) => dita(5, p) - CENA.contato;
  const abre = passo(t, 0.06, 0.8, bezier(0.6, 0, 0.12, 1)), entra = (de: number): React.CSSProperties => { const k = passo(t, de, de + 0.6, assenta); return { opacity: passo(t, de, de + 0.18), transform: `translateY(${(1 - k) * 50}px)` }; };
  const zap = parado ? 0 : pulso(t, v(5) + 0.1, 0.12, 0.4), cta = parado ? 0 : pulso(t, v(10) + 0.1, 0.18, 0.45), brilho = passo(t, v(7), v(7) + 0.9, cruza);
  return (
    <AbsoluteFill style={{ background: `linear-gradient(160deg,#9B5CFF,${ROXO} 50%,#4A17B0)`, overflow: "hidden" }}>
      <AbsoluteFill style={{ background: "#050505", clipPath: `inset(${(1 - abre) * 100}% 0 0 0)` }}>
        <Img src={staticFile("daniel/retrato.jpg")} style={{ position: "absolute", left: 0, top: -70, width: 1080, transform: `scale(${mix(1.12, 1.0, passo(t, 0, 5.5, assenta)) + 0.004 * t})`, transformOrigin: "50% 38%" }} />
        <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(5,5,5,.5) 0%, rgba(5,5,5,0) 14%, rgba(5,5,5,0) 38%, rgba(5,5,5,.72) 50%, #050505 60%)" }} />
        <AbsoluteFill style={{ background: "radial-gradient(70% 26% at 50% 100%, rgba(124,58,237,.55), rgba(124,58,237,0))" }} />
      </AbsoluteFill>
      <Frase tam={132} y={902} linhas={[[{ s: "Quer um", t: parado ? -1 : 0.34 }, { s: "anúncio", t: parado ? -1 : 0.42 }], [{ s: "assim?", t: parado ? -1 : 0.54, cor: LILAS }]]} />
      <div style={{ position: "absolute", left: 60, right: 60, top: 1206, display: "flex", justifyContent: "center", alignItems: "baseline", gap: 24, ...entra(0.62) }}><span style={{ ...txt, fontSize: 58 }}>{CONTATO.nome}</span><span style={{ ...txt, fontSize: 44, fontWeight: 500, letterSpacing: "-0.03em", color: "rgba(255,255,255,.78)" }}>{CONTATO.instagram}</span></div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 1294, height: 120, display: "flex", alignItems: "center", justifyContent: "center", gap: 24, ...entra(0.72) }}>
        <WhatsApp tam={96} style={{ transform: `scale(${1 + 0.18 * zap}) rotate(${-8 * zap}deg)`, filter: zap > 0.02 ? `drop-shadow(0 0 ${28 * zap}px rgba(37,211,102,.8))` : undefined }} />
        <span style={{ ...txt, fontSize: 106, letterSpacing: "-0.05em" }}>{CONTATO.whatsapp}</span>
      </div>
      <div style={{ position: "absolute", left: 130, width: 820, top: 1456, height: 124, borderRadius: 60, background: `linear-gradient(180deg,#9458FF,${ROXO})`, overflow: "hidden", display: "flex", alignItems: "center", justifyContent: "center", ...entra(0.84) }}>
        <span style={{ ...txt, fontSize: 60, letterSpacing: "-0.035em", transform: `scale(${1 + 0.06 * cta})` }}>{CONTATO.chamada}</span>
        <div style={{ position: "absolute", top: 0, bottom: 0, width: 200, left: mix(-260, 900, brilho), background: "linear-gradient(100deg,transparent,rgba(255,255,255,.5),transparent)", transform: "skewX(-16deg)" }} />
      </div>
    </AbsoluteFill>
  );
};
