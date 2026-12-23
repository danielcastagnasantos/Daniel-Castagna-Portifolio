"""Vetoriza a logomarca a partir dos pixels originais e confere o resultado.

Nada é redesenhado com fonte: o contorno sai da própria arte (a cobertura de cada
pixel dá a posição da borda com precisão de subpixel). O símbolo, que é feito de
três barras e dois círculos, é medido por ajuste geométrico. No final o vetor é
rasterizado de volta em 554 px e comparado com o arquivo original.

uso: vetorizar.py logo-laranja.png logo-preto.jpg saida.json
"""
import json, re, subprocess, sys, tempfile
import numpy as np
from PIL import Image
from scipy.optimize import least_squares

LARANJA, PRETO, SAIDA = sys.argv[1:4]; K = 10
img = np.asarray(Image.open(LARANJA).convert('RGB'), float); H, W = img.shape[:2]; fundo = np.median(img.reshape(-1, 3), 0); print('laranja', '#%02X%02X%02X' % tuple(int(round(x)) for x in fundo))


def cobertura(img, bg, cor):
    d = np.array(cor, float) - bg; return np.clip(((img - bg) @ d) / (d @ d), 0, 1)


preto = cobertura(img, fundo, (0, 0, 0)); branco = cobertura(img, fundo, (255, 255, 255))
preto[img.min(2) > 60] *= (img[img.min(2) > 60].min(1) < 90); branco = np.where(img[..., 2] > fundo[2] + 6, branco, 0)


def tracar(a, x0, y0, x1, y1):
    r = a[y0:y1, x0:x1]; g = np.asarray(Image.fromarray((r * 255).astype(np.float32)).resize((r.shape[1] * K, r.shape[0] * K), Image.BICUBIC)) / 255
    with tempfile.TemporaryDirectory() as d:
        Image.fromarray(np.where(g > .5, 0, 255).astype(np.uint8)).convert('1').save(f'{d}/a.pbm'); subprocess.run(['potrace', '-s', '-a', '0.9', '-O', '0.35', '-t', '40', '-u', '100', f'{d}/a.pbm', '-o', f'{d}/a.svg'], check=True); s = open(f'{d}/a.svg').read()
    tr = re.search(r'translate\(([\d.]+),([\d.]+)\) scale\(([\d.-]+),([\d.-]+)\)', s); tx, ty, sx, sy = map(float, tr.groups()); vb = float(re.search(r'viewBox="0 0 ([\d.]+)', s)[1]); e = r.shape[1] / vb
    saida = []
    for d in re.findall(r'<path d="([^"]+)"', s):
        tok = re.findall(r'[A-Za-z]|-?\d+\.?\d*', d); i = 0; cur = np.zeros(2); ini = cur; cmd = ''; out = []
        T = lambda p: (round((p[0] * sx + tx) * e + x0, 3), round((p[1] * sy + ty) * e + y0, 3))
        while i < len(tok):
            if tok[i].isalpha(): cmd = tok[i]; i += 1
            if cmd in 'zZ': out.append('Z'); cur = ini; continue
            n = {'m': 1, 'l': 1, 'c': 3}[cmd.lower()]; pts = np.array(list(map(float, tok[i:i + 2 * n]))).reshape(n, 2); i += 2 * n
            if cmd.islower(): pts = pts + cur
            cur = pts[-1]
            if cmd in 'mM': ini = cur
            out.append({'m': 'M', 'l': 'L', 'c': 'C'}[cmd.lower()] + ' '.join('%g %g' % T(p) for p in pts)); cmd = {'m': 'l', 'M': 'L'}.get(cmd, cmd)
        saida.append(''.join(out))
    return saida


def caminho_para_poli(d, passo=12):
    """Achata o caminho para conferência (raster) e devolve os anéis."""
    aneis = []; p = None
    for c, a in re.findall(r'([MLCZ])([^MLCZ]*)', d):
        v = np.array(list(map(float, re.findall(r'-?\d+\.?\d*', a)))).reshape(-1, 2)
        if c == 'M': aneis.append([v[0]]); p = v[0]
        elif c == 'L':
            for q in v: aneis[-1].append(q); p = q
        elif c == 'C':
            for b in v.reshape(-1, 3, 2):
                for t in np.linspace(0, 1, passo + 1)[1:]: aneis[-1].append((1 - t) ** 3 * p + 3 * (1 - t) ** 2 * t * b[0] + 3 * (1 - t) * t * t * b[1] + t ** 3 * b[2])
                p = b[2]
    return aneis


# --- letras pretas, separadas por linha de texto
linhas = {'top': (60, 185, 300, 260), 'brasil': (90, 272, 490, 346), 'protecao': (90, 348, 490, 400)}
letras = {}
for nome, (x0, y0, x1, y1) in linhas.items():
    letras[nome] = []
    for d in tracar(preto, x0, y0, x1, y1):
        an = caminho_para_poli(d); q = np.concatenate(an); letras[nome].append({'d': d, 'x': round(float(q[:, 0].min()), 2), 'x1': round(float(q[:, 0].max()), 2), 'y': round(float(q[:, 1].min()), 2), 'y1': round(float(q[:, 1].max()), 2)})
    letras[nome].sort(key=lambda l: l['x']); print(nome, len(letras[nome]), 'glifos')

# --- símbolo: centro, comprimento, espessura, posição e raio dos círculos
def simbolo(X, Y, p, s=1.):
    cx, cy, L, t, dc, r = p; x, y = X - cx, Y - cy; k = np.sqrt(.5)
    def barra(u, v): return np.maximum(np.abs(u) - L / 2, np.abs(v) - t / 2)
    b = np.minimum(barra(x, y), np.minimum(barra((x + y) * k, (y - x) * k), barra((x - y) * k, (x + y) * k)))
    c = np.minimum(np.hypot(x, y - dc) - r, np.hypot(x, y + dc) - r); return np.clip(.5 - np.minimum(b, c) / s, 0, 1)


res = {}
for nome, a, box in (('laranja', branco, (316, 145, 426, 260)), ('preto', None, (80, 70, 474, 484))):
    x0, y0, x1, y1 = box
    if a is None:
        j = np.asarray(Image.open(PRETO).convert('RGB'), float); ref = np.median(j[250:300, 100:140].reshape(-1, 3), 0); a = np.clip(j[..., 0] / ref[0], 0, 1); peso = np.ones_like(a); peso[245:312, 140:415] = 0
    else: peso = np.ones_like(a)
    Y, X = np.mgrid[y0:y1, x0:x1] + .5; A = a[y0:y1, x0:x1]; w = peso[y0:y1, x0:x1]; L = (x1 - x0) * .93
    f = least_squares(lambda p: ((simbolo(X, Y, p) - A) * w).ravel(), [(x0 + x1) / 2, (y0 + y1) / 2, L, L * .2, L * .424, L * .1], x_scale=[1, 1, 10, 2, 5, 1], diff_step=1e-3)
    p = f.x; res[nome] = p; print('símbolo', nome, 'centro', p[:2].round(2), 'L', p[2].round(2), 'proporções t/L %.4f d/L %.4f r/L %.4f' % (p[3] / p[2], p[4] / p[2], p[5] / p[2]), 'erro médio %.4f' % np.abs(f.fun).mean())
p = res['laranja']; prop = np.mean([[q[3] / q[2], q[4] / q[2], q[5] / q[2]] for q in res.values()], 0)

# --- conferência: rasteriza o vetor em 554 px e compara com a arte original
from PIL import ImageDraw
SS = 8; m = Image.new('L', (W * SS, H * SS), 0)
for ls in letras.values():
    for l in ls:
        acc = np.zeros((H * SS, W * SS), bool)
        for an in caminho_para_poli(l['d']):
            t = Image.new('L', (W * SS, H * SS), 0); ImageDraw.Draw(t).polygon([tuple(q * SS) for q in an], fill=1); acc ^= np.asarray(t).astype(bool)
        m = Image.fromarray(np.maximum(np.asarray(m), acc.astype(np.uint8) * 255))
cob = np.asarray(m, float).reshape(H, SS, W, SS).mean((1, 3)) / 255; Y, X = np.mgrid[0:H, 0:W] + .5; sim = simbolo(X, Y, (p[0], p[1], p[2], p[2] * prop[0], p[2] * prop[1], p[2] * prop[2]))
rec = fundo * (1 - cob[..., None]); rec = rec * (1 - sim[..., None]) + 255 * sim[..., None]; dif = np.abs(rec - img).max(2)
print('diferença para o original: média %.3f/255, pixels com diferença > 40: %.4f%%, máx %.0f' % (dif.mean(), (dif > 40).mean() * 100, dif.max()))
Image.fromarray(np.concatenate([img, rec, np.repeat(np.clip(dif * 3, 0, 255)[..., None], 3, 2)], 1).astype(np.uint8)).save(SAIDA.replace('.json', '-conferencia.png'))
json.dump({'largura': W, 'altura': H, 'cor': '#%02X%02X%02X' % tuple(int(round(x)) for x in fundo), 'letras': letras, 'simbolo': {'cx': float(p[0]), 'cy': float(p[1]), 'L': float(p[2]), 'espessura': float(prop[0]), 'distancia': float(prop[1]), 'raio': float(prop[2])}}, open(SAIDA, 'w'), separators=(',', ':'))
