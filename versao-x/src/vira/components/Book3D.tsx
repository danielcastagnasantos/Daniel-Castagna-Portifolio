import React from "react";
import { Img, staticFile, useCurrentFrame } from "remotion";

export const COVER = "vira/capa_metodo_vira.png";
export const COVER_RATIO = 2052 / 1404; // altura / largura da capa original
export const SPINE_COLOR = "#0C1F1F"; // cor de fundo da própria capa

/**
 * E-book em 3D (CSS 3D): capa original, lombada, bloco de páginas, sombra e reflexo de luz.
 */
export const Book3D: React.FC<{
  cx: number;
  cy: number;
  width: number;
  depth?: number;
  rotY: number;
  rotX?: number;
  rotZ?: number;
  sweep?: number; // posição do reflexo de luz (-1..2)
  shadow?: number;
}> = ({ cx, cy, width, depth = 44, rotY, rotX = 4, rotZ = 0, sweep = -1, shadow = 1 }) => {
  const frame = useCurrentFrame();
  const W = width;
  const H = width * COVER_RATIO;
  const D = depth;
  const face: React.CSSProperties = { position: "absolute", backfaceVisibility: "hidden" };
  return (
    <>
      {/* sombra no chão */}
      <div
        style={{
          position: "absolute",
          left: cx - W * 0.62,
          top: cy + H / 2 - 6,
          width: W * 1.24,
          height: 70,
          borderRadius: "50%",
          background: "radial-gradient(ellipse at center, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0) 70%)",
          opacity: shadow,
          filter: "blur(6px)",
        }}
      />
      <div
        style={{
          position: "absolute",
          left: cx - W / 2,
          top: cy - H / 2,
          width: W,
          height: H,
          perspective: 2600,
          perspectiveOrigin: "50% 45%",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            transformStyle: "preserve-3d",
            transform: `rotateX(${rotX}deg) rotateY(${rotY}deg) rotateZ(${rotZ}deg)`,
          }}
        >
          {/* capa */}
          <div style={{ ...face, width: W, height: H, transform: `translateZ(${D / 2}px)`, borderRadius: "4px 10px 10px 4px", overflow: "hidden", boxShadow: "0 0 0 1px rgba(255,255,255,0.06)" }}>
            <Img src={staticFile(COVER)} style={{ width: W, height: H, display: "block" }} />
            {/* dobra da lombada */}
            <div style={{ position: "absolute", left: 0, top: 0, width: W * 0.06, height: H, background: "linear-gradient(90deg, rgba(0,0,0,0.55), rgba(255,255,255,0.08) 45%, rgba(0,0,0,0.25) 70%, rgba(0,0,0,0))" }} />
            {/* reflexo de luz */}
            <div
              style={{
                position: "absolute",
                inset: 0,
                background: `linear-gradient(105deg, rgba(255,255,255,0) ${sweep * 100 - 22}%, rgba(255,255,255,0.22) ${sweep * 100}%, rgba(255,255,255,0) ${sweep * 100 + 18}%)`,
                mixBlendMode: "screen",
              }}
            />
            <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, rgba(255,255,255,0.06), rgba(0,0,0,0.18))" }} />
          </div>
          {/* contracapa */}
          <div style={{ ...face, width: W, height: H, transform: `rotateY(180deg) translateZ(${D / 2}px)`, background: SPINE_COLOR, borderRadius: 6 }} />
          {/* lombada (esquerda) */}
          <div
            style={{
              ...face,
              width: D,
              height: H,
              left: (W - D) / 2,
              transform: `rotateY(-90deg) translateZ(${W / 2}px)`,
              background: `linear-gradient(90deg, #071312 0%, ${SPINE_COLOR} 30%, #163432 55%, ${SPINE_COLOR} 80%, #061110 100%)`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <div style={{ transform: "rotate(90deg)", whiteSpace: "nowrap", fontFamily: "Montserrat", fontWeight: 900, fontSize: D * 0.42, letterSpacing: 6, color: "#BEEBD0" }}>
              MÉTODO VIRA
            </div>
          </div>
          {/* bloco de páginas (direita) */}
          <div
            style={{
              ...face,
              width: D - 4,
              height: H - 12,
              top: 6,
              left: (W - D) / 2 + 2,
              transform: `rotateY(90deg) translateZ(${W / 2 - 6}px)`,
              background: "repeating-linear-gradient(90deg, #EFEAE0 0px, #EFEAE0 2px, #CFC8BA 3px, #EFEAE0 4px)",
            }}
          />
          {/* topo */}
          <div
            style={{
              ...face,
              width: W - 8,
              height: D - 4,
              left: 2,
              top: (H - D) / 2 + 2,
              transform: `rotateX(90deg) translateZ(${H / 2 - 4}px)`,
              background: "repeating-linear-gradient(0deg, #EFEAE0 0px, #EFEAE0 2px, #CFC8BA 3px, #EFEAE0 4px)",
            }}
          />
          {/* base */}
          <div
            style={{
              ...face,
              width: W - 8,
              height: D - 4,
              left: 2,
              top: (H - D) / 2 + 2,
              transform: `rotateX(-90deg) translateZ(${H / 2 - 4}px)`,
              background: "#BDB6A8",
            }}
          />
        </div>
      </div>
      {/* frame usado apenas para manter a referência estável */}
      <span style={{ display: "none" }}>{frame}</span>
    </>
  );
};
