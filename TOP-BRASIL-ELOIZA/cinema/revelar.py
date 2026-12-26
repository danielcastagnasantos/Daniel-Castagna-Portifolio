"""Revelação: EXR linear -> brilho de lente, curva de filme, cor e grão -> PNG."""
import os, sys, glob
import cv2, numpy as np, OpenEXR
def ler(p):
    with OpenEXR.File(p) as f: c = f.channels(); v = next(iter(c.values())).pixels if len(c) == 1 else np.stack([c[k].pixels for k in "RGB"], -1); return v[..., 2::-1].astype(np.float32).copy()
def revelar(x, semente=0, exp=1.):
    h, w = x.shape[:2]; e = h / 1920; x = np.maximum(np.nan_to_num(x), 0) * exp
    alto = np.minimum(np.maximum(x - 1.1, 0), 26)                      # brilho da lente só onde a luz estoura
    b = sum(p * cv2.GaussianBlur(alto, (0, 0), s * e) for p, s in ((.10, 5), (.055, 18), (.030, 60), (.014, 170)))
    risco = cv2.GaussianBlur(alto, (0, 0), sigmaX=230 * e, sigmaY=3.2 * e) * np.array([1.0, .82, .66], np.float32) * .022   # risco anamórfico discreto (BGR)
    x = x + b + risco
    # curva de filme (Hable suave) com preto profundo
    A, B, C, D, E, F = .22, .30, .10, .20, .006, .30; g = lambda v: ((v * (A * v + C * B) + D * E) / (v * (A * v + B) + D * F)) - E / F
    y = np.clip(g(x * 3.0) / g(np.float32(11.2)), 0, 1); l = y @ np.array([.0722, .7152, .2126], np.float32); y = l[..., None] + (y - l[..., None]) * .92
    k = l[..., None]; y = y * (1 + (1 - k) ** 3 * np.array([.05, .0, -.035], np.float32)) * (1 + k * np.array([-.035, .0, .03], np.float32))          # sombra fria, luz quente
    yy, xx = np.mgrid[0:h, 0:w].astype(np.float32); d = np.hypot((xx / w - .5) * .85, (yy / h - .5)) ; y *= (1 - .42 * np.clip(d - .22, 0, 1) ** 1.5 * 2)[..., None]
    s = np.where(y <= .0031308, y * 12.92, 1.055 * np.maximum(y, 1e-6) ** (1 / 2.4) - .055)
    r = np.random.default_rng(semente); gr = cv2.GaussianBlur(r.normal(0, 1, (h, w)).astype(np.float32), (0, 0), .7 * e + .2) * .012; s = s + gr[..., None] * (1 - .6 * s)
    return (np.clip(s, 0, 1) * 255 + .5).astype(np.uint8)
def estavel(ler_q, i, n, raio=2):
    """média entre quadros vizinhos seguindo o movimento: tira o tremor do cálculo de luz sem borrar"""
    ref = ler_q(i); r = np.log1p(ref); cinza = lambda v: np.clip(cv2.resize(v.mean(-1), None, fx=.5, fy=.5, interpolation=cv2.INTER_AREA) * 150, 0, 255).astype(np.uint8); g0 = cinza(r)
    h, w = r.shape[:2]; yy, xx = np.mgrid[0:h, 0:w].astype(np.float32); soma, peso = r.copy(), np.ones((h, w, 1), np.float32); dis = cv2.DISOpticalFlow_create(cv2.DISOPTICAL_FLOW_PRESET_MEDIUM)
    for d in range(-raio, raio + 1):
        if d == 0 or not 0 <= i + d < n: continue
        v = np.log1p(ler_q(i + d)); fl = cv2.resize(cv2.GaussianBlur(dis.calc(g0, cinza(v), None), (0, 0), 3), (w, h)) * 2; q = cv2.remap(v, xx + fl[..., 0], yy + fl[..., 1], cv2.INTER_CUBIC, borderMode=cv2.BORDER_REPLICATE)
        dif = cv2.GaussianBlur(np.abs(q - r).mean(-1), (0, 0), 2.2); p = np.exp(-(dif / (.012 + .05 * r.mean(-1))) ** 2)[..., None].astype(np.float32); soma += q * p; peso += p
    return np.maximum(np.expm1(soma / peso), 0)
if __name__ == "__main__":
    ent, sai = sys.argv[1:3]; os.makedirs(sai, exist_ok=True); parte, partes = (int(sys.argv[3]), int(sys.argv[4])) if len(sys.argv) > 4 else (0, 1)
    if "--estavel" in sys.argv:
        from functools import lru_cache
        cv2.setNumThreads(1); fs = sorted(glob.glob(ent + "/[0-9][0-9][0-9][0-9].exr")); n = len(fs); q = lru_cache(6)(lambda i: ler(fs[i]))
        for i in range(n * parte // partes, n * (parte + 1) // partes): cv2.imwrite(f"{sai}/{i:04d}.png", revelar(estavel(q, i, n), i), [cv2.IMWRITE_PNG_COMPRESSION, 2])
        sys.exit()
    for i, p in enumerate(sorted(glob.glob(ent + "/[0-9][0-9][0-9][0-9].exr"))):
        o = f"{sai}/{os.path.basename(p)[:-4]}.png"
        if not os.path.exists(o) or os.path.getmtime(o) < os.path.getmtime(p): cv2.imwrite(o, revelar(ler(p), int(os.path.basename(p)[:4])))
