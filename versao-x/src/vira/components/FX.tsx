import React from "react";
import { AbsoluteFill, interpolate, random, useCurrentFrame, Easing } from "remotion";

/** Anel de choque (impacto) */
export const Shockwave: React.FC<{ cx: number; cy: number; at: number; color?: string; maxR?: number; dur?: number; width?: number }> = ({
  cx, cy, at, color = "rgba(209,181,125,0.9)", maxR = 620, dur = 34, width = 4,
}) => {
  const frame = useCurrentFrame();
  const k = (frame - at) / dur;
  if (k < 0 || k > 1) return null;
  const r = interpolate(k, [0, 1], [20, maxR], { easing: Easing.out(Easing.cubic) });
  return (
    <div
      style={{
        position: "absolute",
        left: cx - r,
        top: cy - r,
        width: r * 2,
        height: r * 2,
        borderRadius: "50%",
        border: `${width * (1 - k) + 0.5}px solid ${color}`,
        opacity: 1 - k,
        boxShadow: `0 0 30px ${color}`,
      }}
    />
  );
};

/** Explosão de partículas a partir de um ponto */
export const Burst: React.FC<{ cx: number; cy: number; at: number; count?: number; seed: string; spread?: number; dur?: number; gold?: number }> = ({
  cx, cy, at, count = 46, seed, spread = 520, dur = 70, gold = 0.65,
}) => {
  const frame = useCurrentFrame();
  const k = (frame - at) / dur;
  if (k < 0 || k > 1) return null;
  const e = Easing.out(Easing.cubic)(k);
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      {new Array(count).fill(0).map((_, i) => {
        const a = random(`${seed}a${i}`) * Math.PI * 2;
        const d = (0.25 + random(`${seed}d${i}`) * 0.75) * spread;
        const sz = 2 + random(`${seed}s${i}`) * 5;
        const isGold = random(`${seed}g${i}`) < gold;
        const x = cx + Math.cos(a) * d * e;
        const y = cy + Math.sin(a) * d * e + k * k * 60;
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: x,
              top: y,
              width: sz,
              height: sz,
              borderRadius: "50%",
              background: isGold ? "#E2C892" : "#FFFFFF",
              opacity: (1 - k) * (0.5 + random(`${seed}o${i}`) * 0.5),
              boxShadow: isGold ? "0 0 10px rgba(226,200,146,0.9)" : "0 0 8px rgba(255,255,255,0.8)",
            }}
          />
        );
      })}
    </AbsoluteFill>
  );
};

/** Flash curto de luz */
export const Flash: React.FC<{ at: number; dur?: number; color?: string; max?: number }> = ({ at, dur = 14, color = "255,244,220", max = 0.35 }) => {
  const frame = useCurrentFrame();
  const k = (frame - at) / dur;
  if (k < 0 || k > 1) return null;
  return <AbsoluteFill style={{ background: `rgba(${color},${max * (1 - k) * (1 - k)})`, pointerEvents: "none" }} />;
};

/** Brilho dourado radial pulsante */
export const GoldGlow: React.FC<{ cx: number; cy: number; r: number; intensity?: number }> = ({ cx, cy, r, intensity = 1 }) => (
  <div
    style={{
      position: "absolute",
      left: cx - r,
      top: cy - r,
      width: r * 2,
      height: r * 2,
      borderRadius: "50%",
      background: `radial-gradient(circle, rgba(209,181,125,${0.28 * intensity}) 0%, rgba(209,181,125,${0.1 * intensity}) 35%, rgba(209,181,125,0) 70%)`,
      pointerEvents: "none",
    }}
  />
);

/** Círculos concêntricos discretos */
export const Rings: React.FC<{ cx: number; cy: number; base?: number; step?: number; n?: number; opacity?: number }> = ({
  cx, cy, base = 260, step = 120, n = 5, opacity = 1,
}) => {
  const frame = useCurrentFrame();
  return (
    <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, opacity, pointerEvents: "none" }}>
      {new Array(n).fill(0).map((_, i) => {
        const r = base + i * step + ((frame * 0.35) % step);
        const op = interpolate(r, [base, base + (n - 1) * step], [0.22, 0.02], { extrapolateRight: "clamp" });
        return (
          <circle key={i} cx={cx} cy={cy} r={r} fill="none" stroke={`rgba(209,181,125,${op})`} strokeWidth={1.6}
            strokeDasharray={i % 2 ? "2 8" : undefined} />
        );
      })}
    </svg>
  );
};
