// Stickman da Versão X em 3D: mesmo personagem do canal (cabeça grande, membros roliços, luz dourada no peito).
// Usa as mesmas poses por direção de `human.ts`.
import * as THREE from "three";
import type { D3, Leg, Pose } from "./human";

const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
const UP = V(0, 1, 0);
export type Face3 = { brow: number; open: number; mouth: number; mouthOpen: number; px?: number; py?: number };
export const F: Record<string, Face3> = {
  neutral: { brow: 0, open: 1, mouth: 0.1, mouthOpen: 0 }, determined: { brow: -0.8, open: 0.8, mouth: -0.25, mouthOpen: 0 }, strain: { brow: -1, open: 0.3, mouth: -0.7, mouthOpen: 0.35 },
  scared: { brow: 0.9, open: 1.35, mouth: 0, mouthOpen: 0.7 }, happy: { brow: 0.35, open: 1, mouth: 1, mouthOpen: 0 }, joy: { brow: 0.4, open: 1.05, mouth: 1, mouthOpen: 0.8 }, sad: { brow: 0.9, open: 0.7, mouth: -0.8, mouthOpen: 0 },
  bored: { brow: 0.15, open: 0.4, mouth: -0.15, mouthOpen: 0 }, laugh: { brow: 0.2, open: 0.3, mouth: 1, mouthOpen: 1 }, dead: { brow: 0.8, open: 0.12, mouth: -0.6, mouthOpen: 0.2 }, smirk: { brow: -0.5, open: 0.75, mouth: 0.7, mouthOpen: 0 },
};
export const mixFace = (a: Face3, b: Face3, t: number): Face3 => ({ brow: a.brow + (b.brow - a.brow) * t, open: a.open + (b.open - a.open) * t, mouth: a.mouth + (b.mouth - a.mouth) * t, mouthOpen: a.mouthOpen + (b.mouthOpen - a.mouthOpen) * t, px: (a.px ?? 0) + ((b.px ?? 0) - (a.px ?? 0)) * t, py: (a.py ?? 0) + ((b.py ?? 0) - (a.py ?? 0)) * t });

const DIM = { hip: 0.86, thigh: 0.42, shin: 0.4, torso: 0.46, uarm: 0.3, farm: 0.29, neck: 0.1, head: 0.215, r: 0.06, sh: 0.075, hp: 0.05 };
export type Kind = "hero" | "critic" | "mom";

export class Stick {
  group = new THREE.Group();
  body = new THREE.Group();
  head = new THREE.Group();
  mat: THREE.MeshStandardMaterial;
  glowS: THREE.Sprite; core: THREE.Sprite; light?: THREE.PointLight;
  hands = { L: V(), R: V() }; feet = { L: V(), R: V() }; chest = V(); hip = V(); headP = V();
  private limb: Record<string, THREE.Mesh> = {};
  private ball: Record<string, THREE.Mesh> = {};
  private eyes: THREE.Object3D[] = []; private pupils: THREE.Object3D[] = []; private brows: THREE.Object3D[] = [];
  private mLine: THREE.Object3D; private mOpen: THREE.Object3D;
  private skirt?: THREE.Mesh;
  constructor(public kind: Kind, glowTex: THREE.Texture) {
    const hero = kind === "hero"; const critic = kind === "critic";
    this.mat = new THREE.MeshStandardMaterial({ color: hero ? 0xffffff : critic ? 0x7c7c7c : 0xe9dcc4, roughness: critic ? 0.55 : 0.42, metalness: critic ? 0.15 : 0, emissive: hero ? 0xfffaf0 : critic ? 0x2e2e2e : 0x8a6a34, emissiveIntensity: hero ? 0.1 : critic ? 1 : 0.18 });
    const cap = new THREE.CapsuleGeometry(1, 1, 6, 16); // esticado em `seg`
    void cap;
    for (const n of ["thL", "thR", "shL", "shR", "uaL", "uaR", "faL", "faR", "sp1", "sp2", "nk"]) { const m = new THREE.Mesh(new THREE.CylinderGeometry(1, 1, 1, 18, 1), this.mat); this.limb[n] = m; this.body.add(m); }
    for (const n of ["knL", "knR", "elL", "elR", "hpL", "hpR", "hdL", "hdR", "ftL", "ftR", "hip", "mid", "ch"]) { const m = new THREE.Mesh(new THREE.SphereGeometry(1, 20, 14), this.mat); this.ball[n] = m; this.body.add(m); }
    const h = new THREE.Mesh(new THREE.SphereGeometry(DIM.head, 48, 32), this.mat); this.head.add(h);
    const blk = new THREE.MeshStandardMaterial({ color: 0x050505, roughness: 0.25 }); const wht = new THREE.MeshStandardMaterial({ color: 0xf5f5f5, roughness: 0.3, emissive: 0xffffff, emissiveIntensity: 0.4 });
    const R = DIM.head;
    for (const s of [-1, 1]) {
      const e = new THREE.Group(); e.position.copy(V(s * 0.36, 0.06, 0.94).normalize().multiplyScalar(R * 0.985)); e.lookAt(e.position.clone().multiplyScalar(2));
      if (critic) { const w = new THREE.Mesh(new THREE.SphereGeometry(0.075, 24, 16), wht); w.scale.z = 0.45; e.add(w); const p = new THREE.Mesh(new THREE.SphereGeometry(0.027, 14, 10), blk); p.position.z = 0.026; e.add(p); this.pupils.push(p); }
      else { const p = new THREE.Mesh(new THREE.SphereGeometry(1, 18, 12), blk); p.scale.set(0.03, 0.05, 0.014); e.add(p); this.pupils.push(p); }
      this.head.add(e); this.eyes.push(e);
      const b = new THREE.Mesh(new THREE.CapsuleGeometry(0.0145, 0.085, 4, 10), blk); const bg = new THREE.Group(); b.rotation.z = Math.PI / 2; bg.add(b); bg.position.copy(V(s * 0.37, 0.47, 0.88).normalize().multiplyScalar(R * 1.01)); bg.userData.s = s; bg.userData.y = bg.position.y; this.head.add(bg); this.brows.push(bg);
    }
    const mg = new THREE.Group(); mg.position.copy(V(0, -0.36, 0.95).normalize().multiplyScalar(R * 1.0)); mg.lookAt(mg.position.clone().multiplyScalar(2)); this.head.add(mg);
    const arc = new THREE.Mesh(new THREE.TorusGeometry(0.058, 0.0105, 8, 24, Math.PI * 0.8), blk); arc.rotation.z = Math.PI + Math.PI * 0.1; arc.position.y = 0.034; this.mLine = new THREE.Group(); this.mLine.add(arc); mg.add(this.mLine);
    this.mOpen = new THREE.Mesh(new THREE.SphereGeometry(1, 20, 14), blk); mg.add(this.mOpen);
    this.glowS = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, color: 0xffb02e, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true })); this.glowS.scale.setScalar(0.9); this.body.add(this.glowS);
    this.core = new THREE.Sprite(new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { k: { value: 1 } }, vertexShader: `varying vec2 v; void main(){ v=uv*2.-1.; vec4 m=modelViewMatrix*vec4(0.,0.,0.,1.); m.xy+=position.xy*.46; m.z+=.13; gl_Position=projectionMatrix*m; }`, fragmentShader: `uniform float k; varying vec2 v; void main(){ float r=length(v); float a=pow(max(0.,1.-r),1.7)*min(1.,k*1.15); vec3 c=mix(vec3(1.,.46,.045),vec3(1.7,1.25,.5),smoothstep(.45,.05,r)); gl_FragColor=vec4(c*(.75+.35*k),a); }` }) as unknown as THREE.SpriteMaterial); this.core.renderOrder = 3; this.core.visible = this.glowS.visible = hero; this.body.add(this.core);
    if (hero) { this.light = new THREE.PointLight(0xffb347, 1, 5, 1.6); this.body.add(this.light); }
    if (kind === "mom") {
      const cloth = new THREE.MeshStandardMaterial({ color: 0xffbe3d, roughness: 0.6, emissive: 0x7a4a00, emissiveIntensity: 0.25 }); const hair = new THREE.MeshStandardMaterial({ color: 0x3a322a, roughness: 0.7 });
      const pr = [[0.06, 0.47], [0.1, 0.4], [0.115, 0.25], [0.1, 0.08], [0.17, -0.08], [0.27, -0.38], [0.255, -0.4]].map(([x, y]) => new THREE.Vector2(x, y));
      this.skirt = new THREE.Mesh(new THREE.LatheGeometry(pr, 40), cloth); (this.skirt.material as THREE.Material).side = THREE.DoubleSide; this.body.add(this.skirt);
      const hs = new THREE.Mesh(new THREE.SphereGeometry(R * 1.09, 40, 24, 0, Math.PI * 2, 0, Math.PI * 0.55), hair); hs.rotation.x = -0.75; this.head.add(hs); const bun = new THREE.Mesh(new THREE.SphereGeometry(0.095, 24, 16), hair); bun.position.set(0, 0.2, -0.13); this.head.add(bun);
    }
    this.body.add(this.head); this.group.add(this.body);
    this.group.traverse((o) => { if ((o as THREE.Mesh).isMesh) { o.castShadow = true; o.receiveShadow = kind !== "hero"; } });
  }
  private seg(n: string, a: THREE.Vector3, b: THREE.Vector3, r: number) { const m = this.limb[n]; const d = b.clone().sub(a); const l = d.length(); m.position.copy(a).addScaledVector(d, 0.5); m.quaternion.setFromUnitVectors(UP, d.normalize()); m.scale.set(r, l, r); }
  private dot(n: string, p: THREE.Vector3, r: number, s?: THREE.Vector3) { const m = this.ball[n]; m.position.copy(p); m.scale.setScalar(r); if (s) m.scale.multiply(s); }
  /** intensidade da luz do peito: 0 apagado, 1 normal, >1 em chamas */
  glow(k: number) { this.glowS.visible = this.core.visible = k > 0.01 && this.kind === "hero"; (this.core.material as unknown as THREE.ShaderMaterial).uniforms.k.value = Math.min(1.8, k); this.glowS.material.opacity = Math.min(1, 0.34 * k); this.glowS.scale.setScalar(1.3 + 0.7 * k); if (this.light) this.light.intensity = 0.26 * k; if (this.kind === "hero") this.mat.emissiveIntensity = 0.24 + 0.08 * Math.min(1.6, k); }
  face(f: Face3, t = 0, seed = 0) {
    const bl = (t + seed * 1.37) % 2.9; const blink = bl < 0.13 ? Math.abs(bl - 0.065) / 0.065 : 1; const o = Math.max(0.09, f.open * blink);
    this.eyes.forEach((e) => { e.scale.set(1, this.kind === "critic" ? Math.max(blink < 0.5 ? 0.12 : 0.5, Math.min(1.15, o)) : o, 1); });
    this.pupils.forEach((p) => { const k = this.kind === "critic" ? 0.026 : 0.02; p.position.x = (f.px ?? 0) * k; p.position.y = (f.py ?? 0) * k; });
    this.brows.forEach((b) => { const s = b.userData.s as number; b.rotation.z = -s * f.brow * 0.5; b.position.y = (b.userData.y as number) + 0.018 * f.brow + 0.012 * (f.open - 1); });
    const m = f.mouth; this.mLine.visible = f.mouthOpen < 0.25; this.mLine.scale.set(1, Math.abs(m) < 0.14 ? 0.14 : m, 1); this.mOpen.visible = f.mouthOpen >= 0.25; this.mOpen.scale.set(0.034 + 0.024 * Math.max(0, m), 0.012 + 0.045 * f.mouthOpen, 0.012);
  }
  pose(p: Pose, ground = true, lookAt?: THREE.Vector3, lookK = 1) {
    const D = DIM; const E = (d: D3, k = 1) => new THREE.Quaternion().setFromEuler(new THREE.Euler(d[0] * k, d[1] * k, d[2] * k, "YXZ"));
    const q0 = E(p.root ?? [0, 0, 0]); const q1 = q0.clone().multiply(E(p.spine, 0.5)); const q2 = q1.clone().multiply(E(p.spine, 0.6)); const qh = q2.clone().multiply(E(p.head));
    const hip = V(0, D.hip, 0); const mid = hip.clone().add(V(0, D.torso * 0.5, 0).applyQuaternion(q1)); const ch = mid.clone().add(V(0, D.torso * 0.5, 0).applyQuaternion(q2)); const hd = ch.clone().add(V(0, D.neck + D.head, 0).applyQuaternion(qh.clone().slerp(q2, 0.4)));
    const dir = (d: D3, s: number) => V(d[0] * s, d[1], d[2]).normalize(); const P: Record<string, THREE.Vector3> = {};
    for (const s of ["L", "R"] as const) {
      const g = s === "L" ? 1 : -1; const arm = s === "L" ? p.aL : p.aR; const leg: Leg = s === "L" ? p.lL : p.lR;
      const sh = ch.clone().add(V(g * D.sh, -0.03, 0).applyQuaternion(q2)); const el = sh.clone().addScaledVector(dir(arm.a, g), D.uarm); const ha = el.clone().addScaledVector(dir(arm.b, g), D.farm);
      const h0 = hip.clone().add(V(g * D.hp, 0, 0).applyQuaternion(q0)); const kn = h0.clone().addScaledVector(dir(leg.a, g), D.thigh); const an = kn.clone().addScaledVector(dir(leg.b, g), D.shin);
      Object.assign(P, { [`sh${s}`]: sh, [`el${s}`]: el, [`ha${s}`]: ha, [`h0${s}`]: h0, [`kn${s}`]: kn, [`an${s}`]: an });
    }
    const dy = ground ? 0.05 - Math.min(P.anL.y, P.anR.y) : 0; for (const v of [hip, mid, ch, hd, ...Object.values(P)]) v.y += dy;
    const r = D.r; this.seg("sp1", hip, mid, r * 1.08); this.seg("sp2", mid, ch, r * 1.1); this.seg("nk", ch, hd, r * 0.85); this.dot("hip", hip, r * 1.12); this.dot("mid", mid, r * 1.09); this.dot("ch", ch, r * 1.12);
    for (const s of ["L", "R"] as const) {
      this.seg(`ua${s}`, ch, P[`el${s}`], r * 0.86); this.seg(`fa${s}`, P[`el${s}`], P[`ha${s}`], r * 0.82); this.dot(`el${s}`, P[`el${s}`], r * 0.86); this.dot(`hd${s}`, P[`ha${s}`], r * 1.35);
      this.seg(`th${s}`, P[`h0${s}`], P[`kn${s}`], r); this.seg(`sh${s}`, P[`kn${s}`], P[`an${s}`], r * 0.95); this.dot(`kn${s}`, P[`kn${s}`], r); this.dot(`hp${s}`, P[`h0${s}`], r);
      const an = P[`an${s}`]; this.ball[`ft${s}`].rotation.set(0, (s === "L" ? 1 : -1) * 0.2, 0); this.dot(`ft${s}`, an.clone().add(V(0, 0, 0.045)), r, V(1.15, 0.95, 2)); this.feet[s].copy(an); this.hands[s].copy(P[`ha${s}`]);
    }
    this.head.position.copy(hd); this.head.quaternion.copy(qh);
    if (lookAt) { this.group.updateWorldMatrix(true, false); const t = this.group.worldToLocal(lookAt.clone()).sub(hd); const yaw = Math.max(-1, Math.min(1, Math.atan2(t.x, t.z))), pit = Math.max(-0.5, Math.min(0.5, Math.atan2(t.y, Math.hypot(t.x, t.z)))); const m = new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(-pit, yaw, 0, "YXZ")); this.head.quaternion.slerp(new THREE.Quaternion().setFromRotationMatrix(m), lookK); }
    this.chest.copy(ch); this.hip.copy(hip); this.headP.copy(hd);
    const f = V(0, -0.08, 0.075).applyQuaternion(q2).add(ch); this.core.position.copy(f); this.glowS.position.copy(ch).add(V(0, -0.05, -0.12)); if (this.light) this.light.position.copy(f).add(V(0, 0.05, 0.42));
    if (this.skirt) { this.skirt.position.copy(hip); this.skirt.quaternion.copy(q1); }
  }
  world(p: THREE.Vector3) { this.group.updateWorldMatrix(true, false); return this.group.localToWorld(p.clone()); }
}
