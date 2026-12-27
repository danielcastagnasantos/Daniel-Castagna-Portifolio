"""Som do comercial (26,5 s): locução masculina, música animada a 120 por minuto e efeitos. O corte do filme cai na batida.
   python audio/comercial.py          grava public/audio/comercial.flac, comercial-voz.flac e src/falas.json
   python audio/comercial.py thays    a mesma peça com o nome da outra consultora: comercial-thays.flac e comercial-thays-voz.flac"""
import json, os, sys
import numpy as np, soundfile as sf
from scipy.signal import butter, sosfiltfilt, resample_poly
from scipy.ndimage import uniform_filter1d, minimum_filter1d
AQUI = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, AQUI)
import base as P
from base import SR, ler, filtro, env, som, reverb, norm
DUR = 26.5; N = int(DUR * SR)
F = f"{AQUI}/fontes/"
# (entrada no filme, início e fim na gravação)
TRECHOS = [(.45, 0., 2.95), (4.08, 3.10, 7.25), (8.35, 7.31, 12.74), (14.05, 12.83, 16.94), (18.58, 17.03, 20.84), (22.55, 20.92, 22.78)]
# as duas últimas frases (as do nome) vêm da gravação da consultora; o resto do filme não muda
TROCA = dict(thays=("voz-gabriel-thays", [(18.55, 16.88, 20.98), (22.72, 21.17, 22.80)]))
QUEM = sys.argv[1] if len(sys.argv) > 1 else "eloiza"
PALAVRAS = [("Você", .02), ("sabe", .36), ("o", .70), ("quanto", .99), ("trabalhou", 1.26), ("para", 1.76), ("chegar", 1.94), ("até", 2.20), ("aqui.", 2.42),
    ("Seu", 3.16), ("veículo", 3.38), ("faz", 3.76), ("parte", 4.08), ("da", 4.32), ("sua", 4.46), ("rotina,", 4.62), ("do", 5.30), ("seu", 5.40), ("trabalho", 5.54), ("e", 6.19), ("dos", 6.28), ("seus", 6.40), ("planos.", 6.66),
    ("Com", 7.37), ("a", 7.50), ("Top", 7.62), ("Brasil,", 7.82), ("você", 8.46), ("encontra", 8.64), ("proteção", 9.04), ("para", 9.60), ("sua", 9.80), ("bike", 10.0), ("elétrica,", 10.26), ("moto,", 10.97), ("carro", 11.46), ("ou", 11.91), ("caminhão.", 12.06),
    ("Porque,", 12.88), ("diante", 13.42), ("de", 13.70), ("um", 13.82), ("imprevisto,", 13.92), ("faz", 14.60), ("toda", 15.04), ("a", 15.30), ("diferença", 15.40), ("ter", 15.90), ("com", 16.06), ("quem", 16.22), ("contar.", 16.36),
    ("Fale", 17.07), ("agora", 17.32), ("com", 17.66), ("a", 17.82), ("Eloiza,", 17.92), ("da", 18.48), ("Top", 18.65), ("Brasil,", 18.86), ("e", 19.38), ("solicite", 19.50), ("sua", 19.94), ("cotação.", 20.10), ("Proteja", 20.97), ("o", 21.50), ("que", 21.58), ("você", 21.68), ("conquistou.", 21.98)]
def tempo(t): return next(ini + t - a for ini, a, b in TRECHOS if a - .01 <= t < b)
# ---- pontos de corte, todos na batida (meio segundo); o Remotion lê os mesmos números em src/falas.json
M = dict(porta=1.1, batida=1.5, partida=1.75, frontal=2.5, c2=4., moto=5., bike=6., cam=7., c3=8., i1=11., i2=12., i3=12.5, i4=13., c4=14., at=16., c5=18.5, fim=24.5, tics=[16.25, 16.6, 16.95])
def trata(nome):
    x = ler(f"{F}{nome}.mp3").mean(0); x = filtro(x, "highpass", 70); x = x + .22 * filtro(x, "bandpass", [100, 230], 1) + .06 * filtro(x, "highpass", 5200, 1)     # mais corpo
    e = np.sqrt(np.maximum(sosfiltfilt(butter(1, 14, fs=SR, output="sos"), x ** 2), 1e-9)); x = x * np.minimum((e / .085) ** (1 / 2.8 - 1), 1); x = x / np.sqrt((x[np.abs(x) > .01] ** 2).mean()) * .135; return x
def voz():
    x = trata("voz-gabriel"); o = np.zeros((2, N)); partes = [(x, t) for t in TRECHOS]
    if QUEM in TROCA: nome, novas = TROCA[QUEM]; y = trata(nome); partes = partes[:4] + [(y, t) for t in novas]
    for x, (ini, a, b) in partes: s = x[int(a * SR):int(b * SR)]; s = s * env(len(s), .006, .03); som(o, np.stack([s, s]), ini)
    return o + .025 * (reverb(o, 1) - o)
def musica():
    x = ler(F + "musica.mp3"); FORTE, FIM = 8.245, 24.246; o = np.zeros((2, N + SR)); k = int(.012 * SR)
    def bloco(de, ate, t, g=1.):                                 # emendas de 12 ms, sempre em cima do bumbo
        i, n = int(de * SR) - k, int((ate - de) * SR) + 2 * k; b = x[:, i:i + n].copy(); r = np.sin(np.linspace(0, np.pi / 2, 2 * k)); b[:, :2 * k] *= r; b[:, -2 * k:] *= r[::-1]; som(o, b * g, t - k / SR if t else 0)
    bloco(FORTE - 4 + k / SR, FORTE, 0, 2.1); bloco(FORTE, FORTE + 14.5, 4); bloco(FIM - 6, FIM + 2.6, 18.5)
    o = o[:, :N]; t = np.arange(N) / SR                          # "imprevistos": a música abafa e volta com tudo no atendimento
    ab = np.interp(t, [13.98, 14.06, 15.3, 15.98, 16.0], [0, 1, 1, .35, 0]); o = o * (1 - ab) + 1.25 * filtro(o, "lowpass", 520) * ab
    return o / np.sqrt((o[:, 5 * SR:13 * SR] ** 2).mean()) * .085
def sobe(d, a=300, b=6000): n = int(d * SR); x = P.rng.standard_normal((2, n)); q = np.linspace(0, 1, n); return norm(filtro(filtro(x, "highpass", a), "lowpass", b), 1) * q ** 3 * np.minimum(1, (1 - q) / .04)
def efeitos():
    e = np.zeros((2, N + 4 * SR)); f = lambda n: ler(f"{F}{n}.mp3")
    def pega(n, t, pico, d=9., r=.35): x = f(n)[:, :int(d * SR)]; som(e, norm(x, pico) * env(x.shape[1], .02, r), t)
    pega("farol", .12, .13, 1., .5); p = f("porta"); som(e, norm(p, .42), M["batida"] - np.argmax(np.abs(p).max(0)) / SR); pega("motor", M["partida"], .30, 2.4, .7)
    for t, d, g in ((M["c2"], 1.4, .075), (M["c3"], .6, .05), (M["at"], 1.2, .075), (M["c5"], .9, .065)): som(e, sobe(d), t - d, g)
    q = np.arange(int(1.2 * SR)) / SR; grave = np.tanh(1.6 * np.sin(2 * np.pi * np.cumsum(40 + 50 * np.exp(-q / .05)) / SR)) * np.exp(-q / .36); x = f("impacto"); x = norm(x, 1) * env(x.shape[1], .002, .6)
    for t, g in ((M["frontal"], .15), (M["c2"], .22), (M["c3"], .15), (M["c4"], .20), (M["at"], .14), (M["c5"], .24), (M["fim"], .18)): som(e, x, t, g); som(e, np.stack([grave] * 2), t, g * .6)
    pega("carro", M["c2"] + .2, .10, 1.); pega("moto", M["moto"] - .05, .17, 1.2, .5); pega("bike", M["bike"], .10, 1.); pega("caminhao", M["cam"], .17, 1.2, .5)
    for n, t in zip(("whoosh2", "whoosh1", "whoosh2", "whoosh1", "whoosh2", "whoosh1"), (M["moto"], M["bike"], M["cam"], M["i2"], M["i3"], M["i4"])): x = f(n); som(e, norm(x, .11), t - np.argmax(np.abs(x).max(0)) / SR)
    q = np.arange(int(.06 * SR)) / SR; tic = np.sin(2 * np.pi * 1900 * q) * np.exp(-q / .009) + .5 * np.sin(2 * np.pi * 3100 * q) * np.exp(-q / .005)
    for t in M["tics"]: som(e, np.stack([tic, tic]), t, .05)
    return e[:, :N]
if __name__ == "__main__":
    if QUEM == "eloiza": json.dump(dict(marcas=M, duracao=DUR, palavras=[[p, round(tempo(t), 3)] for p, t in PALAVRAS]), open(f"{AQUI}/../src/falas.json", "w"), ensure_ascii=False, indent=1)
    v, m, e = voz(), musica(), efeitos(); en = sosfiltfilt(butter(1, 3, fs=SR, output="sos"), np.abs(v).max(0)); en = np.clip(en / np.percentile(en, 85), 0, 1)
    meio = filtro(m, "bandpass", [500, 4500], 1); m = (m - .42 * meio * en) * (1 - .30 * en); mix = v + m + e * (1 - .35 * en); q = int(.5 * SR); mix[:, -q:] *= np.cos(np.linspace(0, np.pi / 2, q)) ** .8    # a música abre espaço só onde a voz fala
    import pyloudnorm as pln
    med = pln.Meter(SR); teto = 10 ** (-1.4 / 20); w = int(.004 * SR * 4)
    for _ in range(4):
        mix *= 10 ** ((-14 - med.integrated_loudness(mix.T)) / 20); up = resample_poly(mix, 4, 1, axis=1); need = np.minimum(1, teto / np.maximum(np.abs(up).max(0), 1e-9)); need = uniform_filter1d(minimum_filter1d(need, 2 * w + 1), w); mix = resample_poly(up * need, 1, 4, axis=1)[:, :N]
    out = f"{AQUI}/../public/audio"; os.makedirs(out, exist_ok=True); base = "comercial" + (f"-{QUEM}" if QUEM in TROCA else ""); sf.write(f"{out}/{base}.flac", mix.T, SR, subtype="PCM_24"); sf.write(f"{out}/{base}-voz.flac", np.clip(v, -1, 1).T, SR, subtype="PCM_24")
    r = lambda x: round(20 * np.log10(np.sqrt((x ** 2).mean()) + 1e-9), 1); print("LUFS", round(med.integrated_loudness(mix.T), 2), "pico", round(20 * np.log10(np.abs(resample_poly(mix, 4, 1, axis=1)).max()), 2), "duração", N / SR)
    for a, b in ((.5, 3.3), (4.1, 8), (8.4, 13.6), (14.1, 18), (18.6, 22.2), (22.6, 24.2)): s = slice(int(a * SR), int(b * SR)); print(a, b, "voz/música/efeitos", r(v[:, s]), r(m[:, s]), r(e[:, s]))
