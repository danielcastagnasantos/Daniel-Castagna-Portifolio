// Cenas em holograma 3D (three.js) — tudo é função pura do tempo t.
import * as THREE from "three";
import { FontLoader, type Font } from "three/examples/jsm/loaders/FontLoader.js";
import { TextGeometry } from "three/examples/jsm/geometries/TextGeometry.js";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { clamp, ease, lerp } from "../../engine/math";
import { Human, mixPose, parseHuman, type HumanData, type Pose } from "../../holo3d/human";
import { holoMaterial, netMaterial, pointsMaterial } from "../../holo3d/materials";
import { H } from "../../holo3d/poses";
import { Post } from "../../holo3d/post";
import { S, wend, wt } from "./timing";

const V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);
const k01 = (t: number, a: number, b: number, e: (x: number) => number = ease.inOutCubic) => e(clamp((t - a) / (b - a)));
const spring = (t: number, f = 14, z = 0.4) => (t <= 0 ? 0 : 1 - Math.exp(-z * f * t) * Math.cos(f * Math.sqrt(1 - z * z) * t));
const track = (keys: [number, Pose][], t: number, d = 0.3) => {
  let i = 0;
  while (i < keys.length - 1 && t >= keys[i + 1][0]) i++;
  const p = keys[Math.max(0, i - 1)][1];
  return i ? mixPose(p, keys[i][1], ease.outBack(clamp((t - keys[i][0]) / d), 0.9)) : keys[0][1];
};
/** respiração e microbalanço */
const alive = (p: Pose, t: number, k = 1): Pose => ({ ...p, spine: [p.spine[0] + 0.018 * k * Math.sin(t * 2.3), p.spine[1] + 0.03 * k * Math.sin(t * 1.1), p.spine[2] + 0.012 * k * Math.sin(t * 1.7)], head: [p.head[0] + 0.02 * k * Math.sin(t * 2.3 + 1), p.head[1] + 0.05 * k * Math.sin(t * 0.9), p.head[2]] });

export type Assets = { heroi: HumanData; atleta: HumanData; mae: HumanData; font: Font };
export const loadAssets = async (url: (p: string) => string): Promise<Assets> => {
  const h = async (n: string) => parseHuman(await (await fetch(url(`holo/${n}.json`))).json(), await (await fetch(url(`holo/${n}.bin`))).arrayBuffer());
  const [heroi, atleta, mae, f] = await Promise.all([h("heroi"), h("atleta"), h("mae"), fetch(url("holo/montserrat-black.typeface.json")).then((r) => r.json())]);
  return { heroi, atleta, mae, font: new FontLoader().parse(f) };
};

type Piece = { g: THREE.Object3D; mats: THREE.ShaderMaterial[] };

export class Show {
  scene = new THREE.Scene();
  cam = new THREE.PerspectiveCamera(34, 9 / 16, 0.04, 90);
  post: Post;
  hero: Human; fit: Human; mom: Human;
  net: THREE.Mesh; nm = netMaterial();
  motes: THREE.Points; mm = pointsMaterial();
  burst: THREE.Points; bm = pointsMaterial();
  shop: Piece & { signs: THREE.ShaderMaterial[]; lights: THREE.ShaderMaterial[] };
  bar: Piece; plane: Piece; bag: Piece; phone: Piece; ball: Piece; title: Piece; words: Piece[] = [];
  trail: THREE.InstancedMesh; tm = holoMaterial({ base: 0.2, emissive: 0.9 });
  constructor(public r: THREE.WebGLRenderer, w: number, h: number, private A: Assets) {
    r.setClearColor(0x000000, 1);
    this.post = new Post(r, w, h);
    this.hero = new Human(A.heroi); this.fit = new Human(A.atleta); this.mom = new Human(A.mae, { shirt: 0.42, skin: 0.64, pants: 0.26 });
    const g = new THREE.PlaneGeometry(26, 26, 240, 240); g.rotateX(-Math.PI / 2);
    this.net = new THREE.Mesh(g, this.nm); this.net.frustumCulled = false;
    const pts = (n: number, m: THREE.ShaderMaterial, s0: number) => {
      const b = new THREE.BufferGeometry(); const a = new Float32Array(n * 4); let s = s0;
      for (let i = 0; i < a.length; i++) { s = (s * 16807) % 2147483647; a[i] = s / 2147483647; }
      b.setAttribute("position", new THREE.BufferAttribute(new Float32Array(n * 3), 3)); b.setAttribute("seed", new THREE.BufferAttribute(a, 4));
      const p = new THREE.Points(b, m); p.frustumCulled = false; return p;
    };
    this.motes = pts(420, this.mm, 77); this.burst = pts(900, this.bm, 991);
    this.shop = this.makeShop(); this.bar = this.makeBar(); this.plane = this.makePlane(); this.bag = this.makeBag(); this.phone = this.makePhone();
    this.ball = this.makeBall(); this.title = this.text("VERSÃO X", 0.62, 0.16, 0.95);
    for (let i = 0; i < 14; i++) this.words.push(this.text("SEGUNDA", 0.52, 0.14, 0.86));
    this.trail = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), this.tm, 260); this.trail.frustumCulled = false;
    this.scene.add(this.hero.group, this.fit.group, this.mom.group, this.net, this.motes, this.burst, this.shop.g, this.bar.g, this.plane.g, this.bag.g, this.phone.g, this.ball.g, this.title.g, this.trail, ...this.words.map((x) => x.g));
  }

  // ------------------------------------------------------------ objetos ---
  private mk(o: Parameters<typeof holoMaterial>[0], bag: THREE.ShaderMaterial[]) { const m = holoMaterial(o); bag.push(m); return m; }
  private text(s: string, size: number, depth: number, base: number): Piece {
    const geo = new TextGeometry(s, { font: this.A.font, size, depth, curveSegments: 5, bevelEnabled: true, bevelThickness: 0.025, bevelSize: 0.016, bevelSegments: 3 });
    geo.center(); const mats: THREE.ShaderMaterial[] = [];
    return { g: new THREE.Mesh(geo, this.mk({ base, rim: 0.5, emissive: 0.1 }, mats)), mats };
  }
  private box(p: THREE.Object3D, m: THREE.Material, w: number, h: number, d: number, x: number, y: number, z: number, r = 0) {
    const o = new THREE.Mesh(r ? new RoundedBoxGeometry(w, h, d, 3, r) : new THREE.BoxGeometry(w, h, d), m); o.position.set(x, y, z); p.add(o); return o;
  }
  private makeShop() {
    const g = new THREE.Group(); const mats: THREE.ShaderMaterial[] = []; const signs: THREE.ShaderMaterial[] = []; const lights: THREE.ShaderMaterial[] = [];
    const wall = this.mk({ base: 0.26, rim: 0.15 }, mats), trim = this.mk({ base: 0.62 }, mats), dark = this.mk({ base: 0.14 }, mats), st = this.mk({ base: 0.78 }, mats);
    const glass = this.mk({ base: 0.3, emissive: 0.42 }, lights), item = this.mk({ base: 0.3 }, mats);
    this.box(g, wall, 3.6, 2.75, 1.8, 0, 1.375, -0.9); this.box(g, dark, 3.8, 0.14, 2.0, 0, 2.82, -0.9); this.box(g, trim, 3.7, 0.12, 0.12, 0, 0.06, 0.05);
    // tijolinhos
    for (let j = 0; j < 9; j++) this.box(g, dark, 3.6, 0.012, 0.012, 0, 0.3 + j * 0.28, 0.004);
    // vitrine e porta
    this.box(g, glass, 1.75, 1.15, 0.02, -0.68, 1.05, 0.02); this.box(g, glass, 0.72, 1.6, 0.02, 1.1, 0.95, 0.02);
    for (const [w, h, x, y] of [[1.9, 0.08, -0.68, 1.66], [1.9, 0.1, -0.68, 0.44], [0.08, 1.3, -1.6, 1.05], [0.08, 1.3, 0.24, 1.05], [0.06, 1.2, -0.68, 1.05], [0.9, 0.08, 1.1, 1.79], [0.08, 1.75, 0.7, 0.92], [0.08, 1.75, 1.5, 0.92]]) this.box(g, trim, w, h, 0.09, x, y, 0.05);
    this.box(g, trim, 0.04, 0.3, 0.05, 0.84, 0.95, 0.1);
    for (let i = 0; i < 5; i++) this.box(g, item, 0.2, 0.2 + 0.16 * ((i * 7) % 3), 0.12, -1.35 + i * 0.33, 0.6 + 0.08 * ((i * 7) % 3), 0.05, 0.03);
    // toldo listrado
    for (let i = 0; i < 12; i++) { const o = this.box(g, i % 2 ? st : wall, 0.31, 0.05, 0.95, -1.71 + i * 0.311, 2.02, 0.42); o.rotation.x = 0.48; const f = this.box(g, i % 2 ? st : wall, 0.31, 0.16, 0.04, -1.71 + i * 0.311, 1.75, 0.84); f.rotation.x = 0.05; }
    const sg = this.text("MEU NEGÓCIO", 0.27, 0.07, 0.95); sg.g.position.set(0, 2.48, 0.1); g.add(sg.g); signs.push(...sg.mats);
    this.box(g, dark, 0.62, 0.2, 0.03, 1.1, 1.34, 0.06); const ab = this.text("ABERTO", 0.095, 0.02, 0.95); ab.g.position.set(1.1, 1.34, 0.1); g.add(ab.g); signs.push(...ab.mats);
    for (const x of [-2.15, 2.15]) { this.box(g, trim, 0.05, 2.3, 0.05, x, 1.15, 0.6); const l = new THREE.Mesh(new THREE.SphereGeometry(0.13, 20, 14), glass); l.position.set(x, 2.38, 0.6); g.add(l); }
    return { g, mats: [...mats, ...signs, ...lights], signs, lights };
  }
  private makeBar(): Piece {
    const g = new THREE.Group(); const mats: THREE.ShaderMaterial[] = []; const a = this.mk({ base: 0.7 }, mats), b = this.mk({ base: 0.32, rim: 0.7 }, mats);
    const cyl = (r: number, l: number, x: number, m: THREE.Material) => { const o = new THREE.Mesh(new THREE.CylinderGeometry(r, r, l, 40), m); o.rotation.z = Math.PI / 2; o.position.x = x; g.add(o); };
    cyl(0.016, 2.1, 0, a);
    for (const s of [-1, 1]) { cyl(0.24, 0.05, s * 0.72, b); cyl(0.2, 0.012, s * 0.695, a); cyl(0.24, 0.05, s * 0.785, b); cyl(0.17, 0.04, s * 0.84, b); cyl(0.05, 0.05, s * 0.89, a); }
    return { g, mats };
  }
  private makePlane(): Piece {
    const g = new THREE.Group(); const mats: THREE.ShaderMaterial[] = []; const a = this.mk({ base: 0.62, side: THREE.DoubleSide }, mats), b = this.mk({ base: 0.42, side: THREE.DoubleSide }, mats), w = this.mk({ base: 0.3, emissive: 0.8 }, mats);
    const prof = [[0, 2.6], [0.12, 2.5], [0.24, 2.2], [0.3, 1.7], [0.31, 0], [0.31, -1.4], [0.22, -2.1], [0.08, -2.7], [0, -2.75]].map(([x, y]) => new THREE.Vector2(x, y));
    const f = new THREE.Mesh(new THREE.LatheGeometry(new THREE.SplineCurve(prof).getPoints(40).map((p) => new THREE.Vector2(Math.max(0, p.x), p.y)), 36), a); f.rotation.z = -Math.PI / 2; g.add(f);
    const wing = (pts: number[][], th: number, m: THREE.Material) => { const s = new THREE.Shape(pts.map(([x, y]) => new THREE.Vector2(x, y))); return new THREE.Mesh(new THREE.ExtrudeGeometry(s, { depth: th, bevelEnabled: true, bevelSize: 0.015, bevelThickness: 0.012, bevelSegments: 2 }), m); };
    const main = [[0.65, 0], [-0.45, 2.7], [-0.75, 2.7], [-0.5, 0], [-0.75, -2.7], [-0.45, -2.7]];
    const w1 = wing(main, 0.04, b); w1.rotation.x = Math.PI / 2; w1.position.y = -0.08; g.add(w1);
    const w2 = wing(main.map(([x, y]) => [x * 0.42 - 2.3, y * 0.36]), 0.03, b); w2.rotation.x = Math.PI / 2; w2.position.y = 0.08; g.add(w2);
    const fin = wing([[-1.95, 0.15], [-2.5, 1.0], [-2.8, 1.0], [-2.6, 0.1]], 0.04, b); fin.position.z = -0.02; g.add(fin);
    for (const s of [-1, 1]) { const e = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.09, 0.55, 24), a); e.rotation.z = -Math.PI / 2; e.position.set(0.25, -0.24, s * 0.95); g.add(e); for (let i = 0; i < 17; i++) this.box(g, w, 0.07, 0.09, 0.02, 1.7 - i * 0.2, 0.08, s * 0.3); }
    return { g, mats };
  }
  private makeBag(): Piece {
    const g = new THREE.Group(); const mats: THREE.ShaderMaterial[] = []; const a = this.mk({ base: 0.4 }, mats), b = this.mk({ base: 0.7 }, mats);
    this.box(g, a, 0.4, 0.58, 0.24, 0, 0.36, 0, 0.05); for (const x of [-0.12, 0, 0.12]) this.box(g, b, 0.02, 0.5, 0.25, x, 0.36, 0.002);
    for (const x of [-0.1, 0.1]) this.box(g, b, 0.018, 0.36, 0.018, x, 0.8, -0.06); this.box(g, b, 0.24, 0.035, 0.035, 0, 0.98, -0.06, 0.012);
    return { g, mats };
  }
  private makePhone(): Piece {
    const g = new THREE.Group(); const mats: THREE.ShaderMaterial[] = [];
    this.box(g, this.mk({ base: 0.12, rim: 0.4 }, mats), 0.078, 0.16, 0.01, 0, 0, 0, 0.004); this.box(g, this.mk({ base: 1, emissive: 1 }, mats), 0.07, 0.148, 0.002, 0, 0, 0.0062);
    return { g, mats };
  }
  private makeBall(): Piece {
    const g = new THREE.Group(); const mats: THREE.ShaderMaterial[] = []; const m = this.mk({ base: 0.5, rim: 0.8 }, mats);
    g.add(new THREE.Mesh(new THREE.SphereGeometry(0.42, 64, 40), m)); const r = new THREE.Mesh(new THREE.TorusGeometry(0.09, 0.028, 14, 32), m); r.position.y = 0.48; g.add(r);
    return { g, mats };
  }

  // -------------------------------------------------------------- apoio ---
  private each(o: Piece | Human, u: string, v: number) { for (const m of o.mats) m.uniforms[u].value = v; }
  private look(p: number[], q: number[], fov = 34, t = 0, hand = 1) {
    this.cam.fov = fov; this.cam.updateProjectionMatrix();
    this.cam.position.set(p[0] + 0.012 * hand * Math.sin(t * 1.3), p[1] + 0.01 * hand * Math.sin(t * 1.7 + 1), p[2]);
    this.cam.up.set(0.006 * hand * Math.sin(t * 0.9), 1, 0); this.cam.lookAt(q[0], q[1], q[2]);
  }
  private show(...o: THREE.Object3D[]) { for (const x of o) x.visible = true; }
  private pop(t: number, t0: number) { this.show(this.burst); this.bm.uniforms.burst.value = t - t0; }

  /** desenha o instante t (segundos do vídeo) */
  frame(t: number) {
    for (const o of this.scene.children) o.visible = false;
    this.show(this.net, this.motes);
    const all = [this.hero, this.fit, this.mom, this.shop, this.bar, this.plane, this.bag, this.phone, this.ball, this.title, ...this.words];
    for (const o of all) { this.each(o, "time", t); this.each(o, "dissolve", 0); this.each(o, "gain", 1); }
    for (const x of [this.hero, this.fit, this.mom]) { x.group.position.set(0, 0, 0); x.group.rotation.set(0, 0, 0); x.group.scale.setScalar(1); }
    const n = this.nm.uniforms; n.time.value = t; n.dent.value.set(0, 0, 0, 1); n.pulse.value.set(0, 0, 0, 0); n.wave.value = 0; n.bright.value = 0.27; n.glow.value = 0; n.sheen.value = 0; n.scroll.value.set(0, 0); n.cell.value = 0.24; n.thick.value = 0.075; n.ball.value.set(0, 9, 0); n.fogD.value = 8;
    const m = this.mm.uniforms; m.time.value = t; m.size.value = 1; m.gain.value = 0.85; m.vel.value.set(0.02, 0.07, 0); m.box.value.set(8, 6, 8); m.origin.value.set(0, 2.2, 0);
    this.bm.uniforms.time.value = t; this.bm.uniforms.size.value = 1.1; this.bm.uniforms.power.value = 3; this.bm.uniforms.origin.value.set(0, 1.3, 0);
    let flash = 0; let bloom = 0.85;
    if (t < S.passing) this.monday(t);
    else if (t < S.train) this.passing(t);
    else if (t < S.shop) this.train(t);
    else if (t < S.trip) this.shopScene(t);
    else if (t < S.phone) this.trip(t);
    else if (t < S.chega) this.phoneScene(t);
    else if (t < S.ball) this.chega(t);
    else if (t < S.low) this.ballScene(t);
    else if (t < S.end) { this.launch(t); flash = 0.75 * Math.exp(-Math.max(0, t - S.up) * 15) * (t >= S.up ? 1 : 0); bloom = 0.85 + 0.5 * k01(t, wt(88), S.up); }
    else this.final(t);
    // falha digital curta nos cortes
    let split = 0;
    for (const c of [S.monday, S.passing, S.train, S.shop, S.trip, S.phone, S.chega, S.ball, S.low, S.end]) { const u = t - c; if (u >= 0 && u < 0.12) { split = 0.09 * (1 - u / 0.12); flash += 0.04 * (1 - u / 0.12); } }
    this.post.render(this.scene, this.cam, { time: t, flash, bloom, split });
  }

  private monday(t: number) {
    const u = t - S.monday;
    this.show(this.hero.group);
    this.hero.pose(alive(track([[S.monday, H.stand], [wt(25) - 0.05, H.fistUp]], t, 0.4), t));
    this.hero.group.rotation.y = 0.25 - 0.12 * u;
    // a cada batida cai mais um "SEGUNDA" atrás dele, empilhando
    const beats = [wt(25), wt(26), wt(27), wt(28) + 0.1, wt(30), wt(30) + 0.32];
    beats.forEach((b, i) => {
      const w = this.words[i]; if (t < b - 0.12) return; w.g.visible = true;
      const k = spring(t - b + 0.12, 15, 0.45); const row = i;
      w.g.position.set((i % 2 ? 0.28 : -0.28), 2.65 + row * 0.66 + (1 - k) * 2.2, -1.6 - row * 0.25); w.g.rotation.set(0.12, (i % 2 ? -0.1 : 0.1), (i % 2 ? 0.03 : -0.03) + (1 - k) * 0.3); w.g.scale.setScalar(0.92);
      this.each(w, "gain", 0.62 + 0.5 * Math.exp(-Math.max(0, t - b) * 5));
    });
    const k = k01(t, S.monday, S.passing, ease.outCubic);
    this.look([lerp(0.35, -0.25, k), lerp(1.45, 1.0, k), lerp(3.3, 6.8, k)], [0, lerp(1.75, 2.35, k), lerp(0, -0.6, k)], 40, t);
    if (t > wt(25)) this.pop(t, wt(25)); this.bm.uniforms.origin.value.set(-0.2, 2.1, 0); this.bm.uniforms.power.value = 1.6;
  }
  private passing(t: number) {
    const u = t - S.passing; const d = S.train - S.passing;
    this.show(this.hero.group);
    this.hero.pose(alive(track([[S.passing - 1, H.fistUp], [S.passing + 0.15, H.stand], [wt(35) - 0.15, H.slump]], t, 0.55), t));
    this.hero.group.rotation.y = -0.15;
    // as segundas passam voando dos dois lados, em direção à câmera
    this.words.forEach((w, i) => {
      const z = -16 + ((i * 2.35 + u * (7.5 + 5 * u)) % 25); w.g.visible = z < 5.4 && z > -15.5; const s = i % 2 ? 1 : -1;
      w.g.position.set(s * (1.75 + 0.5 * ((i * 5) % 3)), 0.7 + 0.95 * ((i * 7) % 4), z); w.g.rotation.set(0, -s * 0.85, 0); w.g.scale.setScalar(0.9);
      this.each(w, "gain", 0.75 * clamp((z + 15.5) / 4)); this.each(w, "dissolve", clamp((z - 1.8) / 3.4));
    });
    this.nm.uniforms.scroll.value.set(0, -u * (7.5 + 5 * u));
    this.mm.uniforms.vel.value.set(0, 0, 0.8); this.mm.uniforms.box.value.set(8, 6, 12);
    this.each(this.hero, "gain", 1 - 0.3 * k01(t, wt(35), S.train));
    this.look([lerp(-0.5, 0.35, u / d), 1.35, lerp(5.6, 4.3, u / d)], [0, 1.25, 0], 42, t);
  }
  private train(t: number) {
    const u = t - S.train; const gone = k01(t, wt(40) + 0.05, S.shop - 0.12, ease.inQuad);
    this.show(this.fit.group, this.bar.g);
    const p = track([[S.train, H.rack], [wt(37) - 0.12, H.press], [wt(39), H.rack], [wt(40) - 0.05, H.press]], t, 0.34);
    this.fit.pose(alive(p, t, 0.6)); this.fit.group.rotation.y = 0.42 - 0.2 * u;
    const a = this.fit.bone("f31L").getWorldPosition(V(0, 0, 0)), b = this.fit.bone("f31R").getWorldPosition(V(0, 0, 0));
    this.bar.g.position.copy(a).add(b).multiplyScalar(0.5); this.bar.g.rotation.set(0, Math.atan2(-(a.z - b.z), a.x - b.x), Math.atan2(a.y - b.y, Math.hypot(a.x - b.x, a.z - b.z)), "YXZ");
    this.each(this.bar, "dissolve", clamp(gone * 1.6)); this.each(this.fit, "dissolve", clamp(gone * 1.5 - 0.5));
    if (gone > 0) { this.pop(t, wt(40) + 0.05); this.bm.uniforms.origin.value.set(0, 2, 0); this.bm.uniforms.power.value = 2.4; }
    this.look([lerp(-0.9, -0.2, u / 2.2), 0.75, lerp(4.4, 3.7, u / 2.2)], [0, 1.32, 0], 38, t);
  }
  private shopScene(t: number) {
    const u = t - S.shop; const d = S.trip - S.shop;
    this.show(this.shop.g);
    const off = wt(45);
    const fl = t < off ? 1 : t < off + 0.55 ? (Math.sin(t * 71) * Math.sin(t * 43) > 0.05 ? 0.9 : 0.12) : 0.08;
    for (const m of this.shop.lights) m.uniforms.gain.value = fl; for (const m of this.shop.signs) m.uniforms.gain.value = 0.15 + 0.95 * fl;
    const build = 1 - k01(t, S.shop, S.shop + 0.4, ease.outCubic); const gone = k01(t, wt(48) + 0.12, S.trip, ease.inQuad);
    this.each(this.shop, "dissolve", Math.max(build * 0.9, gone * 0.95));
    this.shop.g.rotation.y = 0.42 - 0.12 * u; this.shop.g.position.set(0, 0, -1);
    if (gone > 0) { this.pop(t, wt(48) + 0.12); this.bm.uniforms.origin.value.set(0, 1.3, -0.5); this.bm.uniforms.power.value = 3; }
    this.nm.uniforms.bright.value = 0.2 + 0.1 * fl;
    this.look([lerp(-0.7, 0.1, u / d), lerp(1.5, 1.35, u / d), lerp(7.3, 6.0, u / d)], [0, 1.42, -0.6], 42, t);
  }
  private trip(t: number) {
    const u = t - S.trip; const d = S.phone - S.trip;
    this.show(this.hero.group, this.mom.group, this.bag.g, this.plane.g);
    this.hero.pose(alive(H.hug, t, 0.8)); this.hero.group.position.set(-0.3, 0, 0); this.hero.group.rotation.y = 0.12;
    // pose H.hug usa o braço direito; ela fica à direita da tela
    this.mom.pose(alive(H.hands, t + 2, 0.8)); this.mom.group.position.set(-0.88, 0, 0.12); this.mom.group.rotation.y = 0.2;
    this.bag.g.position.set(0.3, 0, 0.35); this.bag.g.rotation.y = -0.35;
    const k = u / d; this.plane.g.position.set(lerp(-7.5, 7.5, k), lerp(2.9, 5.0, k), -6.5); this.plane.g.rotation.set(0.18, 0.12, 0.17); this.plane.g.scale.setScalar(1.15); this.each(this.plane, "gain", 0.9);
    const fade = k01(t, wt(56) - 0.05, S.phone, ease.inQuad); this.each(this.mom, "dissolve", fade * 0.85); this.each(this.bag, "dissolve", fade); this.each(this.plane, "dissolve", fade);
    this.look([lerp(0.2, -0.75, k), 1.4, lerp(5.2, 4.3, k)], [lerp(-0.4, -0.5, k), lerp(1.5, 1.35, k), 0], 38, t);
  }
  private sink(t: number, depth: number, w = 0.75) { this.nm.uniforms.dent.value.set(0, 0, depth, w); this.nm.uniforms.cell.value = 0.17; return t; }
  private phoneScene(t: number) {
    const u = t - S.phone; const d = S.chega - S.phone; const k = u / d;
    this.show(this.hero.group, this.phone.g);
    const dep = lerp(0.75, 1.25, k01(t, wt(60) - 0.1, wend(60) + 0.1)); this.sink(t, dep, 0.85);
    this.hero.pose(alive(H.sunk, t, 0.5), false); const pel = this.hero.bone("root").getWorldPosition(V(0, 0, 0));
    this.hero.group.position.set(-pel.x, -dep - pel.y + 0.19, -pel.z - 0.05); this.hero.group.rotation.y = 0; this.hero.group.updateMatrixWorld(true);
    const hR = this.hero.bone("f31R").getWorldPosition(V(0, 0, 0)), hd = this.hero.bone("head").getWorldPosition(V(0, 0, 0)).add(V(0, 0.09, 0));
    this.phone.g.position.copy(hR).add(V(0.02, 0.055, 0.015)); this.phone.g.lookAt(hd); this.phone.g.scale.setScalar(1.25);
    this.nm.uniforms.glow.value = 0.12; this.each(this.hero, "gain", 0.92);
    const a = lerp(1.15, 1.95, k); const R = lerp(3.5, 2.15, ease.inOutSine(clamp(k)));
    this.look([Math.sin(a) * R, lerp(1.05, 0.0, k), Math.cos(a) * R], [0, -dep + 0.62, 0.12], 40, t);
  }
  private chega(t: number) {
    this.show(this.hero.group);
    this.hero.pose(alive(track([[S.chega, H.crouch], [wt(65) - 0.05, H.stand], [wt(67), H.fistsDown]], t, 0.6), t));
    this.hero.group.rotation.y = -0.1; this.pop(t, S.chega + 0.02); this.bm.uniforms.origin.value.set(0, 0.7, 0); this.bm.uniforms.power.value = 4;
    this.nm.uniforms.pulse.value.set(0, 0, t - S.chega, 0.26); this.nm.uniforms.bright.value = 0.34;
    const k = k01(t, S.chega, S.ball, ease.outCubic); const r = k01(t, wt(65), wt(67) + 0.2);
    this.look([lerp(0.7, -0.35, k), lerp(0.35, 0.75, r), lerp(2.7, 3.0, r)], [0, lerp(0.75, 1.22, r), 0], 40, t);
  }
  private ballScene(t: number) {
    this.show(this.ball.g);
    const hit = S.hit; const fall = clamp((t - (hit - 0.75)) / 0.75); const D = 2.35 * k01(t, hit, wt(82), (x) => 1 - Math.pow(1 - x, 2.1));
    this.nm.uniforms.dent.value.set(0, 0, D, 0.62); this.nm.uniforms.cell.value = 0.17; if (t > hit) this.nm.uniforms.pulse.value.set(0, 0, t - hit, 0.1);
    const force = k01(t, wt(78), wend(83)); const y = t < hit ? lerp(1.95 - 0.25 * k01(t, S.ball, hit - 0.75), 0.42, fall * fall) : 0.42 - D;
    this.nm.uniforms.ball.value.set(0.43, t < hit ? 9 : y, 0);
    this.ball.g.position.set(0, y, 0); this.ball.g.rotation.set(0.2, 0.3, 0.12); this.each(this.ball, "gain", 1 + 0.2 * force); this.each(this.ball, "emissive", 0.16 * force * (0.8 + 0.2 * Math.sin(t * 40)));
    this.nm.uniforms.glow.value = 0.15 + 0.85 * force; this.nm.uniforms.bright.value = 0.3 + 0.12 * force;
    if (t < wt(76) - 0.05) { const k = k01(t, S.ball, wt(76), ease.inOutSine); this.look([lerp(0.6, 1.5, k), lerp(1.5, 1.7, k), lerp(4.8, 3.6, k)], [0, lerp(1.25, -0.5, k01(t, hit - 0.2, wt(76))), 0], 42, t); }
    else { const k = k01(t, wt(76), S.low, ease.inOutSine); const sh = force * 0.012; this.look([Math.sin(0.5 + k * 0.9) * 3.4 + sh * Math.sin(t * 80), lerp(-2.7, -3.3, k), Math.cos(0.5 + k * 0.9) * 3.4], [0, lerp(-1.0, -1.7, k), 0], 44, t); }
  }
  private launch(t: number) {
    const up = S.up; const u = t - up; const D0 = 2.0; this.show(this.hero.group);
    if (u < 0) {
      const ten = k01(t, wt(88) - 0.1, up, ease.inQuad); const D = D0 + 0.5 * ten; this.sink(t, D, 0.7); this.nm.uniforms.glow.value = 0.35 + 0.8 * ten; this.nm.uniforms.bright.value = 0.32;
      const sh = ten * 0.012 * Math.sin(t * 95);
      this.hero.pose(alive(mixPose(H.slump, H.crouch, k01(t, wt(86), wt(88) + 0.1)), t)); this.hero.group.position.set(sh, -D + 0.06, 0); this.hero.group.rotation.y = 0.35; this.each(this.hero, "gain", 1 + 0.25 * ten);
      const k = k01(t, S.low, up, ease.inOutSine); this.look([lerp(1.3, 0.55, k), lerp(1.75, 0.1, k), lerp(2.6, 2.75, k)], [0, lerp(-D + 0.9, -D + 0.75, k), 0], 42, t); this.mm.uniforms.origin.value.set(0, 0, 0);
      return;
    }
    const y = -D0 + 8.6 * (1 - Math.exp(-u * 2.6)) + 0.35 * u; this.nm.uniforms.pulse.value.set(0, 0, u, 0.75); this.nm.uniforms.dent.value.set(0, 0, 2.5 * Math.exp(-u * 16) * Math.cos(u * 30), 0.7); this.nm.uniforms.bright.value = 0.5; this.nm.uniforms.glow.value = 0.9 * Math.exp(-u * 3);
    this.hero.pose(mixPose(H.crouch, H.hero, k01(t, up, up + 0.13, ease.outCubic)), false); this.hero.group.position.set(0, y, 0); this.hero.group.rotation.y = 0.35; this.each(this.hero, "gain", 1.15);
    // sonhos reaparecem no caminho
    const base = -D0 + 8.1; const vis = k01(t, up + 0.3, up + 0.75);
    this.show(this.fit.group, this.mom.group, this.shop.g, this.plane.g, this.trail);
    this.fit.pose(alive(H.cheer, t * 2)); this.fit.group.position.set(-1.12, base - 0.55, -1.5); this.fit.group.rotation.y = 0.3; this.mom.pose(alive(H.cheer, t * 2 + 1)); this.mom.group.position.set(1.12, base - 0.55, -1.4); this.mom.group.rotation.y = -0.3;
    this.shop.g.position.set(1.0, base + 1.9, -5); this.shop.g.rotation.y = -0.35; this.shop.g.scale.setScalar(0.72); this.plane.g.position.set(-1.6 + u * 1.2, base + 4.1, -5); this.plane.g.rotation.set(0.15, 0.2, 0.2); this.plane.g.scale.setScalar(0.6);
    for (const o of [this.fit, this.mom, this.shop, this.plane]) { this.each(o, "dissolve", 0.95 * (1 - vis)); this.each(o, "gain", 0.72); }
    this.drawTrail(t, 0, y + 0.25, 0, 5.2);
    this.pop(t, up); this.bm.uniforms.origin.value.set(0, 0, 0); this.bm.uniforms.power.value = 9;
    const cy = lerp(-1.2, y + 0.75, k01(t, up, up + 0.3, ease.outCubic)); this.look([0.5, cy - 0.55, lerp(3.0, 5.6, k01(t, up, up + 0.45, ease.outCubic))], [0, cy + 0.2, 0], 44, t); this.mm.uniforms.origin.value.set(0, cy, 0);
  }
  private drawTrail(t: number, x: number, top: number, z: number, len: number) {
    const M = new THREE.Matrix4(); const q = new THREE.Quaternion();
    for (let i = 0; i < 260; i++) {
      const h = (k: number) => { const s = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return s - Math.floor(s); };
      const a = h(1) * 6.28; const r = 0.2 * Math.sqrt(h(2)); const f = (h(3) + t * (1.6 + h(4) * 2)) % 1; const L = (0.1 + 0.4 * h(5)) * (1 - f * 0.6); const w = 0.007 + 0.011 * h(6);
      M.compose(V(x + Math.cos(a) * r * (1 + f), top - f * len - L / 2, z + Math.sin(a) * r * (1 + f)), q, V(w, L, w)); this.trail.setMatrixAt(i, M);
    }
    this.trail.instanceMatrix.needsUpdate = true;
  }
  private final(t: number) {
    const u = t - S.end; this.show(this.hero.group, this.title.g);
    const land = S.end + 0.3; const y = t < land ? 3 * (1 - (u / 0.3) * (u / 0.3)) : 0;
    this.hero.pose(alive(track([[S.end, H.hero], [land - 0.06, H.crouch], [land + 0.28, H.stand], [wt(96), H.point]], t, 0.3), t), true); this.hero.group.position.y = y; this.hero.group.rotation.y = 0.1;
    if (t > land) { this.nm.uniforms.pulse.value.set(0, 0, t - land, 0.32); this.pop(t, land); this.bm.uniforms.origin.value.set(0, 0.2, 0); this.bm.uniforms.power.value = 3.5; }
    this.nm.uniforms.bright.value = 0.32;
    const k = spring(t - land - 0.1, 11, 0.62); this.title.g.position.set(0, 2.75, -0.5); this.title.g.scale.setScalar(Math.max(0.001, k * 0.58)); this.title.g.rotation.set(0, 0.16 * Math.sin(u * 0.9), 0); this.each(this.title, "gain", 1.05);
    const z = k01(t, S.end, S.end + 4.6, ease.outCubic); this.look([lerp(0.5, 0, z), lerp(0.8, 1.35, z), lerp(5.2, 6.0, z)], [0, 1.55, 0], 40, t);
  }
}
void wend;
