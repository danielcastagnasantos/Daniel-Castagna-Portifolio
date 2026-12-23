"""Preparação dos modelos 3D do anúncio.

Lê um GLB original, descarta o que a câmera nunca vê (interior, emblemas de
terceiros, peças enterradas), separa as rodas com pivô no cubo, simplifica a
malha e grava em cada vértice o que o material de estúdio precisa:

  COLOR_0  cor base (codificada em raiz quadrada, para não perder os pretos)
  _MAT     rugosidade, metal, verniz, grupo de luz (0 = nenhum)
  _VIS     visibilidade direcional do estúdio (harmônicos de 1ª ordem)

Convenção final: metros, frente = +X, cima = +Y, lado direito = +Z, piso em Y=0.
"""
import json, struct, sys, time, re
import numpy as np
from pygltflib import GLTF2
import ctypes
import meshoptimizer as mo
from meshoptimizer import simplifier as _ms

# a versão do PyPI não declara os tipos desta função
_f = _ms.lib.meshopt_simplifyWithAttributes
_u, _r, _b, _z = ctypes.POINTER(ctypes.c_uint), ctypes.POINTER(ctypes.c_float), ctypes.POINTER(ctypes.c_ubyte), ctypes.c_size_t
_f.argtypes = [_u, _u, _z, _r, _z, _z, _r, _z, _r, _z, _b, _z, ctypes.c_float, ctypes.c_uint, _r]; _f.restype = _z

CT = {5120: np.int8, 5121: np.uint8, 5122: np.int16, 5123: np.uint16, 5125: np.uint32, 5126: np.float32}
NC = {'SCALAR': 1, 'VEC2': 2, 'VEC3': 3, 'VEC4': 4, 'MAT4': 16}


class Peca:
    __slots__ = ('nome', 'mat', 'P', 'N', 'UV', 'F', 'grupo')

    def __init__(s, nome, mat, P, N, UV, F, grupo='corpo'):
        s.nome, s.mat, s.P, s.N, s.UV, s.F, s.grupo = nome, mat, P, N, UV, F, grupo


def _matriz(n):
    if n.matrix:
        return np.array(n.matrix, float).reshape(4, 4).T
    T = np.eye(4); R = np.eye(4); S = np.eye(4)
    if n.translation: T[:3, 3] = n.translation
    if n.rotation:
        x, y, z, w = n.rotation
        R[:3, :3] = [[1 - 2 * (y * y + z * z), 2 * (x * y - z * w), 2 * (x * z + y * w)],
                     [2 * (x * y + z * w), 1 - 2 * (x * x + z * z), 2 * (y * z - x * w)],
                     [2 * (x * z - y * w), 2 * (y * z + x * w), 1 - 2 * (x * x + y * y)]]
    if n.scale: S[0, 0], S[1, 1], S[2, 2] = n.scale
    return T @ R @ S


def carregar(caminho):
    g = GLTF2().load(caminho); blob = g.binary_blob()

    def acc(i):
        a = g.accessors[i]; bv = g.bufferViews[a.bufferView]; dt = np.dtype(CT[a.componentType]); n = NC[a.type]
        off = (bv.byteOffset or 0) + (a.byteOffset or 0); st = bv.byteStride or dt.itemsize * n
        raw = np.frombuffer(blob, np.uint8, count=st * (a.count - 1) + dt.itemsize * n, offset=off)
        if st == dt.itemsize * n: return raw.view(dt).reshape(a.count, n).copy()
        idx = np.arange(a.count)[:, None] * st + np.arange(dt.itemsize * n)[None]
        return raw[idx].copy().view(dt).reshape(a.count, n)

    pecas = []

    def anda(i, M):
        n = g.nodes[i]; W = M @ _matriz(n)
        if n.mesh is not None:
            for p in g.meshes[n.mesh].primitives:
                if p.mode not in (None, 4): continue
                P = acc(p.attributes.POSITION).astype(float); P = P @ W[:3, :3].T + W[:3, 3]
                F = acc(p.indices).reshape(-1, 3).astype(np.int64) if p.indices is not None else np.arange(len(P)).reshape(-1, 3)
                if np.linalg.det(W[:3, :3]) < 0: F = F[:, ::-1]
                if p.attributes.NORMAL is not None:
                    N = acc(p.attributes.NORMAL).astype(float) @ np.linalg.inv(W[:3, :3])
                    N /= np.linalg.norm(N, axis=1, keepdims=True) + 1e-12
                else: N = normais(P, F)
                UV = acc(p.attributes.TEXCOORD_0).astype(np.float32) if p.attributes.TEXCOORD_0 is not None else None
                pecas.append(Peca(n.name or '', g.materials[p.material].name if p.material is not None else '-', P, N, UV, F))
        for c in n.children or []: anda(c, W)

    for r in g.scenes[g.scene or 0].nodes: anda(r, np.eye(4))
    return g, blob, pecas


def imagem(g, blob, idx):
    im = g.images[idx]; bv = g.bufferViews[im.bufferView]; o = bv.byteOffset or 0
    return blob[o:o + bv.byteLength]


def normais(P, F):
    fn = np.cross(P[F[:, 1]] - P[F[:, 0]], P[F[:, 2]] - P[F[:, 0]])
    N = np.zeros_like(P)
    for k in range(3): np.add.at(N, F[:, k], fn)
    return N / (np.linalg.norm(N, axis=1, keepdims=True) + 1e-12)


def compactar(p):
    """Remove vértices sem uso e solda duplicados exatos."""
    chave = np.concatenate([np.round(p.P * 1e5), np.round(p.N * 127)] + ([np.round(p.UV * 8192)] if p.UV is not None else []), 1)
    usados = np.unique(p.F)
    chave = np.ascontiguousarray(chave[usados].astype(np.int64))
    _, prim, inv = np.unique(chave.view(np.dtype((np.void, chave.dtype.itemsize * chave.shape[1]))).ravel(), return_index=True, return_inverse=True)
    mapa = np.full(len(p.P), -1, np.int64); mapa[usados] = inv
    keep = usados[prim]
    p.P, p.N = p.P[keep], p.N[keep]
    if p.UV is not None: p.UV = p.UV[keep]
    F = mapa[p.F]
    p.F = F[(F[:, 0] != F[:, 1]) & (F[:, 1] != F[:, 2]) & (F[:, 0] != F[:, 2])]
    return p


def simplificar(p, alvo, erro=.0015):
    """alvo = nº de faces; erro = desvio máximo em metros."""
    compactar(p)
    if len(p.F) <= alvo or len(p.F) < 200: return p
    esc = float(np.ptp(p.P, axis=0).max()) or 1.
    idx = p.F.astype(np.uint32).ravel().copy(); V = p.P.astype(np.float32).copy(order='C')
    A = [p.N.astype(np.float32)]; w = [.35, .35, .35]
    if p.UV is not None: A.append(p.UV.astype(np.float32)); w += [.4, .4]
    A = np.ascontiguousarray(np.concatenate(A, 1)); out = np.zeros_like(idx)
    n = mo.simplify_with_attributes(out, idx, V, A, np.array(w, np.float32), None, target_index_count=int(alvo) * 3, target_error=erro / esc, options=0)
    p.F = out[:n].reshape(-1, 3).astype(np.int64)
    return compactar(p)


# ---------------------------------------------------------------- visibilidade
def _hemisferio(n):
    i = np.arange(n) + .5; z = i / n; f = np.pi * (1 + 5 ** .5) * i; r = np.sqrt(1 - z * z)
    return np.stack([r * np.cos(f), r * np.sin(f), z], 1)


_CENA = None


def _bloco(args):
    P, N, dirs, seed, eps, maxd = args
    rng = np.random.default_rng(seed); n = len(P); k = len(dirs)
    up = np.where(np.abs(N[:, 1:2]) < .9, [[0., 1., 0.]], [[1., 0., 0.]]); T = np.cross(up, N); T /= np.linalg.norm(T, axis=1, keepdims=True); B = np.cross(N, T)
    a = rng.random(n) * 2 * np.pi; ca, sa = np.cos(a), np.sin(a)
    T, B = T * ca[:, None] + B * sa[:, None], B * ca[:, None] - T * sa[:, None]
    D = dirs[None, :, 0:1] * T[:, None] + dirs[None, :, 1:2] * B[:, None] + dirs[None, :, 2:3] * N[:, None]
    O = np.repeat((P + N * eps)[:, None], k, 1)
    hit = _CENA.intersects_any(O.reshape(-1, 3), D.reshape(-1, 3)).reshape(n, k)
    V = 1. - hit
    # raios que descem até o piso contam como livres: o piso é tratado à parte no material
    AtA = np.einsum('nki,nkj->nij', np.concatenate([np.ones((n, k, 1)), D], 2), np.concatenate([np.ones((n, k, 1)), D], 2)) + np.eye(4)[None] * k * .02
    Atb = np.einsum('nki,nk->ni', np.concatenate([np.ones((n, k, 1)), D], 2), V)
    c = np.linalg.solve(AtA, Atb[..., None])[..., 0]
    return c.astype(np.float32), V.mean(1).astype(np.float32)


def visibilidade(P, N, Pocc, Focc, raios=128, eps=.004, procs=4):
    """Ajusta V(d) = c0 + c·d à visibilidade real de cada vértice."""
    global _CENA
    import multiprocessing as mp, trimesh
    from trimesh.ray.ray_pyembree import RayMeshIntersector
    _CENA = RayMeshIntersector(trimesh.Trimesh(Pocc, Focc, process=False))
    dirs = _hemisferio(raios); bl = 6000
    jobs = [(P[i:i + bl], N[i:i + bl], dirs, i, eps, 0) for i in range(0, len(P), bl)]
    with mp.get_context('fork').Pool(procs) as pool: r = pool.map(_bloco, jobs, chunksize=2)
    return np.concatenate([a for a, _ in r]), np.concatenate([b for _, b in r])


def remover_ocultas(pecas, raios=40, lente=('lente',)):
    """Apaga triângulos que nenhuma câmera externa enxerga (avesso de chapas, mecânica enterrada)."""
    Po, _, Fo, _ = juntar([p for p in pecas if p.grupo not in lente])
    P, N, F, _ = juntar(pecas); cen = P[F].mean(1); fn = np.cross(P[F[:, 1]] - P[F[:, 0]], P[F[:, 2]] - P[F[:, 0]]); fn /= np.linalg.norm(fn, axis=1, keepdims=True) + 1e-15
    fn *= np.sign((fn * N[F].mean(1)).sum(1, keepdims=True)) + 1e-9
    _, mv = visibilidade(P, N, Po, Fo, raios, .003); _, mc = visibilidade(cen, fn / (np.linalg.norm(fn, axis=1, keepdims=True) + 1e-15), Po, Fo, max(16, raios // 2), .003)
    ok = (mv[F].max(1) > .012) | (mc > .012); o = 0; antes = len(F)
    for p in pecas: k = len(p.F); p.F = p.F[ok[o:o + k]]; o += k
    print('ocultas removidas:', antes, '->', int(ok.sum()))
    return [p for p in pecas if len(p.F) > 3]


def suavizar(vals, P, F, it=2):
    """Média com os vizinhos (por posição) para tirar o grão dos raios."""
    q = np.round(P * 2e4).astype(np.int64); _, inv = np.unique(q, axis=0, return_inverse=True); inv = inv.ravel(); m = inv.max() + 1
    f = inv[F]; e = np.concatenate([f[:, [0, 1]], f[:, [1, 2]], f[:, [2, 0]]]); e = np.concatenate([e, e[:, ::-1]])
    acc = np.zeros((m, vals.shape[1])); cnt = np.zeros(m); np.add.at(acc, inv, vals); np.add.at(cnt, inv, 1); v = acc / cnt[:, None]
    for _ in range(it):
        s = np.zeros_like(v); c = np.zeros(m); np.add.at(s, e[:, 0], v[e[:, 1]]); np.add.at(c, e[:, 0], 1); v = (v * 1.0 + s) / (1.0 + c)[:, None]
    return v[inv]


def piso(Pocc, Focc, x0, x1, z0, z1, nx, nz, raios=256):
    """Oclusão do piso ao redor do veículo (sombra de contato), em grade."""
    X, Z = np.meshgrid(np.linspace(x0, x1, nx), np.linspace(z0, z1, nz)); P = np.stack([X.ravel(), np.full(X.size, .001), Z.ravel()], 1)
    c, m = visibilidade(P, np.tile([[0., 1., 0.]], (len(P), 1)), Pocc, Focc, raios, .002)
    return c.reshape(nz, nx, 4), m.reshape(nz, nx)


def soldar(P, N, ex, F, ang=12):
    """Une vértices na mesma posição (e mesmo material) cujas normais quase coincidem."""
    lim = np.cos(np.radians(ang)); k = np.concatenate([np.round(P * 5e4), np.round(ex * 255)], 1).astype(np.int64)
    _, g = np.unique(k, axis=0, return_inverse=True); g = g.ravel(); n = len(P); novo = np.full(n, -1, np.int64); livre = np.ones(n, bool); prox = 0; Ns = []
    prim = []
    for _ in range(8):
        i = np.flatnonzero(livre)
        if not len(i): break
        _, a = np.unique(g[i], return_index=True); rep = np.full(g.max() + 1, -1, np.int64); rep[g[i[a]]] = i[a]; r = rep[g[i]]
        ok = (N[i] * N[r]).sum(1) > lim; ii, rr = i[ok], r[ok]; ids = np.full(n, -1, np.int64); u = np.unique(rr); ids[u] = np.arange(len(u)) + prox; novo[ii] = ids[rr]; soma = np.zeros((len(u), 3)); np.add.at(soma, ids[rr] - prox, N[ii]); Ns.append(soma); prim.append(u); prox += len(u); livre[ii] = False
    i = np.flatnonzero(livre)
    if len(i): novo[i] = np.arange(len(i)) + prox; Ns.append(N[i]); prim.append(i)
    prim = np.concatenate(prim); Nn = np.concatenate(Ns); Nn /= np.linalg.norm(Nn, axis=1, keepdims=True) + 1e-12
    F = novo[F]; F = F[(F[:, 0] != F[:, 1]) & (F[:, 1] != F[:, 2]) & (F[:, 0] != F[:, 2])]
    return P[prim], Nn, prim, F


def ordenar(F, n):
    """Ordem amigável ao cache de vértices; devolve faces e permutação dos vértices."""
    idx = F.astype(np.uint32).ravel().copy(); o = np.zeros_like(idx); mo.optimize_vertex_cache(o, idx, len(idx), n)
    ord_ = np.full(n, -1, np.int64); _, pr = np.unique(o, return_index=True); u = o[np.sort(pr)]; ord_[u] = np.arange(len(u)); return ord_[o].reshape(-1, 3), u.astype(np.int64)


def ordenar_faces(F, n):
    idx = F.astype(np.uint32).ravel().copy(); o = np.zeros_like(idx); mo.optimize_vertex_cache(o, idx, len(idx), n); return o.reshape(-1, 3).astype(np.int64)


def fatiar(P, F, alvo):
    """Divide as faces por mediana espacial até cada fatia ter no máximo `alvo` faces."""
    C = P[F].mean(1); fila = [np.arange(len(F))]; ok = []
    while fila:
        i = fila.pop()
        if len(i) <= alvo: ok.append(i); continue
        e = np.ptp(C[i], axis=0).argmax(); o = i[np.argsort(C[i, e], kind='stable')]; m = len(o) // 2; fila += [o[:m], o[m:]]
    return ok


def componentes(p, q=2e4):
    """Divide a peça em partes conexas (por posição)."""
    from scipy.sparse import coo_matrix
    from scipy.sparse.csgraph import connected_components
    _, inv = np.unique(np.round(p.P * q).astype(np.int64), axis=0, return_inverse=True); f = inv.ravel()[p.F]; n = f.max() + 1
    _, l = connected_components(coo_matrix((np.ones(len(f) * 2), (np.r_[f[:, 0], f[:, 1]], np.r_[f[:, 1], f[:, 2]])), (n, n)), directed=False); lf = l[f[:, 0]]
    o = np.argsort(lf, kind='stable'); cortes = np.flatnonzero(np.diff(lf[o])) + 1; r = []
    for i in np.split(o, cortes):
        u, k = np.unique(p.F[i], return_inverse=True); r.append(Peca(p.nome, p.mat, p.P[u], p.N[u], p.UV[u] if p.UV is not None else None, k.reshape(-1, 3), p.grupo))
    return r


def simetria(pecas, c, r0, r1, ordens=range(3, 41)):
    """Ordem de simetria rotacional da roda, pela silhueta dos raios vista de lado."""
    rng = np.random.default_rng(5); m = np.zeros((10, 1440), bool)
    for p in pecas:
        A, B, C = p.P[p.F[:, 0]], p.P[p.F[:, 1]], p.P[p.F[:, 2]]; ar = np.linalg.norm(np.cross(B - A, C - A)[:, 2:3], axis=1) / 2; k = np.minimum(np.ceil(ar / (r1 * .003) ** 2 * 2).astype(int) + 1, 4000)
        t = np.repeat(np.arange(len(ar)), k); u = rng.random((len(t), 2)); f = u.sum(1) > 1; u[f] = 1 - u[f]; q = A[t] + (B - A)[t] * u[:, :1] + (C - A)[t] * u[:, 1:]
        x, y = q[:, 0] - c[0], q[:, 1] - c[1]; r = np.hypot(x, y); ok = (r > r0) & (r < r1); m[((r[ok] - r0) / (r1 - r0) * 10).astype(int).clip(0, 9), ((np.arctan2(y, x)[ok] / 2 / np.pi) % 1 * 1440).astype(int) % 1440] = True
    v = m.astype(float); cheio = v.mean(1); v = v[(cheio > .08) & (cheio < .92)]
    if not len(v): return 1, 'aro fechado'
    v = v - v.mean(1, keepdims=True); f = np.fft.rfft(v, axis=1); ac = np.fft.irfft(np.abs(f) ** 2, axis=1).sum(0); ac /= ac[0]
    nota = {n: min(ac[int(round(1440 / n * j)) % 1440] for j in range(1, n)) for n in ordens}; bons = [n for n, x in nota.items() if x > .6]
    return (max(bons) if bons else 1), {n: round(float(x), 2) for n, x in sorted(nota.items(), key=lambda t: -t[1])[:5]}


def leve(P, N, F, frac=.24, erro=.004):
    """Índices de uma versão leve (mesmos vértices) para o reflexo borrado do piso."""
    idx = F.astype(np.uint32).ravel().copy(); esc = float(np.ptp(P, axis=0).max()) or 1.; o = np.zeros_like(idx)
    n = mo.simplify_with_attributes(o, idx, P.astype(np.float32).copy(order='C'), N.astype(np.float32).copy(order='C'), np.full(3, .22, np.float32), None, target_index_count=int(len(F) * frac) * 3, target_error=erro / esc, options=mo.SIMPLIFY_PRUNE)
    r = o[:n].copy(); o2 = np.zeros_like(r); mo.optimize_vertex_cache(o2, r, len(r), len(P)); return o2.reshape(-1, 3).astype(np.int64)


# ---------------------------------------------------------------- exportação
class GLB:
    def __init__(s): s.bin = bytearray(); s.bv = []; s.acc = []; s.meshes = []; s.nodes = []; s.imgs = []; s.tex = []; s.mats = []; s.extras = {}

    def _view(s, b, alvo=None):
        while len(s.bin) % 4: s.bin.append(0)
        d = {'buffer': 0, 'byteOffset': len(s.bin), 'byteLength': len(b)}
        if alvo: d['target'] = alvo
        s.bin += b; s.bv.append(d); return len(s.bv) - 1

    def attr(s, a, ct, tipo, norm=False, alvo=34962, mm=False):
        a = np.ascontiguousarray(a); d = {'bufferView': s._view(a.tobytes(), alvo), 'componentType': ct, 'count': len(a), 'type': tipo}
        if norm: d['normalized'] = True
        if mm: d['min'] = [float(x) for x in a.min(0)]; d['max'] = [float(x) for x in a.max(0)]
        s.acc.append(d); return len(s.acc) - 1

    def imagem(s, dados, mime, nome=''):
        s.imgs.append({'bufferView': s._view(dados), 'mimeType': mime, 'name': nome}); s.tex.append({'source': len(s.imgs) - 1, 'sampler': 0}); return len(s.tex) - 1

    def material(s, nome, **k): s.mats.append({'name': nome, **k}); return len(s.mats) - 1

    def malha(s, nome, P, N, F, cor, mat, vis, UV=None, material=0, pivo=(0, 0, 0), extras=None, reflexo=.14, fatia=9000):
        """Grava a malha em fatias espaciais: a câmera macro só processa o que está em quadro."""
        ex = np.concatenate([cor, mat] + ([UV] if UV is not None else []), 1); P, N, pr, F = soldar(P, N, ex, F)
        grupos = fatiar(P, F, fatia) if fatia else [np.arange(len(F))]; partes = [ordenar_faces(F[i], len(P)) for i in grupos]; tudo = np.concatenate(partes)
        mapa = np.full(len(P), -1, np.int64); u, pi = np.unique(tudo, return_index=True); od = tudo.ravel()[np.sort(pi)]; mapa[od] = np.arange(len(od)); partes = [mapa[f] for f in partes]; pr = pr[od]
        P, N, cor, mat, vis = P[od], N[od], cor[pr], mat[pr], vis[pr]; UV = UV[pr] if UV is not None else None
        P = (P - np.array(pivo)).astype(np.float32)
        at = {'POSITION': s.attr(P, 5126, 'VEC3', mm=True), 'NORMAL': s.attr(np.concatenate([np.round(np.clip(N, -1, 1) * 127), np.zeros((len(N), 1))], 1).astype(np.int8), 5120, 'VEC4', True)}
        # NORMAL precisa ser VEC3: grava com passo de 4 bytes
        s.acc[at['NORMAL']]['type'] = 'VEC3'; s.bv[s.acc[at['NORMAL']]['bufferView']]['byteStride'] = 4
        u8 = lambda a: np.round(np.clip(a, 0, 1) * 255).astype(np.uint8)
        at['_COR'] = s.attr(u8(cor), 5121, 'VEC4', True); at['_MAT'] = s.attr(u8(mat), 5121, 'VEC4', True); at['_VIS'] = s.attr(u8(vis), 5121, 'VEC4', True)
        if UV is not None: at['TEXCOORD_0'] = s.attr(UV.astype(np.float32), 5126, 'VEC2')

        def grava(n, F, espelho=False):
            q = P[np.unique(F)]; c = (q.min(0) + q.max(0)) / 2; r = float(np.linalg.norm(q - c, axis=1).max())
            tipo = np.uint32 if len(P) > 65535 else np.uint16; i = s.attr(F.astype(tipo).reshape(-1, 1), 5125 if tipo is np.uint32 else 5123, 'SCALAR', alvo=34963)
            s.meshes.append({'name': n, 'primitives': [{'attributes': at, 'indices': i, 'material': material}]})
            s.nodes.append({'name': n, 'mesh': len(s.meshes) - 1, 'translation': [float(x) for x in pivo], 'extras': {**(extras or {}), 'esfera': [float(x) for x in c] + [r], 'reflexo': espelho}})

        for k, f in enumerate(partes): grava(nome if len(partes) == 1 else f'{nome}_p{k}', f)
        G = leve(P, N, np.concatenate(partes), reflexo) if reflexo else np.zeros((0, 3))
        if reflexo: grava(nome + '_reflexo', G, True)
        print(f'  {nome}: {len(F)} faces, {len(P)} vertices, {len(partes)} fatias | reflexo {len(G)}')

    def salvar(s, caminho):
        j = {'asset': {'version': '2.0', 'generator': 'topbrasil-anuncio/ferramentas/modelos'}, 'scene': 0, 'scenes': [{'nodes': list(range(len(s.nodes))), 'extras': s.extras}],
             'nodes': s.nodes, 'meshes': s.meshes, 'accessors': s.acc, 'bufferViews': s.bv, 'buffers': [{'byteLength': len(s.bin)}], 'materials': s.mats or [{'name': 'estudio'}]}
        if s.imgs: j.update(images=s.imgs, textures=s.tex, samplers=[{'magFilter': 9729, 'minFilter': 9987, 'wrapS': 10497, 'wrapT': 10497}])
        jb = json.dumps(j, separators=(',', ':')).encode(); jb += b' ' * (-len(jb) % 4); b = bytes(s.bin) + b'\0' * (-len(s.bin) % 4)
        with open(caminho, 'wb') as f:
            f.write(struct.pack('<III', 0x46546C67, 2, 28 + len(jb) + len(b))); f.write(struct.pack('<II', len(jb), 0x4E4F534A)); f.write(jb); f.write(struct.pack('<II', len(b), 0x004E4942)); f.write(b)


def enc_vis(c):
    """c0 em [0,1.5] e c em [-1.5,1.5] -> 0..1"""
    return np.concatenate([c[:, 1:4] / 3 + .5, c[:, :1] / 1.5], 1)


def juntar(pecas):
    o = 0; P = []; N = []; F = []; ids = []
    for i, p in enumerate(pecas): P.append(p.P); N.append(p.N); F.append(p.F + o); ids.append(np.full(len(p.P), i)); o += len(p.P)
    return np.concatenate(P), np.concatenate(N), np.concatenate(F), np.concatenate(ids)


def casa(txt, regras):
    for r, v in regras:
        if re.search(r, txt, re.I): return v
    return None


# ---------------------------------------------------------------- etapa comum
PNEU_CARRO, PNEU_MALHA, PNEU_BIKE = 0, .5, 1      # guardado no canal de verniz quando o grupo é 8 (pneu)


def aplicar(p, cor, rug, met, ver, gr, pintura=False):
    """Troca as UV pelo par (cor, material) por vértice, já no formato do estúdio."""
    n = len(p.P); C = np.tile(np.r_[np.sqrt(cor), 1. if pintura else 0.], (n, 1)); M = np.tile([rug, met, ver, gr * 20 / 255], (n, 1)); p.UV = (C, M); return p


def medir_roda(pneus, aro=None):
    T = np.concatenate([p.P for p in pneus]); lo, hi = T.min(0), T.max(0); c = (lo + hi) / 2; r = np.hypot(T[:, 0] - c[0], T[:, 1] - c[1])
    return {'centro': c.tolist(), 'raio': float((hi[1] - lo[1]) / 2), 'larg': float(hi[2] - lo[2]), 'aro': float(aro or np.percentile(r, 1))}


def finalizar(nome, final, rodas, saida, raios=160, uvs=None, mapa=None, reflexo=.24, extras=None, aro=None):
    """Visibilidade, sombra de contato e gravação. `final` já em metros, com p.UV = (cor, material)."""
    from PIL import Image
    t0 = time.time(); print(nome, 'malhas', len(final), 'faces', sum(len(p.F) for p in final), 'vertices', sum(len(p.P) for p in final))
    for k, r in rodas.items():
        R = [p for p in final if p.grupo == 'roda_' + k and not (p.UV[1][:, 3] > 7.5 * 20 / 255).any() and (not aro or re.search(aro, p.nome))]; r['ordem'], nota = simetria(R, r['centro'], r['aro'] * .3, r['aro'] * .9); print('  roda', k, np.round(r['centro'], 3).tolist(), 'raio', round(r['raio'], 3), 'aro', round(r['aro'], 3), 'simetria', r['ordem'], nota)
    opacas = [p for p in final if p.grupo != 'lente']; Po, No, Fo, _ = juntar(opacas)
    P, N, F, ids = juntar(final); c, m = visibilidade(P, N, Po, Fo, raios=raios); print('  visibilidade', f'{time.time()-t0:.0f}s', 'mediana', round(float(np.median(m)), 3)); c = suavizar(c, P, F, 1)
    vis = np.split(c, np.cumsum([len(p.P) for p in final])[:-1])
    lo, hi = Po.min(0), Po.max(0); ma = .8; fx = (lo[0] - ma, hi[0] + ma, lo[2] - ma, hi[2] + ma); fc, fm = piso(Po, Fo, *fx, 256, 128)
    farois = {}
    for g in (1, 2, 4):
        q = np.concatenate([p.P[np.abs(p.UV[1][:, 3] - g * 20 / 255) < .02] for p in final]); 
        if len(q): farois[g] = [q[q[:, 2] >= 0].mean(0).tolist() if (q[:, 2] >= 0).any() else q.mean(0).tolist(), q[q[:, 2] < 0].mean(0).tolist() if (q[:, 2] < 0).any() else q.mean(0).tolist()]
    glb = GLB(); glb.extras = {'rodas': rodas, 'limites': [lo.tolist(), hi.tolist()], 'piso': [float(x) for x in fx], 'farois': farois, **(extras or {})}
    arq = f'{saida}/{nome}-piso.png'; Image.fromarray((np.clip(enc_vis(fc.reshape(-1, 4)), 0, 1).reshape(128, 256, 4) * 255).round().astype(np.uint8), 'RGBA').save(arq); glb.imagem(open(arq, 'rb').read(), 'image/png', 'piso')
    if mapa: glb.imagem(open(mapa, 'rb').read(), 'image/png', 'mapa')
    np.savez_compressed(f'{saida}/{nome}-malha.npz', **{f'{c}_{q.grupo}_{i}': a for i, q in enumerate(final) for c, a in (('P', q.P), ('F', q.F))})   # geometria crua para o contorno
    glb.material('estudio'); glb.material('lente')
    for gr in ['corpo', 'lente'] + ['roda_' + k for k in rodas] + sorted({p.grupo for p in final} - {'corpo', 'lente'} - {'roda_' + k for k in rodas}):
        sel = [i for i, p in enumerate(final) if p.grupo == gr]
        if not sel: continue
        Ps = [final[i] for i in sel]; P, N, F, _ = juntar(Ps); roda = gr.startswith('roda'); piv = rodas[gr[5:]]['centro'] if roda else (0, 0, 0)
        uv = np.concatenate([uvs[id(q)] for q in Ps]) if uvs and any(id(q) in uvs for q in Ps) else None
        glb.malha(gr, P, N, F, np.concatenate([q.UV[0] for q in Ps]), np.concatenate([q.UV[1] for q in Ps]), enc_vis(np.concatenate([vis[i] for i in sel])), UV=uv, material=1 if gr == 'lente' else 0, pivo=piv, reflexo=0 if gr == 'lente' else (.5 if roda else reflexo), fatia=0 if roda else 9000)
    glb.salvar(f'{saida}/{nome}.glb'); print('  ok', round(len(open(f'{saida}/{nome}.glb', 'rb').read()) / 1e6, 1), 'MB', f'{time.time()-t0:.0f}s')
