import { AbsoluteFill } from "remotion";
import { entre, passa, vai } from "./ritmo";
/** Barra a 45 graus do símbolo da marca: atravessa a tela e troca o plano por trás da luz. */
export const Corte45: React.FC<{ f: number; t: number; dur?: number; larg?: number; volta?: boolean; children: React.ReactNode }> = ({ f, t, dur = 13, larg = 660, volta, children }) => {
  if (f < t) return null;
  const g = entre(f, t - 1, t + dur - 1, passa), D = 2300, s = volta ? -1 : 1, x = s * (-D / 2 - 130 + (D + 260) * g), ativo = g < 1, c = Math.SQRT1_2, A = volta ? 3000 : -3000;
  return (
    <>
      <AbsoluteFill style={ativo ? { clipPath: `polygon(${[[A, -3000], [x, -3000], [x, 3000], [A, 3000]].map(([a, b]) => `${540 + a * c - b * c}px ${960 + a * c + b * c}px`).join(",")})` } : undefined}>{children}</AbsoluteFill>
      {ativo && <AbsoluteFill style={{ mixBlendMode: "screen" }}><div style={{ position: "absolute", left: 540, top: 960, transform: `rotate(45deg) translateX(${x}px)` }}>
        <div style={{ position: "absolute", left: -larg / 2, width: larg, top: -1700, height: 3400, background: "linear-gradient(90deg, rgba(255,90,10,0) 0%, rgba(255,96,14,.26) 34%, rgba(255,120,36,.92) 48%, #fff3e6 50%, rgba(255,120,36,.92) 52%, rgba(255,96,14,.26) 66%, rgba(255,90,10,0) 100%)" }} /></div></AbsoluteFill>}
    </>
  );
};
/** Chicote de câmera: os dois planos correm juntos e o borrão segue a velocidade. `eixo` x ou y. */
export const Chicote: React.FC<{ f: number; t: number; eixo?: "x" | "y"; sinal?: 1 | -1; de: React.ReactNode; para: React.ReactNode }> = ({ f, t, eixo = "x", sinal = 1, de, para }) => {
  const A = t - 5, B = t + 7;
  if (f < A) return <>{de}</>; if (f >= B) return <>{para}</>;
  const p = entre(f + 0.5, A, B, passa), v = Math.abs(entre(f + 1, A, B, passa) - entre(f, A, B, passa)), L = eixo === "x" ? 1080 : 1920, d = -sinal * p * L, b = Math.min(120, v * L * 0.34), id = `ch${t}`;
  const tr = (o: number) => (eixo === "x" ? `translateX(${d + o}px)` : `translateY(${d + o}px)`);
  return (
    <AbsoluteFill style={{ filter: b > 1 ? `url(#${id})` : undefined }}>
      <svg width={0} height={0} style={{ position: "absolute" }}><filter id={id} x="-15%" y="-15%" width="130%" height="130%" colorInterpolationFilters="sRGB"><feGaussianBlur stdDeviation={eixo === "x" ? `${b} 0` : `0 ${b}`} edgeMode="duplicate" /></filter></svg>
      <AbsoluteFill style={{ transform: tr(0) }}>{de}</AbsoluteFill><AbsoluteFill style={{ transform: tr(sinal * L) }}>{para}</AbsoluteFill>
    </AbsoluteFill>
  );
};
/** Fenda de luz horizontal: o clarão se abre e revela o próximo plano. */
export const Fenda: React.FC<{ f: number; t: number; y: number; children: React.ReactNode }> = ({ f, t, y, children }) => {
  const k = entre(f, t - 1, t + 9, passa), brilho = entre(f, t - 9, t, passa) * (1 - entre(f, t + 3, t + 16, vai)), yS = y + (-230 - y) * k, yI = y + (2150 - y) * k;
  return (
    <>
      {f >= t && <AbsoluteFill style={{ maskImage: k < 1 ? `linear-gradient(180deg, transparent ${yS - 110}px, #000 ${yS + 110 * k}px, #000 ${yI - 110 * k}px, transparent ${yI + 110}px)` : undefined }}>{children}</AbsoluteFill>}
      {brilho > 0.004 && <AbsoluteFill style={{ mixBlendMode: "screen", opacity: brilho }}>{[yS, yI].map((v, i) => <div key={i} style={{ position: "absolute", left: -100, right: -100, top: v - 210, height: 420, background: "radial-gradient(ellipse 88% 50% at 50% 50%, #fff6ea 0%, rgba(255,190,120,.72) 9%, rgba(255,120,36,.30) 30%, rgba(255,90,10,0) 70%)" }} />)}</AbsoluteFill>}
    </>
  );
};
