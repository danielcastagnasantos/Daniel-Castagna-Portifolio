// Materiais do holograma: rampa verde-limão, luz suave, contorno e dissolução.
import * as THREE from "three";

const RAMP = /* glsl */ `
vec3 ramp(float l){
  vec3 a=vec3(0.002,0.012,0.004), b=vec3(0.018,0.20,0.022), c=vec3(0.13,0.62,0.035), d=vec3(0.42,1.0,0.07), e=vec3(0.88,1.0,0.50);
  l=clamp(l,0.,1.2);
  if(l<.25) return mix(a,b,l/.25);
  if(l<.55) return mix(b,c,(l-.25)/.3);
  if(l<.85) return mix(c,d,(l-.55)/.3);
  return mix(d,e,(l-.85)/.35);
}
float hash(vec3 p){ p=fract(p*.3183099+.1); p*=17.; return fract(p.x*p.y*p.z*(p.x+p.y+p.z)); }
`;

export type HoloOpts = { base?: number; rim?: number; emissive?: number; side?: THREE.Side };
export const holoMaterial = (o: HoloOpts = {}) =>
  new THREE.ShaderMaterial({
    side: o.side ?? THREE.FrontSide,
    uniforms: {
      base: { value: o.base ?? 0.5 }, rim: { value: o.rim ?? 0.55 }, emissive: { value: o.emissive ?? 0 },
      gain: { value: 1 }, dissolve: { value: 0 }, time: { value: 0 }, lightDir: { value: new THREE.Vector3(-0.35, 0.65, 0.75).normalize() },
      fogD: { value: 26 },
    },
    vertexShader: /* glsl */ `
      #include <common>
      #include <skinning_pars_vertex>
      varying vec3 vN; varying vec3 vP; varying vec3 vW; varying vec3 vL;
      void main(){
        #include <beginnormal_vertex>
        #include <skinbase_vertex>
        #include <skinnormal_vertex>
        #include <defaultnormal_vertex>
        #include <begin_vertex>
        #include <skinning_vertex>
        vL=position;
        #ifdef USE_INSTANCING
          vec4 wp=modelMatrix*instanceMatrix*vec4(transformed,1.);
          transformedNormal=normalMatrix*mat3(instanceMatrix)*objectNormal;
        #else
          vec4 wp=modelMatrix*vec4(transformed,1.);
        #endif
        vW=wp.xyz; vec4 mv=viewMatrix*wp; vP=mv.xyz; vN=normalize(transformedNormal);
        gl_Position=projectionMatrix*mv;
      }`,
    fragmentShader: /* glsl */ `
      uniform float base,rim,emissive,gain,dissolve,time,fogD; uniform vec3 lightDir;
      varying vec3 vN; varying vec3 vP; varying vec3 vW; varying vec3 vL;
      ${RAMP}
      void main(){
        float edge=0.;
        if(dissolve>0.){ float n=hash(floor(vL*70.))*.75+.25*clamp(vL.y/1.9,0.,1.); if(n<dissolve*1.05) discard; edge=smoothstep(.1,.0,n-dissolve*1.05); }
        vec3 N=normalize(vN); if(!gl_FrontFacing) N=-N;
        vec3 E=normalize(-vP);
        float dif=dot(N,lightDir)*.5+.5; dif=pow(dif,2.6);
        float fr=pow(1.-clamp(dot(N,E),0.,1.),2.4);
        float bk=pow(clamp(dot(N,normalize(vec3(.75,.35,-.55))),0.,1.),1.6);
        float l=base*(.38+.95*dif)+rim*fr*.55+bk*.38+emissive+edge*.6;
        l+=.012*sin(vW.y*420.-time*9.);
        l*=gain*exp(-max(0.,-vP.z-7.)/fogD);
        gl_FragColor=vec4(ramp(l)*(1.+emissive*.5),1.);
      }`,
  });

/** rede/piso em grade deformável: buracos transparentes, linhas com espessura real */
export const netMaterial = () =>
  new THREE.ShaderMaterial({
    side: THREE.DoubleSide, transparent: true, depthWrite: true,
    uniforms: {
      time: { value: 0 }, bright: { value: 0.3 }, cell: { value: 0.22 }, thick: { value: 0.09 }, fogD: { value: 9 }, scroll: { value: new THREE.Vector2() },
      dent: { value: new THREE.Vector4(0, 0, 0, 1) }, // x,z,profundidade,raio
      ball: { value: new THREE.Vector3(0, 9, 0) }, // raio e altura do centro de uma bola apoiada na rede (x = raio, y = altura)
      nearFade: { value: 1.7 },
      pulse: { value: new THREE.Vector4(0, 0, 0, 0) }, // x,z,idade,amplitude
      wave: { value: 0 }, glow: { value: 0 }, sheen: { value: 0 },
    },
    vertexShader: /* glsl */ `
      uniform vec4 dent,pulse; uniform vec3 ball; uniform float wave,time; varying vec3 vW; varying vec2 vU; varying float vD; varying vec3 vN; varying float vS;
      float H(vec2 p){
        float r=length(p-dent.xy)/dent.w;
        float y=-dent.z/(1.+r*r*1.6)*(1.-smoothstep(3.2,7.,r))*(1.);
        float d=length(p-pulse.xy); float a=pulse.z;
        y+=pulse.w*exp(-a*1.7)*sin((d-a*5.5)*3.1)*exp(-pow((d-a*5.5)*.55,2.));
        y+=wave*(sin(p.x*1.25+time*2.1)*.5+sin(p.y*1.5-time*1.7+p.x*.6)*.5);
        float br=length(p-dent.xy); if(br<ball.x) y=min(y,ball.y-sqrt(max(0.,ball.x*ball.x-br*br)));
        return y;
      }
      void main(){
        vec3 p=position; vec2 q=(modelMatrix*vec4(p,1.)).xz;
        float e=.02; float h=H(q); p.y+=h;
        vN=normalize(vec3(H(q-vec2(e,0.))-H(q+vec2(e,0.)),2.*e,H(q-vec2(0.,e))-H(q+vec2(0.,e))));
        vD=-h; vU=q; vS=length(vec2(vN.x,vN.z));
        vec4 w=modelMatrix*vec4(p,1.); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w;
      }`,
    fragmentShader: /* glsl */ `
      uniform float bright,cell,thick,fogD,glow,sheen,nearFade; uniform vec2 scroll; uniform vec4 dent; varying vec3 vW; varying vec2 vU; varying float vD; varying vec3 vN; varying float vS;
      ${RAMP}
      void main(){
        vec2 g=(vU+scroll)/cell; vec2 f=abs(fract(g-.5)-.5); vec2 w=fwidth(g);
        vec2 ln=1.-smoothstep(vec2(thick)-w*.5,vec2(thick)+w*.9,f);
        vec2 cov=clamp(thick*2.2/max(w,vec2(1e-4)),0.,1.);
        ln=mix(ln,vec2(thick*2.),smoothstep(.55,1.4,w));
        float a=max(ln.x,ln.y);
        float dist=length(vW-cameraPosition);
        float near=exp(-pow(length(vU-dent.xy)/(dent.w*1.3),2.));
        float l=bright*(.65+.5*vS)+glow*near+sheen*max(0.,dot(normalize(vN),normalize(vec3(-.3,.5,.8))))*.4;
        float fg=exp(-max(0.,dist-3.)/fogD);
        a*=smoothstep(.0,.25,fg)*smoothstep(nearFade*.55,nearFade,dist);
        if(a<.02) discard;
        gl_FragColor=vec4(ramp(l*fg),a);
      }`,
  });

export const pointsMaterial = () =>
  new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    uniforms: { time: { value: 0 }, size: { value: 1 }, gain: { value: 1 }, vel: { value: new THREE.Vector3(0, 0.05, 0) }, box: { value: new THREE.Vector3(8, 6, 8) }, burst: { value: -1 }, origin: { value: new THREE.Vector3() }, power: { value: 2 }, color: { value: new THREE.Vector3(0.55, 1, 0.16) }, round1: { value: 0 } },
    vertexShader: /* glsl */ `
      attribute vec4 seed; uniform float time,size,burst,power; uniform vec3 vel,box,origin; varying float vA;
      void main(){
        vec3 p; float life=1.;
        if(burst>=0.){
          vec3 d=normalize(seed.xyz-.5+vec3(0.,.12,0.)); float sp=power*(.25+seed.w); float k=(1.-exp(-2.2*burst))/2.2;
          p=origin+d*sp*k; p.y-=.45*burst*burst; life=clamp(1.-burst/(1.1+seed.w*1.3),0.,1.);
        } else {
          p=(fract(seed.xyz+vel*time/box*(.5+seed.w)+vec3(sin(time*.3+seed.w*40.)*.01,0.,0.))-.5)*box+origin;
          life=.35+.65*abs(sin(time*(.6+seed.w*2.)+seed.x*50.));
        }
        vec4 mv=viewMatrix*vec4(p,1.); gl_Position=projectionMatrix*mv; vA=life;
        gl_PointSize=size*(.4+seed.w*seed.w*1.6)*1920./1920.*14./max(.6,-mv.z);
      }`,
    fragmentShader: /* glsl */ `
      uniform float gain,round1; uniform vec3 color; varying float vA; void main(){ vec2 q=gl_PointCoord-.5; float r=mix(max(abs(q.x),abs(q.y)),length(q),round1); float a=smoothstep(.5,.25,r)*vA*gain; gl_FragColor=vec4(color*a,a); }`,
  });

export const solidRamp = RAMP;
