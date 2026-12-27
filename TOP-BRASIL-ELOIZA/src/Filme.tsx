import { AbsoluteFill, Img, staticFile } from "remotion";
/** Um plano filmado em cinema/ (sequência de PNG, um por quadro, sem interpolação). `luz` clareia e aquece: o filme é animado, não solene. */
export const Plano: React.FC<{ nome: string; f: number; total: number; ext?: "png" | "jpg"; luz?: string; style?: React.CSSProperties }> = ({ nome, f, total, ext = "png", luz = ext === "png" ? "brightness(1.42) saturate(1.12)" : "brightness(1.13) saturate(1.2)", style }) => (
  <Img src={staticFile(`filme/${nome}/${String(Math.min(total - 1, Math.max(0, f))).padStart(4, "0")}.${ext}`)} style={{ position: "absolute", width: 1080, height: 1920, filter: luz, ...style }} />
);
export const Sombra: React.FC<{ y: number; h: number; k: number }> = ({ y, h, k }) => (
  <AbsoluteFill style={{ background: `radial-gradient(ellipse 760px ${h}px at 50% ${y}px, rgba(4,5,7,${k}) 0%, rgba(4,5,7,${k * 0.55}) 48%, rgba(4,5,7,0) 100%)` }} />
);
