// Palco de canvas determinístico para o Remotion: desenha o quadro inteiro a
// partir do tempo, com fontes carregadas e motion blur por acumulação.
import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import { continueRender, delayRender, staticFile, useCurrentFrame, useVideoConfig } from "remotion";

let fontPromise: Promise<void> | null = null;
export const loadFonts = () => {
  if (!fontPromise) {
    const f = new FontFace("Anton", `url(${staticFile("fonts/Anton.woff2")})`);
    fontPromise = f.load().then((ff) => {
      (document.fonts as unknown as { add: (f: FontFace) => void }).add(ff);
    });
  }
  return fontPromise;
};

export type DrawFn = (ctx: CanvasRenderingContext2D, t: number) => void;

export const CanvasStage: React.FC<{
  draw: DrawFn;
  /** quantas sub-amostras de tempo acumular (1 = sem blur de quadro inteiro) */
  blurSamples?: (t: number) => number;
  /** fração do quadro em que o obturador fica aberto */
  shutter?: number;
  timeOffset?: number;
}> = ({ draw, blurSamples, shutter = 0.5, timeOffset = 0 }) => {
  const frame = useCurrentFrame();
  const { width, height, fps } = useVideoConfig();
  const ref = useRef<HTMLCanvasElement>(null);
  const off = useRef<HTMLCanvasElement | null>(null);
  const [handle] = useState(() => delayRender("Carregando fontes"));
  const [ready, setReady] = useState(false);
  const continued = useRef(false);

  useEffect(() => {
    loadFonts().then(() => setReady(true));
  }, []);

  useLayoutEffect(() => {
    if (!ready || !ref.current) return;
    const ctx = ref.current.getContext("2d")!;
    const t = frame / fps + timeOffset;
    const n = Math.max(1, Math.round(blurSamples ? blurSamples(t) : 1));
    if (n <= 1) {
      draw(ctx, t);
    } else {
      if (!off.current) {
        off.current = document.createElement("canvas");
        off.current.width = width;
        off.current.height = height;
      }
      const octx = off.current.getContext("2d")!;
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      for (let i = 0; i < n; i++) {
        const ts = t - (shutter / fps) * (i / (n - 1) - 0.5);
        octx.setTransform(1, 0, 0, 1, 0, 0);
        octx.globalAlpha = 1;
        octx.globalCompositeOperation = "source-over";
        draw(octx, ts);
        ctx.globalAlpha = 1 / (i + 1);
        ctx.drawImage(off.current, 0, 0);
      }
      ctx.globalAlpha = 1;
    }
    if (!continued.current) {
      continued.current = true;
      continueRender(handle);
    }
  }, [frame, ready, draw, fps, width, height, blurSamples, shutter, timeOffset, handle]);

  return <canvas ref={ref} width={width} height={height} style={{ width: "100%", height: "100%" }} />;
};
