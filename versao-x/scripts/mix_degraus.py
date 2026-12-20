"""
Versão X — "Degraus": trilha original, sound design e mixagem (sem narração).

Tudo sintetizado do zero com os instrumentos de mix_audio.py (100% original, livre para
uso comercial). Lê src/vira/degraus/story.json — a mesma fonte de tempo da animação.

Arranjo (Ré menor):
  0–8,6     tensão: drone grave, pulso de coração, piano esparso
  8,6–12,8  chuva de placas: tons graves a cada pancada, pad crescendo
  12,8–14,2 a multidão comemora: a trilha quase some
  14,2–16,4 luz vazando: riser e pulso acelerando
  16,4      explosão → groove épico (i–VI–III–VII), cada degrau toca uma nota subindo
  26,8      pouso no topo → acorde maior, sustentação até o texto final

Saída: public/vira/audio/VERSAOX_DEGRAUS_MIX.wav (-14 LUFS, pico ≤ -1 dBTP)
Uso:   python3 scripts/mix_degraus.py
"""
import json
import os
import sys

import numpy as np
import pyloudnorm as pyln
import soundfile as sf

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import mix_audio as A  # noqa: E402

ROOT = A.ROOT
SR = A.SR
S = json.load(open(os.path.join(ROOT, "src", "vira", "degraus", "story.json"), encoding="utf-8"))
M = S["marks"]
DUR = S["duration"]
N = int(round(DUR * SR))
RNG = np.random.default_rng(23)
place, midi, lp, hp, bp = A.place, A.midi, A.lp, A.hp, A.bp
BURST, LAND = M["burst"], M["landing"]
BEAT = 0.65
BAR = BEAT * 4
PIT_C = (S["world"]["pitL"] + S["world"]["pitR"]) / 2


def pan_of(x: float) -> float:
    return float(np.clip((x - PIT_C) / 700, -0.7, 0.7))


def stereo(y: np.ndarray) -> np.ndarray:
    return np.stack([y, y], axis=1)


def env(n: int, a: float, r: float) -> np.ndarray:
    t = np.arange(n) / SR
    return np.minimum(1, t / max(a, 1e-3)) * np.minimum(1, (n / SR - t) / max(r, 1e-3))


def tom(freq: float, dec: float = 0.35) -> np.ndarray:
    n = int(1.2 * SR)
    t = np.arange(n) / SR
    f = freq * (1 + 0.6 * np.exp(-t / 0.04))
    y = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t / dec)
    y += lp(RNG.normal(0, 1, n), 1500) * np.exp(-t / 0.03) * 0.4
    return np.tanh(1.5 * y) * 0.6


def drone(f0: float, dur: float, bright: float = 0.2) -> np.ndarray:
    n = int(dur * SR)
    t = np.arange(n) / SR
    out = np.zeros((n, 2))
    for c, det in enumerate((-0.07, 0.07)):
        f = f0 * 2 ** (det / 12)
        y = sum(np.sin(2 * np.pi * f * k * t + k * 0.7) / k ** (2.4 - bright) for k in range(1, 8))
        out[:, c] = y * (0.85 + 0.15 * np.sin(2 * np.pi * 0.13 * t + c))
    return lp(out, 900 + 1800 * bright) * env(n, 1.5, 1.5)[:, None] * 0.09


# Ré menor: Dm – B♭ – F – C
PROG = [(38, [62, 65, 69]), (34, [62, 65, 70]), (41, [60, 65, 69]), (36, [60, 64, 67])]


def music() -> np.ndarray:
    out = np.zeros((N, 2))
    # --- 0–8,6 tensão
    place(out, drone(midi(38), 9.2, 0.15), 0.0, 1.0)
    place(out, drone(midi(45), 6.0, 0.1), 3.0, 0.6)
    for t in np.arange(0.4, 8.5, 1.05):  # coração
        place(out, A.sub808(midi(26), 0.35), t, 0.55)
        place(out, A.sub808(midi(26), 0.3), t + 0.24, 0.35)
    for t, m in [(0.9, 74), (2.4, 72), (3.9, 69), (5.4, 70), (6.9, 69), (7.6, 65)]:
        place(out, A.piano(midi(m), 1.2, 0.5), t, 1.0, pan=0.2)
    # --- 8,6–12,8 chuva
    place(out, A.pad([midi(50), midi(53), midi(57)], 4.4, 0.3), 8.5, 1.4)
    place(out, drone(midi(38), 4.6, 0.35), 8.4, 1.2)
    for t in np.arange(8.6, 12.7, 0.525):
        place(out, A.hat(False), t, 0.6, pan=0.3)
    for t in np.arange(8.6, 12.7, 1.05):
        place(out, A.kick(), t, 0.7)
    # --- 12,8–14,2 multidão comemora: quase silêncio, só um drone abafado
    place(out, lp(drone(midi(38), 1.8, 0.05), 300), 12.75, 0.9)
    # --- 14,2–16,4 luz: riser + pulso acelerando
    place(out, A.riser(BURST - 14.2), 14.2, 1.4)
    place(out, A.pad([midi(50), midi(57), midi(62)], BURST - 14.2, 0.5), 14.2, 1.3)
    t = 14.3
    gap = 0.33
    while t < BURST - 0.05:
        place(out, A.sub808(midi(38), 0.12), t, 0.5)
        place(out, A.hat(False), t, 0.5)
        t += gap
        gap = max(0.07, gap * 0.86)
    # --- 16,4–26,8 groove épico
    bars = int(np.ceil((LAND - BURST) / BAR))
    for b in range(bars):
        t0 = BURST + b * BAR
        root, tri = PROG[b % 4]
        place(out, A.pad([midi(m) for m in tri], BAR, 0.55), t0, 1.6)
        place(out, A.sub808(midi(root), BAR * 0.45), t0, 0.9)
        place(out, A.sub808(midi(root), BAR * 0.3), t0 + 2.5 * BEAT, 0.6)
        notes = tri + [tri[0] + 12]
        for k in range(8):
            ts = t0 + k * BEAT / 2
            if ts >= LAND - 0.02:
                break
            place(out, A.piano(midi(notes[[0, 1, 2, 3, 2, 1, 2, 3][k]] + 12), BEAT / 2, 0.45), ts, 0.9, pan=-0.25 + 0.5 * (k % 2))
        for k in range(4):
            ts = t0 + k * BEAT
            if ts >= LAND - 0.02:
                break
            place(out, A.kick(), ts, 0.95)
            if k % 2 == 1:
                place(out, A.clap(), ts, 0.8)
            place(out, A.hat(False), ts + BEAT / 2, 0.7, pan=0.25)
            if b >= 2:
                place(out, A.hat(False), ts + BEAT / 4, 0.35, pan=-0.25)
                place(out, A.hat(False), ts + 3 * BEAT / 4, 0.35, pan=-0.25)
    # pequeno respiro antes do salto final
    place(out, A.riser(LAND - 25.4), 25.4, 1.0)
    # --- 26,8 acorde maior no topo (Ré maior) até o fim
    rest = DUR - LAND
    place(out, A.pad([midi(50), midi(54), midi(57), midi(62), midi(66)], rest - 0.6, 0.6), LAND, 2.0)
    place(out, A.sub808(midi(38), 1.6), LAND, 1.0)
    for k, m in enumerate([62, 66, 69, 74, 78]):
        place(out, A.piano(midi(m), 2.5, 0.55), LAND + 0.05 + k * 0.09, 0.9, pan=-0.3 + 0.15 * k)
    # retomada leve com o texto: B♭ – C – D
    for t, (root, tri) in [(M["text1"], (34, [62, 65, 70])), (M["text2"], (36, [64, 67, 72])), (M["logo"], (38, [62, 66, 69]))]:
        place(out, A.pad([midi(m) for m in tri], 1.8 if t < M["logo"] else DUR - t, 0.6), t, 1.4)
        place(out, A.sub808(midi(root), 0.9), t, 0.8)
    for k in range(int((DUR - M["text2"]) / (BEAT / 2))):
        ts = M["text2"] + k * BEAT / 2
        place(out, A.piano(midi([74, 78, 81, 86][k % 4]), BEAT / 2, 0.35), ts, 0.7, pan=0.2 * (-1) ** k)
    out = A.add_reverb(out, 0.22)
    fade = int(1.2 * SR)
    out[-fade:] *= np.linspace(1, 0, fade)[:, None] ** 1.5
    return out


def thud(heavy: float = 1.0) -> np.ndarray:
    n = int(0.6 * SR)
    t = np.arange(n) / SR
    body = np.sin(2 * np.pi * np.cumsum(70 + 90 * np.exp(-t / 0.02)) / SR) * np.exp(-t / 0.09)
    slap = bp(RNG.normal(0, 1, n), 400, 3500) * np.exp(-t / 0.012) * 0.7
    rattle = bp(RNG.normal(0, 1, n), 1200, 6000) * np.exp(-t / 0.05) * 0.12 * (0.5 + 0.5 * np.sin(2 * np.pi * 37 * t))
    return np.tanh(1.4 * (body * heavy + slap + rattle)) * 0.5


def crowd_bed(dur: float, excite: float) -> np.ndarray:
    """murmúrio de multidão: ruído em formantes, modulado em sílabas aleatórias"""
    n = int(dur * SR)
    t = np.arange(n) / SR
    out = np.zeros((n, 2))
    for c in range(2):
        voices = np.zeros(n)
        for v in range(14):
            lo, hi = RNG.uniform(350, 700), RNG.uniform(1100, 2600)
            x = bp(RNG.normal(0, 1, n), lo, hi)
            rate = RNG.uniform(3.5, 6.5) * (1 + 0.5 * excite)
            syl = np.clip(np.sin(2 * np.pi * rate * t + RNG.uniform(0, 6)), 0, None) ** 2
            voices += x * syl * RNG.uniform(0.4, 1.0)
        out[:, c] = voices
    return out * env(n, 0.3, 0.6)[:, None] * 0.05 * (0.6 + excite)


def sfx() -> np.ndarray:
    out = np.zeros((N, 2))
    pent = [62, 65, 67, 69, 72, 74, 77, 79, 81, 84, 86, 89, 91, 93]
    for s in S["signs"]:
        p = pan_of(s["rest"]["x"])
        place(out, A.whoosh(0.45, True, 0.55), s["release"] - 0.18, 0.9)
        place(out, A.whoosh(0.5, False, 0.4), s["land"] - 0.42, 0.7)
        heavy = 1.3 if s["organize"] or s["land"] < 5 else 0.8
        place(out, thud(heavy), s["land"], 1.0 if s["land"] < 13 else 0.75, pan=p)
        if s["land"] > 17:  # cada placa vira degrau: nota subindo
            row = round((S["world"]["floor"] - s["rest"]["y"] - 40) / 80)
            place(out, A.chime([pent[min(len(pent) - 1, row)] + 12], vol=0.9), s["land"] + 0.02, 0.9)
    # pancada na cabeça
    via = next(s for s in S["signs"] if s.get("via"))
    place(out, A.impact(False), via["via"]["t"], 0.8)
    place(out, A.pop(), via["via"]["t"], 0.5)
    # passos, pulos e pousos do herói
    H = S["hero"]
    for a, b in zip(H, H[1:]):
        if b.get("jump"):
            place(out, A.whoosh(0.35, True, 0.35), a["t"] - 0.05, 0.6)
            place(out, A.footstep(), b["t"], 1.6, pan=pan_of(b["x"]))
        if b.get("walk"):
            for t in np.arange(a["t"] + 0.1, b["t"], 0.17):
                place(out, A.footstep(), t, 0.8)
    # multidão: risadas no close e comemoração
    place(out, crowd_bed(1.7, 0.6), 7.0, 1.0)
    place(out, crowd_bed(1.6, 1.0), 12.8, 2.2)
    place(out, crowd_bed(2.0, 0.2), LAND + 0.2, 0.6)  # murmúrio de espanto
    # luz e explosão
    for k in range(3):  # (shimmer de mix_audio aceita até 1 s por chamada)
        place(out, A.shimmer(0.95, 30 + 20 * k, 0.6 + 0.3 * k), M["raysStart"] + 0.68 * k, 1.0)
    place(out, A.whoosh(1.2, True, 1.0), BURST - 1.15, 1.0)
    place(out, A.impact(True), BURST, 1.2)
    place(out, A.shimmer(1.0, 90, 1.4), BURST, 1.0)
    # mortal e pouso no topo
    place(out, A.whoosh(0.7, True, 0.8), LAND - 0.65, 1.0)
    place(out, A.impact(True), LAND, 1.0)
    place(out, A.shimmer(1.0, 70, 1.2), LAND, 1.0)
    # texto final e logo
    place(out, A.whoosh(0.4, True, 0.5), M["text1"] - 0.1, 0.7)
    place(out, A.whoosh(0.3, False, 0.8), M["text2"] - 0.22, 0.9)
    place(out, A.impact(False), M["text2"], 0.9)
    place(out, A.chime([74, 78, 81, 86], 0.06, 1.0), M["logo"], 1.0)
    return out


def main() -> None:
    meter = pyln.Meter(SR)
    mus = music()
    fx = sfx()
    mus *= 10 ** ((-17.5 - meter.integrated_loudness(mus)) / 20)
    fx *= 10 ** ((-18.0 - meter.integrated_loudness(fx)) / 20)
    mix = mus + fx
    mix *= 10 ** ((-14.0 - meter.integrated_loudness(mix)) / 20)
    mix = A.limiter(mix, -1.3)
    mix *= 10 ** ((-14.0 - meter.integrated_loudness(mix)) / 20)
    mix = A.limiter(mix, -1.3)
    print("LUFS", round(meter.integrated_loudness(mix), 2), "pico dB", round(20 * np.log10(np.abs(mix).max()), 2))
    outp = os.path.join(ROOT, "public", "vira", "audio", "VERSAOX_DEGRAUS_MIX.wav")
    sf.write(outp, mix.astype(np.float32), SR, subtype="PCM_24")
    stems = os.path.join(ROOT, "public", "vira", "audio", "stems")
    os.makedirs(stems, exist_ok=True)
    sf.write(os.path.join(stems, "degraus_trilha.wav"), mus.astype(np.float32), SR, subtype="PCM_24")
    sf.write(os.path.join(stems, "degraus_efeitos.wav"), fx.astype(np.float32), SR, subtype="PCM_24")
    print("ok", outp)


if __name__ == "__main__":
    main()
