"""Som da prévia (5 s): voz da ElevenLabs em primeiro plano, piano e cordas gravados, efeitos discretos."""
import glob, os, re, subprocess
import numpy as np, soundfile as sf
from scipy.signal import butter, sosfilt, sosfiltfilt, fftconvolve, resample_poly
AQUI = os.path.dirname(os.path.abspath(__file__)); SR = 48000; DUR = 5.0; N = int(DUR * SR); rng = np.random.default_rng(5)
SEMI = {n: i for i, n in enumerate(["C", "Cs", "D", "Ds", "E", "F", "Fs", "G", "Gs", "A", "As", "B"])}
def midi(n): m = re.match(r"([A-G]s?)(\d)", n); return SEMI[m[1]] + 12 * (int(m[2]) + 1)
def ler(p):
    r = subprocess.run(["ffmpeg", "-v", "error", "-i", p, "-f", "f32le", "-ac", "2", "-ar", str(SR), "-"], capture_output=True, check=True).stdout; return np.frombuffer(r, np.float32).reshape(-1, 2).T.astype(float).copy()
BANCO = {i: {midi(os.path.basename(p)[:-4]): p for p in glob.glob(f"{AQUI}/amostras/{i}/*.*")} for i in ("piano", "cello", "violin", "contrabass")}; CACHE = {}
def nota(inst, n, d, desafina=0.):
    m = midi(n); base = min(BANCO[inst], key=lambda k: (abs(k - m), k)); p = BANCO[inst][base]
    if p not in CACHE: x = ler(p); i = np.argmax(np.abs(x).max(0) > .01 * np.abs(x).max()); CACHE[p] = x[:, max(0, i - 40):] / np.sqrt((x[:, i:i + SR] ** 2).mean())
    x = CACHE[p]; k = 2 ** ((m - base + desafina / 100) / 12); q = np.arange(0, min(x.shape[1] - 1, d * SR * k), k); return np.stack([np.interp(q, np.arange(x.shape[1]), c) for c in x])
def env(n, a, r): e = np.ones(n); na, nr = min(n, int(a * SR)), min(n, int(r * SR)); e[:na] = np.sin(np.linspace(0, np.pi / 2, na)) ** 2; e[n - nr:] *= np.cos(np.linspace(0, np.pi / 2, nr)) ** 2; return e
def som(alvo, x, t, g=1., pan=0.):
    i = int(t * SR); x = x[:, max(0, -i):]; i = max(0, i); n = min(x.shape[1], alvo.shape[1] - i)
    if n > 0: a = (pan + 1) * np.pi / 4; alvo[:, i:i + n] += g * x[:, :n] * np.array([[np.cos(a)], [np.sin(a)]]) * 1.414
def filtro(x, tipo, f, o=2): return sosfilt(butter(o, f, tipo, fs=SR, output="sos"), x, axis=-1)
def sala(t60=2.4, pre=.024, corte=5200):
    t = np.arange(int(t60 * SR)) / SR; h = rng.standard_normal((2, len(t))) * 10 ** (-3 * t / t60) * np.minimum(1, t / .012); h = filtro(filtro(h, "lowpass", corte), "highpass", 170); h /= np.sqrt((h ** 2).sum(1, keepdims=True)); return np.pad(h, ((0, 0), (int(pre * SR), 0)))
SALA = sala()
def reverb(x, m): return x + m * np.stack([fftconvolve(c, h)[:x.shape[1]] for c, h in zip(x, SALA)])
def cordas(alvo, inst, n, t, d, g, a=.7, r=.8, pan=0.):
    for j, (des, dp) in enumerate(((-7, -.28), (0, .0), (6, .3))):                       # três arcos levemente desencontrados
        x = nota(inst, n, d + .1 * j, des); som(alvo, x * env(x.shape[1], a + .09 * j, r), t + .035 * j, g / 1.8, np.clip(pan + dp, -1, 1))

# cortes: porta 1,75 (batida 2,15), painel 2,45, frente 3,35
def musica():
    p, c = np.zeros((2, N + SR)), np.zeros((2, N + SR))
    # Ré menor que se abre em Si bemol e Fá: peso, depois confiança
    for t, n, v in ((.10, "D3", .55), (.10, "A3", .32), (.75, "F4", .50), (1.35, "E4", .36), (1.75, "As2", .50), (1.75, "F3", .30), (2.10, "D4", .42), (2.75, "C4", .32), (3.35, "F2", .72), (3.35, "C3", .50), (3.35, "A3", .42), (3.36, "F4", .62), (3.36, "A4", .50), (4.05, "C5", .46), (4.55, "G4", .34)):
        x = nota("piano", n, 5); som(p, x * env(x.shape[1], .001, .3), t, v * .11, (midi(n) - 62) / 60)
    for n, t, d, g, i in (("D2", .3, 1.9, .034, "contrabass"), ("D3", .5, 1.7, .030, "cello"), ("As2", 1.85, 1.9, .034, "cello"), ("F3", 1.95, 1.8, .026, "cello"), ("F2", 3.25, 2.4, .056, "contrabass"), ("C3", 3.22, 2.4, .046, "cello"), ("A3", 3.22, 2.4, .038, "cello"), ("F4", 3.20, 2.4, .030, "violin"), ("C5", 3.26, 2.4, .020, "violin")): cordas(c, i, n, t, d, g)
    return (reverb(filtro(p, "lowpass", 7500), .34) + reverb(filtro(c, "lowpass", 5200), .42))[:, :N]
def norm(x, pico): return x / np.abs(x).max() * pico
def efeitos():
    e = np.zeros((2, N + SR)); t = np.arange(N + SR) / SR
    ar = filtro(filtro(rng.standard_normal((2, N + SR)), "lowpass", 420, 3), "highpass", 45); e += ar / np.abs(ar).max() * .020 * np.clip(t / .3, 0, 1)                       # ar da garagem
    f = norm(ler(f"{AQUI}/fontes/farol.mp3"), .11); som(e, filtro(f, "highpass", 90)[:, :int(1.3 * SR)] * env(int(min(f.shape[1], 1.3 * SR)), .005, .5), .74)
    p = ler(f"{AQUI}/fontes/porta.mp3"); golpe = np.argmax(np.abs(p).max(0)) / SR; som(e, norm(p, .40), 2.15 - golpe)
    m = norm(ler(f"{AQUI}/fontes/motor.mp3"), .24); som(e, m * env(m.shape[1], .02, .9), 2.42)
    s = np.sin(2 * np.pi * np.cumsum(38 + 34 * np.exp(-np.arange(int(1.4 * SR)) / SR / .05)) / SR) * np.exp(-np.arange(int(1.4 * SR)) / SR / .42); s = np.tanh(1.6 * s) + .5 * filtro(np.tanh(4 * s), "bandpass", [110, 420]); som(e, np.stack([s, s]) * .15, 3.35)          # grave que apresenta o carro
    return e[:, :N]
def voz():
    x = ler(f"{AQUI}/fontes/voz-previa.mp3").mean(0); i, j = int(2.36 * SR), int(2.62 * SR); k = int(.012 * SR)      # encurta a respiração do meio, sem tocar nas palavras
    x = np.r_[x[:i], x[i:i + k] * np.linspace(1, 0, k) + x[j:j + k] * np.linspace(0, 1, k), x[j + k:]]
    x = filtro(x, "highpass", 75); corpo = filtro(x, "bandpass", [130, 260], 1); brilho = filtro(x, "highpass", 5200, 1); x = x + .10 * corpo + .16 * brilho
    e = np.sqrt(np.maximum(sosfiltfilt(butter(1, 14, fs=SR, output="sos"), x ** 2), 1e-9)); g = np.minimum(1, (e / .085) ** (1 / 2.6 - 1)); x = x * np.minimum(g, 1); x = x / np.sqrt((x[np.abs(x) > .01] ** 2).mean()) * .125
    o = np.zeros((2, N)); som(o, np.stack([x, x]) / 1., INICIO, 1.0); return o + .035 * (reverb(o, 1) - o)
INICIO = .62
if __name__ == "__main__":
    v, m, e = voz(), musica() * .46, efeitos()
    en = sosfiltfilt(butter(1, 2.2, fs=SR, output="sos"), np.abs(v).max(0)); duck = 1 - .42 * np.clip(en / np.percentile(en, 92), 0, 1); mix = v + m * duck + e * (1 - .25 * np.clip(en / np.percentile(en, 92), 0, 1)); fim = np.ones(N); q = int(.22 * SR); fim[-q:] = np.cos(np.linspace(0, np.pi / 2, q)) ** .8; mix = mix * fim
    import pyloudnorm as pln
    med = pln.Meter(SR); 
    for _ in range(4):
        mix *= 10 ** ((-14 - med.integrated_loudness(mix.T)) / 20); up = resample_poly(mix, 4, 1, axis=1); teto = 10 ** (-1.4 / 20); pk = np.abs(up).max(0); need = np.minimum(1, teto / np.maximum(pk, 1e-9)); w = int(.004 * SR * 4); from_scipy = __import__("scipy.ndimage", fromlist=["x"]); need = from_scipy.uniform_filter1d(from_scipy.minimum_filter1d(need, 2 * w + 1), w); mix = resample_poly(up * need, 1, 4, axis=1)[:, :N]
    out = os.path.join(AQUI, "..", "public", "audio"); os.makedirs(out, exist_ok=True); sf.write(f"{out}/previa.flac", mix.T, SR, subtype="PCM_24"); sf.write(f"{out}/previa-voz.flac", np.clip(v, -1, 1).T, SR, subtype="PCM_24")
    r = lambda x: 20 * np.log10(np.sqrt((x ** 2).mean()) + 1e-9); f = slice(int(.8 * SR), int(4.4 * SR)); print("LUFS", round(med.integrated_loudness(mix.T), 2), "pico", round(20 * np.log10(np.abs(resample_poly(mix, 4, 1, axis=1)).max()), 2), "voz/música/efeitos", [round(r(q[:, f]), 1) for q in (v, m * duck, e)])
