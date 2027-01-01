import React from 'react';
import {Composition, Folder, Still} from 'remotion';
import serie from '../config/serie.json';
import {Folha} from './Fichas';
import {Legionario} from './Sprite';
import {ELENCO, Id} from './personagens/elenco';
import {DUR, Ep01} from './episodios/ep01/Episodio';
import {Avatar, Capa} from './episodios/ep01/Capa';
import {DUR as DUR2, Ep02} from './episodios/ep02/Episodio';
import {Capa as Capa2} from './episodios/ep02/Capa';
import {Capa as Capa3} from './episodios/ep03/Capa';
import {DUR as DUR3, Ep03} from './episodios/ep03/Episodio';
import {DUR as DUR4, Ep04} from './episodios/ep04/Episodio';
import {Capa as Capa4} from './episodios/ep04/Capa';
import {AvatarNilo} from './AvatarNilo';
const V = {width: serie.video.largura, height: serie.video.altura, fps: serie.video.fps};
export const Raiz: React.FC = () => <>
  <Composition id="EP01" component={Ep01} durationInFrames={DUR} {...V} />
  <Still id="EP01-capa" component={Capa} width={V.width} height={V.height} />
  <Composition id="EP02" component={Ep02} durationInFrames={DUR2} {...V} />
  <Still id="EP02-capa" component={Capa2} width={V.width} height={V.height} />
  <Still id="EP03-capa" component={Capa3} width={V.width} height={V.height} />
  <Still id="EP04-capa" component={Capa4} width={V.width} height={V.height} />
  <Composition id="EP03" component={Ep03} durationInFrames={DUR3} {...V} />
  <Composition id="EP04" component={Ep04} durationInFrames={DUR4} {...V} />
  <Still id="avatar" component={Avatar} width={1080} height={1080} />
  <Still id="avatar-nilo" component={AvatarNilo} width={1080} height={1080} />
  <Folder name="fichas">{(Object.keys(ELENCO) as Id[]).map(id => <Composition key={id} id={`ficha-${id}`} component={Folha} defaultProps={{id}} width={1920} height={1080} fps={60} durationInFrames={120} />)}</Folder>
  <Folder name="pecas">{[0, 1, 2].map(v => <Still key={v} id={`legiao-${v}`} component={Legionario} defaultProps={{v}} width={552} height={1200} />)}</Folder>
</>;
