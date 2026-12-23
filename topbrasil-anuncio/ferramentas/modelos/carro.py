"""Sedã (Volvo S90 Recharge, por lazercar, CC-BY): sem emblemas, sem interior."""
import io, os, sys
from lib import *
from PIL import Image

ORIG, SAIDA = sys.argv[1], sys.argv[2]
t0 = time.time(); g, blob, pecas = carregar(f'{ORIG}/9462b07c10244fd4a28d86846dc9e3a9.glb')

FORA = [(r'Dashboard|DoorPanel|Rear Seats|Shell_Shell|Seat_|SeatBelts|SeatBelt|CenterConsole|Vents_|SteeringWheel|Stalks|CeilingConsole|Floor_|Pedal|RearShelf|Carpet|RearviewMirror|PlasticTrim|Knobs|SteeringColumn|Glovebox|Shifterknob|Speedo|InfoTainment|Plane\.049|Null|_null|Emblem|Lettering|Logo|FrontCamera|Exhaust System_null|GasBrake|Gas/Brake', 1)]
# regra: (peça ou material) -> (cor linear, rugosidade, metal, verniz, grupo de luz)
CINZA = (.42, .43, .45)
MAT = [
    (r'Glass Runninglight_GlassRunning', ((.55, .57, .6), .35, 0, 1, 1)),       # assinatura em T (DRL)
    (r'Emitters Headlight', ((.5, .52, .55), .12, 1, 0, 2)),                     # módulos do farol
    (r'Reflector Headlight|Reflector Highbeam', ((.55, .56, .58), .16, 1, 0, 3)),
    (r'Chrome trim Headlight|Reflector Runninglight', ((.35, .36, .38), .15, 1, 0, 0)),
    (r'Misc Headlight|Plastic bits|Shell Headlight', ((.012, .012, .014), .25, 0, 1, 0)),
    (r'Glass Turnsignal|Reflector Turnsignal', ((.05, .03, .02), .2, 0, 1, 0)),
    (r'MainReflectors Taillight|Reflector.*aillight|Diffuser.*aillight|Taillight glass|Lightbulb|Frame.*aillight|Reflector Cubes', None),
    (r'Foglight', ((.03, .03, .032), .3, 0, 0, 0)),
    (r'Car_Paint', ((.2, .2, .2), .4, 1, 1, 0)),
    (r'disc\.001', ((.24, .24, .25), .3, 1, 0, 0)),
    (r'chrome\.001|metal_rough|Metal_Rough', ((.3, .3, .31), .3, 1, 0, 0)),
    (r'caliper', ((.028, .028, .03), .35, .4, 1, 0)),
    (r'Black_Glossy|Black_Glass', ((.006, .006, .007), .08, 0, 1, 0)),
    (r'\bGlass\b|^Glass', ((.004, .0045, .005), .04, 0, 1, 0)),
    (r'Chrome', ((.34, .35, .37), .12, 1, 0, 0)),
    (r'tailpipes', ((.3, .3, .31), .2, 1, 0, 0)),
    (r'Metal_Turnsignal|turnsignal|heaxagon', ((.05, .05, .05), .3, 0, 0, 0)),
    (r'^Tire', ((.012, .012, .0125), .62, 0, PNEU_CARRO, 8)),
    (r'rubber|Tire', ((.012, .012, .0125), .62, 0, 0, 0)),
    (r'Plastic|Metal_Black_Rough', ((.012, .012, .013), .55, 0, 0, 0)),
]
LANTERNA = (r'MainReflectors Taillight|Reflector TrunkTaillight|Diffusers Taillight|Diffuser TrunkTaillight|Reflector 2|Reflector 3', ((.12, .004, .002), .25, 0, 1, 4))
RODA = re.compile(r'^(Rim|Tire|Brake Disc|Rim Bolts?|Wheelhub) (F|R)(L|R)', re.I)
ORC = [(r'^Rim F|^Rim R', 26000), (r'^Tire', 12000), (r'Brake Disc', 4000), (r'Caliper', 4000), (r'Wheelhub', 900), (r'^Rim Bolt', 900), (r'^Grille', 16000), (r'LowerGrille', 12000), (r'Emitters', 18000), (r'aillight', 2500), (r'WindsheildWiper', 1500), (r'Exhaust', 2500), (r'SunRoofFrame', 900), (r'Foglight', 900)]

rims = [np.asarray(Image.open(io.BytesIO(imagem(g, blob, i))).convert('RGB'), float) / 255 for i in (3, 4)]
base = []
for p in pecas:
    if casa(p.nome, FORA) or p.mat in ('null', 'null.002', 'Shell', 'crystal'): continue
    if re.search(r'Glass Headlight_Glass|Glass Runninglight_Glass headl|Taillight glass', p.nome): p.grupo = 'lente'
    else:
        m = RODA.match(p.nome)
        if m: p.grupo = 'roda_' + ('D' if m[2] == 'F' else 'T') + ('E' if m[3] == 'L' else 'D')
    # frente (+Z) -> +X; esquerda (+X) -> -Z
    p.P = np.stack([p.P[:, 2], p.P[:, 1], -p.P[:, 0]], 1); p.N = np.stack([p.N[:, 2], p.N[:, 1], -p.N[:, 0]], 1)
    base.append(compactar(p))
base = remover_ocultas(base)

final = []
for p in base:
    chave = f'{p.nome} | {p.mat}'
    alvo = casa(p.nome, ORC) or max(600, int(len(p.F) * .75))
    if p.grupo.endswith('E') and p.grupo.startswith('roda'): alvo = int(alvo * .35)
    simplificar(p, alvo, .0012 if 'Paint' not in p.mat else .0004)
    v = LANTERNA[1] if re.search(LANTERNA[0], p.nome) else casa(p.nome, MAT) or casa(p.mat, MAT)
    if re.search('aillight', p.nome) and not re.search(LANTERNA[0], p.nome): v = ((.02, .004, .004), .12, 0, 1, 0) if 'lass' in p.nome else ((.02, .02, .022), .3, .5, 0, 0)
    if v is None and not p.mat.startswith('Rims'): print('SEM MATERIAL', chave)
    if v is None: v = ((.02, .02, .02), .5, 0, 0, 0)
    cor, rug, met, ver, gr = v; n = len(p.P)
    C = np.tile(np.r_[np.sqrt(cor), 1. if p.mat == 'Car_Paint' else 0.], (n, 1)); M = np.tile([rug, met, ver, gr * 20 / 255], (n, 1))
    if p.mat.startswith('Rims'):
        uv = p.UV % 1; x = np.clip((uv[:, 0] * 1024).astype(int), 0, 1023); y = np.clip((uv[:, 1] * 1024).astype(int), 0, 1023); k = rims[0][y, x, 0]
        claro = k[:, None] > .35
        C[:, :3] = np.where(claro, np.sqrt([.56, .57, .59]), np.sqrt([.008, .008, .009])); M[:, 0] = np.where(claro[:, 0], .22, .1); M[:, 1] = claro[:, 0]; M[:, 2] = ~claro[:, 0]
    p.UV = (C, M); final.append(p)

y0 = min(p.P[:, 1].min() for p in final if 'Tire' in p.nome)
for p in final: p.P[:, 1] -= y0
print('malhas', len(final), 'faces', sum(len(p.F) for p in final), 'vertices', sum(len(p.P) for p in final), f'{time.time()-t0:.0f}s')

rodas = {}
for r in ('DD', 'DE', 'TD', 'TE'):
    rodas[r] = medir_roda([p for p in final if p.grupo == 'roda_' + r and 'Tire' in p.nome])
    # tampa lisa no lugar do emblema do cubo
    c = np.array(rodas[r]['centro']); lado = 1 if r[1] == 'D' else -1; R = np.concatenate([p.P for p in final if p.grupo == 'roda_' + r and p.mat.startswith('Rims')]); d = np.hypot(R[:, 0] - c[0], R[:, 1] - c[1])
    face = R[d < .035]; zf = (face[:, 2].max() if lado > 0 else face[:, 2].min()) if len(face) else c[2] + lado * .06
    aneis = []; seg = 40; perfis = [(0, .0022), (.012, .002), (.021, .0012), (.0245, -.0008), (.026, -.005)]
    P = []; N = []; F = []
    for i, (rr, h) in enumerate(perfis):
        for j in range(seg): a = 2 * np.pi * j / seg; P.append([c[0] + rr * np.cos(a), c[1] + rr * np.sin(a), zf + lado * h]); s = min(1, rr / .026) ** 4 * .9; N.append([s * np.cos(a), s * np.sin(a), lado * np.sqrt(1 - s * s)])
    for i in range(len(perfis) - 1):
        for j in range(seg): a, b2 = i * seg + j, i * seg + (j + 1) % seg; F += [[a, a + seg, b2 + seg], [a, b2 + seg, b2]] if lado > 0 else [[a, b2 + seg, a + seg], [a, b2, b2 + seg]]
    n = len(P); final.append(Peca('Tampa', 'Tampa', np.array(P), np.array(N), (np.tile([.09, .09, .095, 0], (n, 1)), np.tile([.12, 0, 1, 0], (n, 1))), np.array(F), 'roda_' + r))
finalizar('carro', final, rodas, SAIDA, aro='^Rim')
