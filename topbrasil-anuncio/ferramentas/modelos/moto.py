"""Moto naked esportiva (Three Cylinder Naked Street Bike, por Jamie Hamel-Smith, CC-BY)."""
import sys
from lib import *

ORIG, SAIDA = sys.argv[1], sys.argv[2]; ESC = .00615
g, blob, pecas = carregar(f'{ORIG}/0897a975845647919728095d117a6255.glb')
GL = {m.name: m.pbrMetallicRoughness for m in g.materials}
EIXO = {'D': (48.0, -117.69), 'T': (49.7, 117.7)}
RODA_D = r'^front tire|^front rim|^valve stem_|^front rotor|^fromt rotor|^front  abs|^front abs ring|^front axle|^front spacer'
RODA_T = r'^rear tire|^rear wheel geometry|^valve stem\.001|^rear rotor|^rear abs (ring|sensor ring|bolts)|^rear sprocket|^sprocket|^rear axle|^rear wheel spacer'
FORA = r'link surface__0|^kickstand|^license plate|harness_'
# materiais que recebem direção de arte própria: (cor, rugosidade, metal, verniz, grupo)
MAT = {
    'Tires': ((.012, .012, .0125), .6, 0, PNEU_MALHA, 8), 'Wheels': ((.010, .010, .011), .22, 0, 1, 0), 'Black_Plastic': ((.012, .012, .013), .46, 0, .25, 0),
    'Black_Plastic_Shiny': ((.01, .01, .011), .2, 0, .8, 0), 'Black_Paint': ((.01, .01, .011), .28, 0, .8, 0), 'Flat_Black_Paint': ((.03, .03, .033), .34, .8, .2, 0), 'Black_Powder_Coating': ((.014, .014, .015), .48, 0, .2, 0),
    'Forks': ((.66, .33, .055), .24, 1, 0, 0), 'Anodized': ((.60, .28, .045), .2, 1, 0, 0), 'Shock_Coil': ((.62, .12, .01), .25, .1, 1, 0), 'Chain_Outer_Plates': ((.34, .25, .08), .25, 1, 0, 0),
    'Seat': ((.012, .012, .0125), .6, 0, 0, 0), 'Headlight_Casing': ((.008, .008, .009), .16, 0, 1, 0), 'Projector_Source': ((.55, .57, .6), .3, 0, 1, 2), 'SMD_LED': ((.6, .62, .65), .3, 0, 0, 1), 'SMD_LED_Center': ((.6, .62, .65), .3, 0, 0, 1),
    'Material.004': ((.12, .004, .002), .3, 0, 1, 4), 'Chrome': ((.62, .63, .65), .12, 1, 0, 0), 'Coolant_Bottle': ((.25, .27, .26), .5, 0, 0, 0), 'White_PCB': ((.05, .05, .052), .5, 0, 0, 0), 'Red_Plastic_Shiny': ((.3, .01, .005), .2, 0, 1, 0),
    'Milky_Plastic': ((.12, .12, .12), .4, 0, .4, 0), 'Brake_Fluid': ((.2, .1, .02), .3, 0, .5, 0),
}
base = []
for p in pecas:
    if re.search(FORA, p.nome) or p.mat == '-': continue
    if re.search(RODA_D, p.nome): p.grupo = 'roda_D'
    elif re.search(RODA_T, p.nome) and np.hypot(*(p.P[:, [1, 2]].mean(0) - np.array([EIXO['T'][0], EIXO['T'][1]]))) < 45: p.grupo = 'roda_T'   # o pinhão do motor fica no corpo
    pint = p.mat == 'Paint'
    if p.mat == 'Glass':
        if re.search('headlight glass', p.nome): p.grupo = 'lente'; v = ((.01,) * 3, .05, 0, 1, 0)
        elif re.search('tail light', p.nome): v = ((.05, .003, .002), .12, 0, 1, 0)
        elif re.search('Lenses|lenses', p.nome): v = ((.35, .36, .38), .08, 0, 1, 2 if 'projector' in p.nome else 1)
        else: v = ((.03, .012, .004), .15, 0, 1, 0)
    elif pint: v = ((.2, .2, .2), .4, 1, 1, 0)
    elif p.mat in MAT: v = MAT[p.mat]
    else:
        q = GL[p.mat]; v = (tuple(np.clip(np.array(q.baseColorFactor[:3], float), .004, .7) * .9), float(np.clip(q.roughnessFactor if q.roughnessFactor is not None else 1, .18, .8)), float(q.metallicFactor if q.metallicFactor is not None else 1), 0, 0)
    p.P = np.stack([-p.P[:, 2], p.P[:, 1], p.P[:, 0]], 1) * ESC; p.N = np.stack([-p.N[:, 2], p.N[:, 1], p.N[:, 0]], 1); p.mat = (v, pint, p.mat); base.append(compactar(p))
juntas = {}
for p in base: juntas.setdefault((p.grupo, p.mat, 'Paint' if p.mat[1] else ('pneu' if p.mat[0][4] == 8 else '')), []).append(p)
final = []
for (gr, mt, n), ps in juntas.items(): P, N, F, _ = juntar(ps); final.append(Peca(mt[2], mt, P, N, None, F, gr))
final = remover_ocultas(final)
tot = sum(len(p.F) for p in final); k = min(1, 250000 / tot); print('fator', round(k, 3))
for p in final: v, pint, _ = p.mat; simplificar(p, len(p.F) if pint else max(300, int(len(p.F) * k)), .0008); aplicar(p, *v, pintura=pint)
# nivela os dois pneus no piso
yb = {r: min(p.P[:, 1].min() for p in final if p.grupo == 'roda_' + r) for r in 'DT'}; xc = {r: -EIXO[r][1] * ESC for r in 'DT'}; ang = np.arctan2(yb['D'] - yb['T'], xc['D'] - xc['T']); ca, sa = np.cos(-ang), np.sin(-ang)
for p in final:
    for A in (p.P, p.N): x, y = A[:, 0].copy(), A[:, 1].copy(); A[:, 0], A[:, 1] = ca * x - sa * y, sa * x + ca * y
y0 = min(p.P[:, 1].min() for p in final if p.grupo.startswith('roda'))
for p in final: p.P[:, 1] -= y0
rodas = {r: medir_roda([p for p in final if p.grupo == 'roda_' + r and p.UV[1][0, 3] > .6]) for r in 'DT'}
finalizar('moto', final, rodas, SAIDA, aro='^Wheels')
