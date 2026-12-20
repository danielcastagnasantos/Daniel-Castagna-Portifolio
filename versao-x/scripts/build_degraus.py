"""
Versão X — "Degraus": roteiro de animação (fonte única de tempo).

Gera src/vira/degraus/story.json, lido pela composição Remotion e pelo mix de áudio.
Mundo em px: x para a direita, y para baixo; y = 0 é a borda onde a multidão fica
(à esquerda do buraco); o fundo do buraco fica em y = FLOOR.

História (32 s, sem narração):
  0–3      a multidão joga "DESISTE" no buraco; a câmera acompanha a placa até o fundo
  3–7      "FRACASSADO" acerta o personagem; ele cai, levanta e sobe nas placas
  7–8,6    close na multidão segurando mais placas
  8,6–12,8 chuva de placas soterra o personagem; só a mão aparece
  12,8–14,2 a multidão comemora
  14,2–17  luz dourada vaza entre as placas e explode: a pilha vira escada
  17–24    cada placa jogada vira degrau (zigue-zague entre as duas colunas)
  24–27    últimos saltos e mortal até acima da multidão
  27–29    a multidão recua
  29–32    herói no topo: "TUDO O QUE JOGARAM EM MIM / VIROU DEGRAU."

Uso: python3 scripts/build_degraus.py
"""
import json
import math
import os
import random

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, "src", "vira", "degraus", "story.json")
rnd = random.Random(7)

G = 2000.0            # gravidade (px/s²) — mesma da composição
FLOOR = 1060
ROWH = 80
SIGN_H = 76
PIT_L, PIT_R = 420, 900
COL = {"A": 545, "B": 785}
CROWD_X = [-200, -110, -20, 70, 160, 250, 335]
HAND_Y = -185         # altura aproximada das mãos da multidão ao soltar a placa


def row_top(r: int) -> int:
    return FLOOR - (r + 1) * ROWH


def row_c(r: int) -> float:
    return FLOOR - r * ROWH - ROWH / 2


def sign_w(text: str) -> int:
    return int(min(236, 52 + len(text) * 20))


def xpath(x0, x1, u):
    """deslocamento horizontal com 'arrasto do ar' (rápido no começo) — igual ao TSX"""
    return x0 + (x1 - x0) * (1 - (1 - u) ** 2.5)


def clears(x0, y0, x1, y1, T, w):
    vy = (y1 - y0 - 0.5 * G * T * T) / T
    for k in range(1, 200):
        u = k / 200
        x = xpath(x0, x1, u)
        t = u * T
        y = y0 + vy * t + 0.5 * G * t * t
        if abs(x - PIT_L) < w * 0.3 and y + SIGN_H / 2 > -10:
            return False
    return True


def flight_time(x0, y0, x1, y1, w, base):
    T = base
    while not clears(x0, y0, x1, y1, T, w) and T < 1.45:
        T += 0.02
    return round(T, 3)


signs = []
busy = {i: [] for i in range(len(CROWD_X))}


def free(i, a, b):
    return all(b < s or a > e for s, e in busy[i])


def pick_thrower(a, b, prefer=None):
    order = list(range(len(CROWD_X)))
    rnd.shuffle(order)
    if prefer is not None:
        order = [prefer] + [o for o in order if o != prefer]
    for i in order:
        if free(i, a, b):
            return i
    raise RuntimeError(f"sem arremessador livre entre {a} e {b}")


def add(text, land, rest, base_T=1.0, thrower=None, hold=None, via=None, neat=None, organize=None,
        front=False, gold_at=None, prefer=None):
    w = sign_w(text)
    tx = rest["x"]
    if via:
        T1 = flight_time(CROWD_X[thrower] + 22, HAND_Y, via["x"], via["y"], w, base_T)
        T = T1 + (land - via["t"])
        release = via["t"] - T1
    else:
        guess = CROWD_X[thrower if thrower is not None else 3] + 22
        T = flight_time(guess, HAND_Y, tx, rest["y"], w, base_T)
        release = land - T
        if thrower is None:
            # confere a trajetória para o arremessador escolhido
            for _ in range(3):
                thrower = pick_thrower(release - 1.0, release + 0.8, prefer)
                T = flight_time(CROWD_X[thrower] + 22, HAND_Y, tx, rest["y"], w, base_T)
                release = land - T
                if free(thrower, release - 1.0, release + 0.8):
                    break
    hold_t = hold if hold is not None else release - 0.9
    busy[thrower].append((max(hold_t, -5) - 0.1, release + 0.8))
    s = {
        "id": len(signs),
        "text": text,
        "w": w,
        "thrower": thrower,
        "hold": round(hold_t, 3),
        "release": round(release, 3),
        "land": round(land, 3),
        "rest": rest,
        "neat": neat or rest,
        "organize": organize,
        "front": front,
        "goldAt": round(gold_at if gold_at is not None else land + 0.05, 3),
        "spin": rnd.choice([-1, 1]) * rnd.choice([1, 1, 2]),
    }
    if via:
        s["via"] = via
    signs.append(s)
    return s


def slot(x, row, rot=0.0):
    return {"x": round(x, 1), "y": row_c(row), "rot": round(rot, 2)}


# ---------------------------------------------------------------- B: primeiras placas
add("DESISTE", 2.15, slot(COL["A"], 0, -2), base_T=1.35, thrower=6, hold=-1, gold_at=6.9)
add("FRACASSADO", 4.05, slot(COL["A"] + 4, 1, 3), base_T=0.6, thrower=5, gold_at=6.9,
    via={"t": 3.55, "x": 765, "y": FLOOR - 166})

# ---------------------------------------------------------------- D: chuva que soterra
BURST = 16.4
rain = [
    ("FRACO", 1, 8.75, "B", 0),
    ("TARDE DEMAIS", 3, 8.9, "B", 1),
    ("NINGUÉM", 5, 9.05, "A", 2),
    ("PREGUIÇOSO", 6, 9.5, "B", 2),
    ("FRACASSO", 2, 9.85, "A", 3),
    ("MALUCO", 4, 10.2, "B", 3),
    ("NÃO CONSEGUE", 0, 10.55, "A", 4),
    ("PERDEDOR", 3, 10.95, "B", 4),
]
for text, thr, rel, col, row in rain:
    neat = slot(COL[col] + rnd.uniform(-8, 8), row, rnd.uniform(-2.5, 2.5))
    chaos = {
        "x": round(neat["x"] + rnd.uniform(-45, 45) + (-25 if col == "B" else 15), 1),
        "y": round(neat["y"] + rnd.uniform(8, 36) + (18 if row >= 3 else 0), 1),
        "rot": round(rnd.uniform(-26, 26), 1),
    }
    hold = 7.0 if text in ("FRACO", "TARDE DEMAIS", "NINGUÉM") else None
    add(text, rel + 1.05, chaos, base_T=1.0, thrower=thr, hold=hold, neat=neat, organize=BURST,
        front=(col == "A" or row >= 3), gold_at=BURST)

# ---------------------------------------------------------------- G: cada placa vira degrau
climb_words = [("LENTO", "VELHO DEMAIS"), ("NUNCA", "INÚTIL"), ("FALIDO", "SONHADOR"),
               ("PRA QUÊ?", "MEDÍOCRE"), ("ESQUECE", "NOVO DEMAIS")]
ROW_LAND = [17.55, 18.85, 20.15, 21.45, 22.75]
TARGET = ["B", "A", "B", "A", "B"]
for i, ((w_t, w_o), tl, tc) in enumerate(zip(climb_words, ROW_LAND, TARGET)):
    row = 5 + i
    oc = "A" if tc == "B" else "B"
    add(w_t, tl, slot(COL[tc] + rnd.uniform(-6, 6), row, rnd.uniform(-2.5, 2.5)), base_T=0.95)
    add(w_o, tl + 0.95, slot(COL[oc] + rnd.uniform(-6, 6), row, rnd.uniform(-2.5, 2.5)), base_T=0.95)

# ---------------------------------------------------------------- H: saltos finais (zigue-zague)
FINAL = [("SEM CHANCE", 610, 10, 23.95), ("PIADA", 720, 11, 24.65), ("SENTA AÍ", 590, 12, 25.35),
         ("IMPOSSÍVEL", 725, 13, 26.0)]
for w, x, row, tl in FINAL:
    add(w, tl, slot(x, row, rnd.uniform(-2, 2)), base_T=0.75)

# ---------------------------------------------------------------- herói
H = []


def key(t, pose, x, ground, face, **kw):
    H.append({"t": round(t, 3), "pose": pose, "x": round(x, 1), "g": ground, "face": face, **kw})


key(0.0, "stand", 760, FLOOR, -1)
key(1.5, "lookUp", 760, FLOOR, -1)
key(2.06, "lookUp", 760, FLOOR, -1)
key(2.2, "flinch", 772, FLOOR, -1, ease="out")
key(2.8, "stand", 768, FLOOR, -1)
key(3.25, "lookUp", 765, FLOOR, -1)
key(3.52, "lookUp", 765, FLOOR, -1)
key(3.66, "hitBack", 792, FLOOR, -1, ease="out")
key(3.95, "kneel", 806, FLOOR, -1, ease="out")
key(4.85, "kneel", 806, FLOOR, -1)
key(5.25, "crouch", 800, FLOOR, -1)
key(5.6, "stand", 795, FLOOR, -1)
key(6.15, "stand", 705, FLOOR, -1, walk=True)
key(6.32, "crouch", 700, FLOOR, -1)
key(6.42, "crouch", 700, FLOOR, -1)
key(6.8, "air", 612, row_top(1), -1, jump=70)
key(6.92, "crouch", 612, row_top(1), -1, ease="out")
key(7.25, "stand", 612, row_top(1), 1)
# soterramento
key(8.85, "stand", 612, row_top(1), 1)
key(9.05, "lookUp", 612, row_top(1), 1)
key(9.3, "cover", 614, row_top(1), 1, ease="out")
key(11.6, "cover", 614, row_top(1), 1)
key(11.95, "reach", 614, row_top(1), 1)
key(12.8, "reach", 614, row_top(1), 1)
key(13.2, "cover", 614, row_top(1), 1)
key(16.38, "cover", 614, row_top(1), 1)
# explosão: a pilha vira escada e ele surge em cima
key(16.4, "crouch", 640, row_top(4), 1)
key(16.8, "rise", 640, row_top(4), 1, ease="out")
key(17.3, "stand", 640, row_top(4), 1)
x = 640
for i, (tl, tc) in enumerate(zip(ROW_LAND, TARGET)):
    row = 5 + i
    nx = [s for s in signs if s["land"] == tl][0]["rest"]["x"]
    face = 1 if nx > x else -1
    key(tl + 0.1, "lookUp", x, row_top(row - 1), face)
    key(tl + 0.42, "crouch", x, row_top(row - 1), face)
    key(tl + 0.82, "air", nx, row_top(row), face, jump=70)
    key(tl + 0.94, "crouch", nx, row_top(row), face, ease="out")
    key(tl + 1.15, "stand", nx, row_top(row), face)
    x = nx
for i, (w, nx, row, tl) in enumerate(FINAL):
    face = 1 if nx > x else -1
    if i < 3:
        key(tl + 0.02, "crouch", x, row_top(row - 1), face)
        key(tl + 0.40, "air", nx, row_top(row), face, jump=95)
        key(tl + 0.50, "crouch", nx, row_top(row), face, ease="out")
    else:
        key(tl + 0.06, "crouch", x, row_top(row - 1), face)
        key(tl + 0.2, "crouch", x, row_top(row - 1), face)
        key(tl + 0.78, "air", nx, row_top(row), face, jump=220, spin=-360 * face)
        key(tl + 0.92, "crouch", nx, row_top(row), face, ease="out")
        key(tl + 1.25, "crouch", nx, row_top(row), face)
        key(tl + 1.6, "rise", nx, row_top(row), -1)
        key(tl + 2.0, "stand", nx, row_top(row), -1)
    x = nx
LANDING = round(FINAL[-1][3] + 0.78, 3)
TOP = (x, row_top(13))
key(29.4, "proud", x, TOP[1], -1)
key(30.3, "proud", x, TOP[1], -1)
key(30.7, "victory", x, TOP[1], -1, ease="out")
key(32.0, "victory", x, TOP[1], -1)
H.sort(key=lambda k: k["t"])

# ---------------------------------------------------------------- multidão
crowd = []
for i in range(len(CROWD_X)):
    first = "holdUp" if any(s["thrower"] == i and s["hold"] < 0 for s in signs) else "cStand"
    crowd.append([{"t": 0.0, "pose": first}])


def ck(i, t, pose, **kw):
    crowd[i].append({"t": round(t, 3), "pose": pose, **kw})


for s in signs:
    i = s["thrower"]
    if s["hold"] >= 0:
        ck(i, s["hold"], "cStand")
        ck(i, s["hold"] + 0.32, "holdUp")
    ck(i, s["release"] - 0.3, "windup")
    ck(i, s["release"], "release", ease="out")
    ck(i, s["release"] + 0.28, "release")
    ck(i, s["release"] + 0.75, "cStand")
for i in (0, 2, 4, 6):
    ck(i, 7.05, "laugh")
    ck(i, 8.5, "laugh")
    ck(i, 8.8, "cStand")
for i in range(7):
    ck(i, 12.7 + 0.04 * i, "cStand")
    ck(i, 12.92 + 0.04 * i, "cheer")
    ck(i, 14.3, "cheer")
    ck(i, 14.65, "point")
    ck(i, 15.2, "cStand")
    ck(i, LANDING - 0.1 + 0.03 * i, "cStand")
    ck(i, LANDING + 0.25 + 0.03 * i, "recoil", ease="out", dx=-30 - 6 * (6 - i))
    ck(i, 29.0, "recoil", dx=-36 - 6 * (6 - i))
for c in crowd:
    c.sort(key=lambda k: k["t"])
    # remove chaves fora de ordem que conflitam com segurar placa (mantém a última no mesmo instante)

# ---------------------------------------------------------------- câmera
s0 = signs[0]


def sign_pos(s, t):
    x0, y0 = CROWD_X[s["thrower"]] + 22, HAND_Y
    T = s["land"] - s["release"]
    u = min(1, max(0, (t - s["release"]) / T))
    vy = (s["rest"]["y"] - y0 - 0.5 * G * T * T) / T
    tt = u * T
    return xpath(x0, s["rest"]["x"], u), y0 + vy * tt + 0.5 * G * tt * tt


CAM = [{"t": 0.0, "x": 215, "y": -110, "z": 2.1, "cut": True}, {"t": 0.6, "x": 235, "y": -120, "z": 2.1}]
for t in (1.15, 1.45, 1.75):
    sx, sy = sign_pos(s0, t)
    CAM.append({"t": t, "x": round(sx * 0.75 + 640 * 0.25, 1), "y": round(sy + 60, 1), "z": 1.65})
CAM += [
    {"t": 2.2, "x": 650, "y": 930, "z": 1.75},
    {"t": 3.0, "x": 690, "y": 930, "z": 1.85},
    {"t": 5.8, "x": 720, "y": 915, "z": 1.95},
    {"t": 6.95, "x": 650, "y": 875, "z": 1.9},
    {"t": 7.0, "x": 70, "y": -150, "z": 2.1, "cut": True},
    {"t": 8.6, "x": 100, "y": -145, "z": 2.3},
    {"t": 8.6, "x": 500, "y": 430, "z": 0.95, "cut": True, "r": -1.5},
    {"t": 10.6, "x": 570, "y": 650, "z": 1.15, "r": 0},
    {"t": 12.75, "x": 635, "y": 800, "z": 1.7},
    {"t": 12.8, "x": 70, "y": -140, "z": 1.75, "cut": True},
    {"t": 14.2, "x": 90, "y": -150, "z": 1.9},
    {"t": 14.2, "x": 650, "y": 810, "z": 1.8, "cut": True},
    {"t": 16.35, "x": 648, "y": 785, "z": 2.05, "r": 1.5},
    {"t": 16.4, "x": 648, "y": 785, "z": 2.05, "r": 1.5},
    {"t": 17.4, "x": 660, "y": 590, "z": 1.4, "r": 0},
]
for i, tl in enumerate(ROW_LAND):
    CAM.append({"t": round(tl + 1.15, 3), "x": 665, "y": row_top(5 + i) - 60, "z": round(1.38 - 0.02 * i, 3)})
CAM += [
    {"t": 24.7, "x": 660, "y": -20, "z": 1.25},
    {"t": 26.0, "x": 665, "y": -100, "z": 1.2},
    {"t": 26.95, "x": 690, "y": -150, "z": 1.32},
    {"t": 27.0, "x": 60, "y": -130, "z": 1.9, "cut": True},
    {"t": 29.0, "x": 90, "y": -135, "z": 2.0},
    {"t": 29.0, "x": TOP[0] - 10, "y": TOP[1] - 40, "z": 1.7, "cut": True},
    {"t": 32.0, "x": TOP[0] - 10, "y": TOP[1] - 50, "z": 1.85},
]
SHAKE = [{"t": 2.15, "a": 9, "d": 0.3}, {"t": 3.55, "a": 14, "d": 0.32}, {"t": 4.05, "a": 5, "d": 0.2}]
SHAKE += [{"t": s["land"], "a": 6, "d": 0.22} for s in signs if s["organize"]]
SHAKE += [{"t": BURST, "a": 28, "d": 0.75}, {"t": LANDING, "a": 20, "d": 0.5}]
SHAKE += [{"t": s["land"], "a": 3, "d": 0.16} for s in signs if s["land"] > 17]

story = {
    "fps": 60,
    "width": 1080,
    "height": 1920,
    "duration": 32.0,
    "g": G,
    "world": {"floor": FLOOR, "rowH": ROWH, "signH": SIGN_H, "pitL": PIT_L, "pitR": PIT_R, "crowdX": CROWD_X},
    "marks": {
        "burst": BURST,
        "raysStart": 14.35,
        "landing": LANDING,
        "text1": 29.45,
        "text2": 30.3,
        "logo": 30.95,
        "end": 32.0,
        "cuts": [7.0, 8.6, 12.8, 14.2, 27.0, 29.0],
        "reach": [11.95, 12.8],
    },
    "signs": signs,
    "hero": H,
    "crowd": crowd,
    "camera": CAM,
    "shake": SHAKE,
    "audio": "vira/audio/VERSAOX_DEGRAUS_MIX.wav",
}
os.makedirs(os.path.dirname(OUT), exist_ok=True)
json.dump(story, open(OUT, "w", encoding="utf-8"), ensure_ascii=False, indent=1)
print("ok", len(signs), "placas", len(H), "chaves do herói; pouso final", LANDING)
for s in signs:
    print(f"  {s['text']:<14} arr {s['thrower']} hold {s['hold']:6.2f} rel {s['release']:6.2f} land {s['land']:6.2f}")
