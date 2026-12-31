import { AbsoluteFill, Audio, Img, staticFile, useCurrentFrame } from "remotion";
import { CONSULTORAS, COR } from "../dados";
import { Marca } from "../Final";
import { INSTAGRAM, WHATSAPP } from "../marca/icones";
import { entre, mix, pousa, vai } from "../ritmo";
import { A, batida, Cenario, Confete, dita, Entra, Fogo, type Fundo, MONT, Selo, Texto, TINTA } from "./base";
const C = CONSULTORAS.thays, OFERTA = "Oferta válida em 31/12";
const CENAS: { t: number; cor: Fundo; modo: "onda" | "circulo"; faixa: string; y?: number }[] = [
  { t: -60, cor: "preto", modo: "onda", faixa: "#000" }, { t: A.liberou, cor: "laranja", modo: "onda", faixa: "#fff" }, { t: A.oferta, cor: "preto", modo: "circulo", faixa: "#fff", y: 960 }, { t: A.metade, cor: "branco", modo: "onda", faixa: COR.laranja },
  { t: A.pergunta, cor: "laranja", modo: "circulo", faixa: "#170a02", y: 1100 }, { t: A.carro, cor: "branco", modo: "onda", faixa: "#170a02" }, { t: A.ano, cor: "preto", modo: "circulo", faixa: COR.laranja, y: 980 }, { t: A.escudo, cor: "branco", modo: "onda", faixa: COR.laranja },
  { t: A.corre, cor: "laranja", modo: "circulo", faixa: "#170a02", y: 1120 }, { t: A.chama, cor: "branco", modo: "onda", faixa: COR.whatsapp }, { t: A.final, cor: "preto", modo: "circulo", faixa: COR.laranja, y: 1130 }];
/** o objeto 3D só existe entre estes quadros (no resto ele está encolhido a zero) */
export const OBJETO = [[0, A.carro - 7], [A.ano - 9, A.final - 3]] as const;
/** satura os reflexos para o laranja continuar o da marca (o branco não muda) */
export const TOM = "saturate(1.08) brightness(1.09)";
const quadro = (n: number) => staticFile(`objeto/${String(n).padStart(4, "0")}.png`);
const Objeto: React.FC<{ f: number }> = ({ f }) => OBJETO.some(([a, b]) => f >= a && f <= b) ? <Img src={quadro(f)} style={{ position: "absolute", width: 1080, height: 1920, filter: TOM }} /> : null;
/** anéis no chão e sombra macia, para o objeto pousar na cena */
export const Chao: React.FC<{ f: number; y: number; cor: string; sombra: string }> = ({ f, y, cor, sombra }) => (
  <svg width={1080} height={1920} style={{ position: "absolute" }}>
    <defs><radialGradient id="som"><stop offset="0" stopColor={sombra} stopOpacity={0.5} /><stop offset="1" stopColor={sombra} stopOpacity={0} /></radialGradient></defs>
    <ellipse cx={540} cy={y} rx={380} ry={62} fill="url(#som)" />
    {[0, 1, 2].map((i) => { const k = ((f / 70 + i / 3) % 1 + 1) % 1; return <ellipse key={i} cx={540} cy={y} rx={200 + 360 * k} ry={(200 + 360 * k) * 0.15} fill="none" stroke={cor} strokeWidth={4 * (1 - k) + 1} opacity={0.65 * Math.sin(Math.PI * k)} />; })}
  </svg>
);
export const Raios: React.FC<{ f: number; t: number; y: number }> = ({ f, t, y }) => { const k = entre(f, t, t + 26, pousa); return (
  <svg width={1080} height={1920} style={{ position: "absolute", opacity: 0.5 * k, maskImage: `radial-gradient(circle at 540px ${y}px, #000 0%, transparent ${1000 * k}px)` }}><g transform={`translate(540 ${y}) rotate(${f * 0.35})`}>{Array.from({ length: 16 }, (_, i) => <path key={i} d="M0 0L-105 -1500L105 -1500Z" fill={COR.laranja} opacity={0.55} transform={`rotate(${i * 22.5})`} />)}</g></svg>); };
export type Veiculo = { n: string; p: string; total: number; t: number; z?: number };
const VEICULOS: Veiculo[] = [{ n: "CARRO", p: "carro-luz", total: 55, t: A.carro }, { n: "MOTO", p: "moto", total: 78, t: A.moto, z: 0.2 }, { n: "CAMINHÃO", p: "caminhao", total: 78, t: A.caminhao }, { n: "BIKE ELÉTRICA", p: "bike", total: 78, t: A.bike }];
export const Veiculos: React.FC<{ f: number; lista?: Veiculo[]; ate?: number }> = ({ f, lista = VEICULOS, ate = A.ano + 10 }) => (
  <AbsoluteFill style={{ perspective: 1700 }}>
    {lista.map(({ n, p, total, t, z = 0 }, i) => { const fim = lista[i + 1]?.t ?? ate, e = entre(f, t - 6, t + 16, pousa), s = i < lista.length - 1 ? entre(f, fim - 6, fim + 14, vai) : 0; if (e <= 0 || s >= 1) return null; return (
      <div key={n} style={{ position: "absolute", left: 130, top: 630, width: 820, height: 900, borderRadius: 64, overflow: "hidden", border: "14px solid #fff", boxShadow: "0 50px 90px rgba(80,30,0,.35)", transform: `translateX(${mix(1150, 0, e) - 1150 * s}px) translateZ(${-380 * s}px) rotateY(${mix(-70, 0, e) + 62 * s + 6 * Math.sin(f / 24)}deg) rotateZ(${mix(7, -1.5, e)}deg)` }}>
        <Img src={staticFile(`filme/${p}/${String(Math.min(total - 1, Math.max(0, f - t + 6))).padStart(4, "0")}.jpg`)} style={{ position: "absolute", left: -20, top: "50%", width: 832, transform: `translateY(-50%) scale(${mix(1.2, 1.06, e) + z})`, filter: "brightness(1.22) saturate(1.2)" }} />
      </div>); })}
  </AbsoluteFill>
);
const Fita: React.FC<{ f: number; y: number; ang: number; v: number; cor: string; fundo: string; k: number }> = ({ f, y, ang, v, cor, fundo, k }) => (
  <div style={{ position: "absolute", left: -200, width: 1500, top: y, height: 96, background: fundo, transform: `rotate(${ang}deg) translateX(${mix(v > 0 ? -1700 : 1700, 0, k)}px)`, overflow: "hidden", display: "flex", alignItems: "center", boxShadow: "0 12px 34px rgba(0,0,0,.25)" }}><div style={{ whiteSpace: "nowrap", fontFamily: MONT, fontWeight: 900, fontSize: 56, letterSpacing: "0.01em", color: cor, transform: `translateX(${-400 + f * v}px)` }}>{"SÓ HOJE  •  50% NA ADESÃO  •  ".repeat(6)}</div></div>
);
export const Linha: React.FC<{ a: number; t: number; topo: number; children: React.ReactNode; style?: React.CSSProperties }> = ({ a, t, topo, children, style }) => { const k = entre(a, t, t + 24, pousa); return <div style={{ position: "absolute", left: 0, right: 0, top: topo, display: "flex", justifyContent: "center", alignItems: "center", whiteSpace: "nowrap", lineHeight: 1, opacity: Math.min(1, k * 2.5), transform: `translateY(${mix(70, 0, k)}px)`, filter: k < 0.95 ? `blur(${mix(9, 0, k)}px)` : undefined, ...style }}>{children}</div>; };
/** Fechamento: a oferta inteira e o contato, parados na tela por quase 6 segundos. */
export const Fechamento: React.FC<{ a: number; f: number }> = ({ a, f }) => {
  const cin = entre(a, 6, 34, pousa), q = 265 + Math.abs(130 - ((a + 60) % 260)), bot = entre(a, 62, 90, pousa), bat = batida(f, 8), golpe = Math.exp(-Math.max(0, f - A.golpe) / 14) * (f >= A.golpe ? 1 : 0), brilho = [entre(a, 120, 165, vai), entre(a, 235, 280, vai)];
  return (
    <AbsoluteFill style={{ fontFamily: MONT, color: "#fff" }}>
      <Marca a={a - 4} lado={196} top={250} />
      <Linha a={a} t={12} topo={478}><div style={{ background: "#fff", color: "#170a02", borderRadius: 99, padding: "13px 36px 14px", fontSize: 44, fontWeight: 800, letterSpacing: "-0.01em" }}>ÚLTIMO DIA DO ANO</div></Linha>
      <div style={{ position: "absolute", inset: 0, transform: `translateY(-242px) scale(${mix(0.3, 0.9, cin) + 0.03 * golpe})`, transformOrigin: "540px 960px", opacity: Math.min(1, cin * 3) }}><Img src={quadro(q)} style={{ width: 1080, height: 1920, filter: TOM }} /></div>
      <Linha a={a} t={20} topo={910} style={{ fontSize: 61, fontWeight: 800, letterSpacing: "-0.035em" }}>de desconto na taxa de adesão</Linha>
      <Linha a={a} t={30} topo={1002}><div style={{ background: COR.laranja, borderRadius: 26, padding: "22px 38px 24px", fontSize: 53, fontWeight: 600, letterSpacing: "-0.03em" }}>1ª mensalidade só em <b style={{ fontWeight: 900, fontSize: 66 }}>10/02</b></div></Linha>
      <Linha a={a} t={42} topo={1160} style={{ fontSize: 101, fontWeight: 900, letterSpacing: "-0.03em" }}>{C.nome}</Linha>
      <Linha a={a} t={48} topo={1264} style={{ fontSize: 44, fontWeight: 500, letterSpacing: "-0.02em", color: "rgba(255,255,255,.9)" }}>{C.cargo}</Linha>
      <div style={{ position: "absolute", left: 90, width: 900, top: 1332, height: 160, borderRadius: 80, overflow: "hidden", background: "linear-gradient(180deg, #2fe077, #1fbd5a)", boxShadow: `0 16px ${50 + 30 * bat}px rgba(37,211,102,${0.35 + 0.25 * bat})`, opacity: Math.min(1, bot * 3), transform: `translateY(${mix(80, 0, bot)}px) scale(${mix(0.85, 1, bot) + 0.022 * bat * bot})`, display: "flex", alignItems: "center", justifyContent: "center", gap: 26 }}>
        <svg width={92} height={92} viewBox="0 0 24 24"><path d={WHATSAPP} fill="#fff" /></svg><div style={{ color: "#fff", textShadow: "0 2px 10px rgba(0,60,20,.45)", textAlign: "center", lineHeight: 1 }}><div style={{ fontWeight: 800, fontSize: 38, letterSpacing: "0.005em", marginBottom: 6 }}>GARANTA SEU DESCONTO</div><div style={{ fontWeight: 900, fontSize: 80, letterSpacing: "-0.035em" }}>{C.whatsapp}</div></div>
        {brilho.map((r, i) => r > 0 && r < 1 && <div key={i} style={{ position: "absolute", top: -300, left: mix(-300, 1050, r), width: 150, height: 760, transform: "rotate(35deg)", background: "linear-gradient(90deg, rgba(255,255,255,0), rgba(255,255,255,.5), rgba(255,255,255,0))" }} />)}
      </div>
      <Linha a={a} t={72} topo={1510} style={{ fontSize: 50, fontWeight: 700, letterSpacing: "-0.03em" }}><svg width={48} height={48} viewBox="0 0 24 24" style={{ marginRight: 16 }}><path d={INSTAGRAM} fill="#fff" /></svg>{C.instagram}</Linha>
      <Linha a={a} t={80} topo={1582} style={{ fontSize: 30, fontWeight: 500, color: "rgba(255,255,255,.82)" }}>{OFERTA}. Consulte as condições.</Linha>
    </AbsoluteFill>
  );
};
export const Story: React.FC<{ som?: boolean }> = ({ som = true }) => {
  const f = useCurrentFrame(), i = CENAS.reduce((m, c, j) => (f >= c.t + 4 ? j : m), 0), cor = CENAS[i].cor, tp = TINTA.preto, tl = TINTA.laranja, tb = TINTA.branco, imp = [A.oferta, A.vira, A.hoje, A.final, A.golpe].reduce((s, t) => s + (f >= t ? Math.exp(-(f - t) / 9) : 0), 0), d = dita;
  return (
    <AbsoluteFill style={{ background: "#000", overflow: "hidden" }}>
      {som && <Audio src={staticFile("audio/anonovo.flac")} />}
      <AbsoluteFill style={{ transform: `translate(${10 * imp * Math.sin(f * 2.1)}px, ${13 * imp * Math.cos(f * 2.7)}px) scale(${1 + 0.022 * imp})` }}>
        {CENAS.map((c, j) => f >= c.t - 10 && (j === CENAS.length - 1 || f < CENAS[j + 1].t + 20) && <Entra key={j} f={f} t={c.t} modo={c.modo} faixa={c.faixa} y={c.y}><Cenario f={f} cor={c.cor} />{c.t === A.oferta && <Raios f={f} t={A.oferta} y={960} />}{c.t === A.ano && <Raios f={f} t={A.vira} y={980} />}{c.t === A.final && <Raios f={f} t={A.final} y={720} />}</Entra>)}
        <svg width={1080} height={1920} style={{ position: "absolute" }}>
          {[[A.oferta, 250, 560, 420], [A.oferta + 9, 850, 640, 380], [A.oferta + 28, 540, 470, 460], [A.oferta + 56, 200, 700, 330], [A.oferta + 78, 880, 520, 380], [A.vira, 270, 600, 430], [A.vira + 7, 830, 560, 430], [A.final + 6, 170, 420, 330], [A.final + 20, 920, 560, 330], [A.final + 90, 890, 330, 300], [A.final + 150, 180, 620, 300], [A.golpe, 180, 420, 420], [A.golpe + 4, 900, 480, 420], [A.golpe + 14, 540, 330, 460]].map(([t, x, y, r]) => (f < A.metade - 4 || f > A.ano) && (f < A.escudo - 4 || f > A.final) && <Fogo key={t} f={f} t={t} x={x} y={y} r={r} />)}
        </svg>
        {(f < A.carro - 8 || f > A.ano + 4) && i < 10 && <Chao f={f} y={i === 2 || i === 6 ? 1180 : 1560} cor={cor === "laranja" ? "#fff" : COR.claro} sombra={cor === "preto" ? COR.laranja : "#6b2a04"} />}
        {f >= A.hoje - 4 && f < A.chama + 8 && <><Fita f={f} y={1500} ang={-5} v={3} cor="#fff" fundo="#170a02" k={entre(f, A.hoje - 4, A.hoje + 14, pousa)} /><Fita f={f} y={1590} ang={4} v={-3} cor={COR.laranja} fundo="#fff" k={entre(f, A.hoje, A.hoje + 18, pousa)} /></>}
        {f > A.carro - 8 && f < A.ano + 14 && <AbsoluteFill style={{ clipPath: undefined, opacity: 1 - entre(f, A.ano - 5, A.ano + 5) }}><Veiculos f={f} /></AbsoluteFill>}
        <Objeto f={f} />
        {/* 1 · último dia do ano */}
        <Texto f={f} ate={A.liberou - 3} topo={290} linhas={[{ w: [{ p: "Último", t: -6 }, { p: "dia", t: d(1) }], tam: 118, cor: tp.fina }, { w: [{ p: "DO", t: d(2) }, { p: "ANO", t: d(3) }], tam: 214, peso: 900, cor: tp.forte }]} />
        <Texto f={f} ate={A.oferta - 6} topo={310} linhas={[{ w: [["Olha", 5], ["o", 6], ["que", 7], ["a", 8], ["Top", 9], ["Brasil", 10]].map(([p, n]) => ({ p: p as string, t: d(n as number) })), tam: 80, cor: tl.fina, peso: 700 }, { w: [{ p: "LIBEROU", t: d(11) }], tam: 190, peso: 900, cor: tl.forte }]} />
        {/* 2 · a oferta */}
        <Selo f={f} t={A.oferta + 6} ate={A.metade - 4} topo={560} fundo="#fff" cor="#170a02" tam={50}>ÚLTIMO DIA DO ANO</Selo>
        <Texto f={f} ate={A.metade - 4} topo={1250} linhas={[{ w: [{ p: "DE", t: d(13), }, { p: "DESCONTO", t: d(14) }], tam: 126, peso: 900, cor: "#fff" }, { w: [{ p: "na", t: d(15) }, { p: "taxa", t: d(16) }, { p: "de", t: d(17) }, { p: "adesão", t: d(18) }], tam: 98, peso: 700, cor: tp.forte }]} />
        <Texto f={f} ate={A.pergunta - 4} topo={290} linhas={[{ w: [{ p: "É", t: d(19) }, { p: "METADE", t: d(20) }], tam: 168, peso: 900, cor: tb.forte }, { w: [{ p: "do", t: d(21) }, { p: "preço!", t: d(22) }], tam: 128, cor: tb.fina }]} />
        <Selo f={f} t={A.partiu + 10} ate={A.pergunta - 2} topo={1545} fundo="#170a02" cor="#fff" tam={52}>na taxa de adesão</Selo>
        {/* 3 · primeira mensalidade */}
        <Texto f={f} ate={A.so - 3} topo={320} linhas={[{ w: [{ p: "E", t: d(23) }, { p: "a", t: d(24) }, { p: "primeira", t: d(25) }], tam: 100, cor: tl.fina, peso: 700 }, { w: [{ p: "MENSALIDADE?", t: d(26) }], tam: 122, peso: 900, cor: tl.forte }]} />
        <Texto f={f} ate={A.carro - 6} topo={290} linhas={[{ w: [{ p: "Só", t: d(27) }, { p: "em", t: d(28) }], tam: 118, cor: tl.fina, peso: 700 }, { w: [{ p: "10", t: d(29) }, { p: "DE", t: d(30) }, { p: "FEVEREIRO", t: d(31) }], tam: 116, peso: 900, cor: tl.forte }]} />
        <Selo f={f} t={A.dez + 16} ate={A.carro - 5} topo={1580} fundo="#170a02" cor="#fff" tam={50}>1ª mensalidade: 10/02</Selo>
        {/* 4 · o que dá para proteger */}
        {VEICULOS.map((v, j) => <Texto key={v.n} f={f} ate={(VEICULOS[j + 1]?.t ?? A.ano) - 2} topo={410} linhas={[{ w: v.n.split(" ").map((p, n) => ({ p, t: v.t + n * 14 })), tam: j === 3 ? 122 : 168, peso: 900, cor: tb.forte }]} />)}
        <Texto f={f} ate={A.ano - 4} topo={305} gira={0.3} linhas={[{ w: [{ p: "Proteção", t: A.carro }, { p: "para", t: A.carro + 3 }], tam: 84, cor: tb.fina }]} />
        <Texto f={f} ate={A.escudo - 4} topo={490} linhas={[{ w: [{ p: "Comece", t: d(38) }], tam: 160, peso: 800, cor: "#fff" }]} />
        <Texto f={f} ate={A.corre - 4} topo={310} linhas={[{ w: [{ p: "Protegendo", t: d(40) }], tam: 112, cor: tb.fina }, { w: [{ p: "O", t: d(41) }, { p: "QUE", t: d(42) }, { p: "É", t: d(43) }, { p: "SEU", t: d(44) }], tam: 148, peso: 900, cor: tb.forte }]} />
        {/* 5 · urgência */}
        <Texto f={f} ate={A.hoje - 16} topo={320} linhas={[{ w: [{ p: "Mas", t: d(45) }], tam: 112, cor: tl.fina, peso: 700 }, { w: [{ p: "CORRE!", t: d(46) }], tam: 212, peso: 900, cor: tl.forte }]} />
        <Texto f={f} ate={A.chama - 4} topo={270} linhas={[{ w: [{ p: "É", t: d(48) }, { p: "SÓ", t: d(49) }], tam: 128, cor: tl.fina, peso: 800 }, { w: [{ p: "HOJE!", t: d(50) }], tam: 268, peso: 900, cor: tl.forte }]} entrelinha={0.98} />
        <Texto f={f} ate={A.final - 4} topo={310} linhas={[{ w: [{ p: "Chama", t: d(51) }, { p: "a", t: d(52) }], tam: 112, cor: tb.fina }, { w: [{ p: "THAYS", t: d(53) }, { p: "MIRANDA", t: d(54) }], tam: 107, peso: 900, cor: tb.forte }, { w: [{ p: "no", t: d(55) }, { p: "WhatsApp", t: d(56) }], tam: 88, peso: 800, cor: "#17a34a" }]} entrelinha={1.12} />
        {f >= A.final && <Fechamento a={f - A.final} f={f} />}
        <svg width={1080} height={1920} style={{ position: "absolute" }}><Confete f={f} t={A.oferta} /><Confete f={f} t={A.vira} n={56} dura={100} cores={[COR.claro, COR.laranja, "#ffc48f"]} /><Confete f={f} t={A.golpe} n={64} /></svg>
        <AbsoluteFill style={{ background: "#fff", opacity: 0.8 * [A.oferta, A.vira].reduce((s, t) => s + (f >= t - 1 ? Math.exp(-(f - t + 1) / 3.2) : 0), 0) + 0.25 * (f >= A.golpe ? Math.exp(-(f - A.golpe) / 4) : 0), pointerEvents: "none" }} />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
/** Capa do story, com a oferta inteira. */
export const CapaStory: React.FC = () => <AbsoluteFill style={{ background: "#000", overflow: "hidden" }}><Cenario f={40} cor="preto" /><Raios f={60} t={0} y={720} /><svg width={1080} height={1920} style={{ position: "absolute" }}>{[[170, 420, 360, 22], [920, 520, 360, 30], [560, 300, 300, 16]].map(([x, y, r, u]) => <Fogo key={x} f={u} t={0} x={x} y={y} r={r} />)}</svg><Fechamento a={230} f={A.final + 230} /></AbsoluteFill>;
