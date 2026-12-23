"""Instrumentos da trilha. Síntese aditiva e por ruído, sem samples de terceiros."""
import numpy as np
from scipy.signal import butter, fftconvolve, sosfilt, sosfiltfilt

SR = 48000
rng = np.random.default_rng(27)
NOTA = {n: i for i, n in enumerate(['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'Bb', 'B'])}


def hz(n):
    """'A4' → 440"""
    i = 2 if n[1] in '#b' else 1; return 440 * 2 ** ((NOTA[n[:i]] + 12 * (int(n[i:]) + 1) - 69) / 12)


def T(d): return np.arange(int(d * SR)) / SR
def filtro(x, tipo, f, ordem=2): return sosfilt(butter(ordem, f, tipo, fs=SR, output='sos'), x, axis=-1)
def env(d, a=.005, r=.05, forma=1.0):
    n = int(d * SR); e = np.ones(n); na, nr = max(1, int(a * SR)), max(1, int(r * SR)); e[:na] = np.linspace(0, 1, na) ** forma; e[-nr:] *= np.linspace(1, 0, nr) ** 1.6; return e


def estereo(x, pan=0.0):
    a = (pan + 1) * np.pi / 4; return np.stack([x * np.cos(a), x * np.sin(a)]) * 1.4142


def bumbo(f=47, d=.5, topo=120, corpo=.17, estalo=.35):
    t = T(d); fr = f + topo * np.exp(-t / .016) + 34 * np.exp(-t / .07); x = np.sin(2 * np.pi * np.cumsum(fr) / SR) * np.exp(-t / corpo) * np.minimum(1, t / .0012)
    x = np.tanh(1.9 * x) / .95; c = filtro(rng.standard_normal(len(t)), 'highpass', 2400) * np.exp(-t / .0035) * estalo * .5
    x += filtro(np.tanh(3.2 * x), 'bandpass', [170, 900]) * .16    # presença para alto-falante de celular
    return estereo((x + c) * env(d, .0005, .06))


def pulso_grave(d=1.1, f=41, k=1.0):
    """batida de coração do estúdio: grave longo com harmônicos audíveis no celular"""
    t = T(d); fr = f + 58 * np.exp(-t / .03); s = np.sin(2 * np.pi * np.cumsum(fr) / SR); e = np.exp(-t / .3) * np.minimum(1, t / .004)
    x = np.tanh(1.5 * s) * e * .8 + filtro(np.tanh(4 * s) * e, 'bandpass', [110, 520]) * .62 * k
    return estereo(x * env(d, .002, .2))


def palma(d=.32):
    t = T(d); n = rng.standard_normal((2, len(t))); e = np.exp(-t / .055)
    for q in (.0, .011, .021): e += .8 * np.exp(-np.abs(t - q) / .0032)
    return filtro(filtro(n, 'highpass', 1100), 'lowpass', 8200) * e * .28 * env(d, .001, .08)


def chimbal(d=.09, k=.018, f=8200):
    t = T(d); return filtro(rng.standard_normal((2, len(t))) * .6 + rng.standard_normal(len(t)) * .5, 'highpass', f, 3) * np.exp(-t / k) * .3 * env(d, .0008, .02)


def dedilhado(f, d=.9, brilho=1.0, corpo=.42, det=3.5):
    """corda eletrônica: cada harmônico cai mais rápido que o anterior, como um filtro fechando"""
    t = T(d); H = int(min(26, 15000 / f)); out = []
    for s in (-1, 1):
        x = np.zeros(len(t)); g = f * 2 ** (s * det / 1200)
        for h in range(1, H + 1): x += np.sin(2 * np.pi * g * h * t + h * 1.7 + s) / h ** 1.05 * np.exp(-t * (1 / corpo + h * 2.6 / brilho)) * (1 if h % 2 else .72)
        out.append(x)
    return np.stack(out) * env(d, .0015, .1) * .5


def colchao(notas, d, fc=900, a=.5, r=.7, largura=9, res=0.0):
    """pad de serras desafinadas; fc é o corte do filtro (pode ser função do tempo)"""
    t = T(d); out = np.zeros((2, len(t))); fcs = fc(t) if callable(fc) else np.full(len(t), float(fc)); passo = 240; tb = t[::passo]; fb = fcs[::passo]
    for n in notas:
        f = hz(n) if isinstance(n, str) else n; H = int(min(34, 9000 / f))
        for v in range(4):
            g = f * 2 ** ((v - 1.5) * largura / 1.5 / 1200); p = (-.75, .4, -.4, .75)[v]; l, rr = np.cos((p + 1) * np.pi / 4), np.sin((p + 1) * np.pi / 4)
            fase = 2 * np.pi * (g * t + .0009 * g * np.sin(2 * np.pi * (.21 + .07 * v) * t + v) / 6)
            x = np.zeros(len(t))
            for h in range(1, H + 1):
                ab = 1 / np.sqrt(1 + (h * g / fb) ** 5)
                if ab.max() < 2e-3: break
                x += np.sin(h * fase + rng.uniform(0, 6.28)) / h * np.interp(t, tb, ab)
            out += np.stack([x * l, x * rr])
    return out * env(d, a, r, 1.4) * .16 / np.sqrt(len(notas))


def baixo(f, d, k=1.0):
    t = T(d); s = np.sin(2 * np.pi * f * t); x = np.tanh(1.5 * s) * .9 + (np.sin(4 * np.pi * f * t) * .34 + np.sin(6 * np.pi * f * t) * .2 + np.sin(8 * np.pi * f * t) * .1) * np.exp(-t / .22) * k
    return estereo(x * env(d, .006, .045))


def vidro(f, d=2.4, k=1.0, corpo=1.0):
    """sino de vidro da assinatura"""
    t = T(d); out = np.zeros((2, len(t)))
    for m, a, q, p in ((1, 1, .95, 0), (2.0, .42, .6, .3), (3.0, .26, .38, -.3), (4.17, .15, .2, .5), (5.43, .1, .12, -.5), (8.2, .05, .05, .2)):
        if m * f < 17000: out += estereo(np.sin(2 * np.pi * m * f * t + m) * np.exp(-t / (q * corpo)) * a, p * .6)
    toque = filtro(rng.standard_normal(len(t)), 'bandpass', [3000, 9000]) * np.exp(-t / .004) * .12
    return (out + toque) * np.minimum(1, t / .0015) * env(d, .001, .2) * .42 * k


def ruido_varre(d, f0, f1, q=.55, forma=2.0):
    """ruído com banda que sobe (riser) ou desce (queda)"""
    n = int(d * SR); x = rng.standard_normal((2, n)); L = 2048; hop = 512; w = np.hanning(L); pad = np.pad(x, ((0, 0), (L, L))); y = np.zeros_like(pad); fr = np.fft.rfftfreq(L, 1 / SR); norma = np.zeros(pad.shape[1])
    for i in range(0, pad.shape[1] - L, hop):
        k = np.clip((i - L / 2) / n, 0, 1) ** forma; fc = f0 * (f1 / f0) ** k; m = np.exp(-.5 * (np.log2(np.maximum(fr, 1) / fc) / q) ** 2)
        y[:, i:i + L] += np.fft.irfft(np.fft.rfft(pad[:, i:i + L] * w) * m) * w; norma[i:i + L] += w ** 2
    y = y / np.maximum(norma, 1e-3); y = y[:, L:L + n]; return y / (np.abs(y).max() + 1e-9)


def tom_varre(d, f0, f1, vozes=5, forma=1.5):
    t = T(d); k = (t / d) ** forma; out = np.zeros((2, len(t)))
    for v in range(vozes):
        f = f0 * (f1 / f0) ** k * 2 ** ((v - vozes / 2) * 7 / 1200); ph = 2 * np.pi * np.cumsum(f) / SR; x = sum(np.sin(h * ph + v * h) / h for h in range(1, 6)); out += estereo(x, (v / (vozes - 1) - .5) * 1.6)
    return out / vozes * .4


def estrondo(d=2.6, f=34, k=1.0):
    t = T(d); s = np.sin(2 * np.pi * np.cumsum(f + 86 * np.exp(-t / .045)) / SR); e = np.exp(-t / .62) * np.minimum(1, t / .002)
    x = np.tanh(2 * s) * e; meio = filtro(np.tanh(5 * s) * e, 'bandpass', [120, 700]) * .34; n = filtro(rng.standard_normal((2, len(t))), 'lowpass', 1600) * np.exp(-t / .16) * .42; ar = filtro(rng.standard_normal((2, len(t))), 'highpass', 3500) * np.exp(-t / .34) * .07
    return (estereo(x + meio) + n + ar) * env(d, .001, .5) * k


_ir = {}
def sala(x, rt=1.9, pre=.018, brilho=.45, seco=0.0):
    """reverberação por convolução com uma sala sintética: graves duram mais que agudos"""
    c = (rt, pre, brilho)
    if c not in _ir:
        t = T(rt * 1.15); r = np.random.default_rng(5); ir = np.zeros((2, len(t)))
        for a, b, q in ((120, 500, 1.0), (500, 1800, .9), (1800, 5000, .62), (5000, 13000, brilho * .75)):
            ir += sosfiltfilt(butter(2, [a, b], 'bandpass', fs=SR, output='sos'), r.standard_normal((2, len(t))), axis=-1) * np.exp(-6.9 * t / (rt * q))
        ir[:, :int(.004 * SR)] *= .2; ir = np.concatenate([np.zeros((2, int(pre * SR))), ir], 1); _ir[c] = ir / np.sqrt((ir ** 2).sum(1, keepdims=True))
    y = np.stack([fftconvolve(x[i], _ir[c][i])[:x.shape[1]] for i in (0, 1)]); return y + x * seco


def eco(x, tempo=.45, volta=.42, n=5, corte=3600):
    """eco pingue-pongue em colcheia pontuada"""
    y = np.zeros_like(x); s = x.copy()
    for k in range(1, n + 1):
        d = int(tempo * k * SR)
        if d >= x.shape[1]: break
        s = filtro(s[::-1], 'lowpass', corte); y[:, d:] += s[:, :-d] * volta ** k
    return y


class Pista:
    def __init__(s, total): s.x = np.zeros((2, int(total * SR)))
    def por(s, sinal, t, g=1.0):
        i = int(round(t * SR)); a = max(0, -i); i = max(0, i); q = sinal[:, a:a + s.x.shape[1] - i]
        if q.shape[1] > 0: s.x[:, i:i + q.shape[1]] += q * g
        return s


def db(x): return 10 ** (x / 20)
