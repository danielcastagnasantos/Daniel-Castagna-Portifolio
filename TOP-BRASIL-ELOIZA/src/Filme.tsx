import { AbsoluteFill, Img, staticFile } from "remotion";
/** Um plano filmado em cinema/ (sequência de PNG, um por quadro, sem interpolação). */
export const Plano: React.FC<{ nome: string; f: number; total: number; ext?: "png" | "jpg"; style?: React.CSSProperties }> = ({ nome, f, total, ext = "png", style }) => (
  <Img src={staticFile(`filme/${nome}/${String(Math.min(total - 1, Math.max(0, f))).padStart(4, "0")}.${ext}`)} style={{ position: "absolute", width: 1080, height: 1920, ...style }} />
);
export const Sombra: React.FC<{ y: number; h: number; k: number }> = ({ y, h, k }) => (
  <AbsoluteFill style={{ background: `radial-gradient(ellipse 760px ${h}px at 50% ${y}px, rgba(4,5,7,${k}) 0%, rgba(4,5,7,${k * 0.55}) 48%, rgba(4,5,7,0) 100%)` }} />
);
