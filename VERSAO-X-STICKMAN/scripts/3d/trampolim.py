# Abertura realista: bola de demolição cai numa cama elástica ao pôr do sol (Blender/Cycles).
# Uso: python trampolim.py <pasta saida> <escala%> <amostras> <f0> <f1> <passo>   (60 fps)
import bpy, math, os, random, sys
from mathutils import Vector
OUT, SCALE, SPP, F0, F1, STEP = sys.argv[1], int(sys.argv[2]), int(sys.argv[3]), int(sys.argv[4]), int(sys.argv[5]), int(sys.argv[6])
FPS = 60
# ---------------------------------------------------------------- tempos (s)
T_DROP, T_HIT, T_LOW, T_UP, T_END = [float(x) for x in os.environ.get("TT", "1.15,1.9,3.9,4.7,6.5").split(",")]
R_BALL, R_MAT, H_MAT = .34, 2.0, 1.35
random.seed(4)
bpy.ops.wm.read_factory_settings(use_empty=True)
sc = bpy.context.scene
def mat(name, color, rough=.5, metal=0., build=None):
    m = bpy.data.materials.new(name); m.use_nodes = True
    b = next(n for n in m.node_tree.nodes if n.type == "BSDF_PRINCIPLED")
    b.inputs["Base Color"].default_value = (*color, 1); b.inputs["Roughness"].default_value = rough; b.inputs["Metallic"].default_value = metal
    if build: build(m.node_tree, b)
    return m
def obj(name, verts, faces, m, smooth=True):
    me = bpy.data.meshes.new(name); me.from_pydata(verts, [], faces); me.update()
    if smooth: me.polygons.foreach_set("use_smooth", [True] * len(me.polygons))
    if m: me.materials.append(m)
    o = bpy.data.objects.new(name, me); sc.collection.objects.link(o); return o
def torus(name, R, r, m, z, nu=96, nv=16, sq=1.):
    v = [((R + r * math.cos(b)) * math.cos(a), (R + r * math.cos(b)) * math.sin(a), z + sq * r * math.sin(b)) for a in [2 * math.pi * i / nu for i in range(nu)] for b in [2 * math.pi * j / nv for j in range(nv)]]
    f = [(i * nv + j, ((i + 1) % nu) * nv + j, ((i + 1) % nu) * nv + (j + 1) % nv, i * nv + (j + 1) % nv) for i in range(nu) for j in range(nv)]
    return obj(name, v, f, m)
def rod(a, b, r, m, n=8):
    a, b = Vector(a), Vector(b); d = (b - a).normalized(); u = d.orthogonal().normalized(); w = d.cross(u)
    v = [tuple(p + (u * math.cos(k) + w * math.sin(k)) * r) for p in (a, b) for k in [2 * math.pi * i / n for i in range(n)]]
    return v, [(i, (i + 1) % n, n + (i + 1) % n, n + i) for i in range(n)]
def joined(name, parts, m):
    V, F = [], []
    for v, f in parts: F += [tuple(i + len(V) for i in q) for q in f]; V += v
    return obj(name, V, F, m)

# ---------------------------------------------------------------- materiais
def weave(nt, b):
    N, L = nt.nodes, nt.links
    def M(op, a, c=None, d=None):
        n = N.new("ShaderNodeMath"); n.operation = op
        for i, x in enumerate((a, c, d)):
            if x is None: continue
            if isinstance(x, (int, float)): n.inputs[i].default_value = x
            else: L.new(x, n.inputs[i])
        return n.outputs[0]
    uv = N.new("ShaderNodeUVMap"); s = N.new("ShaderNodeSeparateXYZ"); L.new(uv.outputs[0], s.inputs[0])
    K = 34.
    u, v = M("MULTIPLY", s.outputs[0], K), M("MULTIPLY", s.outputs[1], K)
    fu, fv = M("SUBTRACT", M("FRACT", u), .5), M("SUBTRACT", M("FRACT", v), .5)
    chk = M("FLOORED_MODULO", M("ADD", M("FLOOR", u), M("FLOOR", v)), 2.)
    def strip(acr, alo):   # perfil arredondado na largura, arco no comprimento
        e = M("SUBTRACT", 1., M("POWER", M("MULTIPLY", M("ABSOLUTE", acr), 2.08), 6.))
        return M("MULTIPLY", M("MAXIMUM", e, 0.), M("COSINE", M("MULTIPLY", alo, 2.5)))
    h = M("ADD", M("MULTIPLY", chk, strip(fu, fv)), M("MULTIPLY", M("SUBTRACT", 1., chk), strip(fv, fu)))
    bp = N.new("ShaderNodeBump"); bp.inputs["Strength"].default_value = 1.; bp.inputs["Distance"].default_value = .009
    L.new(h, bp.inputs["Height"]); L.new(bp.outputs[0], b.inputs["Normal"])
    # fios finos ao longo da fita
    th = N.new("ShaderNodeMath"); th.operation = "SINE"; L.new(M("MULTIPLY", M("ADD", M("MULTIPLY", chk, fu), M("MULTIPLY", M("SUBTRACT", 1., chk), fv)), 70.), th.inputs[0])
    cr = N.new("ShaderNodeMix"); cr.data_type = "RGBA"
    c = [i for i in cr.inputs if i.type == "RGBA"]; c[0].default_value = (.004, .004, .005, 1); c[1].default_value = (.105, .10, .098, 1)
    L.new(M("MINIMUM", M("ADD", M("MULTIPLY", h, .9), M("MULTIPLY", th.outputs[0], .08)), 1.), [i for i in cr.inputs if i.name == "Factor"][0])
    L.new([o for o in cr.outputs if o.type == "RGBA"][0], b.inputs["Base Color"])
def noisy(c1, c2, scale, bump=0., rough=None):
    def f(nt, b):
        N, L = nt.nodes, nt.links
        n = N.new("ShaderNodeTexNoise"); n.inputs["Scale"].default_value = scale; n.inputs["Detail"].default_value = 8
        tc = N.new("ShaderNodeTexCoord"); L.new(tc.outputs["Object"], n.inputs["Vector"])
        r = N.new("ShaderNodeValToRGB"); r.color_ramp.elements[0].position = .35; r.color_ramp.elements[1].position = .65
        r.color_ramp.elements[0].color = (*c1, 1); r.color_ramp.elements[1].color = (*c2, 1)
        L.new(n.outputs[0], r.inputs[0]); L.new(r.outputs[0], b.inputs["Base Color"])
        if bump:
            bp = N.new("ShaderNodeBump"); bp.inputs["Distance"].default_value = bump; L.new(n.outputs[0], bp.inputs["Height"]); L.new(bp.outputs[0], b.inputs["Normal"])
        if rough:
            m = N.new("ShaderNodeMapRange"); m.inputs["To Min"].default_value, m.inputs["To Max"].default_value = rough; L.new(n.outputs[0], m.inputs[0]); L.new(m.outputs[0], b.inputs["Roughness"])
    return f
M_MAT = mat("lona", (.05, .05, .05), .36, 0, weave)
M_BLUE = mat("azul", (.012, .10, .62), .32)
M_WHITE = mat("branco", (.8, .8, .78), .6)
M_STEEL = mat("aco", (.6, .6, .62), .28, 1)
M_BALL = mat("bola", (.2, .2, .2), .3, 1, noisy((.10, .035, .014), (.36, .33, .31), 7, .006, (.22, .6)))
M_CHAIN = mat("corrente", (.25, .24, .23), .35, 1)
M_GROUND = mat("terra", (.05, .1, .02), .9, 0, noisy((.022, .055, .008), (.06, .125, .018), 3))
M_FENCE = mat("cerca", (.2, .07, .03), .8, 0, noisy((.10, .032, .016), (.20, .07, .035), 5))
def trans(c):
    def f(nt, b):
        for k in ("Transmission Weight",): b.inputs[k].default_value = 0
        b.inputs["Specular IOR Level"].default_value = .25
    return f
M_GRASS = [mat(f"grama{i}", c, .6, 0, trans(c)) for i, c in enumerate([(.05, .14, .014), (.08, .18, .02), (.12, .19, .035)])]
M_LEAF = [mat(f"folha{i}", c, .55) for i, c in enumerate([(.02, .055, .01), (.035, .08, .015), (.05, .07, .015)])]

# ---------------------------------------------------------------- cenário
S = 40
obj("chao", [(-S, -S, 0), (S, -S, 0), (S, S, 0), (-S, S, 0)], [(0, 1, 2, 3)], M_GROUND, False)
def tuft(m, k):
    V, F = [], []
    for _ in range(34):
        x, y = random.gauss(0, .13), random.gauss(0, .13); a = random.random() * 6.28; h = random.uniform(.05, .13); w = .0045
        dx, dy = math.cos(a), math.sin(a); l = random.uniform(.01, .06); i = len(V)
        V += [(x - dy * w, y + dx * w, 0), (x + dy * w, y - dx * w, 0), (x + dx * l * .4 + dy * w * .7, y + dy * l * .4 - dx * w * .7, h * .6), (x + dx * l * .4 - dy * w * .7, y + dy * l * .4 + dx * w * .7, h * .6), (x + dx * l, y + dy * l, h)]
        F += [(i, i + 1, i + 2, i + 3), (i + 3, i + 2, i + 4)]
    me = bpy.data.meshes.new(f"tufo{k}"); me.from_pydata(V, [], F); me.materials.append(m); return me
TU = [tuft(M_GRASS[k % 3], k) for k in range(6)]
for i in range(9000):
    r = 13 * math.sqrt(random.random()); a = random.random() * 6.283
    o = bpy.data.objects.new("t", random.choice(TU)); o.location = (r * math.cos(a), r * math.sin(a), 0); o.rotation_euler.z = random.random() * 6.28; s = random.uniform(.7, 1.3); o.scale = (s, s, s); sc.collection.objects.link(o)
def tree(k):
    V, F = [], []
    blobs = [(random.uniform(-1, 1), random.uniform(-.7, .7), random.uniform(1.0, 3.4), random.uniform(.6, 1.1)) for _ in range(9)]
    for _ in range(5200):
        bx, by, bz, br = random.choice(blobs); d = Vector((random.gauss(0, 1), random.gauss(0, 1), random.gauss(0, 1))).normalized() * br * random.uniform(.7, 1.05)
        p = Vector((bx, by, bz)) + d; u = Vector((random.gauss(0, 1), random.gauss(0, 1), random.gauss(0, 1))).normalized(); w = u.orthogonal().normalized(); l = random.uniform(.06, .13); i = len(V)
        V += [tuple(p - u * l), tuple(p + w * l * .55), tuple(p + u * l), tuple(p - w * l * .55)]; F.append((i, i + 1, i + 2, i + 3))
    me = bpy.data.meshes.new(f"arv{k}"); me.from_pydata(V, [], F)
    for m in M_LEAF: me.materials.append(m)
    me.polygons.foreach_set("material_index", [random.randrange(3) for _ in me.polygons]); return me
TR = [tree(k) for k in range(4)]
for i in range(46):
    a = i / 46 * 6.283 + random.uniform(-.05, .05); R = random.uniform(13.5, 16)
    o = bpy.data.objects.new("arv", random.choice(TR)); o.location = (R * math.cos(a), R * math.sin(a), -.5); s = random.uniform(1.1, 1.9); o.scale = (s, s, s * random.uniform(.9, 1.2)); o.rotation_euler.z = random.random() * 6; sc.collection.objects.link(o)
for i in range(7):
    a = random.random() * 6.28; o = bpy.data.objects.new("arb", random.choice(TR)); o.location = (11 * math.cos(a), 11 * math.sin(a), -.5); o.scale = (.5, .5, .42); sc.collection.objects.link(o)
P = []
for i in range(260):
    a = i / 260 * 6.283; R = 12.6; c, s_ = math.cos(a), math.sin(a); h = 1.75 + random.uniform(-.03, .03); w = .142
    p0, p1 = (R * c + s_ * w, R * s_ - c * w), (R * c - s_ * w, R * s_ + c * w)
    P.append(([(*p0, 0), (*p1, 0), (*p1, h), (*p0, h)], [(0, 1, 2, 3)]))
joined("cerca", P, M_FENCE)

# ---------------------------------------------------------------- cama elástica
torus("aro", 2.42, .13, M_BLUE, H_MAT + .02, sq=.8); torus("aro2", 2.32, .035, M_STEEL, H_MAT)
torus("borda", R_MAT + .02, .035, M_WHITE, H_MAT, nv=8, sq=.5)
legs = []
for i in range(6):
    a = i / 6 * 6.283 + .3; c, s_ = math.cos(a), math.sin(a)
    legs += [rod((2.4 * c, 2.4 * s_, 0), (2.4 * c, 2.4 * s_, H_MAT), .032, None)]
joined("pernas", legs, M_STEEL)
SPR = 88
springs = []
for i in range(SPR):
    a = i / SPR * 6.283; c, s_ = math.cos(a), math.sin(a); springs.append(rod((2.03 * c, 2.03 * s_, H_MAT), (2.31 * c, 2.31 * s_, H_MAT), .014, None, 6))
joined("molas", springs, M_WHITE)
NR, NA = 130, 180
rad = [R_MAT * (j / NR) ** 1.25 for j in range(NR + 1)]
vm = [(0, 0, H_MAT)] + [(r * math.cos(2 * math.pi * k / NA), r * math.sin(2 * math.pi * k / NA), H_MAT) for r in rad[1:] for k in range(NA)]
fm = [(0, 1 + k, 1 + (k + 1) % NA) for k in range(NA)] + [(1 + (j - 1) * NA + k, 1 + j * NA + k, 1 + j * NA + (k + 1) % NA, 1 + (j - 1) * NA + (k + 1) % NA) for j in range(1, NR) for k in range(NA)]
lona = obj("lona", vm, fm, M_MAT)
uvl = lona.data.uv_layers.new(name="UVMap")
for l in lona.data.loops: x, y, _ = vm[l.vertex_index]; uvl.data[l.index].uv = (x, y)

# bola + corrente
bpy.ops.mesh.primitive_uv_sphere_add(segments=96, ring_count=64, radius=R_BALL); ball = bpy.context.object; ball.data.materials.append(M_BALL); bpy.ops.object.shade_smooth()
kids = [torus("olhal", .075, .022, M_CHAIN, 0, 32, 10)]; kids[0].rotation_euler.x = math.pi / 2; kids[0].location.z = R_BALL + .05; kids[0].parent = ball
base = rod((0, 0, R_BALL - .03), (0, 0, R_BALL + .02), .09, None, 24); cp = joined("base", [base, ([(x, y, R_BALL + .02) for x, y, _ in base[0][24:]], [tuple(range(24))])], M_CHAIN); cp.parent = ball
def link_mesh():
    V, F = [], []; nu, nv = 40, 10; r = .017
    for i in range(nu):
        a = 2 * math.pi * i / nu; x = .042 * math.cos(a); z = .042 * math.sin(a) + (.045 if math.sin(a) > 0 else -.045); n = Vector((math.cos(a), 0, math.sin(a)))
        for j in range(nv):
            b = 2 * math.pi * j / nv; V.append((x + n.x * r * math.cos(b), r * math.sin(b), z + n.z * r * math.cos(b)))
    F = [(i * nv + j, ((i + 1) % nu) * nv + j, ((i + 1) % nu) * nv + (j + 1) % nv, i * nv + (j + 1) % nv) for i in range(nu) for j in range(nv)]
    return obj("elo", V, F, M_CHAIN)
elo = link_mesh(); chain = bpy.data.objects.new("corrente", None); sc.collection.objects.link(chain)
for i in range(26):
    o = elo if i == 0 else bpy.data.objects.new("elo", elo.data)
    if i: sc.collection.objects.link(o)
    o.location = (0, 0, i * .142); o.rotation_euler.z = (i % 2) * math.pi / 2; o.parent = chain

# ---------------------------------------------------------------- luz
w = bpy.data.worlds.new("w"); sc.world = w; w.use_nodes = True; nt = w.node_tree; N, L = nt.nodes, nt.links
tc = N.new("ShaderNodeTexCoord"); sp = N.new("ShaderNodeSeparateXYZ"); L.new(tc.outputs["Generated"], sp.inputs[0]); cr = N.new("ShaderNodeValToRGB")
for i, (p, c) in enumerate([(0, (.30, .12, .05)), (.02, (.95, .46, .20)), (.16, (.80, .42, .28)), (.40, (.34, .30, .38)), (1, (.10, .15, .28))]):
    e = cr.color_ramp.elements[i] if i < 2 else cr.color_ramp.elements.new(p); e.position = p; e.color = (*c, 1)
L.new(sp.outputs[2], cr.inputs[0]); bg = next(n for n in N if n.type == "BACKGROUND"); L.new(cr.outputs[0], bg.inputs[0]); bg.inputs[1].default_value = .62
sun = bpy.data.lights.new("sol", "SUN"); sun.energy = 4.2; sun.angle = .02; sun.color = (1, .68, .40); so = bpy.data.objects.new("sol", sun); so.rotation_euler = (math.radians(58), 0, math.radians(-52)); sc.collection.objects.link(so)

# ---------------------------------------------------------------- movimento
Z_HANG = H_MAT + 1.35
TOUCH = H_MAT + R_BALL
DEEP = 1.12
def smooth(x): x = max(0, min(1, x)); return x * x * (3 - 2 * x)
def ball_z(t):
    if t < T_DROP: return Z_HANG + .015 * math.sin(t * 2)
    if t < T_HIT: u = (t - T_DROP) / (T_HIT - T_DROP); return Z_HANG + (TOUCH - Z_HANG) * u * u
    if t < T_LOW: u = (t - T_HIT) / (T_LOW - T_HIT); return TOUCH - DEEP * (1 - (1 - u) ** 2.6)
    if t < T_UP: u = (t - T_LOW) / (T_UP - T_LOW); return TOUCH - DEEP * (1 - u ** 2.4)
    u = t - T_UP; return TOUCH + 3.6 * u - 1.0 * u * u
def mat_z(r, t):
    bz = ball_z(t); d = max(0, TOUCH - bz)
    if t >= T_UP:
        a = t - T_UP; return H_MAT + .30 * math.exp(-a * 1.9) * math.sin(a * 11 - math.sqrt(r * r + .03) * 6.5) * (1 - (r / R_MAT) ** 2)
    if d <= 0: return H_MAT
    # contato esférico + cone elástico
    rc = R_BALL * .93
    if r < rc: return bz - math.sqrt(R_BALL ** 2 - r * r) - .004
    z0 = bz - math.sqrt(R_BALL ** 2 - rc * rc) - .004; k = (r - rc) / (R_MAT - rc)
    s = math.log(k * .85 + .15) / math.log(.15)
    rip = .012 * math.sin(r * 26 - t * 30) * math.exp(-(t - T_HIT) * 2.2) * (1 - k)
    return H_MAT - (H_MAT - z0) * (.42 * s + .58 * (1 - k) ** 3.6) + rip
cam = bpy.data.cameras.new("cam"); co = bpy.data.objects.new("cam", cam); sc.collection.objects.link(co); sc.camera = co
cam.sensor_fit = "VERTICAL"; cam.sensor_height = 24
def look(p, q, roll=0):
    d = (Vector(q) - Vector(p)); co.location = p; e = d.to_track_quat("-Z", "Y"); co.rotation_mode = "QUATERNION"; co.rotation_quaternion = e
def camera(t):
    z = ball_z(t); cam.dof.use_dof = True; cam.dof.aperture_fstop = 5.6
    A = T_DROP + (T_HIT - T_DROP) * .42
    if t < A:   # contra-plongée rente à lona
        k = t / A; p = (-.35 + .25 * k, -2.05 + .12 * k, H_MAT + .30); q = (0, 0, H_MAT + .98 - .18 * k); cam.lens = 19
    elif t < T_HIT + .12:  # acompanha a queda, de cima
        k = smooth((t - A) / (T_HIT + .12 - A)); p = (1.55 - .5 * k, -1.35 + .1 * k, z + 1.75 - .35 * k); q = (.05, .1, z - .45); cam.lens = 18
    elif t < T_UP:  # afunda junto
        k = smooth((t - T_HIT) / (T_UP - T_HIT)); p = (.95 - .30 * k, -1.35 + .22 * k, H_MAT + 1.45 - .30 * k); q = (0, .10, H_MAT + .02 - .62 * smooth((t - T_HIT) / .5)); cam.lens = 24
    else:  # sobe com a bola
        k = smooth((t - T_UP) / (T_END - T_UP)); p = (.9, -1.0, H_MAT + 2.3 + 3.2 * (t - T_UP)); q = (.12, .1, H_MAT + .5 + 1.9 * (t - T_UP)); cam.lens = 20
    s = .02 * math.exp(-abs(t - T_HIT) * 7) * (t > T_HIT); p = (p[0] + s * math.sin(t * 90), p[1], p[2] + s * math.cos(t * 77))
    look(p, q); cam.dof.focus_distance = max(.4, (Vector(p) - Vector((0, 0, z))).length - R_BALL * .8)
def pose(t):
    ball.location = (0, 0, ball_z(t)); ball.rotation_euler = (max(0, t - T_UP) * 2.2, max(0, t - T_UP) * .7, .4)
    if t < T_DROP: chain.location = (0, 0, ball.location.z + R_BALL + .15)
    else: chain.location = (.0, 0, Z_HANG + R_BALL + .15 + 3.5 * (t - T_DROP) ** 1.2)
    camera(t)

sc.render.engine = "CYCLES"; cy = sc.cycles; cy.device = "CPU"; cy.samples = SPP; cy.use_adaptive_sampling = True; cy.adaptive_threshold = .06; cy.use_denoising = True; cy.denoiser = "OPENIMAGEDENOISE"; cy.denoising_prefilter = "FAST"
cy.max_bounces = 4; cy.diffuse_bounces = 2; cy.glossy_bounces = 2; cy.transmission_bounces = 0; cy.transparent_max_bounces = 2; cy.caustics_reflective = False; cy.sample_clamp_indirect = 3
sc.render.use_persistent_data = True; sc.render.fps = FPS; sc.render.resolution_x, sc.render.resolution_y, sc.render.resolution_percentage = 1080, 1920, SCALE
sc.view_settings.view_transform = "AgX"; sc.view_settings.look = "AgX - Medium High Contrast"; sc.view_settings.exposure = .35
sc.render.use_motion_blur = True; sc.render.motion_blur_shutter = .55
sc.render.image_settings.file_format = "PNG"
import time
for f in range(F0, F1 + 1, STEP):
    out = f"{OUT}/{f:04d}.png"
    if os.path.exists(out): continue
    cuts = (T_DROP + (T_HIT - T_DROP) * .42, T_UP)
    seg = lambda x: sum(x >= c for c in cuts)
    for o in (ball, chain, co): o.animation_data_clear()
    for k in (-1, 0, 1):   # chaves vizinhas → borrão de movimento correto (sem misturar ângulos no corte)
        pose((f + k) / FPS if seg((f + k) / FPS) == seg(f / FPS) else f / FPS)
        for o, ch in ((ball, ("location", "rotation_euler")), (chain, ("location",)), (co, ("location", "rotation_quaternion"))):
            for c in ch: o.keyframe_insert(c, frame=f + k)
    t = f / FPS; pose(t)
    zs = [mat_z(r, t) for r in rad]
    co3 = [0, 0, zs[0]]
    for j in range(1, NR + 1):
        for k in range(NA): x, y, _ = vm[1 + (j - 1) * NA + k]; co3 += [x, y, zs[j]]
    lona.data.vertices.foreach_set("co", co3); lona.data.update()
    sc.frame_set(f); sc.render.filepath = out; a = time.time(); bpy.ops.render.render(write_still=True); print("FRAME", f, round(time.time() - a, 1), flush=True)
