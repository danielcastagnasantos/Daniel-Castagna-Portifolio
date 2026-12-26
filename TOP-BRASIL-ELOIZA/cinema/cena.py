"""Garagem da abertura em Blender Cycles (luz calculada fisicamente).

python cena.py CARRO.blend SAIDA --plano garagem --de 0 --ate 105 --passo 1 --amostras 48 --escala 1
Gera EXR linear; o brilho das lentes, a cor e o grão ficam em revelar.py.
"""
import argparse, math, os, sys
import bpy, bmesh
from mathutils import Vector, Matrix, Euler

a = argparse.ArgumentParser(); a.add_argument("carro"); a.add_argument("saida"); a.add_argument("--plano", default="garagem"); a.add_argument("--de", type=int, default=0); a.add_argument("--ate", type=int, default=1); a.add_argument("--passo", type=int, default=1)
a.add_argument("--quadros", default=""); a.add_argument("--amostras", type=int, default=32); a.add_argument("--escala", type=float, default=1); a.add_argument("--fios", type=int, default=0); a.add_argument("--resto", type=int, default=0); a.add_argument("--partes", type=int, default=1)
a = a.parse_args(); FPS = 60

# ---------- curvas ----------
def lim(x, m=0., n=1.): return max(m, min(n, x))
def passo(t, d, e): x = lim((t - d) / (e - d)); return x * x * x * (x * (6 * x - 15) + 10)
def solta(t, d, e): x = lim((t - d) / (e - d)); return 1 - (1 - x) ** 4
def mix(p, q, k): return p + (q - p) * k

# ---------- carro ----------
bpy.ops.wm.open_mainfile(filepath=os.path.abspath(a.carro)); C = bpy.context; D = bpy.data; cena = C.scene
FORA = ("Null", "_null", "Emblem", "Lettering", "Logo", "FrontCamera", "Shifterknob Crystal")
for o in list(D.objects):
    if o.type == "MESH" and any(k in o.name for k in FORA): D.objects.remove(o)
for o in [o for o in D.objects if o.type == "MESH"]:
    m = o.matrix_world.copy(); o.parent = None; o.data = o.data.copy() if o.data.users > 1 else o.data; o.data.transform(m); o.matrix_world = Matrix.Translation((0, 0, -.022))

def mat(nome): return D.materials[nome]
def no(m): return next(n for n in m.node_tree.nodes if n.type == "BSDF_PRINCIPLED")
def puro(m, **k):
    b = no(m)
    for e, v in k.items():
        s = b.inputs[e.replace("_", " ")]
        for l in list(s.links): m.node_tree.links.remove(l)
        s.default_value = (*v, 1) if isinstance(v, tuple) else v
def vidro(m, tinta, forca=1.):
    """vidro fino: transparente com reflexo de Fresnel; sem refração, a malha é uma casca só"""
    n, l = m.node_tree.nodes, m.node_tree.links; n.clear(); s = n.new("ShaderNodeOutputMaterial"); x = n.new("ShaderNodeMixShader"); t = n.new("ShaderNodeBsdfTransparent"); g = n.new("ShaderNodeBsdfGlossy"); f = n.new("ShaderNodeFresnel"); q = n.new("ShaderNodeMath")
    t.inputs[0].default_value = (*tinta, 1); g.inputs["Roughness"].default_value = .0; ge = n.new("ShaderNodeNewGeometry"); io = n.new("ShaderNodeMapRange"); io.inputs[3].default_value = 1.5; io.inputs[4].default_value = 1 / 1.5; l.new(ge.outputs["Backfacing"], io.inputs[0]); l.new(io.outputs[0], f.inputs[0]); q.operation = "MULTIPLY"; q.inputs[1].default_value = forca
    l.new(f.outputs[0], q.inputs[0]); l.new(q.outputs[0], x.inputs[0]); l.new(t.outputs[0], x.inputs[1]); l.new(g.outputs[0], x.inputs[2]); l.new(x.outputs[0], s.inputs[0])
puro(mat("Car_Paint"), Base_Color=(.030, .033, .038), Metallic=.75, Roughness=.32, Coat_Weight=1., Coat_Roughness=.015)
puro(mat("Chrome"), Base_Color=(.55, .56, .58), Metallic=1., Roughness=.09)
puro(mat("Black_Glossy"), Base_Color=(.004, .004, .004), Roughness=.08); puro(mat("Plastic"), Base_Color=(.012, .012, .012), Roughness=.5); puro(mat("rubber"), Base_Color=(.008, .008, .008), Roughness=.5); puro(mat("Black_Glass"), Base_Color=(.002, .002, .002), Roughness=.05)
vidro(mat("Glass"), (.42, .44, .45)); vidro(mat("Glass_headlights"), (.93, .95, .97)); vidro(mat("Glass_Taillight"), (.5, .05, .03))

def emissor(m, cor):
    b = no(m)
    for e in ("Emission Color", "Emission Strength"):
        for l in list(b.inputs[e].links): m.node_tree.links.remove(l)
    b.inputs["Emission Color"].default_value = (*cor, 1); return b.inputs["Emission Strength"]
drl = emissor(mat("GlassRunninglight"), (1., .93, .84))
lente = mat("Headlight_Insides").copy(); lente.name = "Farol"; farol = emissor(lente, (1., .95, .88))
for o in D.objects:
    if o.type == "MESH" and o.name.startswith("Emitters Headlight"): o.data.materials[0] = lente

# ---------- porta do motorista ----------
PIVO = Vector((.80, -.86, 0)); porta = D.objects.new("porta", None); cena.collection.objects.link(porta); porta.location = PIVO
def separar(o):
    b = bmesh.new(); b.from_mesh(o.data); c = b.copy()
    bmesh.ops.delete(b, geom=[v for v in b.verts if v.co.x > 0], context="VERTS"); bmesh.ops.delete(c, geom=[v for v in c.verts if v.co.x <= 0], context="VERTS")
    n = o.copy(); n.data = o.data.copy(); c.to_mesh(n.data); b.to_mesh(o.data); b.free(); c.free(); cena.collection.objects.link(n); n.parent = porta; n.matrix_parent_inverse = Matrix.Translation(-PIVO)
if a.plano == "porta":
    for o in [o for o in D.objects if o.type == "MESH" and (o.name.startswith(("Door Front", "FrontDoorGlass", "Plane.057")) or o.name.lower().startswith("mirror"))]: separar(o)

if a.plano in ("garagem", "frontal"):
    for o in list(D.objects):
        if o.type == "MESH" and o.name.startswith(("Rear Seats", "SeatBelts", "CenterConsole", "Vents", "Knobs", "Gas", "Plane.", "Driver Carpet", "PassengerCarpet", "Rear Carpet", "Exhaust", "RearShelf", "PlasticTrim")): D.objects.remove(o)

# ---------- garagem ----------
def material(nome): m = D.materials.new(nome); m.use_nodes = True; return m, no(m), m.node_tree
def concreto(nome, cor, rug, escala, relevo, brilho=0.):
    m, b, t = material(nome); n, l = t.nodes, t.links; g = n.new("ShaderNodeNewGeometry")
    def ruido(e, d, r=.55): x = n.new("ShaderNodeTexNoise"); x.inputs["Scale"].default_value = e; x.inputs["Detail"].default_value = d; x.inputs["Roughness"].default_value = r; l.new(g.outputs["Position"], x.inputs["Vector"]); return x.outputs[0]
    def faixa(s, p, q): x = n.new("ShaderNodeMapRange"); x.inputs[1].default_value = .3; x.inputs[2].default_value = .7; x.inputs[3].default_value = p; x.inputs[4].default_value = q; l.new(s, x.inputs[0]); return x.outputs[0]
    mancha = ruido(escala, 5, .62)
    c = n.new("ShaderNodeMix"); c.data_type = "RGBA"; c.inputs["A"].default_value = (*[v * .62 for v in cor], 1); c.inputs["B"].default_value = (*[v * 1.3 for v in cor], 1); l.new(faixa(mancha, 0, 1), c.inputs["Factor"]); l.new(c.outputs["Result"], b.inputs["Base Color"])
    l.new(faixa(ruido(escala * 2.3, 3), *rug), b.inputs["Roughness"])
    if not relevo: return m
    fino = ruido(escala * 14, 3); bp = n.new("ShaderNodeBump"); bp.inputs["Strength"].default_value = relevo; bp.inputs["Distance"].default_value = .004; l.new(fino, bp.inputs["Height"]); l.new(bp.outputs[0], b.inputs["Normal"]); return m
piso = concreto("piso", (.052, .052, .054), (.10, .30), .55, .05); parede = concreto("parede", (.12, .12, .122), (.55, .8), .8, 0); teto = concreto("teto", (.05, .05, .052), (.6, .9), .8, 0)
def caixa(x0, x1, y0, y1, z0, z1, m, chanfro=.004):
    b = bmesh.new(); bmesh.ops.create_cube(b, size=1); me = D.meshes.new("c"); b.to_mesh(me); b.free(); o = D.objects.new("caixa", me); cena.collection.objects.link(o); me.transform(Matrix.Translation(((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2)) @ Matrix.Diagonal((x1 - x0, y1 - y0, z1 - z0, 1))); me.materials.append(m)
    if chanfro: q = o.modifiers.new("b", "BEVEL"); q.width = chanfro; q.segments = 2
    return o
caixa(-6, 6, -16, 6, -.2, 0, piso, 0); caixa(-6, 6, -16, 6, 3.0, 3.2, teto, 0)
FUNDO = 4.3
for i in range(-5, 5):                                    # placas de concreto com juntas
    for k in range(2): caixa(i * 1.2 + .006, (i + 1) * 1.2 - .006, FUNDO, FUNDO + .2, k * 1.5 + .006, (k + 1) * 1.5 - .006, parede, .006)
for lado in (-1, 1):
    for j in range(-12, 4):
        for k in range(2): x = 4.4 * lado; caixa(min(x, x + .2 * lado), max(x, x + .2 * lado), j * 1.2 + .006, (j + 1) * 1.2 - .006, k * 1.5 + .006, (k + 1) * 1.5 - .006, parede, .006)
ripa, rb, _ = material("ripa"); rb.inputs["Base Color"].default_value = (.022, .013, .008, 1); rb.inputs["Roughness"].default_value = .45
for i in range(34): caixa(-4.35 + i * .085, -4.35 + i * .085 + .045, FUNDO - .06, FUNDO, 0, 3, ripa, .003)   # painel ripado

negro, nb, _ = material("negro"); nb.inputs["Base Color"].default_value = (0, 0, 0, 1); nb.inputs["Roughness"].default_value = 1; caixa(-.6, .6, -2.18, -2.16, .30, .84, negro, 0)   # fecha o cofre atrás da grade

def luz_malha(nome, x0, x1, y0, y1, z, cor, visivel=True):
    m, b, t = material(nome); b.inputs["Base Color"].default_value = (0, 0, 0, 1); b.inputs["Emission Color"].default_value = (*cor, 1); o = caixa(x0, x1, y0, y1, z, z + .02, m, 0); o.visible_camera = visivel; return b.inputs["Emission Strength"]
QUENTE, FRIO, NEUTRO = (1., .74, .5), (.74, .85, 1.), (1., .93, .85)
ALTO = 2.4 if a.plano == "frontal" else 2.97
fita1 = luz_malha("fita1", -1.55, -1.49, -5.5, 3.9, ALTO, NEUTRO, a.plano != "frontal"); fita2 = luz_malha("fita2", 1.49, 1.55, -5.5, 3.9, ALTO, NEUTRO, a.plano != "frontal"); rasante = luz_malha("rasante", -4.3, 4.3, FUNDO - .16, FUNDO - .13, 2.96, QUENTE)
rasante_cor = no(D.materials["rasante"]).inputs["Emission Color"]
def lampada(tipo, nome, loc, alvo, cor, **k):
    d = D.lights.new(nome, tipo); d.color = cor
    for e, v in k.items(): setattr(d, e, v)
    o = D.objects.new(nome, d); cena.collection.objects.link(o); o.location = loc; o.rotation_euler = (Vector(alvo) - Vector(loc)).to_track_quat("-Z", "Y").to_euler(); return d, o
fachos = [lampada("SPOT", f"facho{s}", (.66 * s, -2.36, .72), (.80 * s, -9, .18), (1., .95, .88), spot_size=math.radians(58), spot_blend=.9, shadow_soft_size=.03)[0] for s in (-1, 1)]
recorte = lampada("AREA", "recorte", (3.6, 2.6, 2.2), (0, -.6, .8), FRIO, shape="RECTANGLE", size=.5, size_y=2.6)[0]
frente = lampada("AREA", "frente", (-3.4, -6.4, 2.5), (0, -1.6, .7), NEUTRO, shape="RECTANGLE", size=.35, size_y=3.2)[0]
cabine = lampada("AREA", "cabine", (.35, -.1, 1.33), (.4, -.2, .4), QUENTE, shape="RECTANGLE", size=.25, size_y=.5)[0]
cena.world = cena.world or D.worlds.new("w"); cena.world.use_nodes = True; w = cena.world.node_tree.nodes.get("Background") or cena.world.node_tree.nodes.new("ShaderNodeBackground"); w.inputs[0].default_value = (.5, .62, .8, 1); w.inputs[1].default_value = .004

# ---------- câmera ----------
cd = D.cameras.new("cam"); cam = D.objects.new("cam", cd); cena.collection.objects.link(cam); cena.camera = cam; cd.sensor_fit = "VERTICAL"; cd.sensor_height = 36; cd.dof.use_dof = True; cd.dof.aperture_blades = 9; cd.dof.aperture_ratio = 1.0
def olhar(loc, alvo, lente, foco, f, giro=0.):
    cam.location = loc; q = (Vector(alvo) - Vector(loc)).to_track_quat("-Z", "Y"); cam.rotation_mode = "QUATERNION"; cam.rotation_quaternion = q @ Euler((0, 0, giro)).to_quaternion(); cd.lens = lente; cd.dof.focus_distance = (Vector(foco) - Vector(loc)).length if foco else 5; cd.dof.aperture_fstop = f

def garagem(t):
    """0 a 1,75 s: escuro, a assinatura de luz desperta e depois os faróis"""
    k = t / 1.75; x = mix(1.72, 1.5, k); y = mix(-8.0, -7.45, k); olhar((x, y, mix(.62, .66, k)), (.06, -1.55, 1.08), 47, (.7, -2.35, .75), 1.6)
    a1 = passo(t, .22, .75); pisca = .35 * math.exp(-((t - .30) / .03) ** 2); a2 = passo(t, .78, 1.45); amb = passo(t, .1, 1.6)
    return dict(drl=9 * a1 + 6 * pisca, farol=30 * a2, facho=95 * a2, fita=mix(1., 3.8, amb), rasante=mix(.9, 3.4, amb), recorte=mix(36, 80, amb), frente=mix(14, 48, amb), cabine=0)
def fechar(t):
    """0,70 s: a porta do motorista fecha"""
    k = t / .7; olhar((mix(2.72, 2.6, k), mix(2.3, 2.16, k), 1.16), (.95, -.03, .98), 80, (.95, .05, .92), 2.0)
    ang = 17 * (1 - lim(t / .40) ** 1.8) if t < .40 else -.22 * math.exp(-(t - .40) / .05) * math.sin((t - .40) * 60); porta.rotation_euler = (0, 0, -math.radians(ang))
    return dict(drl=9, farol=0, facho=0, fita=9, rasante=5, recorte=150, frente=110, cabine=mix(11, .6, passo(t, .38, .7)))
def partida(t):
    """0,90 s: o painel desperta"""
    k = t / .9; olhar((mix(.45, .415, k), mix(.0, -.09, k), 1.035), (.385, -.86, .915), 50, (.385, -.83, .92), 1.4)
    return dict(drl=9, farol=30, facho=160, fita=2.4, rasante=2.2, recorte=30, frente=14, cabine=1.7, painel=passo(t, .0, .22))
def frontal(t):
    """1,65 s: frente do carro, faróis cheios, a câmera recua baixo"""
    k = t / 1.65; s = solta(t, 0, 1.65); olhar((mix(-.42, -.62, k), mix(-6.1, -6.55, s), mix(.40, .45, k)), (0, -1.8, 1.10), 41, (-.5, -2.45, .72), 1.8)
    cor = passo(t, .15, 1.0); rasante_cor.default_value = (1., mix(.74, .20, cor), mix(.5, .02, cor), 1); rasante_cor.keyframe_insert("default_value", frame=round(t * FPS))
    return dict(drl=11, farol=34, facho=100, fita=4.2, rasante=mix(4., 9., passo(t, .15, 1.0)), recorte=80, frente=46, cabine=0)
PLANOS = dict(garagem=(garagem, 114), porta=(fechar, 42), partida=(partida, 67), frontal=(frontal, 99))
func, total = PLANOS[a.plano]

# painel de instrumentos próprio, desenhado em painel.py
if a.plano == "partida":
    m = mat("Speedometer"); n, l = m.node_tree.nodes, m.node_tree.links; pasta = os.path.join(os.path.dirname(os.path.abspath(__file__)), "painel"); b = no(m); i = n.new("ShaderNodeTexImage"); i.image = D.images.load(f"{pasta}/0000.png"); i.image.source = "SEQUENCE"; i.image_user.frame_duration = 200; i.image_user.frame_start = 0; i.image_user.frame_offset = -1; i.image_user.use_auto_refresh = True; i.extension = "CLIP"
    for e in ("Base Color", "Emission Color"):
        for q in list(b.inputs[e].links): l.remove(q)
    b.inputs["Base Color"].default_value = (.002, .002, .002, 1); l.new(i.outputs[0], b.inputs["Emission Color"]); painel = b.inputs["Emission Strength"]
    for q in list(painel.links): l.remove(q)
    puro(mat("infotainmentScreen"), Base_Color=(.003, .003, .004)); emissor(mat("infotainmentScreen"), (0, 0, 0)).default_value = 0
for f in range(-1, total + 2):
    v = func(f / FPS); g = lambda alvo, campo, valor: (setattr(alvo, campo, valor), alvo.keyframe_insert(campo, frame=f))
    g(drl, "default_value", v["drl"]); g(farol, "default_value", v["farol"]); g(fita1, "default_value", v["fita"]); g(fita2, "default_value", v["fita"]); g(rasante, "default_value", v["rasante"])
    for d in fachos: g(d, "energy", v["facho"])
    g(recorte, "energy", v["recorte"]); g(frente, "energy", v["frente"]); g(cabine, "energy", v["cabine"])
    if "painel" in v: g(painel, "default_value", 5. * v["painel"])
    for c in ("location", "rotation_quaternion"): cam.keyframe_insert(c, frame=f)
    cd.keyframe_insert("lens", frame=f); cd.dof.keyframe_insert("focus_distance", frame=f); porta.keyframe_insert("rotation_euler", frame=f)

# ---------- render ----------
r = cena.render; r.engine = "CYCLES"; c = cena.cycles; c.device = "CPU"; c.samples = a.amostras; c.use_adaptive_sampling = True; c.adaptive_threshold = .02; c.use_denoising = True; c.denoiser = "OPENIMAGEDENOISE"; c.denoising_prefilter = "FAST"; c.denoising_quality = "BALANCED"; c.denoising_input_passes = "RGB_ALBEDO_NORMAL"
c.max_bounces = 4; c.diffuse_bounces = 2; c.glossy_bounces = 3; c.transmission_bounces = 2; c.transparent_max_bounces = 8; c.caustics_reflective = False; c.caustics_refractive = False; c.sample_clamp_indirect = 4; c.use_light_tree = True; c.blur_glossy = .5; c.seed = 7
r.use_motion_blur = a.plano == "porta"; r.motion_blur_shutter = .5; r.resolution_x = 1080; r.resolution_y = 1920; r.resolution_percentage = int(a.escala * 100); r.fps = FPS; r.use_persistent_data = True; r.threads_mode = "FIXED" if a.fios else "AUTO"
if a.fios: r.threads = a.fios
r.image_settings.file_format = "OPEN_EXR"; r.image_settings.color_depth = "16"; r.image_settings.exr_codec = "DWAA"; r.image_settings.color_mode = "RGB"
os.makedirs(a.saida, exist_ok=True); import time
lista = [int(x) for x in a.quadros.split(",")] if a.quadros else list(range(a.de, min(a.ate, total), a.passo))
for f in lista[a.resto::a.partes]:
    alvo = os.path.abspath(f"{a.saida}/{f:04d}.exr")
    if os.path.exists(alvo): continue
    t0 = time.time(); cena.frame_set(f); c.seed = f + 1; r.filepath = alvo[:-4] + ".tmp.exr"; bpy.ops.render.render(write_still=True); os.rename(r.filepath, alvo); print(f"QUADRO {a.plano} {f} {time.time()-t0:.1f}s", flush=True)
