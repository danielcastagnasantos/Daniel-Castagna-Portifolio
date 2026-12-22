// "Agora é a hora de subir" — abertura realista (Blender) + holograma 3D (three.js) + legenda palavra a palavra.
import React, { useLayoutEffect, useRef, useState } from "react";
import { AbsoluteFill, Audio, OffthreadVideo, continueRender, delayRender, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import * as THREE from "three";
import { clamp } from "../../engine/math";
import { CAPTIONS, OPEN_END, S } from "./timing";
import { Show, loadAssets } from "./show";

const LIME = "#c8ff2e";
const FAMILY = "Montserrat Volta";
const loadFont = async () => {
  const f = new FontFace(FAMILY, `url(${staticFile("fonts/Montserrat-800.woff2")})`, { weight: "800" });
  (document.fonts as unknown as { add(f: FontFace): void }).add(await f.load());
};

const Holo: React.FC<{ t: number }> = ({ t }) => {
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
  const on = t >= S.monday;
  useLayoutEffect(() => {
    if (!show) return;
    if (on) show.frame(t);
    continueRender(handle);
  }, [show, t, on, handle]);
  return <canvas ref={ref} style={{ position: "absolute", width: 1080, height: 1920, opacity: on ? 1 : 0 }} />;
};

const Caption: React.FC<{ t: number }> = ({ t }) => {
  const l = CAPTIONS.find((x) => t >= x.t0 && t < x.t1);
  if (!l) return null;
  const card = t >= S.black && t < S.monday;
  const big = l.text === "SUBIR!" || l.text === "Chega!";
  const k = clamp((t - l.t0) / 0.1);
  const s = 0.86 + 0.14 * (1 - Math.pow(1 - k, 3)) + 0.035 * Math.sin(Math.PI * k);
  const size = card ? 118 : big ? 190 : 92;
  return (
    <div style={{ position: "absolute", left: 70, right: 70, top: card ? 960 : big ? 1430 : 1400, transform: `translateY(-50%) scale(${s})`, textAlign: "center", fontFamily: FAMILY, fontWeight: 800, fontSize: size, lineHeight: 1.1, letterSpacing: -2, color: l.accent ? LIME : "#fff", WebkitTextStroke: card ? "0" : `${big ? 18 : 12}px #000`, paintOrder: "stroke fill", textShadow: l.accent ? "0 0 34px rgba(170,255,40,.5), 0 6px 18px rgba(0,0,0,.85)" : "0 6px 18px rgba(0,0,0,.85)" }}>
      {l.text}
    </div>
  );
};

export const VoceTemQueSubir: React.FC<{ from?: number; mudo?: boolean }> = ({ from = 0, mudo = false }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps + from;
  const [fh] = useState(() => delayRender("fonte"));
  useLayoutEffect(() => { void loadFont().then(() => continueRender(fh)); }, [fh]);
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Holo t={t} />
      {t < OPEN_END ? <OffthreadVideo src={staticFile("volta/abertura.mp4")} muted style={{ width: 1080, height: 1920 }} /> : null}
      <Caption t={t} />
      {mudo ? null : <Audio src={staticFile("volta/mix.wav")} startFrom={Math.round(from * fps)} />}
    </AbsoluteFill>
  );
};
