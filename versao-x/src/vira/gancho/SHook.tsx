import React from "react";
import { AbsoluteFill, Easing, interpolate, OffthreadVideo, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { C, f, FONT, goldText } from "../theme";
import { CameraOff } from "../components/Icons";
import { Burst, Flash, GoldGlow, Shockwave } from "../components/FX";
import G from "../timeline_gancho.json";

const M = G.marks;
const PHONE = { cx: 540, cy: 822, w: 340, h: 604 };
const BADGE = { cx: PHONE.cx + PHONE.w / 2 - 20, cy: PHONE.cy - PHONE.h / 2 + 64 };
const BEZ = { x: 14, y: 28 };
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/**
 * GANCHO (0–4,9 s) — "Esse vídeo inteiro foi feito sem eu aparecer. Nem um segundo."
 * Quadro 1 já em movimento: o celular com o EP11 entra com impacto (prova visual),
 * a manchete se monta palavra a palavra, "SEM APARECER" bate em dourado junto com a
 * câmera riscada, e o contador "TEMPO NA CÂMERA 00:00" fecha o argumento.
 */
export const SHook: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  // entrada do celular: chega grande e assenta (impacto no 1º quadro)
  const inP = spring({ frame, fps, config: { damping: 14, stiffness: 140, mass: 0.9 } });
  const phoneScale = 1.35 - 0.35 * inP;
  const drift = 1 + 0.03 * (frame / f(4.9));

  // manchete
  const l1 = interpolate(t, [0.1, 0.42], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  const l2 = interpolate(t, [0.75, 1.05], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  const apF = f(M.aparecer);
  const slam = spring({ frame: frame - apF, fps, config: { damping: 9, stiffness: 190, mass: 0.7 } });
  const slash = interpolate(frame, [apF + 6, apF + 16], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  const shake = frame >= apF && frame - apF < 14 ? Math.sin(frame * 3.1) * (14 - (frame - apF)) * 1.1 : 0;
  const glowGold = frame >= apF ? 0.75 + 0.2 * Math.sin(frame / 9) : 0.25;

  // "Nem um segundo": contador zerado
  const nemF = f(M.nemUm);
  const segF = f(M.segundo);
  const pill = spring({ frame: frame - nemF, fps, config: { damping: 12, stiffness: 170 } });
  const zeroHit = interpolate(frame, [segF, segF + 5, segF + 16], [1, 1.22, 1], clamp);

  return (
    <AbsoluteFill style={{ fontFamily: FONT, transform: `translate(${shake}px, ${shake * 0.6}px)` }}>
      <GoldGlow cx={540} cy={PHONE.cy} r={620} intensity={glowGold} />

      {/* MANCHETE */}
      <div style={{ position: "absolute", top: 150, width: 1080, textAlign: "center" }}>
        <div
          style={{
            fontWeight: 900,
            fontSize: 76,
            letterSpacing: 3,
            color: C.white,
            opacity: l1,
            transform: `translateY(${(1 - l1) * 26}px)`,
            filter: `blur(${(1 - l1) * 6}px)`,
          }}
        >
          ESSE VÍDEO INTEIRO
        </div>
        <div
          style={{
            marginTop: 6,
            fontWeight: 800,
            fontSize: 52,
            letterSpacing: 10,
            color: "rgba(249,249,248,0.75)",
            opacity: l2 * (1 - 0.0 * slam),
          }}
        >
          FOI FEITO
        </div>
        {frame >= apF - 1 && (
          <div
            style={{
              marginTop: 2,
              fontWeight: 900,
              fontSize: 104,
              lineHeight: 1.08,
              letterSpacing: -1,
              whiteSpace: "nowrap",
              ...goldText,
              transform: `scale(${1.6 - 0.6 * slam})`,
              opacity: Math.min(1, slam * 1.4),
              filter: `drop-shadow(0 0 ${26 * glowGold}px rgba(209,181,125,0.55))`,
            }}
          >
            SEM APARECER
          </div>
        )}
      </div>

      {/* CELULAR com o EP11 rodando */}
      <div style={{ position: "absolute", inset: 0, transform: `scale(${phoneScale * drift})`, transformOrigin: `${PHONE.cx}px ${PHONE.cy}px` }}>
        <div
          style={{
            position: "absolute",
            left: PHONE.cx - PHONE.w / 2 - BEZ.x,
            top: PHONE.cy - PHONE.h / 2 - BEZ.y,
            width: PHONE.w + BEZ.x * 2,
            height: PHONE.h + BEZ.y * 2,
            borderRadius: 50,
            border: `5px solid ${C.white}`,
            background: "#0b0b0b",
            boxShadow: "0 0 40px rgba(255,255,255,0.12), 0 30px 80px rgba(0,0,0,0.7)",
          }}
        >
          <div style={{ position: "absolute", left: "50%", top: 10, width: 70, height: 8, marginLeft: -35, borderRadius: 8, background: "rgba(255,255,255,0.65)" }} />
        </div>
        <div style={{ position: "absolute", left: PHONE.cx - PHONE.w / 2, top: PHONE.cy - PHONE.h / 2, width: PHONE.w, height: PHONE.h, borderRadius: 34, overflow: "hidden" }}>
          <OffthreadVideo src={staticFile("vira/EP11_celular.mp4")} muted trimBefore={f(0.4)} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
          <div style={{ position: "absolute", inset: 0, background: "linear-gradient(115deg, rgba(255,255,255,0.10) 0%, rgba(255,255,255,0) 38%)" }} />
        </div>
      </div>

      {/* câmera riscada batendo no canto do celular */}
      {frame >= apF && (
        <div
          style={{
            position: "absolute",
            left: BADGE.cx - 95,
            top: BADGE.cy - 95,
            width: 190,
            height: 190,
            borderRadius: "50%",
            background: "rgba(7,7,7,0.92)",
            border: "2px dashed rgba(255,255,255,0.28)",
            transform: `scale(${slam}) rotate(${(1 - slam) * -25}deg)`,
            filter: `drop-shadow(0 0 22px rgba(198,37,57,${0.6 * slash}))`,
          }}
        >
          <div style={{ position: "absolute", left: 22, top: 22 }}>
            <CameraOff size={146} slash={slash} />
          </div>
        </div>
      )}

      {/* TEMPO NA CÂMERA 00:00 */}
      {frame >= nemF && (
        <div
          style={{
            position: "absolute",
            left: 540 - 330,
            top: 1176,
            width: 660,
            height: 96,
            borderRadius: 48,
            border: "2.5px solid rgba(198,37,57,0.85)",
            background: "rgba(198,37,57,0.10)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 22,
            transform: `scale(${pill})`,
            boxShadow: "0 0 26px rgba(198,37,57,0.35)",
          }}
        >
          <div style={{ width: 18, height: 18, borderRadius: 9, background: C.red, opacity: Math.floor(frame / 15) % 2 ? 0.35 : 1 }} />
          <span style={{ color: C.white, fontWeight: 800, fontSize: 30, letterSpacing: 4, whiteSpace: "nowrap" }}>TEMPO NA CÂMERA</span>
          <span style={{ color: C.red, fontWeight: 900, fontSize: 46, letterSpacing: 2, display: "inline-block", transform: `scale(${zeroHit})` }}>00:00</span>
        </div>
      )}

      <Flash at={2} dur={12} max={0.22} />
      <Shockwave cx={PHONE.cx} cy={PHONE.cy} at={1} maxR={900} dur={36} width={5} />
      <Shockwave cx={BADGE.cx} cy={BADGE.cy} at={apF + 3} color="rgba(198,37,57,0.85)" maxR={300} dur={26} width={3} />
      <Shockwave cx={540} cy={330} at={apF} maxR={760} dur={34} width={4} />
      <Burst cx={540} cy={330} at={apF} seed="hook" count={50} spread={620} dur={70} gold={0.9} />
      <Shockwave cx={540} cy={1224} at={segF} color="rgba(198,37,57,0.7)" maxR={380} dur={26} width={3} />
    </AbsoluteFill>
  );
};
