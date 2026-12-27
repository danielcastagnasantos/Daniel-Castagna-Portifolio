"""Ferramentas de som usadas por comercial.py."""
import subprocess
import numpy as np
from scipy.signal import butter, sosfilt, fftconvolve
SR = 48000; rng = np.random.default_rng(5)
def ler(p):
    r = subprocess.run(["ffmpeg", "-v", "error", "-i", p, "-f", "f32le", "-ac", "2", "-ar", str(SR), "-"], capture_output=True, check=True).stdout; return np.frombuffer(r, np.float32).reshape(-1, 2).T.astype(float).copy()
def env(n, a, r): e = np.ones(n); na, nr = min(n, int(a * SR)), min(n, int(r * SR)); e[:na] = np.sin(np.linspace(0, np.pi / 2, na)) ** 2; e[n - nr:] *= np.cos(np.linspace(0, np.pi / 2, nr)) ** 2; return e
def som(alvo, x, t, g=1., pan=0.):
    i = int(t * SR); x = x[:, max(0, -i):]; i = max(0, i); n = min(x.shape[1], alvo.shape[1] - i)
    if n > 0: a = (pan + 1) * np.pi / 4; alvo[:, i:i + n] += g * x[:, :n] * np.array([[np.cos(a)], [np.sin(a)]]) * 1.414
def filtro(x, tipo, f, o=2): return sosfilt(butter(o, f, tipo, fs=SR, output="sos"), x, axis=-1)
def sala(t60=2.4, pre=.024, corte=5200):
    t = np.arange(int(t60 * SR)) / SR; h = rng.standard_normal((2, len(t))) * 10 ** (-3 * t / t60) * np.minimum(1, t / .012); h = filtro(filtro(h, "lowpass", corte), "highpass", 170); h /= np.sqrt((h ** 2).sum(1, keepdims=True)); return np.pad(h, ((0, 0), (int(pre * SR), 0)))
SALA = sala()
def reverb(x, m): return x + m * np.stack([fftconvolve(c, h)[:x.shape[1]] for c, h in zip(x, SALA)])
def norm(x, pico): return x / np.abs(x).max() * pico
