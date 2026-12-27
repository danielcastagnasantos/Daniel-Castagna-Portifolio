import { AbsoluteFill } from "remotion";
import { CONTATO, COR } from "./dados";
import { Marca } from "./Final";
import { Plano } from "./Filme";
import { WHATSAPP } from "./marca/icones";
import { FONTE } from "./Texto";
/** Capa do post: tudo que importa fica dentro do recorte 3:4 da grade do Instagram (y de 240 a 1680). */
export const Capa: React.FC = () => (
  <AbsoluteFill style={{ background: "#050608", fontFamily: FONTE, color: "#fff", textAlign: "center" }}>
    <Plano nome="frontal" f={98} total={99} />
    <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(5,6,8,.86) 0%, rgba(5,6,8,.66) 36%, rgba(5,6,8,0) 50%, rgba(5,6,8,0) 62%, rgba(5,6,8,.88) 80%, rgba(5,6,8,.95) 100%)" }} />
    <Marca a={200} lado={200} top={246} />
    <div style={{ position: "absolute", left: 0, right: 0, top: 466, fontSize: 119, lineHeight: 1.04, letterSpacing: "-0.045em", fontVariationSettings: '"wght" 680, "opsz" 32' }}>Toda conquista<br />merece <span style={{ color: COR.claro }}>proteção.</span></div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1512 - CONTATO.tamCapa, fontSize: CONTATO.tamCapa, letterSpacing: "0.01em", lineHeight: 1, fontVariationSettings: '"wght" 760, "opsz" 32' }}>{CONTATO.nome}</div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1516, fontSize: 45, letterSpacing: "-0.02em", color: "rgba(255,255,255,.86)", fontVariationSettings: '"wght" 500, "opsz" 32' }}>{CONTATO.cargo}</div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1588, display: "flex", justifyContent: "center", alignItems: "center", fontSize: 66, letterSpacing: "-0.03em", fontVariationSettings: '"wght" 700, "opsz" 32' }}><svg width={60} height={60} viewBox="0 0 24 24" style={{ marginRight: 18 }}><path d={WHATSAPP} fill={COR.whatsapp} /></svg>{CONTATO.whatsapp}</div>
  </AbsoluteFill>
);
