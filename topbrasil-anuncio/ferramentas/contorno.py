"""Linha luminosa do carro: contorno 3D da carroceria, extraído do próprio modelo.

1. raios paralelos ao eixo Z medem a profundidade da lateral direita;
2. o que está na metade de cá do carro vira máscara (as caixas de roda ficam de fora);
3. a borda da máscara, recuada e suavizada, volta para 3D sobre a lataria.
Resultado: laço fechado que nasce no farol, desce o para-choque, abraça as rodas,
corre pela soleira, sobe a traseira e volta pelo teto.

uso: contorno.py carro-malha.npz saida.json
"""
import json, sys
import cv2
import numpy as np
from scipy.ndimage import gaussian_filter1d, map_coordinates
from embreex import rtcore_scene as rs
from embreex.mesh_construction import TriangleMesh

ARQ, SAIDA = sys.argv[1:3]; d = np.load(ARQ); PX = .005
P, F, n = [], [], 0
for k in d.files:
    if k.startswith('P_corpo') or k.startswith('P_lente'): p = d[k]; P.append(p); F.append(d['F' + k[1:]] + n); n += len(p)
P = np.concatenate(P).astype(np.float32); F = np.concatenate(F).astype(np.int32)
xs = np.arange(-2.6, 2.62, PX); ys = np.arange(.02, 1.52, PX); X, Y = np.meshgrid(xs, ys)
cena = rs.EmbreeScene(); TriangleMesh(cena, P[F]); O = np.stack([X.ravel(), Y.ravel(), np.full(X.size, 3.)], 1).astype(np.float32); D = np.tile(np.float32([0, 0, -1]), (len(O), 1))
t = cena.run(O, D, query='DISTANCE'); Z = np.where(t < 1e10, 3 - t, -9).reshape(X.shape)
m = (Z > .42).astype(np.uint8)
for cx in (1.611, -1.33): m[(X - cx) ** 2 + (Y - .359) ** 2 < .402 ** 2] = 0   # a linha abraça o para-lama, não o fundo da caixa de roda
# retrovisor não faz parte do contorno: abre a máscara antes de procurar a borda
m = cv2.morphologyEx(m, cv2.MORPH_CLOSE, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (9, 9))); m = cv2.morphologyEx(m, cv2.MORPH_OPEN, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (31, 31)))
cs, _ = cv2.findContours(m, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_NONE); c = max(cs, key=cv2.contourArea); cheio = np.zeros_like(m); cv2.drawContours(cheio, [c], -1, 1, -1)
rec = cv2.erode(cheio, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (5, 5))); cs, _ = cv2.findContours(rec, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_NONE); c = max(cs, key=cv2.contourArea)[:, 0].astype(float)


def reamostrar(q, n):
    q = np.concatenate([q, q[:1]]); s = np.r_[0, np.cumsum(np.linalg.norm(np.diff(q, axis=0), axis=1))]; u = np.linspace(0, s[-1], n, endpoint=False); return np.stack([np.interp(u, s, q[:, i]) for i in range(q.shape[1])], 1), s[-1]


c, comp = reamostrar(c, 2400); c = np.stack([gaussian_filter1d(c[:, i], 7, mode='wrap') for i in (0, 1)], 1)
Zm = cv2.dilate(np.where(Z > .42, Z, 0).astype(np.float32), np.ones((5, 5), np.uint8)); z = map_coordinates(Zm, [c[:, 1], c[:, 0]], order=1, mode='nearest'); z = np.maximum(gaussian_filter1d(z, 16, mode='wrap'), z) ; z = gaussian_filter1d(z, 10, mode='wrap') + .012
L3 = np.stack([xs[0] + c[:, 0] * PX, ys[0] + c[:, 1] * PX, z], 1)
# começo no farol e sentido: primeiro para baixo e para trás
ini = int(np.argmin(np.abs(L3[:, 1] - .56) + 9 * (L3[:, 0] < 2.2))); L3 = np.roll(L3, -ini, 0)
if L3[60, 1] > L3[0, 1]: L3 = np.roll(L3[::-1], 1, 0)
R, comp = reamostrar(L3, 320); print('laço com', round(comp, 2), 'm; começa em', R[0].round(3), 'segue para', R[8].round(3)); print('limites', R.min(0).round(3), R.max(0).round(3))
# entrada: da assinatura de luz do farol até o laço, colada na superfície
farol = np.array([2.10, .715]); k = np.linspace(0, 1, 26)[:-1, None]; e = farol * (1 - k) + R[0, :2] * k; e[:, 1] += np.sin(k[:, 0] * np.pi) * .03
ez = map_coordinates(cv2.GaussianBlur(Zm, (9, 9), 0), [(e[:, 1] - ys[0]) / PX, (e[:, 0] - xs[0]) / PX], order=1, mode='nearest'); ez = gaussian_filter1d(ez, 2) + .012; E = np.c_[e, ez]; w = np.clip((np.arange(25) - 17) / 8, 0, 1)[:, None]; E[:, 2:] = E[:, 2:] * (1 - w) + R[0, 2] * w
json.dump({'entrada': [[round(float(v), 4) for v in p] for p in E], 'laco': [[round(float(v), 4) for v in p] for p in R]}, open(SAIDA, 'w'), separators=(',', ':'))
v = np.repeat((np.clip((Z - .2) / .9, 0, 1) * 200).astype(np.uint8)[..., None], 3, 2); q = np.stack([(R[:, 0] - xs[0]) / PX, (R[:, 1] - ys[0]) / PX], 1).round().astype(int); cv2.polylines(v, [q.reshape(-1, 1, 2)], True, (20, 120, 255), 2); u = np.stack([(E[:, 0] - xs[0]) / PX, (E[:, 1] - ys[0]) / PX], 1).round().astype(int); cv2.polylines(v, [u.reshape(-1, 1, 2)], False, (0, 255, 255), 2); cv2.circle(v, tuple(q[0]), 7, (255, 255, 255), -1); cv2.circle(v, tuple(q[12]), 5, (0, 255, 0), -1); cv2.imwrite(SAIDA.replace('.json', '.png'), v[::-1])
