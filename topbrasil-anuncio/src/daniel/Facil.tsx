/** Tira a dúvida que trava a compra: quem contrata não grava e não aparece. */
import { AbsoluteFill } from "remotion";
import { assenta, passo, pulso } from "../cenas/base";
import { CENA, dita, Frase, LILAS, useTempo } from "./base";

const Icone: React.FC<{ y: number; entra: number; risca: number; children: React.ReactNode }> = ({ y, entra, risca, children }) => {
  const t = useTempo(), k = passo(t, entra, entra + 0.5, assenta), r = passo(t, risca, risca + 0.2, assenta), b = pulso(t, risca + 0.04, 0.05, 0.28);
  return (
    <svg width={340} height={340} viewBox="-170 -170 340 340" style={{ position: "absolute", left: 370, top: y, overflow: "visible", opacity: passo(t, entra, entra + 0.12), transform: `translateY(${(1 - k) * 60}px) scale(${1 - 0.05 * b})` }}>
      <g opacity={1 - 0.62 * r}>{children}</g>
      {r > 0 && <><path d={`M-150 -128L${-150 + 300 * r} ${-128 + 256 * r}`} stroke="#050308" strokeWidth={46} strokeLinecap="round" /><path d={`M-150 -128L${-150 + 300 * r} ${-128 + 256 * r}`} stroke={LILAS} strokeWidth={20} strokeLinecap="round" style={{ filter: `drop-shadow(0 0 ${10 + 40 * b}px rgba(139,77,255,.9))` }} /></>}
    </svg>
  );
};

export const Facil: React.FC = () => {
  const v = (p: number) => dita(6, p) - CENA.facil;
  return (
    <AbsoluteFill style={{ background: "radial-gradient(80% 46% at 50% 50%, #1A0D36, #050308 100%)" }}>
      <Icone y={250} entra={0.02} risca={v(3)}>
        <rect x={-150} y={-88} width={206} height={176} rx={36} fill="#fff" /><path d="M76 -26 142 -72Q152 -78 152 -66V66Q152 78 142 72L76 26Z" fill="#fff" /><circle cx={-104} cy={-46} r={15} fill="#E5383B" />
      </Icone>
      <Frase tam={100} y={630} linhas={[[{ s: "Você não", t: v(0) }, { s: "grava", t: v(2) }, { s: "nada.", t: v(3), cor: LILAS }]]} />
      <Icone y={890} entra={v(4) - 0.12} risca={v(7)}><circle cy={-62} r={70} fill="#fff" /><path d="M-132 140C-132 62 -78 30 0 30S132 62 132 140Z" fill="#fff" /></Icone>
      <Frase tam={108} y={1268} linhas={[[{ s: "Nem precisa", t: v(5) }], [{ s: "aparecer.", t: v(7), cor: LILAS }]]} />
    </AbsoluteFill>
  );
};
