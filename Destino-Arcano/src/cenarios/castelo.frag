#version 300 es
// Castelo do Destino Arcano: cenário 3D em campo de distância com acabamento de ilustração.
precision highp float;
precision highp int;
layout(location=0) out vec4 oCor;
layout(location=1) out vec4 oGeo; // normal.xyz, distância
uniform vec2 uRes; uniform vec3 uCam; uniform vec3 uAlvo; uniform float uFov;
uniform int uCena;      // 0 salão, 1 cripta
uniform float uPorta;   // 0 fechada, 1 aberta
uniform float uPedra;   // 1 mostra a pedra ritual
uniform float uExp;     // exposição
uniform vec3 uTinta;    // tinta geral
uniform sampler2D uMural;
#define W 2.7
#define H 2.7
#define FUNDO 12.0
#define PZ 3.3
float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float a=.5,s=0.;for(int i=0;i<5;i++){s+=a*vn(p);p=mat2(1.6,1.2,-1.2,1.6)*p;a*=.5;}return s;}
float box(vec3 p,vec3 b,float r){vec3 q=abs(p)-b+r;return length(max(q,0.))+min(max(q.x,max(q.y,q.z)),0.)-r;}
float cap(vec3 p,vec3 a,vec3 b,float r){vec3 pa=p-a,ba=b-a;float h=clamp(dot(pa,ba)/dot(ba,ba),0.,1.);return length(pa-ba*h)-r;}
float arco(vec2 p,float w,float h){ // interior de um vão em arco: negativo dentro
  return p.y>h?length(p-vec2(0,h))-w:abs(p.x)-w;}
vec2 U(vec2 a,vec2 b){return a.x<b.x?a:b;}
vec2 mapa(vec3 p){
  vec2 r=vec2(1e5,0.);
  if(uCena==0){
    r=U(r,vec2(p.y,1.));
    // paredes laterais, com vão da passagem na esquerda
    float vao=arco(vec2(p.z-PZ,p.y),.62,1.35);
    float pe=p.x+W;                     // parede esquerda
    float pf=max(p.x+W, -max(vao, -(p.x+W+2.6))); // escava 2.6 m
    if(uPorta>.01){ float esc=max(vao,-(p.x+W+3.2)); pe=max(pe,-esc);
      // folha de pedra que correu para dentro
      pe=min(pe,box(p-vec3(-W-.35,.95,PZ-1.25*uPorta),vec3(.12,1.1,.62),.03)); }
    r=U(r,vec2(pe,2.)); r=U(r,vec2(W-p.x,2.));
    // moldura da passagem
    float mold=max(abs(vao-.10)-.10,abs(p.x+W)-.07); r=U(r,vec2(mold,11.));
    // abóbada
    r=U(r,vec2(p.y>H?W-length(vec2(p.x,p.y-H)):length(vec2(max(W-abs(p.x),0.),H-p.y))+.004,3.)); 
    r=U(r,vec2(FUNDO-p.z,4.));
    // arcos de pedra e pilastras ritmados
    float zz=p.z-1.6; float k=clamp(floor(zz/3.4+.5),-1.,2.); vec3 q=vec3(p.x,p.y,zz-3.4*k);
    float pil=box(vec3(abs(q.x)-W,q.y-H*.5,q.z),vec3(.22,H*.5,.26),.04);
    float bas=min(box(vec3(abs(q.x)-W,q.y-.16,q.z),vec3(.32,.17,.36),.04),box(vec3(abs(q.x)-W,q.y-H,q.z),vec3(.32,.10,.36),.04));
    float arc=max(max(abs(length(vec2(q.x,q.y-H))-W)-.20,abs(q.z)-.24),H-q.y);
    r=U(r,vec2(min(min(pil,bas),arc),7.));
    // suportes de tocha nas pilastras
    vec3 t=vec3(abs(q.x)-(W-.42),q.y-1.98,q.z);
    float toc=min(cap(t,vec3(.0,-.42,0),vec3(-.04,.05,0),.035),cap(t,vec3(-.04,.05,0),vec3(-.05,.16,0),.085));
    toc=min(toc,cap(t,vec3(0,-.22,0),vec3(.22,-.28,0),.028)); r=U(r,vec2(toc,8.));
    // degraus e estrado
    float dg=1e5; for(int i=0;i<6;i++){float fi=float(i); dg=min(dg,box(p-vec3(0,.10+.2*fi-.1,10.6+.36*fi),vec3(W+.2,.2,3.1),.025));}
    r=U(r,vec2(dg,5.));
    // trono
    vec3 th=p-vec3(0,1.2,11.0);
    float tr=box(th-vec3(0,.28,0),vec3(.46,.28,.36),.04);
    tr=min(tr,box(th-vec3(0,.72,.30),vec3(.46,.72,.09),.05));
    tr=min(tr,box(vec3(abs(th.x)-.46,th.y-.42,th.z),vec3(.08,.42,.38),.04));
    tr=min(tr,cap(vec3(abs(th.x),th.yz),vec3(.42,1.40,.3),vec3(.50,1.72,.3),.06));
    tr=min(tr,cap(th,vec3(0,1.40,.3),vec3(0,1.88,.3),.07)); r=U(r,vec2(tr,6.));
    // estandartes
    vec3 b=p-vec3(0,3.0,FUNDO-.16); float on=.03*sin(p.y*3.+p.x*4.);
    float ban=box(vec3(abs(b.x)-1.95,b.y,b.z+on),vec3(.40,1.25,.015),.01); 
    ban=max(ban,-(b.y+1.25-abs(abs(b.x)-1.95)*.7)); r=U(r,vec2(ban,10.));
    if(uPedra>.5){ // pedra ritual
      vec3 s=p-vec3(.42,.0,3.35); float a=.35; s.xz=mat2(cos(a),-sin(a),sin(a),cos(a))*s.xz;
      float f=1.-.16*s.y; float st=box(vec3(s.x/f,s.y-.52,s.z/f),vec3(.36,.52,.30),.10);
      st+=.03*(vn(s.xy*5.+s.z*3.)-.5); r=U(r,vec2(st*.85,9.));
      r=U(r,vec2(box(p-vec3(.42,.05,3.35),vec3(.74,.06,.6),.03),5.)); }
  } else {
    // cripta: nave imensa com colunas
    r=U(r,vec2(p.y,1.));
    float zz=p.z; float k=clamp(floor(zz/4.2+.5),0.,14.); float qz=zz-4.2*k;
    float X=abs(p.x)-5.2; float cx=X; 
    r=U(r,vec2(length(vec2(cx,qz))-.52+.012*sin(p.y*5.),7.));
    r=U(r,vec2(box(vec3(cx,p.y-.25,qz),vec3(.78,.27,.78),.05),7.));
    r=U(r,vec2(box(vec3(cx,p.y-5.4,qz),vec3(.85,.25,.85),.05),7.));
    r=U(r,vec2(max(max(abs(length(vec2(cx*0.+abs(p.x)-0.,p.y-5.4))-5.2)-.35,abs(qz)-.4),5.4-p.y),7.));
    float ab=11.2-p.y+.0*p.x; r=U(r,vec2(ab,3.));
    r=U(r,vec2(11.-abs(p.x),2.)); r=U(r,vec2(62.-p.z,4.));
  }
  return r;
}
vec3 nor(vec3 p){vec2 e=vec2(.0012,0);float d=mapa(p).x;return normalize(vec3(mapa(p+e.xyy).x-mapa(p-e.xyy).x,mapa(p+e.yxy).x-mapa(p-e.yxy).x,mapa(p+e.yyx).x-mapa(p-e.yyx).x));}
float ao(vec3 p,vec3 n){float s=0.,w=1.;for(int i=1;i<=5;i++){float d=.09*float(i);s+=(d-mapa(p+n*d).x)*w;w*=.7;}return clamp(1.-1.35*s,0.,1.);}
float som(vec3 p,vec3 l,float mx){float t=.06,r=1.;for(int i=0;i<30;i++){float h=mapa(p+l*t).x;r=min(r,9.*h/t);t+=clamp(h,.04,.5);if(r<.01||t>mx)break;}return clamp(r,0.,1.);}
// tijolo: devolve (id, linha escura, chanfro claro)
vec4 tij(vec2 u,vec2 s,float g){
  u+=.022*(vec2(fbm(u*3.1),fbm(u*3.1+7.))-.5); vec2 q=u/s; float ln=floor(q.y); q.x+=.5*mod(ln,2.)+.17*h21(vec2(ln,3.));
  vec2 id=floor(q),f=fract(q); vec2 d=min(f,1.-f)*s; float m=min(d.x,d.y); float r=length(max(vec2(.05)-d,0.));
  float linha=1.-smoothstep(g*.6,g*1.5,m-r*.25); float luz=smoothstep(g*4.5,g*1.6,(1.-f.y)*s.y)*(1.-linha);
  float somb=smoothstep(g*5.,g*1.4,f.y*s.y)*(1.-linha);
  return vec4(h21(id+.5),linha,luz,somb);}
void main(){
  vec2 uv=(gl_FragCoord.xy*2.-uRes)/uRes.y;
  vec3 f=normalize(uAlvo-uCam),rt=normalize(cross(vec3(0,1,0),f)),up=cross(f,rt);
  vec3 rd=normalize(f*1./tan(uFov*.5)+rt*uv.x+up*uv.y),ro=uCam;
  float t=.05;vec2 h;for(int i=0;i<170;i++){h=mapa(ro+rd*t);if(h.x<.0008*t||t>90.)break;t+=h.x*.86;}
  vec3 p=ro+rd*t,n=nor(p); int m=int(h.y+.5);
  vec3 c=vec3(.5); vec4 b=vec4(.5,0,0,0); float g=.013; vec2 u=p.xz;
  vec3 pedra=vec3(.44,.385,.335);
  if(m==1){ u=p.xz; b=tij(u,uCena==0?vec2(1.02,.86):vec2(1.6,1.6),.012); c=vec3(.40,.335,.275); }
  else if(m==2){ u=vec2(p.z,p.y); b=tij(u,vec2(.78,.36),.012); c=pedra; }
  else if(m==3){ float a=atan(p.x,p.y-H); u=vec2(a*W,p.z); b=tij(u,vec2(.62,.34),.013); c=pedra*.95; }
  else if(m==4){ u=p.xy; b=tij(u,vec2(.86,.40),.012); c=pedra; }
  else if(m==5){ u=abs(n.y)>.5?p.xz:p.xy; b=tij(u+vec2(floor(p.y*5.)*.37,0.),abs(n.y)>.5?vec2(1.1,2.):vec2(1.1,.8),.012); c=vec3(.45,.375,.30)*(abs(n.y)>.5?1.18:.8); }
  else if(m==6){ c=vec3(.15,.115,.10); if(abs(n.z)>.5&&abs(p.x)<.33&&p.y<3.1) c=vec3(.33,.07,.09); u=p.xy*2.; }
  else if(m==7){ u=abs(n.x)>.5?vec2(p.z,p.y):p.xy; if(uCena==1) u=vec2(atan(p.z,abs(p.x)-5.2)*.5,p.y); if(uCena==0&&p.y>H+.12){float a=atan(p.x,p.y-H);u=vec2(p.z+.5,a*W);b=tij(u,vec2(2.,.42),.013);} else b=tij(u,vec2(1.3,.46),.013); c=pedra*1.14; }
  else if(m==8){ c=vec3(.115,.10,.10); u=p.xy*3.; }
  else if(m==9){ u=p.xy*1.5+p.z; c=vec3(.40,.40,.44); b.x=.5; }
  else if(m==10){ u=p.xy; c=vec3(.40,.075,.085); vec2 q=vec2(abs(p.x)-1.95,p.y-3.25); float a=atan(q.y,q.x),r=length(q); 
     float sol=step(r,.13)+step(.155,r)*step(r,.155+.10*(1.-abs(fract(a*12./6.2832)-.5)*2.)); c=mix(c,vec3(.80,.60,.27),clamp(sol,0.,1.)); 
     if(abs(q.x)>.345||p.y<1.95+abs(q.x)*.7+.08) c=vec3(.70,.51,.23); c*=.82+.3*sin(p.x*22.+sin(p.y*2.))*.5+.1; }
  else if(m==11){ vec2 q=vec2(p.z-PZ,p.y-1.35); float a=atan(q.x,max(q.y,.0001)); u=q.y>0.?vec2(a*.72,0.):vec2(0.,p.y); float s=q.y>0.?a*.72/.27:p.y/.34; float fr=abs(fract(s)-.5); b=vec4(h21(vec2(floor(s),2.)),smoothstep(.45,.485,fr),0.,0.); c=pedra*1.22; }
  // mural pintado na parede do fundo
  if(uCena==0&&m==4){ vec2 q=(p.xy-vec2(0.,3.80))/vec2(2.62,2.31)+.5; if(q.x>0.&&q.x<1.&&q.y>0.&&q.y<1.){ vec4 mu=texture(uMural,vec2(q.x,1.-q.y)); c=mix(c,mu.rgb*.95,mu.a*.92); b.yzw*=.55; } }
  float man=fbm(u*2.3+3.), gr=fbm(u*vec2(14.,9.)), pin=fbm(u*vec2(3.,26.)+man*4.);
  if(m!=10&&m!=6&&m!=8) c*=mix(.80,1.20,b.x);
  c*=mix(.80,1.17,man)*mix(.92,1.08,gr)*mix(.93,1.07,pin);
  c=mix(c,c*vec3(1.06,.98,.88),b.x*.7);
  // rachaduras finas
  float ra=abs(fbm(u*1.7+20.)-.5); if(m<6||m==7) c*=mix(.62,1.,smoothstep(.0,.0065,ra+.03*step(.42,b.x)));
  c*=1.+.34*b.z-.22*b.w; c=mix(c,c*.16,b.y*.92);
  float A=ao(p,n);
  vec3 L=vec3(0.);
  if(uCena==0){
    L+=vec3(.030,.030,.046)*(.65+.35*n.y);
    for(int i=0;i<8;i++){ float s=i%2==0?-1.:1.; float zz=1.6+3.4*float(i/2-1); 
      vec3 lp=vec3(s*(W-.55),2.28,zz); vec3 d=lp-p; float D=length(d); vec3 l=d/D; 
      if(D>8.)continue; float df=clamp(dot(n,l)*.8+.2,0.,1.); float sh=mix(.35,1.,som(p+n*.02,l,D-.45)); 
      L+=vec3(1.,.50,.19)*1.75*df*sh/(1.+1.5*D*D)*(1.-smoothstep(4.,8.,D)); }
    // luz de cima sobre o trono
    vec3 d=vec3(0,5.2,9.2)-p; float D=length(d); L+=vec3(.60,.50,.46)*.42*clamp(dot(n,d/D)*.75+.25,0.,1.)/(1.+.10*D*D);
    d=vec3(.3,3.6,1.2)-p; D=length(d); L+=vec3(.75,.50,.32)*.20*clamp(dot(n,d/D)*.7+.3,0.,1.)/(1.+.16*D*D);
    if(uPorta>.01){ vec3 lp=vec3(-W-1.7,1.35,PZ+.1); d=lp-p; D=length(d); vec3 l=d/D; float sh=som(p+n*.02,l,D-.1); L+=uPorta*vec3(.16,.40,1.)*1.7*clamp(dot(n,l)*.7+.3,0.,1.)*sh/(1.+.42*D*D); }
  } else {
    L+=vec3(.016,.020,.044)*(.6+.4*n.y); 
    vec3 d=vec3(0,9.5,14.)-p; float D=length(d); L+=vec3(.20,.32,.85)*.62*clamp(dot(n,d/D)*.6+.4,0.,1.)/(1.+.012*D*D);
    d=vec3(0,1.6,p.z+2.)-p; D=length(d); L+=vec3(.42,.20,.85)*.10*clamp(dot(n,d/D)*.6+.4,0.,1.)/(1.+.06*D*D);
  }
  c*=L*mix(.42,1.,A)*uExp;
  if(uCena==1) c=mix(vec3(.010,.012,.034)*uExp,c,exp(-max(t-6.,0.)*.05));
  else c=mix(c,vec3(.022,.015,.014),1.-exp(-max(t-7.,0.)*.028));
  c*=uTinta; c=c/(1.+.38*c); c=pow(max(c,0.),vec3(.4545));
  c=mix(c,c*c*(3.-2.*c),.55); c=pow(c,vec3(1.22))*1.04;
  // leve patamar de pintura
  float lum=dot(c,vec3(.3,.6,.1)); float q=floor(lum*15.+.5+.7*(man-.5))/15.; c*=mix(1.,q/max(lum,.001),.22);
  oCor=vec4(c,1.); oGeo=vec4(n,t+float(m)*.0);
}
