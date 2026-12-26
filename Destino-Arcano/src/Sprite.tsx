import React from 'react';
import {Boneco, DefsRig} from './rig/Boneco';
import {Pose, pose} from './rig/base';
import {ELENCO} from './personagens/elenco';
/** guerreiro da cripta em PNG transparente, usado aos milhares */
export const Legionario: React.FC<{v: number}> = ({v}) => { const p = pose(([{vira: .2, arma: 6, bN: [2, 10], mN: 'punho' as const}, {vira: -.1, arma: 176, bN: [30, 70], mN: 'punho' as const, cab: 4}, {vira: .1, arma: 180, bN: [16, 96], bL: [4, 6], mN: 'punho' as const, cab: -3}] as Partial<Pose>[])[v]); return <svg width={552} height={1200} viewBox="0 0 552 1200"><DefsRig id="l" k={1.1} luz={{amb: [.42, .44, .86], rim: '#7a86ff', sombra: .72, forca: .75}} /><g filter="url(#l)"><Boneco f={ELENCO.morto} p={{...p, pN: [-48, 0, 0], pL: [48, 0, 0]}} t={0} x={276} y={1182} k={1.1} vista={v === 1 ? 'frente' : 'tq'} sombra={.5} /></g></svg>; };
