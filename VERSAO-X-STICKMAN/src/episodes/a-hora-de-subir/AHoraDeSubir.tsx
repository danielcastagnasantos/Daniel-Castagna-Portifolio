// "A hora de subir" — episódio 3D no universo da Versão X.
import React, { useLayoutEffect, useRef, useState } from "react";
import { AbsoluteFill, Audio, continueRender, delayRender, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import * as THREE from "three";
import { Captions } from "../bastidor-metodo-vira/Captions";
import { C, FONT, useFonts } from "../bastidor-metodo-vira/ui";
import { Show, loadAssets } from "./show";
import { LEGENDA } from "./timing";

const Palco: React.FC<{ t: number }> = ({ t }) => {
  const ref = useRef<HTMLCanvasElement>(null);
  const [show, setShow] = useState<Show | null>(null);
  const [handle] = useState(() => delayRender("carregando cena 3D", { timeoutInMilliseconds: 120000 }));
  useLayoutEffect(() => {
    let r: THREE.WebGLRenderer | undefined;
    void loadAssets((p) => staticFile(p)).then((a) => {
      r = new THREE.WebGLRenderer({ canvas: ref.current!, preserveDrawingBuffer: true });
      r.setSize(1080, 1920, false);
      setShow(new Show(r, 1080, 1920, a));
    });
    return () => r?.dispose();
  }, []);
  useLayoutEffect(() => {
    if (!show) return;
    show.frame(t);
    continueRender(handle);
  }, [show, t, handle]);
  return <canvas ref={ref} style={{ position: "absolute", width: 1080, height: 1920 }} />;
};

const Selo: React.FC = () => (
  <div style={{ position: "absolute", top: 128, left: 0, right: 0, display: "flex", justifyContent: "center" }}>
    <div style={{ display: "flex", alignItems: "center", gap: 12, padding: "10px 22px", borderRadius: 999, background: "rgba(5,5,5,0.72)", border: "1.5px solid rgba(255,190,61,0.35)", fontFamily: FONT.ui, fontWeight: 800, fontSize: 24, letterSpacing: 4, color: C.white }}>
      <span style={{ width: 11, height: 11, borderRadius: 11, background: C.gold, boxShadow: `0 0 12px ${C.gold}` }} />
      VERSÃO X
    </div>
  </div>
);

export const AHoraDeSubir: React.FC<{ from?: number; mudo?: boolean; capa?: boolean }> = ({ from = 0, mudo = false, capa = false }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps + from;
  useFonts();
  return (
    <AbsoluteFill style={{ background: C.bg }}>
      <Palco t={t} />
      <Selo />
      {capa ? null : <Captions t={t} lines={LEGENDA} />}
      {mudo || capa ? null : <Audio src={staticFile("subir/mix.wav")} startFrom={Math.round(from * fps)} />}
    </AbsoluteFill>
  );
};
