"""Narração: corta as frases aprovadas do ElevenLabs, trata a voz e monta a grade de tempo.

Também grava src/dados/falas.json com o instante de cada palavra: é dele que a tipografia
e as legendas tiram o sincronismo.
"""
import json, os
import numpy as np
from pedalboard import Compressor, Gain, HighpassFilter, HighShelfFilter, LowShelfFilter, PeakFilter, Pedalboard, time_stretch
from pedalboard.io import AudioFile
from scipy.signal import butter, sosfiltfilt

AQUI = os.path.dirname(os.path.abspath(__file__)); SR = 48000

# palavras e tempos medidos no áudio bruto (s)
P = {
    'gancho_a': 'Você 0 trabalhou .337 tanto .882 pra 1.207 conquistar 1.382 o 1.985 seu 2.067 veículo… 2.241 | Já 3.704 pensou 3.959 em 4.435 como 4.563 protegê-lo? 4.876 . 5.944',
    'gancho_b': 'Você 0 sabe .406 quanto .778 custa 1.161 proteger 1.556 o 2.159 seu 2.241 veículo? 2.426 | A 3.831 resposta 3.994 está 4.551 a 4.888 uma 4.992 mensagem 5.201 de 5.828 distância. 5.968 . 6.92',
    'gancho_c': 'Se 0 o .232 seu .337 veículo .604 parasse 1.138 hoje, 1.683 quanto 2.334 isso 2.798 afetaria 3.019 a 3.634 sua 3.738 rotina? 4.005 | Já 5.317 pensou 5.573 em 6.014 como 6.165 protegê-lo? 6.455 . 7.616',
    'corpo': 'Bike 0 elétrica, .464 | moto, 1.776 | carro 2.949 | ou 4.122 caminhão. 4.389 | A 5.631 Top 5.84 Brasil 6.165 tem 6.56 proteção 6.734 para 7.338 você. 7.546 | Conte 8.963 com 9.392 o 9.543 suporte 9.59 da 10.182 Top 10.356 Brasil 10.693 quando 11.134 você 11.424 mais 11.796 precisar. 12.121 . 12.875',
    'chamada': 'Fale 0 agora .325 com .685 a .813 Thays .882 Miranda 1.254 pelo 1.66 WhatsApp 1.904 e 2.635 solicite 2.868 sua 3.576 cotação. 3.855 . 4.783',
}
FIM = {'gancho_a': [2.961, 5.944], 'gancho_b': [3.053, 6.92], 'gancho_c': [4.644, 7.616], 'corpo': [1.231, 2.357, 3.622, 5.085, 8.057, 12.875], 'chamada': [4.783]}
# começo do corpo (T0), compressão do gancho e onde cada frase dele começa
VERSOES = {
    'a': dict(gancho='gancho_a', t0=6.0, total=24.0, ritmo=1.0, em=[.12, 3.58]),
    'b': dict(gancho='gancho_b', t0=6.6, total=24.6, ritmo=1.03, em=[.12, 3.44]),
    'c': dict(gancho='gancho_c', t0=7.2, total=24.9, ritmo=1.04, em=[.10, 4.80]),
}
CORPO = [-.05, 1.26, 2.45, 3.36, 4.85, 7.75]      # em relação a T0
CHAMADA = 12.08


def frases(nome):
    out = []
    for k, f in enumerate(P[nome].split(' . ')[0].split(' | ')):
        q = f.split(); out.append(([(q[i], float(q[i + 1])) for i in range(0, len(q), 2)], FIM[nome][k]))
    return out


def ler(nome):
    with AudioFile(f'{AQUI}/fontes/voz/{nome}.mp3').resampled_to(SR) as f: x = f.read(f.frames)
    return x.mean(0).astype(np.float32)


def tratar(x):
    x = Pedalboard([HighpassFilter(78), LowShelfFilter(170, 1.2, .7), PeakFilter(310, -2.2, 1.1), PeakFilter(3300, 2.0, .9), HighShelfFilter(9500, 3.0, .7)])(x, SR)
    # de-esser: segura só a faixa dos "s" quando ela dispara
    s = sosfiltfilt(butter(4, [5200, 10500], 'bandpass', fs=SR, output='sos'), x); n = int(.004 * SR); env = np.sqrt(np.convolve(s ** 2, np.ones(n) / n, 'same') + 1e-12); corpo = np.sqrt(np.convolve(x ** 2, np.ones(n * 6) / (n * 6), 'same') + 1e-9)
    red = np.clip((env / corpo - .34) * 2.2, 0, .62); red = np.convolve(red, np.hanning(n) / np.hanning(n).sum(), 'same'); x = (x - s * red).astype(np.float32)
    # nível: compressão em dois estágios, transparente
    x = x * (10 ** (-20 / 20) / (np.sqrt(np.mean(x[np.abs(x) > .01] ** 2)) + 1e-9))
    x = Pedalboard([Compressor(-22, 2.6, 6, 130), Compressor(-14, 4, 2, 60), Gain(3)])(x, SR)
    return np.tanh(x * 1.15) / 1.15


def montar(v):
    c = VERSOES[v]; N = int(c['total'] * SR); y = np.zeros(N, np.float32); falas = []
    def por(nome, k, t, ritmo=1.0):
        pal, fim = frases(nome)[k]; x = cache.setdefault(nome, tratar(ler(nome))); a = pal[0][1]; pre = min(.05, a) if a else 0; i, j = int((a - pre) * SR), min(len(x), int((fim + .14) * SR)); q = x[i:j].copy()
        f = int(.008 * SR); q[:f] *= np.linspace(0, 1, f); g = int(.09 * SR); q[-g:] *= np.linspace(1, 0, g) ** 2
        if ritmo != 1: q = time_stretch(q, SR, stretch_factor=ritmo, high_quality=True)[0]
        p = int((t - pre / ritmo) * SR); p0 = max(p, 0); q = q[p0 - p:]; q = q[:N - p0]; y[p0:p0 + len(q)] += q
        falas.append({'t': round(t, 3), 'fim': round(t + (fim - a) / ritmo, 3), 'palavras': [{'s': s, 't': round(t + (w - a) / ritmo, 3)} for s, w in pal]})
    for k, t in enumerate(c['em']): por(c['gancho'], k, t, c['ritmo'])
    for k, t in enumerate(CORPO): por('corpo', k, c['t0'] + t)
    por('chamada', 0, c['t0'] + CHAMADA)
    return y, falas


cache = {}
if __name__ == '__main__':
    F = {}
    for v in VERSOES:
        y, F[v] = montar(v); print(v, 'pico', round(float(np.abs(y).max()), 3), 'frases', [(f['t'], f['fim']) for f in F[v]])
        for a, b in zip(F[v], F[v][1:]): assert b['t'] > a['fim'] - .02, (v, a, b)
    json.dump(F, open(f'{AQUI}/../../src/dados/falas.json', 'w'), ensure_ascii=False, indent=1)
