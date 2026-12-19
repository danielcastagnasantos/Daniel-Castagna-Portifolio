import React, { useMemo } from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { C, FONT, FPS, T } from "../theme";

type Word = { text: string; start: number; end: number; gold: boolean; red: boolean };

/** Uma fala: início absoluto (s), palavras [texto, início, fim] relativas, grupos e destaques */
export type VOLine = {
  start: number;
  words: (string | number)[][];
  groups: number[][];
  gold: string[];
  red?: string[];
};
type Group = { words: Word[]; start: number; end: number; fade: boolean };

const LEAD = 0.03; // a palavra entra 30 ms antes de ser dita

const buildGroups = (lines: VOLine[]): Group[] => {
  const groups: Group[] = [];
  lines.forEach((vo) => {
    const words: Word[] = vo.words.map((w) => ({
      text: w[0] as string,
      start: vo.start + (w[1] as number),
      end: vo.start + (w[2] as number),
      gold: vo.gold.includes(w[0] as string),
      red: (vo.red ?? []).includes(w[0] as string),
    }));
    (vo.groups as number[][]).forEach(([a, b]) => {
      const ws = words.slice(a, b);
      groups.push({ words: ws, start: ws[0].start - LEAD, end: ws[ws.length - 1].end, fade: true });
    });
  });
  // cada grupo fica até a primeira palavra do próximo aparecer (máx. +0.45 s após a
  // última palavra). Troca direta = corte seco, sem quadros vazios; só há fade
  // quando existe pausa real entre as frases.
  groups.forEach((g, i) => {
    const next = groups[i + 1];
    const hold = g.end + 0.45;
    if (next && next.start <= hold) {
      g.end = next.start;
      g.fade = false;
    } else {
      g.end = hold;
    }
  });
  return groups;
};

const V1_GROUPS = buildGroups(T.vo as VOLine[]);

/**
 * Legendas no padrão do EP11: Montserrat ExtraBold, branco, palavras-chave douradas,
 * entrada progressiva palavra por palavra, máx. 2 linhas, ~68–75% da altura.
 */
export const Captions: React.FC<{ lines?: VOLine[] }> = ({ lines }) => {
  const frame = useCurrentFrame();
  const groups = useMemo(() => (lines ? buildGroups(lines) : V1_GROUPS), [lines]);
  const t = frame / FPS;
  const g = groups.find((gr) => t >= gr.start && t < gr.end);
  if (!g) return null;
  const groupOut = g.fade
    ? interpolate(t, [g.end - 0.08, g.end], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })
    : 1;
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <div
        style={{
          position: "absolute",
          top: 1318,
          left: 150,
          width: 780,
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          alignContent: "flex-start",
          columnGap: 16,
          rowGap: 2,
          fontFamily: FONT,
          fontWeight: 800,
          fontSize: 58,
          lineHeight: 1.18,
          letterSpacing: -0.3,
          opacity: groupOut,
        }}
      >
        {g.words
          .filter((w) => t >= w.start - LEAD)
          .map((w, i) => {
            const k = (t - (w.start - LEAD)) * FPS; // frames desde a entrada
            const op = interpolate(k, [0, 7], [0, 1], { extrapolateRight: "clamp" });
            const sc = interpolate(k, [0, 8], [0.86, 1], { extrapolateRight: "clamp" });
            // palavra recém-dita começa acinzentada e "acende" (como no EP11)
            const lit = interpolate(t, [w.start, Math.max(w.start + 0.12, w.end)], [0.55, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            });
            const base = w.red ? C.red : w.gold ? C.gold : C.white;
            return (
              <span
                key={i}
                style={{
                  display: "inline-block",
                  opacity: op,
                  transform: `scale(${sc})`,
                  color: base,
                  filter: `brightness(${lit})`,
                  textShadow: "0 3px 14px rgba(0,0,0,0.85)",
                  whiteSpace: "nowrap",
                }}
              >
                {w.text}
              </span>
            );
          })}
      </div>
    </AbsoluteFill>
  );
};
