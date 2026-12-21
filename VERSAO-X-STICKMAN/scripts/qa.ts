// QA automático da física do episódio, quadro a quadro (60 fps):
//  1. continuidade espacial dos blocos (nenhum salto/teleporte entre quadros);
//  2. blocos parados/encaixados não se atravessam (SAT entre retângulos orientados);
//  3. pés do herói não afundam na superfície em que ele está apoiado.
import { BH, BW, DURATION_FRAMES, FPS } from "../src/episodes/transforme-as-criticas/layout";
import { ALL_KEYS, blockAt } from "../src/episodes/transforme-as-criticas/blocks";
import { T } from "../src/episodes/transforme-as-criticas/timeline";
import { heroBody, heroSupportY } from "../src/episodes/transforme-as-criticas/hero";
import { HERO_DIMS, solve } from "../src/rig/skeleton";

type P = { x: number; y: number };
const corners = (x: number, y: number, rot: number, w = BW, h = BH): P[] => {
  const c = Math.cos(rot);
  const s = Math.sin(rot);
  return [
    [-w / 2, -h / 2],
    [w / 2, -h / 2],
    [w / 2, h / 2],
    [-w / 2, h / 2],
  ].map(([a, b]) => ({ x: x + a * c - b * s, y: y + a * s + b * c }));
};
/** Profundidade de penetração (0 = sem contato) por eixos separadores. */
const overlap = (A: P[], B: P[]) => {
  let min = Infinity;
  for (const poly of [A, B]) {
    for (let i = 0; i < 4; i++) {
      const p = poly[i];
      const q = poly[(i + 1) % 4];
      const n = { x: -(q.y - p.y), y: q.x - p.x };
      const len = Math.hypot(n.x, n.y);
      n.x /= len;
      n.y /= len;
      const pa = A.map((v) => v.x * n.x + v.y * n.y);
      const pb = B.map((v) => v.x * n.x + v.y * n.y);
      const o = Math.min(Math.max(...pa), Math.max(...pb)) - Math.max(Math.min(...pa), Math.min(...pb));
      if (o <= 0) return 0;
      min = Math.min(min, o);
    }
  }
  return min;
};

const issues: string[] = [];
const prev: Record<number, P & { mode: string }> = {};
let worstJump = 0;
let worstOverlap = 0;
let worstFoot = 0;
const TOL_OVERLAP = 6; // u (contato de quinas com profundidade 2.5D e quique de assentamento)
const TOL_FOOT = 4;

for (let f = 0; f < DURATION_FRAMES; f++) {
  const t = f / FPS;
  const states = ALL_KEYS.map((k) => blockAt(k, t)).filter((s) => s.mode !== "hidden" && s.alpha > 0.5);
  for (const s of states) {
    const p = prev[s.k];
    if (p && p.mode !== "hidden") {
      const d = Math.hypot(s.pose.x - p.x, s.pose.y - p.y);
      // limite: 6000 u/s (blocos arremessados/explosão chegam a ~3000 u/s)
      worstJump = Math.max(worstJump, d);
      if (d > 6000 / FPS) issues.push(`t=${t.toFixed(3)} bloco ${s.k} saltou ${d.toFixed(0)} u num quadro`);
    }
    prev[s.k] = { x: s.pose.x, y: s.pose.y, mode: s.mode };
  }
  // durante o tremor pré-explosão os blocos vibram de propósito
  const trembling = t >= T.glowStart && t <= T.drop;
  const still = trembling ? [] : states.filter((s) => s.mode === "rest");
  for (let i = 0; i < still.length; i++)
    for (let j = i + 1; j < still.length; j++) {
      const a = still[i];
      const b = still[j];
      if (Math.hypot(a.pose.x - b.pose.x, a.pose.y - b.pose.y) > BW * 1.2) continue;
      const o = overlap(corners(a.pose.x, a.pose.y, a.pose.rot), corners(b.pose.x, b.pose.y, b.pose.rot));
      worstOverlap = Math.max(worstOverlap, o);
      if (o > TOL_OVERLAP) issues.push(`t=${t.toFixed(3)} blocos ${a.k} e ${b.k} interpenetrados ${o.toFixed(1)} u`);
    }
  const sy = heroSupportY(t);
  // sob os escombros (T.brace → drop) o herói está encolhido/oculto e o apoio é o próprio monte
  const buried = t >= T.brace && t <= T.drop + 0.05;
  if (!buried) {
    const j = solve(heroBody(t), HERO_DIMS);
    const foot = Math.max(j.footN.y, j.footF.y);
    const pen = foot - sy;
    worstFoot = Math.max(worstFoot, pen);
    if (pen > TOL_FOOT) issues.push(`t=${t.toFixed(3)} pé do herói afunda ${pen.toFixed(1)} u`);
  }
}

const groups = new Map<string, { a: number; b: number; max: number }>();
for (const s of issues) {
  const m = s.match(/^t=([\d.]+) (.*?)([\d.]+) u/);
  if (!m) continue;
  const key = m[2];
  const tt = +m[1];
  const g = groups.get(key) ?? { a: tt, b: tt, max: 0 };
  g.b = tt;
  g.max = Math.max(g.max, +m[3]);
  groups.set(key, g);
}
const uniq = [...groups].map(([k, g]) => `${g.a.toFixed(2)}–${g.b.toFixed(2)} s  ${k}máx ${g.max.toFixed(1)} u`);
console.log(`quadros: ${DURATION_FRAMES} | maior salto/quadro: ${worstJump.toFixed(1)} u | maior interpenetração em repouso: ${worstOverlap.toFixed(1)} u | maior afundamento do pé: ${worstFoot.toFixed(1)} u`);
if (issues.length) {
  console.log(`${issues.length} ocorrências:`);
  console.log(uniq.join("\n"));
  process.exitCode = 1;
} else console.log("QA OK: sem teleportes, sem blocos atravessados, pés firmes nas superfícies.");
