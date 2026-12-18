import React from "react";
import { AbsoluteFill, Easing, Img, interpolate, OffthreadVideo, random, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { C, f, FONT, T } from "../theme";
import { Check } from "../components/Icons";

const START = T.scenes.s4[0];
const THUMBS = ["t1", "t3", "t6", "t9", "t14", "t20", "t24", "t31", "t38", "t44", "t52", "t60", "t64"];
const TL = { x0: 170, x1: 1000 };
const ROWS = { ruler: 742, v1: 792, a1: 922, leg: 1030 };
const CAPS = ["ACORDA", "AMANHÃ", "HOJE", "CANSAÇO", "VOCÊ", "COMECE", "VERSÃO X"];

/** CENA 04 — editor de vídeo: prévia, trilhas, ondas douradas, playhead vermelho e sincronização */
export const S4Editor: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const abs = (s: number) => f(s - START);
  const dur = f(T.scenes.s4[1] - START);

  const panel = spring({ frame, fps, config: { damping: 20, stiffness: 120 } });
  const snap = (t: number) => spring({ frame: frame - abs(t), fps, config: { damping: 14, stiffness: 190, mass: 0.6 } });
  const sV1 = snap(11.95);
  const sA1 = snap(12.15);
  const sLeg = snap(12.35);
  const sV2 = snap(12.55);

  const playX = interpolate(frame, [abs(12.0), dur], [TL.x0 + 20, TL.x1 - 30], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const syncs = [T.marks.syncVoz, T.marks.syncCenas, T.marks.syncLegendas];
  const syncGlow = (t: number) =>
    interpolate(frame, [abs(t) - 2, abs(t) + 4, abs(t) + 34], [0, 1, 0.35], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const done = (t: number) => interpolate(frame, [abs(t), abs(t) + 10], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  const trackBox = (y: number, h: number, glow: number): React.CSSProperties => ({
    position: "absolute",
    left: TL.x0 - 8,
    top: y - 8,
    width: TL.x1 - TL.x0 + 16,
    height: h + 16,
    borderRadius: 14,
    border: `2px solid rgba(209,181,125,${0.08 + 0.75 * glow})`,
    boxShadow: glow > 0.05 ? `0 0 ${26 * glow}px rgba(209,181,125,${0.45 * glow})` : undefined,
  });

  return (
    <AbsoluteFill style={{ fontFamily: FONT }}>
      {/* ===== prévia vertical ===== */}
      <div
        style={{
          position: "absolute",
          left: 394,
          top: 150,
          width: 292,
          height: 519,
          borderRadius: 20,
          overflow: "hidden",
          border: "2px solid rgba(249,249,248,0.85)",
          boxShadow: "0 0 50px rgba(255,255,255,0.08)",
          transform: `translateY(${(1 - panel) * -60}px)`,
          opacity: panel,
        }}
      >
        <OffthreadVideo src={staticFile("vira/EP11_celular.mp4")} muted trimBefore={f(19.6)} style={{ width: "100%", height: "100%" }} />
      </div>
      <div style={{ position: "absolute", left: 394, top: 108, width: 292, textAlign: "center", color: C.gold, fontWeight: 800, fontSize: 22, letterSpacing: 6, opacity: panel }}>
        PRÉVIA · 9:16
      </div>
      <div style={{ position: "absolute", left: 394, top: 684, width: 292, textAlign: "center", color: "rgba(255,255,255,0.55)", fontWeight: 700, fontSize: 22, letterSpacing: 3, opacity: panel }}>
        00:{String(12 + Math.floor(frame / 60)).padStart(2, "0")}:{String(frame % 60).padStart(2, "0")}
      </div>

      {/* ===== checklist de sincronização (esquerda) ===== */}
      <div style={{ position: "absolute", left: 66, top: 300, width: 300, opacity: panel }}>
        {["VOZ", "CENAS", "LEGENDAS"].map((lbl, i) => {
          const d = done(syncs[i]);
          return (
            <div key={lbl} style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 34 }}>
              <div
                style={{
                  width: 44,
                  height: 44,
                  borderRadius: 10,
                  border: `2.5px solid ${d > 0 ? C.gold : "rgba(255,255,255,0.35)"}`,
                  background: `rgba(209,181,125,${d})`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  boxShadow: d > 0 ? `0 0 ${18 * d}px rgba(209,181,125,0.7)` : undefined,
                }}
              >
                <Check size={36} progress={d} />
              </div>
              <div style={{ color: d > 0.5 ? C.white : "rgba(255,255,255,0.45)", fontWeight: 800, fontSize: 30, letterSpacing: 3 }}>{lbl}</div>
            </div>
          );
        })}
      </div>

      {/* ===== medidor de áudio (direita) ===== */}
      <div style={{ position: "absolute", left: 760, top: 310, width: 230, height: 300, display: "flex", gap: 14, alignItems: "flex-end", opacity: panel }}>
        {new Array(6).fill(0).map((_, i) => {
          const lv = 0.35 + 0.6 * Math.abs(Math.sin(frame * (0.17 + i * 0.03) + i * 1.7)) * (0.6 + 0.4 * random(`m${i}${Math.floor(frame / 4)}`));
          return (
            <div key={i} style={{ flex: 1, height: 300 * lv, borderRadius: 6, background: `linear-gradient(0deg, ${C.goldDark}, ${C.gold} 60%, ${lv > 0.85 ? C.red : C.goldLight})`, opacity: 0.85 }} />
          );
        })}
      </div>

      {/* ===== painel da linha do tempo ===== */}
      <div
        style={{
          position: "absolute",
          left: 52,
          top: 712,
          width: 976,
          height: 470,
          borderRadius: 30,
          background: "rgba(14,14,14,0.95)",
          border: "1.5px solid rgba(255,255,255,0.09)",
          boxShadow: "0 30px 100px rgba(0,0,0,0.8)",
          transform: `translateY(${(1 - panel) * 120}px)`,
          opacity: panel,
        }}
      />
      <div style={{ opacity: panel, transform: `translateY(${(1 - panel) * 120}px)` }}>
        {/* régua */}
        {new Array(22).fill(0).map((_, i) => {
          const x = TL.x0 + i * 40;
          return (
            <div key={i} style={{ position: "absolute", left: x, top: ROWS.ruler + (i % 5 === 0 ? 0 : 12), width: 2, height: i % 5 === 0 ? 26 : 14, background: "rgba(255,255,255,0.28)" }}>
              {i % 5 === 0 && (
                <div style={{ position: "absolute", left: 8, top: -4, color: "rgba(255,255,255,0.4)", fontSize: 17, fontWeight: 700 }}>
                  00:{String(i).padStart(2, "0")}
                </div>
              )}
            </div>
          );
        })}
        {/* rótulos das trilhas */}
        {[
          ["V1", ROWS.v1 + 40],
          ["A1", ROWS.a1 + 28],
          ["LEG", ROWS.leg + 16],
        ].map(([l, y]) => (
          <div key={l as string} style={{ position: "absolute", left: 76, top: y as number, color: "rgba(255,255,255,0.5)", fontWeight: 800, fontSize: 24, letterSpacing: 2 }}>
            {l}
          </div>
        ))}

        {/* destaques de sincronização */}
        <div style={trackBox(ROWS.a1, 86, syncGlow(T.marks.syncVoz))} />
        <div style={trackBox(ROWS.v1, 112, syncGlow(T.marks.syncCenas))} />
        <div style={trackBox(ROWS.leg, 62, syncGlow(T.marks.syncLegendas))} />

        {/* V1: miniaturas reais do EP11 */}
        {[
          { x: TL.x0, w: 400, thumbs: THUMBS.slice(0, 6), s: sV1, dx: -160, dy: -40 },
          { x: TL.x0 + 408, w: 422, thumbs: THUMBS.slice(6, 13), s: sV2, dx: 180, dy: 30 },
        ].map((c, ci) => (
          <div
            key={ci}
            style={{
              position: "absolute",
              left: c.x + c.dx * (1 - c.s),
              top: ROWS.v1 + c.dy * (1 - c.s),
              width: c.w,
              height: 112,
              borderRadius: 10,
              overflow: "hidden",
              border: "2px solid rgba(249,249,248,0.7)",
              display: "flex",
              background: "#000",
              opacity: interpolate(c.s, [0, 0.3], [0.35, 1], { extrapolateRight: "clamp" }),
            }}
          >
            {c.thumbs.map((t) => (
              <Img key={t} src={staticFile(`vira/thumbs/${t}.jpg`)} style={{ height: 112, width: 63, objectFit: "cover", borderRight: "1px solid rgba(0,0,0,0.8)" }} />
            ))}
          </div>
        ))}

        {/* A1: onda sonora dourada */}
        <div
          style={{
            position: "absolute",
            left: TL.x0 + -140 * (1 - sA1),
            top: ROWS.a1,
            width: TL.x1 - TL.x0,
            height: 86,
            borderRadius: 10,
            background: "rgba(209,181,125,0.08)",
            border: "1.5px solid rgba(209,181,125,0.45)",
            overflow: "hidden",
            opacity: interpolate(sA1, [0, 0.3], [0.35, 1], { extrapolateRight: "clamp" }),
          }}
        >
          {new Array(104).fill(0).map((_, i) => {
            const x = i * 8 + 4;
            const env = 0.25 + 0.75 * Math.abs(Math.sin(i * 0.21) * Math.sin(i * 0.067 + 1.3));
            const jitter = 0.75 + 0.25 * Math.sin(frame * 0.35 + i * 1.3);
            const hh = 74 * env * jitter * (0.55 + 0.45 * random(`w${i}`));
            const played = TL.x0 + x < playX;
            return (
              <div
                key={i}
                style={{
                  position: "absolute",
                  left: x,
                  top: 43 - hh / 2,
                  width: 4,
                  height: hh,
                  borderRadius: 2,
                  background: played ? C.goldLight : C.gold,
                  opacity: played ? 1 : 0.55,
                }}
              />
            );
          })}
        </div>

        {/* LEG: blocos de legenda */}
        {CAPS.map((c, i) => {
          const x = TL.x0 + i * 120;
          const s = snap(12.35 + i * 0.06);
          const dx = (random(`c${i}`) - 0.5) * 220;
          return (
            <div
              key={c}
              style={{
                position: "absolute",
                left: x + dx * (1 - s),
                top: ROWS.leg + (1 - s) * (i % 2 ? 24 : -24),
                width: 112,
                height: 62,
                borderRadius: 10,
                background: i === 2 || i === 6 ? "rgba(209,181,125,0.9)" : "rgba(249,249,248,0.92)",
                color: "#0b0b0b",
                fontWeight: 900,
                fontSize: c.length > 7 ? 15 : 18,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                letterSpacing: 0.5,
                opacity: interpolate(s, [0, 0.3], [0, 1], { extrapolateRight: "clamp" }),
              }}
            >
              {c}
            </div>
          );
        })}
        {/* sem uso de sLeg acima para o primeiro bloco: mantém variável para leitura */}
        <div style={{ display: "none" }}>{sLeg}</div>

        {/* linhas de sincronização */}
        {syncs.map((t, i) => {
          const g = interpolate(frame, [abs(t) - 2, abs(t) + 3, abs(t) + 40], [0, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
          if (g <= 0) return null;
          const x = interpolate(abs(t), [abs(12.0), dur], [TL.x0 + 20, TL.x1 - 30], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
          return (
            <div
              key={i}
              style={{
                position: "absolute",
                left: x - 1,
                top: ROWS.v1 - 10,
                width: 3,
                height: ROWS.leg + 72 - ROWS.v1 + 10,
                backgroundImage: `linear-gradient(180deg, ${C.gold} 50%, transparent 50%)`,
                backgroundSize: "3px 10px",
                opacity: g,
                boxShadow: `0 0 16px rgba(209,181,125,${g})`,
              }}
            />
          );
        })}

        {/* playhead vermelho */}
        <div style={{ position: "absolute", left: playX - 1.5, top: ROWS.ruler - 6, width: 3, height: ROWS.leg + 78 - ROWS.ruler, background: C.red, boxShadow: "0 0 14px rgba(198,37,57,0.9)" }} />
        <div
          style={{
            position: "absolute",
            left: playX - 13,
            top: ROWS.ruler - 22,
            width: 0,
            height: 0,
            borderLeft: "13px solid transparent",
            borderRight: "13px solid transparent",
            borderTop: `18px solid ${C.red}`,
          }}
        />
      </div>
    </AbsoluteFill>
  );
};

export const S4_EASE = Easing.linear;
