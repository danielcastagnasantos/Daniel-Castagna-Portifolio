import React from "react";
import { AbsoluteFill, Easing, interpolate, OffthreadVideo, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { C, f, GROUND_Y, T } from "../theme";
import { StickFigure, walk } from "../components/StickFigure";
import { CameraOff } from "../components/Icons";
import { DottedLine } from "../components/Background";
import { Shockwave } from "../components/FX";

const CUT = f(T.ep11Cut);
const PHONE = { cx: 655, cy: 640, sw: 396, sh: 704 };

/**
 * CENA 01 + CENA 02 num único plano contínuo:
 * o EP11 roda em tela cheia até o fim da pergunta e, sem corte,
 * a câmera recua até o episódio ficar dentro de um smartphone desenhado.
 * O vídeo continua rodando dentro do celular.
 */
export const S1S2: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = interpolate(frame, [CUT, CUT + 54], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.65, 0, 0.25, 1),
  });
  // retângulo do vídeo: tela cheia -> tela do celular
  const w = interpolate(p, [0, 1], [1080, PHONE.sw]);
  const h = interpolate(p, [0, 1], [1920, PHONE.sh]);
  const cx = interpolate(p, [0, 1], [540, PHONE.cx]);
  const cy = interpolate(p, [0, 1], [960, PHONE.cy]);
  const s = w / PHONE.sw; // escala relativa ao celular final
  const radius = interpolate(p, [0, 0.25, 1], [0, 18, 34]);
  const phoneOp = interpolate(p, [0.05, 0.55], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  // leve recuo contínuo depois do zoom out (câmera respirando)
  const drift = interpolate(frame, [CUT + 54, f(T.scenes.s2[1])], [1, 0.975], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  // personagem entra pela esquerda
  const wk = walk(frame, f(5.85), f(6.95), -150, 300, 140);
  const pointAmt = interpolate(frame, [f(6.98), f(7.16)], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.back(1.6)),
  });
  const shoulder = { x: wk.x, y: GROUND_Y - 226 };
  const angle = (Math.atan2(PHONE.cy - shoulder.y, PHONE.cx - 140 - shoulder.x) * 180) / Math.PI;

  // ícone de câmera riscada
  const iconF = f(T.marks.cameraOff);
  const pop = spring({ frame: frame - iconF, fps, config: { damping: 11, stiffness: 170, mass: 0.7 } });
  const slash = interpolate(frame, [iconF + 6, iconF + 16], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.cubic) });
  const groundOp = interpolate(frame, [f(5.5), f(5.9)], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  const bezX = 14 * s;
  const bezY = 28 * s;

  return (
    <AbsoluteFill style={{ transform: `scale(${drift})`, transformOrigin: "540px 760px" }}>
      {/* chão pontilhado */}
      <div style={{ opacity: groundOp }}>
        <DottedLine y={GROUND_Y} opacity={0.32} />
      </div>
      {/* brilho atrás do celular */}
      <div
        style={{
          position: "absolute",
          left: cx - 420,
          top: cy - 520,
          width: 840,
          height: 1040,
          background: "radial-gradient(ellipse at center, rgba(209,181,125,0.10) 0%, rgba(0,0,0,0) 60%)",
          opacity: phoneOp,
        }}
      />
      {/* corpo do celular (contorno branco) */}
      <div
        style={{
          position: "absolute",
          left: cx - w / 2 - bezX,
          top: cy - h / 2 - bezY,
          width: w + bezX * 2,
          height: h + bezY * 2,
          borderRadius: radius + 16 * s,
          border: `${Math.max(2, 5 * Math.min(s, 1.6))}px solid ${C.white}`,
          background: "#0b0b0b",
          opacity: phoneOp,
          boxShadow: `0 0 ${40}px rgba(255,255,255,0.12), 0 30px 80px rgba(0,0,0,0.7)`,
        }}
      >
        {/* alto-falante */}
        <div
          style={{
            position: "absolute",
            left: "50%",
            top: 10 * s,
            width: 70 * s,
            height: 8 * s,
            marginLeft: -35 * s,
            borderRadius: 8 * s,
            background: "rgba(255,255,255,0.65)",
          }}
        />
      </div>
      {/* o episódio (continua tocando) */}
      <div
        style={{
          position: "absolute",
          left: cx - w / 2,
          top: cy - h / 2,
          width: w,
          height: h,
          borderRadius: radius,
          overflow: "hidden",
        }}
      >
        <OffthreadVideo
          src={staticFile("vira/EP11_celular.mp4")}
          muted
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
        />
        {/* reflexo no vidro */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "linear-gradient(115deg, rgba(255,255,255,0.10) 0%, rgba(255,255,255,0) 38%)",
            opacity: phoneOp,
          }}
        />
      </div>

      {/* personagem */}
      {frame >= f(5.8) && (
        <StickFigure
          x={wk.x}
          y={GROUND_Y}
          phase={wk.phase}
          walking={wk.walking}
          arm={pointAmt > 0 ? { kind: "point", angle, amount: pointAmt } : { kind: "swing" }}
        />
      )}

      {/* câmera riscada */}
      {frame >= iconF && (
        <div
          style={{
            position: "absolute",
            left: 205,
            top: 560,
            width: 190,
            height: 190,
            transform: `scale(${pop})`,
            filter: `drop-shadow(0 0 18px rgba(198,37,57,${0.55 * slash}))`,
          }}
        >
          <div
            style={{
              position: "absolute",
              inset: -18,
              borderRadius: "50%",
              border: "2px dashed rgba(255,255,255,0.25)",
            }}
          />
          <div style={{ position: "absolute", left: 20, top: 20 }}>
            <CameraOff size={150} slash={slash} />
          </div>
        </div>
      )}
      <Shockwave cx={300} cy={655} at={iconF + 4} color="rgba(198,37,57,0.85)" maxR={240} dur={26} width={3} />
    </AbsoluteFill>
  );
};
