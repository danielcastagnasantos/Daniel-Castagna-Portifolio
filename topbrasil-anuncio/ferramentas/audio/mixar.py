"""Mixagem e masterização: voz + trilha + efeitos, para as três versões.

- a trilha abre espaço para a voz por faixas (médios cedem mais que os graves);
- limitador de pico real com 4× de sobreamostragem;
- alvo: -14 LUFS integrados, pico real abaixo de -1 dBTP.

uso: mixar.py [a b c]
"""
import json, os, sys, time
import numpy as np
import pyloudnorm as pyln
import soundfile as sf
from pedalboard.io import AudioFile
from scipy.ndimage import maximum_filter1d, uniform_filter1d
from scipy.signal import butter, resample_poly, sosfiltfilt
from sintese import *
import trilha, voz

AQUI = os.path.dirname(os.path.abspath(__file__)); SAIDA = os.path.join(AQUI, '../../public/audio'); LUFS = pyln.Meter(SR)
GANCHO = {'a': 3.0, 'b': 3.6, 'c': 4.2}


def efeito(nome, de=0.0, ate=None, agudos=None, graves=None, saida=.12):
    with AudioFile(f'{AQUI}/fontes/efeitos/{nome}.mp3').resampled_to(SR) as f: x = f.read(f.frames).astype(float)
    if x.shape[0] == 1: x = np.repeat(x, 2, 0)
    x = x[:, int(de * SR):int(ate * SR) if ate else None].copy()
    if graves: x = filtro(x, 'highpass', graves)
    if agudos: x = filtro(x, 'lowpass', agudos)
    a, n = int(.004 * SR), int(saida * SR); x[:, :a] *= np.linspace(0, 1, a); x[:, -n:] *= np.linspace(1, 0, n) ** 1.5
    return x / (np.abs(x).max() + 1e-9)


def trecho(x, centro, antes, depois):
    """pedaço em volta do pico, com entrada e saída suaves"""
    q = x[:, int(max(0, centro - antes) * SR):int((centro + depois) * SR)].copy(); a, b = int(.6 * antes * SR), int(.7 * depois * SR); q[:, :a] *= np.linspace(0, 1, a); q[:, -b:] *= np.linspace(1, 0, b); return q


def rele(liga=True):
    """relé do pisca-alerta"""
    t = T(.07); x = sum(a * np.sin(2 * np.pi * f * t + p) * np.exp(-t / q) for f, a, q, p in (((2150, 1, .006, 0), (3900, .7, .004, 1), (820, .8, .01, 2)) if liga else ((1650, 1, .006, 0), (3100, .6, .004, 1), (640, .8, .01, 2))))
    return estereo((x + filtro(rng.standard_normal(len(t)), 'highpass', 2500) * np.exp(-t / .0025) * .6) * env(.07, .0004, .02) * .5)


def linha_viva(d):
    """a linha de luz correndo pela carroceria: um fio de som que sobe e se fecha"""
    t = T(d); f = 330 * 2 ** (1.0 * (t / d) ** 1.6); ph = 2 * np.pi * np.cumsum(f) / SR; x = np.stack([sum(np.sin(h * ph * (1 + s * .0012 * h) + h) / h ** 1.6 for h in (1, 2, 3, 5)) for s in (-1, 1)])
    ar = ruido_varre(d, 1800, 7500, .4, 1.2) * .5; return (x * .4 * (1 + .25 * np.sin(2 * np.pi * 11 * t)) + ar) * (t / d) ** 1.1 * env(d, .06, .05)


def toque(f, d=.5, k=1.0): return (dedilhado(f, d, 2.2, .2) * .8 + vidro(f, d, .5, .4)) * k
def baque(d=.5, f=62): t = T(d); return estereo((np.tanh(2 * np.sin(2 * np.pi * np.cumsum(f + 70 * np.exp(-t / .02)) / SR)) * np.exp(-t / .09) + filtro(rng.standard_normal(len(t)), 'bandpass', [300, 1800]) * np.exp(-t / .02) * .25) * env(d, .001, .1))


def efeitos(v, t0, total, G):
    p = Pista(total); r = Pista(total)          # seco e sala
    def por(x, t, g, s=.15): p.por(x, t, g); r.por(x, t, g * s)
    far, w1, w2, imp = efeito('farol'), efeito('whoosh1', graves=90), efeito('whoosh2', graves=90), efeito('impacto', 0, 1.3, graves=45, saida=1.1)
    pico = lambda x: np.argmax(uniform_filter1d(np.abs(x).sum(0), int(.05 * SR))) / SR
    p1, p2 = pico(w1), pico(w2)
    # gancho
    if v == 'c':
        vento = ruido_varre(1.75, 420, 300, 1.1, 1) * np.interp(T(1.75), [0, .12, 1.2, 1.62, 1.75], [0, 1, 1, .1, 0]); por(vento, 0, .2, .1)
        for i in range(3): por(trecho(w1, p1, .16, .22), .14 + i * .293, .2, .1)
        por(efeito('falha', 0, .8, saida=.5), 1.16, .5, .3); por(baque(.6, 46), 1.62, .6, .3)
        for t in (1.8, 2.4, 3.0, 3.6): por(rele(), t, .42, .35); por(rele(False), t + .3, .3, .35)
    else:
        em = (.2, .6) if v == 'a' else (.1, 1.1); por(far, em[0], .62, .3); por(efeito('farol', 0, .5), em[1], .5, .4)
        t = T(1.6); por(estereo(np.sin(2 * np.pi * np.cumsum(118 + 6 * np.exp(-t / .2)) / SR) * np.exp(-t / .5) * np.minimum(1, t / .05)), em[1], .07, .4)
    por(w1, G - p1, .5); por(baque(.6, 50), G, .5, .2)
    # cena 2: passagem de câmera, linha viva e fechamento do contorno
    por(w2, G + 1.5 - p2, .34); por(linha_viva(2.12), G + .05, .12, .5); por(toque(hz('A5'), 1.2, 1.0), G + 2.16, .4, .6); por(toque(hz('E6'), 1.0, .7), G + 2.2, .3, .6); por(baque(), G + 2.16, .42, .2); por(w1, t0 - p1, .5)
    # cena 3: cada veículo tem sua assinatura mecânica
    for i, (nome, de, ate, g, gv, ag) in enumerate((('bike', .22, 1.4, .3, 300, 11000), ('moto', .1, 1.35, .46, 80, 7000), ('carro', .72, 1.95, .5, 90, None), ('caminhao', 0, 1.3, .34, 80, 9500))):
        c = t0 + i * 1.2; x = efeito(nome, de, ate, ag, gv, .35)
        por(x, c + .03, g, .2)
        if i: por(trecho(w1, p1, .22, .3), c - .22, .3, .1)
    # o anel cai no chão e varre os veículos
    j = t0 + 4.8; por(w2, j + .3 - p2, .4); por(baque(.8, 48), j + .27, .7, .4); por(ruido_varre(.95, 900, 6500, .35, 1) * env(.95, .1, .4), j + .16, .1, .4); por(toque(hz('F5'), 1.0, .8), j + .5, .2, .6)
    for i in range(6): por(rele(), j + 1.5 + i * .14, .05 + .012 * i, .4)
    # imprevistos e volta da luz
    por(efeito('falha', 0, .85, saida=.55), j + 2.36, .7, .3); por(baque(.7, 44), j + 2.42, .6, .3); por(efeito('farol', 0, .7), j + 3.56, .5, .4); por(w2, j + 3.7 - p2, .2)
    for i, n in enumerate(('A5', 'C6', 'F6')): por(toque(hz(n), .7, .9), j + 3.9 + i * .15, .26, .5)
    # grua, símbolo e marca
    por(w2, j + 6.9 - p2, .42); por(w1, j + 7.3 - p1, .62); por(imp, t0 + 12.0, .62, .1)
    for i, n in enumerate(('F4', 'A4', 'C5', 'F5')): por(toque(hz(n), .5, .8), t0 + 12.3 + i * .05, .3, .4)
    por(w1[:, int(max(0, p1 - .3) * SR):], t0 + 13.02 - .3, .22, .1); por(baque(.4, 70), t0 + 13.12, .4, .2)
    for i in range(3): por(rele(), t0 + 13.02 + i * .06, .1, .4)
    por(toque(hz('C6'), .5, .8), t0 + 13.36, .26, .4); por(baque(.35, 84), t0 + 13.36, .26, .2)
    por(toque(hz('A5'), .5, .7), t0 + 14.04, .2, .5); por(toque(hz('C6'), .6, .7), t0 + 14.12, .2, .5)      # "WhatsApp"
    por(ruido_varre(.8, 2500, 9000, .4, 1) * env(.8, .3, .4), t0 + 14.96, .06, .4)                            # brilho no botão
    por(efeito('whoosh2', max(0, p2 - .4), None, 6000, 200), t0 + 16.95 - .4, .16, .3)
    return p.x + sala(r.x, 1.7)


def segue(x, sobe, desce):
    """envelope suave da voz, com antecipação"""
    e = np.sqrt(np.maximum(uniform_filter1d(x ** 2, int(.03 * SR)), 0)); e = maximum_filter1d(e, int(.24 * SR)); e = uniform_filter1d(e, int(sobe * SR)); return uniform_filter1d(e, int(desce * SR))


def faixas(x):
    a = sosfiltfilt(butter(2, 190, 'lowpass', fs=SR, output='sos'), x, axis=-1); c = sosfiltfilt(butter(2, 5200, 'highpass', fs=SR, output='sos'), x, axis=-1); return a, x - a - c, c


def abaixar(x, voz_, g):
    k = np.clip(segue(voz_, .06, .16) / .05, 0, 1); a, m, c = faixas(x); return a * db(g[0] * k) + m * db(g[1] * k) + c * db(g[2] * k)


def pico_real(x): return 20 * np.log10(np.abs(resample_poly(x, 4, 1, axis=-1)).max() + 1e-12)


def limitar(x, teto=-1.3):
    """limitador com antecipação, medindo o pico entre amostras"""
    alvo = db(teto); p = np.abs(resample_poly(x, 4, 1, axis=-1)).max(0); p = p[:len(p) // 4 * 4].reshape(-1, 4).max(1)[:x.shape[1]]; p = np.pad(p, (0, x.shape[1] - len(p)), mode='edge')
    n = int(.004 * SR); g = np.minimum(1, alvo / np.maximum(maximum_filter1d(p, 2 * n + 1), 1e-9)); s = g.copy(); q = np.exp(-1 / (.09 * SR)); a = 1.0
    for i in range(len(g)): a = min(g[i], 1 - (1 - a) * q); s[i] = a
    s = uniform_filter1d(s, n); return x * s


def compor_master(voz_, tri, efe):
    from pedalboard import Compressor, HighpassFilter, HighShelfFilter, PeakFilter, Pedalboard
    m = voz_ + tri + efe; m = Pedalboard([HighpassFilter(28), Compressor(-16, 1.7, 25, 180), PeakFilter(260, -1.0, .8), HighShelfFilter(9000, 1.0, .7)])(m.astype(np.float32), SR).astype(float); g = -14.0 - LUFS.integrated_loudness(m.T)
    for _ in range(5):
        y = limitar(m * db(g)); d = -14.0 - LUFS.integrated_loudness(y.T); g += d
        if abs(d) < .05: break
    tp = pico_real(y); return y * db(min(0, -1.1 - tp))


if __name__ == '__main__':
    os.makedirs(SAIDA, exist_ok=True)
    for v in sys.argv[1:] or ['a', 'b', 'c']:
        i0 = time.time(); c = voz.VERSOES[v]; t0, total = c['t0'], c['total']; f, falas = voz.montar(v); f = f.astype(float); f *= db(-16.5 - LUFS.integrated_loudness(f[None].repeat(2, 0).T))
        ve = np.stack([f, f]); sala_voz = sala(filtro(ve, 'highpass', 300), .55, .012, .5); ve = ve + sala_voz * .055
        tri = trilha.mixar(v, t0, total, GANCHO[v]); tri *= db(-15.5 - LUFS.integrated_loudness(tri.T)); efe = efeitos(v, t0, total, GANCHO[v]); efe *= db(-20.5 - LUFS.integrated_loudness(efe.T))
        tri = abaixar(tri, f, (-4, -9, -6)); efe = abaixar(efe, f, (-2, -7, -5))
        m = compor_master(ve, tri, efe)
        for nome, x in (('master', m), ('voz', ve), ('trilha', tri), ('efeitos', efe)): sf.write(f'{SAIDA}/{nome}-{v}.flac', np.clip(x, -1, 1).T, SR, subtype='PCM_24' if nome == 'master' else 'PCM_16')
        k = segue(f, .01, .01) > .03; fala = lambda x: np.sqrt((sosfiltfilt(butter(3, [300, 5000], 'bandpass', fs=SR, output='sos'), x, axis=-1)[:, k] ** 2).mean())
        print(v, f'{total}s', 'LUFS', round(LUFS.integrated_loudness(m.T), 2), 'pico real', round(pico_real(m), 2), '| 300–5000 Hz durante a fala: voz acima da trilha', round(20 * np.log10(fala(ve) / fala(tri)), 1), 'dB, dos efeitos', round(20 * np.log10(fala(ve) / fala(efe)), 1), 'dB |', f'{time.time() - i0:.0f}s')
