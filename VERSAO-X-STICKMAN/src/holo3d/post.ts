// Render com MSAA + brilho em duas escalas (barato o bastante para CPU).
import * as THREE from "three";

const VS = `varying vec2 v; void main(){ v=uv; gl_Position=vec4(position.xy,0.,1.); }`;
export class Post {
  scene = new THREE.Scene();
  cam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2));
  main: THREE.WebGLRenderTarget; a: THREE.WebGLRenderTarget; b: THREE.WebGLRenderTarget; c: THREE.WebGLRenderTarget; d: THREE.WebGLRenderTarget;
  down: THREE.ShaderMaterial; blur: THREE.ShaderMaterial; comp: THREE.ShaderMaterial; copy: THREE.ShaderMaterial; acc?: THREE.WebGLRenderTarget;
  constructor(public r: THREE.WebGLRenderer, w: number, h: number) {
    const o = { type: THREE.HalfFloatType, depthBuffer: false };
    this.main = new THREE.WebGLRenderTarget(w, h, { type: THREE.HalfFloatType, samples: 4 });
    const rt = (k: number) => new THREE.WebGLRenderTarget(Math.round(w / k), Math.round(h / k), o);
    this.a = rt(5); this.b = rt(5); this.c = rt(18); this.d = rt(18);
    const m = (fs: string, u: Record<string, unknown>) => new THREE.ShaderMaterial({ depthTest: false, depthWrite: false, vertexShader: VS, fragmentShader: fs, uniforms: Object.fromEntries(Object.entries(u).map(([k, value]) => [k, { value }])) });
    this.down = m(`uniform sampler2D t; uniform vec2 px; varying vec2 v; void main(){ vec3 s=vec3(0.); for(int i=0;i<3;i++)for(int j=0;j<3;j++){ vec3 q=texture2D(t,v+px*(vec2(i,j)-1.)*1.6).rgb; s+=q*min(1.,2./max(1e-4,max(q.r,max(q.g,q.b)))); } s/=9.; float l=max(s.r,max(s.g,s.b)); gl_FragColor=vec4(s*smoothstep(.3,1.25,l),1.); }`, { t: null, px: new THREE.Vector2(1 / w, 1 / h) });
    this.blur = m(`uniform sampler2D t; uniform vec2 d; varying vec2 v; void main(){ vec3 s=texture2D(t,v).rgb*.1633; float w[6]; w[0]=.1531;w[1]=.1225;w[2]=.0918;w[3]=.0510;w[4]=.0; w[5]=.0; for(int i=0;i<4;i++){ vec2 o=d*float(i+1)*1.35; s+=(texture2D(t,v+o).rgb+texture2D(t,v-o).rgb)*w[i]; } gl_FragColor=vec4(s,1.); }`, { t: null, d: new THREE.Vector2() });
    this.comp = m(`uniform sampler2D t,g1,g2; uniform float bloom,time,flash,vig,split; uniform vec3 amb,fcol; uniform float hue; varying vec2 v;
      float h(vec2 p){ return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453); }
      vec3 toS(vec3 c){ return mix(12.92*c,1.055*pow(max(c,vec3(0.)),vec3(1./2.4))-.055,step(.0031308,c)); }
      void main(){ vec2 q=v; if(split>0.){ float b=floor(v.y*28.); q.x+=(h(vec2(b,floor(time*40.)))-.5)*split; }
        vec3 c=texture2D(t,q).rgb+bloom*(texture2D(g1,q).rgb*.75+texture2D(g2,q).rgb*.95);
        c+=amb*(1.2-v.y);
        c+=flash*fcol;
        vec2 e=(v-.5)*vec2(.9,1.); c*=1.-vig*smoothstep(.28,.78,length(e));
        if(hue>0.){ float mx=max(c.r,max(c.g,c.b)); float k=mx<.7?mx:.7+.3*(1.-exp(-(mx-.7)/.5)); vec3 n=c/max(mx,1e-4); n=mix(n,vec3(1.),.5*smoothstep(1.8,7.,mx)); c=n*k; }
        c=toS(clamp(c,0.,1.)); c+=(h(v*vec2(1080.,1920.)+fract(time)*91.)-.5)*.018; gl_FragColor=vec4(c,1.); }`, { t: null, g1: null, g2: null, bloom: 1, time: 0, flash: 0, vig: 0.7, split: 0, hue: 0, amb: new THREE.Vector3(0.001, 0.0042, 0.003), fcol: new THREE.Vector3(0.55, 1, 0.2) });
    this.copy = m(`uniform sampler2D t; uniform float k; varying vec2 v; void main(){ gl_FragColor=vec4(min(texture2D(t,v).rgb,vec3(6.))*k,1.); }`, { t: null, k: 1 }); this.copy.blending = THREE.AdditiveBlending; this.copy.transparent = true;
    this.quad.frustumCulled = false;
    this.scene.add(this.quad);
  }
  private pass(m: THREE.ShaderMaterial, to: THREE.WebGLRenderTarget | null) { this.quad.material = m; this.r.setRenderTarget(to); this.r.render(this.scene, this.cam); }
  render(scene: THREE.Scene, cam: THREE.Camera, u: { time: number; flash?: number; bloom?: number; split?: number }, blur?: { n: number; at: (k: number) => void }) {
    let src = this.main;
    if (blur && blur.n > 1) {
      // borrão de movimento real: média de subquadros
      this.acc ??= new THREE.WebGLRenderTarget(this.main.width, this.main.height, { type: THREE.HalfFloatType, depthBuffer: false });
      this.r.setRenderTarget(this.acc); this.r.clear();
      for (let i = 0; i < blur.n; i++) {
        blur.at((i + 0.5) / blur.n - 0.5); this.r.setRenderTarget(this.main); this.r.clear(); this.r.render(scene, cam);
        const ac = this.r.autoClear; this.r.autoClear = false; this.copy.uniforms.t.value = this.main.texture; this.copy.uniforms.k.value = 1 / blur.n; this.pass(this.copy, this.acc); this.r.autoClear = ac;
      }
      src = this.acc;
    } else { this.r.setRenderTarget(this.main); this.r.clear(); this.r.render(scene, cam); }
    this.down.uniforms.t.value = src.texture; this.pass(this.down, this.a);
    const bl = (src: THREE.WebGLRenderTarget, dst: THREE.WebGLRenderTarget) => {
      this.blur.uniforms.t.value = src.texture; this.blur.uniforms.d.value.set(1 / src.width, 0); this.pass(this.blur, dst);
      this.blur.uniforms.t.value = dst.texture; this.blur.uniforms.d.value.set(0, 1 / src.height); this.pass(this.blur, src);
    };
    bl(this.a, this.b);
    this.down.uniforms.t.value = this.a.texture; this.pass(this.down, this.c); bl(this.c, this.d); bl(this.c, this.d);
    const c = this.comp.uniforms;
    c.t.value = src.texture; c.g1.value = this.a.texture; c.g2.value = this.c.texture; c.time.value = u.time; c.flash.value = u.flash ?? 0; c.bloom.value = u.bloom ?? 0.8; c.split.value = u.split ?? 0;
    this.pass(this.comp, null);
  }
}
