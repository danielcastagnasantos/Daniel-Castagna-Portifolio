import T from './tempos.json';
import {fazEnv} from '../../plano';
import type {Luz} from '../../rig/Boneco';
/** marcas da fala, em segundos do vídeo */
export const E = T.ev;
export const env = fazEnv(T.env);
/** contraluz da porta do salão */
export const CONTRALUZ: Luz = {amb: [.92, .74, .66], rim: '#ffb650', lado: 1, sombra: .55, forca: 1};
