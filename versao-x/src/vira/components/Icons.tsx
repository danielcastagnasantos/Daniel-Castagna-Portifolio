import React from "react";
import { C } from "../theme";

/** Câmera riscada em vermelho */
export const CameraOff: React.FC<{ size: number; slash: number }> = ({ size, slash }) => (
  <svg width={size} height={size} viewBox="0 0 120 120" style={{ overflow: "visible" }}>
    <rect x={10} y={36} width={68} height={50} rx={12} fill="none" stroke={C.white} strokeWidth={6} />
    <path d="M78 52 L106 38 L106 84 L78 70 Z" fill="none" stroke={C.white} strokeWidth={6} strokeLinejoin="round" />
    <circle cx={30} cy={50} r={4} fill={C.white} />
    <line x1={8} y1={108} x2={8 + 104 * slash} y2={108 - 96 * slash} stroke="#070707" strokeWidth={16} strokeLinecap="round" />
    <line x1={8} y1={108} x2={8 + 104 * slash} y2={108 - 96 * slash} stroke={C.red} strokeWidth={8} strokeLinecap="round" />
  </svg>
);

/** Símbolo estilizado do Claude (raios arredondados) em dourado */
export const ClaudeSpark: React.FC<{ size: number; rotate?: number; pulse?: number; color?: string }> = ({
  size, rotate = 0, pulse = 1, color = C.gold,
}) => {
  const rays = 12;
  return (
    <svg width={size} height={size} viewBox="-50 -50 100 100" style={{ overflow: "visible" }}>
      <g transform={`rotate(${rotate})`}>
        {new Array(rays).fill(0).map((_, i) => {
          const a = (i / rays) * 360;
          const len = (i % 2 ? 34 : 44) * pulse;
          return (
            <line key={i} x1={0} y1={-8} x2={0} y2={-len} stroke={color} strokeWidth={7.5} strokeLinecap="round"
              transform={`rotate(${a})`} />
          );
        })}
        <circle r={9} fill={color} />
      </g>
    </svg>
  );
};

export const Check: React.FC<{ size: number; progress?: number; color?: string; stroke?: number }> = ({
  size, progress = 1, color = "#070707", stroke = 12,
}) => (
  <svg width={size} height={size} viewBox="0 0 100 100">
    <path d="M18 54 L42 76 L84 28" fill="none" stroke={color} strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round"
      strokeDasharray={110} strokeDashoffset={110 * (1 - progress)} />
  </svg>
);
