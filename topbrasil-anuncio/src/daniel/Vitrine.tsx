/** Cena 2: os quatro veículos. Uma leitura de luz troca o quadro final pela malha 3D que existe por baixo, e volta. */
import { AbsoluteFill, Img, staticFile } from "remotion";
import { bezier, lim, mix, passo } from "../cenas/base";
import { useTempo } from "./base";

const q = (t: number, max: number) => String(Math.round(lim(t * 60, 0, max))).padStart(4, "0");
const Imagem: React.FC<{ src: string; style?: React.CSSProperties }> = ({ src, style }) => <Img src={staticFile(src)} pauseWhenLoading style={{ position: "absolute", width: 1080, height: 1920, ...style }} />;

export const Vitrine: React.FC<{ soma?: number }> = ({ soma = 0 }) => {
  const t = useTempo() + soma, curva = bezier(0.45, 0, 0.3, 1);
  const vai = mix(-60, 1140, passo(t, 0.9, 1.78, curva)), volta = mix(-60, 1140, passo(t, 2.42, 2.96, curva)), linha = t < 2.1 ? vai : volta;
  const temMalha = vai > -60 && volta < 1140, temFinal = vai < 1140 || volta > -60;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      {temFinal && <Imagem src={`placas/vitrine/${q(t, 251)}.png`} />}
      {temMalha && (
        <AbsoluteFill style={{ clipPath: `polygon(${Math.max(0, volta)}px 0, ${Math.max(0, vai)}px 0, ${Math.max(0, vai)}px 1920px, ${Math.max(0, volta)}px 1920px)`, background: "#050308" }}>
          <Imagem src={`placas/malha-p/${q(t, 185)}.png`} />
          <Imagem src={`placas/malha-p/${q(t, 185)}.png`} style={{ filter: "blur(9px) brightness(1.7)", mixBlendMode: "screen", opacity: 0.8 }} />
        </AbsoluteFill>
      )}
      {linha > -60 && linha < 1140 && (
        <div style={{ position: "absolute", top: 0, bottom: 0, left: linha - 130, width: 260, background: "linear-gradient(90deg, rgba(139,77,255,0), rgba(139,77,255,.34) 47%, #efe4ff 49.4%, #fff 50%, #efe4ff 50.6%, rgba(139,77,255,.34) 53%, rgba(139,77,255,0))", mixBlendMode: "screen" }} />
      )}
    </AbsoluteFill>
  );
};
