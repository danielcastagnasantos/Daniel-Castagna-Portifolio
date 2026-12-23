"""Bicicleta elétrica (Electric Bike Model, por Monhoo, CC-BY), nas cores da campanha."""
import io, sys
from lib import *
from PIL import Image
from scipy.ndimage import gaussian_filter, zoom

ORIG, SAIDA = sys.argv[1], sys.argv[2]; ESC = .0045
g, blob, pecas = carregar(f'{ORIG}/24e92cd42404440baefbcb78c3530ed0.glb')
tex = lambda i: np.asarray(Image.open(io.BytesIO(imagem(g, blob, g.textures[i].source))).convert('RGB'), float) / 255
MR = {'01': 1, '04': 4, '07': 7, '05': 10, '06': 13, '02': 16, '03': 23}; COR = {'01': 0, '04': 3, '07': 6, '05': 9, '06': 12, '02': 15, '03': 22}
EIXO = {'D': (-126.9, 74.1), 'T': (137.9, 68.0)}
# grafismos: máscara das linhas laranja, suavizada e ampliada; o material refaz a borda nítida em qualquer distância
c0 = tex(0); laranja = (c0[..., 0] > c0[..., 2] + .10) & (c0[..., 0] > .45); mask = np.clip(gaussian_filter(zoom(laranja.astype(float), 2, order=1), 1.1), 0, 1)
Image.fromarray((mask * 255).astype(np.uint8)).save(f'{SAIDA}/bike-grafismo.png'); print('grafismo', round(float(laranja.mean()) * 100, 2), '%')


def amostra(t, uv):
    u = uv % 1; return t[np.clip((u[:, 1] * t.shape[0]).astype(int), 0, t.shape[0] - 1), np.clip((u[:, 0] * t.shape[1]).astype(int), 0, t.shape[1] - 1)]


base = []
for p in pecas:
    if 'ChargeBox' in p.nome: continue
    m = p.mat[:2]; t = tex(MR[m]); metal = amostra(t, p.UV[p.F].mean(1))[:, 2] > .5
    for q in componentes(p, 50):
        q.nome = p.nome; lo, hi = q.P.min(0), q.P.max(0); c = (lo + hi) / 2
        if 'Pedal' in p.nome and hi[2] > 50: continue                                    # descanso lateral
        if 'Wheel' in p.nome:
            for r, (cx, cy) in EIXO.items():
                d = np.hypot(q.P[:, 0] - cx, q.P[:, 1] - cy).max()
                if d < 76 and (abs(c[2]) < 11 or np.hypot(c[0] - cx, c[1] - cy) < 3): q.grupo = 'roda_' + r
        if 'Pedal' in p.nome and np.hypot(c[0] - EIXO['T'][0], c[1] - EIXO['T'][1]) < 4 and hi[0] < 152: q.grupo = 'roda_T'
        mt = amostra(t, q.UV[q.F].mean(1))[:, 2] > .5
        for k in (True, False):
            F = q.F[mt == k]
            if len(F) < 2: continue
            u, i = np.unique(F, return_inverse=True); n = Peca(p.nome, m, q.P[u].copy(), q.N[u].copy(), q.UV[u].copy(), i.reshape(-1, 3), q.grupo); pneu = 'Wheel' in p.nome and np.ptp(n.P[:, 0]) > 140 and not k
            if pneu: v = ((.012, .012, .0125), .66, 0, PNEU_BIKE, 8)
            elif m == '01': v = ((.030, .031, .034), .34, .55, .9, 9) if not k else ((.055, .056, .06), .3, .9, .5, 9)
            elif m == '06' and not k and (amostra(tex(12), n.UV)[:, 1].max() > .3): v = ((.004, .004, .005), .06, 0, 1, 0)
            elif not k: v = ((.013, .013, .014), .5, 0, .2, 0)
            elif q.grupo.startswith('roda') and np.ptp(n.P[:, 0]) > 110: v = ((.030, .030, .032), .26, .8, .6, 0)      # aro em preto acetinado
            else: v = ((.36, .37, .39), .26, 1, 0, 0) if m in ('07', '03') else ((.10, .102, .108), .3, 1, 0, 0)
            n.mat = (v, m == '01'); base.append(n)
# nivela: a roda dianteira do arquivo original está 6 unidades acima da traseira
ang = np.arctan2(EIXO['D'][1] - EIXO['T'][1], -(EIXO['D'][0] - EIXO['T'][0])); ca, sa = np.cos(-ang), np.sin(-ang)
juntas = {}
for p in base:
    P = np.stack([-p.P[:, 0], p.P[:, 1], -p.P[:, 2]], 1) * ESC; N = np.stack([-p.N[:, 0], p.N[:, 1], -p.N[:, 2]], 1)
    p.P = np.stack([ca * P[:, 0] - sa * P[:, 1], sa * P[:, 0] + ca * P[:, 1], P[:, 2]], 1); p.N = np.stack([ca * N[:, 0] - sa * N[:, 1], sa * N[:, 0] + ca * N[:, 1], N[:, 2]], 1); juntas.setdefault((p.nome, p.grupo, p.mat), []).append(p)
final = []; uvs = {}
for (n, gr, mt), ps in juntas.items(): P, N, F, _ = juntar(ps); final.append(Peca(n, mt, P, N, np.concatenate([p.UV for p in ps]).astype(np.float32), F, gr))
final = remover_ocultas(final)
tot = sum(len(p.F) for p in final if not p.mat[1]); k = min(1, 190000 / tot); print('fator', round(k, 3))
for p in final:
    v, corpo = p.mat
    if corpo: compactar(p)
    else: p.UV = None; simplificar(p, max(300, int(len(p.F) * k)), .0008)
    uv = p.UV if corpo else np.zeros((len(p.P), 2), np.float32); aplicar(p, *v); uvs[id(p)] = uv
    if corpo: p.UV[0][:, 3] = .0
y0 = min(p.P[:, 1].min() for p in final if p.grupo.startswith('roda'))
for p in final: p.P[:, 1] -= y0
rodas = {r: medir_roda([p for p in final if p.grupo == 'roda_' + r and p.UV[1][0, 3] > .6]) for r in 'DT'}
finalizar('bike', final, rodas, SAIDA, uvs={k: v for k, v in uvs.items()}, mapa=f'{SAIDA}/bike-grafismo.png', aro='Wheel')
