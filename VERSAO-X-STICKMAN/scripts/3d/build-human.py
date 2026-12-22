# Converte a malha base do MakeHuman (CC0) em personagens leves para o three.js.
# Uso: python3 build-human.py <pasta makehuman/data> <pasta saida>
# Saída: <nome>.json (ossos, partes) + <nome>.bin (posições, pesos, índices)
import json, os, sys
import numpy as np

DATA, OUT = sys.argv[1], sys.argv[2]
verts, faces, groups, g = [], [], [], None
for ln in open(f"{DATA}/3dobjs/base.obj"):
    if ln.startswith("v "): verts.append([float(x) for x in ln.split()[1:4]])
    elif ln.startswith("g "): g = ln[2:].strip()
    elif ln.startswith("f "): faces.append([int(p.split("/")[0]) - 1 for p in ln.split()[1:]]); groups.append(g)
BASE = np.array(verts)
groups = np.array(groups)

def target(name):
    d = np.zeros_like(BASE)
    for ln in open(f"{DATA}/targets/{name}.target"):
        if ln.startswith("#") or not ln.strip(): continue
        p = ln.split(); d[int(p[0])] = [float(x) for x in p[1:4]]
    return d

skel = json.load(open(f"{DATA}/rigs/default.mhskel"))
W = json.load(open(f"{DATA}/rigs/default_weights.mhw"))["weights"]

# esqueleto reduzido: osso → (pai, junta inicial, junta final)
B = {
 "root": (None, "root", 0), "spine1": ("root", "spine05", 0), "spine2": ("spine1", "spine03", 0), "chest": ("spine2", "spine01", 0),
 "neck": ("chest", "neck01", 0), "head": ("neck", "head", 0),
}
for s in "LR":
    B[f"clav{s}"] = ("chest", f"clavicle.{s}", 0)
    B[f"uarm{s}"] = (f"clav{s}", f"upperarm01.{s}", 0)
    B[f"farm{s}"] = (f"uarm{s}", f"lowerarm01.{s}", 0)
    B[f"hand{s}"] = (f"farm{s}", f"wrist.{s}", 0)
    for f in range(1, 6):
        for k in range(1, 4):
            B[f"f{f}{k}{s}"] = (f"hand{s}" if k == 1 else f"f{f}{k-1}{s}", f"finger{f}-{k}.{s}", 0)
    B[f"thigh{s}"] = ("root", f"upperleg01.{s}", 0)
    B[f"shin{s}"] = (f"thigh{s}", f"lowerleg01.{s}", 0)
    B[f"foot{s}"] = (f"shin{s}", f"foot.{s}", 0)
    B[f"toe{s}"] = (f"foot{s}", f"toe2-1.{s}", 0)
NAMES = list(B)
IDX = {n: i for i, n in enumerate(NAMES)}

def reduced(bone):
    """osso do MakeHuman → osso reduzido (sobe na hierarquia até achar)."""
    direct = {v[1]: k for k, v in B.items()}
    alias = {"spine04": "spine1", "spine02": "spine2", "neck02": "neck", "neck03": "neck"}
    b = bone
    while b:
        if b in direct: return direct[b]
        if b in alias: return alias[b]
        if b.startswith("toe"): return "toe" + b[-1]
        b = skel["bones"][b]["parent"]
    return "root"

wm = np.zeros((len(BASE), len(NAMES)))
for bone, lst in W.items():
    i = IDX[reduced(bone)]
    for vi, w in lst: wm[vi, i] += w
wm[wm.sum(1) == 0, IDX["root"]] = 1
wm /= wm.sum(1, keepdims=True)
dom = wm.argmax(1)

def tri(fs): return np.array([t for f in fs for t in ([[f[0], f[1], f[2]], [f[0], f[2], f[3]]] if len(f) == 4 else [f])], dtype=np.int64)
def normals(P, T):
    n = np.zeros_like(P); fn = np.cross(P[T[:, 1]] - P[T[:, 0]], P[T[:, 2]] - P[T[:, 0]])
    for k in range(3): np.add.at(n, T[:, k], fn)
    return n / np.maximum(np.linalg.norm(n, axis=1, keepdims=True), 1e-9)
def smooth(P, T, it, lam=0.5):
    e = np.unique(np.sort(np.vstack([T[:, [0, 1]], T[:, [1, 2]], T[:, [2, 0]]]), axis=1), axis=0)
    c = np.zeros(len(P)); np.add.at(c, e[:, 0], 1); np.add.at(c, e[:, 1], 1)
    P = P.copy()
    for _ in range(it):
        s = np.zeros_like(P); np.add.at(s, e[:, 0], P[e[:, 1]]); np.add.at(s, e[:, 1], P[e[:, 0]])
        m = c > 0; P[m] += lam * (s[m] / c[m, None] - P[m])
    return P

fsel = lambda name: [f for f, gg in zip(faces, groups) if gg == name]
BODY, TIGHTS, SKIRT, HAIR = (fsel(n) for n in ["body", "helper-tights", "helper-skirt", "helper-hair"])
EYES = fsel("helper-l-eye") + fsel("helper-r-eye")

def build(name, mix, parts):
    P = BASE + sum(w * target(t) for t, w in mix.items())
    joint = lambda j: P[skel["joints"][j]].mean(0)
    heads = np.array([joint(skel["bones"][B[n][1]]["head"]) for n in NAMES])
    ground = P[np.unique(np.concatenate([np.array(f) for f in BODY])), 1].min()
    off = np.array([0, -ground, 0]); S = 0.1  # dm → m
    out_v, out_w, out_t, meta = [], [], [], []
    base = 0
    plist = parts(P, heads)
    for pname, fs, inflate, it, kind, *hem in plist:
        if isinstance(fs, tuple):
            Q, T = fs; ww = np.zeros((len(Q), len(NAMES))); ww[:, IDX["head"]] = 1
            out_v.append((Q + off) * S); out_w.append(ww); out_t.append(T + base)
            meta.append({"name": pname, "kind": kind, "start": sum(len(t) for t in out_t[:-1]) * 3, "count": len(T) * 3}); base += len(Q); continue
        T = tri(fs)
        used, inv = np.unique(T, return_inverse=True); T = inv.reshape(-1, 3)
        Q = P[used]
        if it: Q = smooth(Q, T, it)
        if inflate is not None:
            a = inflate(Q) if callable(inflate) else inflate
            Q = Q + normals(Q, T) * (a if np.isscalar(a) else a[:, None])
        # barras retas: vértices de borda perto da altura da barra vão exatamente para ela
        if hem:
            e = np.sort(np.vstack([T[:, [0, 1]], T[:, [1, 2]], T[:, [2, 0]]]), axis=1)
            ue, c = np.unique(e, axis=0, return_counts=True); bd = np.unique(ue[c == 1])
            for y, tol in hem[0]:
                m = bd[np.abs(Q[bd, 1] - y) < tol]; Q[m, 1] = y
        out_v.append((Q + off) * S); out_w.append(wm[used]); out_t.append(T + base)
        meta.append({"name": pname, "kind": kind, "start": sum(len(t) for t in out_t[:-1]) * 3, "count": len(T) * 3})
        base += len(used)
    V = np.vstack(out_v).astype("<f4"); WW = np.vstack(out_w); T = np.vstack(out_t).astype("<u4")
    o = np.argsort(-WW, axis=1)[:, :4]; w4 = np.take_along_axis(WW, o, 1); w4 /= w4.sum(1, keepdims=True)
    with open(f"{OUT}/{name}.bin", "wb") as f:
        f.write(V.tobytes()); f.write(w4.astype("<f4").tobytes()); f.write(T.tobytes()); f.write(o.astype("<u1").tobytes())
    json.dump({"nv": len(V), "ni": T.size, "parts": meta,
               "bones": [{"n": n, "p": -1 if B[n][0] is None else IDX[B[n][0]], "h": [round(float(x), 5) for x in (heads[i] + off) * S]} for i, n in enumerate(NAMES)]},
              open(f"{OUT}/{name}.json", "w"))
    print(name, len(V), T.size // 3, "altura", round(float(V[:, 1].max()), 2), [m["name"] for m in meta])

def bones(*pre): return {i for i, n in enumerate(NAMES) if any(n.startswith(p) for p in pre)}
def pick(fs, ok): return [f for f in fs if all(ok[v] for v in f)]

def common(P, H):
    ank = H[IDX["footL"]][1]; hip = H[IDX["thighL"]][1]; sh = H[IDX["uarmL"]]; el = H[IDX["farmL"]]; hd = H[IDX["head"]]
    return ank, hip, sh, el, hd

def along_arm(P, H, s):
    a, b = H[IDX[f"uarm{s}"]], H[IDX[f"farm{s}"]]; d = b - a
    return ((P - a) @ d) / (d @ d)

def head_cap(P, H, hmin_front, inflate):
    """cabelo curto: calota do couro cabeludo"""
    hd = P[np.unique(np.concatenate([np.array(f) for f in BODY]))]
    top = hd[:, 1].max(); c = H[IDX["head"]]; zf = hd[hd[:, 1] > c[1]][:, 2].max(); zb = hd[hd[:, 1] > c[1]][:, 2].min()
    u = (P[:, 2] - zb) / (zf - zb)          # 0 nuca → 1 testa
    lim = top - (top - c[1]) * np.where(u > .78, hmin_front, np.where(u > .45, .62, 1.02))
    ok = (P[:, 1] > lim) & (dom == IDX["head"])
    ear = np.abs(P[:, 0]) > np.abs(hd[(hd[:, 1] > c[1] + .55 * (top - c[1]))][:, 0]).max() * 1.02
    return pick(BODY, ok & ~ear)

def bare(ok_hidden):
    """pele sem as faces escondidas pela roupa"""
    return [f for f in BODY if not all(ok_hidden[v] for v in f)]

def hair(P, H, kind):
    """casca de cabelo gerada em torno do crânio: raio do crânio na direção + espessura"""
    vb = np.unique(np.concatenate([np.array(f) for f in BODY])); vb = vb[dom[vb] == IDX["head"]]
    hd = P[vb]; jy = H[IDX["head"]][1]; top = hd[:, 1].max(); hh = top - jy
    c = np.array([0, jy + .52 * hh, 0]); up = hd[hd[:, 1] > c[1]]; c[2] = (up[:, 2].max() + up[:, 2].min()) / 2
    d = hd - c; keep = ~((np.abs(hd[:, 0]) > np.abs(up[:, 0]).max() * .97) & (hd[:, 1] < c[1] + .1 * hh)); d = d[keep]
    L = np.linalg.norm(d, axis=1); d = d / L[:, None]
    nu, nv = 96, 72; ph = np.linspace(0, 2 * np.pi, nu, endpoint=False); el = np.linspace(-1.15, np.pi / 2, nv)
    G = np.array([[np.sin(a) * np.cos(e), np.sin(e), np.cos(a) * np.cos(e)] for e in el for a in ph])
    w = np.exp((G @ d.T - 1) * 90); R = (w @ L) / w.sum(1)
    az = np.abs((np.tile(ph, nv) + np.pi) % (2 * np.pi) - np.pi); E = np.repeat(el, nu)   # az 0 = testa
    if kind == "curto":
        lim = np.interp(az, [0, .75, 1.05, 1.35, 1.75, 2.1, np.pi], [.62, .60, .42, .12, .02, -.42, -.52]); th = np.interp(E, [-.6, .3, 1.2], [.06, .15, .26])
    else:
        lim = np.interp(az, [0, .5, .85, 1.05, np.pi], [.66, .56, .18, -.80, -.86]); th = np.interp(E, [-1, -.3, .4, 1.3], [.30, .30, .26, .26])
        eq = R[(np.abs(E) < .1)].mean(); low = E < 0; R = np.where(low, np.maximum(R, eq * .98 / np.maximum(np.cos(E), .62)), R)
    # borda suave: a grade é comprimida até a linha do cabelo
    E2 = lim + (E - el[0]) / (np.pi / 2 - el[0]) * (np.pi / 2 - lim); a = np.tile(ph, nv)
    G2 = np.stack([np.sin(a) * np.cos(E2), np.sin(E2), np.cos(a) * np.cos(E2)], 1)
    w = np.exp((G2 @ G.T - 1) * 400); R2 = (w @ R) / w.sum(1); th2 = np.interp(E2, np.sort(E), th[np.argsort(E)])
    edge = np.clip((E2 - lim) / .16, 0, 1) ** .5
    V = c + G2 * (R2 + th2 * (.15 + .85 * edge))[:, None]
    T = [t for v in range(nv - 1) for k in range(nu) for t in ([v * nu + k, v * nu + (k + 1) % nu, (v + 1) * nu + k], [v * nu + (k + 1) % nu, (v + 1) * nu + (k + 1) % nu, (v + 1) * nu + k])]
    return V, np.array(T)

def male(shirt=True, sleeves=.62):
    def parts(P, H):
        ank, hip, *_ = common(P, H)
        arm = np.maximum(np.where(P[:, 0] > 0, along_arm(P, H, "L"), -9), np.where(P[:, 0] <= 0, along_arm(P, H, "R"), -9))
        torso = np.isin(dom, list(bones("root", "spine", "chest", "clav", "thigh", "neck"))) & (P[:, 1] > hip - .35) & (P[:, 1] < H[IDX["neck"]][1] + .1)
        ua = np.isin(dom, list(bones("uarm"))) & (arm < sleeves)
        legs = (P[:, 1] < hip + (1.5 if shirt else .75)) & (P[:, 1] > ank - .15) & np.isin(dom, list(bones("root", "spine1", "thigh", "shin", "foot")))
        feet = np.isin(dom, list(bones("foot", "toe"))) & (P[:, 1] < ank + .5)
        hid = (np.isin(dom, list(bones("root", "thigh", "shin"))) & (P[:, 1] < hip + .45) & (P[:, 1] > ank + .9)) | np.isin(dom, list(bones("foot", "toe"))) & (P[:, 1] < ank - .1)
        if shirt: hid |= (np.isin(dom, list(bones("root", "spine", "chest", "clav"))) & (P[:, 1] < H[IDX["neck"]][1] - .35)) | (np.isin(dom, list(bones("uarm"))) & (arm < sleeves - .2))
        r = [("pele", bare(hid), None, 0, "skin"), ("olhos", EYES, None, 0, "eye"),
             ("calca", pick(TIGHTS, legs), (lambda Q: np.where(Q[:, 1] > hip + .5, -.22, .2)) if shirt else .2, 8, "pants", [(hip + (1.4 if shirt else .72), .3), (ank + .02, .4)]),
             ("tenis", pick(TIGHTS, feet) or pick(BODY, feet), .12, 14, "shoe"),
             ("cabelo", hair(P, H, "curto"), None, 0, "hair")]
        if shirt: r.append(("camisa", pick(TIGHTS, torso | ua), .24, 12, "shirt", [(hip - .3, .45)]))
        return r
    return parts

def mother():
    def parts(P, H):
        ank, hip, *_ = common(P, H)
        arm = np.maximum(np.where(P[:, 0] > 0, along_arm(P, H, "L"), -9), np.where(P[:, 0] <= 0, along_arm(P, H, "R"), -9))
        torso = np.isin(dom, list(bones("root", "spine", "chest", "clav", "thigh"))) & (P[:, 1] > hip - .1) & (P[:, 1] < H[IDX["neck"]][1])
        ua = np.isin(dom, list(bones("uarm"))) & (arm < .8)
        knee = H[IDX["shinL"]][1]
        feet = np.isin(dom, list(bones("foot", "toe"))) & (P[:, 1] < ank + .05)
        chin = H[IDX["neck"]][1] + .1
        hid = (np.isin(dom, list(bones("root", "spine", "chest", "clav"))) & (P[:, 1] < H[IDX["neck"]][1] - .5)) | (np.isin(dom, list(bones("thigh"))) & (P[:, 1] > knee + .6)) | (np.isin(dom, list(bones("uarm"))) & (arm < .55))
        return [("pele", bare(hid), None, 0, "skin"), ("olhos", EYES, None, 0, "eye"),
                ("saia", pick(SKIRT, (P[:, 1] > knee - 1.2) & (P[:, 1] < hip + .45)), .12, 1, "pants"),
                ("blusa", pick(TIGHTS, torso | ua), .34, 6, "shirt", [(hip + .1, .55)]),
                ("tenis", pick(TIGHTS, feet) or pick(BODY, feet), .1, 14, "shoe"),
                ("cabelo", hair(P, H, "chanel"), None, 0, "hair")]
    return parts

m = "macrodetails/"
mix3 = lambda sex, age: {f"{m}{e}-{sex}-{age}": w for e, w in [("african", .34), ("asian", .2), ("caucasian", .46)]}
HERO = {**mix3("male", "young"), f"{m}universal-male-young-averagemuscle-averageweight": .45, f"{m}universal-male-young-maxmuscle-averageweight": .55}
FIT = {**mix3("male", "young"), f"{m}universal-male-young-maxmuscle-averageweight": 1.0}
MOM = {**mix3("female", "young"), f"{m}universal-female-young-averagemuscle-averageweight": 1.0}
build("heroi", HERO, male())
build("atleta", FIT, male(shirt=False))
build("mae", MOM, mother())
