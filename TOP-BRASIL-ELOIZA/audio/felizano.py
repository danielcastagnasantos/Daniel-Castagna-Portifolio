"""Som do vídeo de feliz ano novo (28 s, música a 120 por minuto): a mesma mensagem, com a assinatura de cada consultora.
   python audio/felizano.py     grava public/audio/felizano-<nome>.flac e src/felizano/falas.json"""
import json, os, sys
AQUI = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, AQUI); sys.argv = sys.argv[:1]
import numpy as np, soundfile as sf, pyloudnorm as pln
from scipy.signal import butter, sosfiltfilt, resample_poly
from scipy.ndimage import uniform_filter1d, minimum_filter1d
import comercial as C
from base import SR, ler, filtro, env, som, reverb, norm
DUR = 28.0; N = int(DUR * SR); F = f"{AQUI}/fontes/"; VIRA = 18.0
TRECHOS = [(.15, 0., 4.64), (5.03, 4.88, 8.03), (8.44, 8.29, 13.54), (13.86, 13.72, 16.30)]
NOMES = dict(thays=(.05, 5.58), eloiza=(6.71, 11.95), isabela=(13.00, 18.26))
PALAVRAS = [("2026", .05), ("tá", 1.2), ("chegando", 1.36), ("ao", 1.68), ("fim", 1.90), ("e", 2.7), ("a", 2.8), ("gente", 2.9), ("tem", 3.14), ("muito", 3.5), ("a", 3.84), ("agradecer!", 3.95),
    ("Associado,", 4.92), ("obrigado", 5.80), ("por", 6.35), ("confiar", 6.62), ("na", 7.02), ("Top", 7.20), ("Brasil!", 7.42), ("Que", 8.32), ("em", 8.42), ("2027", 8.55), ("não", 9.45), ("falte", 9.65), ("saúde,", 10.0), ("não", 10.68), ("falte", 10.88), ("amor,", 11.2),
    ("e", 11.82), ("venham", 11.95), ("muitas", 12.30), ("conquistas!", 12.78), ("E", 13.76), ("em", 13.90), ("cada", 14.08), ("caminho,", 14.32), ("conte", 15.04), ("com", 15.28), ("a", 15.40), ("gente", 15.50), ("ao", 15.70), ("seu", 15.82), ("lado!", 15.96)]
tempo = lambda t: next(ini + t - a for ini, a, z in TRECHOS if a - .02 <= t < z)
M = dict(grato=tempo(2.72), associado=tempo(4.92), marca=tempo(6.55), ano=tempo(8.40), saude=tempo(9.55), amor=tempo(10.78), conquista=tempo(11.90), carro=tempo(13.76), moto=tempo(14.12), caminhao=tempo(14.50), escudo=tempo(14.98), tres=16.5, dois=17.0, um=17.5, vira=VIRA, final=19.95, golpe=26.0)
def voz(quem):
    x = C.trata("voz-felizano"); y = C.trata("voz-felizano-nomes"); o = np.zeros((2, N)); a, z = NOMES[quem]
    for w, ini, a, z in [(x, *t) for t in TRECHOS] + [(y, VIRA, a, z)]: s = w[int(a * SR):int(z * SR)]; s = s * env(len(s), .006, .03); som(o, np.stack([s, s]), ini)
    return o + .02 * (reverb(o, 1) - o)
def musica():
    x = ler(F + "musica-felizano.mp3"); o = np.zeros((2, N + 6 * SR)); k = int(.010 * SR)
    def bloco(de, ate, t):
        i = max(0, int(de * SR) - k); s = x[:, i:int(ate * SR) + k].copy(); r = np.sin(np.linspace(0, np.pi / 2, 2 * k))
        if de: s[:, :2 * k] *= r
        s[:, -2 * k:] *= r[::-1]; som(o, s, max(0, t - (k / SR if de else 0)))
    bloco(0, 8, 0); bloco(6, 29.9, 8); o = o[:, :N]
    return o / np.sqrt((o[:, 5 * SR:13 * SR] ** 2).mean()) * .080
def efeitos():
    e = np.zeros((2, N + 6 * SR)); f = lambda n: ler(f"{F}{n}.mp3"); q = np.arange(int(1.2 * SR)) / SR; grave = np.tanh(1.6 * np.sin(2 * np.pi * np.cumsum(40 + 50 * np.exp(-q / .05)) / SR)) * np.exp(-q / .36); x = f("impacto"); x = norm(x, 1) * env(x.shape[1], .002, .6)
    for t, g in ((M["tres"], .20), (M["dois"], .23), (M["um"], .26), (VIRA, .34), (M["golpe"], .18)): som(e, x, t, g); som(e, np.stack([grave] * 2), t, g * .6)
    som(e, C.sobe(1.5), VIRA - 1.5, .13); som(e, C.sobe(.6), M["ano"] - .6, .05)
    fg = f("fogos"); fg = norm(fg, 1) * env(fg.shape[1], .004, 1.2)
    for t, g in ((M["ano"], .07), (VIRA, .22), (19.5, .10), (M["golpe"], .15)): som(e, fg, t, g)
    for i, k in enumerate(("grato", "associado", "marca", "ano", "saude", "amor", "conquista", "carro", "moto", "caminhao", "escudo", "final")): w = f(("whoosh1", "whoosh2")[i % 2]); som(e, norm(w, .10), M[k] - np.argmax(np.abs(w).max(0)) / SR)
    return e[:, :N]
if __name__ == "__main__":
    json.dump(dict(marcas={k: round(v, 4) for k, v in M.items()}, duracao=DUR, palavras=[[p, round(tempo(t), 3)] for p, t in PALAVRAS]), open(f"{AQUI}/../src/felizano/falas.json", "w"), ensure_ascii=False, indent=1)
    m0, e = musica(), efeitos(); med = pln.Meter(SR); teto = 10 ** (-1.4 / 20); w = int(.004 * SR * 4)
    for quem in NOMES:
        v = voz(quem); en = sosfiltfilt(butter(1, 3, fs=SR, output="sos"), np.abs(v).max(0)); en = np.clip(en / np.percentile(en, 85), 0, 1)
        m = (m0 - .42 * filtro(m0, "bandpass", [500, 4500], 1) * en) * (1 - .28 * en); mix = v + m + e * (1 - .35 * en); q = int(.7 * SR); mix[:, -q:] *= np.cos(np.linspace(0, np.pi / 2, q)) ** .8
        for _ in range(4):
            mix *= 10 ** ((-14 - med.integrated_loudness(mix.T)) / 20); up = resample_poly(mix, 4, 1, axis=1); need = np.minimum(1, teto / np.maximum(np.abs(up).max(0), 1e-9)); need = uniform_filter1d(minimum_filter1d(need, 2 * w + 1), w); mix = resample_poly(up * need, 1, 4, axis=1)[:, :N]
        sf.write(f"{AQUI}/../public/audio/felizano-{quem}.flac", mix.T, SR, subtype="PCM_24")
        r = lambda x, a, z: round(20 * np.log10(np.sqrt((x[:, int(a * SR):int(z * SR)] ** 2).mean()) + 1e-9), 1); print(quem, "LUFS", round(med.integrated_loudness(mix.T), 2), "pico", round(20 * np.log10(np.abs(resample_poly(mix, 4, 1, axis=1)).max()), 2), [(r(v, *t), r(m, *t), r(e, *t)) for t in ((.2, 4.6), (5.1, 7.9), (8.5, 13.6), (13.9, 16.2), (18, 19.5), (20, 23.4))])
    print({k: round(x, 2) for k, x in M.items()})
