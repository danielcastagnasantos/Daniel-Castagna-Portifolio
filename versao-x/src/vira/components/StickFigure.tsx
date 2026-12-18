import React from "react";
import { C } from "../theme";

export type ArmPose =
  | { kind: "swing" }
  | { kind: "down" }
  | { kind: "point"; angle: number; amount?: number } // angle em graus (0 = direita, -90 = cima)
  | { kind: "reach"; angle: number; amount?: number };

/**
 * Personagem minimalista branco no estilo do EP11:
 * cabeça redonda, tronco em cápsula, membros finos com pontas arredondadas.
 * Origem (x, y) = ponto entre os pés, no chão.
 */
export const StickFigure: React.FC<{
  x: number;
  y: number;
  scale?: number;
  phase?: number; // fase da caminhada (rad)
  walking?: number; // 0..1 intensidade da caminhada
  facing?: 1 | -1;
  arm?: ArmPose;
  opacity?: number;
  glow?: number;
}> = ({ x, y, scale = 1, phase = 0, walking = 0, facing = 1, arm = { kind: "swing" }, opacity = 1, glow = 1 }) => {
  const s = Math.sin(phase);
  const bob = -Math.abs(Math.sin(phase)) * 6 * walking;
  const hipY = -128 + bob;
  const thigh = 64;
  const shin = 66;

  const leg = (sign: number) => {
    const a = sign * s * 0.48 * walking; // ângulo da coxa
    const flex = Math.max(0, -sign * Math.cos(phase)) * 0.75 * walking; // flexão do joelho
    const kx = Math.sin(a) * thigh;
    const ky = hipY + Math.cos(a) * thigh;
    const b = a - flex;
    const fx = kx + Math.sin(b) * shin;
    const fy = ky + Math.cos(b) * shin;
    return `M ${sign * 4} ${hipY} L ${kx} ${ky} L ${fx} ${Math.min(fy, 0)}`;
  };

  const shoulderY = hipY - 98;
  const upper = 54;
  const fore = 54;
  const armPath = (sign: number, isFront: boolean) => {
    // braço "da frente" (o mais próximo do alvo) pode apontar
    if (isFront && (arm.kind === "point" || arm.kind === "reach")) {
      const amt = arm.amount ?? 1;
      const restA = Math.PI / 2 - 0.08; // apontando para baixo
      // converter ângulo do mundo (considerando facing) para local
      const target = ((arm.angle * Math.PI) / 180) * 1;
      const localTarget = facing === 1 ? target : Math.PI - target;
      const ang = restA + (localTarget - restA) * amt;
      const ex = Math.cos(ang) * upper;
      const ey = shoulderY + Math.sin(ang) * upper;
      const bend = arm.kind === "reach" ? 0.12 : 0.02;
      const ang2 = ang - bend;
      const hx = ex + Math.cos(ang2) * fore;
      const hy = ey + Math.sin(ang2) * fore;
      return `M 0 ${shoulderY} L ${ex} ${ey} L ${hx} ${hy}`;
    }
    const swing = arm.kind === "swing" ? -sign * s * 0.5 * walking : 0;
    const a = swing + 0.06 * sign;
    const ex = Math.sin(a) * upper;
    const ey = shoulderY + Math.cos(a) * upper;
    const a2 = a + (walking > 0 ? 0.25 * walking : 0.05);
    const hx = ex + Math.sin(a2) * fore;
    const hy = ey + Math.cos(a2) * fore;
    return `M 0 ${shoulderY} L ${ex} ${ey} L ${hx} ${hy}`;
  };

  const stroke = C.white;
  return (
    <svg
      width={400}
      height={420}
      viewBox="-200 -380 400 420"
      style={{
        position: "absolute",
        left: x - 200 * scale,
        top: y - 380 * scale,
        width: 400 * scale,
        height: 420 * scale,
        overflow: "visible",
        opacity,
        filter: `drop-shadow(0 0 ${10 * glow}px rgba(255,255,255,${0.35 * glow}))`,
      }}
    >
      <g transform={`scale(${facing},1)`}>
        {/* braço de trás */}
        <path d={armPath(-1, false)} stroke="#BEBEBE" strokeWidth={15} strokeLinecap="round" strokeLinejoin="round" fill="none" />
        {/* perna de trás */}
        <path d={leg(-1)} stroke="#C8C8C8" strokeWidth={17} strokeLinecap="round" strokeLinejoin="round" fill="none" />
        {/* tronco */}
        <rect x={-24} y={hipY - 112} width={48} height={122} rx={23} fill={stroke} />
        {/* perna da frente */}
        <path d={leg(1)} stroke={stroke} strokeWidth={17} strokeLinecap="round" strokeLinejoin="round" fill="none" />
        {/* cabeça */}
        <circle cx={2} cy={hipY - 148} r={31} fill={stroke} />
        {/* braço da frente */}
        <path d={armPath(1, true)} stroke={stroke} strokeWidth={15} strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </g>
    </svg>
  );
};

/** Calcula posição e fase de caminhada entre dois pontos */
export const walk = (
  frame: number,
  startF: number,
  endF: number,
  x0: number,
  x1: number,
  stride = 150,
): { x: number; phase: number; walking: number } => {
  const t = Math.min(1, Math.max(0, (frame - startF) / Math.max(1, endF - startF)));
  // easing suave nas pontas
  const e = t < 0.15 ? (t * t) / 0.3 : t > 0.85 ? 1 - ((1 - t) * (1 - t)) / 0.3 : t;
  const eNorm = Math.min(1, Math.max(0, e));
  const x = x0 + (x1 - x0) * eNorm;
  const phase = ((Math.abs(x - x0) / stride) * Math.PI);
  const walking = t <= 0 || t >= 1 ? 0 : Math.min(1, Math.min(t, 1 - t) * 8);
  return { x, phase, walking };
};
