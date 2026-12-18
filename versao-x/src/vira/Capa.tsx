import React from "react";
import { AbsoluteFill } from "remotion";
import { C, FONT, goldText } from "./theme";
import { loadFonts } from "./fonts";
import { Background, Dust, Grain } from "./components/Background";
import { VXLogo } from "./components/VXLogo";
import { Book3D } from "./components/Book3D";
import { GoldGlow, Rings } from "./components/FX";

loadFonts();

/** Capa (thumbnail) do vídeo — conteúdo principal dentro do recorte 3:4 do perfil */
export const ViraCapa: React.FC = () => (
  <AbsoluteFill style={{ fontFamily: FONT }}>
    <Background />
    <Dust count={50} />
    <Rings cx={540} cy={1080} base={280} step={115} n={6} />
    <GoldGlow cx={540} cy={1080} r={620} intensity={1} />
    <VXLogo cx={540} cy={330} size={96} showCircle={false} />
    <div style={{ position: "absolute", top: 560, width: 1080, textAlign: "center" }}>
      <div style={{ fontWeight: 900, fontSize: 92, color: C.white, lineHeight: 1.02, letterSpacing: 1 }}>EU FIZ ESSE VÍDEO</div>
      <div style={{ fontWeight: 900, fontSize: 112, lineHeight: 1.08, letterSpacing: 1, ...goldText, filter: "drop-shadow(0 0 24px rgba(209,181,125,0.5))" }}>
        SEM APARECER
      </div>
    </div>
    <Book3D cx={540} cy={1180} width={330} rotY={24} rotX={5} sweep={0.55} />
    <div style={{ position: "absolute", top: 1490, width: 1080, textAlign: "center", color: C.gold, fontWeight: 800, fontSize: 40, letterSpacing: 12 }}>
      MÉTODO VIRA
    </div>
    <Grain opacity={0.06} />
  </AbsoluteFill>
);
