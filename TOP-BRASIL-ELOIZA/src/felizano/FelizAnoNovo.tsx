import { AbsoluteFill, Audio, getInputProps, Img, staticFile, useCurrentFrame } from "remotion";
import { Cenario, Confete, Entra, Fogo, type Fundo, MONT, type Palavra, Selo, Texto, TINTA } from "../anonovo/base";
import { Chao, Linha, Raios, TOM, type Veiculo, Veiculos } from "../anonovo/Story";
import { CONTATO, COR } from "../dados";
import { Marca } from "../Final";
import { INSTAGRAM, WHATSAPP } from "../marca/icones";
import { entre, mix, pousa } from "../ritmo";
import { dita as d, F } from "./tempos";
const QUEM = (getInputProps() as { consultora?: string }).consultora ?? "thays";
const CENAS: { t: number; cor: Fundo; modo: "onda" | "circulo"; faixa: string; y?: number }[] = [
  { t: -60, cor: "preto", modo: "onda", faixa: "#000" }, { t: F.grato, cor: "laranja", modo: "onda", faixa: "#fff" }, { t: F.associado, cor: "branco", modo: "circulo", faixa: "#170a02", y: 1060 }, { t: F.ano, cor: "preto", modo: "circulo", faixa: COR.laranja, y: 1000 },
  { t: F.saude, cor: "laranja", modo: "onda", faixa: "#fff" }, { t: F.amor, cor: "branco", modo: "circulo", faixa: "#170a02", y: 1110 }, { t: F.conquista, cor: "laranja", modo: "onda", faixa: "#170a02" }, { t: F.carro, cor: "branco", modo: "onda", faixa: "#170a02" },
  { t: F.escudo, cor: "preto", modo: "circulo", faixa: COR.laranja, y: 1120 }, { t: F.tres, cor: "laranja", modo: "circulo", faixa: "#fff", y: 960 }, { t: F.dois, cor: "branco", modo: "circulo", faixa: "#170a02", y: 960 }, { t: F.um, cor: "laranja", modo: "circulo", faixa: "#fff", y: 960 }, { t: F.vira, cor: "preto", modo: "circulo", faixa: "#fff", y: 960 }];
const quadro = (n: number) => staticFile(`objeto-felizano/${String(n).padStart(4, "0")}.png`);
const some = (f: number) => f > F.carro - 6 && f < F.escudo - 2;      // o objeto está encolhido enquanto passam os cartões
const CAMINHOS: Veiculo[] = [{ n: "carro", p: "carro-luz", total: 55, t: F.carro }, { n: "moto", p: "moto", total: 78, t: F.moto, z: 0.2 }, { n: "caminhao", p: "caminhao", total: 78, t: F.caminhao }];
const diz = (...l: [string, number][]): Palavra[] => l.map(([p, n]) => ({ p, t: d(n) }));
const FOGOS: [number, number, number, number][] = [[F.ano + 4, 230, 560, 330], [F.ano + 14, 860, 520, 330], [F.vira, 230, 420, 430], [F.vira + 7, 860, 470, 430], [F.vira + 22, 540, 330, 470], [F.vira + 46, 190, 700, 340], [F.vira + 62, 900, 640, 360], [F.vira + 90, 480, 300, 380], [F.final + 30, 170, 380, 320], [F.final + 62, 920, 470, 330], [F.final + 118, 190, 560, 300], [F.final + 160, 900, 320, 320], [F.final + 215, 160, 360, 320], [F.final + 262, 930, 540, 300], [F.golpe, 180, 420, 430], [F.golpe + 5, 900, 460, 430], [F.golpe + 18, 540, 330, 480], [F.golpe + 46, 200, 640, 330], [F.golpe + 58, 880, 600, 330]];
const Contato: React.FC<{ d: string; cor: string; children: string }> = ({ d: icone, cor, children }) => <div style={{ display: "flex", alignItems: "center", fontWeight: 800, fontSize: 45, letterSpacing: "-0.035em" }}><svg width={46} height={46} viewBox="0 0 24 24" style={{ marginRight: 13 }}><path d={icone} fill={cor} /></svg>{children}</div>;
/** Assinatura: o 2027 sobe e vira o topo do cartão de quem está desejando. */
const Assinatura: React.FC<{ a: number }> = ({ a }) => {
  const tem = CONTATO.whatsapp !== "", y = tem ? 0 : 34;
  return (
    <AbsoluteFill style={{ fontFamily: MONT, color: "#fff" }}>
      <Marca a={a - 8} lado={196} top={250} />
      <Linha a={a} t={12} topo={832} style={{ fontSize: 106, fontWeight: 900, letterSpacing: "-0.04em" }}>FELIZ ANO NOVO!</Linha>
      <Linha a={a} t={20} topo={964} style={{ fontSize: 47, fontWeight: 600, letterSpacing: "-0.025em", color: COR.claro }}>Saúde, amor e muitas conquistas!</Linha>
      <div style={{ position: "absolute", left: 480, width: 120, height: 6, borderRadius: 3, top: 1054 + y / 2, background: "#fff", opacity: 0.85, transform: `scaleX(${entre(a, 26, 52, pousa)})` }} />
      <Linha a={a} t={34} topo={1098 + y} style={{ fontSize: 44, fontWeight: 500, letterSpacing: "-0.02em", color: "rgba(255,255,255,.92)" }}>É o que desejam</Linha>
      <Linha a={a} t={42} topo={1160 + y} style={{ fontSize: CONTATO.nome.length > 14 ? 90 : CONTATO.nome.length > 9 ? 101 : 128, fontWeight: 900, letterSpacing: "-0.03em", height: 112 }}>{CONTATO.nome}</Linha>
      <Linha a={a} t={50} topo={1296 + y} style={{ fontSize: 42, fontWeight: 500, letterSpacing: "-0.02em", color: "rgba(255,255,255,.92)" }}>{CONTATO.cargo}</Linha>
      <Linha a={a} t={72} topo={1368 + y}><div style={{ background: COR.laranja, borderRadius: 99, padding: "17px 40px 19px", fontSize: 48, fontWeight: 800, letterSpacing: "-0.03em" }}>e toda a família Top Brasil</div></Linha>
      {tem && <Linha a={a} t={92} topo={1502} style={{ gap: 40 }}><Contato d={WHATSAPP} cor={COR.whatsapp}>{CONTATO.whatsapp}</Contato><Contato d={INSTAGRAM} cor="#fff">{CONTATO.instagram}</Contato></Linha>}
    </AbsoluteFill>
  );
};
export const FelizAnoNovo: React.FC<{ som?: boolean }> = ({ som = true }) => {
  const f = useCurrentFrame(), i = CENAS.reduce((m, c, j) => (f >= c.t + 4 ? j : m), 0), cor = CENAS[i].cor, tp = TINTA.preto, tl = TINTA.laranja, tb = TINTA.branco;
  const imp = ([[F.tres, 0.5], [F.dois, 0.6], [F.um, 0.7], [F.vira, 1.1], [F.golpe, 0.8]] as const).reduce((s, [t, g]) => s + (f >= t ? g * Math.exp(-(f - t) / 9) : 0), 0), fina = 104;
  return (
    <AbsoluteFill style={{ background: "#000", overflow: "hidden" }}>
      {som && <Audio src={staticFile(`audio/felizano-${QUEM}.flac`)} />}
      <AbsoluteFill style={{ transform: `translate(${10 * imp * Math.sin(f * 2.1)}px, ${13 * imp * Math.cos(f * 2.7)}px) scale(${1 + 0.022 * imp})` }}>
        {CENAS.map((c, j) => f >= c.t - 10 && (j === CENAS.length - 1 || f < CENAS[j + 1].t + 20) && <Entra key={j} f={f} t={c.t} modo={c.modo} faixa={c.faixa} y={c.y}><Cenario f={f} cor={c.cor} />{c.t === F.ano && <Raios f={f} t={F.ano} y={1000} />}{c.t === F.vira && <Raios f={f} t={F.vira} y={mix(1150, 650, entre(f, F.final - 8, F.final + 20, pousa))} />}</Entra>)}
        <svg width={1080} height={1920} style={{ position: "absolute" }}>{FOGOS.map(([t, x, y, r]) => (f < F.saude - 4 || f > F.vira - 1) && <Fogo key={t} f={f} t={t} x={x} y={y} r={r} />)}</svg>
        {f < F.final - 4 && !(f > F.carro - 8 && f < F.escudo) && <Chao f={f} y={i === 0 || i === 3 ? 1220 : i === 12 ? 1370 : i > 8 ? 1470 : 1560} cor={cor === "laranja" ? "#fff" : COR.claro} sombra={cor === "preto" ? COR.laranja : "#6b2a04"} />}
        {f > F.carro - 8 && f < F.escudo + 12 && <AbsoluteFill style={{ opacity: 1 - entre(f, F.escudo - 5, F.escudo + 5) }}><Veiculos f={f} lista={CAMINHOS} ate={F.escudo + 10} /></AbsoluteFill>}
        {!some(f) && <Img src={quadro(f)} style={{ position: "absolute", width: 1080, height: 1920, filter: TOM }} />}
        {/* 1 · obrigado */}
        <Selo f={f} t={-30} ate={F.grato - 5} topo={560} fundo="#fff" cor="#170a02" tam={50}>Para você, associado</Selo>
        <Texto f={f} ate={F.grato - 5} topo={1290} linhas={[{ w: diz(["tá", 1], ["chegando", 2]), tam: 104, cor: tp.fina }, { w: diz(["AO", 3], ["FIM", 4]), tam: 168, peso: 900, cor: tp.forte }]} />
        <Texto f={f} ate={F.associado - 4} topo={320} linhas={[{ w: diz(["E", 5], ["a", 6], ["gente", 7], ["tem", 8]), tam: 92, cor: tl.fina, peso: 700 }, { w: diz(["muito", 9], ["a", 10]), tam: 92, cor: tl.fina, peso: 700 }, { w: diz(["AGRADECER!", 11]), tam: 140, peso: 900, cor: tl.forte }]} />
        <Texto f={f} ate={F.marca - 6} topo={330} linhas={[{ w: diz(["Associado,", 12]), tam: fina, cor: tb.fina }, { w: diz(["OBRIGADO", 13]), tam: 164, peso: 900, cor: tb.forte }]} />
        <Texto f={f} ate={F.ano - 4} topo={330} linhas={[{ w: diz(["por", 14], ["confiar", 15], ["na", 16]), tam: fina, cor: tb.fina }, { w: diz(["TOP", 17], ["BRASIL!", 18]), tam: 138, peso: 900, cor: tb.forte }]} />
        {/* 2 · os desejos */}
        <Texto f={f} ate={F.saude - 4} topo={500} linhas={[{ w: diz(["Que", 19], ["em", 20]), tam: 150, peso: 800, cor: "#fff" }]} />
        <Texto f={f} ate={F.amor - 4} topo={300} linhas={[{ w: diz(["não", 22], ["falte", 23]), tam: fina, cor: tl.fina, peso: 700 }, { w: diz(["SAÚDE", 24]), tam: 224, peso: 900, cor: tl.forte }]} entrelinha={1.16} />
        <Texto f={f} ate={F.conquista - 4} topo={300} linhas={[{ w: diz(["não", 25], ["falte", 26]), tam: fina, cor: tb.fina }, { w: diz(["AMOR", 27]), tam: 240, peso: 900, cor: tb.forte }]} />
        <Texto f={f} ate={F.carro - 4} topo={330} linhas={[{ w: diz(["e", 28], ["venham", 29], ["muitas", 30]), tam: 92, cor: tl.fina, peso: 700 }, { w: diz(["CONQUISTAS!", 31]), tam: 130, peso: 900, cor: tl.forte }]} />
        <Texto f={f} ate={F.escudo - 4} topo={330} linhas={[{ w: diz(["E", 32], ["em", 33], ["cada", 34]), tam: fina, cor: tb.fina }, { w: diz(["CAMINHO", 35]), tam: 164, peso: 900, cor: tb.forte }]} />
        <Texto f={f} ate={F.tres - 6} topo={330} linhas={[{ w: diz(["conte", 36], ["com", 37], ["a", 38], ["gente", 39]), tam: 96, cor: tp.fina }, { w: diz(["AO", 40], ["SEU", 41], ["LADO!", 42]), tam: 122, peso: 900, cor: tp.forte }]} />
        {/* 3 · a virada */}
        <Texto f={f} ate={F.final - 6} topo={420} linhas={[{ w: [{ p: "FELIZ", t: F.vira + 3 }], tam: 218, peso: 900, cor: "#fff" }, { w: [{ p: "ANO", t: F.vira + 32 }, { p: "NOVO!", t: F.vira + 45 }], tam: 154, peso: 900, cor: tp.forte }]} />
        {f >= F.final - 4 && <Assinatura a={f - F.final} />}
        <svg width={1080} height={1920} style={{ position: "absolute" }}><Confete f={f} t={F.vira} n={96} dura={190} /><Confete f={f} t={F.golpe} n={70} /></svg>
        <AbsoluteFill style={{ background: "#fff", opacity: 0.85 * (f >= F.vira - 1 ? Math.exp(-(f - F.vira + 1) / 3.6) : 0) }} />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
export const CapaFeliz: React.FC = () => <AbsoluteFill style={{ background: "#000", overflow: "hidden" }}><Cenario f={40} cor="preto" /><Raios f={60} t={0} y={650} /><svg width={1080} height={1920} style={{ position: "absolute" }}>{[[170, 420, 360, 22], [920, 500, 360, 30], [560, 300, 300, 16]].map(([x, y, r, u]) => <Fogo key={x} f={u} t={0} x={x} y={y} r={r} />)}</svg><Img src={quadro(1300)} style={{ position: "absolute", width: 1080, height: 1920, filter: TOM }} /><Assinatura a={240} /></AbsoluteFill>;
