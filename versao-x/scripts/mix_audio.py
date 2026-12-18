"""
Versão X — Método VIRA: trilha original, sound design e mixagem final.

Tudo aqui é sintetizado do zero (trilha e efeitos), portanto 100% original e livre
para uso comercial. Lê a mesma linha do tempo usada pelo Remotion
(src/vira/timeline.json) para manter som e imagem sincronizados.

Saídas:
  public/vira/audio/VERSAOX_METODO_VIRA_MIX.wav   (mix final -14 LUFS, 48 kHz estéreo)
  public/vira/audio/stems/*.wav                   (voz, trilha, efeitos, EP11)

Uso:  python3 scripts/mix_audio.py
"""
from __future__ import annotations

import json
import os
import subprocess
import sys

import numpy as np
import pyloudnorm as pyln
import soundfile as sf
from scipy import signal

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PUB = os.path.join(ROOT, "public")
T = json.load(open(os.path.join(ROOT, "src", "vira", "timeline.json"), encoding="utf-8"))
SR = 48000
DUR = T["duration"]
N = int(round(DUR * SR))
RNG = np.random.default_rng(11)
M = T["marks"]


def s2i(t: float) -> int:
    return int(round(t * SR))


def place(buf: np.ndarray, x: np.ndarray, t: float, gain: float = 1.0, pan: float = 0.0) -> None:
    """Soma o sinal x (mono ou estéreo) em buf (estéreo) no tempo t, com pan (-1..1)."""
    i = s2i(t)
    if x.ndim == 1:
        l = np.cos((pan + 1) * np.pi / 4)
        r = np.sin((pan + 1) * np.pi / 4)
        x = np.stack([x * l * 1.414, x * r * 1.414], axis=1)
    if i >= len(buf):
        return
    if i < 0:
        x = x[-i:]
        i = 0
    n = min(len(x), len(buf) - i)
    buf[i : i + n] += x[:n] * gain


def env_adsr(n: int, a: float, d: float, s: float, r: float) -> np.ndarray:
    a_n, d_n, r_n = int(a * SR), int(d * SR), int(r * SR)
    sus_n = max(0, n - a_n - d_n - r_n)
    e = np.concatenate(
        [
            np.linspace(0, 1, max(1, a_n)),
            np.linspace(1, s, max(1, d_n)),
            np.full(sus_n, s),
            np.linspace(s, 0, max(1, r_n)),
        ]
    )
    return e[:n] if len(e) >= n else np.pad(e, (0, n - len(e)))


def midi(m: float) -> float:
    return 440.0 * 2 ** ((m - 69) / 12)


def lp(x: np.ndarray, fc: float, order: int = 2) -> np.ndarray:
    b, a = signal.butter(order, fc / (SR / 2), "low")
    return signal.lfilter(b, a, x, axis=0)


def hp(x: np.ndarray, fc: float, order: int = 2) -> np.ndarray:
    b, a = signal.butter(order, fc / (SR / 2), "high")
    return signal.lfilter(b, a, x, axis=0)


def bp(x: np.ndarray, lo: float, hi: float, order: int = 2) -> np.ndarray:
    b, a = signal.butter(order, [lo / (SR / 2), hi / (SR / 2)], "band")
    return signal.lfilter(b, a, x, axis=0)


def reverb_ir(seconds: float = 2.4, damp: float = 3.2, seed: int = 3) -> np.ndarray:
    rng = np.random.default_rng(seed)
    n = int(seconds * SR)
    t = np.arange(n) / SR
    ir = rng.normal(0, 1, (n, 2)) * np.exp(-damp * t)[:, None]
    ir = lp(ir, 6500)
    ir[: int(0.012 * SR)] = 0  # pré-delay
    return ir / np.sqrt((ir**2).sum(axis=0, keepdims=True))


IR = reverb_ir()


def add_reverb(x: np.ndarray, wet: float) -> np.ndarray:
    out = np.zeros_like(x)
    for c in range(2):
        out[:, c] = signal.fftconvolve(x[:, c], IR[:, c])[: len(x)]
    return x * (1 - wet * 0.35) + out * wet


# ---------------------------------------------------------------- instrumentos
def piano(freq: float, dur: float, vel: float) -> np.ndarray:
    n = int((dur + 1.6) * SR)
    t = np.arange(n) / SR
    y = np.zeros(n)
    B = 0.00035  # inarmonicidade
    for k in range(1, 9):
        fk = freq * k * np.sqrt(1 + B * k * k)
        if fk > 16000:
            break
        amp = (1 / k**1.25) * (1.0 if k > 1 else 1.2)
        dec = 1.6 + 0.9 * k + freq / 400
        y += amp * np.sin(2 * np.pi * fk * t + RNG.uniform(0, 6.28)) * np.exp(-dec * t)
    att = np.minimum(1, t / 0.004)
    rel = np.ones(n)
    off = int(dur * SR)
    rel[off:] = np.exp(-np.arange(n - off) / (0.25 * SR))
    hammer = bp(RNG.normal(0, 1, n), 1500, 5000) * np.exp(-t / 0.006) * 0.08
    return (y * att * rel + hammer) * vel * 0.22


def pad(freqs: list[float], dur: float, bright: float = 0.4) -> np.ndarray:
    n = int((dur + 1.2) * SR)
    t = np.arange(n) / SR
    out = np.zeros((n, 2))
    for f0 in freqs:
        for c, det in enumerate((-0.12, 0.12)):
            f = f0 * 2 ** (det / 12)
            y = np.zeros(n)
            for k in range(1, 7):
                y += np.sin(2 * np.pi * f * k * t + k) / k ** (2.2 - bright)
            out[:, c] += y
    e = env_adsr(n, 0.55, 0.4, 0.8, 1.1)
    out = lp(out * e[:, None], 1800 + 2500 * bright)
    return out * 0.05


def sub808(freq: float, dur: float) -> np.ndarray:
    n = int(dur * SR)
    t = np.arange(n) / SR
    f = freq * (1 + 1.0 * np.exp(-t / 0.025))
    ph = 2 * np.pi * np.cumsum(f) / SR
    y = np.sin(ph) * np.exp(-t / (dur * 0.55))
    y = np.tanh(2.2 * y) / np.tanh(2.2)
    y *= np.minimum(1, t / 0.003)
    y[-int(0.02 * SR) :] *= np.linspace(1, 0, int(0.02 * SR))
    return y * 0.5


def kick() -> np.ndarray:
    n = int(0.42 * SR)
    t = np.arange(n) / SR
    f = 46 + 120 * np.exp(-t / 0.035)
    y = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t / 0.18)
    click = bp(RNG.normal(0, 1, n), 2000, 7000) * np.exp(-t / 0.003) * 0.25
    return np.tanh(1.6 * (y + click)) * 0.55


def clap() -> np.ndarray:
    n = int(0.35 * SR)
    t = np.arange(n) / SR
    noise = bp(RNG.normal(0, 1, n), 900, 5200)
    e = np.zeros(n)
    for d in (0, 0.011, 0.022):
        e += (t >= d) * np.exp(-np.clip(t - d, 0, None) / 0.012)
    e += (t >= 0.03) * np.exp(-np.clip(t - 0.03, 0, None) / 0.11) * 0.6
    body = np.sin(2 * np.pi * 190 * t) * np.exp(-t / 0.05) * 0.25
    return (noise * e * 0.35 + body) * 0.55


def hat(open_: bool = False) -> np.ndarray:
    n = int((0.25 if open_ else 0.06) * SR)
    t = np.arange(n) / SR
    y = hp(RNG.normal(0, 1, n), 7500, 4) * np.exp(-t / (0.08 if open_ else 0.016))
    return y * 0.16


# ---------------------------------------------------------------- efeitos
def whoosh(dur: float = 0.8, up: bool = True, strength: float = 1.0) -> np.ndarray:
    n = int(dur * SR)
    t = np.arange(n) / SR
    x = RNG.normal(0, 1, n)
    # filtro passa-banda com centro variável (processado em blocos)
    out = np.zeros(n)
    blk = 512
    zi = None
    for i in range(0, n, blk):
        k = i / n
        fc = (300 + 5200 * k**1.4) if up else (5500 - 5000 * k**0.8)
        b, a = signal.butter(2, [max(80, fc * 0.6) / (SR / 2), min(20000, fc * 1.6) / (SR / 2)], "band")
        if zi is None:
            zi = signal.lfilter_zi(b, a) * 0
        seg, zi = signal.lfilter(b, a, x[i : i + blk], zi=zi)
        out[i : i + blk] = seg
    peak = 0.65 if up else 0.3
    e = np.where(t / dur < peak, (t / dur / peak) ** 2, ((1 - t / dur) / (1 - peak)) ** 1.5)
    y = out * e
    pan = np.linspace(-0.6, 0.6, n) if up else np.linspace(0.6, -0.6, n)
    st = np.stack([y * np.cos((pan + 1) * np.pi / 4), y * np.sin((pan + 1) * np.pi / 4)], axis=1) * 1.414
    return st * 0.5 * strength


def impact(big: bool = True) -> np.ndarray:
    dur = 2.6 if big else 1.0
    n = int(dur * SR)
    t = np.arange(n) / SR
    f = 34 + (70 if big else 50) * np.exp(-t / 0.09)
    sub = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t / (0.9 if big else 0.3))
    thump = lp(RNG.normal(0, 1, n), 900) * np.exp(-t / 0.05) * (0.9 if big else 0.5)
    crack = bp(RNG.normal(0, 1, n), 2500, 9000) * np.exp(-t / 0.02) * (0.25 if big else 0.12)
    y = np.tanh(1.8 * (sub + thump + crack)) * (0.9 if big else 0.55)
    st = np.stack([y, y], axis=1)
    return add_reverb(st, 0.35 if big else 0.2)


def click(freq: float = 3200, vol: float = 1.0) -> np.ndarray:
    n = int(0.05 * SR)
    t = np.arange(n) / SR
    y = np.sin(2 * np.pi * freq * t) * np.exp(-t / 0.008) * 0.5
    y += bp(RNG.normal(0, 1, n), 2000, 9000) * np.exp(-t / 0.002) * 0.4
    y += np.sin(2 * np.pi * 220 * t) * np.exp(-t / 0.01) * 0.3
    return y * 0.35 * vol


def keystroke() -> np.ndarray:
    n = int(0.045 * SR)
    t = np.arange(n) / SR
    y = bp(RNG.normal(0, 1, n), 1800, 7000) * np.exp(-t / 0.004) * 0.5
    y += np.sin(2 * np.pi * RNG.uniform(160, 230) * t) * np.exp(-t / 0.012) * 0.45
    return y * 0.16 * RNG.uniform(0.6, 1.0)


def chime(notes: list[float], gap: float = 0.07, vol: float = 1.0) -> np.ndarray:
    n = int((1.4 + gap * len(notes)) * SR)
    out = np.zeros(n)
    for j, m in enumerate(notes):
        f = midi(m)
        i0 = int(j * gap * SR)
        t = np.arange(n - i0) / SR
        y = (np.sin(2 * np.pi * f * t) + 0.35 * np.sin(2 * np.pi * f * 2.76 * t) * np.exp(-t / 0.15)
             + 0.2 * np.sin(2 * np.pi * f * 5.4 * t) * np.exp(-t / 0.05))
        out[i0:] += y * np.exp(-t / 0.45) * np.minimum(1, t / 0.002)
    st = np.stack([out, out], axis=1) * 0.12 * vol
    return add_reverb(st, 0.4)


def pop() -> np.ndarray:
    n = int(0.12 * SR)
    t = np.arange(n) / SR
    f = 300 + 900 * (t / 0.12)
    y = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t / 0.03)
    return y * 0.3


def page_flip(dur: float = 0.42) -> np.ndarray:
    n = int(dur * SR)
    t = np.arange(n) / SR
    x = bp(RNG.normal(0, 1, n), 900, 7000)
    flutter = 0.6 + 0.4 * np.abs(np.sin(2 * np.pi * (28 + 30 * t / dur) * t))
    e = np.sin(np.pi * t / dur) ** 1.5
    snap_i = int(0.85 * n)
    snap = np.zeros(n)
    snap[snap_i:] = bp(RNG.normal(0, 1, n - snap_i), 500, 3000) * np.exp(-np.arange(n - snap_i) / SR / 0.02)
    y = x * flutter * e * 0.22 + snap * 0.3
    pan = np.linspace(0.5, -0.5, n)
    return np.stack([y * np.cos((pan + 1) * np.pi / 4), y * np.sin((pan + 1) * np.pi / 4)], axis=1) * 1.3


def shimmer(dur: float = 0.9, density: int = 60, vol: float = 1.0) -> np.ndarray:
    n = int((dur + 0.4) * SR)
    out = np.zeros((n, 2))
    for _ in range(density):
        t0 = RNG.uniform(0, dur) ** 1.4
        f = RNG.uniform(3500, 9500)
        m = int(0.12 * SR)
        t = np.arange(m) / SR
        y = np.sin(2 * np.pi * f * t) * np.exp(-t / 0.03) * RNG.uniform(0.2, 1) * (1 - t0 / dur * 0.7)
        p = RNG.uniform(-0.8, 0.8)
        i0 = int(t0 * SR)
        out[i0 : i0 + m, 0] += y * np.cos((p + 1) * np.pi / 4)
        out[i0 : i0 + m, 1] += y * np.sin((p + 1) * np.pi / 4)
    return add_reverb(out * 0.05 * vol, 0.5)


def footstep() -> np.ndarray:
    n = int(0.08 * SR)
    t = np.arange(n) / SR
    y = lp(RNG.normal(0, 1, n), 1200) * np.exp(-t / 0.012) * 0.5 + np.sin(2 * np.pi * 90 * t) * np.exp(-t / 0.02) * 0.4
    return y * 0.12


def riser(dur: float) -> np.ndarray:
    n = int(dur * SR)
    t = np.arange(n) / SR
    x = hp(RNG.normal(0, 1, n), 2500) * (t / dur) ** 2.5 * 0.25
    tone = np.sin(2 * np.pi * np.cumsum(200 + 800 * (t / dur) ** 2) / SR) * (t / dur) ** 3 * 0.12
    return np.stack([x + tone, x + tone], axis=1)


# ---------------------------------------------------------------- trilha
BAR = 1.9  # 126,3 BPM — o compasso cai exatamente no corte (18,45 s) e na volta (20,60 s)
STEP = BAR / 16
CHORDS = [  # Lá menor: Am – F – C – G
    (45, [57, 60, 64]),
    (41, [53, 57, 60]),
    (48, [55, 60, 64]),
    (43, [55, 59, 62]),
]
ARP = [0, 1, 2, 1, 3, 2, 1, 2]  # índices sobre (tríade + oitava)


def music() -> np.ndarray:
    keys = np.zeros((N, 2))
    drums = np.zeros((N, 2))
    bass = np.zeros((N, 2))

    def section_bars(start: float, end: float):
        b = 0
        while start + b * BAR < end - 0.05:
            yield b, start + b * BAR
            b += 1

    def bar_content(bi: int, t0: float, level: str, final_bar: bool = False):
        root, tri = CHORDS[bi % 4]
        tones = tri + [tri[0] + 12]
        # pad
        place(keys, pad([midi(m) for m in tri], BAR, 0.35 if level != "full" else 0.55), t0, 1.0)
        # piano arpejado (colcheias) em oitava média-alta
        for s in range(8):
            m = tones[ARP[s]] + 12
            vel = (0.85 if s % 4 == 0 else 0.6) * RNG.uniform(0.85, 1.0) * (0.75 if level == "soft" else 1.0)
            place(keys, piano(midi(m), STEP * 2.2, vel), t0 + s * STEP * 2, 1.0, pan=RNG.uniform(-0.3, 0.3))
        if level in ("groove", "full"):
            # bumbo / clap / chimbal no padrão trap (meio-tempo)
            for s in (0, 10) + ((7,) if bi % 2 else ()):
                place(drums, kick(), t0 + s * STEP, 1.0)
            place(drums, clap(), t0 + 8 * STEP, 0.9, pan=0.05)
            for s in range(0, 16, 2):
                place(drums, hat(), t0 + s * STEP, 0.9 if s % 4 == 0 else 0.55, pan=0.25)
            if bi % 2 == 1:
                for s in (13, 14, 15):
                    place(drums, hat(), t0 + s * STEP, 0.45, pan=0.25)
            if bi % 4 == 3:
                for j in range(6):  # rolinho em tercina
                    place(drums, hat(), t0 + 12 * STEP + j * STEP * 4 / 6, 0.35 + 0.08 * j, pan=0.25)
            # 808
            place(bass, sub808(midi(root - 12), STEP * 9), t0, 1.0)
            place(bass, sub808(midi(root - 12), STEP * 5), t0 + 10 * STEP, 0.8)
            if level == "full" and bi % 2 == 0:
                place(bass, sub808(midi(root - 5), STEP * 2), t0 + 14 * STEP, 0.6)
        else:
            # sub grave sustentado nas partes calmas
            n = int(BAR * SR)
            t = np.arange(n) / SR
            y = np.sin(2 * np.pi * midi(root - 12) * t) * env_adsr(n, 0.3, 0.2, 0.9, 0.4) * 0.2
            place(bass, y, t0, 1.0)

    # Seção A (5,15–8,95): piano + pad; Seção B (8,95–18,45): groove discreto
    for bi, t0 in section_bars(T["ep11Cut"], M["musicCut"]):
        bar_content(bi, t0, "soft" if t0 < 8.9 else "groove")
    # Seção C (18,70–20,60): respiro após o impacto
    for bi, t0 in section_bars(M["impact"], M["bookReveal"]):
        bar_content(bi, t0, "soft")
    # Seção D/E (20,60–fim): groove completo
    for bi, t0 in section_bars(M["bookReveal"], DUR):
        bar_content(bi + 1, t0, "full")
    # acorde forte na revelação do preço
    root, tri = CHORDS[0]
    place(keys, pad([midi(m) for m in tri + [tri[0] + 12]], 2.5, 0.8), M["price"], 1.8)
    for m in tri:
        place(keys, piano(midi(m + 12), 1.5, 0.9), M["price"], 1.0)

    keys = add_reverb(hp(keys, 120), 0.55)
    drums = hp(drums, 30)
    bass = lp(bass, 220)
    mix = keys * 0.9 + drums * 0.75 + bass * 0.85

    # pausa de impacto (18,45–18,70) e fade-out final
    g = np.ones(N)
    a, b = s2i(M["musicCut"]), s2i(M["impact"])
    g[a - int(0.015 * SR) : a] = np.linspace(1, 0, int(0.015 * SR))
    g[a:b] = 0
    fo0 = s2i(32.6)
    g[fo0:] *= np.linspace(1, 0, N - fo0) ** 1.6
    g[: s2i(T["ep11Cut"])] = 0
    return mix * g[:, None]


# ---------------------------------------------------------------- montagem
def load_mono(path: str) -> np.ndarray:
    x, sr = sf.read(path, always_2d=False)
    if x.ndim > 1:
        x = x.mean(axis=1)
    if sr != SR:
        x = signal.resample_poly(x, SR, sr)
    return x


def ep11_audio() -> np.ndarray:
    raw = subprocess.run(
        ["ffmpeg", "-v", "error", "-i", os.path.join(PUB, "vira", "EP11_celular.mp4"), "-t", str(T["ep11Cut"]),
         "-ac", "2", "-ar", str(SR), "-f", "f32le", "-"],
        check=True, capture_output=True,
    ).stdout
    x = np.frombuffer(raw, dtype=np.float32).reshape(-1, 2).astype(np.float64)
    fade = int(0.012 * SR)
    x[-fade:] *= np.linspace(1, 0, fade)[:, None]
    return x


def limiter(x: np.ndarray, ceiling_db: float = -1.3) -> np.ndarray:
    """Limitador com look-ahead sobre pico com 4x oversampling (aproximação de true peak)."""
    ceil = 10 ** (ceiling_db / 20)
    up = signal.resample_poly(x, 4, 1, axis=0)
    pk = np.abs(up).max(axis=1).reshape(-1, 4).max(axis=1)[: len(x)]
    need = np.minimum(1, ceil / np.maximum(pk, 1e-9))
    la = int(0.003 * SR)
    # mínimo móvel (look-ahead) + suavização de release
    from scipy.ndimage import minimum_filter1d

    g = minimum_filter1d(need, size=2 * la + 1)
    rel = np.exp(-1 / (0.08 * SR))
    out_g = np.empty_like(g)
    cur = 1.0
    for i, v in enumerate(g):
        cur = v if v < cur else v + (cur - v) * rel
        out_g[i] = cur
    return x * out_g[:, None]


def main() -> None:
    meter = pyln.Meter(SR)
    stems_dir = os.path.join(PUB, "vira", "audio", "stems")
    os.makedirs(stems_dir, exist_ok=True)

    # EP11 original (0–5,15 s), sem alterações além de um micro-fade no corte
    ep = np.zeros((N, 2))
    epa = ep11_audio()
    ep[: len(epa)] = epa
    ep_lufs = meter.integrated_loudness(epa)

    # narração
    vo = np.zeros((N, 2))
    for v in T["vo"]:
        x = hp(load_mono(os.path.join(PUB, v["file"])), 70)
        place(vo, x, v["start"])
    vo_lufs = meter.integrated_loudness(vo[s2i(5.3) :])
    vo *= 10 ** (((ep_lufs - 0.5) - vo_lufs) / 20)  # mesma intensidade percebida da voz do EP11

    # trilha
    mus = music()
    mus_l = meter.integrated_loudness(mus[s2i(5.2) :])
    mus *= 10 ** (((ep_lufs - 9.5) - mus_l) / 20)

    # ducking automático da trilha pela voz
    env = np.abs(vo).max(axis=1)
    env = signal.lfilter([1 - np.exp(-1 / (0.01 * SR))], [1, -np.exp(-1 / (0.01 * SR))], env)
    thr = np.percentile(env[env > 1e-4], 60)
    act = np.clip(env / (thr + 1e-9), 0, 1)
    # ataque rápido, release lento
    g = np.empty_like(act)
    cur = 0.0
    a_c, r_c = np.exp(-1 / (0.02 * SR)), np.exp(-1 / (0.35 * SR))
    for i, v in enumerate(act):
        c = a_c if v > cur else r_c
        cur = v + (cur - v) * c
        g[i] = cur
    duck_db = -7.5 * g
    mus *= (10 ** (duck_db / 20))[:, None]

    # efeitos sonoros
    fx = np.zeros((N, 2))
    for t, strength in ((T["ep11Cut"], 1.2), (8.48, 0.8), (11.62, 0.8), (15.82, 0.8), (20.5, 1.0), (23.78, 0.8), (29.08, 0.9)):
        w = whoosh(0.8 if strength >= 1 else 0.6, True, strength)
        place(fx, w, t - (0.45 if strength >= 1 else 0.35))
    place(fx, impact(False), T["ep11Cut"] + 0.05, 0.55)
    for t in (5.95, 6.25, 6.55, 6.85, 16.1, 16.3, 16.5, 16.7, 16.9):
        place(fx, footstep(), t, 1.0, pan=-0.2)
    place(fx, pop(), M["cameraOff"], 0.9, pan=-0.3)
    place(fx, impact(False), M["cameraOff"], 0.35)
    place(fx, pop(), 8.72, 0.5, pan=0.3)
    place(fx, shimmer(0.7, 40, 0.8), 8.9)
    text = "Até quando você vai continuar falando que amanhã começa?"
    t0, t1 = M["typeStart"], M["typeEnd"]
    for i, ch in enumerate(text):
        if ch != " ":
            place(fx, keystroke(), t0 + (t1 - t0) * i / len(text), 1.0, pan=RNG.uniform(-0.2, 0.2))
    for t in (11.95, 12.15, 12.35, 12.41, 12.47, 12.53, 12.55, 12.59, 12.65, 12.71):
        place(fx, click(RNG.uniform(2400, 3600), 0.8), t, 1.0, pan=RNG.uniform(-0.4, 0.4))
    for t in (M["syncVoz"], M["syncCenas"], M["syncLegendas"]):
        place(fx, chime([84, 91], 0.05, 0.55), t)
    place(fx, click(2600, 1.2), M["tapButton"], 1.0, pan=0.25)
    place(fx, chime([76, 83, 88], 0.08, 1.0), M["confirm"])
    place(fx, shimmer(0.5, 30, 0.6), M["confirm"] + 0.05)
    place(fx, riser(0.5), M["musicCut"] - 0.5, 0.6)
    place(fx, impact(True), M["impact"], 1.0)
    place(fx, shimmer(1.0, 70, 1.0), M["impact"] + 0.05)
    place(fx, shimmer(1.2, 60, 0.9), M["bookReveal"] + 0.05)
    place(fx, impact(False), M["bookReveal"] + 0.02, 0.35)
    for t in (24.0, 25.98, 27.72):
        place(fx, page_flip(0.42), t, 1.0)
    for t in (M["item1"], M["item2"], M["item3"]):
        place(fx, impact(False), t, 0.4)
        place(fx, chime([81], 0.0, 0.35), t)
    place(fx, riser(0.9), M["price"] - 0.9, 0.7)
    place(fx, impact(True), M["price"], 1.1)
    place(fx, shimmer(1.4, 90, 1.2), M["price"] + 0.02)
    place(fx, pop(), M["linkBio"], 0.7)
    place(fx, chime([88, 93], 0.06, 0.6), M["linkBio"] + 0.02)
    place(fx, impact(True), 33.95, 0.45)
    place(fx, shimmer(0.8, 40, 0.6), 33.95)
    fx[: s2i(T["ep11Cut"]) - s2i(0.45)] = 0  # nada sobre o áudio original do EP11
    fx_l = meter.integrated_loudness(fx[s2i(5.2) :])
    fx *= 10 ** (((ep_lufs - 9.0) - fx_l) / 20)
    # efeitos levemente abaixados durante a fala
    fx *= (10 ** ((-3.0 * g) / 20))[:, None]

    mix = ep + vo + mus + fx

    # loudness final: -14 LUFS, true peak <= -1 dBTP
    for _ in range(3):
        L = meter.integrated_loudness(mix)
        mix = limiter(mix * 10 ** ((-14.0 - L) / 20), -1.3)
    L = meter.integrated_loudness(mix)
    print(f"EP11 seg {ep_lufs:.1f} LUFS | voz {vo_lufs:.1f}->{ep_lufs-0.5:.1f} | trilha {mus_l:.1f} | final {L:.2f} LUFS | pico {20*np.log10(np.abs(mix).max()):.2f} dBFS")

    out = os.path.join(PUB, "vira", "audio", "VERSAOX_METODO_VIRA_MIX.wav")
    sf.write(out, mix.astype(np.float32), SR, subtype="PCM_24")
    gain = 10 ** ((-14.0 - L) / 20)
    for name, x in (("ep11_original", ep), ("narracao", vo), ("trilha", mus), ("efeitos", fx)):
        sf.write(os.path.join(stems_dir, f"{name}.wav"), (x * 0.5).astype(np.float32), SR, subtype="PCM_24")
    # narração separada (entregável), normalizada a -16 LUFS
    vo_only = vo.mean(axis=1)
    vl = meter.integrated_loudness(vo_only[s2i(5.3) :])
    sf.write(os.path.join(stems_dir, "narracao_separada_-16LUFS.wav"), (vo_only * 10 ** ((-16 - vl) / 20)).astype(np.float32), SR, subtype="PCM_24")
    print("ok", out, gain)


if __name__ == "__main__":
    sys.exit(main())
