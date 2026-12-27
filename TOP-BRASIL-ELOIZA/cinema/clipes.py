"""Prepara as cenas gravadas: apaga placas embaralhadas, leva de 24 para 60 quadros por segundo com a rede RIFE
   (o movimento entre dois quadros é calculado, nenhum quadro é repetido) e aplica a cor do filme.
   python cinema/clipes.py MODELO.onnx SAIDA [nomes] [--parte i/n] [--prova]"""
import os, sys
import cv2, numpy as np
AQUI = os.path.dirname(os.path.abspath(__file__)); FPS = 60
# nome: (arquivo, início na gravação, velocidade, segundos no filme já com folga, zoom, centro x, centro y, exposição, contraste)
CLIPES = {"chave": ("chave", .42, 1.30, 1.30, 1.0, .5, .5, .84, 1.16), "moto": ("moto-cidade", .20, 1.25, 1.30, 1.16, .5, .46, .84, 1.16), "bike": ("bike-cidade", .85, 1.20, 1.30, 1.10, .5, .5, .95, 1.10), "caminhao": ("caminhao-estrada", .30, 1.35, 1.30, 1.52, .505, .46, .82, 1.18),
          "bike-luz": ("bike-luz", .10, .88, 3.30, 1.0, .5, .5, 1.0, 1.08), "moto-luz": ("moto-luz", 1.5, 1.5, .90, 1.10, .52, .5, 1.06, 1.08), "carro-luz": ("carro-luz", 1.0, 1.5, .92, 1.30, .5, .56, 1.10, 1.08), "caminhao-luz": ("caminhao-luz", .30, 1.35, 1.22, 1.08, .55, .48, 1.05, 1.08),
          "guincho": ("guincho", .55, .92, 2.60, 1.12, .55, .52, 1.02, 1.08), "atendente": ("atendente", .10, 1.0, 2.80, 1.0, .5, .5, .94, 1.10)}
# o que sai do quadro (placas e emblemas): quadro de referência, caixa a apagar, caixa rastreada, só pixels claros?
PLACAS = {"caminhao-estrada": [(36, (505, 1042, 573, 1070), (400, 960, 680, 1080), False), (36, (508, 838, 572, 860), (400, 780, 680, 900), False)],
          "guincho": [(62, (758, 1064, 908, 1127), (545, 1030, 725, 1120), False)],
          "carro-luz": [(36, (142, 1113, 211, 1148), (160, 1062, 380, 1150), False), (36, (166, 1076, 191, 1109), (160, 1062, 380, 1150), False)],
          "caminhao-luz": [(24, (252, 1045, 305, 1084), (175, 1010, 420, 1090), False)]}
# placa do guincho: o operador passa na frente, então a posição vem de quadros-chave (quadro, x)
CHAVES = {"guincho": ([(0, 299), (12, 223), (24, 143), (30, 100), (36, 54), (42, 2), (48, -56), (54, -120)], 1091, 97, 45)}
def abre(nome):
    c = cv2.VideoCapture(f"{AQUI}/clipes/{nome}.mp4"); q = []
    while True:
        ok, x = c.read()
        if not ok: break
        q.append(x)
    return limpa(nome, q)
def limpa(nome, q):
    H, W = q[0].shape[:2]
    for ref, cx, rx, claro in PLACAS.get(nome, []):
        for passo in (1, -1):
            x0, y0 = rx[:2]; w, h = rx[2] - x0, rx[3] - y0; ddx, ddy = cx[0] - x0, cx[1] - y0; cw, ch = cx[2] - cx[0], cx[3] - cx[1]; i = ref; molde = None; esc = 1.0
            while 0 <= i < len(q):
                g = cv2.cvtColor(q[i], cv2.COLOR_BGR2GRAY)
                if molde is not None:
                    a, b = max(0, int(x0) - 40), max(0, int(y0) - 24); viz = g[b:int(y0) + h + 24, a:int(x0) + w + 40]
                    if viz.shape[0] <= molde.shape[0] or viz.shape[1] <= molde.shape[1]: break
                    r = cv2.matchTemplate(viz, molde, cv2.TM_CCOEFF_NORMED); _, v, _, m = cv2.minMaxLoc(r)
                    if v < .55: break
                    x0, y0 = a + m[0], b + m[1]
                if x0 < 0 or x0 + w > W: molde = None
                molde = g[int(y0):int(y0) + h, max(0, int(x0)):int(x0) + w].copy(); apaga.append((nome, i, x0 + ddx, y0 + ddy, cw, ch, claro)); i += passo
                if molde.shape[1] < 40: break
    if nome in CHAVES:
        k, y, w, h = CHAVES[nome]
        for i in range(k[-1][0]): apaga.append((nome, i, np.interp(i, *zip(*k)) - 2, y, w, h, True))
    feitos = {}
    for n, i, x, y, w, h, claro in [a for a in apaga if a[0] == nome]: feitos[(i, int(x), int(y))] = (w, h, claro)
    for (i, x, y), (w, h, claro) in feitos.items():
        a, b, c, d = max(0, x - 6), max(0, y - 6), min(W, x + w + 6), min(H, y + h + 6)
        if c - a < 8: continue
        z = q[i][b:d, a:c].astype(np.float32); m = np.zeros(z.shape[:2], np.float32); m[5:-5, 5:-5] = 1; liso = cv2.GaussianBlur(z, (0, 0), 17, sigmaY=5)
        if claro: m *= cv2.dilate((cv2.cvtColor(z.astype(np.uint8), cv2.COLOR_BGR2GRAY) > 105).astype(np.float32), np.ones((9, 9))); k = m[..., None] + 1e-3; liso = cv2.GaussianBlur(z * k, (0, 0), 14) / (cv2.GaussianBlur(k, (0, 0), 14)[..., None] + 1e-4)
        m = cv2.GaussianBlur(m, (0, 0), 1.6)[..., None]; q[i][b:d, a:c] = (z * (1 - m) + liso * m).clip(0, 255).astype(np.uint8)
    return q
apaga = []
def cor(x, exp, con, semente):
    """a mesma família da garagem: preto profundo, sombra grafite, luz quente, canto escurecido e grão"""
    h, w = x.shape[:2]; y = np.power(x.astype(np.float32) / 255, 2.2) * exp; l = y @ np.array([.0722, .7152, .2126], np.float32); y = l[..., None] + (y - l[..., None]) * .88
    s = np.power(np.maximum(y, 0), 1 / 2.2); s = np.where(s < .42, .42 * np.power(np.maximum(s, 0) / .42, con), 1 - .58 * np.power(np.clip((1 - s) / .58, 0, 1), 1 / (1 + (con - 1) * .35))); k = s.mean(-1, keepdims=True); s = s + (1 - k) ** 3 * k * np.array([.045, .0, -.03], np.float32) + k * k * np.array([-.022, .0, .018], np.float32)
    yy, xx = np.mgrid[0:h, 0:w].astype(np.float32); d = np.hypot((xx / w - .5) * .85, yy / h - .5); s *= (1 - .40 * np.clip(d - .22, 0, 1) ** 1.5 * 2)[..., None]
    g = cv2.GaussianBlur(np.random.default_rng(semente).normal(0, 1, (h, w)).astype(np.float32), (0, 0), .9) * .011; return ((s + g[..., None] * (1 - .6 * s)).clip(0, 1) * 255 + .5).astype(np.uint8)
def corta(x, z, cx, cy):
    h, w = x.shape[:2]
    if z <= 1.001: return x
    a, b = w / z, h / z; x0, y0 = np.clip(cx * w - a / 2, 0, w - a), np.clip(cy * h - b / 2, 0, h - b); r = cv2.warpAffine(x, np.float32([[z, 0, -x0 * z], [0, z, -y0 * z]]), (w, h), flags=cv2.INTER_LANCZOS4, borderMode=cv2.BORDER_REPLICATE)
    return cv2.addWeighted(r, 1 + .35 * (z - 1), cv2.GaussianBlur(r, (0, 0), 1.6), -.35 * (z - 1), 0)
if __name__ == "__main__":
    pos = [a for a in sys.argv[1:] if not a.startswith("--") and "/" not in a[1:4] or a.startswith("/")]; modelo, saida, nomes = pos[0], pos[1], pos[2:] or list(CLIPES)
    parte, partes = next(((int(a), int(b)) for a, b in [v.split("/") for k, v in zip(sys.argv, sys.argv[1:]) if k == "--parte"]), (0, 1)); prova = "--prova" in sys.argv
    import onnxruntime as ort
    op = ort.SessionOptions(); op.intra_op_num_threads = 2; rede = ort.InferenceSession(modelo, op, providers=["CPUExecutionProvider"]); ent = rede.get_inputs()[0].name
    T = lambda x: cv2.copyMakeBorder(x, 0, 0, 0, 8, cv2.BORDER_REPLICATE)[..., ::-1].transpose(2, 0, 1)[None].astype(np.float32) / 255
    for nome in nomes:
        arq, ini, vel, dur, z, cx, cy, exp, con = CLIPES[nome]; q = abre(arq); n = round(dur * FPS); os.makedirs(f"{saida}/{nome}", exist_ok=True)
        for i in (range(0, n, 20) if prova else range(parte, n, partes)):
            o = f"{saida}/{nome}/{i:04d}.jpg"
            if os.path.exists(o): continue
            t = min((ini + i / FPS * vel) * 24, len(q) - 1.001); a = int(t); f = round(t - a, 3)
            x = q[a] if f < .03 or prova else q[a + 1] if f > .97 else (rede.run(None, {ent: np.concatenate([T(q[a]), T(q[a + 1]), np.full((1, 1, 1920, 1088), f, np.float32)], 1)})[0][0].transpose(1, 2, 0)[:1920, :1080, ::-1].clip(0, 1) * 255).round().astype(np.uint8)
            cv2.imwrite(o + ".tmp.jpg", cor(corta(x, z, cx, cy), exp, con, i + 1000 * len(nome)), [cv2.IMWRITE_JPEG_QUALITY, 95, cv2.IMWRITE_JPEG_SAMPLING_FACTOR, cv2.IMWRITE_JPEG_SAMPLING_FACTOR_444]); os.replace(o + ".tmp.jpg", o)
        print(nome, n, flush=True)
