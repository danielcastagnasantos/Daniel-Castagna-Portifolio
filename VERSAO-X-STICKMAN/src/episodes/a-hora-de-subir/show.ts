// "A hora de subir" no universo da Versão X — coreografia 3D, função pura do tempo.
import * as THREE from "three";
import { FontLoader, type Font } from "three/examples/jsm/loaders/FontLoader.js";
import { clamp, ease, lerp } from "../../engine/math";
import { mixPose, type D3, type Pose } from "../../holo3d/human";
import { pointsMaterial } from "../../holo3d/materials";
import { H } from "../../holo3d/poses";
import { Post } from "../../holo3d/post";
import { F, Stick, mixFace, type Face3 } from "../../holo3d/stick";
import { S, wend, wt } from "./timing";
import { Block, glowTexture, makeBag, makeBall, makeBar, makeChain, makeLedge, makePhone, makePlane, makeRim, makeShop, raysMaterial, shaftMaterial, sheetH, sheetMaterial } from "./world";

const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
const io = ease.inOutCubic, oc = ease.outCubic, iq = ease.inQuad;
const k01 = (t: number, a: number, b: number, e: (x: number) => number = io) => e(clamp((t - a) / (b - a)));
const spr = (t: number, f = 14, z = 0.4) => (t <= 0 ? 0 : 1 - Math.exp(-z * f * t) * Math.cos(f * Math.sqrt(1 - z * z) * t));
const hit = (t: number, a: number, d = 9) => (t < a ? 0 : Math.exp(-(t - a) * d));
const L = (a: D3, b: D3) => ({ a, b, fist: 1 });
const G = (a: D3, b: D3) => ({ a, b, foot: "flat" as const });
const legs = { lL: G([0.14, -1, 0.06], [0.08, -1, -0.06]), lR: G([0.14, -1, 0.06], [0.08, -1, -0.06]) };
const P: Record<string, Pose> = {
  ...H,
  idle: { spine: [0.02, 0, 0], head: [0, 0, 0], aL: L([0.35, -1, 0.02], [0.12, -1, 0.3]), aR: L([0.35, -1, 0.02], [0.12, -1, 0.3]), ...legs },
  lookUp: { spine: [-0.16, 0, 0], head: [-0.45, 0, 0], aL: L([0.5, -1, 0.05], [0.4, -0.6, 0.6]), aR: L([0.5, -1, 0.05], [0.4, -0.6, 0.6]), ...legs },
  panic: { spine: [-0.1, 0, 0], head: [-0.4, 0, 0], aL: L([1, 0.2, 0.1], [0.15, 1, 0.2]), aR: L([1, 0.2, 0.1], [0.15, 1, 0.2]), lL: G([0.35, -1, 0.35], [0.1, -1, -0.5]), lR: G([0.35, -1, 0.35], [0.1, -1, -0.5]) },
  dive: { root: [0.1, 0, -0.9], spine: [0.2, 0, -0.15], head: [0.1, 0, 0.3], aL: L([0.9, 0.55, 0.2], [0.8, 0.6, 0.2]), aR: L([-0.8, 0.7, 0.3], [-0.9, 0.6, 0.1]), lL: G([-0.7, -0.7, 0.4], [-0.9, -0.5, -0.3]), lR: G([0.9, -0.8, 0.1], [1, -0.4, -0.2]) },
  peek: { root: [0.35, 0, 0], spine: [0.75, 0, 0], head: [-0.1, 0, 0], aL: L([0.35, -0.9, 0.45], [-0.1, -0.9, 0.1]), aR: L([0.35, -0.9, 0.45], [-0.1, -0.9, 0.1]), lL: G([0.25, -1, 0.35], [0.05, -1, -0.45]), lR: G([0.25, -1, 0.35], [0.05, -1, -0.45]) },
  carry: { spine: [0, 0, 0], head: [-0.05, 0, 0], aL: L([0.85, 0.7, 0.05], [-0.12, 1, 0]), aR: L([0.85, 0.7, 0.05], [-0.12, 1, 0]), lL: G([0.24, -1, 0.1], [0.06, -1, -0.1]), lR: G([0.24, -1, 0.1], [0.06, -1, -0.1]) },
  carryLow: { spine: [0.12, 0, 0], head: [0.05, 0, 0], aL: L([1, 0.3, 0.1], [-0.25, 1, 0.05]), aR: L([1, 0.3, 0.1], [-0.25, 1, 0.05]), lL: G([0.55, -0.75, 0.6], [0.02, -1, -0.45]), lR: G([0.55, -0.75, 0.6], [0.02, -1, -0.45]) },
  proud: { spine: [-0.08, 0, 0], head: [-0.1, 0, 0], aL: L([0.95, -0.45, -0.1], [-0.85, -0.55, 0.35]), aR: L([0.95, -0.45, -0.1], [-0.85, -0.55, 0.35]), lL: G([0.24, -1, 0.04], [0.12, -1, -0.04]), lR: G([0.24, -1, 0.04], [0.12, -1, -0.04]) },
  tada: { spine: [-0.1, 0, 0], head: [-0.1, 0, 0], aL: L([1, 0.15, 0.2], [0.9, 0.75, 0.2]), aR: L([1, 0.15, 0.2], [0.9, 0.75, 0.2]), ...legs },
  shrug: { spine: [0.08, 0, 0], head: [0.1, 0, 0.18], aL: L([0.55, -0.85, 0.15], [0.9, 0.35, 0.45]), aR: L([0.55, -0.85, 0.15], [0.9, 0.35, 0.45]), ...legs },
  neck: { spine: [0.1, 0, 0], head: [0.2, 0, -0.12], aL: L([0.35, -1, 0.05], [0.12, -1, 0.3]), aR: L([0.95, 0.35, 0.05], [-0.75, 0.75, -0.1]), ...legs },
  pointCam: { spine: [0.1, 0.15, 0], head: [-0.04, -0.1, 0], aL: L([0.35, -1, -0.1], [0.1, -1, 0.3]), aR: L([0.2, -0.12, 1], [0.02, 0.05, 1]), ...legs },
  smash: { spine: [0.35, 0, 0], head: [-0.2, 0, 0], aL: L([0.6, -0.8, -0.3], [0.2, -1, 0.3]), aR: L([0.25, -0.7, 0.9], [0.05, -1, 0.5]), lL: G([0.3, -0.85, 0.7], [0.05, -1, -0.6]), lR: G([0.3, -0.85, 0.7], [0.05, -1, -0.6]) },
  mockP: { spine: [0.2, 0, 0.05], head: [0, 0, 0.1], aL: L([0.5, -0.8, 0.4], [-0.7, 0.2, 0.7]), aR: L([0.35, -0.3, 0.9], [0.05, -0.35, 1]), ...legs },
  cross: { spine: [-0.05, 0, 0], head: [0.05, 0, 0], aL: L([0.45, -0.85, 0.35], [-0.95, 0.12, 0.3]), aR: L([0.45, -0.85, 0.35], [-0.95, 0.05, 0.38]), ...legs },
  shockP: { spine: [-0.18, 0, 0], head: [-0.3, 0, 0], aL: L([0.7, -0.5, 0.4], [-0.45, 0.95, 0.35]), aR: L([0.7, -0.5, 0.4], [-0.45, 0.95, 0.35]), ...legs },
  win: { spine: [-0.1, 0, 0], head: [-0.1, 0, 0], aL: L([0.75, -0.65, -0.1], [-0.6, -0.55, 0.5]), aR: L([0.22, 1, 0.1], [0.0, 1, 0.12]), lL: G([0.5, -0.45, 0.7], [0.02, -1, -0.25]), lR: G([0.12, -1, -0.05], [0.05, -1, -0.35]) },
  wave: { spine: [0, 0, 0.05], head: [0, 0, 0.08], aL: L([0.95, 0.25, 0.1], [0.35, 1, 0.1]), aR: L([0.35, -1, 0], [0.12, -1, 0.3]), ...legs },
  squash: { root: [0.9, 0, 0], spine: [0.9, 0, 0], head: [-0.2, 0, 0], aL: L([1, 0.1, 0.2], [0.9, 0.25, 0.1]), aR: L([1, 0.1, 0.2], [0.9, 0.25, 0.1]), lL: G([0.9, -0.2, 0.8], [0.5, -0.8, -0.8]), lR: G([0.9, -0.2, 0.8], [0.5, -0.8, -0.8]) },
};
type Key<T> = [number, T];
const track = (keys: Key<Pose>[], t: number, d = 0.26, over = 1.3): Pose => { let i = 0; while (i < keys.length - 1 && t >= keys[i + 1][0]) i++; return i ? mixPose(keys[i - 1][1], keys[i][1], ease.outBack(clamp((t - keys[i][0]) / d), over)) : keys[0][1]; };
const ftrack = (keys: Key<Face3>[], t: number, d = 0.12): Face3 => { let i = 0; while (i < keys.length - 1 && t >= keys[i + 1][0]) i++; return i ? mixFace(keys[i - 1][1], keys[i][1], clamp((t - keys[i][0]) / d)) : keys[0][1]; };
const alive = (p: Pose, t: number, k = 1): Pose => ({ ...p, spine: [p.spine[0] + 0.03 * k * Math.sin(t * 3.1), p.spine[1] + 0.05 * k * Math.sin(t * 1.3), p.spine[2] + 0.03 * k * Math.sin(t * 2.1)], head: [p.head[0] + 0.03 * k * Math.sin(t * 3.1 + 1), p.head[1] + 0.05 * k * Math.sin(t * 1.1), p.head[2] + 0.04 * k * Math.sin(t * 1.9)] });

export type Assets = { font: Font };
export const loadAssets = async (url: (p: string) => string): Promise<Assets> => ({ font: new FontLoader().parse(await (await fetch(url("holo/anton.typeface.json"))).json()) });

/** janelas com borrão de movimento de verdade */
const FAST: [number, number, number][] = [[1.15, 2.0, 4], [4.55, 5.35, 4], [wt(25) - 0.2, wt(30) + 0.45, 3], [S.passing, S.train, 3], [wt(41) - 0.12, wt(41) + 0.12, 4], [wt(47) - 0.05, wt(48) + 0.35, 4], [S.chega, S.chega + 0.4, 4], [S.hit - 0.4, S.hit + 0.1, 4], [S.up - 0.02, S.up + 0.7, 5], [S.end, S.end + 0.5, 4], [39.2, 39.95, 4]];
const SHAKES: [number, number][] = [[1.9, 1], [4.7, 0.5], [wt(25), 0.35], [wt(26), 0.35], [wt(27), 0.35], [wt(28) + 0.1, 0.35], [wt(30), 0.45], [wt(41), 0.9], [wt(48) + 0.3, 0.9], [S.phone + 0.75, 0.4], [S.phone + 1.35, 0.4], [S.phone + 2.0, 0.5], [S.chega, 1], [S.hit, 0.7], [S.up, 1.5], [S.end + 0.34, 0.8], [39.72, 0.8]];

export class Show {
  scene = new THREE.Scene(); cam = new THREE.PerspectiveCamera(40, 9 / 16, 0.05, 80); post: Post;
  hero: Stick; mom: Stick; crit: Stick[] = []; ledge = makeLedge(5.2);
  net: THREE.Mesh; nm = sheetMaterial(); shaft: THREE.Mesh; sm = shaftMaterial(); rays: THREE.Mesh; rm = raysMaterial(); floor: THREE.Mesh;
  key = new THREE.SpotLight(0xfff8ec, 60, 30, 0.5, 0.7, 1.4); rim = new THREE.DirectionalLight(0xffb84d, 1.1); hemi = new THREE.HemisphereLight(0xfff4e0, 0x201608, 0.35);
  ball = makeBall(); chain = makeChain(); trampo = makeRim(); shop: ReturnType<typeof makeShop>; bar = makeBar(); plane = makePlane(); bag = makeBag(); phone = makePhone();
  seg: Block[] = []; pile: Block[] = []; steps: Block[] = []; brand: Block; scr = new THREE.PointLight(0xdfe8ff, 0, 3, 1.5);
  motes: THREE.Points; mm = pointsMaterial(); burst: THREE.Points; bm = pointsMaterial(); dust: THREE.Points; dm = pointsMaterial();
  private sc = 0; private fx = { flash: 0, bloom: 0.62 };
  constructor(public r: THREE.WebGLRenderer, w: number, h: number, A: Assets) {
    r.setClearColor(0x000000, 1); r.shadowMap.enabled = true; r.shadowMap.type = THREE.PCFShadowMap; this.post = new Post(r, w, h);
    this.post.comp.uniforms.amb.value.set(0.0009, 0.0008, 0.0006); this.post.comp.uniforms.fcol.value.set(1, 0.72, 0.3); this.post.comp.uniforms.vig.value = 0.75; this.post.comp.uniforms.hue.value = 1; for (const q of [this.mm, this.bm, this.dm]) q.uniforms.round1.value = 1;
    const gt = glowTexture(); this.hero = new Stick("hero", gt); this.mom = new Stick("mom", gt); for (let i = 0; i < 4; i++) this.crit.push(new Stick("critic", gt));
    const g = new THREE.PlaneGeometry(2, 2, 240, 240); g.rotateX(-Math.PI / 2); { const a = g.attributes.position; const f = (u: number) => 10 * (0.24 * u + 0.76 * u * u * u); for (let i = 0; i < a.count; i++) a.setXYZ(i, f(a.getX(i)), 0, f(a.getZ(i))); } this.net = new THREE.Mesh(g, this.nm); this.net.frustumCulled = false; this.net.renderOrder = 1;
    this.shaft = new THREE.Mesh(new THREE.PlaneGeometry(40, 60), this.sm); this.shaft.position.z = -7; this.shaft.frustumCulled = false; this.rays = new THREE.Mesh(new THREE.PlaneGeometry(16, 16), this.rm); this.rays.renderOrder = -1;
    this.floor = new THREE.Mesh(new THREE.PlaneGeometry(40, 20), new THREE.MeshStandardMaterial({ color: 0x0c0b0a, roughness: 0.8 })); this.floor.rotation.x = -Math.PI / 2; this.floor.position.y = -1.55;
    this.key.castShadow = true; this.key.shadow.mapSize.set(1024, 1024); this.key.shadow.bias = -0.0006; this.key.shadow.radius = 5; this.key.shadow.camera.near = 2; this.key.shadow.camera.far = 24; this.rim.position.set(-3, 5, -6);
    const cache = new Map<string, THREE.BufferGeometry>(); const B = (t: string, bw: number, bh = 0.55, d = 0.55) => new Block(A.font, t, bw, bh, d, cache);
    for (let i = 0; i < 12; i++) this.seg.push(B("SEGUNDA", 1.5)); this.pile = [B("DEPOIS", 1.35), B("AMANHÃ", 1.4), B("SÓ MAIS UM", 1.6), B("TÔ CANSADO", 1.6), B("SEGUNDA", 1.45)];
    this.steps = ["SEGUNDA", "DEPOIS", "AMANHÃ", "TÔ CANSADO", "SÓ MAIS UM", "SEGUNDA", "NÃO DÁ"].map((s) => B(s, 1.9, 0.72, 0.9)); this.brand = B("VERSÃO X", 2.0, 0.75, 0.95);
    this.shop = makeShop(A.font);
    const pts = (n: number, m: THREE.ShaderMaterial, s0: number) => { const b = new THREE.BufferGeometry(); const a = new Float32Array(n * 4); let s = s0; for (let i = 0; i < a.length; i++) { s = (s * 16807) % 2147483647; a[i] = s / 2147483647; } b.setAttribute("position", new THREE.BufferAttribute(new Float32Array(n * 3), 3)); b.setAttribute("seed", new THREE.BufferAttribute(a, 4)); const p = new THREE.Points(b, m); p.frustumCulled = false; return p; };
    this.motes = pts(260, this.mm, 77); this.burst = pts(700, this.bm, 991); this.dust = pts(160, this.dm, 313); this.mm.uniforms.color.value.set(1, 0.72, 0.3); this.bm.uniforms.color.value.set(1.6, 0.85, 0.22); this.dm.uniforms.color.value.set(0.24, 0.22, 0.19); this.dm.uniforms.size.value = 1.7; this.dm.uniforms.gain.value = 0.8;
    this.scene.add(this.scr, this.key, this.key.target, this.rim, this.hemi);
    this.scene.add(this.hero.group, this.mom.group, ...this.crit.map((c) => c.group), this.ledge, this.net, this.shaft, this.rays, this.floor, this.ball.g, this.chain, this.trampo, this.shop.g, this.bar, this.plane, this.bag, this.phone.g, this.motes, this.burst, this.dust, this.brand.g, ...this.seg.map((b) => b.g), ...this.pile.map((b) => b.g), ...this.steps.map((b) => b.g));
  }
  // ------------------------------------------------------------- apoio ---
  private on(...o: THREE.Object3D[]) { for (const x of o) x.visible = true; }
  private look(p: number[], q: number[], fov: number, t: number, hand = 1) {
    let sx = 0, sy = 0; for (const [a, k] of SHAKES) { const h = hit(t, a, 7) * k * 0.07; if (h > 0.0005 && t - a < 1) { sx += h * Math.sin((t - a) * 71); sy += h * Math.cos((t - a) * 83); } }
    this.cam.fov = fov; this.cam.updateProjectionMatrix(); this.cam.projectionMatrix.elements[9] -= 2 * this.lift(t); this.cam.projectionMatrixInverse.copy(this.cam.projectionMatrix).invert(); this.cam.position.set(p[0] + 0.02 * hand * Math.sin(t * 1.3) + sx, p[1] + 0.015 * hand * Math.sin(t * 1.7 + 1) + sy, p[2]); this.cam.up.set(sx * 0.25, 1, 0); this.cam.lookAt(q[0] + sx * 0.6, q[1] + sy * 0.6, q[2]);
  }
  /** sobe a imagem (fração da altura) para a ação não ficar atrás da legenda */
  private lift(t: number) { const x = wt(41) + 0.02; const T: [number, number][] = [[S.up, 0.02], [S.end, 0.03], [S.low, 0], [wt(76) - 0.05, 0.05], [S.ball, 0.06], [S.chega, 0.055], [S.phone, 0.05], [S.trip, 0.08], [S.shop, 0.08], [x, 0.2], [S.train, 0.1], [S.passing, 0.09], [S.monday, 0.08], [6.46, 0.03], [4.66, 0.06], [1.9, 0.02], [0, 0.04]]; T.sort((a, b) => b[0] - a[0]); const v = T.find(([a]) => t >= a)![1]; return t >= x && t < x + 0.25 ? lerp(0.1, 0.2, k01(t, x, x + 0.25, oc)) : v; }
  private lights(x: number, y: number, z: number, k = 1) { this.key.position.set(x + 2.4, y + 6.5, z + 5.5); this.key.target.position.set(x, y + 0.6, z); this.key.target.updateMatrixWorld(); this.key.intensity = 52 * k; this.shaft.position.x = 0; this.shaft.position.y = y; }
  private pool(x: number, z: number, r: number, k: number) { this.nm.uniforms.pool.value.set(x, z, r, k); }
  private shadow(x: number, z: number, r: number, k: number) { if (this.sc < 4) (this.nm.uniforms.sh.value as THREE.Vector4[])[this.sc++].set(x, z, r, k); }
  private boom(t: number, a: number, o: number[], p: number, m = this.bm, pts = this.burst) { if (t < a) return; this.on(pts); m.uniforms.burst.value = t - a; m.uniforms.origin.value.set(o[0], o[1], o[2]); m.uniforms.power.value = p; }
  private puff(t: number, a: number, o: number[], p = 2) { this.boom(t, a, o, p, this.dm, this.dust); }
  private put(b: Block, x: number, y: number, z: number, rx = 0, ry = 0, rz = 0, lit = 0, flash = 0) { b.g.visible = true; b.txt.visible = true; b.g.position.set(x, y, z); b.g.rotation.set(rx, ry, rz); b.lit(lit, flash); }
  private critics(t: number, x: number, y: number, z: number, pose: (i: number) => Pose, face: (i: number) => Face3, look?: THREE.Vector3, gap = 0.95, ry = 0, sc = 1) {
    this.on(this.ledge); this.ledge.position.set(x, y, z); this.ledge.scale.x = 1; this.crit.forEach((c, i) => { c.group.visible = true; const bob = Math.abs(Math.sin(t * (7 + i * 0.6) + i * 1.7)); const f = face(i); c.group.position.set(x + (i - 1.5) * gap, y + (f === F.laugh ? 0.05 * bob : 0), z + (i % 2 ? 0.1 : -0.12)); c.group.scale.setScalar(sc); c.group.rotation.set(0, ry + 0.12 * (1.5 - i), 0); c.pose(alive(pose(i), t + i * 1.9, 1.3), true, look, 0.75); c.face(f, t, i); });
  }

  frame(t: number) {
    const w = FAST.find(([a, b]) => t >= a && t < b); const n = w ? w[2] : 1;
    this.set(t);
    const seg = this.shot(t);
    this.post.render(this.scene, this.cam, { time: t, flash: this.fx.flash, bloom: this.fx.bloom }, n > 1 ? { n, at: (k) => { const q = t + (k * 0.62) / 60; this.set(this.shot(q) === seg ? q : t); } } : undefined);
  }
  private cuts = [1.9, 4.66, 6.46, S.monday, S.passing, S.train, S.shop, S.trip, S.phone, S.chega, S.ball, wt(76) - 0.05, S.low, S.up, S.end];
  private shot(t: number) { return this.cuts.filter((c) => t >= c).length; }

  private set(t: number) {
    for (const o of this.scene.children) if (!(o as THREE.Light).isLight && o !== this.key.target) o.visible = false;
    this.on(this.net, this.shaft, this.motes); this.sc = 0; (this.nm.uniforms.sh.value as THREE.Vector4[]).forEach((s) => s.set(0, 0, 1, 0));
    for (const s of [this.hero, this.mom, ...this.crit]) { s.group.position.set(0, 0, 0); s.group.rotation.set(0, 0, 0); s.group.scale.setScalar(1); s.body.scale.setScalar(1); s.head.scale.setScalar(1); }
    const n = this.nm.uniforms; n.cell.value = 0.24; n.thick.value = 0.055; n.fill.value = 1; n.rad.value = 99; n.heat.value = 0; n.line.value = 1; n.fogD.value = 7; n.dent.value.set(0, 0, 0, 1); n.pulse.value.set(0, 0, 0, 0); n.ball.value.set(0, 0, 0); n.scroll.value.set(0, 0); this.net.position.set(0, 0, 0);
    this.sm.uniforms.k.value = 1; this.rm.uniforms.k.value = 0; this.rm.uniforms.time.value = t; this.scr.intensity = 0; this.hemi.intensity = 0.35; this.rim.intensity = 1.1; this.hero.glow(1);
    const m = this.mm.uniforms; m.time.value = t; m.size.value = 0.85; m.gain.value = 0.55; m.vel.value.set(0.03, 0.09, 0); m.box.value.set(7, 7, 7); m.origin.value.set(0, 2, 0);
    for (const q of [this.bm, this.dm]) q.uniforms.time.value = t; this.bm.uniforms.size.value = 1; this.fx.flash = 0; this.fx.bloom = 0.62; this.plane.scale.setScalar(1);
    if (t < 6.46) this.open(t); else if (t < S.monday) this.you(t); else if (t < S.passing) this.monday(t); else if (t < S.train) this.passing(t); else if (t < S.shop) this.train(t); else if (t < S.trip) this.shopS(t); else if (t < S.phone) this.trip(t); else if (t < S.chega) this.phoneS(t); else if (t < S.ball) this.chega(t); else if (t < S.low) this.ballS(t); else if (t < S.end) this.launch(t); else this.final(t);
  }

  // -------------------------------------------------------------- cenas ---
  private open(t: number) {
    const HIT = 1.9, LOW = 3.95, UP = 4.66; const R = 0.55; const n = this.nm.uniforms; n.rad.value = 2.32; n.cell.value = 0.15; this.on(this.trampo, this.floor, this.ball.g);
    const fall = clamp((t - 1.15) / (HIT - 1.15)); const D = t < HIT ? 0 : t < LOW ? 1.28 * (1 - Math.pow(1 - clamp((t - HIT) / (LOW - HIT)), 3)) : t < UP ? 1.28 * (1 - Math.pow(clamp((t - LOW) / (UP - LOW)), 2.6)) : 0;
    const y = t < 1.15 ? 4.35 + 0.03 * Math.sin(t * 2) : t < HIT ? lerp(4.35, R, fall * fall) : t < UP ? R - D : R + 7.6 * (t - UP) - 0.9 * (t - UP) ** 2;
    this.ball.g.position.set(t < 1.15 ? 0.05 * Math.sin(t * 2.2) : 0, y, 0); this.ball.g.rotation.set(t < UP ? 0 : (t - UP) * 3.4, 0, t < 1.15 ? 0.04 * Math.sin(t * 2.2) : 0);
    const ten = t > 3.1 ? k01(t, 3.1, UP, iq) * (t < UP ? 1 : hit(t, UP, 4)) : 0; n.heat.value = ten; this.ball.gm.emissiveIntensity = 0.5 + 1.2 * ten;
    n.dent.value.set(0, 0, D * 1.02, 0.62); if (t >= HIT && t < UP) n.ball.value.set(R + 0.01, y, 0); if (t >= HIT && t < UP) n.pulse.value.set(0, 0, t - HIT, 0.1); if (t >= UP) n.pulse.value.set(0, 0, t - UP, 0.42);
    if (t < 1.6) { this.on(this.chain); this.chain.position.set(this.ball.g.position.x, t < 1.15 ? y + R + 0.2 : 5.1 + 7 * (t - 1.15), 0); this.chain.rotation.z = t < 1.15 ? -0.02 * Math.sin(t * 2.2) : 0.15 * Math.sin((t - 1.15) * 20); }
    // herói: olha pra cima, percebe, mergulha pra fora
    this.on(this.hero.group); const J0 = 1.42, J1 = 1.92; const j = clamp((t - J0) / (J1 - J0)); const hx = lerp(0, 1.05, j), hz = lerp(0, t < HIT ? 0.5 : 0.5, j);
    const target = this.ball.g.position.clone(); const HF: Key<Face3>[] = [[0, F.neutral], [0.55, { ...F.neutral, open: 1.2 }], [0.98, F.scared], [2.2, F.neutral], [3.3, { ...F.neutral, open: 1.25, brow: 0.4 }], [UP, F.scared], [5.5, { ...F.neutral, brow: 0.3 }]];
    this.hero.glow(0.9);
    if (t < HIT) {
      this.hero.pose(alive(track([[0, P.idle], [0.5, P.lookUp], [1.05, P.panic], [J0, P.dive]], t, 0.2), t), j <= 0, t > 0.45 ? target : V(0, 1.5, 6), 0.9 * k01(t, 0.4, 0.65)); this.hero.face(ftrack(HF, t), t);
      this.hero.group.position.set(hx, j > 0 ? 1.15 * 4 * j * (1 - j) * 0.55 : 0.03 * Math.abs(Math.sin(t * 34)) * k01(t, 1.05, 1.1), hz); this.shadow(hx, hz, 0.34, 0.75); this.shadow(0, 0, 0.75, 0.8 * fall * fall);
      this.critics(t, 0, 2.15, -3.4, (i) => (t < 0.9 ? (i % 2 ? P.mockP : P.cross) : i % 2 ? P.mockP : P.cheer), () => F.laugh, t < 1.15 ? this.hero.world(V(0, 1.3, 0)) : target);
      this.look([0.55, 1.75, 8.6 - 0.35 * t], [0.05, 2.2, 0], 41, t); this.lights(0, 0, 0, 1.1); this.pool(0, 0, 2.6, 0.9);
    } else if (t < UP) {
      const bounce = Math.exp(-(t - HIT) * 3) * Math.sin((t - HIT) * 14) * 0.12;
      this.hero.group.position.set(0.15, 0.1 + bounce, -2.62); this.hero.pose(alive(track([[HIT, P.panic], [2.35, P.peek], [3.6, P.peek]], t, 0.35), t), true, target, 0.85); this.hero.face(ftrack(HF, t), t);
      const k = k01(t, HIT, UP, ease.inOutSine); this.look([lerp(0.75, -0.35, k), lerp(2.5, 2.15, k), lerp(4.6, 3.75, k)], [0, lerp(0.45, 0.02, k), -0.7], 42, t); this.lights(0, 0, 0, 1); this.pool(0, 0, 2.2, 0.8); this.puff(t, HIT, [0, 0.05, 0], 2.2);
    } else {
      const u = t - UP; this.hero.group.position.set(1.05, 0.02 + 0.28 * Math.max(0, Math.sin(Math.min(Math.PI, u * 7))), 0.9); this.hero.group.rotation.y = -0.5; this.hero.pose(alive(track([[UP, P.panic], [UP + 0.5, P.lookUp]], t, 0.3), t), true, target.clone().setY(Math.min(target.y, 9)), 0.9); this.hero.face(ftrack(HF, t), t); this.shadow(1.05, 0.9, 0.34, 0.7);
      this.critics(t, 0, 2.15, -3.4, () => (u < 0.25 ? P.cross : P.shockP), () => (u < 0.2 ? F.laugh : F.scared), target); this.boom(t, UP, [0, 0.1, 0], 3.2);
      const k = k01(t, UP, UP + 0.6, oc); this.look([0.4, 1.1, 8.3], [0.05, lerp(1.6, 2.5, k), 0], 42, t); this.lights(0, 0, 0, 1.05); this.pool(0, 0, 2.6, 0.9 + hit(t, UP, 3));
    }
  }
  private you(t: number) {
    const Y = wt(22); this.on(this.hero.group); const turn = k01(t, wt(19) - 0.1, wt(19) + 0.35); const poi = Y - 0.12; const p = k01(t, poi, poi + 0.25, oc);
    this.hero.pose(alive(track([[6.4, P.lookUp], [wt(19) - 0.1, P.idle], [poi, P.pointCam]], t, 0.24, 1.8), t, 0.7), true, V(lerp(0.3, 0.15, turn), lerp(5, 1.72, turn), lerp(1.2, 6, turn)), 0.92);
    this.hero.face(ftrack([[6.4, { ...F.neutral, brow: 0.3, open: 1.15 }], [wt(19), { ...F.neutral, open: 0.9 }], [Y - 0.1, F.determined]], t), t); this.hero.glow(lerp(0.55, 1.05, p)); this.shadow(0, 0, 0.36, 0.8);
    this.lights(0, 0, 0, lerp(0.35, 0.8, p)); this.pool(0, 0, 1.6, lerp(0.5, 1.3, p)); this.sm.uniforms.k.value = lerp(0.25, 1.1, p); const k = k01(t, 6.46, Y - 0.1, ease.inOutSine);
    this.look([lerp(0.5, 0.18, k) - 0.05 * p, lerp(1.35, 1.52, k), lerp(4.3, 3.3, k) - 0.75 * p], [0.02, lerp(1.62, 1.42, k), 0], 38, t); this.boom(t, Y, [0, 1.25, 0.2], 1.8);
  }
  private readonly beats = [wt(25), wt(26), wt(27), wt(28) + 0.1, wt(30)];
  private monday(t: number) {
    this.on(this.hero.group); const b = this.beats; const nC = b.filter((x) => t >= x).length; const load = b.reduce((a, x) => a + k01(t, x, x + 0.18, oc), 0) / 5; const dip = b.reduce((a, x) => a + hit(t, x, 11) * (t - x < 0.5 ? 1 : 0), 0);
    const dent = 0.1 + 0.5 * load + 0.1 * dip; this.nm.uniforms.dent.value.set(0, 0, dent, 1.25); this.nm.uniforms.heat.value = 0.05;
    const low = clamp(0.12 * nC + 0.35 * dip + (nC >= 5 ? 0.25 : 0)); const trem = 0.012 * Math.max(0, nC - 2) * Math.sin(t * 60);
    this.hero.group.position.set(trem, -dent + 0.02, 0); const pose = mixPose(t < b[0] - 0.05 ? mixPose(P.fistUp, P.carry, k01(t, b[0] - 0.22, b[0] - 0.05)) : P.carry, P.carryLow, low);
    this.hero.pose(alive(t < b[0] - 0.3 ? mixPose(P.idle, P.fistUp, k01(t, S.monday, S.monday + 0.25, oc)) : pose, t, 0.6), true, V(0, nC > 2 ? 3 : 2, 6), 0.6); this.hero.face(ftrack([[S.monday, F.happy], [b[1], F.determined], [b[2] + 0.05, F.strain]], t), t); this.shadow(0, 0, 0.5, 0.85);
    const hy = this.hero.headP.y + 0.23 - dent; const sway = 0.035 * nC * Math.sin(t * 5.2) * load;
    b.forEach((x, i) => { const f = clamp((t - (x - 0.3)) / 0.3); if (f <= 0) return; const rest = hy + 0.29 + i * 0.565; const y = lerp(rest + 5, rest, f * f); this.put(this.seg[i], trem + sway * (i + 1) * 0.55 + (i % 2 ? 0.07 : -0.05), y, 0, 0, (i % 2 ? 0.12 : -0.1), -sway * 0.9 + (1 - f) * 0.3 * (i % 2 ? 1 : -1), 0, 0.5 * hit(t, x, 10)); });
    this.puff(t, b[Math.max(0, nC - 1)], [0, hy + 0.25 + Math.max(0, nC - 1) * 0.56, 0.2], 1.4); this.hero.glow(1.1 - 0.35 * load); const k = k01(t, S.monday, S.passing, ease.inOutSine);
    this.look([lerp(0.9, -0.5, k), lerp(1.7, 2.1, k), lerp(6.0, 8.6, k)], [0, lerp(1.6, 2.1, k), 0], 41, t); this.lights(0, 0.6, 0, 1); this.pool(0, 0, 2.6, 0.9);
  }
  private passing(t: number) {
    const u = t - S.passing; const d = S.train - S.passing; this.on(this.hero.group); const z0 = u * (9 + 4 * u);
    this.hero.pose(alive(track([[S.passing - 1, P.carryLow], [S.passing + 0.02, P.shrug], [wt(34), P.idle], [wt(35), P.slump]], t, 0.35), t), true, V(Math.sin(t * 9) * 3, 1.2, 4), 0.75 * (1 - k01(t, wt(35), wt(35) + 0.3))); this.hero.face(ftrack([[S.passing, F.scared], [wt(34), F.sad]], t), t); this.shadow(0, 0, 0.36, 0.8);
    this.seg.forEach((b, i) => { const z = -17 + ((i * 2.05 + z0) % 24.6); if (z > 6 || z < -16.5) return; const s = i % 2 ? 1 : -1; this.put(b, s * (1.35 + 0.25 * ((i * 5) % 3)), 0.55 + 0.95 * ((i * 7) % 4), z, 0.05 * Math.sin(i + t * 3), -s * 0.75, 0.08 * Math.sin(i * 2 + t * 2), 0); });
    this.nm.uniforms.scroll.value.set(0, -z0); this.hero.glow(lerp(0.8, 0.35, u / d)); this.mm.uniforms.vel.value.set(0, 0, 0.9); this.look([lerp(-0.4, 0.3, u / d), 1.35, lerp(5.8, 4.4, u / d)], [0, 1.25, 0], 42, t); this.lights(0, 0, 0, lerp(1, 0.6, u / d)); this.pool(0, 0, 2.2, lerp(0.8, 0.35, u / d)); this.sm.uniforms.k.value = lerp(0.9, 0.4, u / d);
  }
  private train(t: number) {
    const X = wt(41) + 0.02; this.on(this.hero.group, this.bar); const sq = t < X ? 0 : 1; const tr = t < X ? k01(t, wt(39), X) : 0; const jit = tr * 0.035 * Math.sin(t * 70);
    const p = track([[S.train, P.rack], [wt(37) - 0.1, P.press], [wt(38) + 0.1, P.rack], [wt(39) + 0.05, P.press]], t, 0.24); const bend = mixPose(p, P.carryLow, t > wt(39) + 0.3 ? 0.55 * tr : 0);
    const D = sq ? 0.3 * (1 + 0.5 * Math.exp(-(t - X) * 5) * Math.cos((t - X) * 17)) : 0.08 + 0.1 * tr; this.nm.uniforms.dent.value.set(0, 0, D, 1.1);
    this.hero.head.scale.setScalar(1); this.hero.pose(alive(sq ? P.squash : bend, t, 0.5), true, sq ? V(0, 0.9, 6) : V(0, 1.8, 6), sq ? 1 : 0.7); this.hero.group.position.set(jit, -D + 0.02, 0); this.hero.group.rotation.y = 0.32; const s = sq ? 0.36 + 0.16 * Math.exp(-(t - X) * 9) * Math.cos((t - X) * 30) : 1; this.hero.body.scale.set(sq ? 1.3 : 1, s, sq ? 1.2 : 1); if (sq) this.hero.head.scale.set(1 / 1.3, 0.8 / s, 1 / 1.2);
    this.hero.face(ftrack([[S.train, F.determined], [wt(37), F.joy], [wt(38), F.determined], [wt(39) + 0.1, F.strain], [X, F.dead]], t, 0.06), t); this.shadow(0, 0, sq ? 0.75 : 0.42, 0.85);
    if (!sq) { const a = this.hero.world(this.hero.hands.L), b = this.hero.world(this.hero.hands.R); this.bar.position.copy(a).add(b).multiplyScalar(0.5); this.bar.rotation.set(0, Math.atan2(-(a.z - b.z), a.x - b.x), Math.atan2(a.y - b.y, Math.hypot(a.x - b.x, a.z - b.z)) + tr * 0.1 * Math.sin(t * 23), "YXZ"); } else { this.bar.position.set(0, -D + 0.36, -0.1); this.bar.rotation.set(0, 0.32, 0.05 * Math.exp(-(t - X) * 4) * Math.sin((t - X) * 25)); }
    this.puff(t, X, [0, -0.1, 0.2], 3); this.hero.glow(sq ? 0.25 : 0.95); const k = k01(t, S.train, S.shop, ease.inOutSine); this.look([lerp(-0.9, -0.2, k), lerp(1.0, 1.15, k), lerp(5.4, 4.8, k)], [0, lerp(1.35, sq ? 0.7 : 1.25, k), 0], 41, t); this.lights(0, 0, 0, 1); this.pool(0, 0, 2.4, 0.9);
  }
  private shopS(t: number) {
    const T0 = wt(47) - 0.12, T1 = T0 + 0.46; this.on(this.hero.group, this.shop.g); const off = wt(45); const fl = t < off ? 1 : t < off + 0.45 ? (Math.sin(t * 71) * Math.sin(t * 43) > 0.05 ? 0.9 : 0.1) : 0.05;
    this.shop.glass.emissiveIntensity = 1.0 * fl; this.shop.sign.emissiveIntensity = 0.05 + 1.0 * fl; const f = clamp((t - T0) / (T1 - T0)); const ang = (Math.PI / 2) * (f < 1 ? Math.pow(f, 2.3) : 1) + (t < T0 && t > off + 0.3 ? 0.03 * Math.sin(t * 30) : 0); const pop = spr(t - S.shop + 0.12, 16, 0.55);
    this.shop.g.position.set(0, 0.04, -1.15); this.shop.g.rotation.set(ang, 0, 0); this.shop.g.scale.set(1, Math.max(0.02, pop), 1);
    this.hero.group.position.set(0, 0, 0.02); this.hero.pose(alive(track([[S.shop, P.proud], [wt(43) - 0.1, P.tada], [off + 0.2, P.idle], [T1 + 0.12, P.shrug]], t, 0.22, 1.6), t), true, t > off && t < T0 ? V(0.5, 4, -1) : V(0.2, 1.6, 6), 0.8 * (t > off && t < T0 ? 0.75 : 1)); this.hero.face(ftrack([[S.shop, F.joy], [off + 0.1, F.scared], [T1 + 0.05, { ...F.bored, brow: 0.6 }]], t), t); this.shadow(0, 0.02, 0.36, 0.8);
    this.puff(t, T1, [0, 0.05, 1.4], 3.4); this.nm.uniforms.pulse.value.set(0, 1, Math.max(0, t - T1), t > T1 ? 0.12 : 0); this.hero.glow(lerp(0.4, 1, fl)); const k = k01(t, S.shop, S.trip, ease.inOutSine); this.look([lerp(-1.1, 0.5, k), lerp(1.4, 2.1, k), lerp(7.6, 7.0, k)], [0, lerp(1.6, 1.35, k), 0], 41, t); this.lights(0, 0, 0, 0.7 + 0.3 * fl); this.pool(0, 0.4, 2.6, 0.4 + 0.7 * fl); this.sm.uniforms.k.value = 0.4 + 0.6 * fl;
  }
  private trip(t: number) {
    const k = k01(t, S.trip, S.phone, (x) => x); this.on(this.hero.group, this.mom.group, this.bag, this.plane); const px = lerp(-4.4, 3.6, k); this.plane.position.set(px, lerp(3.6, 5.3, k), -4.6); this.plane.rotation.set(0.25, 0.1, 0.13); this.plane.scale.setScalar(0.85);
    const pw = this.plane.position; const g = wt(56) - 0.1; const back = k01(t, g, g + 0.2);
    this.mom.group.position.set(-0.62, 0, 0.05); this.mom.group.scale.setScalar(0.9); this.mom.group.rotation.y = 0.15; const wv = alive(P.wave, t); wv.aL = L([0.95, 0.25, 0.1], [0.35 + 0.45 * Math.sin(t * 13), 1, 0.1]); this.mom.pose(mixPose(mixPose(P.idle, wv, k01(t, S.trip + 0.1, S.trip + 0.35)), P.proud, back), true, pw.clone().lerp(V(0.75, 1.6, 0.8), back), 0.85); this.mom.face(ftrack([[S.trip, F.joy], [g, { ...F.sad, brow: -0.5, open: 0.8 }]], t), t, 3);
    this.hero.group.position.set(0.62, 0, 0); this.hero.group.rotation.y = -0.12; this.hero.pose(alive(track([[S.trip, P.tada], [wt(53), P.idle], [g, P.neck]], t, 0.28), t), true, back > 0.5 ? V(1.6, 0.4, 5) : pw, 0.8); this.hero.face(ftrack([[S.trip, F.happy], [wt(53), { ...F.neutral, brow: 0.5 }], [g, F.sad]], t), t); this.hero.glow(0.7 - 0.25 * back); this.bag.position.set(-0.02, 0, 0.5); this.bag.rotation.y = -0.25; this.bag.scale.setScalar(0.9);
    this.shadow(-0.62, 0.05, 0.4, 0.8); this.shadow(0.62, 0, 0.36, 0.8); this.shadow(-0.02, 0.5, 0.26, 0.8); this.look([lerp(0.5, -0.2, k), 1.35, lerp(6.6, 5.6, k)], [0, lerp(1.95, 1.75, k), 0], 41, t); this.lights(0, 0, 0, 1.05); this.pool(0, 0.2, 2.4, 0.85);
  }
  private phoneS(t: number) {
    const T = [S.phone + 0.75, S.phone + 1.35, S.phone + 2.0]; const k = k01(t, S.phone, S.chega, (x) => x); let D = 0.85; for (const x of T) D += 0.24 * spr(t - x, 13, 0.4); this.on(this.hero.group, this.phone.g); const dent = this.nm.uniforms.dent.value as THREE.Vector4; dent.set(0, 0, D, 0.95); this.nm.uniforms.cell.value = 0.17;
    this.hero.pose(alive({ ...P.sunk, spine: [0.45, 0, 0], head: [0.35, 0, 0] }, t, 0.4), false); this.hero.group.position.set(0, -D - this.hero.hip.y + 0.13, -0.12); this.hero.face({ ...F.bored, py: -1 }, t); this.hero.group.updateMatrixWorld(true);
    const h = this.hero.world(this.hero.hands.R), hd = this.hero.world(this.hero.headP); this.phone.g.position.copy(h).add(V(0.03, 0.1, 0.02)); this.phone.g.lookAt(hd); this.phone.s.emissiveIntensity = 1.5 + 0.35 * Math.sin(t * 17);
    const pos = [[-1.0, -0.35], [0.2, -1.15], [0, -0.12]]; T.forEach((x, i) => { const f = clamp((t - (x - 0.32)) / 0.32); if (f <= 0) return; const [bx, bz] = pos[i]; const hat = i === 2; const rest = hat ? hd.y + 0.5 : sheetH(bx, bz, dent) + 0.3; const e = 0.05; const nx = (sheetH(bx - e, bz, dent) - sheetH(bx + e, bz, dent)) / (2 * e); const nz = (sheetH(bx, bz - e, dent) - sheetH(bx, bz + e, dent)) / (2 * e); this.put(this.pile[i], bx, lerp(rest + 4.5, rest, f * f), bz, hat ? 0 : nz * 0.6 * f, 0.62 - i * 0.06, hat ? 0.07 * f + 0.02 * Math.sin(t * 5) : -nx * 0.5 * f, 0, 0.4 * hit(t, x, 9)); });
    this.puff(t, T[T.filter((x) => t >= x).length - 1] ?? 99, [0.6, -0.3, 0], 1.8); this.hero.glow(0.06); this.hemi.intensity = 0.28; const a = lerp(0.85, 0.42, k); const R = lerp(4.9, 4.4, k); this.on(this.scr); this.scr.position.copy(this.phone.g.position).lerp(hd, 0.35); this.scr.intensity = 0.55 + 0.1 * Math.sin(t * 17) + 0.07 * Math.sin(t * 31); this.look([Math.sin(a) * R, lerp(2.15, 1.75, k), Math.cos(a) * R], [-0.2, lerp(0.05, -0.1, k), -0.3], 41, t); this.lights(0, -0.3, 0, 0.5); this.pool(0, 0, 1.6, 0.25); this.sm.uniforms.k.value = 0.25;
  }
  private chega(t: number) {
    const u = t - S.chega; this.on(this.hero.group); const ig = k01(t, S.chega, S.chega + 0.12, oc); this.hero.glow(lerp(0.1, 1.35, ig) + 1.2 * hit(t, S.chega, 5)); this.nm.uniforms.pulse.value.set(0, 0, u, 0.24); this.nm.uniforms.heat.value = 0.9 * hit(t, S.chega, 2.2); this.nm.uniforms.dent.value.set(0, 0, 0.25 * Math.exp(-u * 3) + 0.04, 1);
    this.hero.pose(alive(track([[S.chega, P.smash], [wt(66) - 0.1, P.idle], [wt(68), P.fistsDown]], t, 0.42, 1.2), t, 0.7), true, V(0, 1.45, 6), 0.8); this.hero.face(ftrack([[S.chega, { ...F.strain, open: 0.7, mouthOpen: 1, mouth: -0.2 }], [wt(64), F.determined]], t), t); this.shadow(0, 0, 0.4, 0.8);
    if (u < 0.55) { this.on(this.phone.g); this.phone.g.position.set(0.25 + 1.3 * u, 0.55 + 3.4 * u - 5 * u * u, 0.6 + 7.5 * u); this.phone.g.rotation.set(u * 19, u * 11, u * 7); this.phone.s.emissiveIntensity = 1.5; }
    this.critics(t, 0, 2.55, -3.6, (i) => (t < wt(69) ? (i % 2 ? P.mockP : P.cross) : i % 2 ? P.cross : P.shockP), () => (t < wt(66) + 0.15 ? F.laugh : { ...F.neutral, brow: 0.5, open: 1.25 }), V(0, 1.2, 0)); this.boom(t, S.chega, [0, 1.1, 0.2], 4); this.on(this.rays); this.rays.position.set(0, 1.1, -2.2); this.rm.uniforms.k.value = 0.5 * hit(t, S.chega, 3); this.fx.flash = 0.08 * hit(t, S.chega, 14);
    const k = k01(t, S.chega, S.ball, oc); this.look([lerp(0.5, -0.45, k), lerp(0.55, 0.95, k), lerp(4.2, 5.6, k)], [0, lerp(1.0, 1.85, k), 0], 42, t); this.lights(0, 0, 0, lerp(0.7, 1.1, ig)); this.pool(0, 0, 2.6, 0.5 + 0.7 * ig); this.sm.uniforms.k.value = 0.4 + 0.9 * ig;
  }
  private ballS(t: number) {
    const R = 0.55; this.on(this.ball.g); const h = S.hit; const fall = clamp((t - (h - 0.6)) / 0.6); const D = 2.35 * k01(t, h, wt(82), (x) => 1 - Math.pow(1 - x, 2.1)); const n = this.nm.uniforms; n.dent.value.set(0, 0, D, 0.72); n.cell.value = 0.18; n.thick.value = 0.065; if (t > h) n.pulse.value.set(0, 0, t - h, 0.12);
    const force = k01(t, wt(78), wend(83)); const y = t < h ? lerp(2.5 - 0.3 * k01(t, S.ball, h - 0.6), R, fall * fall) : R - D; if (t >= h) n.ball.value.set(R + 0.012, y, 0); this.ball.g.position.set(0, y, 0); this.ball.g.rotation.set(0.1, 0.25, 0); this.ball.gm.emissiveIntensity = 0.6 + 2.2 * force; n.heat.value = 0.25 * k01(t, h, wt(76)) + 1.05 * force; this.shadow(0, 0, 0.8, 0.8 * fall * (t < h ? 1 : 0));
    if (t < wt(76) - 0.05) { const k = k01(t, S.ball, wt(76), ease.inOutSine); this.look([lerp(0.6, 1.4, k), lerp(1.7, 2.0, k), lerp(5.6, 4.4, k)], [0, lerp(1.5, -0.35, k01(t, h - 0.2, wt(76))), 0], 42, t); this.lights(0, 0.4, 0, 1.1); this.pool(0, 0, 2.4, 0.9); this.puff(t, h, [0, 0.05, 0], 2.2); }
    else { n.fill.value = 0; n.nearFade.value = 1.4; const k = k01(t, wt(76), S.low, ease.inOutSine); const s = force * 0.014; this.look([Math.sin(0.5 + k * 0.9) * 4.1 + s * Math.sin(t * 80), lerp(-2.5, -3.1, k), Math.cos(0.5 + k * 0.9) * 4.1], [0, lerp(-0.9, -1.55, k), 0], 43, t); this.lights(0, -1.8, 0, 1); this.key.position.set(3, -0.5, 6); this.sm.uniforms.k.value = 0.6 + force; this.mm.uniforms.origin.value.set(0, -1.5, 0); }
  }
  private launch(t: number) {
    const up = S.up, u = t - up, D0 = 1.7; const n = this.nm.uniforms; this.on(this.hero.group); n.cell.value = 0.18; n.thick.value = 0.065;
    if (u < 0) {
      const ten = k01(t, wt(88) - 0.1, up, iq); const D = D0 + 0.5 * ten; n.dent.value.set(0, 0, D, 1.35); n.heat.value = 0.12 + 1.0 * ten; const j = 0.014 * ten * Math.sin(t * 95); const low = 0.75 + 0.25 * ten; this.hero.group.position.set(j, -D + 0.03, 0); this.hero.group.rotation.y = 0.2; this.hero.pose(alive(mixPose(P.carry, P.carryLow, low), t, 0.4), true, V(0.4, ten > 0.3 ? 0.5 : -2, 5), 0.8); this.hero.face(ftrack([[S.low, F.strain], [wt(88) - 0.05, F.determined]], t), t); this.hero.glow(0.7 + 1.3 * ten);
      const hy = this.hero.headP.y + 0.24 - D; [4, 0, 1].forEach((q, i) => this.put(this.pile[q], j * (i + 1) + (i % 2 ? 0.08 : -0.06), hy + 0.29 + i * 0.565, 0, 0, 0.2 + (i % 2 ? 0.12 : -0.1), 0.02 * Math.sin(t * 4 + i) * (1 - ten), clamp(ten * 4 - i * 0.7), 0.35 * ten));
      const k = k01(t, S.low, up, ease.inOutSine); this.look([lerp(1.3, 0.35, k), lerp(2.7, 1.8, k), lerp(6.7, 6.0, k)], [0, lerp(-0.1, -0.5, k), 0], 42, t); this.lights(0, -0.4, 0, 0.8); this.pool(0, 0, 1.8, 0.4 + 0.8 * ten); n.fill.value = 1; this.sm.uniforms.k.value = 0.4 + 0.9 * ten; return;
    }
    const y = -D0 + 8.6 * (1 - Math.exp(-u * 2.6)) + 0.35 * u; const top = -D0 + 8.1; n.pulse.value.set(0, 0, u, 0.6); n.dent.value.set(0, 0, 1.8 * Math.exp(-u * 16) * Math.cos(u * 30), 0.8); n.heat.value = 1.2 * Math.exp(-u * 3); n.pool.value.set(0, 0, 3, 1.4);
    this.hero.group.position.set(0, y, 0.4); this.hero.group.rotation.y = -0.12 + 6.283 * k01(t, up + 0.05, up + 0.75, oc); this.hero.pose(mixPose(P.carryLow, P.win, k01(t, up, up + 0.14, oc)), false, V(0.5, y + 2.2, 7), 1);  this.hero.face({ brow: -0.65, open: 1, mouth: 1, mouthOpen: 0.9 }, t); this.hero.glow(1.4);
    // os pesos viram degraus de ouro ao redor dele
    this.steps.forEach((b, i) => { const s = i % 2 ? 1 : -1; const a0 = up + 0.03 * i; const k = k01(t, a0, a0 + 0.55, oc); const ty = top - 2.7 + i * 0.86; this.put(b, lerp(0, s * (1.02 + 0.08 * (i % 3)), k), lerp(-D0 + 1, ty + 0.05 * Math.sin(t * 2 + i), k), lerp(0, -1.7, k), (1 - k) * 2.6 * s, (1 - k) * 2 - s * 0.2, (1 - k) * 3 * s, k01(t, a0 + 0.1, a0 + 0.35), 0.9 * hit(t, a0 + 0.35, 6)); });
    this.boom(t, up, [0, 0, 0], 9); this.on(this.rays); this.rays.position.set(0, y + 0.6, -3.4); this.rays.scale.setScalar(1.15); this.rm.uniforms.k.value = 0.5 + 0.9 * hit(t, up, 3); this.fx.flash = 0.5 * hit(t, up, 14); this.fx.bloom = 0.75; const kc = k01(t, up, up + 0.32, oc); const cy = lerp(-0.4, y + 0.85, kc);
    this.look([0.45, cy - 0.7, lerp(4.4, 7.0, k01(t, up, up + 0.55, oc))], [0, cy + 0.1, 0], 43, t); this.lights(0, cy - 0.5, 0, 1.25); this.sm.uniforms.k.value = 1.8; this.mm.uniforms.origin.value.set(0, cy, 0); this.mm.uniforms.vel.value.set(0, -0.5, 0); this.mm.uniforms.gain.value = 0.9;
  }
  private final(t: number) {
    // topo da torre: tudo que pesava virou base; críticos lá embaixo
    const land = S.end + 0.34; const u = t - S.end; const e = Math.exp(-Math.max(0, t - land) * 8) * Math.cos((t - land) * 26) * (t > land ? 0.05 : 0); const Y = 1.0, TX = 0.36, lx = -1.12, ly = 0.55, lz = -0.5; this.net.visible = false; this.on(this.hero.group, this.floor); this.floor.position.y = -3.4;
    this.put(this.brand, TX, Y - 0.375 - e, 0, 0, 0, 0, 1, 0.18 + 0.7 * hit(t, land, 5)); const row = [0, 1, 2, 4]; row.forEach((q, i) => this.put(this.steps[q], TX + (i % 2 ? 0.1 : -0.08), Y - 1.115 - i * 0.73 - e, 0, 0, i % 2 ? 0.06 : -0.08, 0, 1, 0.05)); this.steps[0].txt.visible = false;
    const y = t < land ? 3.4 * (1 - (u / 0.34) ** 2) : 0; this.hero.group.position.set(TX, Y + y - e, 0.05); this.hero.pose(alive(track([[S.end, P.hero], [land - 0.05, P.smash], [land + 0.3, P.proud], [wt(97), P.pointCam], [wend(100) + 0.1, P.proud]], t, 0.26, 1.5), t, 0.8), true, t > 39.45 && t < 40.6 ? V(-2.4, 1.0, 1.5) : V(0.3, 2.3, 7), 0.9); 
    this.hero.face(ftrack([[S.end, F.determined], [land + 0.3, F.smirk], [wt(97), F.happy], [39.7, { ...F.scared, mouthOpen: 0.3 }], [40.25, F.smirk]], t), t); this.hero.glow(1.5); const st = t > 39.72;
    const by = t < 39.1 ? 99 : t < 39.72 ? lerp(9.5, ly + 0.62, clamp((t - 39.1) / 0.62) ** 1.6) : ly + 0.62 + 0.6 * Math.max(0, Math.sin(Math.min(Math.PI, (t - 39.72) * 7))) * 0.5;
    // a bola do começo volta… e cai nos críticos
    this.critics(t, lx, ly, lz, (i) => (st ? P.squash : t < 39.2 ? P.shockP : i % 2 ? P.shockP : P.panic), () => (st ? F.dead : F.scared), t < 39.1 ? V(0, 2.4, 0) : V(lx, by, lz), 0.4, 0, 0.78); this.ledge.scale.x = 0.34; if (st) for (const c of this.crit) c.body.scale.set(1.2, 0.16, 1.2);
    if (t > 39.1) { this.on(this.ball.g); this.ball.g.position.set(lx, by, lz + 0.1); this.ball.g.rotation.set(t * 2 * (st ? 0 : 1), 0, 0.2); this.ball.gm.emissiveIntensity = 0.8; this.puff(t, 39.72, [lx, ly + 0.1, lz + 0.5], 3); } else this.puff(t, land, [0, Y, 0.3], 2.4);
    if (t < 39) this.boom(t, land, [0, Y + 0.1, 0.2], 3.4); this.on(this.rays); this.rays.position.set(TX, Y + 1.0, -3.4); this.rays.scale.setScalar(1.1); this.rm.uniforms.k.value = 0.22 + 0.5 * hit(t, land, 3);
    const z = k01(t, S.end, S.end + 4.6, ease.outCubic); this.look([lerp(0.9, 0.25, z), lerp(1.6, 1.95, z), lerp(6.4, 7.2, z)], [0.02, lerp(1.35, 1.25, z), 0], 42, t); this.lights(0, Y - 0.6, 0, 1.15); this.sm.uniforms.k.value = 1.5;
  }
}
