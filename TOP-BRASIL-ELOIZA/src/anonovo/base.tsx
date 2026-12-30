import { AbsoluteFill } from "remotion";
import { Simbolo } from "../marca/Logo";
import { COR } from "../dados";
import { entre, FPS, mix, passa, pousa, vai } from "../ritmo";
import dados from "./falas.json";
export const MONT = "MontserratStory";
/** Tempos do story: os mesmos pontos do som (audio/anonovo.py) e do objeto 3D (objetos/objeto.py). */
export const A = Object.fromEntries(Object.entries(dados.marcas).map(([k, v]) => [k, Math.round(v * FPS)])) as Record<keyof typeof dados.marcas, number>;
export const DUR = Math.round(dados.duracao * FPS);
export const BATIDA = (FPS * 60) / 128;
const FALAS = dados.palavras as [string, number][];
/** quadro em que a palavra número `n` é dita */
export const dita = (n: number) => FALAS[n][1] * FPS;
export const batida = (f: number, q = 7) => Math.exp(-(f % BATIDA) / q);
export const acaso = (n: number) => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };

export type Fundo = "preto" | "laranja" | "branco";
export const TINTA: Record<Fundo, { fina: string; forte: string }> = { preto: { fina: "#fff", forte: COR.claro }, laranja: { fina: "#170a02", forte: "#fff" }, branco: { fina: "#141414", forte: COR.laranja } };
const onda = (f: number, y: number, a: number, v: number, l = 1080) => Array.from({ length: 28 }, (_, i) => { const x = -20 + (i * (l + 40)) / 27; return `${i ? "L" : "M"}${x.toFixed(1)} ${(y + a * Math.sin(x / 150 + f / v) + a * 0.5 * Math.sin(x / 67 - f / (v * 0.7))).toFixed(1)}`; }).join("");
/** Preto com brilho laranja, laranja cheio ou branco: ondas nos cantos, linhas finas e o símbolo da marca em marca-d'água. */
export const Cenario: React.FC<{ f: number; cor: Fundo }> = ({ f, cor }) => {
  const c = { preto: { b: "radial-gradient(ellipse 900px 900px at 50% 56%, #6b2a04 0%, #2a1003 42%, #0a0605 78%)", o: COR.laranja, o2: "#8f3a03", l: COR.claro, s: "#ff7a1f", so: 0.05 }, laranja: { b: "radial-gradient(ellipse 1000px 1100px at 50% 52%, #ff8a34 0%, #f06c0e 48%, #dd5a02 100%)", o: "#fff", o2: "#ffb27a", l: "#fff", s: "#fff", so: 0.09 }, branco: { b: "radial-gradient(ellipse 1000px 1100px at 50% 54%, #ffffff 0%, #f6f1ed 55%, #eadfd7 100%)", o: COR.laranja, o2: "#ffb98c", l: COR.laranja, s: COR.laranja, so: 0.06 } }[cor];
  return (
    <AbsoluteFill style={{ background: c.b }}>
      <svg width={1080} height={1920} style={{ position: "absolute" }}>
        <g transform={`translate(${880 + 10 * Math.sin(f / 50)} 1000) rotate(${-14 + f * 0.05})`}><Simbolo L={1250 + 24 * batida(f, 9)} cor={c.s} op={c.so} /></g>
        {[0, 1].map((lado) => (
          <g key={lado} transform={lado ? "rotate(180 540 960)" : undefined}><g transform="rotate(-32 0 0) translate(-420 0)">
            <path d={`${onda(f, 205, 26, 17)}L1200 -700L-100 -700Z`} fill={c.o2} opacity={0.5} /><path d={`${onda(f, 150, 24, 21)}L1200 -700L-100 -700Z`} fill={c.o} />
            {[0, 1, 2].map((i) => <path key={i} d={onda(f + i * 9, 250 + i * 26, 24 - i * 3, 19 + i * 2)} fill="none" stroke={c.l} strokeWidth={3 - i * 0.7} opacity={0.7 - i * 0.2} />)}
          </g></g>))}
      </svg>
    </AbsoluteFill>
  );
};
/** Troca de cena: onda líquida que sobe ou círculo que cresce, com uma camada de cor na frente. */
export const Entra: React.FC<{ f: number; t: number; modo: "onda" | "circulo"; faixa: string; y?: number; children: React.ReactNode }> = ({ f, t, modo, faixa, y = 1000, children }) => {
  const corte = (k: number) => {
    if (k >= 1) return undefined;
    if (modo === "circulo") return `circle(${(k * 1420).toFixed(1)}px at 540px ${y}px)`;
    const h = mix(2080, -190, k), a = 120 * Math.sin(Math.PI * k) + 20, p = Array.from({ length: 25 }, (_, i) => { const x = i * 45; return `${x}px ${(h + a * Math.sin(x / 190 + f / 5) + a * 0.35 * Math.sin(x / 80 - f / 4)).toFixed(1)}px`; });
    return `polygon(${p.join(",")}, 1080px 1920px, 0px 1920px)`;
  };
  const k1 = entre(f, t - 9, t + 13, passa), k2 = entre(f, t - 5, t + 18, passa); if (k1 <= 0) return null;
  return <>{k2 < 1 && <AbsoluteFill style={{ background: faixa, clipPath: corte(k1) }} />}{k2 > 0 && <AbsoluteFill style={{ clipPath: corte(k2) }}>{children}</AbsoluteFill>}</>;
};

export type Palavra = { p: string; t: number; cor?: string };
export type Linha = { w: Palavra[]; tam: number; peso?: number; cor: string; esp?: string };
/** Bloco de texto em perspectiva: cada palavra chega com a voz, vinda de perto e com desfoque. */
export const Texto: React.FC<{ f: number; ate?: number; topo: number; linhas: Linha[]; gira?: number; entrelinha?: number }> = ({ f, ate = 1e6, topo, linhas, gira = 1, entrelinha = 1.04 }) => {
  const ini = Math.min(...linhas.flatMap((l) => l.w.map((x) => x.t))) - 5; if (f < ini || f > ate + 4) return null; const s = entre(f, ate - 9, ate + 4, vai);
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top: topo, perspective: 1400 }}>
      <div style={{ textAlign: "center", fontFamily: MONT, transform: `translateY(${-90 * s}px) scale(${1 - 0.12 * s}) rotateY(${gira * (9 * Math.sin((f - ini) / 38 + 2.4))}deg) rotateX(${gira * 5 * Math.sin((f - ini) / 47 + 1)}deg) rotateZ(${gira * -1.6}deg)`, opacity: 1 - s, filter: s > 0.02 ? `blur(${10 * s}px)` : undefined }}>
        {linhas.map((l, i) => (
          <div key={i} style={{ whiteSpace: "nowrap", fontSize: l.tam, lineHeight: entrelinha, letterSpacing: l.esp ?? "-0.035em", color: l.cor, fontWeight: l.peso ?? 600 }}>
            {l.w.map((x, j) => { const k = entre(f, x.t - 5, x.t + 13, pousa), o = entre(f, x.t - 5, x.t + 1); return <span key={j} style={{ display: "inline-block", marginRight: j < l.w.length - 1 ? "0.24em" : 0, color: x.cor, opacity: o, transform: `translateY(${mix(70, 0, k)}px) scale(${mix(1.45, 1, k)}) rotate(${mix(5, 0, k)}deg)`, filter: k < 0.97 ? `blur(${mix(16, 0, k)}px)` : undefined }}>{x.p}</span>; })}
          </div>))}
      </div>
    </div>
  );
};
export const Selo: React.FC<{ f: number; t: number; ate?: number; topo: number; tam?: number; fundo: string; cor: string; children: React.ReactNode }> = ({ f, t, ate = 1e6, topo, tam = 46, fundo, cor, children }) => {
  const k = entre(f, t, t + 20, pousa), s = entre(f, ate - 8, ate, vai); if (k <= 0 || s >= 1) return null;
  return <div style={{ position: "absolute", left: 0, right: 0, top: topo, display: "flex", justifyContent: "center", opacity: Math.min(1, k * 3) * (1 - s), transform: `translateY(${mix(60, 0, k)}px) scale(${mix(0.7, 1, k) - 0.1 * s})` }}><div style={{ background: fundo, color: cor, borderRadius: 99, padding: "0.36em 0.95em 0.4em", fontFamily: MONT, fontWeight: 800, fontSize: tam, letterSpacing: "-0.015em", whiteSpace: "nowrap", boxShadow: "0 14px 40px rgba(0,0,0,.22)" }}>{children}</div></div>;
};
/** Fogo de artifício: faíscas com rastro, freadas pelo ar e puxadas para baixo. */
export const Fogo: React.FC<{ f: number; t: number; x: number; y: number; r?: number; cor?: string; n?: number }> = ({ f, t, x, y, r = 380, cor = COR.claro, n = 46 }) => {
  const u = (f - t) / 78; if (u <= 0 || u >= 1) return null;
  const pos = (i: number, q: number) => { const a = (i / n) * 6.283 + acaso(i + t) * 0.25, d = r * (0.55 + 0.45 * acaso(i * 3 + t)) * (i % 3 === 0 ? 0.55 : 1) * (1 - Math.exp(-4.2 * q)); return [x + Math.cos(a) * d, y + Math.sin(a) * d + 150 * q * q]; };
  return <g>{u < 0.12 && <circle cx={x} cy={y} r={r * 0.5 * (u / 0.12)} fill={cor} opacity={0.35 * (1 - u / 0.12)} />}{Array.from({ length: n }, (_, i) => { const [a, b] = pos(i, u), [c, d] = pos(i, Math.max(0, u - 0.075 * (1 - u * 0.4))), pisca = u > 0.45 ? 0.45 + 0.55 * acaso(i * 7 + Math.floor(f / 3)) : 1; return <line key={i} x1={c} y1={d} x2={a} y2={b} stroke={i % 4 === 0 ? "#fff" : i % 4 === 2 ? "#ffc48f" : cor} strokeWidth={mix(7, 2, u)} strokeLinecap="round" opacity={(1 - u ** 2.4) * pisca} />; })}</g>;
};
export const Confete: React.FC<{ f: number; t: number; n?: number; cores?: string[]; dura?: number }> = ({ f, t, n = 70, cores = [COR.claro, "#fff", "#ffc48f", COR.laranja], dura = 170 }) => {
  const u = f - t; if (u <= 0 || u >= dura) return null;
  return <g opacity={1 - entre(u, dura - 40, dura)}>{Array.from({ length: n }, (_, i) => { const l = i % 2, a = acaso(i + t), b = acaso(i * 5 + t), vx = (l ? -1 : 1) * (5 + 13 * a), vy = -(20 + 26 * b), d = 1 - Math.exp(-u / 26), x = (l ? 1120 : -40) + vx * 26 * d * 1.7, y = 1500 + vy * 26 * d * 1.75 + 3.1 * u + 14 * Math.sin(u / 9 + i); return <rect key={i} x={-9} y={-15} width={18} height={30} rx={3} fill={cores[i % cores.length]} transform={`translate(${x} ${y}) rotate(${u * (3 + 6 * a) + i * 40}) scale(1 ${Math.cos(u / (5 + 5 * b) + i)})`} />; })}</g>;
};
