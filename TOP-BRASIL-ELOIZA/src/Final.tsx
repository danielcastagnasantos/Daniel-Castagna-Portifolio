import { AbsoluteFill, staticFile } from "remotion";
import { Letras, S, Simbolo } from "./marca/Logo";
import { INSTAGRAM, WHATSAPP } from "./marca/icones";
import { CONTATO, COR } from "./dados";
import { Plano } from "./Filme";
import { FONTE } from "./Texto";
import { entre, M, mix, pousa, vai } from "./ritmo";
const peso = (w: number) => `"wght" ${w}, "opsz" 32`;
/** Linha que sobe por trás de uma máscara. */
const Linha: React.FC<{ a: number; t: number; top: number; tam: number; w?: number; cor?: string; esp?: string; children: React.ReactNode }> = ({ a, t, top, tam, w = 640, cor = "#fff", esp = "-0.035em", children }) => {
  const k = entre(a, t, t + 34, pousa), v = (entre(a + 1, t, t + 34, pousa) - k) * tam;
  return <div style={{ position: "absolute", left: 0, right: 0, top: top - tam * 0.2, height: tam * 1.5, overflow: "hidden", display: "flex", justifyContent: "center", alignItems: "center", fontFamily: FONTE, fontSize: tam, letterSpacing: esp, color: cor, whiteSpace: "nowrap", fontVariationSettings: peso(w) }}><div style={{ display: "flex", alignItems: "center", transform: `translateY(${mix(120, 0, k)}%)`, filter: v > 0.7 ? `blur(${Math.min(4, v * 0.4)}px)` : undefined }}>{children}</div></div>;
};
/** Logomarca original: fundo laranja, letras pretas e símbolo branco, montada parte por parte. */
export const Marca: React.FC<{ a: number; lado: number; top: number }> = ({ a, lado, top }) => {
  const abre = entre(a, 2, 30, pousa), brilho = entre(a, 360, 408, vai), pulso = entre(a, 360, 372, pousa) * (1 - entre(a, 376, 440, vai)), L = 554;
  return (
    <div style={{ position: "absolute", left: 540 - lado / 2, top, width: lado, height: lado, transform: `scale(${1 + 0.022 * pulso})`, clipPath: `inset(${50 * (1 - abre)}% 0 ${50 * (1 - abre)}% 0)`, background: COR.laranja, overflow: "hidden" }}>
      <svg width={lado} height={lado} viewBox={`0 0 ${L} ${L}`}>
        <Letras cor="#000" k={(i, l) => entre(a, (l === "top" ? 14 : l === "brasil" ? 20 : 30) + i * 1.2, (l === "top" ? 14 : l === "brasil" ? 20 : 30) + i * 1.2 + 24, pousa)} />
        <g transform={`translate(${S.cx} ${S.cy}) rotate(${mix(-45, 0, entre(a, 20, 60, pousa))})`}><Simbolo L={S.L} cor="#fff" barra={[entre(a, 20, 44, pousa), entre(a, 25, 49, pousa), entre(a, 30, 54, pousa)]} ponto={entre(a, 38, 60, pousa)} /></g>
      </svg>
      {[entre(a, 52, 92, vai), brilho].map((k, i) => k > 0 && k < 1 && <div key={i} style={{ position: "absolute", top: -lado, left: mix(-0.9, 1.3, k) * lado, width: lado * 0.34, height: lado * 3, transform: "rotate(45deg)", background: "linear-gradient(90deg, rgba(255,255,255,0), rgba(255,255,255,.55), rgba(255,255,255,0))" }} />)}
    </div>
  );
};
/** Assinatura: tudo que a pessoa precisa para chamar a Eloiza, parado na tela por mais de 5 segundos. */
export const Final: React.FC<{ f: number }> = ({ f }) => {
  const a = f - M.c5, k = entre(a, 0, 462), bot = entre(a, 118, 152, pousa), toque = entre(a, 200, 212, vai) * (1 - entre(a, 214, 236, pousa)), raio = [entre(a, 176, 226, vai), entre(a, 300, 350, vai), entre(a, 404, 450, vai)];
  return (
    <AbsoluteFill style={{ background: "#07080a", overflow: "hidden" }}>
      <Plano nome="frontal" f={98} total={99} style={{ transform: `scale(${mix(1.22, 1.3, k)}) translateY(${mix(40, 10, k)}px)`, filter: "blur(26px) brightness(.62) saturate(1.1)" }} />
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(9,10,12,.80) 0%, rgba(14,15,18,.62) 38%, rgba(9,10,12,.86) 100%)" }} />
      <div style={{ position: "absolute", left: -700, top: mix(1500, 1360, k), width: 2500, height: 900, background: "radial-gradient(ellipse 50% 50% at 50% 50%, rgba(255,106,19,.55), rgba(255,106,19,0) 100%)" }} />
      <div style={{ position: "absolute", left: mix(-500, 900, entre(a, 0, 462)), top: -600, width: 420, height: 3200, transform: "rotate(45deg)", background: "linear-gradient(90deg, rgba(255,150,80,0), rgba(255,150,80,.12), rgba(255,150,80,0))" }} />
      <AbsoluteFill style={{ backgroundImage: `url(${staticFile("grao.png")})`, backgroundPosition: `${(f * 197) % 540}px ${(f * 131) % 540}px`, opacity: 0.16 }} />
      <Marca a={a} lado={300} top={236} />
      <Linha a={a} t={22} top={586} tam={76} w={690}>TODA CONQUISTA</Linha>
      <Linha a={a} t={27} top={670} tam={76} w={690}>MERECE&nbsp;<span style={{ color: COR.claro }}>PROTEÇÃO.</span></Linha>
      <div style={{ position: "absolute", left: 540 - 60, top: 794, width: 120, height: 5, background: COR.claro, transform: `scaleX(${entre(a, 44, 76, pousa)})` }} />
      <Linha a={a} t={58} top={992 - CONTATO.tam} tam={CONTATO.tam} w={760} esp="0.01em">{CONTATO.nome}</Linha>
      <Linha a={a} t={68} top={1008} tam={51} w={500} cor="rgba(255,255,255,.88)" esp="-0.02em">{CONTATO.cargo}</Linha>
      <Linha a={a} t={80} top={1112} tam={92} w={700}><svg width={82} height={82} viewBox="0 0 24 24" style={{ marginRight: 24 }}><path d={WHATSAPP} fill={COR.whatsapp} /></svg>{CONTATO.whatsapp}</Linha>
      <Linha a={a} t={90} top={1232} tam={62} w={580}><svg width={58} height={58} viewBox="0 0 24 24" style={{ marginRight: 20 }}><defs><radialGradient id="ig" cx="30%" cy="107%" r="150%"><stop offset="0" stopColor="#fdf497" /><stop offset=".05" stopColor="#fdf497" /><stop offset=".45" stopColor="#fd5949" /><stop offset=".6" stopColor="#d6249f" /><stop offset=".9" stopColor="#285AEB" /></radialGradient></defs><path d={INSTAGRAM} fill="url(#ig)" /></svg>{CONTATO.instagram}</Linha>
      <div style={{ position: "absolute", left: 110, width: 860, top: 1352, height: 144, borderRadius: 18, overflow: "hidden", background: "linear-gradient(180deg, #ff7a1f, #eb6609)", boxShadow: `0 18px 60px rgba(255,106,19,${0.34 * bot})`, opacity: Math.min(1, bot * 3), transform: `translateY(${mix(70, 0, bot)}px) scale(${mix(0.94, 1, bot) - 0.035 * toque})`, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: FONTE, fontSize: 63, letterSpacing: "-0.022em", color: "#fff", fontVariationSettings: peso(760) }}>
        {CONTATO.chamada}
        {raio.map((r, i) => r > 0 && r < 1 && <div key={i} style={{ position: "absolute", top: -300, left: mix(-300, 1000, r), width: 150, height: 760, transform: "rotate(45deg)", background: "linear-gradient(90deg, rgba(255,255,255,0), rgba(255,255,255,.42), rgba(255,255,255,0))" }} />)}
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 1528, textAlign: "center", fontFamily: FONTE, fontSize: 33, letterSpacing: "-0.01em", color: "rgba(255,255,255,.66)", fontVariationSettings: peso(450), opacity: entre(a, 130, 160) }}>{CONTATO.aviso}</div>
    </AbsoluteFill>
  );
};
