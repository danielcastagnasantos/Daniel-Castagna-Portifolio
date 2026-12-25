import React from 'react';
import { Composition, Still } from 'remotion';
import { A, FPS, L } from './config/tema';
import { EP01 } from './episodes/EP01/Episodio';
import { CapaEP01 } from './episodes/EP01/Capa';
import { DURACAO } from './episodes/EP01/planos';
import { FolhaElenco, FolhaExpressoes, FolhaPoses } from './Folhas';
export const Root: React.FC = () => (
  <>
    <Composition id="EP01" component={EP01} width={L} height={A} fps={FPS} durationInFrames={Math.round(DURACAO * FPS)} defaultProps={{ som: false, legendas: true }} />
    <Still id="EP01-Capa" component={CapaEP01} width={L} height={A} />
    <Still id="Folha-Expressoes" component={FolhaExpressoes} width={1920} height={1480} />
    <Still id="Folha-Poses" component={FolhaPoses} width={1920} height={1480} />
    <Still id="Folha-Elenco" component={FolhaElenco} width={1920} height={1480} />
  </>
);
