/**
 * Plano 3D em React Three Fiber.
 * O R3F cuida do canvas e do relógio do Remotion; o desenho de cada quadro é do
 * nosso estúdio (src/estudio), que integra vários subquadros por quadro.
 */
import { ThreeCanvas } from "@remotion/three";
import { useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useState } from "react";
import { staticFile, useCurrentFrame, useDelayRender, useRemotionEnvironment, useVideoConfig } from "remotion";
import { PLANOS } from "../cenas";
import { Estudio } from "../estudio/nucleo";

const Quadro: React.FC<{ plano: string; amostras: number; malha?: boolean }> = ({ plano, amostras, malha }) => {
  const gl = useThree((s) => s.gl), quadro = useCurrentFrame(), { fps } = useVideoConfig();
  const estudio = useMemo(() => new Estudio(gl), [gl]);
  const { delayRender, continueRender, cancelRender } = useDelayRender();
  const [espera] = useState(() => delayRender(`modelos de ${plano}`, { timeoutInMilliseconds: 120000 }));
  const [pronto, setPronto] = useState(false);
  useEffect(() => {
    Promise.all(PLANOS[plano].modelos.map((m) => estudio.carregar(m, staticFile(`modelos/${m}.glb`)))).then(() => setPronto(true), cancelRender);
    return () => estudio.liberar();
  }, [estudio, plano, cancelRender]);
  const desenhar = () => malha ? estudio.malha(PLANOS[plano].cena, quadro / fps, { w: gl.domElement.width, h: gl.domElement.height }) : estudio.quadro(PLANOS[plano].cena, quadro / fps, { w: gl.domElement.width, h: gl.domElement.height, amostras });
  // prioridade 1: o R3F entrega o controle do render
  useFrame(() => { if (pronto) desenhar(); }, 1);
  useEffect(() => {
    if (!pronto) return;
    desenhar();
    continueRender(espera);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pronto]);
  return null;
};

export const Plano3D: React.FC<{ plano: string; amostras?: number; escala?: number; malha?: boolean }> = ({ plano, amostras, malha }) => {
  const { width, height } = useVideoConfig(), { isRendering } = useRemotionEnvironment();
  return (
    <ThreeCanvas width={width} height={height} linear flat dpr={1} gl={{ antialias: false, alpha: false, preserveDrawingBuffer: true, powerPreference: "high-performance" }} style={{ background: "#000" }}>
      <Quadro plano={plano} malha={malha} amostras={amostras ?? (isRendering ? 10 : 3)} />
    </ThreeCanvas>
  );
};
