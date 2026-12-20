import React from "react";
import { AbsoluteFill, Audio, interpolate, random, staticFile, useCurrentFrame, Easing } from "remotion";
import { C, FONT, goldText } from "../theme";
import { loadFonts } from "../fonts";
import { Grain } from "../components/Background";
import { VXLogo } from "../components/VXLogo";
import { CROWD_LOOK, Figure, HERO_LOOK, solve } from "./rig";
import { cameraAt, clamp, crowdAt, CS, eOut, heroAt, HS, S, signAt, SignState, W } from "./anim";

loadFonts();

const FPS = S.fps;
const M = S.marks;
const SH = W.signH;
const ROWS_TOP = W.floor - 14 * W.rowH;

/* ------------------------------------------------------------------ cenário */
const Pit: React.FC = () => {
  const L = W.pitL;
  const R = W.pitR;
  const F = W.floor;
  const d = 30; // profundidade aparente das paredes
  const line = "rgba(150,150,150,0.55)";
  const courses = [];
  for (let y = F - 120; y > 0; y -= 120) courses.push(y);
  return (
    <svg width={10} height={10} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
      <defs>
        <linearGradient id="wall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#141414" />
          <stop offset="100%" stopColor="#0B0B0B" />
        </linearGradient>
        <linearGradient id="mass" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#101010" />
          <stop offset="100%" stopColor="#070707" />
        </linearGradient>
        <linearGradient id="shaft" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="rgba(255,244,220,0.10)" />
          <stop offset="100%" stopColor="rgba(255,244,220,0)" />
        </linearGradient>
      </defs>
      {/* parede do fundo do poço com fiadas */}
      <rect x={L} y={0} width={R - L} height={F} fill="url(#wall)" />
      {courses.map((y, i) => (
        <g key={y}>
          <line x1={L + d} x2={R - d} y1={y} y2={y} stroke="rgba(255,255,255,0.045)" strokeWidth={2} />
          {[0, 1, 2].map((k) => {
            const x = L + d + ((k + (i % 2) * 0.5 + 0.5) * (R - L - 2 * d)) / 3;
            return <line key={k} x1={x} x2={x} y1={y} y2={y + 120} stroke="rgba(255,255,255,0.03)" strokeWidth={2} />;
          })}
        </g>
      ))}
      {/* faces internas (perspectiva) */}
      <polygon points={`${L},0 ${L + d},${d * 0.8} ${L + d},${F - d * 0.6} ${L},${F}`} fill="#0E0E0E" stroke={line} strokeWidth={1.6} />
      <polygon points={`${R},0 ${R - d},${d * 0.8} ${R - d},${F - d * 0.6} ${R},${F}`} fill="#0E0E0E" stroke={line} strokeWidth={1.6} />
      <polygon points={`${L},${F} ${L + d},${F - d * 0.6} ${R - d},${F - d * 0.6} ${R},${F}`} fill="#161616" stroke={line} strokeWidth={1.6} />
      {/* massas de terra dos dois lados e embaixo */}
      <rect x={-3000} y={0} width={3000 + L} height={F + 1400} fill="url(#mass)" />
      <rect x={R} y={0} width={3000} height={F + 1400} fill="url(#mass)" />
      <rect x={L} y={F} width={R - L} height={1400} fill="#080808" />
      {/* topo das bordas com espessura */}
      <polygon points={`-3000,0 ${L},0 ${L - 14},-16 -3000,-16`} fill="#1A1A1A" />
      <polygon points={`${R},0 3000,0 3000,-16 ${R + 14},-16`} fill="#1A1A1A" />
      <line x1={-3000} x2={L} y1={0} y2={0} stroke="rgba(200,200,200,0.7)" strokeWidth={2} />
      <line x1={R} x2={3000} y1={0} y2={0} stroke="rgba(200,200,200,0.7)" strokeWidth={2} />
      <line x1={L} x2={L} y1={0} y2={F} stroke={line} strokeWidth={2} />
      <line x1={R} x2={R} y1={0} y2={F} stroke={line} strokeWidth={2} />
      <line x1={L} x2={R} y1={F} y2={F} stroke={line} strokeWidth={2} />
      {/* luz suave que cai dentro do poço */}
      <polygon points={`${L + 10},0 ${R - 10},0 ${R - 30},${F} ${L + 30},${F}`} fill="url(#shaft)" style={{ filter: "blur(18px)" }} />
    </svg>
  );
};

/* ------------------------------------------------------------------ placa */
const mixColor = (a: [number, number, number], b: [number, number, number], u: number) =>
  `rgb(${a.map((v, i) => Math.round(v + (b[i] - v) * u)).join(",")})`;

const SignBox: React.FC<{ text: string; w: number; st: SignState; glow?: number; opacity?: number }> = ({
  text, w, st, glow = 0, opacity = 1,
}) => {
  const g = st.gold;
  const fs = Math.min(31, (w - 26) / (text.length * 0.74));
  const border = mixColor([70, 70, 70], [209, 181, 125], g);
  const light = Math.max(g * 0.55, glow);
  return (
    <div
      style={{
        position: "absolute",
        left: st.x - w / 2,
        top: st.y - SH / 2,
        width: w,
        height: SH,
        transform: `rotate(${st.rot}deg) scale(${st.scale})`,
        borderRadius: 7,
        background: "linear-gradient(180deg, #1E1E1E 0%, #121212 55%, #0C0C0C 100%)",
        border: `2.5px solid ${border}`,
        boxShadow: `0 7px 0 #050505, 0 7px 0 2.5px ${mixColor([30, 30, 30], [110, 92, 58], g)}, 0 0 ${8 + 34 * light}px rgba(222,196,140,${0.6 * light})`,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        opacity,
      }}
    >
      <span
        style={{
          fontFamily: FONT,
          fontWeight: 900,
          fontSize: fs,
          letterSpacing: 0.5,
          whiteSpace: "nowrap",
          color: mixColor([232, 232, 228], [222, 196, 140], g),
          textShadow: g > 0 ? `0 0 ${14 * g}px rgba(222,196,140,${0.7 * g})` : undefined,
        }}
      >
        {text}
      </span>
    </div>
  );
};

/* ------------------------------------------------------------------ luz dourada */
const Rays: React.FC<{ cx: number; cy: number; k: number; n?: number; len: number; seed: string; spin?: number; width?: number }> = ({
  cx, cy, k, n = 16, len, seed, spin = 0, width = 26,
}) => {
  if (k <= 0) return null;
  return (
    <div style={{ position: "absolute", left: cx, top: cy, width: 0, height: 0, mixBlendMode: "screen" }}>
      {new Array(n).fill(0).map((_, i) => {
        const a = random(`${seed}a${i}`) * 360 + spin;
        const l = len * (0.55 + random(`${seed}l${i}`) * 0.45);
        const wd = width * (0.4 + random(`${seed}w${i}`) * 0.9);
        const fl = 0.75 + 0.25 * Math.sin(k * 40 + i * 2.1);
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: 0,
              top: -wd / 2,
              width: l,
              height: wd,
              transformOrigin: "0 50%",
              transform: `rotate(${a}deg)`,
              background: `linear-gradient(90deg, rgba(255,236,190,${0.75 * k * fl}) 0%, rgba(226,196,130,${0.35 * k * fl}) 40%, rgba(209,181,125,0) 100%)`,
              clipPath: "polygon(0 45%, 100% 0, 100% 100%, 0 55%)",
              filter: "blur(2px)",
            }}
          />
        );
      })}
    </div>
  );
};

const Glow: React.FC<{ cx: number; cy: number; r: number; a: number; color?: string }> = ({ cx, cy, r, a, color = "226,200,146" }) =>
  a <= 0 ? null : (
    <div
      style={{
        position: "absolute",
        left: cx - r,
        top: cy - r,
        width: r * 2,
        height: r * 2,
        borderRadius: "50%",
        background: `radial-gradient(circle, rgba(${color},${a}) 0%, rgba(${color},${a * 0.35}) 35%, rgba(${color},0) 70%)`,
        mixBlendMode: "screen",
      }}
    />
  );

const Ring: React.FC<{ cx: number; cy: number; t: number; at: number; maxR: number; dur?: number; flat?: number }> = ({
  cx, cy, t, at, maxR, dur = 0.6, flat = 1,
}) => {
  const k = (t - at) / dur;
  if (k < 0 || k > 1) return null;
  const r = 20 + (maxR - 20) * eOut(k);
  return (
    <div
      style={{
        position: "absolute",
        left: cx - r,
        top: cy - r * flat,
        width: r * 2,
        height: r * 2 * flat,
        borderRadius: "50%",
        border: `${6 * (1 - k) + 1}px solid rgba(232,208,150,${1 - k})`,
        boxShadow: `0 0 40px rgba(226,196,130,${0.8 * (1 - k)}), inset 0 0 30px rgba(226,196,130,${0.5 * (1 - k)})`,
      }}
    />
  );
};

const Sparks: React.FC<{ cx: number; cy: number; t: number; at: number; n: number; seed: string; spread: number; dur?: number; up?: number }> = ({
  cx, cy, t, at, n, seed, spread, dur = 1.1, up = 0,
}) => {
  const k = (t - at) / dur;
  if (k < 0 || k > 1) return null;
  const e = eOut(k);
  return (
    <>
      {new Array(n).fill(0).map((_, i) => {
        const a = random(`${seed}a${i}`) * Math.PI * 2;
        const dd = (0.2 + random(`${seed}d${i}`) * 0.8) * spread;
        const sz = 3 + random(`${seed}s${i}`) * 6;
        const x = cx + Math.cos(a) * dd * e;
        const y = cy + Math.sin(a) * dd * e * (1 - up) - up * dd * e + k * k * 160;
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
              background: random(`${seed}g${i}`) < 0.75 ? "#EAD3A0" : "#FFFFFF",
              boxShadow: "0 0 12px rgba(234,211,160,0.95)",
              opacity: (1 - k) * (0.6 + random(`${seed}o${i}`) * 0.4),
            }}
          />
        );
      })}
    </>
  );
};

/** poeira levantada no pouso de uma placa */
const Puff: React.FC<{ cx: number; cy: number; t: number; at: number; seed: string; w: number }> = ({ cx, cy, t, at, seed, w }) => {
  const k = (t - at) / 0.55;
  if (k < 0 || k > 1) return null;
  return (
    <>
      {new Array(10).fill(0).map((_, i) => {
        const side = i % 2 ? 1 : -1;
        const sp = 0.4 + random(`${seed}${i}`) * 0.6;
        const x = cx + side * (w / 2 + 70 * sp * eOut(k));
        const y = cy - 30 * sp * eOut(k) + k * 10;
        const r = 6 + 16 * k * sp;
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: x - r,
              top: y - r,
              width: r * 2,
              height: r * 2,
              borderRadius: "50%",
              background: "rgba(200,200,200,0.5)",
              filter: "blur(4px)",
              opacity: (1 - k) * 0.55,
            }}
          />
        );
      })}
    </>
  );
};

/* ------------------------------------------------------------------ composição */
type Sg = (typeof S.signs)[number];

export const Degraus: React.FC<{ withAudio?: boolean }> = ({ withAudio = true }) => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const cam = cameraAt(t);

  /* herói (+ rastro de movimento) */
  const hero = heroAt(t);
  const heroFig = (tt: number, op: number, key: string) => {
    const h = tt === t ? hero : heroAt(tt);
    return (
      <Figure key={key} id={key} j={solve(h.pose, h.arms)} x={h.x} y={h.y} scale={HS} face={h.face} rot={h.rot} look={HERO_LOOK} opacity={op} />
    );
  };
  const hPrev = heroAt(t - 1 / FPS);
  const hSpeed = Math.hypot(hero.x - hPrev.x, hero.y - hPrev.y) * FPS;
  const heroTrail = hSpeed > 380 ? [1, 2, 3].map((k) => heroFig(t - k / 150, 0.22 / k, `ht${k}`)) : null;

  /* placas */
  const back: React.ReactNode[] = [];
  const front: React.ReactNode[] = [];
  const held: React.ReactNode[] = [];
  const fx: React.ReactNode[] = [];
  let pileTop = 99999;
  const raysK = clamp((t - M.raysStart) / (M.burst - M.raysStart));
  for (const s of S.signs as Sg[]) {
    const st = signAt(s, t);
    if (!st.vis) continue;
    const leak = s.organize && t < M.burst ? raysK * raysK * 0.9 : 0;
    const el = <SignBox key={`s${s.id}`} text={s.text} w={s.w} st={st} glow={leak} />;
    if (st.phase === "held") held.push(el);
    else if (st.phase === "air") {
      const prev = signAt(s, t - 1 / FPS);
      const sp = Math.hypot(st.x - prev.x, st.y - prev.y) * FPS;
      if (sp > 500)
        [3, 2, 1].forEach((k) =>
          front.push(<SignBox key={`s${s.id}g${k}`} text={s.text} w={s.w} st={signAt(s, t - k / 140)} opacity={0.16 / k} />),
        );
      front.push(el);
    } else if (s.front && s.organize && t < s.organize) {
      front.push(el);
      pileTop = Math.min(pileTop, st.y - SH / 2);
    } else back.push(el);
    if (t >= s.land && t < s.land + 0.6) {
      fx.push(<Puff key={`p${s.id}`} cx={s.rest.x} cy={s.rest.y + SH / 2} t={t} at={s.land} seed={`p${s.id}`} w={s.w} />);
      if (s.land > 17) fx.push(<Sparks key={`k${s.id}`} cx={s.rest.x} cy={s.rest.y} t={t} at={s.land} n={14} seed={`k${s.id}`} spread={140} dur={0.7} />);
    }
  }

  /* multidão */
  const crowd = W.crowdX.map((_, i) => {
    const c = crowdAt(i, t);
    return <Figure key={`c${i}`} id={`c${i}`} j={solve(c.pose, c.arms)} x={c.x} y={c.y} scale={CS} face={1} look={CROWD_LOOK} />;
  });

  /* mão saindo da pilha */
  const reach = t > M.reach[0] - 0.4 && t < M.reach[1] + 0.5 && pileTop < 99999;

  /* luz de fundo do herói e eventos dourados */
  const afterBurst = t >= M.burst;
  const heroCx = hero.x;
  const heroCy = hero.y - 95;
  const burstC = { x: 650, y: 800 };
  const bk = t - M.burst;
  const topK = clamp((t - M.landing) / 0.6);

  /* transformação da câmera */
  const worldStyle: React.CSSProperties = {
    position: "absolute",
    left: 0,
    top: 0,
    transformOrigin: "0 0",
    transform: `translate(540px, 960px) rotate(${cam.r}deg) scale(${cam.z}) translate(${-cam.x}px, ${-cam.y}px)`,
  };

  /* poeira em paralaxe (fundo e primeiro plano) */
  const dust = (n: number, depth: number, seed: string, size: number, blur: number, op: number) =>
    new Array(n).fill(0).map((_, i) => {
      const fx0 = random(`${seed}x${i}`) * 1400 - 160;
      const fy0 = random(`${seed}y${i}`) * 2300 - 190;
      const drift = t * (8 + random(`${seed}v${i}`) * 18);
      const x = (((fx0 - cam.x * depth) % 1400) + 1400) % 1400 - 160;
      const y = (((fy0 - cam.y * depth - drift) % 2300) + 2300) % 2300 - 190;
      const gold = random(`${seed}g${i}`) < (afterBurst ? 0.6 : 0.2);
      const sz = size * (0.5 + random(`${seed}s${i}`));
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
            background: gold ? "#E2C892" : "#FFFFFF",
            opacity: op * (0.4 + 0.6 * Math.abs(Math.sin(t * 0.9 + i))),
            filter: blur ? `blur(${blur}px)` : undefined,
            boxShadow: gold ? "0 0 8px rgba(226,200,146,0.8)" : undefined,
          }}
        />
      );
    });

  /* texto final */
  const t1 = clamp((t - M.text1) / 0.5);
  const t2 = t - M.text2;
  const slam = t2 < 0 ? 0 : interpolate(t2, [0, 0.16, 0.32], [2.2, 0.94, 1], { extrapolateRight: "clamp", easing: Easing.out(Easing.cubic) });
  const logoK = clamp((t - M.logo) / 0.8);

  return (
    <AbsoluteFill style={{ backgroundColor: C.black, overflow: "hidden" }}>
      {/* céu escuro com brilho distante */}
      <AbsoluteFill
        style={{
          background: `radial-gradient(ellipse 80% 55% at 50% ${40 - cam.y * 0.004}%, rgba(40,38,34,0.7) 0%, rgba(14,14,14,0.6) 50%, rgba(7,7,7,0) 100%)`,
        }}
      />
      <AbsoluteFill>{dust(55, 0.25, "far", 3, 0, 0.35)}</AbsoluteFill>

      <div style={worldStyle}>
        <Pit />
        {/* luz própria do herói */}
        <Glow cx={heroCx} cy={heroCy} r={afterBurst ? 520 : 380} a={afterBurst ? 0.13 : 0.07} color={afterBurst ? "226,200,146" : "255,250,235"} />
        {/* luz vazando entre as placas antes da explosão */}
        <Glow cx={burstC.x} cy={burstC.y} r={420 + 260 * raysK} a={t < M.burst + 1.2 ? raysK * 0.5 * (t < M.burst ? 1 : Math.max(0, 1 - bk / 1.2)) : 0} />
        {back}
        {fx}
        {/* coroa de luz atrás do herói no topo */}
        {t > M.landing - 0.1 && (
          <>
            <Glow cx={hero.x} cy={hero.y - 100} r={520} a={0.32 * topK} />
            <Rays cx={hero.x} cy={hero.y - 100} k={topK * 0.6} n={18} len={1100} seed="crown" spin={t * 6} width={46} />
          </>
        )}
        {heroTrail}
        {heroFig(t, 1, "hero")}
        {front}
        {reach && (
          <div style={{ position: "absolute", left: -3000, top: -3000, width: 6000, height: pileTop + 3000 + 6, overflow: "hidden" }}>
            <div style={{ position: "absolute", left: 3000, top: 3000 }}>
              <Figure id="reach" j={solve(hero.pose, hero.arms)} x={hero.x} y={hero.y} scale={HS} face={hero.face} look={HERO_LOOK} only="armF" />
            </div>
          </div>
        )}
        {crowd}
        {held}
        {/* explosão dourada */}
        {t > M.raysStart && t < M.burst + 1.4 && (
          <Rays
            cx={burstC.x}
            cy={burstC.y}
            k={t < M.burst ? raysK * raysK : Math.max(0, 1 - bk / 1.2)}
            n={22}
            len={t < M.burst ? 260 + 420 * raysK : 700 + 1600 * eOut(bk / 0.6)}
            seed="burst"
            spin={t * 8}
            width={t < M.burst ? 22 : 60}
          />
        )}
        <Ring cx={burstC.x} cy={burstC.y} t={t} at={M.burst} maxR={1200} dur={0.9} />
        <Ring cx={burstC.x} cy={burstC.y} t={t} at={M.burst + 0.12} maxR={800} dur={0.8} />
        <Sparks cx={burstC.x} cy={burstC.y} t={t} at={M.burst} n={70} seed="bs" spread={900} dur={1.6} />
        {/* pouso no topo */}
        <Ring cx={hero.x} cy={W.floor - 14 * W.rowH} t={t} at={M.landing} maxR={620} dur={0.75} flat={0.32} />
        <Ring cx={hero.x} cy={hero.y - 90} t={t} at={M.landing} maxR={900} dur={0.9} />
        <Sparks cx={hero.x} cy={hero.y} t={t} at={M.landing} n={44} seed="ls" spread={520} dur={1.2} up={0.5} />
        {/* partículas douradas subindo pela torre depois da explosão */}
        {afterBurst &&
          new Array(26).fill(0).map((_, i) => {
            const life = 3 + random(`up${i}`) * 3;
            const ph = ((t - M.burst + random(`uq${i}`) * life) % life) / life;
            const x = 470 + random(`ux${i}`) * 400 + Math.sin(t * 1.2 + i) * 18;
            const y = W.floor - ph * (W.floor - ROWS_TOP + 300);
            return (
              <div
                key={`u${i}`}
                style={{
                  position: "absolute",
                  left: x,
                  top: y,
                  width: 5,
                  height: 5,
                  borderRadius: "50%",
                  background: "#EAD3A0",
                  boxShadow: "0 0 10px rgba(234,211,160,0.9)",
                  opacity: Math.sin(Math.PI * ph) * 0.7,
                }}
              />
            );
          })}
        {/* chuva de luz sobre a multidão no final */}
        {t > 27 && t < 29.2 && (
          <div
            style={{
              position: "absolute",
              left: -260,
              top: -1600,
              width: 700,
              height: 1640,
              background: `linear-gradient(180deg, rgba(226,200,146,0) 0%, rgba(226,200,146,${0.22 * clamp((t - 27.1) / 0.5)}) 100%)`,
              clipPath: "polygon(30% 0, 70% 0, 100% 100%, 0 100%)",
              mixBlendMode: "screen",
              filter: "blur(26px)",
            }}
          />
        )}
      </div>

      {/* primeiro plano em paralaxe */}
      <AbsoluteFill>{dust(12, 1.35, "near", 9, 3, 0.25)}</AbsoluteFill>

      {/* flash da explosão e do pouso */}
      <AbsoluteFill style={{ background: `rgba(255,240,205,${t >= M.burst ? 0.85 * Math.exp(-bk * 5.5) : 0})`, mixBlendMode: "screen" }} />
      <AbsoluteFill style={{ background: `rgba(255,240,205,${t >= M.landing ? 0.45 * Math.exp(-(t - M.landing) * 7) : 0})`, mixBlendMode: "screen" }} />

      {/* vinheta */}
      <AbsoluteFill style={{ background: "radial-gradient(ellipse 75% 62% at 50% 50%, rgba(0,0,0,0) 55%, rgba(0,0,0,0.72) 100%)" }} />

      {/* texto final */}
      {t > M.text1 - 0.1 && (
        <AbsoluteFill style={{ background: `linear-gradient(180deg, rgba(7,7,7,${0.6 * t1}) 0%, rgba(7,7,7,0) 34%)` }} />
      )}
      {t > M.text1 && (
        <div
          style={{
            position: "absolute",
            top: 250,
            width: "100%",
            textAlign: "center",
            fontFamily: FONT,
            fontWeight: 800,
            fontSize: 50,
            letterSpacing: 3,
            color: C.white,
            opacity: t1,
            transform: `translateY(${(1 - eOut(t1)) * 30}px)`,
            textShadow: "0 4px 24px rgba(0,0,0,0.9)",
          }}
        >
          TUDO O QUE JOGARAM EM MIM
        </div>
      )}
      {t2 > 0 && (
        <div
          style={{
            position: "absolute",
            top: 330,
            width: "100%",
            textAlign: "center",
            fontFamily: FONT,
            fontWeight: 900,
            fontSize: 124,
            lineHeight: 1.05,
            transform: `scale(${slam})`,
            opacity: clamp(t2 / 0.08),
            filter: "drop-shadow(0 0 26px rgba(209,181,125,0.55))",
            whiteSpace: "nowrap",
          }}
        >
          <span style={goldText}>VIROU DEGRAU.</span>
        </div>
      )}
      {logoK > 0 && (
        <AbsoluteFill style={{ background: `linear-gradient(180deg, rgba(7,7,7,0) 58%, rgba(7,7,7,${0.95 * logoK}) 76%)` }} />
      )}
      {logoK > 0 && (
        <div style={{ opacity: logoK }}>
          <VXLogo cx={540} cy={1590} size={112} appear={logoK} />
        </div>
      )}
      <Grain />
      {withAudio && <Audio src={staticFile(S.audio)} />}
    </AbsoluteFill>
  );
};
