import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { C, f, FONT, GROUND_Y } from "../theme";
import { StickFigure } from "../components/StickFigure";
import { DottedLine } from "../components/Background";
import { Burst, GoldGlow, Shockwave } from "../components/FX";
import G from "../timeline_gancho.json";

const START = G.scenes.fear[0];
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const FIG = { x: 320 };
const CAM = { cx: 770, cy: 760 };
const BOX = { x: 175, y: 690, w: 290, h: 530 }; // enquadramento do visor em volta do personagem

/** Câmera de tripé em traço branco, virada para a esquerda (para o personagem) */
const TripodCamera: React.FC<{ rec: number; slash: number; dim: number }> = ({ rec, slash, dim }) => (
  <svg
    width={1080}
    height={1920}
    viewBox="0 0 1080 1920"
    style={{ position: "absolute", left: 0, top: 0, overflow: "visible", opacity: 1 - 0.45 * dim }}
  >
    <g fill="none" stroke={C.white} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round">
      {/* tripé */}
      <line x1={CAM.cx} y1={CAM.cy + 90} x2={CAM.cx - 120} y2={GROUND_Y} />
      <line x1={CAM.cx} y1={CAM.cy + 90} x2={CAM.cx + 120} y2={GROUND_Y} />
      <line x1={CAM.cx} y1={CAM.cy + 90} x2={CAM.cx} y2={GROUND_Y} />
      {/* corpo */}
      <rect x={CAM.cx - 110} y={CAM.cy - 85} width={240} height={170} rx={22} fill="#0b0b0b" />
      {/* visor superior */}
      <path d={`M ${CAM.cx - 20} ${CAM.cy - 85} L ${CAM.cx} ${CAM.cy - 122} L ${CAM.cx + 70} ${CAM.cy - 122} L ${CAM.cx + 86} ${CAM.cy - 85}`} />
      {/* lente */}
      <rect x={CAM.cx - 185} y={CAM.cy - 52} width={75} height={104} rx={14} fill="#0b0b0b" />
      <circle cx={CAM.cx - 185} cy={CAM.cy} r={44} fill="#0b0b0b" />
      <circle cx={CAM.cx - 185} cy={CAM.cy} r={22} />
    </g>
    {/* luz REC */}
    <circle cx={CAM.cx + 98} cy={CAM.cy - 56} r={11} fill={C.red} opacity={rec} />
    <circle cx={CAM.cx + 98} cy={CAM.cy - 56} r={24} fill="none" stroke={C.red} strokeWidth={2} opacity={rec * 0.5} />
    {/* risco vermelho */}
    {slash > 0 && (
      <g strokeLinecap="round">
        <line x1={CAM.cx - 250} y1={CAM.cy + 170} x2={CAM.cx - 250 + 420 * slash} y2={CAM.cy + 170 - 330 * slash} stroke="#070707" strokeWidth={26} />
        <line x1={CAM.cx - 250} y1={CAM.cy + 170} x2={CAM.cx - 250 + 420 * slash} y2={CAM.cy + 170 - 330 * slash} stroke={C.red} strokeWidth={13} />
      </g>
    )}
  </svg>
);

/** Cantoneiras do visor + "REC" em volta do personagem */
const Viewfinder: React.FC<{ color: string; opacity: number; recOn: boolean; scale: number }> = ({ color, opacity, recOn, scale }) => {
  const L = 58;
  const corner = (x: number, y: number, dx: number, dy: number) => `M ${x} ${y + dy * L} L ${x} ${y} L ${x + dx * L} ${y}`;
  const { x, y, w, h } = BOX;
  return (
    <div style={{ position: "absolute", inset: 0, opacity, transform: `scale(${scale})`, transformOrigin: `${x + w / 2}px ${y + h / 2}px` }}>
      <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0 }}>
        <g stroke={color} strokeWidth={6} fill="none" strokeLinecap="round">
          <path d={corner(x, y, 1, 1)} />
          <path d={corner(x + w, y, -1, 1)} />
          <path d={corner(x, y + h, 1, -1)} />
          <path d={corner(x + w, y + h, -1, -1)} />
        </g>
      </svg>
      <div style={{ position: "absolute", left: x + 18, top: y - 64, display: "flex", alignItems: "center", gap: 12, fontFamily: FONT }}>
        <div style={{ width: 20, height: 20, borderRadius: 10, background: C.red, opacity: recOn ? 1 : 0.25 }} />
        <span style={{ color: C.white, fontWeight: 800, fontSize: 34, letterSpacing: 6 }}>REC</span>
      </div>
    </div>
  );
};

/**
 * MEDO DA CÂMERA (4,9–8,15 s) — "Se a câmera é o que te trava, presta atenção."
 * A câmera "enxerga" o personagem pelo visor (REC piscando); em "trava" tudo congela
 * em vermelho; em "presta atenção" a câmera é riscada e a luz dourada vai para o personagem.
 */
export const SFear: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const travaT = G.marks.trava - START;
  const prestaT = G.marks.presta - START;

  const enter = interpolate(t, [0, 0.35], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  const frozen = t >= travaT && t < prestaT;
  const freeze = interpolate(t, [travaT, travaT + 0.12], [0, 1], clamp);
  const release = interpolate(t, [prestaT, prestaT + 0.3], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  const slash = interpolate(t, [prestaT + 0.05, prestaT + 0.3], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });

  // nervosismo: tremor que cresce até travar
  const nerv = t < travaT ? interpolate(t, [0.2, travaT], [0.4, 2.2], clamp) : 0;
  const jitter = Math.sin(frame * 2.3) * nerv + Math.sin(frame * 3.7) * nerv * 0.5;
  const recOn = Math.floor(frame / 20) % 2 === 0;
  const vfColor = frozen ? C.red : C.white;
  const vfPulse = frozen ? 1 + 0.025 * Math.sin((t - travaT) * 22) : 1;
  const vfOp = enter * (1 - release);
  const shake = t >= travaT && t < travaT + 0.2 ? Math.sin(frame * 3) * (0.2 - (t - travaT)) * 40 : 0;

  // câmera de cena: aproxima devagar e, no "presta atenção", vai para o personagem
  const push = 1 + 0.05 * (t / 3.3) + 0.07 * release;
  const originX = interpolate(release, [0, 1], [540, FIG.x + 80]);
  const pointAmt = interpolate(t, [prestaT + 0.1, prestaT + 0.35], [0, 1], { ...clamp, easing: Easing.out(Easing.back(1.6)) });

  return (
    <AbsoluteFill style={{ fontFamily: FONT, transform: `translate(${shake}px, 0) scale(${push})`, transformOrigin: `${originX}px 950px` }}>
      <DottedLine y={GROUND_Y} opacity={0.32 * enter} />
      <div style={{ opacity: enter }}>
        <TripodCamera rec={frozen || release > 0 ? (release > 0 ? 1 - release : 1) : recOn ? 1 : 0.25} slash={slash} dim={release} />
      </div>
      {/* luz dourada no personagem quando a câmera sai de cena */}
      <GoldGlow cx={FIG.x} cy={GROUND_Y - 230} r={420} intensity={release * (0.9 + 0.15 * Math.sin(frame / 8))} />
      <Viewfinder color={vfColor} opacity={vfOp} recOn={recOn || frozen} scale={vfPulse} />
      <div style={{ opacity: enter, filter: frozen ? "grayscale(1) brightness(0.8)" : undefined }}>
        <StickFigure
          x={FIG.x + jitter}
          y={GROUND_Y}
          facing={1}
          arm={pointAmt > 0 ? { kind: "point", angle: -75, amount: pointAmt } : { kind: "down" }}
          glow={1 + release * 0.8}
        />
      </div>
      {frozen && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            boxShadow: `inset 0 0 ${160 * freeze}px rgba(198,37,57,${0.28 * freeze})`,
          }}
        />
      )}
      <Shockwave cx={BOX.x + BOX.w / 2} cy={BOX.y + BOX.h / 2} at={f(travaT)} color="rgba(198,37,57,0.8)" maxR={520} dur={26} width={3} />
      <Shockwave cx={CAM.cx - 40} cy={CAM.cy} at={f(prestaT) + 4} color="rgba(198,37,57,0.85)" maxR={340} dur={24} width={3} />
      <Burst cx={FIG.x} cy={GROUND_Y - 230} at={f(prestaT) + 6} seed="fear" count={36} spread={420} dur={60} gold={0.95} />
    </AbsoluteFill>
  );
};
