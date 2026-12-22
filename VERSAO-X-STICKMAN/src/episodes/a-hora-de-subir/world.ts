// Mundo 3D da Versão X: lona elástica preta com fios dourados, blocos com palavras, feixe de luz, cenário e objetos.
import * as THREE from "three";
import type { Font } from "three/examples/jsm/loaders/FontLoader.js";
import { TextGeometry } from "three/examples/jsm/geometries/TextGeometry.js";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";

export const GOLD = 0xffbe3d;
const V2 = (x: number, y: number) => new THREE.Vector2(x, y);

export const glowTexture = () => {
  const n = 128; const d = new Uint8Array(n * n * 4);
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { const r = Math.min(1, Math.hypot(x - 63.5, y - 63.5) / 63.5); const a = Math.pow(1 - r, 2.6); const i = (y * n + x) * 4; d[i] = d[i + 1] = d[i + 2] = 255 * a; d[i + 3] = 255; }
  const t = new THREE.DataTexture(d, n, n); t.magFilter = t.minFilter = THREE.LinearFilter; t.needsUpdate = true; return t;
};

export const sheetH = (x: number, z: number, dent: THREE.Vector4) => { const r = Math.hypot(x - dent.x, z - dent.y) / dent.w; const s = Math.min(1, Math.max(0, (r - 3.2) / 3.8)); return (-dent.z / (1 + r * r * 1.6)) * (1 - s * s * (3 - 2 * s)); };

/** lona: tecido preto + fios; heat acende os fios em ouro perto do afundamento */
export const sheetMaterial = () => new THREE.ShaderMaterial({
  side: THREE.DoubleSide, transparent: true,
  uniforms: {
    cell: { value: 0.2 }, thick: { value: 0.07 }, fill: { value: 1 }, rad: { value: 99 }, fogD: { value: 7 }, nearFade: { value: 1.2 }, heat: { value: 0 }, line: { value: 1 },
    dent: { value: new THREE.Vector4(0, 0, 0, 1) }, pulse: { value: new THREE.Vector4(0, 0, 0, 0) }, ball: { value: new THREE.Vector3(0, 9, 0) }, scroll: { value: V2(0, 0) },
    pool: { value: new THREE.Vector4(0, 0, 3.2, 1) }, // x,z,raio,força da luz no chão
    sh: { value: [0, 1, 2, 3].map(() => new THREE.Vector4(0, 0, 0.3, 0)) }, // sombras de contato x,z,raio,força
  },
  vertexShader: `uniform vec4 dent,pulse; uniform vec3 ball; uniform float rad; varying vec3 vW; varying vec2 vU; varying vec3 vN;
    float H(vec2 p){ float y;
      if(ball.x>0.){ float r=length(p-dent.xy); float D=max(0.,ball.x-ball.y); float th=1.13*smoothstep(0.,1.3,D); float rc=ball.x*sin(th); float yc=-(D-ball.x*(1.-cos(th))); float ww=max(.02,-yc/max(.05,tan(th)));
        y = r<rc ? ball.y-sqrt(max(0.,ball.x*ball.x-r*r)) : yc*exp(-(r-rc)/ww); y*=1.-smoothstep(3.,6.,r); }
      else { float r=length(p-dent.xy)/dent.w; y=-dent.z/(1.+r*r*1.6)*(1.-smoothstep(3.2,7.,r)); }
      if(rad<50.) y*=1.-smoothstep(rad*.55,rad,length(p));
      float d=length(p-pulse.xy); float a=pulse.z; y+=pulse.w*exp(-a*1.9)*sin((d-a*5.5)*3.1)*exp(-pow((d-a*5.5)*.55,2.));
      return y; }
    void main(){ vec3 p=position; vec2 q=(modelMatrix*vec4(p,1.)).xz; float e=.03; p.y+=H(q);
      vN=normalize(vec3(H(q-vec2(e,0.))-H(q+vec2(e,0.)),2.*e,H(q-vec2(0.,e))-H(q+vec2(0.,e)))); vU=q; vec4 w=modelMatrix*vec4(p,1.); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }`,
  fragmentShader: `uniform float cell,thick,fill,rad,fogD,nearFade,heat,line; uniform vec2 scroll; uniform vec4 dent,pool; uniform vec4 sh[4]; varying vec3 vW; varying vec2 vU; varying vec3 vN;
    void main(){ if(length(vU)>rad) discard;
      vec2 g=(vU+scroll)/cell; vec2 f=abs(fract(g-.5)-.5); vec2 w=fwidth(g); vec2 ln=1.-smoothstep(vec2(thick)-w*.5,vec2(thick)+w*.9,f); ln=mix(ln,vec2(thick*2.),smoothstep(.55,1.4,w)); float a=max(ln.x,ln.y);
      float dist=length(vW-cameraPosition); float near=exp(-pow(length(vU-dent.xy)/(dent.w*1.5),2.));
      vec3 N=normalize(vN); vec3 E=normalize(cameraPosition-vW); if(dot(N,E)<0.) N=-N;
      float pl=exp(-pow(length(vU-pool.xy)/pool.z,2.))*pool.w; float s=1.; for(int i=0;i<4;i++) s*=1.-sh[i].w*exp(-pow(length(vU-sh[i].xy)/sh[i].z,2.));
      float dif=clamp(dot(N,normalize(vec3(.35,.85,.45))),0.,1.); vec3 R=reflect(-E,N); float sp=pow(clamp(dot(R,normalize(vec3(-.2,.55,-.8))),0.,1.),9.);
      vec3 gold=vec3(1.,.545,.075);
      vec3 fab=(vec3(.0042,.0040,.0038)*(.4+dif)+gold*pl*.017*(.3+dif)+gold*sp*.018*(.35+pl))*s;
      vec3 thr=(vec3(.034,.031,.027)*(.45+dif*.8)+gold*pl*.10)*s*line;
      float hh=heat*near; thr=mix(thr,gold*(.45+1.5*hh)+vec3(.5,.45,.25)*max(0.,hh-.8),clamp(hh*1.6,0.,1.)); fab+=gold*hh*.05;
      float fg=exp(-max(0.,dist-4.)/fogD); float al=max(a,fill); al*=mix(smoothstep(nearFade*.5,nearFade,dist),1.,fill);
      if(al<.02) discard; gl_FragColor=vec4(mix(fab,thr,a)*fg,al); }`,
});

/** fundo: poço escuro com feixe dourado e trilhos com rebites (igual ao cenário do canal) */
export const shaftMaterial = () => new THREE.ShaderMaterial({
  depthWrite: false, uniforms: { k: { value: 1 }, hw: { value: 2.7 }, ray: { value: 0 }, time: { value: 0 } },
  vertexShader: `varying vec3 vW; varying vec2 v; void main(){ v=uv; vec4 w=modelMatrix*vec4(position,1.); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }`,
  fragmentShader: `uniform float k,hw,ray,time; varying vec3 vW; varying vec2 v; void main(){ float x=abs(vW.x); float in1=1.-smoothstep(hw-.02,hw+.02,x);
    vec3 c=vec3(.0014,.0013,.0012)+vec3(1.,.55,.14)*k*(.0125*exp(-pow(x/(hw*.62),2.))+.0012)*in1;
    float ln=1.-smoothstep(.012,.03,abs(x-hw)); c+=vec3(.075,.068,.055)*ln*(.4+k*.8);
    float ry=abs(fract(vW.y/1.3)-.5)*1.3; float rv=1.-smoothstep(.028,.05,length(vec2(abs(x-hw-.13),ry))); c+=vec3(.05,.047,.042)*rv;
    float pn=1.-smoothstep(.006,.02,abs(fract(vW.y/2.6)-.5)*2.6); c+=vec3(.006,.0052,.004)*pn*in1;
    gl_FragColor=vec4(c,1.); }`,
});
/** raios de explosão */
export const raysMaterial = () => new THREE.ShaderMaterial({
  depthWrite: false, transparent: true, blending: THREE.AdditiveBlending, uniforms: { k: { value: 0 }, time: { value: 0 } },
  vertexShader: `varying vec2 v; void main(){ v=uv*2.-1.; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,
  fragmentShader: `uniform float k,time; varying vec2 v; void main(){ float a=atan(v.y,v.x); float r=length(v); float s=pow(.5+.5*sin(a*9.+time*.7),7.)+pow(.5+.5*sin(a*14.-time*1.1+2.),9.)*.8; float f=s*pow(max(0.,1.-r),1.6)+.5*pow(max(0.,1.-r),4.); gl_FragColor=vec4(vec3(1.,.57,.11)*f*k*.55,1.); }`,
});

export class Block {
  g = new THREE.Group(); txt: THREE.MeshStandardMaterial; edge: THREE.MeshStandardMaterial; box: THREE.MeshStandardMaterial;
  constructor(font: Font, text: string, public w: number, public h: number, public d: number, cache: Map<string, THREE.BufferGeometry>) {
    this.box = new THREE.MeshStandardMaterial({ color: 0x0b0b0b, roughness: 0.42, metalness: 0.25 }); this.edge = new THREE.MeshStandardMaterial({ color: 0x8c8678, roughness: 0.5, emissive: GOLD, emissiveIntensity: 0 }); this.txt = new THREE.MeshStandardMaterial({ color: 0xf5f5f5, roughness: 0.6, emissive: 0xffffff, emissiveIntensity: 0.12 });
    const b = new THREE.Mesh(new RoundedBoxGeometry(w, h, d, 2, 0.02), this.box); b.castShadow = b.receiveShadow = true; this.g.add(b);
    const e = 0.016; const add = (x: number, y: number, z: number, sx: number, sy: number, sz: number) => { const m = new THREE.Mesh(new THREE.BoxGeometry(sx, sy, sz), this.edge); m.position.set(x, y, z); this.g.add(m); };
    for (const sy of [-1, 1]) for (const sz of [-1, 1]) add(0, (sy * h) / 2, (sz * d) / 2, w, e, e); for (const sx of [-1, 1]) for (const sz of [-1, 1]) add((sx * w) / 2, 0, (sz * d) / 2, e, h, e); for (const sx of [-1, 1]) for (const sy of [-1, 1]) add((sx * w) / 2, (sy * h) / 2, 0, e, e, d);
    const key = text + w + h; let geo = cache.get(key);
    if (!geo) { geo = new TextGeometry(text, { font, size: 1, depth: 0.03, curveSegments: 5, bevelEnabled: false }); geo.computeBoundingBox(); const bb = geo.boundingBox!; const k = Math.min((w * 0.84) / (bb.max.x - bb.min.x), (h * 0.62) / (bb.max.y - bb.min.y)); geo.translate(-(bb.max.x + bb.min.x) / 2, -(bb.max.y + bb.min.y) / 2, 0); geo.scale(k, k, 1); cache.set(key, geo); }
    const t = new THREE.Mesh(geo, this.txt); t.position.z = d / 2 - 0.012; this.g.add(t); const t2 = new THREE.Mesh(geo, this.txt); t2.position.z = -d / 2 + 0.012; t2.rotation.y = Math.PI; this.g.add(t2);
  }
  /** 0 = crítica branca, 1 = conquistado (ouro); flash = brilho extra */
  lit(k: number, flash = 0) { this.txt.color.setHex(0xf5f5f5).lerp(new THREE.Color(GOLD), k); this.txt.emissive.setHex(0xffffff).lerp(new THREE.Color(0xffb62e), k); this.txt.emissiveIntensity = 0.3 + 0.25 * k + 1.3 * flash; this.edge.emissiveIntensity = 0.35 * k + 0.8 * flash; }
}

const std = (color: number, o: THREE.MeshStandardMaterialParameters = {}) => new THREE.MeshStandardMaterial({ color, roughness: 0.5, ...o });
const bx = (p: THREE.Object3D, m: THREE.Material, w: number, h: number, d: number, x: number, y: number, z: number, r = 0) => { const o = new THREE.Mesh(r ? new RoundedBoxGeometry(w, h, d, 3, r) : new THREE.BoxGeometry(w, h, d), m); o.position.set(x, y, z); o.castShadow = o.receiveShadow = true; p.add(o); return o; };
export const text3 = (font: Font, s: string, size: number, depth: number, m: THREE.Material) => { const g = new TextGeometry(s, { font, size, depth, curveSegments: 6, bevelEnabled: true, bevelThickness: 0.008, bevelSize: 0.002, bevelSegments: 2 }); g.center(); const o = new THREE.Mesh(g, m); o.castShadow = true; return o; };

export const makeBall = () => {
  const g = new THREE.Group(); const m = std(0x4a463e, { roughness: 0.38, metalness: 0.6 }); const s = new THREE.Mesh(new THREE.SphereGeometry(0.55, 64, 48), m); s.castShadow = true; g.add(s);
  const gm = std(GOLD, { roughness: 0.4, emissive: 0xffb52c, emissiveIntensity: 0.5 });
  // X dourado gravado na bola (marca do canal)
  for (const a of [-1, 1]) { const c = new THREE.Mesh(new THREE.TorusGeometry(0.548, 0.034, 10, 40, 1.15), gm); c.rotation.order = "YXZ"; c.rotation.set(0, -Math.PI / 2, 0); const h = new THREE.Group(); c.rotation.z = -0.575; const k = new THREE.Group(); k.add(c); k.rotation.y = 0; h.add(k); h.rotation.z = (a * Math.PI) / 4; g.add(h); }
  const r = new THREE.Mesh(new THREE.TorusGeometry(0.11, 0.032, 12, 32), std(0x6b665c, { metalness: 0.6 })); r.position.y = 0.63; r.castShadow = true; g.add(r);
  return { g, m, gm };
};
export const makeChain = () => { const g = new THREE.Group(); const m = std(0x77716a, { metalness: 0.55, roughness: 0.4 }); for (let i = 0; i < 22; i++) { const o = new THREE.Mesh(new THREE.TorusGeometry(0.075, 0.022, 8, 20), m); o.scale.y = 1.45; o.position.y = i * 0.165; o.rotation.y = i % 2 ? Math.PI / 2 : 0; g.add(o); } return g; };
export const makeRim = () => {
  const g = new THREE.Group(); const au = std(GOLD, { roughness: 0.35, emissive: 0xffb52c, emissiveIntensity: 0.28 }); const st = std(0x8c8678, { metalness: 0.5 });
  const t = new THREE.Mesh(new THREE.TorusGeometry(2.62, 0.1, 18, 120), au); t.rotation.x = Math.PI / 2; t.castShadow = true; g.add(t);
  const n = 72; const sp = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.013, 0.013, 0.24, 6), st, n); const M = new THREE.Matrix4(); const q = new THREE.Quaternion();
  for (let i = 0; i < n; i++) { const a = (i / n) * Math.PI * 2; q.setFromUnitVectors(new THREE.Vector3(0, 1, 0), new THREE.Vector3(Math.cos(a), 0, Math.sin(a))); M.compose(new THREE.Vector3(Math.cos(a) * 2.42, 0, Math.sin(a) * 2.42), q, new THREE.Vector3(1, 1, 1)); sp.setMatrixAt(i, M); } g.add(sp);
  for (let i = 0; i < 8; i++) { const a = (i / 8) * Math.PI * 2 + 0.3; const l = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 1.5, 12), st); l.position.set(Math.cos(a) * 2.62, -0.8, Math.sin(a) * 2.62); g.add(l); }
  return g;
};
/** fachada fina como papel, com vão de porta de verdade (ela cai e ele fica de pé no vão) */
export const makeShop = (font: Font) => {
  const g = new THREE.Group(); const wall = std(0x15130f, { roughness: 0.75 }), tr = std(0x8c8678), au = std(GOLD, { emissive: 0xffb52c, emissiveIntensity: 0.3 }), wh = std(0xe8e2d4), glass = std(0x3a2a10, { emissive: 0xffa62a, emissiveIntensity: 0.8 }), sign = std(GOLD, { emissive: 0xffb62e, emissiveIntensity: 1 }), paper = std(0xb9b0a0, { roughness: 0.95 });
  // porta central: x ±0.5, até 2.15
  bx(g, wall, 1.05, 2.15, 0.05, -1.025, 1.075, 0); bx(g, wall, 1.05, 2.15, 0.05, 1.025, 1.075, 0); bx(g, wall, 3.1, 1.15, 0.05, 0, 2.725, 0);
  bx(g, paper, 1.04, 2.14, 0.01, -1.025, 1.075, -0.032); bx(g, paper, 1.04, 2.14, 0.01, 1.025, 1.075, -0.032); bx(g, paper, 3.09, 1.14, 0.01, 0, 2.725, -0.032);
  for (const s of [-1, 1]) { bx(g, glass, 0.72, 0.95, 0.02, s * 1.025, 1.2, 0.03); for (const y of [0.7, 1.7]) bx(g, tr, 0.82, 0.05, 0.05, s * 1.025, y, 0.04); for (const x of [-0.39, 0, 0.39]) bx(g, tr, 0.04, 1.0, 0.05, s * 1.025 + x, 1.2, 0.04); bx(g, tr, 0.05, 2.15, 0.07, s * 0.525, 1.075, 0.02); }
  bx(g, tr, 1.1, 0.05, 0.07, 0, 2.17, 0.02); for (let i = 0; i < 11; i++) { const o = bx(g, i % 2 ? wh : au, 0.29, 0.04, 0.42, -1.4 + i * 0.28, 2.3, 0.2); o.rotation.x = 0.55; }
  bx(g, tr, 3.16, 0.05, 0.08, 0, 3.3, 0); const s = text3(font, "MEU NEGÓCIO", 0.36, 0.05, sign); s.position.set(0, 2.84, 0.07); g.add(s);
  return { g, glass, sign };
};
export const makeBar = () => { const g = new THREE.Group(); const a = std(0xb8b2a4, { metalness: 0.5, roughness: 0.35 }), b = std(0x141210, { roughness: 0.4 }), c = std(GOLD, { emissive: 0xffb52c, emissiveIntensity: 0.4 }); const cy = (r: number, l: number, x: number, m: THREE.Material) => { const o = new THREE.Mesh(new THREE.CylinderGeometry(r, r, l, 40), m); o.rotation.z = Math.PI / 2; o.position.x = x; o.castShadow = true; g.add(o); }; cy(0.022, 2.3, 0, a); for (const s of [-1, 1]) { cy(0.34, 0.08, s * 0.82, b); cy(0.345, 0.02, s * 0.82, c); cy(0.26, 0.07, s * 0.91, b); cy(0.265, 0.018, s * 0.91, c); cy(0.05, 0.06, s * 0.98, a); } return g; };
export const makePlane = () => {
  const g = new THREE.Group(); const a = std(0xf0ead8, { emissive: 0x6b4a14, emissiveIntensity: 0.35, side: THREE.DoubleSide }), b = std(GOLD, { emissive: 0xffb52c, emissiveIntensity: 0.35, side: THREE.DoubleSide }), w = std(0xffc44d, { emissive: 0xffb02e, emissiveIntensity: 1.8 });
  const pr = [[0, 2.6], [0.12, 2.5], [0.24, 2.2], [0.3, 1.7], [0.31, 0], [0.31, -1.4], [0.22, -2.1], [0.08, -2.7], [0, -2.75]].map(([x, y]) => V2(x, y)); const f = new THREE.Mesh(new THREE.LatheGeometry(new THREE.SplineCurve(pr).getPoints(40).map((p) => V2(Math.max(0, p.x), p.y)), 36), a); f.rotation.z = -Math.PI / 2; g.add(f);
  const wing = (p: number[][], th: number) => new THREE.Mesh(new THREE.ExtrudeGeometry(new THREE.Shape(p.map(([x, y]) => V2(x, y))), { depth: th, bevelEnabled: true, bevelSize: 0.015, bevelThickness: 0.012, bevelSegments: 2 }), b); const mn = [[0.65, 0], [-0.45, 2.7], [-0.75, 2.7], [-0.5, 0], [-0.75, -2.7], [-0.45, -2.7]];
  const w1 = wing(mn, 0.04); w1.rotation.x = Math.PI / 2; w1.position.y = -0.08; g.add(w1); const w2 = wing(mn.map(([x, y]) => [x * 0.42 - 2.3, y * 0.36]), 0.03); w2.rotation.x = Math.PI / 2; w2.position.y = 0.08; g.add(w2); const fin = wing([[-1.95, 0.15], [-2.5, 1], [-2.8, 1], [-2.6, 0.1]], 0.04); g.add(fin);
  for (const s of [-1, 1]) for (let i = 0; i < 17; i++) bx(g, w, 0.07, 0.09, 0.02, 1.7 - i * 0.2, 0.08, s * 0.3); return g;
};
export const makeBag = () => { const g = new THREE.Group(); const a = std(GOLD, { roughness: 0.55, emissive: 0x7a4a00, emissiveIntensity: 0.3 }), b = std(0x2a2620); bx(g, a, 0.42, 0.6, 0.24, 0, 0.36, 0, 0.05); for (const x of [-0.12, 0, 0.12]) bx(g, b, 0.018, 0.5, 0.25, x, 0.36, 0.002); for (const x of [-0.1, 0.1]) bx(g, b, 0.018, 0.36, 0.018, x, 0.8, -0.06); bx(g, b, 0.24, 0.035, 0.035, 0, 0.98, -0.06, 0.012); return g; };
export const makePhone = () => { const g = new THREE.Group(); bx(g, std(0x0a0a0a, { roughness: 0.3 }), 0.15, 0.29, 0.022, 0, 0, 0, 0.012); const s = std(0xffffff, { emissive: 0xffffff, emissiveIntensity: 1.6 }); bx(g, s, 0.13, 0.262, 0.004, 0, 0, 0.011); return { g, s }; };
export const makeLedge = (len: number) => { const g = new THREE.Group(); bx(g, std(0x0d0c0b, { roughness: 0.7 }), len, 0.6, 1.5, 0, -0.3, 0); const e = std(0x7d776a, { emissive: 0x3a352b, emissiveIntensity: 0.4 }); bx(g, e, len, 0.025, 0.025, 0, 0, 0.75); bx(g, e, len, 0.02, 0.02, 0, -0.6, 0.75); return g; };
