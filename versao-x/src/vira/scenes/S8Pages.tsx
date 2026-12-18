import React from "react";
import { AbsoluteFill, Easing, Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { C, f, FONT, goldText, T } from "../theme";
import { COVER, SPINE_COLOR } from "../components/Book3D";
import { GoldGlow, Rings, Shockwave } from "../components/FX";

const START = T.scenes.s8[0];
const PW = 380;
const PH = Math.round((PW * 684) / 468);
const STAGE = { cx: 540, top: 640 };

type PageId = "cover" | "inside" | "p08" | "p33" | "p34" | "p36" | "p37" | null;

const PageFace: React.FC<{ id: PageId; side: "left" | "right" }> = ({ id, side }) => {
  if (!id) return null;
  if (id === "cover") return <Img src={staticFile(COVER)} style={{ width: PW, height: PH, display: "block" }} />;
  if (id === "inside")
    return <div style={{ width: PW, height: PH, background: `linear-gradient(90deg, #091716, ${SPINE_COLOR})` }} />;
  return (
    <div style={{ width: PW, height: PH, position: "relative", background: "#F6F3EC" }}>
      <Img src={staticFile(`vira/pages/${id}.png`)} style={{ width: PW, height: PH, display: "block" }} />
      {/* sombra da dobra central */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            side === "right"
              ? "linear-gradient(90deg, rgba(0,0,0,0.28) 0%, rgba(0,0,0,0.06) 8%, rgba(0,0,0,0) 18%)"
              : "linear-gradient(270deg, rgba(0,0,0,0.28) 0%, rgba(0,0,0,0.06) 8%, rgba(0,0,0,0) 18%)",
        }}
      />
    </div>
  );
};

const FLIPS = [
  { t0: 24.0, t1: 24.42, front: "cover" as PageId, back: "inside" as PageId },
  { t0: 25.98, t1: 26.46, front: "p08" as PageId, back: "p33" as PageId },
  { t0: 27.72, t1: 28.2, front: "p34" as PageId, back: "p36" as PageId },
];

const pageState = (t: number) => {
  // páginas estáticas (esquerda / direita)
  let left: PageId = null;
  let right: PageId = "cover";
  if (t >= FLIPS[0].t0) right = "p08";
  if (t >= FLIPS[0].t1) left = "inside";
  if (t >= FLIPS[1].t0) right = "p34";
  if (t >= FLIPS[1].t1) left = "p33";
  if (t >= FLIPS[2].t0) right = "p37";
  if (t >= FLIPS[2].t1) left = "p36";
  const active = FLIPS.find((fl) => t >= fl.t0 && t < fl.t1);
  return { left, right, active };
};

const ITEMS = [
  { at: T.marks.item1, num: "23", title: "PROMPTS", sub: "PRONTOS" },
  { at: T.marks.item2, num: "3", title: "PROJETOS", sub: "PRÁTICOS" },
  { at: T.marks.item3, num: "30", title: "DIAS", sub: "DE PLANEJAMENTO" },
];

/** CENA 08 — o livro abre e as páginas reais do PDF são folheadas, sincronizadas com a voz */
export const S8Pages: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / 60 + START;
  const { left, right, active } = pageState(t);
  const openK = interpolate(t, [FLIPS[0].t0, FLIPS[0].t1], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.inOut(Easing.cubic) });
  const shift = -PW / 2 * (1 - openK); // livro fechado centralizado -> aberto centralizado
  const enter = interpolate(frame, [0, 14], [0, 1], { extrapolateRight: "clamp", easing: Easing.out(Easing.cubic) });
  const tilt = 14 - 4 * openK + Math.sin(frame / 40) * 1.2;
  const camRotY = Math.sin(frame / 55) * 3;

  const flipAngle = active
    ? interpolate(t, [active.t0, active.t1], [0, -180], { easing: Easing.inOut(Easing.sin) })
    : 0;

  // item tipográfico atual
  const idx = ITEMS.reduce((acc, it, i) => (t >= it.at - 0.04 ? i : acc), -1);

  return (
    <AbsoluteFill style={{ fontFamily: FONT }}>
      <Rings cx={540} cy={920} base={320} step={120} n={6} opacity={0.8} />
      <GoldGlow cx={540} cy={920} r={620} intensity={0.7} />

      {/* textos */}
      {ITEMS.map((it, i) => {
        if (i !== idx && i !== idx - 1) return null;
        const kIn = interpolate(t, [it.at - 0.04, it.at + 0.22], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.cubic) });
        const next = ITEMS[i + 1];
        const kOut = next ? interpolate(t, [next.at - 0.04, next.at + 0.14], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) : 0;
        const op = kIn * (1 - kOut);
        if (op <= 0.001) return null;
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              top: 270,
              width: 1080,
              textAlign: "center",
              opacity: op,
              transform: `translateY(${(1 - kIn) * 50 - kOut * 50}px) scale(${0.92 + 0.08 * kIn})`,
              filter: `blur(${(1 - kIn) * 10 + kOut * 8}px)`,
            }}
          >
            <div style={{ display: "flex", justifyContent: "center", alignItems: "baseline", gap: 26, filter: "drop-shadow(0 0 26px rgba(209,181,125,0.45))" }}>
              <span style={{ fontWeight: 900, fontSize: 170, lineHeight: 1, letterSpacing: -3, ...goldText }}>{it.num}</span>
              <span style={{ fontWeight: 900, fontSize: 104, lineHeight: 1, letterSpacing: 1, ...goldText }}>{it.title}</span>
            </div>
            <div style={{ fontWeight: 800, fontSize: 56, letterSpacing: 9, color: C.white, marginTop: 14 }}>{it.sub}</div>
          </div>
        );
      })}
      {ITEMS.map((it, i) => (
        <Shockwave key={i} cx={540} cy={380} at={f(it.at - START)} maxR={560} dur={26} width={2} color="rgba(209,181,125,0.45)" />
      ))}

      {/* livro aberto (palco 3D) */}
      <div
        style={{
          position: "absolute",
          left: STAGE.cx - PW,
          top: STAGE.top,
          width: PW * 2,
          height: PH,
          perspective: 2200,
          perspectiveOrigin: "50% 30%",
          opacity: enter,
          transform: `scale(${0.94 + 0.06 * enter})`,
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            transformStyle: "preserve-3d",
            transform: `translateX(${shift}px) rotateX(${tilt}deg) rotateY(${camRotY}deg)`,
          }}
        >
          {/* sombra do livro */}
          <div
            style={{
              position: "absolute",
              left: openK > 0.02 ? 0 : PW,
              width: openK > 0.02 ? PW * 2 : PW,
              top: 10,
              height: PH,
              boxShadow: "0 40px 90px rgba(0,0,0,0.85)",
              borderRadius: 6,
              transform: "translateZ(-2px)",
            }}
          />
          {/* bloco de páginas (espessura) */}
          {[6, 4, 2].map((d) => (
            <div key={d} style={{ position: "absolute", left: PW + d, top: d, width: PW, height: PH, background: d === 2 ? "#E8E2D6" : "#CFC7B8", transform: "translateZ(-1px)", borderRadius: 3 }} />
          ))}
          {left && openK >= 1 && (
            <>
              {[6, 4, 2].map((d) => (
                <div key={d} style={{ position: "absolute", left: -d, top: d, width: PW, height: PH, background: d === 2 ? "#E8E2D6" : "#CFC7B8", transform: "translateZ(-1px)", borderRadius: 3 }} />
              ))}
              <div style={{ position: "absolute", left: 0, top: 0 }}>
                <PageFace id={left} side="left" />
              </div>
            </>
          )}
          <div style={{ position: "absolute", left: PW, top: 0 }}>
            <PageFace id={right} side="right" />
            {/* destaque dourado no conteúdo citado */}
            {idx >= 0 && right !== "cover" && (
              <div
                style={{
                  position: "absolute",
                  left: 10,
                  top: idx === 0 ? PH * 0.555 : idx === 1 ? PH * 0.08 : PH * 0.08,
                  width: PW - 20,
                  height: idx === 0 ? PH * 0.215 : PH * 0.14,
                  borderRadius: 10,
                  border: `3px solid ${C.gold}`,
                  boxShadow: "0 0 22px rgba(209,181,125,0.8)",
                  opacity: interpolate(t, [ITEMS[idx].at + 0.1, ITEMS[idx].at + 0.35], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) *
                    (active ? 0 : 1),
                }}
              />
            )}
          </div>
          {/* folha virando */}
          {active && (
            <div
              style={{
                position: "absolute",
                left: PW,
                top: 0,
                width: PW,
                height: PH,
                transformStyle: "preserve-3d",
                transformOrigin: "0% 50%",
                transform: `translateZ(1px) rotateY(${flipAngle}deg)`,
              }}
            >
              <div style={{ position: "absolute", inset: 0, backfaceVisibility: "hidden" }}>
                <PageFace id={active.front} side="right" />
                <div style={{ position: "absolute", inset: 0, background: `rgba(0,0,0,${0.35 * Math.sin((-flipAngle * Math.PI) / 180)})` }} />
              </div>
              <div style={{ position: "absolute", inset: 0, backfaceVisibility: "hidden", transform: "rotateY(180deg)" }}>
                <PageFace id={active.back} side="left" />
                <div style={{ position: "absolute", inset: 0, background: `rgba(0,0,0,${0.3 * Math.sin((-flipAngle * Math.PI) / 180)})` }} />
              </div>
            </div>
          )}
        </div>
      </div>
    </AbsoluteFill>
  );
};
