/** Cena 3: identificação de cada veículo. Os nomes rolam como um tambor, no mesmo sentido das rodas. */
import { AbsoluteFill } from "remotion";
import { bezier, lim, passo } from "../cenas/base";
import { CORTE } from "../cenas/rodas";
import { COR } from "../dados/anuncio";
import { base, Titulo, useTempo } from "./Titulo";

const NOMES = ["Bike elétrica", "Moto", "Carro", "Caminhão"];
const TAM = 156, PASSO = 1.18 * TAM; // distância entre dois nomes no tambor
const ROLA = bezier(0.45, 0, 0.12, 1);
/** Quanto o tambor girou até o nome i no ponto x da tela (-0.5 a 0.5): a onda corre da esquerda para a direita, igual para quem sai e quem entra. */
const giro = (t: number, i: number, x: number) => {
  const fim = i === NOMES.length, de = i * CORTE - (i === 0 ? 0.08 : fim ? 0.4 : 0.13) + 0.09 * lim(x + 0.5);
  return passo(t, de, de + (fim ? 0.31 : 0.5), ROLA);
};

const Nome: React.FC<{ i: number }> = ({ i }) => {
  const t = useTempo(), de = i * CORTE, ate = de + CORTE, fim = i === NOMES.length - 1 ? 0.28 : 0;
  if (t < de - 0.14 || t > ate + 0.48) return null;
  const letras = [...NOMES[i]], y = (x: number) => (1 - giro(t, i, x) - giro(t, i + 1, x)) * PASSO;
  // borrão vertical do obturador, medido na própria rolagem
  const vel = Math.abs(giro(t + 1 / 120, i, 0) + giro(t + 1 / 120, i + 1, 0) - giro(t - 1 / 120, i, 0) - giro(t - 1 / 120, i + 1, 0)) * PASSO * 0.26, id = `rola-${i}`;
  const entra = passo(t, de + 0.06, de + 0.28), sai = passo(t, ate - 0.14 - fim, ate + 0.02 - fim);
  return (
    <>
      <svg width={0} height={0} style={{ position: "absolute" }}><filter id={id} x="-5%" y="-30%" width="110%" height="160%"><feGaussianBlur stdDeviation={`0 ${vel.toFixed(2)}`} /></filter></svg>
      <div style={{ ...base, position: "absolute", left: 0, right: 0, top: 292, textAlign: "center" }}>
        <div style={{ fontSize: 34, fontWeight: 600, letterSpacing: "0.02em", color: COR.laranja, opacity: entra * (1 - sai), transform: `translateY(${(1 - entra) * 14 - sai * 14}px)` }}>0{i + 1}</div>
        <div style={{ height: TAM * 1.26, marginTop: 6, overflow: "hidden", filter: vel > 0.05 ? `url(#${id})` : undefined, WebkitMaskImage: "linear-gradient(180deg, transparent 0, #000 12%, #000 90%, transparent 100%)" }}>
          <div style={{ fontSize: TAM, lineHeight: 1.2, fontWeight: 640, letterSpacing: "-0.042em", whiteSpace: "nowrap" }}>
            {letras.map((l, j) => <span key={j} style={{ display: "inline-block", whiteSpace: "pre", transform: `translateY(${y((j + 0.5 - letras.length / 2) / 13)}px)` }}>{l}</span>)}
          </div>
        </div>
      </div>
    </>
  );
};

export const Veiculos: React.FC = () => (
  <AbsoluteFill>{NOMES.map((_, i) => <Nome key={i} i={i} />)}</AbsoluteFill>
);

/** Fim da cena 3: "A Top Brasil tem proteção para você." (t = 0 no começo do plano dos quatro juntos) */
export const Promessa: React.FC = () => (
  <Titulo tam={122} y={300} sai={2.2} empurra={1.05} linhas={[
    [{ s: "A", t: 0.02 }, { s: "Top", t: 0.22 }, { s: "Brasil", t: 0.5 }],
    [{ s: "tem", t: 0.92 }, { s: "proteção", t: 1.1, cor: "laranja" }],
    [{ s: "para", t: 1.7 }, { s: "você.", t: 1.92 }],
  ]} />
);
