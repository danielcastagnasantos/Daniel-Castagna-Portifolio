// Personagem humano com ossos (malha CC0 do MakeHuman) em estilo holograma.
// As poses usam DIREÇÕES dos membros no espaço do corpo: [fora, cima, frente]
// ("fora" = para longe do tronco, espelhado entre esquerda e direita).
import * as THREE from "three";
import { holoMaterial } from "./materials";

export type D3 = [number, number, number];
export type Limb = { a: D3; b: D3; c?: D3; roll?: number; fist?: number };
export type Leg = { a: D3; b: D3; foot?: D3 | "flat" | "follow" };
export type Pose = {
  spine: D3; // rotação total da coluna (rad): x=para frente, y=girar, z=inclinar
  head: D3;
  root?: D3;
  aL: Limb;
  aR: Limb;
  lL: Leg;
  lR: Leg;
};

type Meta = { nv: number; ni: number; parts: { name: string; kind: string; start: number; count: number }[]; bones: { n: string; p: number; h: D3 }[] };
export type HumanData = { meta: Meta; geo: THREE.BufferGeometry };

export const parseHuman = (meta: Meta, bin: ArrayBuffer): HumanData => {
  const { nv, ni } = meta;
  let o = 0;
  const pos = new Float32Array(bin, o, nv * 3); o += nv * 12;
  const w = new Float32Array(bin, o, nv * 4); o += nv * 16;
  const idx = new Uint32Array(bin, o, ni); o += ni * 4;
  const si = new Uint8Array(bin, o, nv * 4);
  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  geo.setAttribute("skinWeight", new THREE.BufferAttribute(w, 4));
  geo.setAttribute("skinIndex", new THREE.Uint16BufferAttribute(Uint16Array.from(si), 4));
  geo.setIndex(new THREE.BufferAttribute(idx, 1));
  geo.computeVertexNormals();
  meta.parts.forEach((p, i) => geo.addGroup(p.start, p.count, i));
  return { meta, geo };
};

const mixD = (a: D3, b: D3, t: number): D3 => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
const unit = (d: D3): D3 => { const l = Math.hypot(...d) || 1; return [d[0] / l, d[1] / l, d[2] / l]; };
const mixDir = (a: D3, b: D3, t: number) => mixD(unit(a), unit(b), t);
const mixLimb = (a: Limb, b: Limb, t: number): Limb => ({
  a: mixDir(a.a, b.a, t), b: mixDir(a.b, b.b, t), c: mixDir(a.c ?? a.b, b.c ?? b.b, t),
  roll: (a.roll ?? 0) + ((b.roll ?? 0) - (a.roll ?? 0)) * t, fist: (a.fist ?? 0.2) + ((b.fist ?? 0.2) - (a.fist ?? 0.2)) * t,
});
const footDir = (l: Leg): D3 => (Array.isArray(l.foot) ? l.foot : l.foot === "follow" ? [0, unit(l.b)[1] * 0.35 - unit(l.b)[2] * 0.6, Math.max(0.35, -unit(l.b)[1])] : [0.18, 0, 1]);
const mixLeg = (a: Leg, b: Leg, t: number): Leg => ({ a: mixDir(a.a, b.a, t), b: mixDir(a.b, b.b, t), foot: mixDir(footDir(a), footDir(b), t) });
export const mixPose = (a: Pose, b: Pose, t: number): Pose =>
  t <= 0 ? a : t >= 1 ? b : {
    spine: mixD(a.spine, b.spine, t), head: mixD(a.head, b.head, t), root: mixD(a.root ?? [0, 0, 0], b.root ?? [0, 0, 0], t),
    aL: mixLimb(a.aL, b.aL, t), aR: mixLimb(a.aR, b.aR, t), lL: mixLeg(a.lL, b.lL, t), lR: mixLeg(a.lR, b.lR, t),
  };

const V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);

export class Human {
  group = new THREE.Group();
  mesh: THREE.SkinnedMesh;
  mats: THREE.ShaderMaterial[];
  private bones: THREE.Bone[] = [];
  private ix: Record<string, number> = {};
  private h: THREE.Vector3[];
  private abs: THREE.Quaternion[] = [];
  constructor(d: HumanData, tone: Record<string, number> = {}) {
    const base: Record<string, number> = { skin: 0.6, eye: 0.3, pants: 0.24, shirt: 0.58, hair: 0.13, shoe: 0.5, ...tone };
    this.h = d.meta.bones.map((b) => V(...b.h));
    d.meta.bones.forEach((b, i) => {
      const bone = new THREE.Bone();
      bone.position.copy(this.h[i]);
      if (b.p >= 0) { bone.position.sub(this.h[b.p]); this.bones[b.p].add(bone); }
      this.bones.push(bone);
      this.ix[b.n] = i;
      this.abs.push(new THREE.Quaternion());
    });
    this.mats = d.meta.parts.map((p) => holoMaterial({ base: base[p.kind] ?? 0.5, side: p.kind === "hair" || p.kind === "pants" || p.kind === "shirt" ? THREE.DoubleSide : THREE.FrontSide }));
    this.mesh = new THREE.SkinnedMesh(d.geo, this.mats);
    this.mesh.frustumCulled = false;
    this.mesh.add(this.bones[0]);
    this.mesh.bind(new THREE.Skeleton(this.bones));
    this.group.add(this.mesh);
  }
  bone(n: string) { return this.bones[this.ix[n]]; }
  private setAbs(n: string, q: THREE.Quaternion) {
    const i = this.ix[n];
    this.abs[i].copy(q);
    const par = this.bones[i].parent as THREE.Bone;
    const pi = this.bones.indexOf(par);
    this.bones[i].quaternion.copy(q);
    if (pi >= 0) this.bones[i].quaternion.premultiply(this.abs[pi].clone().invert());
  }
  private aim(n: string, child: string | null, parent: string, dir: D3, side: number, rest?: THREE.Vector3, roll = 0) {
    const base = this.abs[this.ix[parent]];
    const r = (rest ?? this.h[this.ix[child!]].clone().sub(this.h[this.ix[n]])).clone().normalize();
    const cur = r.applyQuaternion(base);
    const t = V(dir[0] * side, dir[1], dir[2]).normalize();
    const q = new THREE.Quaternion().setFromUnitVectors(cur, t).multiply(base);
    if (roll) q.premultiply(new THREE.Quaternion().setFromAxisAngle(t, roll * side));
    this.setAbs(n, q);
  }
  /** aplica a pose; ground=true encosta o pé mais baixo em y=0 do grupo */
  pose(p: Pose, ground = true) {
    const E = (d: D3, k: number) => new THREE.Quaternion().setFromEuler(new THREE.Euler(d[0] * k, d[1] * k, d[2] * k, "YXZ"));
    this.bones[0].position.copy(this.h[0]);
    this.setAbs("root", E(p.root ?? [0, 0, 0], 1));
    let q = this.abs[0].clone();
    for (const [n, k] of [["spine1", 0.35], ["spine2", 0.35], ["chest", 0.3]] as [string, number][]) { q = q.clone().multiply(E(p.spine, k)); this.setAbs(n, q); }
    q = q.clone().multiply(E(p.head, 0.4)); this.setAbs("neck", q);
    q = q.clone().multiply(E(p.head, 0.6)); this.setAbs("head", q);
    for (const s of ["L", "R"] as const) {
      const sg = s === "L" ? 1 : -1;
      const arm = s === "L" ? p.aL : p.aR;
      const leg = s === "L" ? p.lL : p.lR;
      const up = Math.max(0, unit(arm.a)[1] + 0.25);
      this.setAbs(`clav${s}`, this.abs[this.ix.chest].clone().multiply(new THREE.Quaternion().setFromAxisAngle(V(0, 0, 1), sg * up * 0.42)));
      this.aim(`uarm${s}`, `farm${s}`, `clav${s}`, arm.a, sg);
      this.aim(`farm${s}`, `hand${s}`, `uarm${s}`, arm.b, sg, undefined, (arm.roll ?? 0) * 0.5);
      this.aim(`hand${s}`, `f31${s}`, `farm${s}`, arm.c ?? arm.b, sg, undefined, (arm.roll ?? 0) * 0.5);
      // dedos: dobram em torno do eixo transversal da palma
      const hq = this.abs[this.ix[`hand${s}`]];
      const across = this.h[this.ix[`f51${s}`]].clone().sub(this.h[this.ix[`f21${s}`]]).normalize();
      const fist = arm.fist ?? 0.2;
      for (let f = 1; f <= 5; f++) {
        let ang = 0;
        for (let k = 1; k <= 3; k++) {
          ang += fist * (f === 1 ? (k === 1 ? 0.35 : 0.8) : k === 1 ? 1.5 : k === 2 ? 1.7 : 1.0);
          const ax = f === 1 ? this.h[this.ix[`f12${s}`]].clone().sub(this.h[this.ix[`f11${s}`]]).normalize().cross(across).normalize().multiplyScalar(-1) : across;
          this.setAbs(`f${f}${k}${s}`, hq.clone().multiply(new THREE.Quaternion().setFromAxisAngle(ax, -ang * sg)));
        }
      }
      this.aim(`thigh${s}`, `shin${s}`, "root", leg.a, sg);
      this.aim(`shin${s}`, `foot${s}`, `thigh${s}`, leg.b, sg);
      const fd = footDir(leg);
      this.aim(`foot${s}`, null, leg.foot === "follow" ? `shin${s}` : "root", fd, sg, V(sg * 0.18, 0, 1));
      this.setAbs(`toe${s}`, this.abs[this.ix[`foot${s}`]]);
    }
    if (ground) {
      this.group.updateWorldMatrix(true, true);
      const inv = this.mesh.matrixWorld.clone().invert();
      let low = 9;
      for (const s of ["L", "R"]) for (const b of ["foot", "toe"]) {
        const y = this.bone(b + s).getWorldPosition(V(0, 0, 0)).applyMatrix4(inv).y - this.h[this.ix[b + s]].y;
        low = Math.min(low, y);
      }
      this.bones[0].position.y -= low;
    }
    this.mesh.updateMatrixWorld(true);
  }
  set(u: string, v: number) { for (const m of this.mats) m.uniforms[u].value = v; }
}
