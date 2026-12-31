"""Objeto 3D que se transforma: silhuetas viram campos de distância, são extrudadas com borda redonda e fundidas umas nas outras.
   python objetos/objeto.py MASCARAS SAIDA [--filme anonovo|felizano] [--quadros a,b,c] [--parte i/n]     quadros PNG 1080x1920 com transparência, no mesmo relógio do filme"""
import json, math, os, sys
import numpy as np, cv2, numba as nb
from scipy.ndimage import distance_transform_edt, gaussian_filter
AQUI = os.path.dirname(os.path.abspath(__file__)); LADO, EXT, LARG, ALT, FPS = 512, 1.15, 1080, 1920, 60
PIX = 470.0          # pixels por unidade
CAM = 5.2            # distância da câmera
NOMES = "vazio bola relogio relogio-d simbolo cinquenta moeda moeda-d pergunta calendario calendario-d a2026 a2027 escudo escudo-d cronometro cronometro-d balao balao-d coracao saude saude-d amor trofeu trofeu-d n3 n2 n1".split()
def campo(png):
    m = cv2.imread(png, 0) > 127; k = 2 * EXT / m.shape[0]
    if not m.any(): return np.full((LADO, LADO), 1.5, np.float32)
    d = (distance_transform_edt(~m) - distance_transform_edt(m)) * k; q = m.shape[0] // LADO
    return gaussian_filter(d.reshape(LADO, q, LADO, q).mean((1, 3)), .7).astype(np.float32)
@nb.njit(cache=True, fastmath=True, inline="always")
def lerp2(T, x, y):
    u = (x + 1.15) / 2.3 * 512 - .5; v = (y + 1.15) / 2.3 * 512 - .5; e = 0.
    if u < 0: e += u * u; u = 0.
    if u > 510.99: e += (u - 510.99) ** 2; u = 510.99
    if v < 0: e += v * v; v = 0.
    if v > 510.99: e += (v - 510.99) ** 2; v = 510.99
    i = int(u); j = int(v); a = u - i; b = v - j
    return (T[j, i] * (1 - a) + T[j, i + 1] * a) * (1 - b) + (T[j + 1, i] * (1 - a) + T[j + 1, i + 1] * a) * b + math.sqrt(e) * .00449
@nb.njit(cache=True, fastmath=True, inline="always")
def extr(d2, z, h, r):
    a = d2 + r; b = abs(z) - h + r; return min(max(a, b), 0.) + math.sqrt(max(a, 0.) ** 2 + max(b, 0.) ** 2) - r
@nb.njit(cache=True, fastmath=True, inline="always")
def caps(x, y, ax, ay, bx, by, r):
    px, py, qx, qy = x - ax, y - ay, bx - ax, by - ay; t = min(1., max(0., (px * qx + py * qy) / (qx * qx + qy * qy + 1e-9))); return math.hypot(px - qx * t, py - qy * t) - r
@nb.njit(cache=True, fastmath=True)
def mapa(x, y, z, A, B, DA, DB, E):
    """E: 0 mistura, 1 inchaço, 2 h, 3 r, 4 a do detalhe A, 5 do B, 6 partir, 7..11 ponteiros (nº, ang1, comp1, ang2, comp2), 12 cy, 13 relevo"""
    k = E[0]; s = E[6]
    if s > 0:      # a moeda se parte: a metade esquerda fica, a direita cai
        c, n = math.cos(.10 * min(1., s)), math.sin(.10 * min(1., s)); xe, ye = x + .06 * min(1., s), y; xl, yl = xe * c + ye * n, -xe * n + ye * c
        g = .9 * s; q = max(0., s - .35); cd, nd = math.cos(-g), math.sin(-g); xd, yd = x - .26 * s - .10 * min(1., s), y - 2.1 * q * q; xr, yr = xd * cd + yd * nd, -xd * nd + yd * cd
        dz = .045 * math.sin(yl * 14.) ; de, dd = max(lerp2(A, xl, yl), xl - dz * .5), max(lerp2(A, xr, yr), -xr + .045 * math.sin(yr * 14.) * .5)
        base = extr(min(de, dd), z, E[2], E[3]); w = min(max(lerp2(DA, xl, yl), xl - dz * .5 + .015), max(lerp2(DA, xr, yr), -xr + .015))
        return base, extr(w, z, E[2] + E[13], .02) * .8
    d = lerp2(A, x, y) if k <= 0 else (lerp2(B, x, y) if k >= 1 else lerp2(A, x, y) * (1 - k) + lerp2(B, x, y) * k); base = extr(d - E[1], z, E[2], E[3])
    w = 9.
    if E[4] > .01: w = lerp2(DA, x, y) + (1 - E[4]) * .14
    if E[5] > .01: w = min(w, lerp2(DB, x, y) + (1 - E[5]) * .14)
    if E[7] > 0:
        yy = y - E[12]; ab = (1 - max(E[4], E[5])) * .14
        w = min(w, caps(x, yy, 0., 0., math.sin(E[8]) * E[9], -math.cos(E[8]) * E[9], .055) + ab, caps(x, yy, 0., 0., math.sin(E[10]) * E[11], -math.cos(E[10]) * E[11], .04) + ab, math.hypot(x, yy) - .095 + ab)
    return base, extr(w, z, E[2] + E[13], .02) * .8
@nb.njit(cache=True, fastmath=True, inline="always")
def suave(a, b, x): t = min(1., max(0., (x - a) / (b - a))); return t * t * (3 - 2 * t)
@nb.njit(cache=True, fastmath=True)
def ceu(x, y, z):
    """estúdio: caixa de luz grande no alto à esquerda, faixa à direita, chão quente. y para baixo, z para a câmera"""
    a = suave(.10, .42, -y - abs(x + .42) * .55 + z * .05) * 3.0; b = suave(.55, .80, x - .25 * abs(y)) * .9; c = suave(.2, .9, y) * .16
    return .10 + a + b * .95 + c * 1.2, .10 + a * .98 + b * .92 + c * .55, .11 + a * .95 + b * .90 + c * .25
@nb.njit(cache=True, fastmath=True, parallel=False)
def pinta(out, A, B, DA, DB, E, R, esc, ox, oy, cor, corD, jx, jy, peso):
    H = E[2] + E[13] + .03; W = 1.24 if E[6] <= 0 else 3.6
    for py in range(ALT):
        for px in range(LARG):
            u = (px + jx - LARG / 2) / PIX - ox; v = (py + jy - ALT / 2) / PIX - oy; rx, ry, rz = u / CAM, v / CAM, -1.; q = 1 / math.sqrt(rx * rx + ry * ry + 1); rx *= q; ry *= q; rz *= q
            # raio para o espaço do objeto
            o0, o1, o2 = R[2, 0] * CAM / esc, R[2, 1] * CAM / esc, R[2, 2] * CAM / esc; d0 = R[0, 0] * rx + R[1, 0] * ry + R[2, 0] * rz; d1 = R[0, 1] * rx + R[1, 1] * ry + R[2, 1] * rz; d2 = R[0, 2] * rx + R[1, 2] * ry + R[2, 2] * rz
            t0, t1 = -1e9, 1e9; fora = False
            for o, d, l in ((o0, d0, W), (o1, d1, W), (o2, d2, H)):
                if abs(d) < 1e-9:
                    if abs(o) > l: fora = True
                    continue
                a, b = (-l - o) / d, (l - o) / d
                if a > b: a, b = b, a
                t0 = max(t0, a); t1 = min(t1, b)
            if fora or t0 >= t1: continue
            t = t0; achou = False; det = False
            for _ in range(70):
                m, w = mapa(o0 + d0 * t, o1 + d1 * t, o2 + d2 * t, A, B, DA, DB, E); s = min(m, w)
                if s < .0016: achou = True; det = w < m; break
                t += s * .9
                if t > t1: break
            if not achou: continue
            x, y, z = o0 + d0 * t, o1 + d1 * t, o2 + d2 * t; e = .006; n0 = n1 = n2 = 0.
            for a, b, c in ((1., -1., -1.), (-1., -1., 1.), (-1., 1., -1.), (1., 1., 1.)): m, w = mapa(x + a * e, y + b * e, z + c * e, A, B, DA, DB, E); s = min(m, w); n0 += a * s; n1 += b * s; n2 += c * s
            q = 1 / (math.sqrt(n0 * n0 + n1 * n1 + n2 * n2) + 1e-9); n0 *= q; n1 *= q; n2 *= q
            oc = 0.; pe = 1.
            for i in range(1, 5): l = .035 * i * i * .55 + .01; m, w = mapa(x + n0 * l, y + n1 * l, z + n2 * l, A, B, DA, DB, E); oc += (l - min(m, w)) * pe; pe *= .72
            ao = min(1., max(0., 1 - 2.6 * oc))
            N0 = R[0, 0] * n0 + R[0, 1] * n1 + R[0, 2] * n2; N1 = R[1, 0] * n0 + R[1, 1] * n1 + R[1, 2] * n2; N2 = R[2, 0] * n0 + R[2, 1] * n1 + R[2, 2] * n2
            dn = N0 * rx + N1 * ry + N2 * rz; r0, r1, r2 = rx - 2 * dn * N0, ry - 2 * dn * N1, rz - 2 * dn * N2; fr = .016 + .60 * (1 - min(1., max(0., -dn))) ** 5; s0, s1, s2 = ceu(r0, r1, r2)
            key = max(0., (N0 * -.42 + N1 * -.66 + N2 * .62 + .25) / 1.25); dif = .50 + .86 * key * (.35 + .65 * ao); amb = ao * (.80 + .20 * -N1); L = dif * amb; ab = corD if det else cor; bo = suave(.1, 1., N1) * .10 * ao
            c0 = ab[0] * L + fr * s0 * (.3 + .7 * ao) + bo; c1 = ab[1] * L + fr * s1 * (.3 + .7 * ao) + bo * .35; c2 = ab[2] * L + fr * s2 * (.3 + .7 * ao) + bo * .08
            out[py, px, 0] += c0 * peso; out[py, px, 1] += c1 * peso; out[py, px, 2] += c2 * peso; out[py, px, 3] += peso

FILME = sys.argv[sys.argv.index("--filme") + 1] if "--filme" in sys.argv else "anonovo"
D = json.load(open(f"{AQUI}/../src/{FILME}/falas.json")); M = D["marcas"]
LAR, BR, VD, PT = (.80, .125, .004), (.86, .85, .84), (.015, .56, .115), (.012, .010, .010)
# (instante, silhueta, detalhe, cor, cor do detalhe, meia espessura, borda, tamanho, y, giro de chegada)
if FILME == "felizano":
  FASES = [(-1., "a2026", None, LAR, BR, .20, .06, .92, 1000, 0.), (M["grato"], "coracao", None, BR, BR, .20, .18, .84, 1100, 1.5), (M["associado"], "bola", None, LAR, BR, .30, .28, .62, 1060, -1.2), (M["marca"], "simbolo", None, LAR, BR, .16, .05, .86, 1120, 1.6),
    (M["ano"], "a2027", None, LAR, BR, .20, .06, .94, 1000, 1.2), (M["saude"], "saude", "saude-d", BR, LAR, .20, .10, .84, 1100, -1.5), (M["amor"], "amor", None, LAR, BR, .20, .16, .92, 1110, 1.6), (M["conquista"], "trofeu", "trofeu-d", BR, LAR, .18, .08, .90, 1120, -1.6),
    (M["carro"] - .14, "bola", None, BR, LAR, .30, .28, .0, 1100, 1.), (M["escudo"], "escudo", "escudo-d", LAR, BR, .18, .09, .84, 1120, 1.5), (M["tres"], "n3", None, BR, BR, .24, .08, 1.0, 960, -1.4), (M["dois"], "n2", None, LAR, BR, .24, .08, 1.0, 960, 1.4), (M["um"], "n1", None, BR, BR, .24, .08, 1.0, 960, -1.4),
    (M["vira"], "a2027", None, LAR, BR, .20, .06, .95, 1150, .9), (M["final"] - .1, "a2027", None, LAR, BR, .20, .06, .84, 650, .35)]
else:
  FASES = [(-1., "relogio", "relogio-d", LAR, BR, .17, .09, .86, 1080, 0.), (M["liberou"], "simbolo", None, BR, BR, .16, .05, .84, 1080, 1.5), (M["oferta"] - .42, "bola", None, BR, LAR, .30, .28, .55, 1050, -1.2),
    (M["oferta"], "cinquenta", None, LAR, BR, .20, .06, .95, 960, .8), (M["metade"], "moeda", "moeda-d", LAR, BR, .12, .06, .82, 1100, -1.6), (M["pergunta"], "pergunta", None, BR, BR, .20, .09, .84, 1100, 1.6),
    (M["so"] + .1, "calendario", "calendario-d", BR, LAR, .16, .08, .92, 1130, -1.5), (M["carro"] - .16, "bola", None, BR, LAR, .30, .28, .0, 1100, 1.), (M["ano"] - .12, "a2026", None, LAR, BR, .20, .06, .92, 980, .7),
    (M["vira"], "a2027", None, LAR, BR, .20, .06, .94, 980, -1.7), (M["escudo"] + .02, "escudo", "escudo-d", LAR, BR, .18, .09, .84, 1120, 1.5), (M["corre"], "cronometro", "cronometro-d", BR, LAR, .17, .08, .82, 1120, -1.6), (M["chama"], "balao", "balao-d", VD, BR, .18, .10, .84, 1130, 1.6), (M["final"] - .08, "bola", None, VD, BR, .30, .28, .0, 1100, -1.)]
def ac(x): x = min(1., max(0., x)); return x * x * (3 - 2 * x)
def mola(x, w=15., z=6.5): return 0. if x <= 0 else 1 - math.exp(-z * x) * (math.cos(w * x) + z / w * math.sin(w * x))
def rot(yaw, pit, rol):
    a, b, c, d, e, f = math.cos(yaw), math.sin(yaw), math.cos(pit), math.sin(pit), math.cos(rol), math.sin(rol)
    return np.array([[e, -f, 0], [f, e, 0], [0, 0, 1.]]) @ np.array([[1, 0, 0], [0, c, -d], [0, d, c]]) @ np.array([[a, 0, b], [0, 1, 0], [-b, 0, a]])
def estado(t):
    i = max(j for j, f in enumerate(FASES) if t >= f[0] - .07); B = FASES[i]; A = FASES[max(0, i - 1)]; u = t - B[0]; k = ac((u + .07) / .24); m = mola(u + .07); L = lambda n: A[n] + (B[n] - A[n]) * k; E = np.zeros(14)
    E[0] = k; E[1] = .05 * math.sin(math.pi * k); E[2], E[3] = L(5), L(6); E[3] = min(E[3], E[2] - .005); E[4] = (1 - ac(k * 1.8)) if A[2] else 0; E[5] = ac(k * 1.8 - .8) if B[2] else 0; E[13] = .035
    esc = max(1e-3, A[7] + (B[7] - A[7]) * m) * (1 + .010 * math.sin(t * 5)); y = A[8] + (B[8] - A[8]) * m; yaw = B[9] * (1 - m) * (1 if i else 0) + .30 * math.sin(t * 1.7 + .4); pit = .13 + .07 * math.sin(t * 1.3 + 1.); rol = .045 * math.sin(t * 1.9)
    rel = B[1] == "relogio" or A[1] == "relogio" and k < 1; cro = B[1] == "cronometro" or A[1] == "cronometro" and k < 1
    if rel: q = 60 / 128; n = min(3., t / (q * .92)); j = math.floor(n) + ac((n - math.floor(n) - .55) / .45); E[7:13] = 1, -math.pi / 2 * (1 - j / 3), .58, -.14 * (1 - j / 3) - .0, .38, 0.
    if cro: E[7:13] = 1, (t - M["corre"]) * 5.2 - .4, .52, 0., 0., .13
    if B[1] == "moeda": E[6] = max(0., (t - M["partiu"])) * 1.9
    cor, cd = [np.array([a + (b - a) * ac(k * 1.4) for a, b in zip(A[n], B[n])]) for n in (3, 4)]
    if A[2] and k < .5: cd = np.array(A[4])
    elif B[2]: cd = np.array(B[4])
    if B[1] == "a2027": esc *= 1 + .05 * math.exp(-max(0, u) * 5)
    if B[1] == "cinquenta": b = (t - M["oferta"]) % (60 / 128); esc *= 1 + .035 * math.exp(-b * 9)
    if B[1] == "cronometro": rol += .05 * math.sin(t * 46) * math.exp(-((t - M["hoje"]) % 1.) * 5) if t > M["hoje"] else 0
    if E[6] > 0: A = B
    return A[1], B[1], A[2] or "vazio", B[2] or "vazio", E, rot(yaw, pit, rol), esc, 0., (y - ALT / 2) / PIX, cor, cd
def quadro(f, T, am=4):
    J = [(.125, .375), (.375, .875), (.625, .125), (.875, .625)][:am]; out = np.zeros((ALT, LARG, 4)); dep = None
    if estado(f / FPS)[6] < .02: return np.zeros((ALT, LARG, 4), np.uint8)
    for n, (a, b) in enumerate(J): A, B, DA, DB, E, R, esc, ox, oy, c, d = estado((f + .5 * (n / am - .4)) / FPS); pinta(out, T[A], T[B], T[DA], T[DB], E, R, esc, ox, oy, c, d, a, b, 1 / am)
    al = out[..., 3]; c = out[..., :3] / np.maximum(al, 1e-6)[..., None]; c = np.where(c > .8, .8 + .2 * (1 - np.exp(-(c - .8) / .2)), c); c = np.where(c <= .0031308, 12.92 * c, 1.055 * np.maximum(c, 1e-9) ** (1 / 2.4) - .055)
    return (np.dstack([c[..., ::-1], al]).clip(0, 1) * 255 + .5).astype(np.uint8)
if __name__ == "__main__":
    masc, saida, *r = sys.argv[1:]; op = dict(zip(r[::2], r[1::2])); T = {n: campo(f"{masc}/{n}.png") for n in NOMES}; os.makedirs(saida, exist_ok=True); fs = list(range(int(D["duracao"] * FPS)))
    if "--quadros" in op: fs = [int(x) for x in op["--quadros"].split(",")]
    if "--parte" in op: i, n = map(int, op["--parte"].split("/")); fs = fs[i::n]
    for f in sorted(fs, key=lambda f: (int(f"{f % 8:03b}"[::-1], 2), f)):      # primeiro um quadro a cada oito, para conferir cedo
        if "--faltam" in r and os.path.exists(f"{saida}/{f:04d}.png"): continue
        im = quadro(f, T)
        if im[..., 3].any(): cv2.imwrite(f"{saida}/{f:04d}.png", im, [cv2.IMWRITE_PNG_COMPRESSION, 2])
    print("pronto", len(fs), flush=True)
