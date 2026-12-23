/** Capa vertical. Tudo o que importa fica entre y = 240 e y = 1680, a área que sobra na grade do perfil (3:4). */
import { AbsoluteFill } from "remotion";
import { COR, type Props } from "../dados/anuncio";
import { Logo } from "../marca/Logo";
import { WhatsApp } from "../marca/WhatsApp";
import { Placa } from "./Placa";
import { base } from "./Titulo";

export const Capa: React.FC<Pick<Props, "placas" | "pasta" | "consultora" | "cargo" | "telefone">> = ({ placas, pasta, consultora, cargo, telefone }) => (
  <AbsoluteFill style={{ background: "#000", overflow: "hidden" }}>
    <Placa plano="capa" placas={placas} pasta={pasta} />
    <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(0,0,0,.55) 0%, rgba(0,0,0,0) 34%, rgba(0,0,0,0) 66%, rgba(0,0,0,.72) 100%)" }} />
    <div style={{ ...base, position: "absolute", left: 0, right: 0, top: 250, textAlign: "center", fontSize: 128, lineHeight: 1.04, fontWeight: 660, letterSpacing: "-0.042em" }}>
      Você conquistou.<br /><span style={{ color: COR.laranja }}>Agora, proteja.</span>
    </div>
    <div style={{ position: "absolute", left: 60, width: 960, top: 1412, height: 256, borderRadius: 46, background: COR.laranja, boxShadow: "0 30px 90px rgba(235,102,9,.28), inset 0 1px 0 rgba(255,255,255,.28)" }}>
      <Logo largura={286} style={{ position: "absolute", left: 44, top: 43 }} />
      <div style={{ position: "absolute", left: 376, top: 44, bottom: 44, width: 2, background: "rgba(0,0,0,.22)" }} />
      <div style={{ ...base, position: "absolute", left: 416, top: 35, color: "#0A0A0B", whiteSpace: "nowrap" }}>
        <div style={{ fontSize: 58, lineHeight: "62px", fontWeight: 760, letterSpacing: "-0.036em" }}>{consultora}</div>
        <div style={{ fontSize: 29, lineHeight: "42px", fontWeight: 580, letterSpacing: "-0.012em" }}>{cargo}</div>
        <div style={{ marginTop: 14, display: "flex", alignItems: "center", gap: 14 }}>
          <WhatsApp tam={54} cor="#fff" /><span style={{ fontSize: 56, lineHeight: "62px", fontWeight: 780, letterSpacing: "-0.036em", color: "#fff" }}>{telefone}</span>
        </div>
      </div>
    </div>
  </AbsoluteFill>
);
