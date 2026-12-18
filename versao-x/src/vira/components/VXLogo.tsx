import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { C, FONT } from "../theme";

/**
 * Logo VX dourada do Versão X (recriada em vetor a partir do EP11):
 * V e X em traços finos dourados, círculo pontilhado e "VERSÃO X" com X dourado.
 */
export const VXLogo: React.FC<{
  cx: number;
  cy: number;
  size?: number; // altura do monograma
  showName?: boolean;
  showCircle?: boolean;
  appear?: number; // 0..1
  subtitle?: string;
}> = ({ cx, cy, size = 220, showName = true, showCircle = true, appear = 1, subtitle }) => {
  const frame = useCurrentFrame();
  const k = size / 155; // proporções medidas no EP11 (V com 155 px de altura em 720p)
  const sw = 12 * k;
  const draw = interpolate(appear, [0, 0.7], [0, 1], { extrapolateRight: "clamp" });
  const nameOp = interpolate(appear, [0.45, 1], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const shimmer = (Math.sin(frame / 22) + 1) / 2;
  const w = 290 * k;
  const h = 160 * k;
  const len = 180 * k;
  return (
    <div style={{ position: "absolute", left: cx - 400, top: cy - h / 2, width: 800, pointerEvents: "none" }}>
      {showCircle && (
        <svg
          width={800}
          height={h}
          style={{ position: "absolute", left: 0, top: 0, overflow: "visible", opacity: 0.55 * draw }}
        >
          <circle
            cx={400}
            cy={h / 2 + 4 * k}
            r={175 * k}
            fill="none"
            stroke="rgba(255,255,255,0.45)"
            strokeWidth={1.6}
            strokeDasharray="3 7"
            transform={`rotate(${frame * 0.15} 400 ${h / 2})`}
          />
        </svg>
      )}
      <svg width={800} height={h} viewBox={`${-400} 0 800 ${h}`} style={{ position: "relative", overflow: "visible" }}>
        <defs>
          <linearGradient id="vxg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#E9D3A2" />
            <stop offset={0.35 + shimmer * 0.3} stopColor="#D1B57D" />
            <stop offset="1" stopColor="#A88C55" />
          </linearGradient>
          <filter id="vxglow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation={6 * k} result="b" />
            <feMerge>
              <feMergeNode in="b" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
        <g filter="url(#vxglow)" opacity={0.98}>
          {/* V */}
          <line x1={-w / 2 + 6 * k} y1={4 * k} x2={-w / 2 + 61 * k} y2={155 * k} stroke="url(#vxg)" strokeWidth={sw}
            strokeDasharray={len} strokeDashoffset={len * (1 - draw)} />
          <line x1={-w / 2 + 116 * k} y1={4 * k} x2={-w / 2 + 61 * k} y2={155 * k} stroke="url(#vxg)" strokeWidth={sw}
            strokeDasharray={len} strokeDashoffset={len * (1 - draw)} />
          {/* X */}
          <line x1={-w / 2 + 158 * k} y1={4 * k} x2={-w / 2 + 280 * k} y2={136 * k} stroke="url(#vxg)" strokeWidth={sw}
            strokeDasharray={len} strokeDashoffset={len * (1 - draw)} />
          <line x1={-w / 2 + 280 * k} y1={4 * k} x2={-w / 2 + 158 * k} y2={136 * k} stroke="url(#vxg)" strokeWidth={sw}
            strokeDasharray={len} strokeDashoffset={len * (1 - draw)} />
        </g>
      </svg>
      {showName && (
        <div
          style={{
            position: "absolute",
            left: 0,
            width: 800,
            top: h + 52 * k,
            textAlign: "center",
            fontFamily: FONT,
            fontWeight: 800,
            fontSize: 58 * k,
            letterSpacing: 7 * k,
            color: C.white,
            opacity: nameOp,
          }}
        >
          VERSÃO <span style={{ color: C.gold }}>X</span>
          <div style={{ width: 160 * k, height: 2.5 * k, background: C.gold, margin: `${22 * k}px auto 0`, opacity: 0.9 }} />
          {subtitle && (
            <div style={{ fontSize: 21 * k, letterSpacing: 5 * k, color: "rgba(255,255,255,0.38)", marginTop: 22 * k, fontWeight: 700 }}>
              {subtitle}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
