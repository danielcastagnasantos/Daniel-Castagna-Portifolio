"""Cavalo mecânico (Caminhão Volvo FH 750, por Matheus.Molina, CC-BY): sem emblemas nem letreiros."""
import sys
from lib import *

ORIG, SAIDA = sys.argv[1], sys.argv[2]; ESC = 1.24
g, blob, pecas = carregar(f'{ORIG}/314f957331344efcb574b35da7bba99f.glb')
CENTROS = {'D': (.41, 1.075), 'T': (.41, -1.78)}      # (y, z) dos eixos no arquivo original


def dentro(P, lo, hi): return (P.min(0) >= lo).all() and (P.max(0) <= hi).all()


base = []
for p in pecas:
    if p.nome == 'Object_4': continue                  # piso do arquivo original
    for q in componentes(p):
        lo, hi = q.P.min(0), q.P.max(0); c = (lo + hi) / 2
        if p.mat in ('chrome', 'black_matte') and dentro(q.P, (-.47, 1.385, 2.13), (.44, 1.60, 2.17)): continue   # emblema da grade
        if p.nome == 'Object_20' and dentro(q.P, (.53, 1.18, 2.13), (.62, 1.22, 2.146)): continue                   # letreiro do modelo
        if p.nome == 'Object_21' and c[2] < 2.0: continue                                                          # letreiros laterais e do cubo
        if p.mat == 'black_matte.001': continue                                                                    # placas
        if len(q.F) < 4: continue
        q.nome = p.nome
        for e, (cy, cz) in CENTROS.items():
            r = np.hypot(q.P[:, 1] - cy, q.P[:, 2] - cz).max()
            if r <= .418 and min(abs(lo[0]), abs(hi[0])) > .4 and lo[0] * hi[0] > 0: q.grupo = 'roda_' + e + ('E' if c[0] > 0 else 'D')
        if p.nome == 'Object_25': q.grupo = 'lente'
        base.append(q)
# painel frontal liso no lugar do rebaixo do emblema e da barra diagonal, com a mesma curvatura do original
curva = lambda x, u: 2.14955 - .04579 * x ** 2 + .00982 * x ** 4 - .04553 * u - .01523 * u ** 2
for q in base:
    if q.mat not in ('chrome', 'black_matte'): continue
    x, u = q.P[:, 0], q.P[:, 1] - 1.5; dentro_painel = (abs(x) < .66) & (abs(u + .005) < .101) & (abs(q.P[:, 2] - curva(x, u)) < .015)
    q.F = q.F[~dentro_painel[q.F].all(1)]
base = [q for q in base if len(q.F) >= 4]
x, y = np.meshgrid(np.linspace(-.662, .662, 41), np.linspace(1.393, 1.597, 7)); u = y - 1.5; z = curva(x, u) + .006
n = np.stack([.09158 * x - .03928 * x ** 3, .04553 + .03046 * u, np.ones_like(x)], -1); n /= np.linalg.norm(n, axis=-1, keepdims=True)
i = np.arange(6 * 41).reshape(6, 41)[:, :-1].ravel()
base.append(Peca('painel', 'black_matte', np.stack([x, y, z], -1).reshape(-1, 3), n.reshape(-1, 3), None, np.concatenate([np.stack([i, i + 1, i + 41], 1), np.stack([i + 1, i + 42, i + 41], 1)])))

final = []
for p in base:
    lo, hi = p.P.min(0), p.P.max(0); roda = p.grupo.startswith('roda'); m = p.mat; z = lo[2]; pint = False
    if m == 'paint': v = ((.2, .2, .2), .4, 1, 1, 0); pint = True
    elif m == 'black_matte': v = ((.012, .012, .013), .5, 0, .15, 0) if not roda else ((.02, .02, .021), .45, .5, 0, 0)
    elif m == 'chrome':
        if roda: v = ((.60, .61, .63), .2, 1, 0, 0)
        elif p.nome == 'Object_21': v = ((.5, .52, .55), .15, 1, 0, 2)
        elif p.nome == 'Object_20' and len(p.F) in (11136, 9120): v = ((.5, .52, .55), .16, 1, 0, 2)
        elif p.nome in ('Object_14', 'Object_20') and z > 1.9 and abs(p.P[:, 0]).min() > .55 and hi[1] < 1.: v = ((.30, .31, .33), .2, 1, 0, 3)
        elif z > 1.9 and hi[1] < 1.7: v = ((.055, .056, .06), .24, 1, .3, 0)           # grade em cromo escuro
        else: v = ((.30, .31, .33), .2, 1, 0, 0)
    elif m == 'black_paint': v = ((.008, .008, .009), .3, 0, 1, 0)
    elif m == 'glass': v = ((.004, .0045, .005), .04, 0, 1, 0)
    elif m == 'lights': v = ((.55, .57, .6), .35, 0, 1, 1)
    elif m == 'tire': v = ((.012, .012, .0125), .62, 0, PNEU_MALHA, 8)
    elif m in ('black_matte.002', 'red_glass'): v = ((.12, .004, .002), .25, 0, 1, 4)
    else: v = ((.02, .02, .02), .5, 0, 0, 0)
    p.P = np.stack([p.P[:, 2], p.P[:, 1], -p.P[:, 0]], 1) * ESC; p.N = np.stack([p.N[:, 2], p.N[:, 1], -p.N[:, 0]], 1); p.mat = (v, pint); final.append(compactar(p))
# as peças foram separadas em milhares de partes; junta de novo por material e grupo antes de simplificar
juntas = {}
for p in final: juntas.setdefault((p.nome, p.grupo, p.mat), []).append(p)
final = []
for (n, gr, mt), ps in juntas.items(): P, N, F, _ = juntar(ps); final.append(Peca(n, mt, P, N, None, F, gr))
final = remover_ocultas(final)
tot = sum(len(p.F) for p in final); k = min(1, 270000 / tot); print('fator', round(k, 3))
for p in final:
    v, pint = p.mat; f = k * (1.6 if pint else 1) * (.45 if p.grupo.startswith('roda') and p.grupo.endswith('E') else 1); simplificar(p, max(400, int(len(p.F) * f)), .0008 if pint else .0025); aplicar(p, *v, pintura=pint)
y0 = min(p.P[:, 1].min() for p in final if p.grupo.startswith('roda'))
for p in final: p.P[:, 1] -= y0
rodas = {r: medir_roda([p for p in final if p.grupo == 'roda_' + r and p.UV[1][0, 3] > .6]) for r in ('DD', 'DE', 'TD', 'TE')}
finalizar('caminhao', final, rodas, SAIDA, aro='Object_1[34]')
