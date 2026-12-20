import React from "react";

/**
 * Boneco articulado (estilo EP11) com cinemática inversa nas pernas.
 * Coordenadas locais: origem entre os pés, no chão; y para baixo; x para "frente".
 * Ângulos dos braços em graus a partir de "para baixo", positivo = para frente
 * (90 = horizontal à frente, 180 = para cima).
 */
export type Pose = {
  hy: number; // altura do quadril
  hx: number; // deslocamento do quadril
  lean: number; // inclinação do tronco (graus, + = para frente)
  head: number; // inclinação extra da cabeça
  fF: [number, number]; // pé da frente
  fB: [number, number]; // pé de trás
  aF: [number, number]; // braço da frente [ombro, cotovelo]
  aB: [number, number];
};

export const POSES: Record<string, Pose> = {
  stand: { hy: 128, hx: 0, lean: 0, head: 0, fF: [15, 0], fB: [-15, 0], aF: [9, 6], aB: [-8, 6] },
  lookUp: { hy: 126, hx: -2, lean: -7, head: -30, fF: [17, 0], fB: [-17, 0], aF: [16, 12], aB: [-12, 10] },
  flinch: { hy: 110, hx: -6, lean: -12, head: 12, fF: [24, 0], fB: [-26, 0], aF: [135, 75], aB: [118, 85] },
  hitBack: { hy: 108, hx: -16, lean: -28, head: 26, fF: [28, 0], fB: [-30, 0], aF: [75, 35], aB: [-70, -25] },
  kneel: { hy: 72, hx: -4, lean: 16, head: 22, fF: [42, 0], fB: [-46, 0], aF: [34, 46], aB: [-6, 24] },
  crouch: { hy: 90, hx: -4, lean: 24, head: -8, fF: [22, 0], fB: [-20, 0], aF: [-34, 22], aB: [-44, 22] },
  launch: { hy: 140, hx: 2, lean: 6, head: -14, fF: [8, 0], fB: [-10, 0], aF: [160, 10], aB: [140, 12] },
  air: { hy: 128, hx: 0, lean: 10, head: -6, fF: [26, -40], fB: [-16, -26], aF: [118, 30], aB: [96, 26] },
  land: { hy: 128, hx: 0, lean: 4, head: 0, fF: [22, -4], fB: [-20, -2], aF: [80, 20], aB: [70, 20] },
  cover: { hy: 86, hx: -2, lean: 34, head: 34, fF: [24, 0], fB: [-26, 0], aF: [150, 112], aB: [142, 120] },
  reach: { hy: 112, hx: 0, lean: 6, head: -28, fF: [22, 0], fB: [-24, 0], aF: [176, 4], aB: [140, 112] },
  rise: { hy: 124, hx: 0, lean: -4, head: -14, fF: [24, 0], fB: [-24, 0], aF: [64, 22], aB: [-56, -22] },
  proud: { hy: 130, hx: 0, lean: -3, head: -6, fF: [28, 0], fB: [-26, 0], aF: [34, -118], aB: [-34, 118] },
  victory: { hy: 131, hx: 0, lean: -5, head: -20, fF: [30, 0], fB: [-28, 0], aF: [168, 6], aB: [-24, 12] },
  // multidão (olhando para o buraco, à direita)
  cStand: { hy: 124, hx: 0, lean: 0, head: 4, fF: [14, 0], fB: [-14, 0], aF: [7, 8], aB: [-7, 8] },
  holdUp: { hy: 125, hx: 0, lean: -3, head: -6, fF: [16, 0], fB: [-16, 0], aF: [162, 14], aB: [-162, -14] },
  windup: { hy: 120, hx: -6, lean: -16, head: -10, fF: [30, 0], fB: [-26, 0], aF: [198, 14], aB: [-150, -24] },
  release: { hy: 118, hx: 8, lean: 22, head: 10, fF: [32, 0], fB: [-28, 0], aF: [96, -8], aB: [72, -6] },
  laugh: { hy: 118, hx: -4, lean: -16, head: -22, fF: [18, 0], fB: [-18, 0], aF: [24, 118], aB: [-6, 112] },
  cheer: { hy: 128, hx: 0, lean: -4, head: -16, fF: [18, 0], fB: [-18, 0], aF: [158, 12], aB: [-158, -12] },
  point: { hy: 122, hx: 4, lean: 16, head: 22, fF: [24, 0], fB: [-20, 0], aF: [58, 0], aB: [-8, 12] },
  recoil: { hy: 116, hx: -10, lean: -24, head: -22, fF: [26, 0], fB: [-30, 0], aF: [122, 62], aB: [104, 70] },
};

const lerp = (a: number, b: number, u: number) => a + (b - a) * u;
const lerp2 = (a: [number, number], b: [number, number], u: number): [number, number] => [lerp(a[0], b[0], u), lerp(a[1], b[1], u)];

export const mixPose = (a: Pose, b: Pose, u: number): Pose => ({
  hy: lerp(a.hy, b.hy, u),
  hx: lerp(a.hx, b.hx, u),
  lean: lerp(a.lean, b.lean, u),
  head: lerp(a.head, b.head, u),
  fF: lerp2(a.fF, b.fF, u),
  fB: lerp2(a.fB, b.fB, u),
  aF: lerp2(a.aF, b.aF, u),
  aB: lerp2(a.aB, b.aB, u),
});

export const D = { thigh: 64, shin: 66, torso: 98, upper: 52, fore: 52, headR: 31, neck: 40 };

const rad = (d: number) => (d * Math.PI) / 180;
/** vetor "para baixo" girado por a graus para a frente */
const dir = (a: number): [number, number] => [Math.sin(rad(a)), Math.cos(rad(a))];

const ik = (hip: [number, number], foot: [number, number]): [number, number] => {
  const dx = foot[0] - hip[0];
  const dy = foot[1] - hip[1];
  let d = Math.hypot(dx, dy);
  const max = D.thigh + D.shin - 0.5;
  d = Math.min(max, Math.max(8, d));
  const base = Math.atan2(dy, dx);
  const cosA = (D.thigh * D.thigh + d * d - D.shin * D.shin) / (2 * D.thigh * d);
  const al = Math.acos(Math.max(-1, Math.min(1, cosA)));
  const k1: [number, number] = [hip[0] + Math.cos(base - al) * D.thigh, hip[1] + Math.sin(base - al) * D.thigh];
  const k2: [number, number] = [hip[0] + Math.cos(base + al) * D.thigh, hip[1] + Math.sin(base + al) * D.thigh];
  return k1[0] > k2[0] ? k1 : k2; // joelho para a frente
};

export type Joints = {
  hip: [number, number];
  sh: [number, number];
  head: [number, number];
  kF: [number, number];
  kB: [number, number];
  fF: [number, number];
  fB: [number, number];
  eF: [number, number];
  hF: [number, number];
  eB: [number, number];
  hB: [number, number];
};

export const solve = (p: Pose, arms?: Pose): Joints => {
  const a = arms ?? p;
  const hip: [number, number] = [p.hx, -p.hy];
  // tronco aponta para cima, inclinado para a frente por "lean"
  const sh: [number, number] = [hip[0] + Math.sin(rad(p.lean)) * D.torso, hip[1] - Math.cos(rad(p.lean)) * D.torso];
  const hl = p.lean + p.head * 0.6;
  const head: [number, number] = [sh[0] + Math.sin(rad(hl)) * D.neck, sh[1] - Math.cos(rad(hl)) * D.neck];
  const fF = p.fF;
  const fB = p.fB;
  const kF = ik(hip, [fF[0], fF[1]]);
  const kB = ik(hip, [fB[0], fB[1]]);
  const arm = (ang: [number, number]) => {
    const u = dir(ang[0]);
    const e: [number, number] = [sh[0] + u[0] * D.upper, sh[1] + u[1] * D.upper];
    const v = dir(ang[0] + ang[1]);
    const h: [number, number] = [e[0] + v[0] * D.fore, e[1] + v[1] * D.fore];
    return [e, h] as const;
  };
  const [eF, hF] = arm(a.aF);
  const [eB, hB] = arm(a.aB);
  return { hip, sh, head, kF, kB, fF, fB, eF, hF, eB, hB };
};

const P = (...pts: [number, number][]) => pts.map((q, i) => `${i ? "L" : "M"} ${q[0].toFixed(2)} ${q[1].toFixed(2)}`).join(" ");

export type Look = {
  front: string;
  back: string;
  head?: string;
  glow?: string;
  stroke?: number;
};

export const HERO_LOOK: Look = {
  front: "#F9F9F8",
  back: "#BDBDBA",
  glow: "drop-shadow(0 0 7px rgba(255,248,230,0.55)) drop-shadow(0 0 22px rgba(232,212,160,0.32))",
};

export const CROWD_LOOK: Look = {
  front: "#6E6E6E",
  back: "#4C4C4C",
  glow: "drop-shadow(0 0 4px rgba(0,0,0,0.6))",
};

/** Desenha o boneco a partir das juntas. (x, y) = pés no mundo. */
export const Figure: React.FC<{
  j: Joints;
  x: number;
  y: number;
  scale: number;
  face: number; // -1..1 (passando por 0 = virar)
  look: Look;
  rot?: number; // rotação do corpo inteiro (graus) em torno do quadril
  opacity?: number;
  only?: "armF";
  id: string;
}> = ({ j, x, y, scale, face, look, rot = 0, opacity = 1, only, id }) => {
  const sx = Math.sign(face || 1) * Math.max(0.08, Math.abs(face));
  const sw = 16;
  const limb = (d: string, color: string, w: number) => (
    <path d={d} stroke={color} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" fill="none" />
  );
  const torsoLen = Math.hypot(j.sh[0] - j.hip[0], j.sh[1] - j.hip[1]);
  const torsoAng = (Math.atan2(j.sh[1] - j.hip[1], j.sh[0] - j.hip[0]) * 180) / Math.PI + 90;
  return (
    <svg
      width={10}
      height={10}
      style={{ position: "absolute", left: x, top: y, overflow: "visible", opacity, filter: look.glow }}
    >
      <defs>
        <radialGradient id={`hg${id}`} cx="38%" cy="32%" r="75%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="70%" stopColor={look.front} />
          <stop offset="100%" stopColor={look.back} />
        </radialGradient>
        <linearGradient id={`tg${id}`} x1="0" x2="1" y1="0" y2="0">
          <stop offset="0%" stopColor={look.front} />
          <stop offset="60%" stopColor={look.front} />
          <stop offset="100%" stopColor={look.back} />
        </linearGradient>
      </defs>
      <g transform={`scale(${scale}) rotate(${rot} ${j.hip[0] * sx} ${j.hip[1]}) scale(${sx},1)`}>
        {only === "armF" ? (
          limb(P(j.sh, j.eF, j.hF), look.front, sw - 1)
        ) : (
          <>
            {limb(P(j.sh, j.eB, j.hB), look.back, sw - 2)}
            {limb(P([j.hip[0] - 3, j.hip[1]], j.kB, j.fB), look.back, sw + 1)}
            <rect
              x={-24}
              y={-torsoLen - 12}
              width={48}
              height={torsoLen + 24}
              rx={23}
              fill={`url(#tg${id})`}
              transform={`translate(${j.hip[0]} ${j.hip[1]}) rotate(${torsoAng})`}
            />
            {limb(P([j.hip[0] + 3, j.hip[1]], j.kF, j.fF), look.front, sw + 1)}
            <circle cx={j.head[0]} cy={j.head[1]} r={D.headR} fill={`url(#hg${id})`} />
            {limb(P(j.sh, j.eF, j.hF), look.front, sw - 1)}
          </>
        )}
      </g>
    </svg>
  );
};

/** posição no mundo de um ponto local do boneco */
export const toWorld = (pt: [number, number], x: number, y: number, scale: number, face: number): [number, number] => [
  x + pt[0] * scale * Math.sign(face || 1),
  y + pt[1] * scale,
];
