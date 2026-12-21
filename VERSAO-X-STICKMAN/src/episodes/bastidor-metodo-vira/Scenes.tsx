// As seis cenas do bastidor. Cada cena recebe o tempo global t (s).
import React from "react";
import { Img, staticFile } from "remotion";
import { clamp, ease, lerp } from "../../engine/math";
import { EP, S, wend, wt } from "./timing";
import { Badge, C, EpisodeAt, FONT, prog, snap, win } from "./ui";

const abs = (s: React.CSSProperties): React.CSSProperties => ({ position: "absolute", ...s });

// ============================================================ 1. GANCHO ===
export const SceneHook: React.FC<{ t: number }> = ({ t }) => {
  if (t >= S.roteiro + 0.05) return null;
  const frozen = t >= S.freeze;
  const epT = EP.hookStart + Math.min(t, S.freeze);
  const f = prog(t, S.freeze, S.freeze + 0.35, ease.outCubic);
  const scale = lerp(1, 0.8, f);
  const exit = prog(t, S.roteiro - 0.3, S.roteiro, ease.inCubic);
  const flash = frozen ? Math.exp(-14 * (t - S.freeze)) : 0;
  return (
    <div style={abs({ inset: 0 })}>
      <div
        style={abs({
          inset: 0,
          transform: `translateY(${-180 * f - 900 * exit}px) scale(${scale})`,
          borderRadius: 40 * f,
          overflow: "hidden",
          border: f > 0 ? `${4 * f}px solid ${C.gray}` : undefined,
          boxShadow: `0 30px 90px rgba(0,0,0,${0.8 * f})`,
          opacity: 1 - exit * 0.6,
          filter: exit > 0 ? `blur(${exit * 10}px)` : undefined,
        })}
      >
        <EpisodeAt time={epT} filter={frozen ? `grayscale(${f}) brightness(${1 - 0.35 * f})` : undefined} />
        {frozen ? (
          <div style={abs({ inset: 0, display: "flex", alignItems: "center", justifyContent: "center" })}>
            <div style={{ display: "flex", gap: 34, opacity: f, transform: `scale(${0.6 + 0.4 * snap(t, S.freeze, 18)})` }}>
              <div style={{ width: 46, height: 170, borderRadius: 10, background: C.white }} />
              <div style={{ width: 46, height: 170, borderRadius: 10, background: C.white }} />
            </div>
          </div>
        ) : null}
        <div style={abs({ inset: 0, background: "#fff", opacity: flash * 0.5 })} />
      </div>
    </div>
  );
};

// =========================================================== 2. ROTEIRO ===
const THEME = "transforme as críticas";
const SCRIPT: [string, string][] = [
  ["00:00", "DESISTA é arremessado — vira o 1º degrau"],
  ["00:02", "PERDEDOR e FRACO viram escada dourada"],
  ["00:07", "ataque em massa: herói soterrado"],
  ["00:12", "críticos comemoram"],
  ["00:15", "luz dourada escapa das frestas"],
  ["00:17", "explosão no drop"],
  ["00:18", "escada perfeita, subida acrobática"],
  ["00:28", "câmera desce a torre"],
  ["00:31", "final cômico — corte seco"],
];
const PIPE = ["ROTEIRO", "CENAS", "TRILHA", "RENDER"];

export const SceneRoteiro: React.FC<{ t: number }> = ({ t }) => {
  if (t < S.roteiro - 0.1 || t > S.montagem + 0.1) return null;
  const enter = snap(t, S.roteiro - 0.05, 13, 0.55);
  const exit = prog(t, S.montagem - 0.32, S.montagem, ease.inCubic);
  // digitação do tema
  const typeA = S.roteiro + 0.25;
  const typed = Math.floor(clamp((t - typeA) / 0.6) * THEME.length);
  // geração em fluxo (IA)
  const genA = typeA + 0.75;
  const genB = wend(15) + 0.05; // "...com IA."
  const lineP = (i: number) => clamp(((t - genA) / (genB - genA)) * SCRIPT.length - i);
  const done = t > genB + 0.05;
  const temaHi = win(t, wt(17) - 0.05, wend(19) + 0.5, 0.12, 0.3);
  const pipeOn = (i: number) => prog(t, wt(20) + i * 0.27, wt(20) + i * 0.27 + 0.18);
  const dots = ".".repeat(1 + (Math.floor(t * 6) % 3));
  return (
    <div
      style={abs({
        left: 70,
        top: 250,
        width: 940,
        height: 1060,
        transform: `translateY(${(1 - enter) * 260}px) translateX(${-1100 * exit}px) rotate(${-4 * exit}deg)`,
        opacity: clamp(enter * 1.5),
        borderRadius: 30,
        background: C.panel,
        border: `2px solid ${C.gray}`,
        boxShadow: "0 40px 120px rgba(0,0,0,0.85)",
        overflow: "hidden",
      })}
    >
      {/* barra de título */}
      <div
        style={{
          height: 76,
          display: "flex",
          alignItems: "center",
          padding: "0 28px",
          gap: 14,
          borderBottom: `2px solid ${C.gray}`,
          background: C.panel2,
        }}
      >
        {[0, 1, 2].map((i) => (
          <div key={i} style={{ width: 18, height: 18, borderRadius: 9, background: "#2c2c2c" }} />
        ))}
        <div style={{ marginLeft: 18, fontFamily: FONT.mono, fontSize: 26, color: C.dim }}>roteiro.md</div>
        <div style={{ flex: 1 }} />
        <div
          style={{
            fontFamily: FONT.ui,
            fontWeight: 800,
            fontSize: 22,
            letterSpacing: 2,
            padding: "6px 14px",
            borderRadius: 10,
            color: done ? "#141005" : C.gold,
            background: done ? C.gold : "transparent",
            border: `2px solid ${C.gold}`,
          }}
        >
          {done ? "✓ ROTEIRO PRONTO" : t > genA ? `IA GERANDO${dots}` : "IA"}
        </div>
      </div>
      {/* conteúdo */}
      <div style={{ padding: "34px 40px", fontFamily: FONT.mono, fontSize: 29, lineHeight: 1.55 }}>
        <div
          style={{
            color: C.white,
            padding: "6px 12px",
            margin: "0 -12px 18px",
            borderRadius: 10,
            background: `rgba(255,190,61,${0.16 * temaHi})`,
            boxShadow: temaHi > 0 ? `inset 0 0 0 2px rgba(255,190,61,${temaHi})` : undefined,
          }}
        >
          <span style={{ color: C.gold }}>tema:</span> {THEME.slice(0, typed)}
          <span style={{ opacity: typed < THEME.length && Math.floor(t * 4) % 2 === 0 ? 1 : 0, color: C.gold }}>▌</span>
        </div>
        <div style={{ color: C.dim, marginBottom: 10, opacity: prog(t, genA - 0.1, genA + 0.1) }}>
          # roteiro · 33 s · 1080×1920 · 60 fps
        </div>
        {SCRIPT.map(([tc, txt], i) => {
          const p = lineP(i);
          if (p <= 0) return null;
          const shown = txt.slice(0, Math.ceil(txt.length * clamp(p * 1.4)));
          return (
            <div key={i} style={{ display: "flex", gap: 22, opacity: clamp(p * 4), transform: `translateX(${(1 - clamp(p * 3)) * 30}px)` }}>
              <span style={{ color: C.gold }}>{tc}</span>
              <span style={{ color: "#d6d6d6" }}>{shown}</span>
            </div>
          );
        })}
      </div>
      {/* esteira do sistema */}
      <div
        style={abs({
          left: 40,
          right: 40,
          bottom: 40,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          opacity: prog(t, wt(20) - 0.3, wt(20)),
        })}
      >
        {PIPE.map((p, i) => {
          const on = pipeOn(i);
          return (
            <React.Fragment key={p}>
              <div
                style={{
                  fontFamily: FONT.ui,
                  fontWeight: 800,
                  fontSize: 26,
                  letterSpacing: 2,
                  padding: "16px 18px",
                  borderRadius: 14,
                  border: `2px solid ${on > 0.5 ? C.gold : C.gray}`,
                  color: on > 0.5 ? "#141005" : C.dim,
                  background: on > 0.5 ? C.gold : "transparent",
                  transform: `scale(${1 + 0.12 * Math.sin(Math.PI * on)})`,
                  boxShadow: on > 0.5 ? `0 0 24px rgba(255,190,61,0.5)` : undefined,
                }}
              >
                {p}
              </div>
              {i < PIPE.length - 1 ? (
                <div style={{ flex: 1, height: 3, margin: "0 10px", background: C.gray, position: "relative" }}>
                  <div style={abs({ left: 0, top: 0, bottom: 0, width: `${100 * pipeOn(i + 1)}%`, background: C.gold })} />
                </div>
              ) : null}
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );
};

// ========================================================== 3. MONTAGEM ===
const CLIPS = [0, 1.15, 2.05, 3.3, 4.35, 5.6, 6.9]; // fronteiras das cenas (s da timeline)
const SUBS = ["DESISTA", "PERDEDOR", "FRACO", "NINGUÉM", "FRACASSO", "MALUCO"];
const TL = { x: 210, w: 790, span: 8 }; // área útil da timeline, 8 s visíveis

export const SceneMontagem: React.FC<{ t: number }> = ({ t }) => {
  if (t < S.montagem - 0.1 || t > S.material + 0.1) return null;
  const enter = snap(t, S.montagem - 0.05, 12, 0.6);
  const exit = prog(t, S.material - 0.35, S.material, ease.inCubic);
  const local = t - S.montagem;
  const sx = (s: number) => TL.x + (s / TL.span) * TL.w;
  const tLeg = wt(28);
  const tCut = wt(29);
  const tRit = wt(30);
  const tPad = wt(31);
  const renderA = wend(32) + 0.15;
  const renderP = prog(t, renderA, renderA + 1.6, ease.inOutQuad);
  const cut = snap(t, tCut, 20, 0.5);
  const beat = (t - tRit) > 0 ? Math.max(0, 1 - ((t - tRit) % 0.5) / 0.25) * clamp((t - tRit) / 0.1) : 0;
  const head = local % TL.span;
  const rows = [
    { y: 70, label: "VÍDEO" },
    { y: 160, label: "LEGENDA" },
    { y: 250, label: "SFX" },
    { y: 330, label: "TRILHA" },
  ];
  return (
    <div
      style={abs({
        inset: 0,
        transform: `translateY(${(1 - enter) * 300}px) scale(${1 - 0.25 * exit})`,
        opacity: clamp(enter * 1.5) * (1 - exit),
        filter: exit > 0 ? `blur(${exit * 8}px)` : undefined,
      })}
    >
      {/* monitor de preview: o episódio de verdade */}
      <div
        style={abs({
          left: 540 - 205,
          top: 220,
          width: 410,
          height: 729,
          borderRadius: 22,
          overflow: "hidden",
          border: `3px solid ${C.gray}`,
          boxShadow: "0 30px 90px rgba(0,0,0,0.8)",
        })}
      >
        <EpisodeAt time={EP.montagemStart + local} />
      </div>
      <div
        style={abs({
          left: 0,
          right: 0,
          top: 954,
          textAlign: "center",
          fontFamily: FONT.mono,
          fontSize: 20,
          color: C.dim,
          letterSpacing: 2,
        })}
      >
        PREVIEW · 1080×1920 · 60 FPS
      </div>
      {/* painel da timeline */}
      <div
        style={abs({
          left: 40,
          top: 985,
          width: 1000,
          height: 400,
          borderRadius: 24,
          background: C.panel,
          border: `2px solid ${C.gray}`,
          overflow: "hidden",
        })}
      >
        {/* régua + grade de batidas */}
        {Array.from({ length: 17 }, (_, i) => {
          const x = sx(i * 0.5) - 40;
          const strong = i % 2 === 0;
          return (
            <div key={i}>
              <div style={abs({ left: x, top: 0, width: 2, height: strong ? 26 : 14, background: C.gray })} />
              {strong ? (
                <div style={abs({ left: x + 6, top: 2, fontFamily: FONT.mono, fontSize: 18, color: C.dim })}>{`0:0${i / 2}`}</div>
              ) : null}
              <div
                style={abs({
                  left: x,
                  top: 40,
                  width: 2,
                  bottom: 0,
                  background: `rgba(255,190,61,${0.55 * beat})`,
                })}
              />
            </div>
          );
        })}
        {rows.map((r) => (
          <div
            key={r.label}
            style={abs({
              left: 0,
              top: r.y,
              width: 150,
              height: 70,
              display: "flex",
              alignItems: "center",
              paddingLeft: 20,
              fontFamily: FONT.ui,
              fontWeight: 800,
              fontSize: 20,
              letterSpacing: 2,
              color: C.dim,
            })}
          >
            {r.label}
          </div>
        ))}
        {/* clipes de vídeo entram e encaixam */}
        {CLIPS.slice(0, -1).map((a, i) => {
          const b = CLIPS[i + 1];
          const tin = S.montagem + 0.15 + i * 0.13;
          const s = snap(t, tin, 14, 0.5);
          const split = i === 2 ? cut : 0;
          // "ritmo": bordas alinham na grade de batida
          const qa = Math.round(a * 2) / 2;
          const qb = Math.round(b * 2) / 2;
          const al = prog(t, tRit, tRit + 0.4);
          const A = lerp(a, qa, al);
          const B = lerp(b, qb, al);
          const x0 = sx(A) - 40;
          const w = sx(B) - sx(A) - 4;
          const pieces = split > 0 ? [[0, 0.5 - 0.02 * split], [0.5 + 0.02 * split, 1]] : [[0, 1]];
          return pieces.map(([u0, u1], j) => (
            <div
              key={`${i}-${j}`}
              style={abs({
                left: x0 + w * u0 + (1 - s) * 900,
                top: 78,
                width: w * (u1 - u0),
                height: 58,
                borderRadius: 10,
                background: `linear-gradient(180deg, #2a2a2a, #1a1a1a)`,
                borderTop: `4px solid ${C.gold}`,
                opacity: clamp(s * 2),
                overflow: "hidden",
                fontFamily: FONT.mono,
                fontSize: 18,
                color: C.dim,
                padding: "6px 10px",
                whiteSpace: "nowrap",
              })}
            >
              {j === 0 ? `cena ${i + 1}` : ""}
            </div>
          ));
        })}
        {/* lâmina do corte */}
        {t > tCut - 0.05 && t < tCut + 0.5 ? (
          <div
            style={abs({
              left: sx((CLIPS[2] + CLIPS[3]) / 2) - 42,
              top: 50,
              width: 4,
              height: 110,
              background: C.white,
              boxShadow: `0 0 20px ${C.white}`,
              opacity: 1 - prog(t, tCut + 0.2, tCut + 0.5),
            })}
          />
        ) : null}
        {/* legendas */}
        {SUBS.map((s, i) => {
          const p = snap(t, tLeg + i * 0.09, 16, 0.5);
          const a = CLIPS[i];
          return (
            <div
              key={s}
              style={abs({
                left: sx(a) - 40 + 4,
                top: 172,
                height: 46,
                padding: "8px 10px 0",
                borderRadius: 8,
                background: "#f5f5f5",
                color: "#111",
                fontFamily: FONT.display,
                fontSize: 26,
                lineHeight: 1,
                transform: `scale(${p})`,
                transformOrigin: "left center",
                opacity: clamp(p * 2),
              })}
            >
              {s}
            </div>
          );
        })}
        {/* efeitos sonoros: marcadores nos impactos */}
        {[0.6, 0.88, 1.39, 2.71, 3.02, 3.47, 4.77, 6.05, 6.47].map((s, i) => {
          const p = snap(t, S.montagem + 0.6 + i * 0.07, 18, 0.5);
          return (
            <div
              key={i}
              style={abs({
                left: sx(s) - 40 - 9,
                top: 268,
                width: 18,
                height: 18,
                background: C.goldGlow,
                transform: `rotate(45deg) scale(${p})`,
                opacity: clamp(p * 2),
              })}
            />
          );
        })}
        {/* trilha: forma de onda */}
        <svg style={abs({ left: TL.x - 40, top: 340, width: TL.w, height: 50 })} viewBox={`0 0 ${TL.w} 50`}>
          {Array.from({ length: 100 }, (_, i) => {
            const x = (i / 100) * TL.w;
            const kick = i % 6 === 0 ? 1 : 0.35 + 0.3 * Math.abs(Math.sin(i * 1.7));
            const h = 6 + 38 * kick * prog(t, S.montagem + 0.4 + i * 0.006, S.montagem + 0.7 + i * 0.006);
            return <rect key={i} x={x} y={25 - h / 2} width={4} height={h} rx={2} fill={i % 6 === 0 ? C.gold : "#5a5a5a"} />;
          })}
        </svg>
        {/* cursor de reprodução */}
        <div style={abs({ left: sx(head) - 41, top: 30, width: 3, bottom: 0, background: C.white })} />
        <div
          style={abs({
            left: sx(head) - 52,
            top: 22,
            width: 0,
            height: 0,
            borderLeft: "12px solid transparent",
            borderRight: "12px solid transparent",
            borderTop: `16px solid ${C.white}`,
          })}
        />
      </div>
      {/* render: barra sobre o rodapé do monitor */}
      <div
        style={abs({
          left: 540 - 205 + 3,
          top: 220 + 729 - 110,
          width: 404,
          height: 107,
          padding: "18px 26px 0",
          borderRadius: "0 0 20px 20px",
          background: "linear-gradient(180deg, rgba(5,5,5,0) 0%, rgba(5,5,5,0.92) 35%)",
          opacity: renderP > 0 ? win(t, renderA, S.material, 0.15, 0.3) : 0,
        })}
      >
        <div
          style={{
            fontFamily: FONT.ui,
            fontWeight: 800,
            fontSize: 20,
            letterSpacing: 2,
            color: renderP >= 1 ? C.gold : C.white,
            textAlign: "center",
            margin: "16px 0 10px",
          }}
        >
          {renderP >= 1 ? "✓ PRONTO PARA PUBLICAR" : `RENDERIZANDO ${Math.round(renderP * 100)}%`}
        </div>
        <div style={{ height: 10, borderRadius: 5, background: C.gray, overflow: "hidden" }}>
          <div style={{ width: `${renderP * 100}%`, height: "100%", background: C.gold, boxShadow: `0 0 14px ${C.gold}` }} />
        </div>
      </div>
      {t > tPad ? (
        <div
          style={abs({
            left: 760,
            top: 940,
            padding: "8px 16px",
            borderRadius: 12,
            background: C.gold,
            color: "#141005",
            fontFamily: FONT.ui,
            fontWeight: 800,
            fontSize: 22,
            letterSpacing: 2,
            transform: `scale(${snap(t, tPad, 16, 0.45)})`,
          })}
        >
          ✓ PADRÃO
        </div>
      ) : null}
    </div>
  );
};

// ========================================================== 4. MATERIAL ===
const COVER_W = 700;
const COVER_H = Math.round((COVER_W * 1600) / 1095);

export const CoverImg: React.FC<{ w: number; glow?: number }> = ({ w, glow = 1 }) => (
  <Img
    src={staticFile("bastidor/capa-metodo-vira.jpg")}
    style={{
      width: w,
      height: (w * 1600) / 1095,
      display: "block",
      borderRadius: 14,
      boxShadow: `0 40px 120px rgba(0,0,0,0.9), 0 0 ${80 * glow}px rgba(255,190,61,${0.28 * glow})`,
    }}
  />
);

export const SceneMaterial: React.FC<{ t: number }> = ({ t }) => {
  if (t < S.material - 0.1 || t > S.paginas + 0.4) return null;
  const enter = snap(t, S.material - 0.05, 11, 0.6);
  const local = t - S.material;
  const gather = prog(t, wt(33), S.capaIn, ease.inOutCubic); // "eu juntei esse processo inteiro"
  const cin = snap(t, S.capaIn, 10, 0.55);
  const exit = prog(t, S.paginas - 0.35, S.paginas + 0.05, ease.inCubic);
  const phoneO = 1 - prog(t, S.capaIn - 0.1, S.capaIn + 0.35);
  const burst = t > S.capaIn ? Math.exp(-6 * (t - S.capaIn)) : 0;
  // mini-cartões do processo convergindo
  const cards = [
    { label: "ROTEIRO", x: -330, y: -260 },
    { label: "MONTAGEM", x: 330, y: -120 },
    { label: "TRILHA", x: -300, y: 260 },
    { label: "RENDER", x: 320, y: 330 },
  ];
  return (
    <div style={abs({ inset: 0, opacity: 1 - exit, transform: `translateY(${-700 * exit}px)` })}>
      {/* celular com o episódio pronto */}
      <div
        style={abs({
          left: 540 - 250,
          top: 300,
          width: 500,
          height: 960,
          borderRadius: 64,
          background: "#000",
          border: `10px solid #1c1c1c`,
          boxShadow: `0 0 0 3px ${C.gray}, 0 40px 120px rgba(0,0,0,0.9)`,
          overflow: "hidden",
          transform: `translateY(${(1 - enter) * 500}px) scale(${lerp(1, 0.82, gather)})`,
          opacity: phoneO,
        })}
      >
        <EpisodeAt time={EP.phoneStart + local} />
      </div>
      {cards.map((c, i) => {
        const a = snap(t, S.material + 0.25 + i * 0.1, 12, 0.6);
        const g = gather;
        return (
          <div
            key={c.label}
            style={abs({
              left: 540 - 130,
              top: 780 - 50,
              width: 260,
              height: 100,
              borderRadius: 18,
              border: `2px solid ${C.gold}`,
              background: "rgba(12,12,12,0.95)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontFamily: FONT.ui,
              fontWeight: 800,
              fontSize: 30,
              letterSpacing: 3,
              color: C.gold,
              transform: `translate(${c.x * (1 - g)}px, ${c.y * (1 - g)}px) scale(${a * (1 - 0.6 * g)})`,
              opacity: a * (1 - prog(t, S.capaIn - 0.08, S.capaIn + 0.05)),
            })}
          >
            {c.label}
          </div>
        );
      })}
      {/* capa oficial */}
      <div
        style={abs({
          left: 540 - COVER_W / 2,
          top: 210,
          transform: `scale(${(0.3 + 0.7 * cin) * (1 + 0.04 * prog(t, S.capaIn, S.paginas, ease.linear))}) rotate(${(1 - cin) * -6}deg)`,
          opacity: clamp(cin * 3),
        })}
      >
        <CoverImg w={COVER_W} />
      </div>
      <div
        style={abs({
          left: 540 - 600,
          top: 780 - 600,
          width: 1200,
          height: 1200,
          borderRadius: 600,
          background: "radial-gradient(circle, rgba(255,218,131,0.9) 0%, rgba(255,190,61,0.35) 25%, rgba(255,190,61,0) 60%)",
          opacity: burst,
          mixBlendMode: "screen",
        })}
      />
    </div>
  );
};
export const COVER_SIZE = { w: COVER_W, h: COVER_H };

// =========================================================== 5. PÁGINAS ===
const PAGE_W = 760;
const PAGE_H = Math.round((PAGE_W * 1425) / 975);
const PAGES = ["bastidor/pagina-1-01.png", "bastidor/pagina-3-03.png", "bastidor/pagina-14-14.png", "bastidor/pagina-36-36.png"];

const Page: React.FC<{ src: string; w: number }> = ({ src, w }) => (
  <Img
    src={staticFile(src)}
    style={{
      width: w,
      height: (w * 1425) / 975,
      display: "block",
      borderRadius: 10,
      boxShadow: "0 30px 90px rgba(0,0,0,0.85)",
    }}
  />
);

export const ScenePaginas: React.FC<{ t: number }> = ({ t }) => {
  if (t < S.paginas - 0.4 || t > S.oferta + 0.1) return null;
  const tPag = wt(43);
  const tMod = wt(45);
  const tPr = wt(47);
  const t14 = wt(50) + 0.1;
  const tPlano = wt(54);
  const tFan = wt(58);
  const exit = prog(t, S.oferta - 0.35, S.oferta, ease.inCubic);
  const enter = snap(t, S.paginas - 0.25, 11, 0.6);
  // ordem de chegada (virando como folhas)
  const arrivals = [S.paginas - 0.25, tMod - 0.12, t14 - 0.12, tPlano - 0.12];
  const fan = prog(t, tFan, tFan + 0.55, ease.inOutCubic);
  const top = 220;
  const fanPos = [
    { x: -255, y: -300, r: -5 },
    { x: 255, y: -300, r: 4 },
    { x: -255, y: 270, r: 3 },
    { x: 255, y: 270, r: -4 },
  ];
  const fanScale = 0.5;
  return (
    <div style={abs({ inset: 0, opacity: 1 - exit, transform: `scale(${1 - 0.2 * exit})` })}>
      {/* bordas da pilha (volume do material) */}
      {Array.from({ length: 7 }, (_, i) => (
        <div
          key={i}
          style={abs({
            left: 540 - PAGE_W / 2 + (7 - i) * 7,
            top: top + (7 - i) * 9,
            width: PAGE_W,
            height: PAGE_H,
            borderRadius: 10,
            background: i % 2 ? "#dcdcd6" : "#eeeee8",
            opacity: (1 - fan) * clamp(enter * 2),
            transform: `translateY(${(1 - enter) * 600}px)`,
          })}
        />
      ))}
      {PAGES.map((src, i) => {
        const a = arrivals[i];
        if (t < a) return null;
        const flip = i === 0 ? enter : prog(t, a, a + 0.32, ease.outCubic);
        const fp = fanPos[i];
        const sc = lerp(1, fanScale, fan);
        return (
          <div
            key={src}
            style={abs({
              left: 540 - PAGE_W / 2,
              top,
              width: PAGE_W,
              height: PAGE_H,
              transform: `translate(${fp.x * fan}px, ${fp.y * fan}px) scale(${sc}) rotate(${fp.r * fan}deg) translateY(${i === 0 ? (1 - enter) * 600 : 0}px)`,
            })}
          >
            <div
              style={{
                transformOrigin: "left center",
                transform: `perspective(2400px) rotateY(${(1 - flip) * -95}deg)`,
                opacity: clamp(flip * 4),
                filter: `brightness(${0.55 + 0.45 * flip})`,
              }}
            >
              <Page src={src} w={PAGE_W} />
            </div>
          </div>
        );
      })}
      {/* destaque na linha do módulo e na biblioteca de prompts (contorno, sem alterar a página) */}
      {[
        { a: tMod + 0.35, b: tPr, y: 540 / 1425, h: 72 / 1425 },
        { a: tPr + 0.05, b: t14 - 0.12, y: 1095 / 1425, h: 34 / 1425 },
      ].map((h, i) =>
        t > h.a && t < h.b + 0.15 && fan === 0 ? (
          <div
            key={i}
            style={abs({
              left: 540 - PAGE_W / 2 + 0.05 * PAGE_W,
              top: top + h.y * PAGE_H - 4,
              width: PAGE_W * 0.9,
              height: h.h * PAGE_H + 8,
              borderRadius: 12,
              border: `4px solid ${C.gold}`,
              boxShadow: `0 0 24px rgba(255,190,61,0.6)`,
              opacity: win(t, h.a, h.b + 0.15, 0.12, 0.15),
              transform: `scale(${0.96 + 0.04 * snap(t, h.a, 16, 0.5)})`,
            })}
          />
        ) : null,
      )}
      {/* números do material (da capa e do sumário) */}
      <Badge text="40 PÁGINAS" p={snap(t, tPag, 15, 0.5) * (1 - prog(t, tMod - 0.1, tMod + 0.05))} style={{ right: 70, top: 210 }} />
      <Badge text="9 MÓDULOS" p={snap(t, tMod, 15, 0.5) * (1 - prog(t, tPr - 0.1, tPr + 0.05))} style={{ right: 70, top: 210 }} />
      <Badge text="23 PROMPTS" p={snap(t, tPr, 15, 0.5) * (1 - prog(t, t14 - 0.1, t14 + 0.05))} style={{ right: 70, top: 210 }} />
      <Badge
        text="MÓDULO 04 · CLAUDE CODE + REMOTION"
        p={snap(t, t14 + 0.1, 15, 0.5) * (1 - prog(t, tPlano - 0.1, tPlano + 0.05))}
        style={{ left: 60, top: 210, fontSize: 40, padding: "14px 22px 10px" }}
        dark
      />
      <Badge text="PLANO DE 30 DIAS" p={snap(t, tPlano, 15, 0.5) * (1 - prog(t, tFan - 0.1, tFan + 0.1))} style={{ right: 70, top: 210 }} />
      <Badge
        text="SEM APARECER"
        p={snap(t, wt(64), 14, 0.5)}
        style={{ left: 540 - 205, top: 760, fontSize: 72 }}
      />
    </div>
  );
};

// ============================================================ 6. OFERTA ===
export const SceneOferta: React.FC<{ t: number }> = ({ t }) => {
  if (t < S.oferta - 0.1) return null;
  const enter = snap(t, S.oferta - 0.05, 10, 0.6);
  const tPrice = wt(67);
  const tLink = wt(73);
  const price = snap(t, tPrice, 14, 0.42);
  const link = snap(t, tLink, 14, 0.5);
  const w = 540;
  const pulse = 0.5 + 0.5 * Math.sin((t - tPrice) * 4);
  const endHit = t > wend(86) ? Math.exp(-5 * (t - wend(86))) : 0;
  return (
    <div style={abs({ inset: 0 })}>
      <div
        style={abs({
          left: 540 - w / 2,
          top: 215,
          transform: `translateY(${(1 - enter) * -500}px) scale(${0.6 + 0.4 * enter + 0.03 * endHit})`,
          opacity: clamp(enter * 2),
        })}
      >
        <CoverImg w={w} glow={1 + 0.6 * endHit} />
      </div>
      <div
        style={abs({
          left: 0,
          right: 0,
          top: 985,
          textAlign: "center",
          transform: `scale(${price})`,
          opacity: clamp(price * 3),
        })}
      >
        <div
          style={{
            fontFamily: FONT.display,
            fontSize: 190,
            lineHeight: 1,
            color: C.gold,
            textShadow: `0 0 ${40 + 30 * pulse}px rgba(255,190,61,0.55), 0 8px 0 #000`,
          }}
        >
          R$ 27
        </div>
        <div style={{ fontFamily: FONT.ui, fontWeight: 800, fontSize: 38, letterSpacing: 8, color: C.white, marginTop: 6 }}>
          NO LANÇAMENTO
        </div>
      </div>
      <div
        style={abs({
          left: 0,
          right: 0,
          top: 1280,
          display: "flex",
          justifyContent: "center",
          transform: `scale(${link})`,
          opacity: clamp(link * 3),
        })}
      >
        <div
          style={{
            padding: "16px 40px",
            borderRadius: 999,
            border: `3px solid ${C.white}`,
            background: "rgba(10,10,10,0.9)",
            fontFamily: FONT.ui,
            fontWeight: 800,
            fontSize: 40,
            letterSpacing: 6,
            color: C.white,
          }}
        >
          LINK NA BIO
        </div>
      </div>
    </div>
  );
};
