import { Composition, Folder, Still } from "remotion";
import { Anuncio } from "./anuncio/Anuncio";
import { Capa } from "./anuncio/Capa";
import "./anuncio/fonte";
import { Plano3D } from "./anuncio/Plano3D";
import { PLANOS } from "./cenas";
import { CENA } from "./daniel/base";
import { Daniel, DanielCapa } from "./daniel/Daniel";
import { ALTURA, esquema, FPS, LARGURA, padrao, type Versao } from "./dados/anuncio";
import { VERSOES } from "./dados/versoes";
import { quadros } from "./tempo";

export const Raiz: React.FC = () => (
  <>
    <Folder name="Anuncios">
      {(Object.keys(VERSOES) as Versao[]).map((v) => (
        <Composition key={v} id={VERSOES[v].id} component={Anuncio} schema={esquema} defaultProps={{ versao: v, ...padrao }} width={LARGURA} height={ALTURA} fps={FPS} durationInFrames={quadros(VERSOES[v].total)} />
      ))}
      <Still id="TopBrasil-Thays-Capa" component={Capa} defaultProps={padrao} width={LARGURA} height={ALTURA} />
    </Folder>
    <Folder name="Daniel">
      <Composition id="Daniel-Videos" component={Daniel} defaultProps={{ som: true }} width={LARGURA} height={ALTURA} fps={FPS} durationInFrames={quadros(CENA.total)} />
      <Still id="Daniel-Videos-Capa" component={DanielCapa} width={LARGURA} height={ALTURA} />
    </Folder>
    <Folder name="Planos-3D">
      {Object.entries(PLANOS).map(([nome, p]) => (
        <Composition key={nome} id={`Plano-${nome}`} component={Plano3D} defaultProps={{ plano: nome, amostras: 10, escala: 1 }} width={LARGURA} height={ALTURA} fps={FPS} durationInFrames={quadros(p.dur)}
          calculateMetadata={({ props }) => ({ width: Math.round(LARGURA * (props.escala ?? 1)), height: Math.round(ALTURA * (props.escala ?? 1)) })} />
      ))}
      {/* o dobro do tamanho: reduzido depois, o traço fica fino e sem serrilhado */}
      <Composition id="Plano-malha" component={Plano3D} defaultProps={{ plano: "vitrine", malha: true }} width={LARGURA * 2} height={ALTURA * 2} fps={FPS} durationInFrames={quadros(PLANOS.vitrine.dur)}
        calculateMetadata={() => ({ props: { plano: "vitrine", malha: true } })} />
    </Folder>
  </>
);
