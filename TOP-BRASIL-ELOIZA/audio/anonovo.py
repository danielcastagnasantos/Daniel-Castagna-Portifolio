"""Som do story de último dia do ano (26 s): locução empolgada, música de virada a 128 por minuto e efeitos.
   python audio/anonovo.py     grava public/audio/anonovo.flac, anonovo-voz.flac e src/anonovo/falas.json (tempos do filme)"""
import json, os, sys
AQUI = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, AQUI); sys.argv = sys.argv[:1]
import numpy as np, soundfile as sf, pyloudnorm as pln
from scipy.signal import butter, sosfiltfilt, resample_poly
from scipy.ndimage import uniform_filter1d, minimum_filter1d
import comercial as C
from base import SR, ler, filtro, env, som, reverb, norm
DUR = 26.0; N = int(DUR * SR); T = 60 / 128; F = f"{AQUI}/fontes/"; b = lambda n: n * T
TRECHOS = [(.15, 0., 3.22), (3.70, 3.51, 6.35), (6.58, 6.36, 8.15), (8.64, 8.36, 9.56), (9.96, 9.63, 11.20), (11.70, 11.50, 16.72), (16.98, 16.86, 18.62), (18.98, 18.85, 22.30)]
PALAVRAS = [("Último", .06), ("dia", .44), ("do", .62), ("ano!", .82), ("E", 1.42), ("olha", 1.66), ("o", 1.84), ("que", 1.92), ("a", 2.02), ("Top", 2.14), ("Brasil", 2.32), ("liberou:", 2.68),
    ("50%", 3.56), ("de", 4.52), ("desconto", 4.74), ("na", 5.18), ("taxa", 5.40), ("de", 5.69), ("adesão!", 5.82), ("É", 6.46), ("metade", 6.70), ("do", 7.30), ("preço!", 7.52), ("E", 8.40), ("a", 8.48), ("primeira", 8.56), ("mensalidade?", 8.86),
    ("Só", 9.68), ("em", 9.98), ("10", 10.16), ("de", 10.42), ("fevereiro!", 10.56), ("Carro,", 11.54), ("moto,", 12.0), ("caminhão", 12.46), ("ou", 12.90), ("bike", 13.14), ("elétrica:", 13.44), ("comece", 14.14), ("2027", 14.56), ("protegendo", 15.38), ("o", 16.12), ("que", 16.20), ("é", 16.28), ("seu!", 16.42),
    ("Mas", 16.92), ("corre,", 17.22), ("que", 17.70), ("é", 17.80), ("só", 17.92), ("hoje!", 18.18), ("Chama", 18.92), ("a", 19.16), ("Thays", 19.28), ("Miranda", 19.46), ("no", 19.74), ("WhatsApp", 19.92), ("e", 20.30), ("garante", 20.52), ("o", 20.90), ("seu", 21.0), ("desconto,", 21.14), ("agora!", 21.72)]
tempo = lambda t: next(ini + t - a for ini, a, z in TRECHOS if a - .02 <= t < z)
M = dict(liberou=1.55, oferta=b(8), metade=tempo(6.46), partiu=tempo(6.74), pergunta=tempo(8.40), so=tempo(9.68), dez=tempo(10.16), carro=tempo(11.54), moto=tempo(12.0), caminhao=tempo(12.46), bike=tempo(12.98), ano=tempo(14.14), vira=tempo(14.90), escudo=tempo(15.38), corre=b(36), hoje=tempo(18.18), chama=b(40), final=b(43), golpe=b(52))
def voz():
    x = C.trata("voz-anonovo"); o = np.zeros((2, N))
    for ini, a, z in TRECHOS: s = x[int(a * SR):int(z * SR)]; s = s * env(len(s), .006, .03); som(o, np.stack([s, s]), ini)
    return o + .02 * (reverb(o, 1) - o)
def musica():
    x = ler(F + "musica-anonovo.mp3"); o = np.zeros((2, N + 4 * SR)); k = int(.010 * SR)
    def bloco(de, ate, t, g=1.):
        i, n = max(0, int(b(de) * SR) - k), int(b(ate - de) * SR) + 2 * k; s = x[:, i:i + n].copy(); r = np.sin(np.linspace(0, np.pi / 2, 2 * k)); s[:, :2 * k] *= r; s[:, -2 * k:] *= r[::-1]; som(o, s * g, max(0, b(t) - k / SR))
    bloco(8, 16, 0, 1.75); bloco(16, 32, 8); bloco(16, 28, 24); bloco(32, 55, 36); o = o[:, :N]; t = np.arange(N) / SR
    ab = np.interp(t, [b(33.9), b(34.1), b(35.7), b(36)], [0, .9, 1, 0]); o = o * (1 - ab) + 1.2 * filtro(o, "lowpass", 500) * ab      # respira antes do "mas corre"
    return o / np.sqrt((o[:, 5 * SR:13 * SR] ** 2).mean()) * .088
def efeitos():
    e = np.zeros((2, N + 6 * SR)); f = lambda n: ler(f"{F}{n}.mp3"); q = np.arange(int(.09 * SR)) / SR; tac = (np.sin(2 * np.pi * 1250 * q) * np.exp(-q / .012) + .6 * np.sin(2 * np.pi * 2600 * q) * np.exp(-q / .006))
    for i in range(1, 8): som(e, np.stack([tac] * 2), b(i), .055 + .010 * i)          # contagem até a virada
    for i in range(72, 80): som(e, np.stack([tac] * 2), b(i / 2), .075)               # cronômetro
    for t, d, g in ((M["oferta"], 1.9, .13), (M["corre"], .95, .10), (M["final"], .7, .06), (M["ano"], .6, .05)): som(e, C.sobe(d), t - d, g)
    q = np.arange(int(1.2 * SR)) / SR; grave = np.tanh(1.6 * np.sin(2 * np.pi * np.cumsum(40 + 50 * np.exp(-q / .05)) / SR)) * np.exp(-q / .36); x = f("impacto"); x = norm(x, 1) * env(x.shape[1], .002, .6)
    for t, g in ((M["oferta"], .30), (M["dez"], .18), (M["ano"], .14), (M["corre"], .24), (M["hoje"], .24), (M["final"], .20), (M["golpe"], .20)): som(e, x, t, g); som(e, np.stack([grave] * 2), t, g * .6)
    fg = f("fogos"); fg = norm(fg, 1) * env(fg.shape[1], .004, 1.2)
    for t, g in ((M["oferta"], .17), (M["vira"], .17), (M["final"], .12)): som(e, fg, t, g)
    mo = f("moeda"); som(e, norm(mo, .22) * env(mo.shape[1], .003, .3), M["partiu"] - np.argmax(np.abs(mo).max(0) > .3 * np.abs(mo).max()) / SR)
    for i, k in enumerate(("liberou", "metade", "pergunta", "so", "carro", "moto", "caminhao", "bike", "escudo", "chama")): w = f(("whoosh1", "whoosh2")[i % 2]); som(e, norm(w, .13), M[k] - np.argmax(np.abs(w).max(0)) / SR)
    return e[:, :N]
if __name__ == "__main__":
    json.dump(dict(marcas={k: round(v, 4) for k, v in M.items()}, duracao=DUR, palavras=[[p, round(tempo(t), 3)] for p, t in PALAVRAS]), open(f"{AQUI}/../src/anonovo/falas.json", "w"), ensure_ascii=False, indent=1)
    v, m, e = voz(), musica(), efeitos(); en = sosfiltfilt(butter(1, 3, fs=SR, output="sos"), np.abs(v).max(0)); en = np.clip(en / np.percentile(en, 85), 0, 1)
    meio = filtro(m, "bandpass", [500, 4500], 1); m = (m - .42 * meio * en) * (1 - .28 * en); mix = v + m + e * (1 - .35 * en); q = int(.5 * SR); mix[:, -q:] *= np.cos(np.linspace(0, np.pi / 2, q)) ** .8
    med = pln.Meter(SR); teto = 10 ** (-1.4 / 20); w = int(.004 * SR * 4)
    for _ in range(4):
        mix *= 10 ** ((-14 - med.integrated_loudness(mix.T)) / 20); up = resample_poly(mix, 4, 1, axis=1); need = np.minimum(1, teto / np.maximum(np.abs(up).max(0), 1e-9)); need = uniform_filter1d(minimum_filter1d(need, 2 * w + 1), w); mix = resample_poly(up * need, 1, 4, axis=1)[:, :N]
    out = f"{AQUI}/../public/audio"; sf.write(f"{out}/anonovo.flac", mix.T, SR, subtype="PCM_24"); sf.write(f"{out}/anonovo-voz.flac", np.clip(v, -1, 1).T, SR, subtype="PCM_24")
    r = lambda x: round(20 * np.log10(np.sqrt((x ** 2).mean()) + 1e-9), 1); print("LUFS", round(med.integrated_loudness(mix.T), 2), "pico", round(20 * np.log10(np.abs(resample_poly(mix, 4, 1, axis=1)).max()), 2))
    for a, z in ((.2, 3.3), (3.8, 6.4), (6.7, 8.2), (10, 11.4), (11.8, 16.8), (17, 18.6), (19, 22.3), (22.5, 24.3)): s = slice(int(a * SR), int(z * SR)); print(a, z, "voz/música/efeitos", r(v[:, s]), r(m[:, s]), r(e[:, s]))
    print({k: round(x, 2) for k, x in M.items()})
