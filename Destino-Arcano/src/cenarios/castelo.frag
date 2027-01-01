#version 300 es
// Castelo do Destino Arcano: cenário 3D em campo de distância com acabamento de ilustração.
precision highp float;
precision highp int;
layout(location=0) out vec4 oCor;
layout(location=1) out vec4 oGeo; // normal.xyz, distância
uniform vec2 uRes; uniform vec3 uCam; uniform vec3 uAlvo; uniform float uFov;
uniform int uCena;      // 0 salão, 1 cripta, 2 quarto do Nilo, 3 túnel atrás da porta (uPedra = nicho aberto), 4 pátio à noite (uPedra = fogueira montada)
uniform float uPorta;   // 0 fechada, 1 aberta. No pátio: 0 lenha apagada, 1 fogueira acesa, 2 sacada destruída, 3 amanhecer do lado de fora do portão (sem grade: ela é desenhada na cena)
uniform float uPedra;   // 1 mostra a pedra ritual
uniform float uExp;     // exposição
uniform vec3 uTinta;    // tinta geral
uniform sampler2D uMural;
#define W 2.7
#define H 2.7
#define FUNDO 12.0
#define PZ 3.3
// túnel: meia largura, altura da nascente da abóbada, parede da porta
#define TW 1.55
#define TH 1.85
#define TZ 4.6
// pátio: meia largura, fachada, portão, meio da fogueira, raio das torres
#define PX 4.2
#define PF 11.0
#define PG 5.0
#define PB vec3(0.,0.,4.2)
float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float a=.5,s=0.;for(int i=0;i<5;i++){s+=a*vn(p);p=mat2(1.6,1.2,-1.2,1.6)*p;a*=.5;}return s;}
float box(vec3 p,vec3 b,float r){vec3 q=abs(p)-b+r;return length(max(q,0.))+min(max(q.x,max(q.y,q.z)),0.)-r;}
float cap(vec3 p,vec3 a,vec3 b,float r){vec3 pa=p-a,ba=b-a;float h=clamp(dot(pa,ba)/dot(ba,ba),0.,1.);return length(pa-ba*h)-r;}
float arco(vec2 p,float w,float h){ // interior de um vão em arco: negativo dentro
  return p.y>h?length(p-vec2(0,h))-w:abs(p.x)-w;}
vec2 U(vec2 a,vec2 b){return a.x<b.x?a:b;}
float ameia(vec3 q,float per){q.x-=per*floor(q.x/per+.5);return box(q-vec3(0.,.30,0.),vec3(per*.30,.34,.20),.03);}
mat2 gira(float a){float c=cos(a),s=sin(a);return mat2(c,-s,s,c);}
vec2 patio(vec3 p){
  vec2 r=vec2(p.y+.012*vn(p.xz*3.),1.);
  // muros laterais com arcada e ameias
  float X=PX-abs(p.x),qz=p.z-2.6-3.2*floor((p.z-2.6)/3.2+.5),vao=arco(vec2(qz,p.y),.95,1.25);
  float la=max(max(X,-X-1.6),p.y-4.2); if(uPorta>2.5) la=max(la,-p.z-PG-1.5); r=U(r,vec2(max(la,-max(vao,-(X+.8))),2.));
  r=U(r,vec2(max(abs(vao-.10)-.10,abs(X)-.06),32.));
  r=U(r,vec2(min(box(vec3(X,p.y-4.02,0.),vec3(.14,.10,1.),.02),ameia(vec3(p.z,p.y-4.2,X+.25),.95))+(uPorta>2.5&&p.z<-PG-1.5?50.:0.),7.));
  // fachada: porta da sacada, cornija, ameias
  float F=PF-p.z,dv=max(arco(vec2(p.x,p.y-3.),.72,1.25),3.02-p.y);
  float fa=max(max(F,-F-1.4),p.y-6.1); r=U(r,vec2(max(fa,-max(dv,-(F+.9))),4.));
  r=U(r,vec2(max(max(abs(arco(vec2(p.x,p.y-3.),.72,1.25)-.09)-.09,abs(F)-.07),3.-p.y),33.));
  r=U(r,vec2(min(box(vec3(0.,p.y-5.9,F),vec3(1.,.10,.15),.02),ameia(vec3(p.x,p.y-6.1,F+.25),.95)),7.));
  r=U(r,vec2(max(PF+.86-p.z,max(dv-.03,p.z-PF-1.2)),31.));
  // torres com coroa e telhado
  vec2 tq=vec2(abs(p.x)-3.75,p.z-11.5); float tr=length(tq),a=atan(tq.y,tq.x);
  float to=max(tr-1.25,p.y-8.2); r=U(r,vec2(to,34.));
  float ar=a/6.2832*11.; ar=(ar-floor(ar+.5))/11.*6.2832*1.4;
  r=U(r,vec2(min(max(tr-1.45,abs(p.y-8.05)-.24),box(vec3(ar,p.y-8.55,tr-1.32),vec3(.24,.34,.13),.03)),34.));
  r=U(r,vec2(max((tr*3.6+(p.y-8.5)*1.32-1.32*3.6)/3.84,8.5-p.y),30.));
  // sacada
  bool ru=uPorta>1.5,dia=uPorta>2.5; float sl=min(box(p-vec3(0.,2.9,10.1),vec3(1.62,.13,.95),.03),box(p-vec3(0.,3.70,9.22),vec3(1.66,.055,.12),.02));
  float pa=box(p-vec3(0.,3.34,9.24),vec3(1.60,.34,.07),.02); pa=max(pa,-box(vec3(abs(abs(p.x)-.80)-.0,p.y-3.36,p.z-9.16),vec3(.30,.20,.05),.02));
  float si=min(box(vec3(abs(p.x)-1.58,p.y-3.36,p.z-10.05),vec3(.06,.34,.84),.02),box(vec3(abs(p.x)-1.20,p.y-2.55,p.z-10.55),vec3(.13,.28,.45),.05));
  float sac=min(min(sl,pa),si);
  if(ru) sac=max(sac,-(length((p-vec3(.18,3.35,9.15))*vec3(.86,.9,1.))-1.34+.34*vn(p.xy*3.6+p.z*2.)));
  r=U(r,vec2(sac,7.));
  if(!ru) r=U(r,vec2(box(p-vec3(0.,3.18,9.13),vec3(.46,.62,.015),.01),35.));
  // estandartes da fachada
  float on=.03*sin(p.y*3.+p.x*4.); r=U(r,vec2(box(vec3(abs(p.x)-1.98,p.y-4.55,F-.10+on),vec3(.27,.95,.015),.01),36.));
  // braseiros e suportes
  vec3 b=vec3(abs(p.x)-1.80,p.y,p.z-6.6-4.6*clamp(floor((p.z-6.6)/4.6+.5),-1.,0.)); if(p.z<4.3) b.x-=.15;
  float br=min(cap(b,vec3(0.),vec3(0.,1.36,0.),.032),max(length(b-vec3(0.,1.56,0.))-.19,b.y-1.58));
  br=min(br,min(box(b-vec3(0.,.03,0.),vec3(.16,.03,.16),.01),abs(b.y-.9)<.2?cap(b,vec3(0.,.86,0.),vec3(0.,.94,0.),.05):1e5));
  vec3 e=vec3(abs(p.x)-1.22,p.y-4.40,F-.10); br=min(br,min(cap(e,vec3(0.,-.30,-.0),vec3(0.,.0,.12),.03),cap(e,vec3(0.,.02,.12),vec3(0.,.10,.12),.07)));
  float G=p.z+PG; vec3 gq=vec3(abs(p.x)-1.72,p.y-2.25,G-.08); br=min(br,min(cap(gq,vec3(0.,-.34,0.),vec3(0.,.0,.14),.035),cap(gq,vec3(0.,.02,.14),vec3(0.,.12,.14),.085))); r=U(r,vec2(br,8.));
  // muro do portão
  float gv=arco(p.xy,1.15,1.65),ga=max(max(G,-G-1.6),p.y-4.6); r=U(r,vec2(max(ga,-max(gv,-(G+1.7))),4.));
  r=U(r,vec2(max(abs(gv-.12)-.12,abs(G)-.08),37.)); if(!dia) r=U(r,vec2(max(gv-.03,abs(G+1.72)-.06),31.)); else if(G<-1.2){ float lo=-G-1.6; float te=p.y-.10*vn(p.xz*.9)*smoothstep(.5,4.,lo)-1.1*smoothstep(7.,26.,lo)*vn(p.xz*.16+3.)*smoothstep(.8,5.,abs(p.x-.9*sin(lo*.22))); r=U(r,vec2(te*.7,41.)); vec2 cm=vec2(p.x-9.,p.z+30.); r=U(r,vec2((length(vec3(cm.x,p.y+6.,cm.y))-10.4)*.9,41.)); cm=vec2(p.x+10.,p.z+36.); r=U(r,vec2((length(vec3(cm.x,p.y+7.,cm.y))-12.6)*.9,41.)); for(int i=0;i<6;i++){ float f=float(i),sx=i%2==0?-1.:1.; vec3 q=p-vec3(sx*(2.9+1.5*h21(vec2(f,4.))),0.,-10.2-2.9*f); float cp=min(length((q-vec3(0.,1.75,0.))*vec3(1.,.8,1.))-.62-.10*vn(p.xy*5.),max(length(q.xz)-.09,q.y-1.5)); r=U(r,vec2(cp*.7,q.y>.95?42.:18.)); } }
  r=U(r,vec2(min(box(vec3(0.,p.y-4.42,G),vec3(1.,.10,.15),.02),ameia(vec3(p.x,p.y-4.6,G+.25),.95)),7.));
  if(!dia){ float gx=p.x-.26*clamp(floor(p.x/.26+.5),-4.,4.); r=U(r,vec2(max(max(min(cap(vec3(gx,p.y,G+.45),vec3(0.,2.42,0.),vec3(0.,3.,0.),.028),box(vec3(0.,p.y-2.60,G+.45),vec3(1.,.03,.03),.01)),gv),-3.+0.*p.y),8.)); }
  vec2 gt=vec2(p.x-2.9,p.z+(dia?-60.:8.2)); float g2=length(gt); r=U(r,vec2(min(max(g2-1.5,p.y-8.4),max(g2-1.7,abs(p.y-8.3)-.25)),34.)); r=U(r,vec2(max((g2*3.8+(p.y-8.6)*1.65-1.65*3.8)/4.14,8.6-p.y),30.));
  // lenha em roda e poste
  if(uPedra>.5){ vec3 q=p-PB; float rr=length(q.xz),an=atan(q.z,q.x); if(rr<2.2&&q.y<3.6){
      float s1=an/6.2832*13.,i1=floor(s1+.5),t1=(s1-i1)/13.*6.2832*rr,h1=h21(vec2(i1,3.)); float le=cap(vec3(rr,q.y,t1),vec3(1.06+.16*h1,.05,0.),vec3(.26,.66+.08*h1,0.),.088);
      float s2=an/6.2832*9.+.4,i2=floor(s2+.5),t2=(s2-i2)/9.*6.2832*rr,h2=h21(vec2(i2,7.)); le=min(le,cap(vec3(rr,q.y,t2),vec3(1.24+.14*h2,.10+.10*h2,.10),vec3(.40,.40,-.05),.078));
      le=min(le,cap(q,vec3(-.95,.12,-.86),vec3(.52,.20,-1.02),.10)); le=min(le,cap(q,vec3(.20,.10,-1.24),vec3(1.10,.24,-.62),.09));
      le=min(le,max(rr-.44,abs(q.y-.70)-.035)); r=U(r,vec2(le*.9,29.));
      r=U(r,vec2(min(cap(q,vec3(0.,.5,.24),vec3(0.,2.46,.24),.078),cap(q,vec3(0.,2.44,.24),vec3(0.,2.58,.24),.05)),38.)); } }
  if(ru){ for(int i=0;i<12;i++){ float f=float(i),h=h21(vec2(f,2.)),j=h21(vec2(f,9.)); vec3 q=p-vec3((h-.5)*3.5,.10+.13*j,8.9-1.5*j+.5*sin(f*2.)); q.xz=gira(f*1.3)*q.xz; q.xy=gira((j-.5)*1.1)*q.xy; r=U(r,vec2(box(q,vec3(.16+.20*h,.10+.12*j,.14+.15*h21(vec2(j,f))),.03),39.)); }
    vec3 q=p-vec3(0.,-.25,9.6); r=U(r,vec2((length(q*vec3(.55,1.,.8))-.78+.10*vn(p.xz*5.+p.y*3.))*.8,39.)); }
  return r; }
vec3 ceu(vec3 rd,float s){ float e=rd.y/max(length(rd.xz),.001); vec2 a=vec2(atan(rd.x,rd.z*s),e); vec3 c=mix(vec3(.085,.135,.31),vec3(.012,.020,.075),smoothstep(-.02,.60,e));
  float nu=fbm(a*vec2(2.4,7.)+vec2(3.,1.)); c=mix(c,vec3(.14,.20,.42),smoothstep(.48,.80,nu)*.6*smoothstep(.75,.12,e));
  vec3 L=normalize(s>0.?vec3(-2.15,7.75,16.):vec3(-3.0,7.4,-16.)); float d=acos(clamp(dot(rd,L),-1.,1.));
  vec2 g=a*105.; float k=h21(floor(g)); if(k>.970){ vec2 f=fract(g)-.5-.3*(vec2(h21(floor(g)+1.),h21(floor(g)+2.))-.5); c+=vec3(.80,.88,1.)*smoothstep(.20,.02,length(f))*(.25+1.1*h21(floor(g)+5.))*smoothstep(.05,.3,e); }
  c+=vec3(.20,.32,.78)*exp(-d*11.)*1.1+vec3(.10,.17,.44)*exp(-d*3.2)*.42; vec3 lu=vec3(.95,.98,1.06)*(1.-.30*smoothstep(.42,.72,fbm((rd.xy-L.xy)*46.+4.))); return mix(c,lu*2.1,smoothstep(.058,.0545,d)); }
vec3 aurora(vec3 rd){ float e=rd.y/max(length(rd.xz),.001); vec2 a=vec2(atan(rd.x,-rd.z),e); vec3 c=mix(vec3(1.55,.80,.36),vec3(.95,.42,.40),smoothstep(.0,.16,e)); c=mix(c,vec3(.34,.26,.50),smoothstep(.10,.42,e)); c=mix(c,vec3(.085,.115,.30),smoothstep(.34,.95,e));
  float nu=fbm(a*vec2(2.0,9.)+vec2(1.,4.)); c=mix(c,vec3(1.7,.86,.52),smoothstep(.50,.72,nu)*.6*smoothstep(.55,.06,e)); vec3 L=normalize(vec3(.10,.125,-1.)); float d=acos(clamp(dot(rd,L),-1.,1.)); c+=vec3(1.5,.85,.34)*exp(-d*7.)*.9; return mix(c,vec3(3.4,2.7,1.5),smoothstep(.066,.060,d)); }
vec2 mapa(vec3 p){
  if(uCena==4) return patio(p);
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
  } else if(uCena==2){
    // quarto: x -2.1..2.1, fundo em z 3.9, teto 2.6. Janela à esquerda, estante à direita, cama ao fundo.
    r=U(r,vec2(p.y,12.)); r=U(r,vec2(2.62-p.y,13.));
    float jan=box(p-vec3(-.95,1.62,3.9),vec3(.62,.58,.30),.01);
    r=U(r,vec2(max(3.9-p.z,-jan),13.)); r=U(r,vec2(2.1-abs(p.x),13.)); r=U(r,vec2(4.12-p.z,14.));
    vec3 j=p-vec3(-.95,1.62,3.86); float mo=max(box(j,vec3(.68,.64,.05),.015),-box(j,vec3(.59,.55,.2),.01));
    mo=min(mo,box(j,vec3(.022,.56,.03),.005)); mo=min(mo,box(j,vec3(.60,.022,.03),.005)); mo=min(mo,box(j-vec3(0,-.68,-.06),vec3(.76,.03,.12),.012)); r=U(r,vec2(mo,15.));
    // cortina
    float cx=abs(j.x)-.80; float cor=box(vec3(cx,j.y+.10,j.z+.09+.022*sin(p.x*46.)),vec3(.15,.86,.022),.02); r=U(r,vec2(cor,19.)); r=U(r,vec2(cap(j,vec3(-1.05,.78,-.09),vec3(1.05,.78,-.09),.018),18.));
    // estante com livros
    vec3 e=p-vec3(1.36,1.08,3.68); float es=max(box(e,vec3(.62,1.08,.20),.012),-box(e-vec3(0,0,-.06),vec3(.57,1.03,.2),.01));
    float py=e.y-.50*clamp(floor(e.y/.50+.5),-1.,1.); es=min(es,box(vec3(e.x,py,e.z),vec3(.60,.018,.18),.004)); r=U(r,vec2(es,18.));
    float fl=clamp(floor((e.y+.98)/.50),0.,3.); float bx=clamp(floor(e.x/.062+.5),-8.,8.); float hb=h21(vec2(bx,fl+3.)); float hh=.13+.075*hb;
    if(hb>.13) r=U(r,vec2(box(vec3(e.x-bx*.062,e.y+.98-.5*fl-hh,e.z+.0),vec3(.026,hh,.13),.006)*.9,16.));
    // cama com manta, junto à parede esquerda
    vec3 q=p-vec3(-1.45,.0,2.9); r=U(r,vec2(box(q-vec3(0,.24,0),vec3(.62,.16,1.05),.03),18.)); r=U(r,vec2(box(q-vec3(0,.46,0),vec3(.63,.14+.012*sin(p.x*13.+p.z*9.),1.02),.09),19.)); r=U(r,vec2(box(q-vec3(0,.68,.72),vec3(.40,.10,.22),.09),20.));
    // tapete redondo e mesa
    r=U(r,vec2(max(length(p.xz-vec2(.1,1.9))-1.15,abs(p.y)-.018),17.));
    vec3 m=p-vec3(.0,.0,1.55); float ms=box(m-vec3(0,.74,0),vec3(.86,.035,.40),.022); ms=min(ms,box(m-vec3(0,.665,0),vec3(.78,.055,.33),.01)); ms=min(ms,box(vec3(abs(m.x)-.74,m.y-.36,abs(m.z)-.29),vec3(.045,.36,.045),.012)); r=U(r,vec2(ms,21.));
    // luminária pendente
    vec3 l=p-vec3(.0,2.16,1.62); float lu=max(abs(length(l*vec3(1,1.15,1))-.24)-.012,-l.y-.02); r=U(r,vec2(lu,22.)); r=U(r,vec2(cap(l,vec3(0,.2,0),vec3(0,.6,0),.010),8.)); r=U(r,vec2(length(l+vec3(0,.02,0))-.075,23.));
  } else if(uCena==3){
    // túnel: porta em z 4.6, nichos lacrados a cada 2 m, nervuras com tocha entre eles. Câmera de lado (x>1.5) enxerga sem a parede direita.
    bool fora=uCam.x>1.5; float px=fora?min(p.x,0.):p.x, par=TW+(fora?p.x:-abs(p.x));
    r=U(r,vec2(p.y+.010*vn(p.xz*2.6),1.));
    float kn=clamp(floor((p.z-.6)/2.+.5),-7.,1.), zn=p.z-.6-2.*kn, vao=arco(vec2(zn,p.y),.42,1.30);
    r=U(r,vec2(max(par,-max(vao,-(par+.80))),2.));
    if(!(uPedra>.5&&kn==0.&&p.x<0.)) r=U(r,vec2(max(vao-.01,par+.075)+.010*vn(vec2(zn,p.y)*9.),26.));
    r=U(r,vec2(max(abs(vao-.085)-.085,abs(par)-.055),24.));
    r=U(r,vec2(p.y>TH?TW-length(vec2(px,p.y-TH)):length(vec2(max(par,0.),TH-p.y))+.004,3.));
    float kr=clamp(floor((p.z-1.6)/2.+.5),-7.,1.), zr=p.z-1.6-2.*kr;
    float ner=max(max(abs(length(vec2(px,p.y-TH))-TW)-.12,abs(zr)-.14),TH-p.y);
    float pil=min(box(vec3(par,p.y-.92,zr),vec3(.12,.94,.16),.03),min(box(vec3(par,p.y-.12,zr),vec3(.19,.13,.23),.03),box(vec3(par,p.y-TH,zr),vec3(.18,.07,.22),.025)));
    r=U(r,vec2(min(ner,pil),7.));
    vec3 t=vec3(par-.31,p.y-1.50,zr); r=U(r,vec2(min(cap(t,vec3(0,-.13,0),vec3(0,.04,0),.052),min(cap(t,vec3(-.25,-.20,0),vec3(0,-.12,0),.020),cap(t,vec3(0,.05,0),vec3(0,.06,0),.075))),8.));
    float ez=TZ-p.z, vd=arco(p.xy,.62,1.35);
    r=U(r,vec2(max(ez,-max(vd,-(ez+1.2))),4.)); r=U(r,vec2(max(abs(vd-.10)-.10,abs(ez)-.08),24.));
    if(uPorta>.5) r=U(r,vec2(max(vd-.02,ez+1.1),27.));
    else { r=U(r,vec2(max(vd-.02,ez+.15+.020*smoothstep(.0,.05,.05-abs(vd+.10))),25.)); vec3 a=p-vec3(.34,1.02,TZ+.10); r=U(r,vec2(min(length(vec2(length(a.xy)-.105,a.z))-.019,length(a-vec3(0,.105,.02))-.036),8.)); }
    r=U(r,vec2(p.z+13.,2.));
    // entulho junto às paredes
    vec2 e=p.xz; float ke=floor(e.y/.7); float he=h21(vec2(ke,4.)); vec3 q=vec3(par-.26-.12*he,p.y-.03-.03*he,e.y-(ke+.5)*.7+.2*(he-.5)); float g=he*3.; q.xz=mat2(cos(g),-sin(g),sin(g),cos(g))*q.xz; r=U(r,vec2(max(box(q,vec3(.07+.06*he,.05+.04*he,.09),.02),-1.)*.8,9.));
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
  vec3 p=ro+rd*t,n=nor(p); int m=int(h.y+.5); float sz=sign(uAlvo.z-uCam.z); bool azul=uCena==4&&t>58.; if(azul){ n=vec3(0.,0.,-1.); m=40; t=95.; }
  vec3 c=vec3(.5); vec4 b=vec4(.5,0,0,0); float g=.013; vec2 u=p.xz;
  vec3 pedra=vec3(.44,.385,.335);
  if(m==1){ u=p.xz; b=tij(u,uCena==0?vec2(1.02,.86):uCena==3?vec2(.78,.66):vec2(1.6,1.6),.012); c=vec3(.40,.335,.275); if(uCena==3) c=vec3(.33,.32,.33); if(uCena==4){ b=tij(u*mat2(.96,-.28,.28,.96),vec2(.56,.44),.014); c=vec3(.36,.35,.35); float rb=length(p.xz-PB.xz)+.5*fbm(p.xz*2.); c*=mix(uPorta>1.5?.24:.62,1.,smoothstep(1.1,uPorta>1.5?2.6:2.0,rb)); if(rb<1.9&&uPorta<1.5) c=mix(c,vec3(.42,.32,.15),.55*smoothstep(.45,.70,fbm(p.xz*vec2(24.,9.)))*smoothstep(1.9,1.2,rb)); } }
  else if(m==2){ u=vec2(p.z,p.y); if(uCena==3&&abs(n.x)<.5) u=vec2(p.x*1.3+p.z,p.y); b=tij(u,uCena==3?vec2(.60,.30):vec2(.78,.36),.012); c=uCena==3?vec3(.38,.365,.36):pedra; }
  else if(m==3){ float a=atan(p.x,p.y-(uCena==3?TH:H)); u=vec2(a*(uCena==3?TW:W),p.z); b=tij(u,vec2(.62,.34),.013); c=uCena==3?vec3(.36,.345,.34):pedra*.95; }
  else if(m==4){ u=abs(n.x)>.6&&uCena>=3?vec2(p.z,p.y):p.xy; b=tij(u,uCena==4?vec2(.74,.34):vec2(.86,.40),.012); c=uCena==3?vec3(.40,.375,.36):uCena==4?vec3(.42,.39,.375):pedra; }
  else if(m==5){ u=abs(n.y)>.5?p.xz:p.xy; b=tij(u+vec2(floor(p.y*5.)*.37,0.),abs(n.y)>.5?vec2(1.1,2.):vec2(1.1,.8),.012); c=vec3(.45,.375,.30)*(abs(n.y)>.5?1.18:.8); }
  else if(m==6){ c=vec3(.15,.115,.10); if(abs(n.z)>.5&&abs(p.x)<.33&&p.y<3.1) c=vec3(.33,.07,.09); u=p.xy*2.; }
  else if(m==7){ u=abs(n.x)>.5?vec2(p.z,p.y):p.xy; if(uCena==1) u=vec2(atan(p.z,abs(p.x)-5.2)*.5,p.y); if(uCena==0&&p.y>H+.12){float a=atan(p.x,p.y-H);u=vec2(p.z+.5,a*W);b=tij(u,vec2(2.,.42),.013);} else if(uCena==3&&p.y>TH+.1){float a=atan(p.x,p.y-TH);u=vec2(p.z*.5,a*TW);b=tij(u,vec2(2.,.36),.013);} else b=tij(u,vec2(1.3,.46),.013); c=uCena==3?vec3(.45,.425,.41):pedra*1.14; }
  else if(m==8){ c=vec3(.115,.10,.10); u=p.xy*3.; }
  else if(m==9){ u=p.xy*1.5+p.z; c=vec3(.40,.40,.44); b.x=.5; }
  else if(m==10){ u=p.xy; c=vec3(.40,.075,.085); vec2 q=vec2(abs(p.x)-1.95,p.y-3.25); float a=atan(q.y,q.x),r=length(q); 
     float sol=step(r,.13)+step(.155,r)*step(r,.155+.10*(1.-abs(fract(a*12./6.2832)-.5)*2.)); c=mix(c,vec3(.80,.60,.27),clamp(sol,0.,1.)); 
     if(abs(q.x)>.345||p.y<1.95+abs(q.x)*.7+.08) c=vec3(.70,.51,.23); c*=.82+.3*sin(p.x*22.+sin(p.y*2.))*.5+.1; }
  else if(m==11){ vec2 q=vec2(p.z-PZ,p.y-1.35); float a=atan(q.x,max(q.y,.0001)); u=q.y>0.?vec2(a*.72,0.):vec2(0.,p.y); float s=q.y>0.?a*.72/.27:p.y/.34; float fr=abs(fract(s)-.5); b=vec4(h21(vec2(floor(s),2.)),smoothstep(.45,.485,fr),0.,0.); c=pedra*1.22; }
  else if(m==12){ u=p.xz; vec2 q=vec2(p.x/.19,p.z/1.5+.37*floor(p.x/.19)); vec2 f2=abs(fract(q)-.5); b=vec4(h21(floor(q)),max(smoothstep(.46,.49,f2.x),smoothstep(.492,.499,f2.y)),0.,0.); c=vec3(.36,.205,.115); c*=.86+.28*fbm(vec2(p.x*30.,p.z*3.)); }
  else if(m==13){ u=abs(n.x)>.5?vec2(p.z,p.y):p.xy; if(abs(n.y)>.5)u=p.xz; c=vec3(.215,.30,.40); if(p.y<.62&&abs(n.y)<.5) c=vec3(.40,.37,.34); if(abs(p.y-.64)<.025&&abs(n.y)<.5) c=vec3(.5,.45,.40); if(abs(n.y)>.5) c=vec3(.30,.31,.35);
     vec2 g2=(p.xy-vec2(.36,1.72))/vec2(.27,.38); // cartaz: castelo ao luar
     if(p.z>3.8&&abs(g2.x)<1.&&abs(g2.y)<1.){ c=mix(vec3(.50,.20,.12),vec3(.12,.07,.22),g2.y*.5+.5); if(length((g2-vec2(.1,.35))*vec2(.71,1.))<.30) c=vec3(.95,.72,.36); float to=-.55+.42*step(abs(abs(g2.x)-.42),.13)+.72*step(abs(g2.x),.13)+.10*step(.5,fract(g2.x*6.)); if(g2.y<to) c=vec3(.055,.035,.08); if(abs(g2.x)>.93||abs(g2.y)>.95) c=vec3(.75,.68,.55); }
     b=vec4(.5,0.,0.,0.); }
  else if(m==14){ u=p.xy; c=vec3(.5); }
  else if(m==15){ u=p.xy*2.; c=vec3(.62,.58,.52); }
  else if(m==16){ vec3 e=p-vec3(1.36,1.08,3.68); float bx=floor(e.x/.062+.5),fl=floor((e.y+.98)/.50); float k=h21(vec2(bx*1.7,fl+9.)); c=k<.2?vec3(.45,.10,.10):k<.4?vec3(.10,.27,.30):k<.55?vec3(.50,.34,.10):k<.75?vec3(.16,.16,.34):vec3(.42,.38,.31); u=p.xy*3.; float yy=fract((e.y+.98)/.5); if(yy>.07&&yy<.11) c=vec3(.7,.52,.22); }
  else if(m==17){ u=p.xz; float ra2=length(p.xz-vec2(.1,1.9)); c=mix(vec3(.38,.11,.10),vec3(.56,.40,.22),step(.5,fract(ra2*3.6))*step(.25,ra2)); }
  else if(m==18){ u=vec2(p.x+p.z,p.y)*1.5; c=vec3(.33,.19,.11); }
  else if(m==19){ u=vec2(p.x*2.,p.y+p.z); c=p.z>3.65?vec3(.42,.20,.12):vec3(.105,.26,.265); if(p.z<3.6&&fract(p.z*2.4)<.14) c=vec3(.28,.48,.43); }
  else if(m==20){ u=p.xz; c=vec3(.62,.59,.54); }
  else if(m==21){ u=vec2(p.x*.6,p.z*5.); if(abs(n.y)<.5)u=vec2(p.x*.6,p.y*5.); c=vec3(.47,.275,.145)*(.82+.36*fbm(vec2(p.x*3.,p.z*38.+p.y*30.))); b=vec4(h21(vec2(floor(p.z/.16),4.)),abs(n.y)>.5?smoothstep(.47,.495,abs(fract(p.z/.16)-.5)):0.,0.,0.); }
  else if(m==22){ u=p.xy; c=vec3(.55,.20,.10); }
  else if(m==23){ c=vec3(1.); }
  else if(m==24){ bool pt=p.z>TZ-.4; vec2 q=pt?vec2(p.x,p.y-1.35):vec2(p.z-.6-2.*clamp(floor((p.z-.6)/2.+.5),-7.,1.),p.y-1.30); float R=pt?.72:.50,a=atan(q.x,max(q.y,.0001)); u=q.y>0.?vec2(a*R,p.z+p.x):vec2(p.z+p.x,p.y); float s=q.y>0.?a*R/.25:p.y/.32,fr=abs(fract(s)-.5); b=vec4(h21(vec2(floor(s),pt?2.:5.+floor(p.z))),smoothstep(.45,.485,fr),0.,0.); c=vec3(.50,.465,.44); }
  else if(m==25){ u=p.xy; vec2 q=vec2(p.x,p.y); b=vec4(.55,max(1.-smoothstep(.006,.014,abs(abs(q.y-1.02)-.52)),1.-smoothstep(.006,.014,abs(abs(q.x)-.0)-.0)*1.)*.55,0.,0.); c=vec3(.33,.315,.32); }
  else if(m==26){ u=vec2(p.z,p.y); b=tij(u+vec2(.13*floor(p.z),0.),vec2(.29,.19),.014); c=vec3(.47,.455,.455); }
  else if(m==27){ c=vec3(1.); }
  else if(m==29){ vec3 q=p-PB; float an=atan(q.z,q.x),rr=length(q.xz); u=vec2(rr*3.+q.y,floor(an*3.)+an*9.); c=vec3(.36,.215,.12)*(.62+.75*fbm(vec2(an*46.,rr*3.+q.y*2.))); b=vec4(h21(vec2(floor(an*2.07),floor(q.y*3.))),0.,0.,0.); if(uPorta>1.5) c*=.22; }
  else if(m==30){ u=vec2(atan(p.z-11.5,abs(p.x)-3.75)*1.3,p.y); b=tij(u,vec2(.30,.24),.012); c=vec3(.20,.23,.34); }
  else if(m==31){ c=vec3(1.); }
  else if(m==32||m==33||m==37){ vec2 q=m==32?vec2(p.z-2.6-3.2*floor((p.z-2.6)/3.2+.5),p.y-1.25):m==33?vec2(p.x,p.y-4.25):vec2(p.x,p.y-1.65); float R=m==32?1.05:m==33?.81:1.27,a=atan(q.x,max(q.y,.0001)); u=q.y>0.?vec2(a*R,p.z*float(m!=32)+p.x*float(m==32)):vec2(p.x+p.z,p.y); float s=q.y>0.?a*R/.30:p.y/.36,fr=abs(fract(s)-.5); b=vec4(h21(vec2(floor(s),float(m))),smoothstep(.45,.485,fr),0.,0.); c=vec3(.50,.465,.44); }
  else if(m==34){ bool pt=p.z<0.; vec2 q=pt?vec2(p.x-2.9,p.z+8.2):vec2(abs(p.x)-3.75,p.z-11.5); u=vec2(atan(q.y,q.x)*1.4,p.y); b=tij(u,vec2(.62,.32),.012); c=vec3(.40,.375,.37); }
  else if(m==35||m==36){ u=p.xy; c=vec3(.40,.070,.085); vec2 q=m==35?vec2(p.x,p.y-3.26)*1.9:vec2(abs(p.x)-1.98,p.y-4.75)*3.1; // coroa dos guardas
     float co=max(abs(q.x)-.42,max(q.y-.30+.0*q.x-.42*abs(abs(fract(q.x/.42+.5)-.5)*2.-.0)*.0,-q.y-.26)); float pt=.10+.26*abs(1.-2.*fract((q.x+.42)/.42)); if(abs(q.x)<.42&&q.y>-.28&&q.y<pt) c=vec3(.80,.58,.25); if(abs(q.x)<.42&&abs(q.y+.16)<.022) c=vec3(.42,.26,.10);
     vec2 l=m==35?vec2(.46,.62):vec2(.27,.95); vec2 d=l-abs(m==35?p.xy-vec2(0.,3.18):vec2(abs(p.x)-1.98,p.y-4.55)); if(min(d.x,d.y)<.045) c=vec3(.70,.51,.23); c*=.85+.22*sin(p.x*26.+sin(p.y*3.)); }
  else if(m==38){ u=vec2(atan(p.z-4.44,p.x)*2.,p.y); c=vec3(.33,.20,.115)*(.65+.7*fbm(vec2(atan(p.z-4.44,p.x)*9.,p.y*2.2))); if(uPorta>1.5) c*=.3; }
  else if(m==41){ float lo=-p.z-PG-1.6,cx=p.x-.9*sin(lo*.22)*smoothstep(1.,6.,lo); float ca=smoothstep(.95,.70,abs(cx)+.22*(vn(p.xz*2.4)-.5)); u=p.xz*1.5; b=vec4(h21(floor(p.xz*1.3)),0.,0.,0.); c=mix(vec3(.20,.30,.12)*(.75+.6*fbm(p.xz*vec2(5.,2.))),vec3(.50,.40,.27)*(.8+.4*fbm(p.xz*3.)),ca); }
  else if(m==42){ u=p.xy*2.+p.z; b.x=vn(p.xy*4.); c=vec3(.19,.29,.12)*(.7+.6*b.x); }
  else if(m==39){ u=p.xy*2.+p.z; c=vec3(.40,.37,.355); b.x=h21(floor(p.xz*2.)); if(uPorta>1.5) c*=.72; }
  else if(m==40){ c=vec3(0.); }
  // mural pintado na parede do fundo
  if(uCena==0&&m==4){ vec2 q=(p.xy-vec2(0.,3.80))/vec2(2.62,2.31)+.5; if(q.x>0.&&q.x<1.&&q.y>0.&&q.y<1.){ vec4 mu=texture(uMural,vec2(q.x,1.-q.y)); c=mix(c,mu.rgb*.95,mu.a*.92); b.yzw*=.55; } }
  float man=fbm(u*2.3+3.), gr=fbm(u*vec2(14.,9.)), pin=fbm(u*vec2(3.,26.)+man*4.);
  if(m!=10&&m!=6&&m!=8&&m!=35&&m!=36) c*=mix(.80,1.20,b.x);
  c*=mix(.80,1.17,man)*mix(.92,1.08,gr)*mix(.93,1.07,pin);
  c=mix(c,c*vec3(1.06,.98,.88),b.x*.7);
  // rachaduras finas
  float ra=abs(fbm(u*1.7+20.)-.5); if((uCena<2||uCena>=3)&&(m<6||m==7||m>=24)&&m!=29&&m!=35&&m!=36&&m!=38&&m!=40) c*=mix(.62,1.,smoothstep(.0,.0065,ra+.03*step(.42,b.x)));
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
  } else if(uCena==2){
    L+=vec3(.050,.052,.078)*(.7+.3*n.y);
    vec3 lp=vec3(0.,2.02,1.62),d=lp-p; float D=length(d); vec3 l=d/D; float sh=mix(.22,1.,som(p+n*.02,l,D-.34)); L+=vec3(1.,.63,.32)*2.1*clamp(dot(n,l)*.75+.25,0.,1.)*sh/(1.+.95*D*D);
    lp=vec3(-.95,1.75,3.55); d=lp-p; D=length(d); l=d/D; L+=vec3(.20,.38,.95)*.55*clamp(dot(n,l)*.6+.4,0.,1.)/(1.+1.1*D*D);
    d=vec3(.2,1.9,-.9)-p; D=length(d); L+=vec3(.80,.58,.44)*.34*clamp(dot(n,d/D)*.7+.3,0.,1.)/(1.+.10*D*D);
  } else if(uCena==3){
    bool fora=uCam.x>1.5; L+=vec3(.040,.052,.092)*(.65+.35*n.y);
    for(int i=0;i<12;i++){ float s=i%2==0?-1.:1.; if(fora&&s>0.)continue; vec3 lp=vec3(s*(TW-.33),1.74,3.6-2.*float(i/2)),d=lp-p; float D=length(d); if(D>7.)continue; vec3 l=d/D; float sh=mix(.30,1.,som(p+n*.02,l,D-.30)); L+=vec3(.27,.53,1.)*1.55*clamp(dot(n,l)*.8+.2,0.,1.)*sh/(1.+1.55*D*D)*(1.-smoothstep(4.5,7.,D)); }
    vec3 d=vec3(fora?2.2:.2,2.5,uCam.z*.6+p.z*.4)-p; float D=length(d); L+=vec3(.62,.50,.46)*.20*clamp(dot(n,d/D)*.7+.3,0.,1.)/(1.+.20*D*D);
    if(uPorta>.5){ d=vec3(0.,1.25,TZ+.55)-p; D=length(d); vec3 l=d/D; float sh=som(p+n*.02,l,D-.45); L+=vec3(1.,.44,.13)*3.4*clamp(dot(n,l)*.8+.2,0.,1.)*sh/(1.+.42*D*D); }
    if(uPedra>.5){ d=vec3(-TW-.30,1.05,.6)-p; D=length(d); vec3 l=d/D; float sh=som(p+n*.02,l,D-.05); L+=vec3(.58,.24,1.)*2.3*clamp(dot(n,l)*.7+.3,0.,1.)*sh/(1.+1.2*D*D); }
  } else if(uCena==4){
    L+=vec3(.060,.078,.155)*(.62+.38*n.y);
    vec3 l=normalize(vec3(-.45,.74,-.44*sz)); float sh=som(p+n*.03,l,9.); L+=vec3(.36,.50,1.)*.60*clamp(dot(n,l),0.,1.)*mix(.14,1.,sh);
    for(int i=0;i<8;i++){ float s=i%2==0?-1.:1.; int k=i/2; vec3 lp=k==0?vec3(s*1.80,1.86,6.6):k==1?vec3(s*1.95,1.86,2.0):k==2?vec3(s*1.22,4.72,10.45):vec3(s*1.72,2.62,-4.55); vec3 d=lp-p; float D=length(d); if(D>6.5)continue; l=d/D; sh=mix(.28,1.,som(p+n*.02,l,D-.34)); L+=vec3(1.,.50,.19)*1.45*clamp(dot(n,l)*.8+.2,0.,1.)*sh/(1.+1.5*D*D)*(1.-smoothstep(3.6,6.5,D)); }
    if(uPorta>.5&&uPorta<1.5){ vec3 d=PB+vec3(0.,1.9,-.2)-p; float D=length(d); l=d/D; sh=mix(.30,1.,som(p+n*.02,l,D-1.25)); L+=vec3(1.,.43,.13)*5.6*clamp(dot(n,l)*.75+.25,0.,1.)*sh/(1.+.30*D*D); d=PB+vec3(0.,3.6,-.6)-p; D=length(d); L+=vec3(1.,.42,.12)*2.0*clamp(dot(n,d/D)*.7+.3,0.,1.)/(1.+.16*D*D); }
    if(uPorta>2.5){ vec3 l3=normalize(vec3(.10,.30,-1.)); float s3=som(p+n*.03,l3,14.); L+=vec3(1.,.56,.26)*2.5*clamp(dot(n,l3)*.8+.2,0.,1.)*mix(p.z<-PG-1.5?.25:.04,1.,s3); if(p.z<-PG+.1) L+=vec3(.42,.30,.34)*.55; vec3 d=vec3(0.,1.2,-PG-.6)-p; float D=length(d); L+=vec3(1.,.55,.26)*1.1*clamp(dot(n,d/D)*.6+.4,0.,1.)/(1.+.20*D*D); }
    if(uPorta>1.5){ vec3 d=vec3(.35,.95,8.1)-p; float D=length(d); l=d/D; sh=mix(.35,1.,som(p+n*.02,l,D-.5)); L+=vec3(1.,.42,.13)*2.6*clamp(dot(n,l)*.75+.25,0.,1.)*sh/(1.+.55*D*D); d=vec3(-.3,3.9,10.2)-p; D=length(d); L+=vec3(1.,.40,.12)*1.9*clamp(dot(n,d/D)*.75+.25,0.,1.)/(1.+.8*D*D); d=PB+vec3(0.,.6,-.3)-p; D=length(d); L+=vec3(1.,.36,.10)*1.0*clamp(dot(n,d/D)*.75+.25,0.,1.)/(1.+1.0*D*D);
      if(m!=40) c*=mix(.16,1.,smoothstep(.5,2.5,length((p-vec3(0.,4.1,10.6))*vec3(1.,.8,.6))+.7*(fbm(p.xy*2.)-.5))); }
  } else {
    L+=vec3(.016,.020,.044)*(.6+.4*n.y); 
    vec3 d=vec3(0,9.5,14.)-p; float D=length(d); L+=vec3(.20,.32,.85)*.62*clamp(dot(n,d/D)*.6+.4,0.,1.)/(1.+.012*D*D);
    d=vec3(0,1.6,p.z+2.)-p; D=length(d); L+=vec3(.42,.20,.85)*.10*clamp(dot(n,d/D)*.6+.4,0.,1.)/(1.+.06*D*D);
  }
  c*=L*mix(.42,1.,A)*uExp;
  if(uCena==1) c=mix(vec3(.010,.012,.034)*uExp,c,exp(-max(t-6.,0.)*.05));
  else if(uCena==0) c=mix(c,vec3(.022,.015,.014),1.-exp(-max(t-7.,0.)*.028));
  else if(uCena==3) c=mix(c,vec3(.010,.020,.050),1.-exp(-max(t-5.,0.)*.11));
  else if(uCena==4) c=azul?(uPorta>2.5&&rd.z<0.?aurora(rd):ceu(rd,sz)):uPorta>2.5&&p.z<-PG-1.7?mix(c,vec3(1.20,.66,.42),(1.-exp(-max(t-7.,0.)*.035))*.8):mix(c,vec3(.050,.082,.20),(1.-exp(-max(t-6.,0.)*.030))*.75);
  if(m==14){ vec2 q=p.xy-vec2(-.95,1.62); c=mix(vec3(.035,.055,.16),vec3(.012,.02,.075),smoothstep(-.5,.5,q.y)); float lu=length(q-vec2(.24,.24)); c+=vec3(.75,.85,1.)*smoothstep(.135,.125,lu)*(1.-.25*fbm(q*22.)); c+=vec3(.14,.22,.5)*exp(-lu*4.5); c+=vec3(.8)*step(.9965,h21(floor(q*70.)));
     float pr=-.30+.22*h21(vec2(floor(q.x*9.),5.)); if(q.y<pr){ c=vec3(.010,.013,.035); vec2 w=q*vec2(36.,30.); if(h21(floor(w))>.72&&max(abs(fract(w.x)-.5),abs(fract(w.y)-.5))<.3) c=vec3(.75,.42,.12); } }
  if(m==23) c=vec3(2.6,1.7,.8);
  if(m==27){ float q=length((p.xy-vec2(0.,.75))*vec2(1.1,.62)); c=mix(vec3(3.6,1.55,.42),vec3(1.35,.30,.055),smoothstep(.05,.95,q)); }
  if(m==31){ float q=p.z>0.?length((p.xy-vec2(0.,3.9))*vec2(1.,.7)):length((p.xy-vec2(0.,1.2))*vec2(.72,.62)); c=mix(vec3(1.55,.78,.30),vec3(.34,.115,.035),smoothstep(.05,1.05,q)); if(uPorta>1.5&&p.z>0.) c*=vec3(1.5,.8,.6); }
  if(uCena==4&&(m==4||m==34)){ bool tr=m==34; vec2 q=tr?vec2(atan(p.z-11.5,abs(p.x)-3.75)*1.25+2.62,p.y-6.35):vec2(abs(p.x)-2.02,p.y-5.55)*1000.; if(p.z>8.&&uPorta<1.5||tr&&p.z>8.){ float w=arco(q,.17,.22); if(q.y>-.30&&w<.045&&tr){ c=vec3(.03); if(w<0.) c=mix(vec3(1.9,.98,.34),vec3(1.1,.42,.12),clamp(q.y*2.+.4,0.,1.)); if(abs(q.x)<.018||abs(q.y-.05)<.016) c=vec3(.03); } } }
  if(m==22) c+=vec3(.30,.10,.03)*(n.y<.0?2.2:.35);
  c*=uTinta; c=c/(1.+.38*c); c=pow(max(c,0.),vec3(.4545));
  c=mix(c,c*c*(3.-2.*c),.55); c=pow(c,vec3(1.22))*1.04;
  // leve patamar de pintura
  float lum=dot(c,vec3(.3,.6,.1)); float q=floor(lum*15.+.5+.7*(man-.5))/15.; c*=mix(1.,q/max(lum,.001),.22);
  oCor=vec4(c,1.); oGeo=vec4(n,t+float(m)*.0);
}
