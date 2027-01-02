/* Escultor: personagem e cenário descritos por distância (SDF), iluminados por uma luz quente só.
   Devolve cor linear, normal, profundidade e material por pixel; quem dá cara de pintura é o pintor.c. */
#include <math.h>
#include <string.h>
#include <stdlib.h>
typedef struct {float x,y,z;} V;
static inline V v3(float x,float y,float z){V r={x,y,z};return r;}
static inline V add(V a,V b){return v3(a.x+b.x,a.y+b.y,a.z+b.z);}
static inline V sub(V a,V b){return v3(a.x-b.x,a.y-b.y,a.z-b.z);}
static inline V mul(V a,float s){return v3(a.x*s,a.y*s,a.z*s);}
static inline V mulv(V a,V b){return v3(a.x*b.x,a.y*b.y,a.z*b.z);}
static inline float dot(V a,V b){return a.x*b.x+a.y*b.y+a.z*b.z;}
static inline float len(V a){return sqrtf(dot(a,a));}
static inline V norm(V a){return mul(a,1/(len(a)+1e-9f));}
static inline V cross(V a,V b){return v3(a.y*b.z-a.z*b.y,a.z*b.x-a.x*b.z,a.x*b.y-a.y*b.x);}
static inline float cl(float x,float a,float b){return x<a?a:x>b?b:x;}
static inline float mixf(float a,float b,float t){return a+(b-a)*t;}
static inline V mix(V a,V b,float t){return add(mul(a,1-t),mul(b,t));}
static inline float ss(float a,float b,float x){x=cl((x-a)/(b-a),0,1);return x*x*(3-2*x);}
static inline float smin(float a,float b,float k){float h=fmaxf(k-fabsf(a-b),0)/k;return fminf(a,b)-h*h*k*.25f;}
static inline float smax(float a,float b,float k){return -smin(-a,-b,k);}
static inline float elip(V p,V c,V r){p=sub(p,c);float k0=len(v3(p.x/r.x,p.y/r.y,p.z/r.z)),k1=len(v3(p.x/(r.x*r.x),p.y/(r.y*r.y),p.z/(r.z*r.z)));return k0*(k0-1)/(k1+1e-6f);}
static inline float caps(V p,V a,V b,float ra,float rb){V pa=sub(p,a),ba=sub(b,a);float h=cl(dot(pa,ba)/dot(ba,ba),0,1);return len(sub(pa,mul(ba,h)))-mixf(ra,rb,h);}
static inline float caixa(V p,V c,V b,float r){p=sub(p,c);V q=v3(fabsf(p.x)-b.x+r,fabsf(p.y)-b.y+r,fabsf(p.z)-b.z+r);return len(v3(fmaxf(q.x,0),fmaxf(q.y,0),fmaxf(q.z,0)))+fminf(fmaxf(q.x,fmaxf(q.y,q.z)),0)-r;}
static inline float hs(int x,int y,int z){unsigned h=(unsigned)x*374761393u+(unsigned)y*668265263u+(unsigned)z*2147483647u;h=(h^(h>>13))*1274126177u;return ((h^(h>>16))&0xffffff)/16777215.f;}
static float ns(V p){int i=(int)floorf(p.x),j=(int)floorf(p.y),k=(int)floorf(p.z);float x=p.x-i,y=p.y-j,z=p.z-k;x=x*x*(3-2*x);y=y*y*(3-2*y);z=z*z*(3-2*z);
#define H(a,b,c) hs(i+a,j+b,k+c)
  return mixf(mixf(mixf(H(0,0,0),H(1,0,0),x),mixf(H(0,1,0),H(1,1,0),x),y),mixf(mixf(H(0,0,1),H(1,0,1),x),mixf(H(0,1,1),H(1,1,1),x),y),z);}
static float fbm(V p,int o){float s=0,a=.5f;for(int i=0;i<o;i++){s+=a*ns(p);p=add(mul(p,2.03f),v3(1.7f,9.2f,3.1f));a*=.5f;}return s;}

/* ---------- parâmetros: o mesmo rosto serve ao porteiro e ao duplo ---------- */
typedef struct {
  float cam[3],alvo[3],fov,giro,barril;      /* câmera */
  float luz[3],luzcor[3],luzr;               /* luz quente */
  float contra[3],contracor[3];              /* contraluz vermelha */
  float amb[3];
  float yaw,pitch,roll,pescoco;              /* cabeça */
  float olho,iris,olhar[2],sorriso,boca,medo,mancha,magro; /* expressão */
  float cena,nevoa,tempo,corpo,adereco,vulto; /* adereco: 1 mão na grade, 2 interfone no ouvido, 3 caixa */
} P;
static const P*g; static float CY,SY,CX,SX,CZ,SZ; static V PIV;
enum {FUNDO,PELE,CABELO,OLHO,LABIO,CAMISA,CRACHA,DENTE,PAREDE,FERRO,CHAO,MESA,TELA,METAL,PAPEL,CAIXA,LAMPADA,VIDRO,ESCURO,GOLA};

static V paraCabeca(V p){ /* mundo -> cabeça: desfaz roll, pitch, yaw em torno da nuca */
  p=sub(p,PIV); float x=CZ*p.x+SZ*p.y,y=-SZ*p.x+CZ*p.y; p.x=x;p.y=y;
  y=CX*p.y+SX*p.z; float z=-SX*p.y+CX*p.z; p.y=y;p.z=z;
  x=CY*p.x-SY*p.z; z=SY*p.x+CY*p.z; p.x=x;p.z=z; return add(p,v3(0,-1.15f,-.12f)); }
static V dirCabeca(V d){V o=paraCabeca(v3(0,0,0));return sub(paraCabeca(d),o);}

static float linhaCabelo(V q){ /* >0 = tem cabelo */
  float ax=fabsf(q.x),y; float z=q.z;
  y = z>.45f? .80f-.10f*ss(.0f,.25f,.25f-ax)+.0f : z>.12f? mixf(-.08f,.80f,ss(.12f,.50f,z)) : mixf(-.55f,-.10f,ss(-.6f,.12f,z));
  y+= .10f*ss(.25f,.55f,ax)*ss(.3f,.6f,z);          /* entradas */
  return q.y-y+.05f*(ns(mul(q,9))-.5f); }

static float bocaY(float x){return -.70f+.10f*fmaxf(g->sorriso,0)*x+g->sorriso*(x*x*1.15f+4.2f*x*x*x*x)-g->medo*.05f*ss(.05f,.25f,fabsf(x));}

static float cabeca(V q,int*mat,int fino){
  float ax=sqrtf(q.x*q.x+.0006f); V s=v3(ax,q.y,q.z); float mg=g->magro;
  float d=elip(q,v3(0,.36f,-.14f),v3(.84f,.90f,.99f));
  d=smin(d,elip(q,v3(0,-.42f,.10f),v3(.66f-.07f*mg,.82f,.72f)),.28f);
  d=smin(d,caps(s,v3(0,-1.06f,.46f),v3(.16f,-1.05f,.42f),.17f,.15f),.22f);              /* queixo */
  d=smin(d,caps(s,v3(.30f,-1.0f,.30f),v3(.56f,-.50f,-.10f),.10f,.11f),.26f);              /* mandíbula */
  d=smin(d,elip(s,v3(.45f,-.17f,.53f),v3(.22f,.13f,.20f)),.18f);                           /* maçã */
  d=smax(d,-elip(s,v3(.53f,-.56f,.74f),v3(.17f,.26f,.16f+.05f*mg)),.26f);                 /* bochecha funda */
  d=smin(d,caps(s,v3(.03f,.25f+.05f*g->medo,.785f),v3(.52f,.27f-.04f*g->medo,.56f),.085f,.07f),.15f);  /* sobrancelha óssea */
  d=smin(d,elip(q,v3(0,-.66f,.55f),v3(.36f,.27f,.31f)),.16f);                              /* focinho */
  d=smax(d,-elip(s,v3(.335f,.05f,.93f),v3(.235f,.175f,.235f)),.13f);                       /* órbita */
  /* nariz */
  float n=caps(q,v3(0,.20f,.76f),v3(0,-.28f,1.0f),.060f,.082f);
  n=smin(n,elip(q,v3(0,-.335f,1.005f),v3(.115f,.098f,.115f)),.07f);
  n=smin(n,elip(s,v3(.135f,-.375f,.93f),v3(.085f,.078f,.11f)),.06f);
  d=smin(d,n,.09f); d=smax(d,-elip(s,v3(.068f,-.445f,1.02f),v3(.042f,.05f,.07f)),.03f);
  /* sulcos */
  d=smax(d,-caps(s,v3(.20f,-.34f,.93f),v3(.37f,-.72f,.76f),.018f,.022f),.085f);
  d=smax(d,-caps(s,v3(.17f,-.15f,.80f),v3(.44f,-.20f,.66f),.012f,.012f),.07f);             /* olheira funda */
  float m=PELE;
  /* pálpebras e olho */
  V e=v3(.325f,.04f,.645f); V l=sub(s,e); float R=.185f, ab=g->olho;
  float sobe=(l.y>0?1.f:.72f), a=fabsf(l.y-.005f-.03f*g->medo*(-l.x))-ab*sobe*sqrtf(fmaxf(0,1-(l.x/.172f)*(l.x/.172f)));
  float lid=smax(len(l)-R-.016f,-a*.75f,.018f); d=smin(d,lid,.035f);
  float bolsa=caps(s,v3(.20f,-.115f,.795f),v3(.43f,-.105f,.70f),.030f,.030f); d=smin(d,bolsa,.07f);
  float ol=len(l)-R; if(ol<d){d=ol;m=OLHO;}
  /* boca: relevo sobre a pele, para acompanhar qualquer curva do rosto */
  if(d<.2f&&q.z>.25f){ float sr=fmaxf(g->sorriso,0), w=.225f+.19f*sr, u=q.x/w, k=sqrtf(fmaxf(0,1-u*u)), by=bocaY(q.x), inc=(bocaY(q.x+.01f)-by)*100, e=(q.y-by)/sqrtf(1+inc*inc), ab=g->boca*k, gr=1-.62f*sr;
    float arco=.012f*ss(.10f,.0f,fabsf(fabsf(q.x)-.05f))-.010f*ss(.04f,0,ax); float us=(.070f*gr+arco*gr)*k+.004f, li=.082f*gr*k+.004f;
    if(fabsf(u)<1.12f){ float al=ss(1.12f,.8f,fabsf(u)); d-=.040f*gr*al*ss(us*1.35f,.25f*us,fabsf(e-ab-us*.45f)); d-=.055f*gr*al*ss(li*1.4f,.2f*li,fabsf(e+ab+li*.52f)); d+=.030f*gr*al*ss(.06f,0,fabsf(e+ab+li*1.45f)); 
      float f=fabsf(e)-ab; d+=(.045f+.5f*g->boca)*ss(.022f,.0f,f)*ss(1.08f,.9f,fabsf(u)); if(f<.0075f&&fabsf(u)<1.02f)m=ESCURO; else if(k>0&&e<us+ab&&e>-li-ab&&fabsf(u)<1)m=LABIO; }
    d+=.03f*(sr+.3f)*ss(.09f,0,len(v3(ax-w-.01f,(q.y-bocaY(w))*.8f,0))); }
  if(d<.12f){
    float h=linhaCabelo(q); if(h+.16f*(ns(v3(q.x*30,q.y*12,q.z*22))-.55f)>0&&m==PELE){ float t=.034f*ss(-.05f,.22f,h)+.03f*ss(.3f,.9f,q.y); if(fino)t+=.030f*(fbm(v3(q.x*16,q.y*7,q.z*9),3)-.5f)*ss(0,.1f,h); d-=t; m=CABELO; }
    if(fino&&m==PELE){ d+= .010f*(fbm(mul(q,7),3)-.5f)*(1+g->mancha*2.2f)+.0035f*(ns(mul(q,42))-.5f);
      float t=ss(.38f,.55f,q.y)*ss(.5f,.7f,q.z)*(1-ss(.3f,.55f,ax)); d+=.008f*t*(.35f+g->medo)*sinf(q.y*58+2.2f*ns(v3(q.x*5,q.y*2,0))+6*ax*ax); }
  }
  { V oc=sub(s,v3(.865f,-.03f,-.10f)); float ca=.94f,sa=.34f; V or=v3(ca*oc.x+sa*oc.z,oc.y,-sa*oc.x+ca*oc.z);      /* orelha: concha, borda e lóbulo */
    float o=elip(or,v3(0,0,0),v3(.055f,.27f-.05f*(or.y<0),.165f)); o=smax(o,-elip(or,v3(.055f,.03f,.02f),v3(.045f,.185f,.095f)),.04f); o=smin(o,elip(or,v3(.01f,-.02f,.07f),v3(.03f,.07f,.035f)),.03f);
    if(o<d)m=PELE; d=smin(d,o,.05f); }
  if(mat)*mat=m; return d; }

static float corpo(V p,int*mat,int fino){
  float yb=-g->pescoco; V q=v3(p.x,p.y-yb,p.z); V s=v3(fabsf(q.x),q.y,q.z);
  V cima=PIV; /* pescoço liga o tronco à nuca, mesmo torta */
  float d=caps(p,v3(0,-2.15f+yb,-.28f),add(cima,v3(-.40f*SZ,.40f*CZ,-.02f)),.47f,.31f-.04f*g->magro); int m=PELE;
  V a=v3(.13f,-2.02f+yb,.12f); d=smin(d,caps(v3(fabsf(p.x),p.y,p.z),a,add(v3(.40f,cima.y+.15f,cima.z-.05f),v3(0,0,0)),.05f,.07f),.12f);   /* tendões */
  d=smin(d,elip(p,v3(mixf(0,cima.x,.5f),(cima.y-2.0f+yb)*.5f+.05f,.17f),v3(.09f,.13f,.09f)),.1f);
  float t=caps(s,v3(0,-2.30f,-.32f),v3(1.32f,-2.58f,-.35f),.42f,.40f);
  t=smin(t,elip(q,v3(0,-3.35f,-.22f),v3(1.38f,1.5f,.78f)),.5f);
  t=smin(t,caps(s,v3(1.42f,-2.75f,-.35f),v3(1.62f,-4.4f,-.15f),.38f,.34f),.16f);
  if(fino&&t<.2f){ t+=.05f*(fbm(v3(q.x*2.2f+q.y*.7f,q.y*1.3f,q.z*2),4)-.5f)+.012f*sinf(q.x*9+q.y*5+5*ns(mul(q,1.6f))); t-=.02f*(fabsf(q.x)<.13f&&q.z>0); }
  /* decote e gola */
  float co=elip(q,v3(0,-1.72f,.34f),v3(.36f,.52f,.44f)); t=smax(t,-co,.05f);
  float gl=1e3f; for(int k=0;k<1;k++){ V c=sub(s,v3(.31f,-2.07f,.36f)); float ca=.90f,sa=.43f; V r=v3(ca*c.x-sa*c.y,sa*c.x+ca*c.y,c.z+.50f*c.x-.34f*c.y); float la=.155f*ss(-.34f,.10f,r.y)+.01f; gl=caixa(r,v3(0,0,0),v3(la,.27f,.022f),.02f)*.8f;} 
  float anel=fabsf(len(v3(q.x,(q.z+.2f)*1.05f,0))-(.50f+.10f*(q.y+2.f)))-.03f; anel=fmaxf(anel,fabsf(q.y+1.93f)-.13f); anel=fmaxf(anel,q.z-.22f-.5f*fabsf(q.x)*0); gl=smin(gl,anel,.06f);
  if(t<d){d=t;m=CAMISA;} if(gl<d){d=gl;m=GOLA;}
  float b=caixa(q,v3(.66f,-3.02f,.50f),v3(.20f,.135f,.05f),.02f); if(b<d){d=b;m=CRACHA;}
  float bt=1e3f; for(int k=0;k<3;k++) bt=fminf(bt,elip(q,v3(0,-2.55f-.5f*k,.47f+.06f*(k>0)),v3(.045f,.045f,.04f))); if(bt<d){d=bt;m=METAL;}
  if(mat)*mat=m; return d; }

#include "cenarios.h"

static float fone(V q,V p,int*m){ /* interfone no ouvido: no espaço da cabeça, para acompanhar o giro */
  float d=1e3f; V a=v3(1.08f,.10f,.02f),b=v3(.72f,-.96f,.80f),c=v3(1.08f,-.40f,.42f);
  if(len(sub(q,c))<1.9f){ UNE(smin(smin(caps(q,a,c,.10f,.085f),caps(q,c,b,.085f,.10f),.08f),fminf(elip(q,v3(1.0f,.08f,-.02f),v3(.16f,.21f,.20f)),elip(q,v3(.70f,-.93f,.84f),v3(.17f,.17f,.17f))),.06f),ESCURO)
    V u=norm(sub(b,a)); for(int k=0;k<4;k++){ V o=add(c,mul(u,-.30f+.20f*k)); float f=fminf(caps(q,add(o,v3(.17f,-.02f,-.10f)),add(o,v3(.13f,.0f,.13f)),.090f,.092f),caps(q,add(o,v3(.13f,.0f,.13f)),add(o,v3(-.10f,.0f,.12f)),.092f,.070f)); UNE(f,PELE) }
    d=smin(d,elip(q,add(c,v3(.20f,-.05f,-.10f)),v3(.17f,.42f,.22f)),.12f); }
  else d=len(sub(q,c))-1.4f;
  V h=v3(1.52f,-1.95f,.20f),co=v3(1.72f,-4.2f,.20f); UNE(caps(p,v3(1.34f,-.72f,.24f),h,.165f,.21f),PELE) UNE(caps(p,h,co,.27f,.44f),CAMISA) return d; }
static float caixaMao(V p,int*m){ /* caixa de papelão segura com as duas mãos */
  float d=1e3f; V c=v3(-.25f,-2.55f,1.18f); if(len(sub(p,c))>2.6f)return len(sub(p,c))-2.f;
  UNE(caixa(p,c,v3(.92f,.62f,.45f),.04f)+.01f*(ns(mul(p,5))-.5f),CAIXA)
  for(int l=-1;l<2;l+=2)for(int k=0;k<4;k++){ float y=c.y-.02f-.19f*k+.25f; V a=v3(c.x+l*1.04f,y-.03f,c.z+.18f),b=v3(c.x+l*.97f,y,c.z+.53f),e=v3(c.x+l*.66f,y+.02f,c.z+.53f); UNE(fminf(caps(p,a,b,.095f,.098f),caps(p,b,e,.098f,.075f)),PELE) UNE(elip(p,add(e,v3(l*.03f,0,.065f)),v3(.055f,.05f,.025f)),DENTE) }
  for(int l=-1;l<2;l+=2){ UNE(elip(p,v3(c.x+l*1.10f,c.y-.05f,c.z-.02f),v3(.16f,.44f,.28f)),PELE) UNE(caps(p,v3(c.x+l*1.18f,c.y-.25f,c.z-.25f),v3(l*1.55f,-4.5f-g->pescoco,-.1f),.30f,.40f),CAMISA) }
  return d; }
static float mapa(V p,int*mat,int fino){
  int m=FUNDO,mm; float d=1e3f;
  if(g->corpo>.5f){
    V c=add(PIV,v3(0,1.1f,0)); float lim=len(sub(p,c))-1.75f, x;
    if(lim>.5f) x=lim; else x=cabeca(paraCabeca(p),&mm,fino)*.86f; if(x<d){d=x;m=lim>.5f?FUNDO:mm;}
    float lb=caixa(p,v3(0,-3.4f-g->pescoco,-.2f),v3(2.3f,2.4f,1.3f),.1f); if(lb>.5f)x=lb; else x=corpo(p,&mm,fino)*.85f; if(x<d){d=x;m=lb>.5f?FUNDO:mm;}
    if(g->adereco==2){x=fone(paraCabeca(p),p,&mm)*.9f;if(x<d){d=x;m=mm;}} if(g->adereco==3){x=caixaMao(p,&mm);if(x<d){d=x;m=mm;}}
  }
  float x=cenario(p,&mm); if(x<d){d=x;m=mm;}
  if(mat)*mat=m; return d; }

static V normal(V p,float e,int f){V n;float d0=0;(void)d0;
  n=v3(mapa(v3(p.x+e,p.y,p.z),0,f)-mapa(v3(p.x-e,p.y,p.z),0,f),mapa(v3(p.x,p.y+e,p.z),0,f)-mapa(v3(p.x,p.y-e,p.z),0,f),mapa(v3(p.x,p.y,p.z+e),0,f)-mapa(v3(p.x,p.y,p.z-e),0,f));return norm(n);}
static float sombra(V p,V l,float r){V d=sub(l,p);float L=len(d);d=mul(d,1/L);float t=.05f,s=1;for(int i=0;i<44&&t<L-.15f;i++){float h=mapa(add(p,mul(d,t)),0,0);s=fminf(s,.5f+.5f*h/(r*t+.002f));if(s<0)break;t+=cl(h,.035f,.5f);}s=cl(s,0,1);return s*s*(3-2*s);}
static float oclusao(V p,V n){float o=0,k=1;for(int i=1;i<6;i++){float h=.055f*i*i*.5f;o+=(h-mapa(add(p,mul(n,h)),0,0))*k;k*=.72f;}return cl(1-1.5f*o,0,1);}

static V cor(V p,V q,int m,float*esp,float*br){ /* cor própria de cada material; q = posição na cabeça */
  *esp=.10f;*br=12; float ax=fabsf(q.x);
  switch(m){
  case PELE:{ V c=v3(.47f,.245f,.135f); float f=fbm(mul(q,3.1f),4); c=mul(c,.72f+.6f*f);
    float ver=ss(.28f,.0f,len(v3(ax-.10f,q.y+.34f,q.z-1.0f)))*.5f+ss(.3f,.05f,len(v3(ax-.5f,q.y+.2f,q.z-.6f)))*.25f+ss(.25f,0,len(v3(ax-.9f,q.y,q.z+.1f)))*.4f; c=mix(c,v3(.50f,.15f,.09f),ver);
    float oh=ss(.27f+.10f*g->mancha,.05f,len(v3((ax-.325f)*.85f,(q.y+.03f)*1.15f,(q.z-.8f)*.6f))); c=mix(c,v3(.13f,.055f,.055f),oh*(.74f+.20f*g->mancha));          /* olheira */
    if(g->mancha>0){float mf=ss(.5f,.66f,fbm(add(mul(q,4.2f),v3(7,3,1)),4)); c=mix(c,v3(.12f,.060f,.055f),mf*.9f*g->mancha); c=mix(c,v3(.36f,.27f,.19f),.34f*g->mancha*ss(.35f,.6f,fbm(mul(q,2.1f),3))); float vv=fabsf(ns(add(mul(q,2.6f),v3(1.5f*ns(mul(q,6)),0,0)))-.5f); c=mix(c,v3(.15f,.055f,.07f),ss(.03f,.0f,vv)*.45f*g->mancha*ss(.35f,.6f,fbm(mul(q,2),2)));}
    /* barba rala e falhada */
    float b=ss(-.46f,-.66f,q.y)*ss(-.35f,.0f,q.z); float bi=ss(.085f,.045f,fabsf(q.y+.545f-.10f*ax))*ss(.34f,.24f,ax)*ss(.6f,.8f,q.z); float lado=ss(.50f,.62f,ax)*ss(.1f,-.35f,q.y)*ss(-.1f,.1f,q.z);
    float lim=ss(.15f,.08f,fabsf(q.y+.72f))*ss(.36f,.28f,ax); b=fmaxf(fmaxf(b*(1-lim),bi),lado); float fa=ss(.34f,.60f,fbm(add(mul(q,4.5f),v3(3,8,2)),3)); float pt=ns(v3(q.x*60,q.y*34,q.z*60));
    b*=ss(-1.32f,-1.12f,q.y); c=mix(c,v3(.045f,.027f,.021f),cl(b*(.22f+.78f*fa)*(.30f+.85f*pt),0,.86f));
    float hl=linhaCabelo(q); c=mix(c,v3(.05f,.03f,.025f),ss(-.16f,.03f,hl)*(.25f+.75f*ns(v3(q.x*40,q.y*14,q.z*34)))*.85f);
    /* sobrancelha */
    float yb=.335f+.10f*g->medo*(.40f-ax)*2.3f-.30f*(ax-.34f)*(ax-.34f); float sb=ss(.066f,.022f,fabsf(q.y-yb)*(1+.9f*ss(.35f,.6f,ax)))*ss(.07f,.15f,ax)*ss(.60f,.50f,ax)*ss(.2f,.4f,q.z);
    c=mix(c,v3(.022f,.014f,.012f),cl(sb*(.55f+.8f*ns(v3(q.x*30+q.y*25,q.y*18,2))),0,.95f));
    *esp=.17f*(1-.9f*cl(sb+b*fa,0,1));*br=20; return c;}
  case CABELO:{float f=ns(v3(q.x*26,q.y*8,q.z*12)); V c=mul(v3(.035f,.024f,.022f),.6f+f); float gr=ss(.58f,.78f,ax)*ss(.62f,.1f,q.y); c=mix(c,v3(.28f,.235f,.20f),gr*ss(.42f,.72f,ns(v3(q.x*22,q.y*6,q.z*20)))*.9f); *esp=.05f;*br=10; return c;}
  case OLHO:{ V l=sub(v3(ax,q.y,q.z),v3(.325f,.04f,.645f)); l.x*=q.x<0?-1:1; V n=norm(l); V o=norm(v3(g->olhar[0],g->olhar[1],1)); float a=acosf(cl(dot(n,o),-1,1)); float ir=g->iris;
    V c=v3(.47f,.37f,.27f); c=mul(c,1-.55f*ss(.0f,.10f,l.y));  float ve=fabsf(fbm(v3(n.x*7+3,n.y*9,n.z*4),4)-.47f); c=mix(c,v3(.42f,.05f,.03f),ss(.035f,0,ve)*ss(ir*.9f,ir+.55f,a)*.85f); c=mix(c,v3(.35f,.12f,.08f),ss(.55f,1.1f,a)*.7f);
    if(a<ir){float r=a/ir;c=mix(v3(.20f,.085f,.03f),v3(.035f,.014f,.008f),ss(.62f,1,r));c=mul(c,.75f+.6f*ns(v3(atan2f(n.y-o.y,n.x-o.x)*7,r*3,1)));if(r<.46f)c=v3(.004f,.003f,.003f);}
    *esp=1.0f;*br=420; return c;}
  case LABIO:{float f=ns(v3(q.x*34,q.y*5,q.z*5));*esp=.22f;*br=24;return mul(mix(v3(.27f,.088f,.062f),v3(.16f,.06f,.06f),g->mancha),.72f+.5f*f);}
  case DENTE:*esp=.5f;*br=60;return v3(.5f,.42f,.28f);
  case ESCURO:*esp=0;return v3(.012f,.004f,.004f);
  case CAMISA:case GOLA:{float f=fbm(mul(p,2.6f),4); V c=mul(v3(.042f,.066f,.118f),.55f+.95f*f); c=mix(c,v3(.13f,.12f,.12f),ss(.52f,.75f,fbm(add(mul(p,1.5f),v3(4,1,9)),4))*.45f); if(m==GOLA)c=mul(c,1.25f); if(fabsf(fabsf(p.x)-.13f)<.012f&&p.z>0&&m==CAMISA)c=mul(c,.35f); *esp=.05f;*br=8;return c;}
  case CRACHA:{V b=v3(p.x-.66f,p.y+g->pescoco+3.02f,0);*esp=.45f;*br=40; if(fabsf(b.x)>.175f||fabsf(b.y)>.112f)return v3(.10f,.08f,.07f); if(b.x<-.03f&&fabsf(b.y)<.075f&&b.x>-.15f)return v3(.10f,.07f,.055f); return mul(v3(.52f,.44f,.33f),.8f+.4f*ns(mul(p,9)));}
  case METAL:*esp=.6f;*br=40;return v3(.16f,.13f,.11f);
  } return corCenario(p,m,esp,br); }

int esculpe(const P*par,int W,int H,float*rgb,float*nrm,float*prof,unsigned char*mat){
  g=par; PIV=v3(0,-1.15f,-.12f); CY=cosf(g->yaw);SY=sinf(g->yaw);CX=cosf(g->pitch);SX=sinf(g->pitch);CZ=cosf(g->roll);SZ=sinf(g->roll);
  V o=v3(g->cam[0],g->cam[1],g->cam[2]),f=norm(sub(v3(g->alvo[0],g->alvo[1],g->alvo[2]),o)),r=norm(cross(f,v3(0,1,0))),u=cross(r,f); float cg=cosf(g->giro),sg=sinf(g->giro); V r2=add(mul(r,cg),mul(u,sg)),u2=add(mul(u,cg),mul(r,-sg));
  float T=tanf(g->fov*.5f); V L=v3(g->luz[0],g->luz[1],g->luz[2]),LC=v3(g->luzcor[0],g->luzcor[1],g->luzcor[2]),C=v3(g->contra[0],g->contra[1],g->contra[2]),CC=v3(g->contracor[0],g->contracor[1],g->contracor[2]),A=v3(g->amb[0],g->amb[1],g->amb[2]);
  #pragma omp parallel for schedule(dynamic,8)
  for(int j=0;j<H;j++)for(int i=0;i<W;i++){ int k=j*W+i; float x=(2*(i+.5f)/W-1)*W/H,y=1-2*(j+.5f)/H; float rr=x*x+y*y, b=1+g->barril*rr; x*=b;y*=b;
    V d=norm(add(f,add(mul(r2,x*T),mul(u2,y*T)))); float t=.05f; int m=FUNDO; float h=0; int hit=0;
    for(int s=0;s<230&&t<70;s++){h=mapa(add(o,mul(d,t)),&m,t<14&&h<.1f);if(h<.0012f*t){hit=1;break;}t+=h*.92f;}
    V c=ceu(d),n=mul(d,-1); if(hit){ V p=add(o,mul(d,t)); n=normal(p,m==OLHO?.002f:.0055f,1); if(dot(n,d)>0)n=sub(n,mul(d,dot(n,d)*1.02f));
      V q=paraCabeca(p); float es,br; V al=cor(p,q,m,&es,&br); V e=emissao(p,m);
      V l=sub(L,p); float D=len(l); l=mul(l,1/D); float nl=dot(n,l), pele=(m==PELE||m==LABIO)?1:0, w=pele*.22f; float df=cl((nl+w)/(1+w),0,1), sh=nl>-w?sombra(add(p,mul(n,.02f)),L,g->luzr):0; float at=1/(1+.055f*D*D); float ao=oclusao(p,n);
      V hv=norm(sub(l,d)); float sp=es*powf(cl(dot(n,hv),0,1),br)*(nl>0)*(.35f+.65f*sh);
      V dif=mul(LC,df*sh*at); if(pele>0){float bd=ss(0,.35f,df*sh)*(1-ss(.35f,.8f,df*sh)); dif=add(dif,mul(v3(.50f,.07f,.02f),bd*at*.5f*(LC.x)));} /* borda de sombra avermelhada */
      V cl2=norm(sub(C,p)); float rim=cl(dot(n,cl2),0,1)*powf(cl(1+dot(n,d),0,1),1.6f)*2.2f+.12f*cl(dot(n,cl2),0,1); rim*= (m==OLHO?.3f:1);
      c=add(mulv(al,add(add(dif,mul(CC,rim*ao)),mul(A,ao*(.6f+.4f*n.y)))),mul(LC,sp*at)); c=add(c,mul(CC,rim*es*.25f)); c=add(c,e);
      if(m==PELE)c=mul(c,.35f+.65f*ao); c=add(c,vizinha(p,n,al));
      float fg=1-expf(-g->nevoa*fmaxf(0,t-4)); c=mix(c,ceu(d),fg);
    }
    c=add(c,halo(o,d,hit?t:70)); rgb[3*k]=c.x;rgb[3*k+1]=c.y;rgb[3*k+2]=c.z; nrm[3*k]=dot(n,r2);nrm[3*k+1]=dot(n,u2);nrm[3*k+2]=-dot(n,f); prof[k]=hit?t:70; mat[k]=hit?m:0; }
  return 0; }
int tamanho(void){return sizeof(P)/sizeof(float);}
