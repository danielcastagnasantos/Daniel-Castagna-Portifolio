import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { f } from "../theme";
import { loadFonts } from "../fonts";
import { Background, Dust, Grain } from "../components/Background";
import { Captions, VOLine } from "../components/Captions";
import { InT, OutT, OVER, Scene } from "../Main";
import { S3Claude } from "../scenes/S3Claude";
import { S4Editor } from "../scenes/S4Editor";
import { S5Calendar } from "../scenes/S5Calendar";
import { S7Book } from "../scenes/S7Book";
import { S8Pages } from "../scenes/S8Pages";
import { S9Final } from "../scenes/S9Final";
import { SHook } from "./SHook";
import { SFear } from "./SFear";
import G from "../timeline_gancho.json";

loadFonts();

type Key = keyof typeof G.scenes;

/**
 * As cenas reaproveitadas da versão 1 são "clipes" com tempo próprio: cada uma usa
 * internamente os tempos da linha do tempo original. Como as falas reaproveitadas são
 * o mesmo áudio, basta reposicionar a cena (ela começa no mesmo ponto relativo à fala)
 * e a sincronia interna continua exata.
 */
const Clip: React.FC<{ k: Key; inT: InT; outT: OutT; push?: number; children: React.ReactNode }> = ({ k, inT, outT, push, children }) => {
  const [a, b] = G.scenes[k];
  const from = f(a);
  const dur = f(b) - from;
  const extra = outT === "none" || outT === "early" ? 0 : OVER;
  return (
    <Sequence from={from} durationInFrames={dur + extra}>
      <Scene dur={dur} inT={inT} outT={outT} push={push}>
        {children}
      </Scene>
    </Sequence>
  );
};

const s9Start = G.scenes.s9[0];

/** Versão com gancho de venda: abre com a promessa e fecha com o CTA "não deixa pra amanhã" */
export const ViraGancho: React.FC<{ withAudio?: boolean }> = ({ withAudio = true }) => (
  <AbsoluteFill style={{ backgroundColor: "#070707" }}>
    <Background />
    <Dust />
    <Clip k="hook" inT="none" outT="zoom" push={0}>
      <SHook />
    </Clip>
    <Clip k="fear" inT="fadeZoom" outT="slideUp" push={0}>
      <SFear />
    </Clip>
    <Clip k="s3" inT="slideUp" outT="slideUp">
      <S3Claude />
    </Clip>
    <Clip k="s4" inT="slideUp" outT="zoom">
      <S4Editor />
    </Clip>
    <Clip k="s5" inT="fadeZoom" outT="zoom">
      <S5Calendar />
    </Clip>
    <Clip k="s7" inT="fadeZoom" outT="fade" push={0.02}>
      <S7Book />
    </Clip>
    <Clip k="s8" inT="fade" outT="fade" push={0.02}>
      <S8Pages />
    </Clip>
    <Clip k="s9" inT="fadeZoom" outT="none" push={0.015}>
      <S9Final ctaAt={G.marks.cta - s9Start} linkAt={G.marks.linkBio - 0.05 - s9Start} />
    </Clip>
    <Captions lines={G.vo as VOLine[]} />
    <Grain />
    {withAudio && <Audio src={staticFile(G.audio)} />}
  </AbsoluteFill>
);
