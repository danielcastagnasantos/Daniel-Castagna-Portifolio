import { AbsoluteFill, Img, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { PLANOS } from "../cenas";
import { Plano3D } from "./Plano3D";

/** Plano 3D do anúncio: quadro já renderizado (rápido) ou cálculo ao vivo (editável). */
export const Placa: React.FC<{ plano: string; placas: boolean; pasta: string }> = ({ plano, placas, pasta }) => {
  const quadro = useCurrentFrame(), { fps } = useVideoConfig();
  if (!placas) return <Plano3D plano={plano} />;
  const n = Math.max(0, Math.min(quadro, Math.round(PLANOS[plano].dur * fps) - 1));
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Img src={staticFile(`${pasta}/${plano}/${String(n).padStart(4, "0")}.png`)} style={{ width: "100%", height: "100%" }} pauseWhenLoading />
    </AbsoluteFill>
  );
};
