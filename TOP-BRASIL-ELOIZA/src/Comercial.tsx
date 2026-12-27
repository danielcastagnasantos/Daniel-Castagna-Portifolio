import { AbsoluteFill, Audio, staticFile, useCurrentFrame } from "remotion";
import { Abertura } from "./Abertura";
import { Final } from "./Final";
import { Plano, Sombra } from "./Filme";
import { CHAO, LuzDaMarca } from "./Simbolo";
import { FONTE, Legenda, Titulo } from "./Texto";
import { Chicote, Corte45, Fenda } from "./Transicao";
import { entre, M, mix, PALAVRAS, pousa, pulso, TICS, vai } from "./ritmo";

const Clipe: React.FC<{ nome: string; f: number; n: number; style?: React.CSSProperties }> = ({ nome, f, n, style }) => { const bate = pulso(useCurrentFrame()); return <Plano nome={nome} f={f} total={n} ext="jpg" style={{ transform: `scale(${1 + 0.02 * bate})`, ...style }} />; };
const falas = (a: number, b: number, fortes: string[] = []) => PALAVRAS.slice(a, b).map((w) => ({ ...w, forte: fortes.includes(w.p) }));
/** legendas: [primeira palavra, última, palavras em destaque]; cada uma sai quando a próxima entra */
const LEGENDAS: [number, number, string[]][] = [[0, 5, ["trabalhou"]], [5, 9, ["aqui."]], [9, 16, ["rotina,"]], [16, 19, ["trabalho"]], [19, 23, ["planos."]], [23, 27, ["Top", "Brasil,"]], [27, 30, ["proteção"]], [30, 34, ["bike", "elétrica,"]], [34, 38, []], [38, 43, ["imprevisto,"]], [43, 47, ["diferença"]], [47, 51, ["contar."]]];
const fimDa = (i: number) => (i + 1 < LEGENDAS.length ? PALAVRAS[LEGENDAS[i + 1][0]].t - 6 : M.c5);

/** Nome do veículo com a linha de luz que corre embaixo. */
const Nome: React.FC<{ f: number; t: number; ate: number; children: string }> = ({ f, t, ate, children }) => {
  if (f < t || f >= ate) return null; const k = entre(f, t, t + 16, pousa), l = entre(f, t + 3, t + 26, vai), v = (entre(f + 1, t, t + 16, pousa) - k) * 150;
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top: 286, display: "flex", flexDirection: "column", alignItems: "center", fontFamily: FONTE }}>
      <div style={{ overflow: "hidden", padding: "0 20px 26px" }}><div style={{ fontSize: 138, lineHeight: 1.08, letterSpacing: "-0.05em", color: "#fff", whiteSpace: "nowrap", fontVariationSettings: '"wght" 640, "opsz" 32', transform: `translateY(${mix(112, 0, k)}%)`, filter: v > 0.7 ? `blur(${Math.min(6, v * 0.3)}px)` : undefined }}>{children}</div></div>
      <div style={{ width: 420, height: 6, background: "linear-gradient(90deg, rgba(255,106,19,0), #ff7a1f 30%, #ffe3cc 50%, #ff7a1f 70%, rgba(255,106,19,0))", transform: `scaleX(${l})`, boxShadow: "0 0 26px 3px rgba(255,106,19,.5)" }} />
    </div>
  );
};
const ICONES = ["M12 3a9 9 0 1 0 9 9M12 7v5l3.4 2M16.5 3.6l4.2.3-.6 4.2", "M12 2.8l7.4 2.8v5.6c0 4.8-3.1 8.2-7.4 10-4.3-1.8-7.4-5.2-7.4-10V5.6zM8.6 12l2.4 2.4 4.5-4.7", "M12 3.6l9.2 16.2H2.8zM12 9.6v4.6M12 16.9v.3"];
/** Três benefícios confirmados; cada ícone é desenhado junto com um toque do som. */
const Beneficios: React.FC<{ f: number }> = ({ f }) => (
  <div style={{ position: "absolute", left: 36, right: 36, top: 1166, display: "flex", fontFamily: FONTE, color: "#fff" }}>
    {[["Assistência", "24 horas"], ["Proteção", "contra roubo"], ["Proteção", "contra acidentes"]].map((r, i) => { const k = entre(f, TICS[i], TICS[i] + 28, pousa); return (
      <div key={i} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", opacity: Math.min(1, k * 2), transform: `translateY(${mix(34, 0, k)}px)` }}>
        <svg width={92} height={92} viewBox="0 0 24 24" fill="none" stroke="#ff7a1f" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round"><path d={ICONES[i]} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - entre(f, TICS[i], TICS[i] + 44, vai)} /></svg>
        <div style={{ marginTop: 16, textAlign: "center", fontSize: 43, lineHeight: 1.16, letterSpacing: "-0.03em", fontVariationSettings: '"wght" 600, "opsz" 32', textShadow: "0 2px 18px rgba(0,0,0,.8)" }}>{r[0]}<br />{r[1]}</div>
      </div>); })}
  </div>
);

export const Comercial: React.FC<{ som?: boolean }> = ({ som = true }) => {
  const f = useCurrentFrame(), n = 78;
  const chave = <Clipe nome="chave" f={f - M.c2} n={n} />, moto = <Clipe nome="moto" f={f - M.moto} n={n} />, bike = <Clipe nome="bike" f={f - M.bike} n={n} />, cam = <Clipe nome="caminhao" f={f - M.cam} n={n} />;
  const rua = f < M.moto + 10 ? <Chicote f={f} t={M.moto} de={chave} para={moto} /> : f < M.bike + 10 ? <Chicote f={f} t={M.bike} sinal={-1} de={moto} para={bike} /> : <Chicote f={f} t={M.cam} eixo="y" de={bike} para={cam} />;
  const bikeLuz = M.c3 + 90, abre = entre(f, bikeLuz - 6, bikeLuz + 16);
  return (
    <AbsoluteFill style={{ background: "#050608" }}>
      {f < M.c2 + 13 && <Abertura f={f} />}
      {f >= M.c2 && f < M.c3 + 13 && <Corte45 f={f} t={M.c2}>{rua}<AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(5,6,8,.62) 0%, rgba(5,6,8,.46) 16%, rgba(5,6,8,.2) 25%, rgba(5,6,8,0) 34%)" }} /></Corte45>}
      {f >= M.c3 && f < M.i2 + 10 && <Corte45 f={f} t={M.c3} volta><AbsoluteFill style={{ background: "#050608" }}>{f >= bikeLuz - 6 && <Clipe nome="bike-luz" f={f - bikeLuz + 6} n={198} style={{ opacity: abre }} />}<LuzDaMarca f={f} /></AbsoluteFill></Corte45>}
      {f >= M.i2 && f < M.i3 + 10 && <Corte45 f={f} t={M.i2} dur={10} larg={420}><Clipe nome="moto-luz" f={f - M.i2} n={54} /></Corte45>}
      {f >= M.i3 && f < M.i4 + 10 && <Corte45 f={f} t={M.i3} dur={10} larg={420}><Clipe nome="carro-luz" f={f - M.i3} n={55} /></Corte45>}
      {f >= M.i4 && f < M.c4 + 13 && <Corte45 f={f} t={M.i4} dur={10} larg={420}><Clipe nome="caminhao-luz" f={f - M.i4} n={73} /></Corte45>}
      {f >= M.c4 && f < M.at + 12 && <Corte45 f={f} t={M.c4} volta><Clipe nome="guincho" f={f - M.c4} n={156} /></Corte45>}
      {f >= M.at - 10 && f < M.c5 + 13 && <Fenda f={f} t={M.at} y={1080}><Clipe nome="atendente" f={f - M.at} n={168} /><AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(5,6,8,.72) 0%, rgba(5,6,8,.35) 27%, rgba(5,6,8,0) 36%, rgba(5,6,8,0) 48%, rgba(5,6,8,.72) 64%, rgba(5,6,8,.86) 100%)" }} /></Fenda>}

      {f >= M.c2 && f < M.c5 && <Sombra y={1505} h={175} k={0.66 * (1 - 0.6 * entre(f, M.c3, M.c3 + 8) * (1 - entre(f, M.c3 + 74, M.c3 + 90)))} />}
      <Titulo f={f} t={M.c2 + 8} ate={M.moto + 1} linhas={[["Seu", "trabalho."]]} chave="trabalho." tam={150} topo={268} />
      <Titulo f={f} t={M.moto + 8} ate={M.cam + 1} linhas={[["Sua", "liberdade."]]} chave="liberdade." tam={146} topo={268} />
      <Titulo f={f} t={M.cam + 8} ate={M.c3 + 1} linhas={[["Seu", "patrimônio."]]} chave="patrimônio." tam={140} topo={268} />
      <Nome f={f} t={M.i1} ate={M.i2 + 4}>Bike elétrica</Nome>
      <Nome f={f} t={M.i2 + 4} ate={M.i3 + 4}>Moto</Nome>
      <Nome f={f} t={M.i3 + 4} ate={M.i4 + 4}>Carro</Nome>
      <Nome f={f} t={M.i4 + 4} ate={M.c4 + 4}>Caminhão</Nome>
      <Titulo f={f} t={M.c4 + 9} ate={M.at + 1} linhas={[["Imprevistos"], ["acontecem."]]} chave="acontecem." tam={128} />
      <Titulo f={f} t={M.at + 5} ate={M.c5 + 2} linhas={[["Estar", "preparado"], ["faz", "a", "diferença."]]} chave="diferença." tam={104} topo={268} />
      {f >= M.at && f < M.c5 + 6 && <Beneficios f={f} />}
      {LEGENDAS.map(([a, b, fortes], i) => <Legenda key={a} f={f} de={PALAVRAS[a].t} ate={fimDa(i)} falas={falas(a, b, fortes)} />)}
      {f >= M.c5 && <Corte45 f={f} t={M.c5}><Final f={f} /></Corte45>}
      {som && <Audio src={staticFile("audio/comercial.flac")} />}
    </AbsoluteFill>
  );
};
export { CHAO };
