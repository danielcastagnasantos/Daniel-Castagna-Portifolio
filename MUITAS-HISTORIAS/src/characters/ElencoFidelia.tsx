import React from 'react';
import { kf, osc } from '../animations/anim';
import { Def, FLORISTA, MAMAE, MARINA, NANDO, NANDO_PIJ, NANDO_PIJG, PADEIRO, PREFEITO } from '../config/personagens';
import { Bobes, ChapeuPadeiro, CrachaMarina } from '../props/Fidelia';
import { ArrozCabelo, BolhaNariz, Olheiras, Plugs } from '../props/Sono';
import { Personagem, PropsPers } from './Personagem';
export type P = Omit<PropsPers, 'd' | 't'> & { T: number };
type Voz = 'n' | 'd' | 'm' | 'q' | 'a' | 'p' | 'f';
/** Elenco de Santa Fidélia, com a boca ligada à voz do episódio. */
export const elenco = (fala: (T: number, q: Voz) => number) => {
  const Nando: React.FC<P & { conta?: boolean }> = ({ T, conta, ...q }) => <Personagem d={NANDO} t={T} fala={fala(T, 'd') * 1.15 + (conta ? fala(T, 'n') : 0)} {...q} />;
  /** De pijama. `grav` com a gravata, `arroz` no cabelo, `olheira`, `bolha` no nariz. */
  const NandoP: React.FC<P & { grav?: boolean; arroz?: number; olheira?: boolean; bolha?: boolean; mudo?: boolean }> = ({ T, grav, arroz, olheira, bolha, mudo, chapeu, ...q }) => <Personagem d={grav ? NANDO_PIJG : NANDO_PIJ} t={T} fala={mudo ? 0 : fala(T, 'd') * 1.15} chapeu={<>{olheira && <Olheiras />}{arroz ? <ArrozCabelo n={arroz} /> : null}{bolha && <BolhaNariz T={T} />}{chapeu}</>} {...q} />;
  const Marina: React.FC<P & { cracha?: number; e?: number; d?: number }> = ({ T, cracha = 0, e = 1, d = 1, chapeu, ...q }) => <Personagem d={MARINA} t={T} fala={fala(T, 'm') * 1.1} peito={<CrachaMarina s={0.66} y={20} vira={cracha} />} chapeu={<>{chapeu}<Plugs e={e} d={d} /></>} {...q} />;
  const Mae: React.FC<P> = ({ T, ...q }) => <Personagem d={MAMAE} t={T} fala={fala(T, 'q') * 1.25} chapeu={<Bobes />} {...q} />;
  const Padeiro: React.FC<P> = ({ T, ...q }) => <Personagem d={PADEIRO} t={T} fala={fala(T, 'p') * 1.2} chapeu={<ChapeuPadeiro />} {...q} />;
  const Florista: React.FC<P> = ({ T, ...q }) => <Personagem d={FLORISTA} t={T} fala={fala(T, 'f') * 1.2} {...q} />;
  const Prefeito: React.FC<P> = ({ T, ...q }) => <Personagem d={PREFEITO} t={T} fala={fala(T, 'a') * 1.15} faixa="PREFEITO" {...q} />;
  return { Nando, NandoP, Marina, Mae, Padeiro, Florista, Prefeito };
};
/** Alguém que apaga no instante t0 e tomba para o lado `dir`. Depois de cair, bolha no nariz. */
export const Apaga: React.FC<P & { d: Def; t0: number; dir?: 1 | -1; k?: number }> = ({ T, d, t0, dir = 1, k = 0, expr = 'feliz', p, chapeu, y = 0, s = 1, itemE, itemD, ...q }) => { const c = T >= t0, r = kf(T, [[t0, 0], [t0 + 0.1, -7, 'out'], [t0 + 0.42, 93, 'in'], [t0 + 0.52, 82, 'out'], [t0 + 0.62, 90, 'in']]); return <Personagem d={d} t={T} semPisca={c} expr={c ? 'dormindo' : expr} rot={dir * r} y={y - d.larg * 0.42 * s * Math.min(1, r / 90)} s={s} p={c ? { maoE: [-150, 120 + osc(T, 0.36, 4, k)], maoD: [130, 150], cabRot: dir * 8 } : p} chapeu={<>{T > t0 + 0.7 && <BolhaNariz T={T} k={k} />}{chapeu}</>} sombra={!c || T > t0 + 0.4 ? false : true} itemE={c ? undefined : itemE} itemD={c ? undefined : itemD} {...q} />; };
