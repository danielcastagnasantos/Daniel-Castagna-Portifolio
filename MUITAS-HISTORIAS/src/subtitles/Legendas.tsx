import React from 'react';
import { A, L, LEGENDA } from '../config/tema';
import { clamp, E, kf, mix } from '../animations/anim';

export interface Palavra { t: string; l: number; a: number; b: number }
export interface Bloco { ws: Palavra[]; a: number; b: number }
const limpa = (s: string) => s.replace(/[“”"]/g, '');
/** Junta palavras em blocos curtos, respeitando frase, pontuação e pausas. */
export const montaBlocos = (ps: Palavra[], suspense = false): Bloco[] => {
  const out: Bloco[] = []; let c: Palavra[] = [];
  const fecha = () => { if (c.length) out.push({ ws: c, a: c[0].a, b: c[c.length - 1].b }); c = []; };
  ps.forEach((p, i) => {
    const n = c.reduce((s, w) => s + limpa(w.t).length + 1, 0);
    if (c.length && (c[0].l !== p.l || c.length >= LEGENDA.maxPalavras || n + limpa(p.t).length > LEGENDA.maxLetras || p.a - c[c.length - 1].b > 0.34)) fecha();
    c.push(p);
    const prox = ps[i + 1];
    if (suspense && /…$/.test(p.t)) { fecha(); return; }
    if (/[.,!?…:]["”]?$/.test(p.t) && !(prox && prox.l === p.l && c.length === 1)) fecha();
  });
  fecha();
  // palavra solta gruda no vizinho da mesma frase quando cabe
  for (let i = out.length - 1; i > 0; i--) {
    const x = out[i], y = out[i - 1]; const tam = [...y.ws, ...x.ws].reduce((s, w) => s + limpa(w.t).length + 1, 0);
    if (x.ws.length === 1 && limpa(x.ws[0].t).length < 5 && y.ws[0].l === x.ws[0].l && tam <= LEGENDA.maxLetras + 3 && x.a - y.b < 0.3 && !(suspense && /…$/.test(y.ws[y.ws.length - 1].t))) { y.ws.push(...x.ws); y.b = x.b; out.splice(i, 1); }
  }
  out.forEach((x, i) => { const prox = out[i + 1]; x.b = Math.min(x.b + 0.28, prox ? prox.a : x.b + 0.5); if (prox && prox.a - x.b < 0.12) x.b = prox.a; });
  return out;
};
export const Legendas: React.FC<{ T: number; blocos: Bloco[]; ate?: number; segredo?: string[]; troca?: Record<string, string> }> = ({ T, blocos, ate = 1e9, segredo = [], troca = {} }) => {
  if (T >= ate) return null;
  const b = blocos.find((q) => T >= q.a && T < q.b);
  if (!b) return null;
  const u = T - b.a;
  const s = kf(u, [[0, 0.78], [0.09, 1.07, 'out'], [0.17, 1]]);
  const n = b.ws.reduce((k, w) => k + limpa(w.t).length + 1, 0);
  const tam = Math.min(LEGENDA.tamanho, 900 / (n * 0.605));
  return (
    <div style={{ position: 'absolute', left: 0, width: L, top: A * LEGENDA.y - 70, height: 140, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `translateY(${(1 - E.out(clamp(u / 0.13))) * 18}px) scale(${s})`, opacity: clamp(u / 0.05 + 0.35), fontFamily: 'Poppins', fontWeight: 800, fontSize: tam, whiteSpace: 'pre', letterSpacing: -0.5 }}>
      {b.ws.map((w, i) => {
        const on = T >= w.a - 0.02 && T < (b.ws[i + 1]?.a ?? 1e9) - 0.02;
        const p = clamp((T - w.a + 0.02) / 0.09);
        return <span key={i} style={{ opacity: segredo.includes(w.t) && T < w.a - 0.02 ? 0 : 1, display: 'inline-block', marginRight: i < b.ws.length - 1 ? tam * 0.4 : 0, color: on ? LEGENDA.destaque : LEGENDA.cor, transform: on ? `translateY(${-6 * Math.sin(p * Math.PI)}px) scale(${mix(1, 1.07, E.out(p))})` : undefined, WebkitTextStroke: `${tam * 0.21}px ${LEGENDA.contorno}`, paintOrder: 'stroke fill', textShadow: '0 7px 0 rgba(20,14,40,.45)' }}>{limpa(troca[w.t] ?? w.t)}</span>;
      })}
    </div>
  );
};
