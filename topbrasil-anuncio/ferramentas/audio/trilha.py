"""Trilha original do anúncio. 100 BPM, ré menor que se resolve em fá maior quando a marca chega.

Os cortes caem no tempo da música: 1 tempo = 0,6 s = 36 quadros.
"""
import numpy as np
from scipy.signal import butter, sosfiltfilt
from sintese import *

B = .6; S16 = B / 4
ACORDE = {
    'Dm9': (['D3', 'A3', 'C4', 'E4', 'F4'], 'D1', ['D4', 'A4', 'E5', 'F5', 'A4', 'C5', 'E5', 'A4']),
    'Bb': (['Bb2', 'F3', 'A3', 'C4', 'D4'], 'Bb0', ['D4', 'Bb4', 'C5', 'F5', 'Bb4', 'D5', 'C5', 'F4']),
    'F': (['F3', 'A3', 'C4', 'G4'], 'F1', ['F4', 'C5', 'G5', 'A5', 'C5', 'F5', 'G5', 'C5']),
    'F/A': (['A2', 'F3', 'C4', 'G4'], 'A0', ['F4', 'C5', 'G5', 'A5', 'C5', 'F5', 'G5', 'C5']),
    'C': (['C3', 'G3', 'D4', 'E4'], 'C1', ['E4', 'C5', 'D5', 'G5', 'C5', 'E5', 'D5', 'G4']),
    'C/E': (['E3', 'G3', 'C4', 'D4'], 'E1', ['E4', 'C5', 'D5', 'G5', 'C5', 'E5', 'D5', 'G4']),
    'Csus': (['C3', 'G3', 'C4', 'F4'], 'C1', ['F4', 'C5', 'G5', 'F5', 'C5', 'G5', 'C6', 'G5']),
}


def compor(v, t0, total, gancho):
    """devolve as pistas separadas: ritmo, baixo, harmonia, melodia, tensão"""
    rit, bx, har, mel, ten = (Pista(total) for _ in range(5)); bum = []
    K, KL, CL = bumbo(54), bumbo(50, .7, 95, .24, .2), palma()
    def chute(t, g=1.0, leve=False): rit.por(KL if leve else K, t, g); bum.append((t, g))
    def arpejo(ac, t, n, g, brilho, passo=S16, oit=0):
        q = ACORDE[ac][2]
        for i in range(n): mel.por(dedilhado(hz(q[i % 8]) * 2 ** oit, .8, brilho(i / max(1, n - 1)), .34), t + i * passo, g * (1 if i % 4 == 0 else .62 if i % 2 == 0 else .46))
    # ---------- gancho
    D0 = gancho
    if v == 'c':
        # carro andando: motor de semicolcheias que perde força quando ele para
        for i in range(8): bx.por(baixo(hz('D1') * 2, S16 * .8, 1.6), i * S16, .5)
        for t in (0, B): chute(t, .8)
        for i in range(8): rit.por(chimbal(), i * S16, .55 if i % 2 else .3)
        n = int(.5 * SR); q = tom_varre(.7, hz('D3'), hz('D1') / 2, 5, .8) * env(.7, .01, .4); ten.por(q, 1.2, .55); har.por(colchao(['D2', 'A2', 'D3'], 1.35, 700, .05, .2), 0, .8)
        for t in (1.8, 2.4, 3.0, 3.6): bx.por(pulso_grave(1.0, 39, .8), t, .5 + .05 * (t - 1.8))
        har.por(colchao(['D2', 'A2', 'E3'], D0 - 1.5, lambda t: 260 + 240 * (t / 3) ** 2, 1.2, .4), 1.6, .9)
    else:
        em = .22 if v == 'a' else .12
        bx.por(pulso_grave(1.3, 40, 1.1), em, .72)
        k = 1
        while k * B < D0 - .05: bx.por(pulso_grave(1.1, 40, 1.0), k * B + (.02 if k == 1 else 0), .55 + .3 * k * B / D0); k += 1
        har.por(colchao(['D2', 'A2', 'D3'], D0 + .5, lambda t: 170 + 520 * (t / 3.2) ** 2, .9, .5), .1, .95)
        for i, n in enumerate(('A5', 'D5', 'E5') if v == 'a' else ('A5', 'E5', 'D5', 'E5')): mel.por(vidro(hz(n), 2.2, .5), B * (i + 1) + B / 2, .3)
    ten.por(ruido_varre(1.1, 500, 5200, .7, 1.6) * np.linspace(0, 1, int(1.1 * SR)) ** 2.4, D0 - 1.1, .26)
    # ---------- cena 2: cinco tempos de construção
    har.por(colchao(ACORDE['Dm9'][0], 3 * B + .3, lambda t: 420 + 700 * t / 1.8, .15, .4), D0, 1.0); har.por(colchao(ACORDE['C'][0], 2 * B, lambda t: 900 + 1500 * (t / 1.2) ** 1.5, .12, .16), D0 + 3 * B, 1.0)
    arpejo('Dm9', D0, 12, .42, lambda k: .5 + .5 * k); arpejo('C', D0 + 3 * B, 7, .5, lambda k: 1.0 + .5 * k)
    for i, t in enumerate((0, 1, 2, 3)): chute(D0 + t * B, .62 + .06 * i, True)
    for i in range(4, 19): rit.por(chimbal(.07, .012), D0 + i * S16, .16 + .02 * i * (1 if i % 2 == 0 else .6))
    bx.por(baixo(hz('D1') * 2, B * 2.9), D0, .42); bx.por(baixo(hz('C1') * 2, B * 1.5), D0 + 3 * B, .46)
    ten.por(ruido_varre(1.75, 300, 9000, .6, 1.4) * np.linspace(0, 1, int(1.75 * SR)) ** 2.2, t0 - 1.8, .42); ten.por(tom_varre(1.5, hz('D3'), hz('D5'), 5, 1.8) * np.linspace(0, 1, int(1.5 * SR)) ** 2.4, t0 - 1.56, .22)
    # ---------- cena 3: um acorde por veículo
    ten.por(estrondo(2.2, 36), t0, .62)
    for c, ac in enumerate(('Dm9', 'Bb', 'F', 'C')):
        t = t0 + c * 2 * B; notas, raiz, _ = ACORDE[ac]; f = hz(raiz) * (2 if hz(raiz) < 40 else 1)
        har.por(colchao(notas, 2 * B + .12, lambda x, c=c: 1500 + 350 * c + 900 * np.exp(-x / .25), .012, .14), t, .86)
        if c: ten.por(estrondo(1.3, 40), t, .26)
        for i in (0, 1.75, 2, 3, 3.5) if c % 2 == 0 else (0, .75, 2, 2.75, 3.5): bx.por(baixo(f, B * (.42 if i % 1 else .62), 1.3), t + i * B / 2, .62)
        for i in (0, 1): chute(t + i * B, 1.0)
        chute(t + 1.75 * B, .5); rit.por(CL, t + B, .8)
        for i in range(8): rit.por(chimbal(.08, .03 if i % 4 == 2 else .013), t + i * S16, (.52 if i % 4 == 2 else .3 if i % 2 == 0 else .2))
        arpejo(ac, t, 8, .5, lambda k: 1.5)
    # ---------- "A Top Brasil tem proteção para você": abre
    t = t0 + 8 * B; ten.por(estrondo(2.4, 36), t, .5)
    for c, (ac, n) in enumerate((('Bb', 2), ('C', 2))):
        u = t + c * 2 * B; notas, raiz, _ = ACORDE[ac]; f = hz(raiz) * (2 if hz(raiz) < 40 else 1); har.por(colchao(notas + [notas[-1][:-1] + str(int(notas[-1][-1]) + 1)], n * B + .2, 2300, .03, .2), u, 1.0); bx.por(baixo(f, n * B * .95), u, .6); arpejo(ac, u, 8, .46, lambda k: 1.7)
        chute(u, .95); chute(u + 1.5 * B, .5, True); rit.por(CL, u + B, .55)
        for i in range(4): rit.por(chimbal(.1, .03), u + (i + .5) * B / 2, .3)
    for i, n in enumerate(('C5', 'F5', 'A5', 'G5')): mel.por(vidro(hz(n), 2.0, .8), t + (0, 1, 2, 3)[i] * B, .4)
    # ---------- imprevistos: a música perde a luz
    t = t0 + 12 * B; ten.por(tom_varre(.55, hz('D4'), hz('D2'), 5, .7) * env(.55, .004, .35), t, .34); har.por(colchao(['D2', 'A2', 'F3'], 2 * B + .4, 230, .02, .4), t, 1.1)
    for i in (0, 1): bx.por(pulso_grave(1.1, 39, .9), t + i * B, .75)
    # ---------- "você não precisa enfrentar sozinho": volta e cresce por seis tempos
    t = t0 + 14 * B; ten.por(estrondo(2.0, 38), t, .4)
    for c, ac in enumerate(('Bb', 'F/A', 'Csus')):
        u = t + c * 2 * B; notas, raiz, _ = ACORDE[ac]; f = hz(raiz) * (2 if hz(raiz) < 40 else 1); d = 2 * B + (.1 if c < 2 else -.16)
        har.por(colchao(notas, d, lambda x, c=c: 700 + 520 * (c + x / 1.2) ** 1.25, .06, .12), u, .95); bx.por(baixo(f, d - .06), u, .5 + .04 * c); arpejo(ac, u, 8 if c < 2 else 7, .4 + .06 * c, lambda k, c=c: .8 + .35 * (c + k))
        chute(u, .7 + .1 * c, True); chute(u + B, .6 + .1 * c, True)
        for i in range(8 if c < 2 else 7): rit.por(chimbal(.07, .014), u + i * S16, (.14 + .1 * c) * (1 if i % 2 == 0 else .7))
    for i in range(7): rit.por(CL, t + 5 * B - S16 + i * S16 / 1.0, .1 + .06 * i) if i < 4 else None
    ten.por(ruido_varre(2.3, 260, 9500, .6, 1.5) * np.linspace(0, 1, int(2.3 * SR)) ** 2.3, t0 + 20 * B - 2.42, .5); ten.por(tom_varre(1.7, hz('F3'), hz('F5'), 5, 1.8) * np.linspace(0, 1, int(1.7 * SR)) ** 2.4, t0 + 20 * B - 1.82, .26)
    # ---------- a marca chega: fá maior
    t = t0 + 20 * B; ten.por(estrondo(3.0, 35), t, .95); fim = t0 + 16.95
    for c, (ac, n) in enumerate((('F', 2), ('C/E', 2), ('Dm9', 2), ('Bb', 2.25))):
        u = t + c * 2 * B; notas, raiz, _ = ACORDE[ac]; f = hz(raiz) * (2 if hz(raiz) < 40 else 1)
        har.por(colchao(notas, n * B + .15, 1900, .02 if c == 0 else .05, .16), u, .9); arpejo(ac, u, int(n * 4), .4, lambda k: 1.4)
        for i in range(int(n * 2)): bx.por(baixo(f, B * .4 if i % 2 else B * .46, 1.1), u + i * B / 2, .5 if i % 2 == 0 else .36)
        for i in range(2): chute(u + i * B, .9 if c or i else 1.0)
        rit.por(CL, u + B, .5)
        for i in range(int(n * 4)): rit.por(chimbal(.08, .026 if i % 4 == 2 else .012), u + i * S16, .36 if i % 4 == 2 else .16)
    # ---------- assinatura sonora: dó, fá, lá, dó
    for i, (n, d, g) in enumerate((('C5', 0, .8), ('F5', S16, .86), ('A5', 2 * S16, .92), ('C6', 4 * S16, 1.15))):
        mel.por(vidro(hz(n), min(2.4, total - fim), 1.0, 1.1), fim + d, g); mel.por(dedilhado(hz(n), .9, 1.8, .5), fim + d, .34 * g)
    chute(fim, .7, True); ten.por(estrondo(1.4, 43.65), fim + 4 * S16, .5); chute(fim + 4 * S16, 1.0); har.por(colchao(['F2', 'C3', 'F3', 'A3', 'C4', 'G4'], total - fim, 2100, .01, .55), fim, .8); bx.por(baixo(hz('F1'), total - fim - 4 * S16, 1.0), fim + 4 * S16, .6)
    return rit, bx, har, mel, ten, bum


def bombear(x, bum, prof=.55, volta=.2):
    """as camadas longas abrem espaço para o bumbo"""
    g = np.ones(x.shape[1]); t = np.arange(int(.45 * SR)) / SR; f = 1 - prof * np.exp(-(np.maximum(t - .02, 0) / volta) ** 1.4) * np.minimum(1, t / .006)
    for q, a in bum:
        i = int(q * SR); m = f[:len(g) - i]; g[i:i + len(m)] = np.minimum(g[i:i + len(m)], 1 - (1 - m) * min(1, a))
    return x * g


def mixar(v, t0, total, gancho):
    rit, bx, har, mel, ten, bum = compor(v, t0, total, gancho)
    h = bombear(filtro(har.x, 'highpass', 110), bum, .5); m = filtro(mel.x, 'highpass', 220); b = bombear(filtro(bx.x, 'lowpass', 2600), bum, .6, .13)
    molhado = sala(h * .35 + m * .55 + eco(m) * .5 + filtro(rit.x, 'highpass', 700) * .3 + filtro(ten.x, 'highpass', 200) * .3, 2.1)
    seco = {'ritmo': rit.x * .8, 'baixo': b * .6, 'harmonia': h * 1.5, 'melodia': m * 1.0 + eco(m) * .4, 'tensao': ten.x * .6, 'sala': molhado * .8}
    y = sum(seco.values()); y = np.stack([sosfiltfilt(butter(2, 33, 'highpass', fs=SR, output='sos'), q) for q in y]); y -= .62 * sosfiltfilt(butter(1, 62, 'lowpass', fs=SR, output='sos'), y, axis=-1)   # grave firme, sem encher o subgrave
    e = np.ones(y.shape[1]); n = int(.3 * SR); e[-n:] = np.linspace(1, 0, n) ** 1.3; g = int(.01 * SR); e[:g] = np.linspace(0, 1, g)
    # respiro antes da chegada da marca: a sala continua, o resto cala
    a, c = int((t0 + 20 * B - .14) * SR), int((t0 + 20 * B) * SR); y[:, a:c] = y[:, a:c] * .12 + molhado[:, a:c] * .3
    return y * e
