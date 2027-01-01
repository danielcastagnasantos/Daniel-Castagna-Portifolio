import React from 'react';
import { Composition, Still } from 'remotion';
import { A, FPS, L } from './config/tema';
import { EP01 } from './episodes/EP01/Episodio';
import { CapaEP01 } from './episodes/EP01/Capa';
import { DURACAO } from './episodes/EP01/planos';
import { CapaEP02 } from './episodes/EP02/Capa';
import { EP02 } from './episodes/EP02/Episodio';
import { CapaEP03 } from './episodes/EP03/Capa';
import { EP03 } from './episodes/EP03/Episodio';
import { DURACAO as DUR02 } from './episodes/EP02/planos';
import { CapaEP04 } from './episodes/EP04/Capa';
import { EP04 } from './episodes/EP04/Episodio';
import { DURACAO as DUR04 } from './episodes/EP04/planos';
import { DURACAO as DUR03 } from './episodes/EP03/planos';
import { CapaEP05 } from './episodes/EP05/Capa';
import { EP05 } from './episodes/EP05/Episodio';
import { DURACAO as DUR05 } from './episodes/EP05/planos';
import { CapaEP06 } from './episodes/EP06/Capa';
import { EP06 } from './episodes/EP06/Episodio';
import { DURACAO as DUR06 } from './episodes/EP06/planos';
import { FolhaEP06 } from './FolhaEP06';
import { CapaEP07 } from './episodes/EP07/Capa';
import { EP07 } from './episodes/EP07/Episodio';
import { DURACAO as DUR07 } from './episodes/EP07/planos';
import { CapaEP08 } from './episodes/EP08/Capa';
import { EP08 } from './episodes/EP08/Episodio';
import { DURACAO as DUR08 } from './episodes/EP08/planos';
import { CapaEP09 } from './episodes/EP09/Capa';
import { EP09 } from './episodes/EP09/Episodio';
import { DURACAO as DUR09 } from './episodes/EP09/planos';
import { CapaEP10 } from './episodes/EP10/Capa';
import { CapaEP11 } from './episodes/EP11/Capa';
import { CapaEP12 } from './episodes/EP12/Capa';
import { EP10 } from './episodes/EP10/Episodio';
import { DURACAO as DUR10 } from './episodes/EP10/planos';
import { EP11 } from './episodes/EP11/Episodio';
import { EP12 } from './episodes/EP12/Episodio';
import { DURACAO as DUR12 } from './episodes/EP12/planos';
import { DURACAO as DUR11 } from './episodes/EP11/planos';
import { FolhaEP07 } from './FolhaEP07';
import { CapaEP13 } from './episodes/EP13/Capa';
import { CapaEP14 } from './episodes/EP14/Capa';
import { EP13 } from './episodes/EP13/Episodio';
import { DURACAO as DUR13 } from './episodes/EP13/planos';
import { EP14 } from './episodes/EP14/Episodio';
import { DURACAO as DUR14 } from './episodes/EP14/planos';
import { CapaEP15 } from './episodes/EP15/Capa';
import { CapaEP16 } from './episodes/EP16/Capa';
import { EP16 } from './episodes/EP16/Episodio';
import { DURACAO as DUR16 } from './episodes/EP16/planos';
import { EP15 } from './episodes/EP15/Episodio';
import { DURACAO as DUR15 } from './episodes/EP15/planos';
import { FolhaEP05 } from './FolhaEP05';
import { FolhaEP13 } from './FolhaEP13';
import { FolhaEP14 } from './FolhaEP14';
import { FolhaEP15 } from './FolhaEP15';
import { FolhaEP16 } from './FolhaEP16';
import { FolhaEP04 } from './FolhaEP04';
import { FolhaElenco, FolhaExpressoes, FolhaPoses, FolhaOrelha, FolhaChurras } from './Folhas';
export const Root: React.FC = () => (
  <>
    <Composition id="EP01" component={EP01} width={L} height={A} fps={FPS} durationInFrames={Math.round(DURACAO * FPS)} defaultProps={{ som: false, legendas: true }} />
    <Still id="EP01-Capa" component={CapaEP01} width={L} height={A} />
    <Composition id="EP02" component={EP02} width={L} height={A} fps={FPS} durationInFrames={Math.round(DUR02 * FPS)} defaultProps={{ som: false, legendas: true }} />
    <Composition id="EP03" component={EP03} width={L} height={A} fps={FPS} durationInFrames={Math.round(DUR03 * FPS)} defaultProps={{ som: false, legendas: true }} />
    <Composition id="EP04" component={EP04} width={L} height={A} fps={FPS} durationInFrames={Math.round(DUR04 * FPS)} defaultProps={{ som: false, legendas: true }} />
    <Composition id="EP05" component={EP05} width={L} height={A} fps={FPS} durationInFrames={Math.round(DUR05 * FPS)} defaultProps={{ som: false, legendas: true }} />
    <Composition id="EP07" component={EP07} width={L} height={A} fps={FPS} durationInFrames={Math.round(DUR07 * FPS)} defaultProps={{ som: false, legendas: true }} />
    <Composition id="EP08" component={EP08} width={L} height={A} fps={FPS} durationInFrames={Math.round(DUR08 * FPS)} defaultProps={{ som: false, legendas: true }} />
    <Composition id="EP09" component={EP09} width={L} height={A} fps={FPS} durationInFrames={Math.round(DUR09 * FPS)} defaultProps={{ som: false, legendas: true }} />
    <Composition id="EP10" component={EP10} width={L} height={A} fps={FPS} durationInFrames={Math.round(DUR10 * FPS)} defaultProps={{ som: false, legendas: true }} />
    <Composition id="EP11" component={EP11} width={L} height={A} fps={FPS} durationInFrames={Math.round(DUR11 * FPS)} defaultProps={{ som: false, legendas: true }} />
    <Composition id="EP12" component={EP12} width={L} height={A} fps={FPS} durationInFrames={Math.round(DUR12 * FPS)} defaultProps={{ som: false, legendas: true }} />
    <Composition id="EP15" component={EP15} width={L} height={A} fps={FPS} durationInFrames={Math.round(DUR15 * FPS)} defaultProps={{ som: false, legendas: true }} />
    <Composition id="EP16" component={EP16} width={L} height={A} fps={FPS} durationInFrames={Math.round(DUR16 * FPS)} defaultProps={{ som: false, legendas: true }} />
    <Composition id="EP14" component={EP14} width={L} height={A} fps={FPS} durationInFrames={Math.round(DUR14 * FPS)} defaultProps={{ som: false, legendas: true }} />
    <Composition id="EP13" component={EP13} width={L} height={A} fps={FPS} durationInFrames={Math.round(DUR13 * FPS)} defaultProps={{ som: false, legendas: true }} />
    <Composition id="EP06" component={EP06} width={L} height={A} fps={FPS} durationInFrames={Math.round(DUR06 * FPS)} defaultProps={{ som: false, legendas: true }} />
    <Still id="EP08-Capa" component={CapaEP08} width={L} height={A} />
    <Still id="EP09-Capa" component={CapaEP09} width={L} height={A} />
    <Still id="EP10-Capa" component={CapaEP10} width={L} height={A} />
    <Still id="EP11-Capa" component={CapaEP11} width={L} height={A} />
    <Still id="EP12-Capa" component={CapaEP12} width={L} height={A} />
    <Still id="EP15-Capa" component={CapaEP15} width={L} height={A} />
    <Still id="EP16-Capa" component={CapaEP16} width={L} height={A} />
    <Still id="EP14-Capa" component={CapaEP14} width={L} height={A} />
    <Still id="EP13-Capa" component={CapaEP13} width={L} height={A} />
    <Still id="EP07-Capa" component={CapaEP07} width={L} height={A} />
    <Still id="EP06-Capa" component={CapaEP06} width={L} height={A} />
    <Still id="EP05-Capa" component={CapaEP05} width={L} height={A} />
    <Still id="EP02-Capa" component={CapaEP02} width={L} height={A} />
    <Still id="EP03-Capa" component={CapaEP03} width={L} height={A} />
    <Still id="EP04-Capa" component={CapaEP04} width={L} height={A} />
    <Still id="Folha-Expressoes" component={FolhaExpressoes} width={1920} height={1480} />
    <Still id="Folha-Poses" component={FolhaPoses} width={1920} height={1480} />
    <Still id="Folha-Elenco" component={FolhaElenco} width={1920} height={1480} />
    <Still id="Folha-EP15" component={FolhaEP15} width={1920} height={1480} />
    <Still id="Folha-EP16" component={FolhaEP16} width={1920} height={1900} />
    <Still id="Folha-EP14" component={FolhaEP14} width={1920} height={1480} />
    <Still id="Folha-EP13" component={FolhaEP13} width={1920} height={1480} />
    <Still id="Folha-EP04" component={FolhaEP04} width={1920} height={1480} />
    <Still id="Folha-EP07" component={FolhaEP07} width={1920} height={1480} />
    <Still id="Folha-EP06" component={FolhaEP06} width={1920} height={1480} />
    <Still id="Folha-EP05" component={FolhaEP05} width={1920} height={1480} />
    <Still id="Folha-Orelha" component={FolhaOrelha} width={1920} height={1480} />
    <Still id="Folha-Churrascaria" component={FolhaChurras} width={1920} height={1480} />
  </>
);
