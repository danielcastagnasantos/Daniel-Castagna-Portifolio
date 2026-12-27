import { AbsoluteFill } from "remotion";
import { SIMBOLO } from "./marca/geometria";
import { entre, M, mix, passa, pousa, vai } from "./ritmo";
/** "Com a Top Brasil": a linha de luz desenha o símbolo da marca, depois se estica e vira a luz do chão da bike. */
export const CHAO = 1262;
export const LuzDaMarca: React.FC<{ f: number }> = ({ f }) => {
  const a = f - M.c3, L = 560, h = SIMBOLO.esp * L, fecha = entre(a, 74, 96, passa), some = entre(a, 100, 116);
  if (some >= 1) return null;
  const barras = [[0, 6], [45, 13], [-45, 20]].map(([g, t]) => ({ g, k: entre(a, t, t + 26, pousa) })), pontos = entre(a, 30, 52, pousa), luz = entre(a, 30, 86, vai), giro = mix(-7, 0, entre(a, 0, 70, pousa)), z = mix(0.94, 1.03, entre(a, 0, 96));
  const larg = mix(L, 1500, fecha), alt = mix(h, 5, entre(a, 74, 90, passa)), y = mix(880, CHAO, entre(a, 80, 98, passa));
  const metal = `linear-gradient(100deg, #c9510a 0%, #ff7a1f 40%, #fff0e0 50%, #ff7a1f 60%, #c9510a 100%)`;
  return (
    <AbsoluteFill style={{ opacity: 1 - some }}>
      <AbsoluteFill style={{ background: "radial-gradient(ellipse 900px 900px at 50% 46%, #17191d 0%, #0a0b0e 55%, #050608 100%)", opacity: 1 - entre(a, 82, 100) }} />
      <AbsoluteFill style={{ background: `radial-gradient(ellipse ${mix(420, 760, entre(a, 0, 40, pousa))}px ${mix(420, 760, entre(a, 0, 40, pousa))}px at 50% 880px, rgba(255,106,19,.26), rgba(255,106,19,0) 70%)`, opacity: 1 - entre(a, 70, 90) }} />
      <div style={{ position: "absolute", left: 540, top: y, transform: `rotate(${giro * (1 - fecha)}deg) scale(${z})` }}>
        {barras.slice(1).map(({ g, k }) => <div key={g} style={{ position: "absolute", left: -L / 2, top: -h / 2, width: L, height: h, transform: `rotate(${g * (1 - fecha)}deg) scale(${k}, ${1 - 0.98 * fecha})`, background: metal, backgroundSize: "300% 100%", backgroundPosition: `${mix(100, 0, luz)}% 0` }} />)}
        {[1, -1].map((s) => <div key={s} style={{ position: "absolute", left: -SIMBOLO.raio * L, top: s * SIMBOLO.dist * L * (1 - fecha) - SIMBOLO.raio * L, width: 2 * SIMBOLO.raio * L, height: 2 * SIMBOLO.raio * L, borderRadius: "50%", background: "#ff7a1f", transform: `scale(${pontos * (1 - fecha)})` }} />)}
        <div style={{ position: "absolute", left: -larg / 2, top: -alt / 2, width: larg, height: alt, transform: `scaleX(${barras[0].k})`, background: fecha > 0.02 ? `linear-gradient(90deg, rgba(255,106,19,${1 - fecha}) 0%, #ff8a3c 22%, #fff0e0 50%, #ff8a3c 78%, rgba(255,106,19,${1 - fecha}) 100%)` : metal, backgroundSize: fecha > 0.02 ? undefined : "300% 100%", backgroundPosition: fecha > 0.02 ? undefined : `${mix(100, 0, luz)}% 0`, boxShadow: `0 0 ${mix(0, 60, fecha)}px ${mix(0, 14, fecha)}px rgba(255,106,19,${0.75 * fecha})` }} />
      </div>
    </AbsoluteFill>
  );
};
