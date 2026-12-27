import { AbsoluteFill, Audio, staticFile, useCurrentFrame } from "remotion";
import { Plano, Sombra } from "./Filme";
import { Legenda, Titulo } from "./Texto";
import { BATIDA, CORTE, entre, mix, passa, pousa, seg } from "./ritmo";

const VOZ = 0.62, CORTADO = 0.248, fala = (t: number) => seg(VOZ + (t > 2.5 ? t - CORTADO : t));   // tempos da gravação; a respiração do meio foi encurtada
const F1 = [["Você", 0], ["sabe", 0.453], ["o", 0.859], ["quanto", 0.952], ["trabalhou", 1.312, 1]] as const;
const F2 = [["para", 2.833], ["chegar", 3.1], ["até", 3.483], ["aqui.", 3.715, 1]] as const;
const falas = (l: readonly (readonly [string, number, number?])[]) => l.map(([p, t, forte]) => ({ p, t: fala(t), forte: !!forte }));

const PREV_FIM = 330;
export const Previa: React.FC<{ som?: boolean; fimLegenda?: number }> = ({ som = true, fimLegenda = PREV_FIM }) => {
  const f = useCurrentFrame(), { porta, partida, frontal } = CORTE;
  // 1. o risco de luz do farol se abre como uma fenda e revela a porta
  const fenda = entre(f, porta - 1, porta + 8, passa), brilho = entre(f, porta - 13, porta, passa) * (1 - entre(f, porta + 3, porta + 15, pousa)), yF = 1118, yS = mix(yF, -230, fenda), yI = mix(yF, 2150, fenda);
  // 2. a batida da porta balança a câmera; 3. o motor treme o painel de leve
  const dt = f - BATIDA, golpe = dt >= 0 && f < partida ? Math.exp(-dt / 5) : 0, m = f - partida, treme = m > 6 && f < frontal + 13 ? Math.exp(-(m - 6) / 26) : 0;
  const balanco = golpe ? `scale(1.012) translate(${-7 * golpe * Math.cos(dt * 1.1)}px, ${5 * golpe * Math.sin(dt * 1.4)}px)` : undefined, motor = treme > 0.02 ? `scale(${1 + 0.006 * treme}) translate(${1.6 * treme * Math.sin(m * 2.4)}px, ${2.6 * treme * Math.sin(m * 1.9)}px)` : undefined;
  // 4. a barra a 45 graus do símbolo da marca atravessa a tela e troca o plano
  const g = entre(f, frontal - 1, frontal + 12, passa), D = 2300, x = mix(-D / 2 - 130, D / 2 + 130, g), barra = g > 0 && g < 1;
  return (
    <AbsoluteFill style={{ background: "#050608" }}>
      {f < porta + 9 && <Plano nome="garagem" f={f} total={114} />}
      {f >= porta && f < partida && <AbsoluteFill style={{ maskImage: fenda < 1 ? `linear-gradient(180deg, transparent ${yS - 110}px, #000 ${yS + 110 * fenda}px, #000 ${yI - 110 * fenda}px, transparent ${yI + 110}px)` : undefined }}><Plano nome="porta" f={f - porta} total={42} style={{ transform: balanco }} /></AbsoluteFill>}
      {brilho > 0.004 && <AbsoluteFill style={{ mixBlendMode: "screen", opacity: brilho }}>
        {[-1, 1].map((s) => { const y = s < 0 ? yS : yI; return <div key={s} style={{ position: "absolute", left: -100, right: -100, top: y - 210, height: 420, background: "radial-gradient(ellipse 88% 50% at 60% 50%, rgba(255,252,246,1) 0%, rgba(255,232,204,.72) 9%, rgba(190,206,235,.30) 30%, rgba(120,160,220,0) 70%)" }} />; })}
      </AbsoluteFill>}
      {f >= partida && g < 1 && <Plano nome="partida" f={f - partida} total={67} style={{ transform: motor }} />}
      {f >= frontal && <AbsoluteFill style={barra ? { clipPath: `polygon(${[[-3000, -3000], [x, -3000], [x, 3000], [-3000, 3000]].map(([a, b]) => { const c = Math.SQRT1_2; return `${540 + a * c - b * c}px ${960 + a * c + b * c}px`; }).join(",")})` } : undefined}><Plano nome="frontal" f={f - frontal} total={99} /></AbsoluteFill>}
      {barra && <AbsoluteFill style={{ mixBlendMode: "screen" }}>
        <div style={{ position: "absolute", left: 540, top: 960, transform: `rotate(45deg) translateX(${x}px)` }}>
          <div style={{ position: "absolute", left: -330, width: 660, top: -1700, height: 3400, background: "linear-gradient(90deg, rgba(255,90,10,0) 0%, rgba(255,96,14,.30) 34%, rgba(255,120,36,.95) 48%, #fff3e6 50%, rgba(255,120,36,.95) 52%, rgba(255,96,14,.22) 64%, rgba(255,90,10,0) 100%)" }} />
        </div>
      </AbsoluteFill>}
      <Sombra y={1505} h={170} k={0.62 * entre(f, 30, 60) * (1 - entre(f, 280, 299))} />
      {f >= frontal && <Titulo f={f} t={frontal + 3} />}
      <Legenda f={f} de={fala(0)} ate={partida + 40} falas={falas(F1)} />
      <Legenda f={f} de={fala(2.833)} ate={fimLegenda} falas={falas(F2)} />
      {som && <Audio src={staticFile("audio/previa.flac")} />}
    </AbsoluteFill>
  );
};
