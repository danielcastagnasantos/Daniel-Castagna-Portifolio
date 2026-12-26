/** A tela cheia recua e vira um story no celular. Primeiro com a marca de um cliente, depois com o anúncio de quem assiste. */
import { AbsoluteFill } from "remotion";
import { assenta, bezier, mix, passo, pulso } from "../cenas/base";
import { COR } from "../dados/anuncio";
import { Logo } from "../marca/Logo";
import { WhatsApp } from "../marca/WhatsApp";
import { CENA, dita, Frase, LILAS, ROXO, txt, useTempo } from "./base";
import { Vitrine } from "./Vitrine";

const L = 540, A = 960, BARRA = 176;
const cheio: React.CSSProperties = { position: "absolute", inset: 0, overflow: "hidden" };
const Nome: React.FC<{ a: string; b: string; cor: string; y: number }> = ({ a, b, cor, y }) => <div style={{ ...txt, position: "absolute", left: 44, top: y, fontSize: 92, color: cor }}><div style={{ fontWeight: 500 }}>{a}</div><div>{b}</div></div>;

const Loja: React.FC = () => <div style={{ ...cheio, background: "#F3ECE2" }}><div style={{ position: "absolute", left: 120, top: 250, width: 620, height: 620, borderRadius: "50%", background: "#E5383B" }} /><div style={{ position: "absolute", left: 250, top: 380, width: 360, height: 360, borderRadius: "50%", border: "34px solid #F3ECE2" }} /><Nome a="Sua" b="loja" cor="#16110D" y={120} /></div>;
const Restaurante: React.FC = () => <div style={{ ...cheio, background: "#0D3B2C" }}>{[660, 500, 340].map((d, i) => <div key={d} style={{ position: "absolute", left: L / 2 - d / 2, top: 640 - d / 2, width: d, height: d, borderRadius: "50%", background: ["#F2E3BF", "#E9D3A0", "#E8752B"][i] }} />)}<Nome a="Seu" b="restaurante" cor="#F2E3BF" y={110} /></div>;
const Clinica: React.FC = () => <div style={{ ...cheio, background: "#D8E8FF" }}>{[0, 90].map((g) => <div key={g} style={{ position: "absolute", left: 60, top: 525, width: 420, height: 150, borderRadius: 75, background: "#1D5CFF", transform: `rotate(${g}deg)`, opacity: 0.92 }} />)}<Nome a="Sua" b="clínica" cor="#0A1E4F" y={120} /></div>;
/** O anúncio de quem assiste, montado peça por peça: marca, produto e WhatsApp entram junto com a voz. */
const SeuAnuncio: React.FC<{ t: number }> = ({ t }) => {
  const salto = (de: number) => { const k = passo(t, de, de + 0.45, assenta); return { opacity: passo(t, de - 0.02, de + 0.08), transform: `translateY(${(1 - k) * 60}px) scale(${mix(0.72, 1, k) + 0.07 * pulso(t, de + 0.02, 0.08, 0.2)})` }; };
  const vazio = (de: number) => 0.55 * (1 - passo(t, de - 0.02, de + 0.08));
  return (
    <div style={{ ...cheio, background: `radial-gradient(70% 42% at 50% 52%, #A56BFF, ${ROXO} 48%, #34108A)` }}>
      <svg width={L} height={A} style={{ position: "absolute" }} fill="none" stroke="#fff" strokeWidth={5} strokeLinecap="round" strokeDasharray="22 17">
        <rect x={120} y={104} width={300} height={104} rx={52} opacity={vazio(T.nome)} />
        <rect x={150} y={330} width={240} height={250} rx={34} opacity={vazio(T.produto)} />
        <rect x={60} y={786} width={420} height={108} rx={54} opacity={vazio(T.zap)} />
      </svg>
      <div style={{ ...txt, position: "absolute", left: 0, right: 0, top: 108, textAlign: "center", fontSize: 88, ...salto(T.nome) }}>Sua marca</div>
      {/* pedestal */}
      <svg width={L} height={A} style={{ position: "absolute" }}>
        <defs><linearGradient id="ped" x1="0" x2="1"><stop offset="0" stopColor="#2A0C70" /><stop offset=".45" stopColor="#7B3BF0" /><stop offset="1" stopColor="#23095F" /></linearGradient></defs>
        <path d="M80 640V700A190 44 0 0 0 460 700V640Z" fill="url(#ped)" /><ellipse cx={270} cy={640} rx={190} ry={44} fill="#B48BFF" /><ellipse cx={270} cy={640} rx={150} ry={31} fill="#D9C4FF" opacity={0.6} />
      </svg>
      <div style={{ position: "absolute", inset: 0, transformOrigin: "270px 560px", ...salto(T.produto) }}>
        <svg width={L} height={A}>
          <ellipse cx={270} cy={644} rx={152} ry={30} fill="#2A0C70" opacity={0.45} /><g transform="translate(0 26)">
          <path d="M270 296 408 360 270 424 132 360Z" fill="#fff" /><path d="M132 360 270 424V640L132 572Z" fill="#E4D6FF" /><path d="M408 360 270 424V640L408 572Z" fill="#B794F6" /><path d="M224 317 362 381V430L316 451V402L178 338Z" fill="#7C3AED" opacity={0.85} />
          <text x={0} y={0} transform="matrix(.906 .423 0 1 148 480)" fill="#3B1391" fontFamily={txt.fontFamily} fontWeight={700} fontSize={35} letterSpacing={-1.4}><tspan x={0}>Seu</tspan><tspan x={0} dy={33}>produto</tspan></text></g>
        </svg>
      </div>
      <div style={{ position: "absolute", left: 60, top: 786, width: 420, height: 108, borderRadius: 54, background: "#1FBF5B", boxShadow: "0 18px 50px rgba(0,0,0,.35)", display: "flex", alignItems: "center", justifyContent: "center", gap: 16, ...salto(T.zap) }}><WhatsApp tam={56} cor="#fff" /><span style={{ ...txt, fontSize: 47 }}>Seu WhatsApp</span></div>
    </div>
  );
};

/** quando cada tela entra, em segundos da cena */
const T = { cliente: 0.9, loja: 1.3, restaurante: 1.6, clinica: 1.9, anuncio: 2.2, nome: 2.27, produto: dita(5, 6) - CENA.celular - 0.02, zap: dita(5, 10) - CENA.celular - 0.02 };

export const Celular: React.FC = () => {
  const t = useTempo(), v = (f: number, p: number) => dita(f, p) - CENA.celular;
  const k = passo(t, 0, 0.95, bezier(0.6, 0, 0.1, 1)), vira = passo(t, 0.1, 1.3, assenta), bate = pulso(t, T.nome, 0.06, 0.3) + pulso(t, T.produto, 0.06, 0.3) + pulso(t, T.zap, 0.06, 0.3);
  const telas: [number, React.ReactNode, string][] = [
    [-1, <div key="v" style={{ position: "absolute", width: 1080, height: 1920, transform: "scale(.5)", transformOrigin: "0 0" }}><Vitrine soma={CENA.celular - CENA.vitrine} /></div>, "139,77,255"],
    [T.cliente, <div key="c" style={{ ...cheio, background: `linear-gradient(180deg,#F27A1C,${COR.laranja} 50%,#C94F00)` }}><Logo largura={400} style={{ position: "absolute", left: 70, top: 340 }} /></div>, "235,102,9"],
    [T.loja, <Loja key="l" />, "229,56,59"], [T.restaurante, <Restaurante key="r" />, "40,150,110"], [T.clinica, <Clinica key="k" />, "29,92,255"], [T.anuncio, <SeuAnuncio key="m" t={t} />, "139,77,255"],
  ];
  const n = telas.reduce((q, x, i) => (t >= x[0] ? i : q), 0), luz = telas[n][2];
  return (
    <AbsoluteFill style={{ background: "#050308", perspective: 2400, perspectiveOrigin: "50% 55%" }}>
      <AbsoluteFill style={{ background: `radial-gradient(56% 40% at 50% 60%, rgba(${luz},.42), rgba(${luz},0) 100%)`, opacity: k * (1 + 0.5 * bate) }} />
      <div style={{ position: "absolute", left: 270, top: mix(480, 600, k), width: L, height: A + BARRA, transformOrigin: `50% ${A / 2}px`, transformStyle: "preserve-3d", transform: `scale(${mix(2, 1, k) * (1 + 0.035 * bate)}) rotateY(${k * mix(-20, 7, passo(t, 0.3, 5.4, (x) => x)) * vira}deg) rotateX(${3 * k}deg)` }}>
        {/* aparelho */}
        <div style={{ position: "absolute", inset: -17, borderRadius: 84, background: "linear-gradient(120deg,#8d8a96,#2a2830 18%,#17161b 60%,#6a6773)", boxShadow: `0 60px 140px rgba(0,0,0,.7), 0 0 120px rgba(${luz},${0.22 + 0.3 * bate})` }} />
        <div style={{ position: "absolute", inset: -11, borderRadius: 78, background: "#000" }} />
        <div style={{ position: "absolute", inset: 0, borderRadius: mix(0, 66, passo(t, 0, 0.3)), overflow: "hidden", background: "#000" }}>
          <div style={{ position: "absolute", left: 0, top: 0, width: L, height: A, overflow: "hidden", borderRadius: "0 0 22px 22px" }}>
            {telas.map(([de, tela], i) => {
              if (t < de || i < n - 1) return null;
              const e = i === 0 ? 1 : passo(t, de, de + 0.2, assenta);
              return <div key={i} style={{ position: "absolute", inset: 0, transform: `translateX(${(1 - e) * 100}%)` }}>{tela}</div>;
            })}
            <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: 150, background: "linear-gradient(180deg,rgba(0,0,0,.42),transparent)", opacity: k }} />
            <div style={{ position: "absolute", left: 22, right: 22, top: 26, display: "flex", gap: 6, opacity: k }}>
              {telas.map((x, i) => { const fim = telas[i + 1]?.[0] ?? 5.4; return <div key={i} style={{ flex: 1, height: 5, borderRadius: 3, background: "rgba(255,255,255,.38)", overflow: "hidden" }}><div style={{ width: `${passo(t, Math.max(0, x[0]), fim, (q) => q) * 100}%`, height: "100%", background: "#fff" }} /></div>; })}
            </div>
          </div>
          <div style={{ position: "absolute", left: 24, top: A + 24, width: 400, height: 76, borderRadius: 38, border: "2.5px solid rgba(255,255,255,.4)", ...txt, fontWeight: 500, fontSize: 28, letterSpacing: "-0.02em", lineHeight: "72px", paddingLeft: 28, boxSizing: "border-box", color: "rgba(255,255,255,.75)" }}>Enviar mensagem</div>
          <svg width={52} height={52} viewBox="0 0 24 24" style={{ position: "absolute", left: 456, top: A + 37 }}><path d="M12 20.5S3.5 15.6 3.5 9.4A4.6 4.6 0 0 1 12 6.9a4.6 4.6 0 0 1 8.5 2.5c0 6.2-8.5 11.1-8.5 11.1Z" fill="none" stroke="#fff" strokeWidth={1.9} strokeLinejoin="round" /></svg>
          {/* reflexo do vidro */}
          <div style={{ position: "absolute", inset: 0, background: "linear-gradient(112deg, rgba(255,255,255,.16), rgba(255,255,255,0) 34%)", opacity: k }} />
        </div>
      </div>
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(5,3,8,.9) 0%, rgba(5,3,8,.7) 24%, rgba(5,3,8,0) 34%, rgba(5,3,8,0) 80%, #050308 100%)", opacity: k }} />
      <Frase tam={116} y={186} sai={1.92} linhas={[[{ s: "Agora imagina", t: v(4, 0) }], [{ s: "a sua empresa", t: v(4, 2) }], [{ s: "assim.", t: v(4, 5), cor: LILAS }]]} />
      <Frase tam={116} y={186} linhas={[[{ s: "Sua marca.", t: v(5, 3) }], [{ s: "Seu produto.", t: v(5, 6) }], [{ s: "Seu WhatsApp.", t: v(5, 10), cor: LILAS }]]} />
    </AbsoluteFill>
  );
};
