"""Som do comercial completo (30 s): narração, piano e cordas gravados, base eletrônica discreta e efeitos.
   python audio/comercial.py          grava public/audio/comercial.flac, comercial-voz.flac e src/falas.json"""
import json, os, subprocess, sys
import numpy as np, soundfile as sf
from scipy.signal import butter, sosfiltfilt, resample_poly
from scipy.ndimage import uniform_filter1d, minimum_filter1d
AQUI = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, AQUI)
import previa as P
from previa import SR, ler, filtro, env, som, nota, cordas, reverb, norm, midi
DUR = 30.0; N = int(DUR * SR); P.N = N; RITMO = 1.05
FONTE = f"{AQUI}/fontes/voz-comercial.mp3"
# (entrada no filme, início e fim na gravação, respirações encurtadas: (de, até, quanto fica))
TRECHOS = [(4.70, 0.0, 5.13, [(2.53, 2.84, .16), (3.75, 4.05, .16)]),
           (9.62, 6.36, 15.13, [(7.80, 8.21, .14), (9.70, 10.01, .17), (11.60, 12.16, .36), (12.66, 13.20, .32), (13.62, 14.21, .28)]),
           (17.30, 16.36, 21.97, [(16.84, 17.21, .20), (18.79, 19.22, .26)]),
           (22.62, 23.33, 28.38, [(24.98, 25.34, .14), (26.34, 26.87, .24)]),
           (27.22, 29.22, 31.0, [])]
PALAVRAS = [("Seu", 0), ("veículo", .313), ("faz", .882), ("parte", 1.231), ("da", 1.579), ("sua", 1.741), ("rotina,", 1.939), ("do", 2.84), ("seu", 2.995), ("trabalho", 3.204), ("e", 4.05), ("dos", 4.145), ("seus", 4.296), ("planos.", 4.574),
    ("Com", 6.38), ("a", 6.641), ("Top", 6.86), ("Brasil,", 7.175), ("você", 8.21), ("encontra", 8.51), ("proteção", 9.009), ("para", 10.01), ("sua", 10.263), ("bike", 10.565), ("elétrica,", 10.925), ("moto,", 12.16), ("carro", 13.2), ("ou", 14.21), ("caminhão.", 14.454),
    ("Porque,", 16.38), ("diante", 17.218), ("de", 17.764), ("um", 17.868), ("imprevisto,", 18.019), ("faz", 19.22), ("toda", 19.621), ("a", 19.993), ("diferença", 20.062), ("ter", 20.85), ("com", 21.072), ("quem", 21.258), ("contar.", 21.456),
    ("Fale", 23.35), ("agora", 23.638), ("com", 24.021), ("a", 24.207), ("Eloiza,", 24.312), ("da", 25.34), ("Top", 25.542), ("Brasil,", 25.832), ("e", 26.87), ("solicite", 26.982), ("sua", 27.574), ("cotação.", 27.783), ("Proteja", 29.25), ("o", 29.861), ("que", 29.931), ("você", 30.047), ("conquistou.", 30.372)]
def tempo(t):
    for ini, a, b, cortes in TRECHOS:
        if a - .01 <= t < b: return ini + (t - a - sum((min(t, y) - x) - q if t >= y else 0 for x, y, q in cortes)) / RITMO
def fala_nova():
    bruto = ler(FONTE).mean(0); o = np.zeros((2, N)); k = int(.012 * SR); fins = []
    for ini, a, b, cortes in TRECHOS:
        ps, t = [], a
        for x, y, q in cortes: ps.append((t, x + q / 2)); t = y - q / 2
        ps.append((t, b)); s = np.zeros(0)
        for a0, b0 in ps:
            i, j = int(a0 * SR), int(b0 * SR); q = bruto[max(0, i - (k if len(s) else 0)):j].copy()
            if len(s): r = np.linspace(0, 1, k); s[-k:] = s[-k:] * (1 - r) + q[:k] * r; s = np.r_[s, q[k:]]
            else: s = q
        r = subprocess.run(["ffmpeg", "-v", "error", "-f", "f32le", "-ac", "1", "-ar", str(SR), "-i", "-", "-af", f"rubberband=tempo={RITMO}:formant=preserved:pitchq=quality:transients=smooth", "-f", "f32le", "-"], input=s.astype(np.float32).tobytes(), capture_output=True, check=True).stdout
        s = np.frombuffer(r, np.float32).astype(float).copy(); s *= env(len(s), .008, .03); s = trata(s); fins.append(round(ini + len(s) / SR, 2)); som(o, np.stack([s, s]), ini)
    print("fim de cada trecho", fins); return o + .035 * (reverb(o, 1) - o)
def trata(x):                                                    # mesma cadeia da abertura
    x = filtro(x, "highpass", 75); corpo = filtro(x, "bandpass", [130, 260], 1); brilho = filtro(x, "highpass", 5200, 1); x = x + .10 * corpo + .16 * brilho
    e = np.sqrt(np.maximum(sosfiltfilt(butter(1, 14, fs=SR, output="sos"), x ** 2), 1e-9)); x = x * np.minimum((e / .085) ** (1 / 2.6 - 1), 1); return x / np.sqrt((x[np.abs(x) > .01] ** 2).mean()) * .125
# ---------------------------------------------------------------- música: 100 por minuto a partir de 4,72 s
B0, T = 4.72, .6
ACORDES = [(4.72, "D2", ("D3", "A3", "D4", "F4")), (7.12, "As1", ("As2", "F3", "D4", "F4")), (9.52, "F2", ("F3", "C4", "F4", "A4")), (11.92, "C2", ("E3", "C4", "E4", "G4")), (14.32, "As1", ("F3", "As3", "D4", "F4")),
           (17.10, "G1", ("G3", "As3", "D4", "G4")), (19.52, "As1", ("F3", "As3", "D4", "F4")), (20.92, "C2", ("E3", "C4", "E4", "G4")), (22.30, "F2", ("F3", "C4", "F4", "A4")), (24.72, "As1", ("F3", "As3", "D4", "F4")), (26.52, "C2", ("G3", "C4", "E4", "G4")), (28.62, "F2", ("F3", "C4", "F4", "A4"))]
def musica():
    abre = P.musica() * 1.0; fd = np.ones(N); i, j = int(4.6 * SR), int(6.6 * SR); fd[i:j] = np.cos(np.linspace(0, np.pi / 2, j - i)); fd[j:] = 0
    p, c, el = np.zeros((2, N + 4 * SR)), np.zeros((2, N + 4 * SR)), np.zeros((2, N + 4 * SR)); fim = [a[0] for a in ACORDES[1:]] + [30.6]
    forca = lambda t: float(np.interp(t, [4.7, 9.5, 14, 16.8, 17.1, 19.5, 22.2, 22.3, 28.6], [.62, .80, 1.0, 1.05, .52, .62, .88, 1.0, 1.05]))
    for (t, baixo, notas), t1 in zip(ACORDES, fim):
        d, f = t1 - t, forca(t + .1); x = nota("piano", baixo, 5); som(p, x * env(x.shape[1], .001, .4), t, .075 * f, -.1); x = nota("piano", notas[0], 4); som(p, x * env(x.shape[1], .001, .4), t, .040 * f)
        cordas(c, "contrabass", baixo, t - .1, d + .5, .050 * f, .35, .6); cordas(c, "cello", notas[0], t - .1, d + .5, .040 * f, .4, .6, -.2); cordas(c, "cello", notas[1], t - .05, d + .45, .032 * f, .45, .6, .2)
        if t > 9 and not 17 < t < 19.4: cordas(c, "violin", notas[2], t, d + .4, .020 * f, .5, .6, .3)
        n = int(round(d / (T / 2)))
        for i in range(n):                                       # colcheias do piano: o pulso que leva o filme
            tt = t + i * d / n; m = notas[[0, 2, 1, 3, 2, 1, 3, 2][i % 8]]; x = nota("piano", m, 1.6); som(p, x * env(x.shape[1], .001, .5), tt + .004 * ((i * 7) % 3), .040 * forca(tt) * (1.2 if i % 4 == 0 else .82), .35 * np.sin(i * 1.3))
    mel = [(9.52, "A4", 1.7), (11.32, "C5", .6), (11.92, "G4", 1.7), (13.72, "A4", .6), (14.32, "As4", 1.2), (15.52, "D5", 1.5), (22.30, "A4", 1.2), (23.50, "C5", 1.2), (24.72, "D5", .9), (25.62, "F5", .9), (26.52, "E5", 1.0), (27.52, "G5", 1.1), (28.62, "F5", 1.9)]
    for t, n, d in mel: cordas(c, "violin", n, t - .05, d + .25, .034 * forca(t), .22, .45, .15)
    # base eletrônica: bumbo macio, sub e um tique, só enquanto há movimento
    q = np.arange(int(.5 * SR)) / SR; bumbo = np.sin(2 * np.pi * np.cumsum(46 + 70 * np.exp(-q / .022)) / SR) * np.exp(-q / .14); tq = filtro(P.rng.standard_normal((2, int(.06 * SR))), "highpass", 7000) * np.exp(-np.arange(int(.06 * SR)) / SR / .012)
    t = B0
    while t < 28.5:
        if t < 16.6 or t > 22.2:
            k = forca(t); som(el, np.stack([bumbo] * 2), t, .095 * k)
            for u, g in ((T / 2, 1), (T * .75, .5)): som(el, tq, t + u, .016 * k * g, .3)
        t += T
    for (t, baixo, _), t1 in zip(ACORDES, fim):
        d = t1 - t; q = np.arange(int(d * SR)) / SR; fz = 440 * 2 ** ((midi(baixo) - 69) / 12); w = np.tanh(1.5 * np.sin(2 * np.pi * fz * q)) + .25 * np.sin(4 * np.pi * fz * q); som(el, filtro(np.stack([w, w]) * env(len(w), .03, .12), "lowpass", 260), t, .030 * forca(t))
    corpo = reverb(filtro(p, "lowpass", 7800), .30) + reverb(filtro(c, "lowpass", 5600), .40) + el; ent = np.zeros(corpo.shape[1]); i = int(4.60 * SR); ent[i:] = 1; ent[i:i + int(.1 * SR)] = np.linspace(0, 1, int(.1 * SR)); corpo *= ent
    # assinatura: três notas que fecham na tônica junto com a marca
    s = np.zeros_like(corpo)
    for t, n, v in ((28.62, "C5", .7), (28.92, "F5", .8), (29.22, "A5", 1.0), (29.22, "F4", .5), (28.62, "F2", .9)): x = nota("piano", n, 3); som(s, x * env(x.shape[1], .001, .4), t, .085 * v)
    return (abre * fd) + (corpo + reverb(s, .6))[:, :N]
def sobe(d, a=300, b=5000):                                      # ar que cresce até o corte
    n = int(d * SR); x = P.rng.standard_normal((2, n)); q = np.linspace(0, 1, n); return norm(filtro(filtro(x, "highpass", a), "lowpass", b), 1) * q ** 3 * np.minimum(1, (1 - q) / .04)
def efeitos(M):
    e = np.zeros((2, N + 4 * SR)); a = P.efeitos(); fd = np.ones(N); i, j = int(4.4 * SR), int(5.3 * SR); fd[i:j] = np.linspace(1, 0, j - i); fd[j:] = 0; e[:, :N] += a * fd
    f = lambda n: ler(f"{AQUI}/fontes/{n}.mp3")
    def pega(n, t, pico, d=None, r=.35, pan=0.): x = f(n); x = x[:, :int((d or 99) * SR)]; som(e, norm(x, pico) * env(x.shape[1], .02, r), t, 1, pan)
    for t in (M["c2"], M["c3"], M["c4"], M["c5"]): x = sobe(.55); som(e, x, t - .55, .050)
    pega("carro", M["moto"] - .35, .10, 1.5); pega("moto", M["moto"], .13, 1.2, .5); pega("bike", M["bike"], .10, 1.2); pega("caminhao", M["cam"] + .1, .13, 1.4, .6)
    x = f("impacto"); som(e, norm(x, .20) * env(x.shape[1], .002, .6), M["c3"]); som(e, norm(x, .24) * env(x.shape[1], .002, .8), M["c5"]); som(e, norm(x, .13)[:, :int(1.2 * SR)] * env(int(min(x.shape[1], 1.2 * SR)), .002, .7), M["c4"])
    for n, t in zip(("whoosh1", "whoosh2", "whoosh1", "whoosh2"), (M["i1"], M["i2"], M["i3"], M["i4"])): x = f(n); pk = np.argmax(np.abs(x).max(0)) / SR; som(e, norm(x, .085), t - pk)
    q = np.arange(int(.05 * SR)) / SR; tic = np.sin(2 * np.pi * 1900 * q) * np.exp(-q / .007) + .5 * np.sin(2 * np.pi * 3100 * q) * np.exp(-q / .004)
    for t in M["tics"]: som(e, np.stack([tic, tic]), t, .030)
    return e[:, :N]
def marcas():
    """Pontos de corte do filme; o Remotion lê os mesmos números em src/falas.json."""
    w = lambda n, k=0: [tempo(t) for p, t in PALAVRAS if p.startswith(n)][k]
    m = dict(c2=4.72, moto=5.92, bike=7.12, cam=8.32, c3=9.52, i1=w("bike") - .22, i2=w("moto") - .16, i3=w("carro") - .16, i4=w("ou") - .02, c4=17.10, at=w("faz", 1) - .1, c5=22.30); m["tics"] = [m["at"] + .5 + .34 * i for i in range(3)]; return m
if __name__ == "__main__":
    M = marcas(); json.dump(dict(marcas=M, palavras=[[p, round(tempo(t), 3)] for p, t in PALAVRAS]), open(f"{AQUI}/../src/falas.json", "w"), ensure_ascii=False, indent=1); print({k: v if isinstance(v, list) else round(v, 2) for k, v in M.items()})
    v = P.voz(); v = v + fala_nova(); m, e = musica() * .46, efeitos(M)
    en = sosfiltfilt(butter(1, 2.2, fs=SR, output="sos"), np.abs(v).max(0)); en = np.clip(en / np.percentile(en, 92), 0, 1); mix = v + m * (1 - .42 * en) + e * (1 - .3 * en); q = int(.5 * SR); mix[:, -q:] *= np.cos(np.linspace(0, np.pi / 2, q)) ** .8
    import pyloudnorm as pln
    med = pln.Meter(SR); teto = 10 ** (-1.4 / 20); w = int(.004 * SR * 4)
    for _ in range(4):
        mix *= 10 ** ((-14 - med.integrated_loudness(mix.T)) / 20); up = resample_poly(mix, 4, 1, axis=1); need = np.minimum(1, teto / np.maximum(np.abs(up).max(0), 1e-9)); need = uniform_filter1d(minimum_filter1d(need, 2 * w + 1), w); mix = resample_poly(up * need, 1, 4, axis=1)[:, :N]
    out = f"{AQUI}/../public/audio"; os.makedirs(out, exist_ok=True); sf.write(f"{out}/comercial.flac", mix.T, SR, subtype="PCM_24"); sf.write(f"{out}/comercial-voz.flac", np.clip(v, -1, 1).T, SR, subtype="PCM_24")
    r = lambda x: round(20 * np.log10(np.sqrt((x ** 2).mean()) + 1e-9), 1); print("LUFS", round(med.integrated_loudness(mix.T), 2), "pico", round(20 * np.log10(np.abs(resample_poly(mix, 4, 1, axis=1)).max()), 2))
    for a, b in ((.8, 4.4), (4.8, 9.2), (9.7, 16.7), (17.4, 22), (22.7, 29)): f = slice(int(a * SR), int(b * SR)); print(a, b, "voz/música/efeitos", r(v[:, f]), r((m * (1 - .42 * en))[:, f]), r(e[:, f]))
