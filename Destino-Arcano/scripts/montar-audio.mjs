// Edita a voz, posiciona os efeitos, mixa a trilha e grava os tempos usados pela animação. Uso: npm run audio [ep01]
// Um episódio pode ter uma abertura (src/episodios/epXX/abertura/linha.json). Cada parte é mixada sozinha e as duas são unidas em um mix.m4a.
import fs from 'node:fs'; import path from 'node:path'; import {RAIZ, roda, pastaFinal} from './comum.mjs';
const ep = process.argv[2] ?? 'ep01', SR = 48000, OUT = path.join(RAIZ, 'public/audio', ep); fs.mkdirSync(OUT, {recursive: true});
function monta(parte) {
const D = path.join(RAIZ, 'fontes-audio', ep, parte), SRC = path.join(RAIZ, 'src/episodios', ep, parte), TMP = path.join(RAIZ, '.tmp', ep, parte); fs.mkdirSync(TMP, {recursive: true});
const L = JSON.parse(fs.readFileSync(path.join(SRC, 'linha.json'), 'utf8')); const arq = f => [path.join(D, f + '.mp3'), path.join(RAIZ, 'fontes-audio', ep, f + '.mp3')].find(x => fs.existsSync(x));
const lePcm = f => { const o = path.join(TMP, 'x.f32'); roda('ffmpeg', ['-y', '-v', 'error', '-i', f, '-ac', '1', '-ar', `${SR}`, '-f', 'f32le', o]); const b = fs.readFileSync(o); return new Float32Array(b.buffer, b.byteOffset, b.length / 4).slice(); };
for (const f of new Set(['voz', ...(L.trilhas ? L.trilhas.map(e => e[0]) : ['trilha']), 'ambiente', ...L.efeitos.map(e => e[0])])) if (!arq(f)) { console.error(`Falta ${f}.mp3 em fontes-audio/${ep}. Baixe de novo pelo flow citado em config/audio.json.`); process.exit(1); }
const voz = lePcm(arq('voz')); for (const [t0, t1, g] of L.ganhos ?? []) for (let i = Math.round(t0 * SR); i < t1 * SR && i < voz.length; i++) voz[i] *= g;
// corta no ponto de menor energia perto da marca
const rms = (c, j = 240) => { let s = 0; for (let i = c - j; i < c + j; i++) s += (voz[i] ?? 0) ** 2; return s; };
const cortes = L.pausas.map(([t, p]) => { let m = Infinity, k = 0; for (let c = Math.round((t - .05) * SR); c < (t + .04) * SR; c += 48) { const e = rms(c); if (e < m) { m = e; k = c; } } return [k, Math.round(p * SR)]; });
// começo de palavra cai depois da pausa; fim de palavra cai antes
const mapa = tol => t => { let x = t + L.inicio; for (const [c, p] of cortes) if (t >= c / SR + tol) x += p / SR; return +x.toFixed(4); };
const map = mapa(-.06), fim = mapa(.03);
const dur = Math.ceil((map(voz.length / SR) + L.cauda) * 60) / 60; const N = Math.round(dur * SR); const fala = new Float32Array(N);
let ini = 0, dst = Math.round(L.inicio * SR); const F = 384; for (const [c, p] of [...cortes, [voz.length, 0]]) { const n = c - ini; for (let i = 0; i < n; i++) { const g = Math.min(1, (i + 1) / F, (n - i) / F); fala[dst + i] = voz[ini + i] * g; } dst += n + p; ini = c; }
const wav = (arr, f, ch = 1) => { const raw = path.join(TMP, path.basename(f) + '.f32'); fs.writeFileSync(raw, Buffer.from(arr.buffer, arr.byteOffset, arr.byteLength)); roda('ffmpeg', ['-y', '-v', 'error', '-f', 'f32le', '-ar', `${SR}`, '-ac', `${ch}`, '-i', raw, f]); };
wav(fala, path.join(TMP, 'voz.wav'));
const ev = Object.fromEntries(Object.entries(L.eventos).map(([k, v]) => [k, map(v)]));
// efeitos: cada fonte é normalizada pelo pico e somada na posição do evento
const fx = new Float32Array(N); const cache = {};
// 5º campo opcional: evento em que um efeito em laço termina (entra e sai com passagem)
for (const [n, e, d, g, ate] of L.efeitos) { const s = cache[n] ??= (() => { const x = lePcm(arq(n)); let m = 0; for (const v of x) m = Math.max(m, Math.abs(v)); return x.map(v => v / m); })(); const o = Math.round((ev[e] + d) * SR); const n2 = ate ? Math.round(ev[ate] * SR) - o : s.length; for (let i = 0; i < n2; i++) if (o + i >= 0 && o + i < N) fx[o + i] += s[i % s.length] * g * .5 * (ate ? Math.min(1, i / (.3 * SR), (n2 - i) / (.9 * SR)) : 1); }
wav(fx, path.join(TMP, 'fx.wav'));
// trilha baixa antes da cripta, volta com a legião e assenta na votação
const curva = ks => { const k = ks.map(([e, d, v]) => [ev[e] + d, v]); return `volume='${k.slice(1).reduceRight((r, [t1, v1], i) => `if(lt(t,${t1}),${k[i][1]}+(${v1 - k[i][1]})*max(0,t-(${k[i][0]}))/${t1 - k[i][0]},${r})`, `${k.at(-1)[1]}`)}':eval=frame`; };
// "fxCede": quanto os efeitos abaixam quando alguém fala (2 é leve). Sem ele, só a música abaixa.
// "trilhas": [arquivo, evento, atraso, ponto da música ou "fim" para terminar junto com ela, volume]. Cada trecho vai até o próximo, com passagem curta entre eles.
const pronta = path.join(TMP, 'trilha.wav'); if (L.trilhas) { const X = .3, s = L.trilhas.map(([f, e, d, de, v]) => ({f, i: Math.max(0, ev[e] + d), de: de === 'fim' ? +roda('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', arq(f)]).trim() - (dur - Math.max(0, ev[e] + d)) : de, v})); roda('ffmpeg', ['-y', '-v', 'error', ...s.flatMap(x => ['-i', arq(x.f)]), '-filter_complex', s.map((x, i) => { const n = (s[i + 1]?.i ?? dur) + (s[i + 1] ? X : 0) - x.i; return `[${i}:a]aresample=${SR},aformat=channel_layouts=stereo,atrim=${x.de}:${x.de + n},asetpts=PTS-STARTPTS,volume=${x.v},afade=t=in:d=${i ? X : .02},afade=t=out:st=${n - X}:d=${X},adelay=${Math.round(x.i * 1000)}:all=1[t${i}]`; }).join(';') + `;${s.map((_, i) => `[t${i}]`).join('')}amix=inputs=${s.length}:normalize=0:duration=longest[o]`, '-map', '[o]', pronta]); }
const q = ev.quantos, a = ev.tres, vol = L.trilhas ? 'volume=1' : L.trilha ? curva(L.trilha) : `volume='if(lt(t,${q - 1.2}),0.50,if(lt(t,${q}),0.50-0.42*(t-${q - 1.2})/1.2,if(lt(t,${a}),0.08,if(lt(t,${a + .9}),0.08+0.5*(t-${a})/0.9,if(lt(t,${ev.fimVoz + .2}),0.55,0.75)))))':eval=frame`;
roda('ffmpeg', ['-y', '-v', 'error', '-i', path.join(TMP, 'voz.wav'), '-i', path.join(TMP, 'fx.wav'), '-i', L.trilhas ? pronta : arq('trilha'), '-stream_loop', '-1', '-i', arq('ambiente'), '-filter_complex',
  `[0:a]highpass=f=75,acompressor=threshold=-20dB:ratio=2.6:attack=6:release=120:makeup=2.2,loudnorm=I=-16:TP=-2:LRA=9,aresample=${SR},aformat=channel_layouts=stereo,${L.fxCede ? 'asplit=3[v][k][kf]' : 'asplit=2[v][k]'};[1:a]aformat=channel_layouts=stereo,alimiter=limit=0.7${L.fxCede ? `[f0];[f0][kf]sidechaincompress=threshold=0.05:ratio=${L.fxCede}:attack=12:release=220[f]` : '[f]'};[2:a]aresample=${SR},${vol},atrim=0:${dur},afade=t=in:d=0.25,afade=t=out:st=${dur - (L.fade ?? 1.6)}:d=${L.fade ?? 1.6}[m0];[m0][k]sidechaincompress=threshold=0.06:ratio=2.4:attack=25:release=380[m];[3:a]aresample=${SR},aformat=channel_layouts=stereo,${L.ambiente ? curva(L.ambiente) : 'volume=8dB'},atrim=0:${dur}[am];[v][f][m][am]amix=inputs=4:normalize=0:duration=longest,atrim=0:${dur},alimiter=limit=0.9[o]`, '-map', '[o]', '-ar', `${SR}`, path.join(TMP, 'mix0.wav')]);
const med = roda('ffmpeg', ['-hide_banner', '-i', path.join(TMP, 'mix0.wav'), '-af', 'loudnorm=I=-14:TP=-1.2:LRA=11:print_format=json', '-f', 'null', '-']); const j = JSON.parse(med.slice(med.lastIndexOf('{'), med.lastIndexOf('}') + 1));
roda('ffmpeg', ['-y', '-v', 'error', '-i', path.join(TMP, 'mix0.wav'), '-af', `loudnorm=I=-14:TP=-1.2:LRA=11:measured_I=${j.input_i}:measured_TP=${j.input_tp}:measured_LRA=${j.input_lra}:measured_thresh=${j.input_thresh}:offset=${j.target_offset}:linear=true,aresample=${SR}`, '-t', `${dur}`, path.join(TMP, 'mix.wav')]);
// palavras → tempos finais, grupos de legenda e envelope da boca
const palavras = [], grupos = []; let gr = [], ouro = false; const toks = L.texto.split(' ').map(x => { const k = x.lastIndexOf('|'); return [x.slice(0, k), +x.slice(k + 1)]; });
toks.forEach(([p, t], i) => { const f = fim(Math.max(t, (toks[i + 1]?.[1] ?? t) - .004)); if (p === '.' || p === '/') { if (gr.length) { grupos.push({i: gr[0].i, f: fim(t), p: gr}); gr = []; } return; } if (p.startsWith('[')) ouro = true; const w = {p: p.replace(/[[\]]/g, ''), i: map(t), f, ouro}; if (p.endsWith(']')) ouro = false; gr.push(w); palavras.push(w); });
grupos.forEach((g, i) => { const n = grupos[i + 1]; g.f = +(n ? Math.min(n.i, g.f + .35) : g.f + .3).toFixed(3); });
const env = []; for (let f = 0; f < dur * 60; f++) { const c = Math.round(f / 60 * SR); let s = 0; for (let i = c - 500; i < c + 700; i++) s += (fala[i] ?? 0) ** 2; env.push(+Math.min(1, Math.sqrt(s / 1200) * 6.5).toFixed(2)); }
fs.writeFileSync(path.join(SRC, 'tempos.json'), JSON.stringify({dur, quadros: Math.round(dur * 60), ev, grupos, env}));
console.log(parte || 'corpo', dur, 's ·', Math.round(dur * 60), 'quadros'); console.log(ev); return {dur, palavras, TMP}; }
const partes = (fs.existsSync(path.join(RAIZ, 'src/episodios', ep, 'abertura/linha.json')) ? ['abertura', ''] : ['']).map(monta); const TMP = path.join(RAIZ, '.tmp', ep); 
// cada parte é completada até a duração exata: sem isso a voz do corpo adiantaria em relação à imagem
const junta = (nome, saida, args) => roda('ffmpeg', ['-y', '-v', 'error', ...partes.flatMap(p => ['-i', path.join(p.TMP, nome)]), '-filter_complex', `${partes.map((p, i) => `[${i}:a]apad,atrim=0:${p.dur}[p${i}];`).join('')}${partes.map((_, i) => `[p${i}]`).join('')}concat=n=${partes.length}:v=0:a=1[o]`, '-map', '[o]', ...args, saida]);
// AAC 48 kHz pronto: o render só copia este áudio para o MP4
junta('mix.wav', path.join(OUT, 'mix.m4a'), ['-c:a', 'aac', '-b:a', '256k', '-ar', `${SR}`]);
// SRT e narração limpa
const P = pastaFinal(ep.toUpperCase()); fs.mkdirSync(P, {recursive: true}); const h = t => { const m = Math.round(t * 1000); return `${String(Math.floor(m / 3600000)).padStart(2, 0)}:${String(Math.floor(m / 60000) % 60).padStart(2, 0)}:${String(Math.floor(m / 1000) % 60).padStart(2, 0)},${String(m % 1000).padStart(3, 0)}`; };
const fr = []; let des = 0; for (const p of partes) { let ac = []; for (const w0 of p.palavras) { const w = {...w0, i: w0.i + des, f: w0.f + des}; ac.push(w); if (/[.?!…][”"]?$/.test(w.p) || ac.length >= 13) { fr.push(ac); ac = []; } } if (ac.length) fr.push(ac); des += p.dur; }
fs.writeFileSync(path.join(P, 'legenda.srt'), fr.map((g, i) => `${i + 1}\n${h(g[0].i)} --> ${h(Math.min(g.at(-1).f + .2, fr[i + 1]?.[0].i ?? 1e9))}\n${g.map(w => w.p).join(' ')}\n`).join('\n'));
junta('voz.wav', path.join(TMP, 'voz-toda.wav'), []); roda('ffmpeg', ['-y', '-v', 'error', '-i', path.join(TMP, 'voz-toda.wav'), '-af', 'highpass=f=75,loudnorm=I=-16:TP=-1.5', '-ar', '48000', path.join(P, 'narracao-limpa.wav')]); console.log('total', des.toFixed(2), 's');
