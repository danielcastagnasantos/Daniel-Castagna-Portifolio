"""
Versão X — Método VIRA (versão com gancho): trilha, efeitos e mixagem.

Reaproveita os instrumentos e efeitos sintetizados de mix_audio.py (100% originais,
livres para uso comercial) com um arranjo novo:
  0,0 s   batida já no 1º quadro + impacto (gancho)
  4,9 s   tensão: some a bateria; em "trava" a trilha congela; riser até o processo
  8,15 s  groove (processo: Claude, editor, agendamento)
  18,05 s groove completo (e-book, páginas, preço) e fade-out no fim

Saída: public/vira/audio/VERSAOX_METODO_VIRA_GANCHO_MIX.wav (-14 LUFS, pico ≤ -1 dBTP)
Uso:   python3 scripts/mix_gancho.py
"""
import json
import os
import sys

import numpy as np
import pyloudnorm as pyln
import soundfile as sf
from scipy import signal

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import mix_audio as A  # noqa: E402  (instrumentos, efeitos, limitador)

ROOT = A.ROOT
PUB = A.PUB
SR = A.SR
G = json.load(open(os.path.join(ROOT, "src", "vira", "timeline_gancho.json"), encoding="utf-8"))
M = G["marks"]
DUR = G["duration"]
N = int(round(DUR * SR))
place, s2i = A.place, A.s2i
OFF = G["v1Offset"]  # deslocamento das cenas reaproveitadas em relação à versão 1


def music() -> np.ndarray:
    keys = np.zeros((N, 2))
    drums = np.zeros((N, 2))
    bass = np.zeros((N, 2))
    BAR, STEP = A.BAR, A.STEP
    grid0 = G["scenes"]["s3"][0] - 5 * BAR  # um compasso cai exatamente no início do processo (8,15 s)

    def level_at(t0: float) -> str:
        if t0 < G["scenes"]["fear"][0] - 0.3:
            return "groove"
        if t0 < G["scenes"]["s3"][0] - 0.05:
            return "tense"
        if t0 < G["scenes"]["s7"][0] - 0.3:
            return "groove"
        return "full"

    bi = 0
    t0 = grid0
    while t0 < DUR:
        lvl = level_at(t0)
        root, tri = A.CHORDS[bi % 4]
        tones = tri + [tri[0] + 12]
        place(keys, A.pad([A.midi(m) for m in tri], BAR, 0.55 if lvl == "full" else 0.35), t0)
        if lvl != "tense":
            for s in range(8):
                m = tones[A.ARP[s]] + 12
                vel = (0.85 if s % 4 == 0 else 0.6) * A.RNG.uniform(0.85, 1.0)
                place(keys, A.piano(A.midi(m), STEP * 2.2, vel), t0 + s * STEP * 2, 1.0, pan=A.RNG.uniform(-0.3, 0.3))
            for s in (0, 10) + ((7,) if bi % 2 else ()):
                place(drums, A.kick(), t0 + s * STEP)
            place(drums, A.clap(), t0 + 8 * STEP, 0.9, pan=0.05)
            for s in range(0, 16, 2):
                place(drums, A.hat(), t0 + s * STEP, 0.9 if s % 4 == 0 else 0.55, pan=0.25)
            if bi % 2 == 1:
                for s in (13, 14, 15):
                    place(drums, A.hat(), t0 + s * STEP, 0.45, pan=0.25)
            if bi % 4 == 3:
                for j in range(6):
                    place(drums, A.hat(), t0 + 12 * STEP + j * STEP * 4 / 6, 0.35 + 0.08 * j, pan=0.25)
            place(bass, A.sub808(A.midi(root - 12), STEP * 9), t0)
            place(bass, A.sub808(A.midi(root - 12), STEP * 5), t0 + 10 * STEP, 0.8)
            if lvl == "full" and bi % 2 == 0:
                place(bass, A.sub808(A.midi(root - 5), STEP * 2), t0 + 14 * STEP, 0.6)
        else:
            # tensão: só pad, sub sustentado e um tique de relógio nas semínimas
            n = int(BAR * SR)
            tt = np.arange(n) / SR
            y = np.sin(2 * np.pi * A.midi(root - 12) * tt) * A.env_adsr(n, 0.3, 0.2, 0.9, 0.4) * 0.22
            place(bass, y, t0)
            for s in range(0, 16, 4):
                place(drums, A.click(2600, 0.5), t0 + s * STEP, 0.6, pan=-0.2)
        bi += 1
        t0 += BAR

    root, tri = A.CHORDS[0]
    place(keys, A.pad([A.midi(m) for m in tri + [tri[0] + 12]], 2.5, 0.8), M["price"], 1.8)
    for m in tri:
        place(keys, A.piano(A.midi(m + 12), 1.5, 0.9), M["price"])

    keys = A.add_reverb(A.hp(keys, 120), 0.55)
    mix = keys * 0.9 + A.hp(drums, 30) * 0.75 + A.lp(bass, 220) * 0.85

    g = np.ones(N)
    # "trava": a trilha congela (cai para 25 %) até "presta atenção"
    a, b = s2i(M["trava"]), s2i(M["presta"])
    g[a : a + int(0.04 * SR)] = np.linspace(1, 0.25, int(0.04 * SR))
    g[a + int(0.04 * SR) : b] = 0.25
    g[b : b + int(0.5 * SR)] = np.linspace(0.25, 1, int(0.5 * SR))
    fo0 = s2i(DUR - 1.8)
    g[fo0:] *= np.linspace(1, 0, N - fo0) ** 1.6
    return mix * g[:, None]


def sfx() -> np.ndarray:
    fx = np.zeros((N, 2))
    o3, o4, o5, o8, o9 = OFF["s3"], OFF["s4"], OFF["s5"], OFF["s8"], OFF["s9"]
    # GANCHO
    place(fx, A.impact(True), 0.0, 0.9)
    place(fx, A.shimmer(0.9, 60, 0.9), 0.05)
    place(fx, A.whoosh(0.6, True, 0.7), M["aparecer"] - 0.42)
    place(fx, A.impact(False), M["aparecer"], 0.6)
    place(fx, A.pop(), M["aparecer"] + 0.05, 0.8, pan=0.3)
    place(fx, A.click(1800, 1.0), M["nemUm"], 1.0)
    place(fx, A.impact(False), M["segundo"], 0.45)
    place(fx, A.chime([81], 0.0, 0.35), M["segundo"])
    # MEDO DA CÂMERA
    place(fx, A.whoosh(0.7, True, 0.9), G["scenes"]["fear"][0] - 0.42)
    for t in (5.05, 5.2):
        place(fx, A.chime([93], 0.0, 0.32), t, pan=0.4)  # bipe de gravação
    place(fx, A.impact(False), M["trava"], 0.65)
    place(fx, A.whoosh(0.5, True, 0.8), M["presta"] - 0.2)
    place(fx, A.pop(), M["presta"] + 0.08, 0.7, pan=0.3)
    place(fx, A.shimmer(0.8, 50, 0.9), M["presta"] + 0.1)
    place(fx, A.riser(0.75), G["scenes"]["s3"][0] - 0.75, 0.6)
    # CLAUDE (mesmos eventos da versão 1, deslocados)
    place(fx, A.whoosh(0.6, True, 0.8), 8.48 + o3 - 0.35)
    place(fx, A.pop(), 8.72 + o3, 0.5, pan=0.3)
    place(fx, A.shimmer(0.7, 40, 0.8), 8.9 + o3)
    text = "Até quando você vai continuar falando que amanhã começa?"
    ta, tb = M["typeStart"], M["typeEnd"]
    for i, ch in enumerate(text):
        if ch != " ":
            place(fx, A.keystroke(), ta + (tb - ta) * i / len(text), 1.0, pan=A.RNG.uniform(-0.2, 0.2))
    # EDITOR
    place(fx, A.whoosh(0.6, True, 0.8), 11.62 + o4 - 0.35)
    for t in (11.95, 12.15, 12.35, 12.41, 12.47, 12.53, 12.55, 12.59, 12.65, 12.71):
        place(fx, A.click(A.RNG.uniform(2400, 3600), 0.8), t + o4, 1.0, pan=A.RNG.uniform(-0.4, 0.4))
    for t in (M["syncVoz"], M["syncCenas"], M["syncLegendas"]):
        place(fx, A.chime([84, 91], 0.05, 0.55), t)
    # AGENDAMENTO
    place(fx, A.whoosh(0.6, True, 0.8), 15.82 + o5 - 0.35)
    for t in (16.1, 16.3, 16.5, 16.7, 16.9):
        place(fx, A.footstep(), t + o5, 1.0, pan=-0.2)
    place(fx, A.click(2600, 1.2), M["tapButton"], 1.0, pan=0.25)
    place(fx, A.chime([76, 83, 88], 0.08, 1.0), M["confirm"])
    place(fx, A.shimmer(0.5, 30, 0.6), M["confirm"] + 0.05)
    # E-BOOK
    place(fx, A.whoosh(0.8, True, 1.0), M["bookReveal"] - 0.45)
    place(fx, A.impact(True), M["bookReveal"], 0.6)
    place(fx, A.shimmer(1.2, 60, 0.9), M["bookReveal"] + 0.05)
    # PÁGINAS
    place(fx, A.whoosh(0.6, True, 0.8), 23.78 + o8 - 0.35)
    for t in (24.0, 25.98, 27.72):
        place(fx, A.page_flip(0.42), t + o8)
    for t in (M["item1"], M["item2"], M["item3"]):
        place(fx, A.impact(False), t, 0.4)
        place(fx, A.chime([81], 0.0, 0.35), t)
    # PREÇO E CTA
    place(fx, A.whoosh(0.6, True, 0.9), 29.08 + o9 - 0.35)
    place(fx, A.riser(0.9), M["price"] - 0.9, 0.7)
    place(fx, A.impact(True), M["price"], 1.1)
    place(fx, A.shimmer(1.4, 90, 1.2), M["price"] + 0.02)
    place(fx, A.impact(False), M["cta"], 0.35)
    place(fx, A.pop(), M["cta"] + 0.02, 0.6)
    place(fx, A.pop(), M["linkBio"], 0.7)
    place(fx, A.chime([88, 93], 0.06, 0.6), M["linkBio"] + 0.02)
    place(fx, A.impact(True), DUR - 1.4, 0.45)
    place(fx, A.shimmer(0.8, 40, 0.6), DUR - 1.4)
    return fx


def main() -> None:
    meter = pyln.Meter(SR)
    vo = np.zeros((N, 2))
    for v in G["vo"]:
        place(vo, A.hp(A.load_mono(os.path.join(PUB, v["file"])), 70), v["start"])
    vo_l = meter.integrated_loudness(vo)
    vo *= 10 ** ((-14.5 - vo_l) / 20)  # mesma referência da versão 1

    mus = music()
    mus *= 10 ** ((-23.5 - meter.integrated_loudness(mus)) / 20)

    env = np.abs(vo).max(axis=1)
    c = np.exp(-1 / (0.01 * SR))
    env = signal.lfilter([1 - c], [1, -c], env)
    thr = np.percentile(env[env > 1e-4], 60)
    act = np.clip(env / (thr + 1e-9), 0, 1)
    g = np.empty_like(act)
    cur = 0.0
    a_c, r_c = np.exp(-1 / (0.02 * SR)), np.exp(-1 / (0.35 * SR))
    for i, v in enumerate(act):
        cur = v + (cur - v) * (a_c if v > cur else r_c)
        g[i] = cur
    mus *= (10 ** (-7.5 * g / 20))[:, None]

    fx = sfx()
    fx *= 10 ** ((-23.0 - meter.integrated_loudness(fx)) / 20)
    fx *= (10 ** (-3.0 * g / 20))[:, None]

    mix = vo + mus + fx
    for _ in range(3):
        L = meter.integrated_loudness(mix)
        mix = A.limiter(mix * 10 ** ((-14.0 - L) / 20), -1.3)
    L = meter.integrated_loudness(mix)
    print(f"final {L:.2f} LUFS | pico {20 * np.log10(np.abs(mix).max()):.2f} dBFS")

    out = os.path.join(PUB, G["audio"])
    sf.write(out, mix.astype(np.float32), SR, subtype="PCM_24")
    stems = os.path.join(PUB, "vira", "audio", "stems")
    os.makedirs(stems, exist_ok=True)
    for name, x in (("gancho_narracao", vo), ("gancho_trilha", mus), ("gancho_efeitos", fx)):
        sf.write(os.path.join(stems, f"{name}.wav"), (x * 0.5).astype(np.float32), SR, subtype="PCM_24")
    v1 = vo.mean(axis=1)
    sf.write(
        os.path.join(stems, "gancho_narracao_separada_-16LUFS.wav"),
        (v1 * 10 ** ((-16 - meter.integrated_loudness(v1)) / 20)).astype(np.float32),
        SR,
        subtype="PCM_24",
    )
    print("ok", out)


if __name__ == "__main__":
    main()
