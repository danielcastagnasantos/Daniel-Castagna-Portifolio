/** Passagem pelo símbolo e cena 5. */
import { AbsoluteFill, interpolateColors, staticFile, useCurrentFrame } from "remotion";
import { acelera, assenta, bezier, contornoSimbolo, cruza, lim, mix, passo, projetar, pulso, SIMBOLO } from "../cenas/base";
import { camJuntos, noChao } from "../cenas/juntos";
import { COR, type Props } from "../dados/anuncio";
import { OBTURADOR } from "../estudio/tipos";
import { CAIXA, Letras, S, Simbolo } from "../marca/Logo";
import { WhatsApp } from "../marca/WhatsApp";
import { base, useTempo } from "./Titulo";

const CAMADAS = 7;
/**
 * O símbolo desenhado no chão, registrado sobre o 3D ponto a ponto, enche de laranja e
 * avança até tomar a tela. t = 0 no começo do plano dos quatro juntos.
 */
export const Passagem: React.FC = () => {
  const t = useTempo();
  if (t < 6.4) return null;
  const cam = camJuntos(Math.min(t + OBTURADOR / 2, 7.3)), // mesmo instante do 3D: o meio da exposição
     px = (x: number, y: number) => { const p = projetar(cam, noChao(x, y)); return `${p.x.toFixed(2)} ${p.y.toFixed(2)}`; };
  const cor = passo(t, 6.86, 7.16, bezier(0.5, 0, 0.7, 1)), traco = passo(t, 6.45, 6.85) * (1 - passo(t, 6.98, 7.08));
  const d = `M${contornoSimbolo.map(([x, y]) => px(x, y)).join("L")}Z` + [1, -1].map((s) => `M${Array.from({ length: 48 }, (_, i) => { const a = (i / 48) * 2 * Math.PI; return px(Math.cos(a) * SIMBOLO.raio, s * SIMBOLO.dist + Math.sin(a) * SIMBOLO.raio); }).join("L")}Z`).join("");
  const c = projetar(cam, noChao(0, 0)), escala = (q: number) => Math.exp(2.75 * passo(q, 7.08, 7.46, bezier(0.6, 0, 0.86, 0.62)));
  const obt = 0.5 / 60, ks = Array.from({ length: CAMADAS }, (_, i) => escala(t + obt * (i / (CAMADAS - 1) - 0.5))).sort((a, b) => b - a), parado = ks[0] - ks[CAMADAS - 1] < 1e-3;
  return (
    <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
      {/* o estúdio apaga enquanto o símbolo enche: quando ele avança, só existe a marca */}
      <rect width={1080} height={1920} fill="#000" opacity={passo(t, 6.96, 7.16)} />
      <g fill={COR.laranja} fillOpacity={cor}>
        {(parado ? ks.slice(0, 1) : ks).map((k, i) => <path key={i} d={d} opacity={parado ? 1 : 1 / (CAMADAS - i)} transform={`translate(${c.x} ${c.y}) scale(${k}) translate(${-c.x} ${-c.y})`} />)}
      </g>
      <path d={d} fill="none" stroke="#FFB27A" strokeWidth={5} strokeLinejoin="round" opacity={traco} />
    </svg>
  );
};

/** Granulado de filme: liga a cena lisa ao resto do anúncio e impede faixas no degradê. */
export const Grao: React.FC<{ forca: number }> = ({ forca }) => {
  const f = useCurrentFrame();
  return <AbsoluteFill style={{ backgroundImage: `url(${staticFile("grao.png")})`, backgroundPosition: `${(f * 197) % 512}px ${(f * 331) % 512}px`, mixBlendMode: "soft-light", opacity: forca * 4 }} />;
};

const TEXTO: React.CSSProperties = { ...base, position: "absolute", left: 0, right: 0, textAlign: "center", whiteSpace: "nowrap" };

/** Cena 5. t = 0 em 18,0 s da versão A. */
export const Conversao: React.FC<Pick<Props, "consultora" | "cargo" | "telefone" | "chamada"> & { fim: number }> = ({ consultora, cargo, telefone, chamada, fim }) => {
  const t = useTempo();
  // 1. o símbolo se constrói no centro, girando como uma roda que para
  const ergue = passo(t, 0.54, 1.06, cruza), largura = 436, e = largura / (CAIXA.x1 - CAIXA.x), topo = 262;
  const x0 = 540 - ((CAIXA.x + CAIXA.x1) / 2) * e, y0 = topo - CAIXA.y * e;
  const cx = mix(540, x0 + S.cx * e, ergue), cy = mix(960, y0 + S.cy * e, ergue), L = mix(470, S.L * e, ergue) * (1 + 0.05 * (1 - passo(t, 0.02, 0.6, assenta)));
  const barra = [0, 1, 2].map((i) => passo(t, 0.03 + i * 0.05, 0.4 + i * 0.05, assenta)) as [number, number, number], ponto = passo(t, 0.24, 0.6, assenta), giro = -120 * (1 - passo(t, 0.02, 0.66, assenta));
  // 2. entradas
  const sobe = (de: number, d = 0.62) => passo(t, de, de + d, assenta), entra = (de: number, dy = 34): React.CSSProperties => ({ opacity: passo(t, de, de + 0.22), transform: `translateY(${(1 - sobe(de)) * dy}px)`, filter: sobe(de) < 0.99 ? `blur(${(1 - sobe(de)) * 9}px)` : undefined });
  const cartao = passo(t, 0.7, 1.24, assenta), botao = passo(t, 1.02, 1.54, assenta);
  // 3. ênfases junto com a voz
  const zap = pulso(t, 1.84, 0.12, 0.34), cta = pulso(t, 2.8, 0.2, 0.42), brilho = passo(t, 2.72, 3.6, cruza), fecho = pulso(t, 5.31, 0.05, 0.4);
  const respira = 1 + 0.012 * Math.sin(Math.max(0, t - 3.6) * Math.PI * 1.6667) * passo(t, 3.6, 4.2) * (1 - passo(t, fim - 0.6, fim - 0.3));
  return (
    <AbsoluteFill style={{ background: COR.laranja }}>
      <AbsoluteFill style={{ background: "radial-gradient(120% 62% at 50% 30%, rgba(255,150,60,.34), rgba(235,102,9,0) 62%), linear-gradient(180deg, rgba(0,0,0,0) 58%, rgba(120,34,0,.26) 100%)", opacity: passo(t, 0.2, 1) }} />
      <Grao forca={0.05 * passo(t, 0, 0.5)} />
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
        <g transform={`translate(${x0} ${y0}) scale(${e})`}><Letras k={(i, l) => passo(t, 0.72 + (l === "top" ? 0 : l === "brasil" ? 0.08 : 0.2) + i * (l === "protecao" ? 0.012 : 0.03), 1.18 + (l === "top" ? 0 : l === "brasil" ? 0.08 : 0.2) + i * (l === "protecao" ? 0.012 : 0.03), assenta)} /></g>
        <g transform={`translate(${cx} ${cy}) rotate(${giro}) scale(${1 + 0.06 * fecho})`}><Simbolo L={L} barra={barra} ponto={ponto} /></g>
      </svg>
      {["PROTEJA SUA", "CONQUISTA."].map((s, i) => (
        <div key={s} style={{ ...TEXTO, top: 566 + i * 122, fontSize: 126, lineHeight: "122px", fontWeight: 800, letterSpacing: "-0.04em", ...entra(0.6 + i * 0.08, 46) }}>{s}</div>
      ))}
      <div style={{ position: "absolute", left: 72, width: 936, top: 858, height: 372, borderRadius: 52, background: "linear-gradient(180deg,#121316,#050506)", boxShadow: "0 34px 80px rgba(90,26,0,.42), inset 0 1px 0 rgba(255,255,255,.10)", opacity: passo(t, 0.7, 0.84), transform: `translateY(${(1 - cartao) * 120}px) scale(${mix(0.96, 1, cartao)})` }}>
        <div style={{ ...TEXTO, top: 42, fontSize: 86, lineHeight: "92px", fontWeight: 720, letterSpacing: "-0.04em", ...entra(0.76, 26) }}>{consultora}</div>
        <div style={{ ...TEXTO, top: 140, fontSize: 39, lineHeight: "50px", fontWeight: 500, letterSpacing: "-0.014em", color: "rgba(255,255,255,.80)", ...entra(0.81, 22) }}>{cargo}</div>
        <div style={{ position: "absolute", left: 60, right: 60, top: 216, height: 2, background: "rgba(255,255,255,.14)", transform: `scaleX(${passo(t, 0.86, 1.4, assenta)})` }} />
        <div style={{ position: "absolute", left: 0, right: 0, top: 246, height: 96, display: "flex", alignItems: "center", justifyContent: "center", gap: 24, ...entra(0.86, 22) }}>
          <WhatsApp tam={84} style={{ transform: `scale(${1 + 0.16 * zap}) rotate(${-7 * zap}deg)`, filter: zap > 0.02 ? `drop-shadow(0 0 ${26 * zap}px rgba(37,211,102,.75))` : undefined }} />
          <span style={{ ...base, fontSize: 85, fontWeight: 720, letterSpacing: "-0.035em", color: interpolateColors(lim(zap), [0, 1], ["#FFFFFF", "#D9FFE6"]) }}>{telefone}</span>
        </div>
      </div>
      <div style={{ position: "absolute", left: 150, width: 780, top: 1272, height: 116, borderRadius: 58, background: "#fff", overflow: "hidden", opacity: passo(t, 1.02, 1.16), transform: `translateY(${(1 - botao) * 60}px) scale(${mix(0.92, 1, botao) * (1 + 0.045 * cta) * respira})`, boxShadow: `0 20px 50px rgba(90,26,0,${0.3 + 0.16 * cta})`, display: "flex", alignItems: "center", justifyContent: "center" }}>
        <span style={{ ...base, color: COR.preto, fontSize: 53, fontWeight: 780, letterSpacing: "-0.026em", whiteSpace: "nowrap", textTransform: "uppercase" }}>{chamada}</span>
        <div style={{ position: "absolute", top: 0, bottom: 0, width: 190, left: mix(-260, 860, brilho), background: "linear-gradient(100deg, transparent, rgba(235,102,9,.34), transparent)", transform: "skewX(-16deg)" }} />
      </div>
      {/* de y = 1410 a 1570 fica livre para o adesivo de link do Instagram */}
      <AbsoluteFill style={{ background: "#fff", opacity: 0.12 * pulso(t, 0.04, 0.03, 0.12) * (1 - passo(t, 0.5, 0.8, acelera)) }} />
    </AbsoluteFill>
  );
};
