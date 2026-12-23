import { siWhatsapp } from "simple-icons";
import { COR } from "../dados/anuncio";

/** Símbolo oficial do WhatsApp, no verde da marca. */
export const WhatsApp: React.FC<{ tam: number; cor?: string; style?: React.CSSProperties }> = ({ tam, cor = COR.whatsapp, style }) => (
  <svg width={tam} height={tam} viewBox="0 0 24 24" style={style}><path d={siWhatsapp.path} fill={cor} /></svg>
);
