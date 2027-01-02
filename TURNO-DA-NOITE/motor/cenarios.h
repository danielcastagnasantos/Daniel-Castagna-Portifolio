/* Cenários. cena 0 = estudo de rosto · 1 = portão visto pela câmera · 2 = dentro da guarita. 1 unidade ~ 12 cm */
#define CENA ((int)(g->cena+.5f))
#define GUA (CENA==2||CENA==3) /* 3 = guarita com a sombra da síndica na parede · 4 = corredor do 1204 */
static const V POSTE={4.6f,6.9f,-27}, LUST={.9f,3.75f,.2f};
static float cx2,cy2;
static inline float cil(V p,V c,float r,float h){p=sub(p,c);float a=sqrtf(p.x*p.x+p.z*p.z)-r,b=fabsf(p.y)-h;return fminf(fmaxf(a,b),0)+sqrtf(fmaxf(a,0)*fmaxf(a,0)+fmaxf(b,0)*fmaxf(b,0));}
#define UNE(e,k) {float x_=(e);if(x_<d){d=x_;*m=k;}}
static float mao(V p,int*m){ /* dedos do duplo fechados na barra */
  float d=1e3f; V b=v3(.66f,-1.62f,2.05f); if(len(sub(p,b))>2.2f)return len(sub(p,b))-1.6f;
  for(int k=0;k<4;k++){ float y=b.y+.42f-.235f*k, c=.02f*k*k; V a0=v3(b.x+.36f,y-.05f,b.z-.12f),a1=v3(b.x+.20f,y,b.z+.25f),a2=v3(b.x-.16f,y+.03f,b.z+.30f),a3=v3(b.x-.34f+c,y+.02f,b.z+.10f); float f=fminf(caps(p,a0,a1,.105f,.112f),fminf(caps(p,a1,a2,.112f,.10f),caps(p,a2,a3,.10f,.082f))); f=smin(f,elip(p,a2,v3(.115f,.115f,.11f)),.03f); UNE(f,PELE) UNE(elip(p,add(a3,v3(.03f,.0f,.085f)),v3(.05f,.062f,.03f)),DENTE)}
  V c=v3(b.x+.48f,b.y+.05f,b.z-.28f); d=smin(d,elip(p,c,v3(.27f,.50f,.25f)),.16f); d=smin(d,caps(p,v3(b.x+.35f,b.y+.45f,b.z-.05f),v3(b.x+.02f,b.y+.72f,b.z+.10f),.12f,.085f),.08f); d=smin(d,caps(p,c,v3(b.x+.72f,b.y-.9f,b.z-.9f),.20f,.25f),.12f);
  UNE(caps(p,v3(b.x+.70f,b.y-.95f,b.z-.95f),v3(1.5f,-4.3f,-.1f),.34f,.44f),CAMISA) return d; }
static float cenario(V p,int*m){ float d=1e3f; *m=PAREDE;
  if(CENA==0){ *m=PAREDE; return p.z+3.2f; }
  if(CENA==1){
    UNE(p.y+13,CHAO) UNE(p.z+44,PAREDE)
    /* casas do outro lado, poste, fio e carro parado */
    UNE(caixa(p,v3(-13,-6,-40),v3(9,11.5f,4),.1f),PAREDE) UNE(caixa(p,v3(8,-8,-41),v3(10,8.5f,4),.1f),PAREDE) UNE(caixa(p,v3(-13,6.2f,-39),v3(9.8f,.5f,5),.1f),ESCURO)
    UNE(caixa(p,v3(0,-10.5f,-35.6f),v3(40,2.5f,.3f),.05f),PAREDE) UNE(caixa(p,v3(0,-12.7f,-30),v3(60,.35f,6),.05f),CHAO)
    UNE(cil(p,v3(POSTE.x+2.2f,-3,POSTE.z),.26f,10.9f),METAL) UNE(caps(p,v3(POSTE.x+2.2f,POSTE.y+1,POSTE.z),v3(POSTE.x,POSTE.y+.7f,POSTE.z),.14f,.14f),METAL) UNE(elip(p,v3(POSTE.x,POSTE.y+.55f,POSTE.z),v3(1.0f,.32f,.5f)),METAL) UNE(elip(p,v3(POSTE.x,POSTE.y+.3f,POSTE.z),v3(.7f,.22f,.36f)),LAMPADA)
    /* grade do portão, na frente do rosto */
    float zx=p.z-2.05f; if(fabsf(zx)<1.2f||p.z>0){ float bx=p.x-.66f; bx-=2.12f*roundf(bx/2.12f); UNE(sqrtf(bx*bx+zx*zx)-.135f+.012f*(ns(mul(p,7))-.5f),FERRO) UNE(caixa(p,v3(0,g->adereco==3?-3.55f:-2.62f,2.05f),v3(30,.16f,.12f),.03f),FERRO) UNE(caixa(p,v3(0,1.78f,2.05f),v3(30,.14f,.12f),.03f),FERRO) } else UNE(p.z<2.05f?1.9f-p.z:1e3f,FERRO)
    if(g->adereco==1){int mm; float h=mao(p,&mm); if(h<d){d=h;*m=mm;}} return d; }
  if(CENA==4){ UNE(p.z+3.2f,PAREDE) UNE(p.y+5.2f,CHAO) UNE(caixa(p,v3(0,-1.1f,-3.15f),v3(1.95f,4.25f,.16f),.03f),MESA) UNE(caixa(p,v3(-.10f,-1.25f,-3.02f),v3(1.52f,3.95f,.14f),.03f),FERRO) UNE(caixa(p,v3(1.55f,-1.25f,-2.98f),v3(.13f,3.9f,.13f),.01f),FUNDO+ESCURO)
    UNE(caixa(p,v3(-.1f,1.35f,-2.86f),v3(.66f,.30f,.03f),.02f),TELA) UNE(len(sub(p,v3(-.1f,.55f,-2.86f)))-.075f,METAL) UNE(len(sub(p,v3(1.12f,-1.6f,-2.72f)))-.15f,METAL) UNE(caixa(p,v3(0,-5.1f,-1.7f),v3(1.5f,.07f,.8f),.03f),ESCURO) return d; }
  /* guarita */
  UNE(p.z+3.2f,PAREDE) UNE(4.3f-fabsf(p.x),PAREDE) UNE(6.4f-p.y,PAREDE)
  UNE(caixa(p,v3(0,-3.75f,2.2f),v3(5,.22f,1.55f),.06f),MESA)
  UNE(fmaxf(len(v3(p.x+1.62f,p.y-2.35f,0))-.80f,fabsf(p.z+3.08f)-.10f)+0.f,PAPEL) { float an=fabsf(len(v3(p.x+1.62f,p.y-2.35f,0))-.82f); UNE(len(v3(an,p.z+2.98f,0))-.075f,METAL) }
  UNE(caixa(p,v3(2.05f,-.55f,-3.0f),v3(.36f,.72f,.16f),.06f),TELA) { V q=sub(p,v3(1.93f,-.50f,-2.74f)); UNE(smin(caps(q,v3(0,-.45f,0),v3(0,.45f,0),.085f,.085f),fminf(elip(q,v3(0,.48f,-.03f),v3(.15f,.16f,.13f)),elip(q,v3(0,-.48f,-.03f),v3(.15f,.16f,.13f))),.05f),ESCURO) }
  UNE(len(sub(p,v3(2.24f,.0f,-2.83f)))-.05f,LAMPADA) UNE(caixa(p,v3(1.98f,2.0f,-3.16f),v3(.50f,.62f,.02f),.01f),CAIXA)
  { V q=p; float an=atan2f(q.z-2.25f,q.x+1.35f); (void)an; float c=cil(p,v3(1.28f,-3.14f,2.35f),.27f,.38f); c=fmaxf(c,-cil(p,v3(1.28f,-2.95f,2.35f),.225f,.45f)); UNE(c,VIDRO) UNE(cil(p,v3(1.28f,-3.2f,2.35f),.23f,.33f),LABIO+100-100) if(*m==LABIO)*m=CHAO; V t=sub(p,v3(1.60f,-3.10f,2.35f)); float to=sqrtf((sqrtf(t.x*t.x+t.y*t.y)-.17f)*(sqrtf(t.x*t.x+t.y*t.y)-.17f)+t.z*t.z)-.038f; UNE(to,VIDRO) }
  /* monitor de costas, à esquerda */
  { V q=sub(p,v3(-1.75f,-2.45f,2.35f)); float c=.88f,s=.47f; V r=v3(c*q.x+s*q.z,q.y,-s*q.x+c*q.z); UNE(caixa(r,v3(0,0,0),v3(.92f,.72f,.10f),.06f),ESCURO) UNE(caixa(r,v3(0,-.0f,.16f),v3(.45f,.38f,.14f),.08f),ESCURO) UNE(caixa(r,v3(0,-.95f,0),v3(.12f,.3f,.08f),.03f),ESCURO) }
  /* luminária pendurada */
  { V q=sub(p,LUST); float rr=sqrtf(q.x*q.x+q.z*q.z); UNE(fmaxf(fabsf(rr-(.62f-.75f*(q.y-.05f)))*.75f-.025f,fabsf(q.y-.35f)-.38f),FERRO) UNE(len(add(q,v3(0,-.18f,0)))-.19f,LAMPADA) UNE(cil(p,v3(LUST.x,LUST.y+2,LUST.z),.03f,1.4f),ESCURO) }
  return d; }
static V ceu(V d){ if(CENA==1){float f=fbm(mul(d,5),4);return mul(v3(.0075f,.0030f,.0028f),.3f+1.3f*f+1.5f*ss(.3f,-.1f,d.y));} return v3(.010f,.006f,.006f); }
static float vultoSindica(V p){ /* sombra de mulher de coque, só na parede */
  float k=.55f+.45f*g->vulto; V q=v3((p.x-.25f)/k,(p.y-1.55f)/k,0); float d=elip(q,v3(0,.35f,0),v3(.62f,.80f,9)); d=smin(d,elip(q,v3(.30f,1.25f,0),v3(.40f,.36f,9)),.12f); d=smin(d,caps(q,v3(0,-.4f,0),v3(0,-1.0f,0),.26f,.30f),.2f); d=smin(d,elip(q,v3(0,-2.7f,0),v3(1.55f,1.75f,9)),.25f); return ss(.16f,-.10f,d); }
static V corCenario(V p,int m,float*e,float*b){ *e=.02f;*b=6; float f=fbm(mul(p,.9f),5),h=fbm(mul(p,.23f),4);
  switch(m){
  case FERRO:{float fe=ss(.45f,.65f,fbm(mul(p,3.3f),4));*e=.22f;*b=16;return mix(v3(.030f,.022f,.020f),v3(.20f,.065f,.022f),fe*.8f);}
  case CHAO: if(GUA){*e=.5f;*b=30;return v3(.02f,.008f,.004f);} *e=.3f;*b=14;return mul(v3(.075f,.042f,.032f),.4f+1.1f*h);
  case MESA:{float v=ns(v3(p.x*1.2f,p.y*9,p.z*12));*e=.16f;*b=14;return mul(v3(.20f,.085f,.040f),.45f+.5f*v+.5f*f);}
  case LAMPADA:return GUA&&p.y<1?v3(.055f,.006f,.005f):v3(1,.7f,.4f); /* led do interfone: apagado é vermelho escuro */
  case TELA:*e=.15f;*b=14; if(CENA==4){ /* placa 1204, em sete traços */ static const unsigned char S[4]={6,91,63,102}; V c=mul(v3(.46f,.34f,.18f),.6f+.7f*f); for(int k=0;k<4;k++){ V q=v3(p.x+.1f-(-.42f+.28f*k),p.y-1.35f,0); float w=.075f,h=.15f; V P_[6]={v3(-w,h,0),v3(w,h,0),v3(w,0,0),v3(w,-h,0),v3(-w,-h,0),v3(-w,0,0)}; int A_[7]={0,1,2,3,4,5,5},B_[7]={1,2,3,4,5,0,2}; for(int s=0;s<7;s++)if((S[k]>>s&1)&&caps(q,P_[A_[s]],P_[B_[s]],.036f,.036f)<0)c=v3(.012f,.005f,.004f);} return c; }{float gx=p.x-2.20f,gy=p.y+.35f; if(fabsf(gx)<.13f&&fabsf(gy)<.30f){gx-=.1f*roundf(gx/.1f);gy-=.13f*roundf(gy/.13f);if(fabsf(gx)<.03f&&fabsf(gy)<.035f)return v3(.05f,.03f,.025f);}}return mul(v3(.30f,.24f,.17f),.5f+.8f*f);
  case VIDRO:*e=.35f;*b=34;return mul(v3(.42f,.34f,.25f),.6f+.6f*f);
  case CAIXA: if(CENA==1){ /* papelão com etiqueta riscada à mão */ float x=p.x+.25f,y=p.y+2.55f; V c=mul(v3(.26f,.135f,.062f),.6f+.8f*f); if(fabsf(x)<.055f||0)c=mul(v3(.40f,.27f,.14f),.7f+.5f*f); if(p.z>1.55f&&fabsf(x-.08f)<.50f&&fabsf(y+.02f)<.30f){c=mul(v3(.56f,.47f,.33f),.75f+.4f*f); for(int k=0;k<3;k++){float yy=.17f-.16f*k-.02f; if(fabsf(y-yy+.03f*sinf(x*34+k*2))<.024f&&x>-.34f&&x<.48f-.16f*k&&ns(v3(x*15,k*9,3))>.28f)c=k==2?v3(.30f,.025f,.018f):v3(.035f,.018f,.016f);}} return c; } { /* bilhete da síndica: só riscos, sem palavra */ float y=p.y-2.0f,x=p.x-1.98f; V c=mul(v3(.46f,.35f,.20f),.7f+.6f*f); for(int k=0;k<3;k++){float yy=.33f-.33f*k; if(fabsf(y-yy)<.035f&&x>-.38f&&x<.34f-.12f*(k==1)&&ns(v3(x*26,k*9,1))>.33f)c=v3(.06f,.03f,.025f); if(fabsf(y-yy+.09f)<.028f&&x>-.38f&&x<.12f+.14f*(k==2)&&ns(v3(x*26,k*9+4,1))>.36f)c=v3(.06f,.03f,.025f);} return c; }
  case PAPEL:{ /* relógio: 3h33 */ float x=p.x+1.62f,y=p.y-2.35f,r=len(v3(x,y,0)); V c=mul(v3(.52f,.42f,.28f),.65f+.55f*f); float a=atan2f(x,y)/6.2831853f*12; float q=a-roundf(a); if(r>.60f&&r<.73f&&fabsf(q)*r*.52f<.026f)c=v3(.05f,.025f,.02f);
    float hh=(3+33/60.f)/12*6.2831853f, mi=33/60.f*6.2831853f; V P2=v3(x,y,0); if(caps(P2,v3(0,0,0),v3(.36f*sinf(hh),.36f*cosf(hh),0),.042f,.03f)<0||caps(P2,v3(0,0,0),v3(.60f*sinf(mi),.60f*cosf(mi),0),.030f,.018f)<0||r<.06f)c=v3(.03f,.014f,.012f); return c; }
  case ESCURO:*e=.18f;*b=18;return v3(.030f,.020f,.018f);
  default: if(GUA){ /* parede suja: reboco claro em cima, barrado escuro embaixo, infiltração */
      V c=mix(v3(.20f,.115f,.065f),v3(.13f,.035f,.024f),ss(.06f,-.06f,p.y+1.35f+.05f*f)); float inf=ss(.45f,.72f,fbm(v3(p.x*.9f,p.y*.35f,p.z),5)); c=mul(mix(c,v3(.045f,.025f,.018f),inf*.8f),.45f+1.f*f); if(CENA==3)c=mul(c,1-.93f*vultoSindica(p)); return c; }
    if(CENA==4){ V c=mix(v3(.15f,.085f,.050f),v3(.10f,.028f,.02f),ss(.05f,-.05f,p.y+2.2f)); return mul(c,.3f+1.2f*f); }
    if(CENA==1){ float jx=p.x+13,jy=p.y-.5f; if(p.z<-34&&p.z>-37.f&&0)return v3(0,0,0); (void)jx;(void)jy; return mul(v3(.11f,.055f,.038f),.35f+1.2f*h); }
    return mul(v3(.105f,.045f,.028f),.25f+1.3f*f); } }
static V emissao(V p,int m){ if(m==LAMPADA&&GUA&&p.y<1)return mul(v3(2.6f,.05f,.03f),.01f+g->vulto*(CENA==2)); if(m==LAMPADA)return CENA==1?mul(v3(7,3.4f,1.1f),g->tempo):mul(v3(9,5.2f,2.2f),g->tempo);
  if(CENA==1&&m==PAREDE&&p.z<-35.9f&&fabsf(p.x+6.6f)<1.3f&&fabsf(p.y-1.6f)<1.7f&&fabsf(fabsf(p.x+6.6f)-.65f)<.55f) return v3(.85f,.20f,.045f);
  if(CENA==1&&m==CHAO){ float x=(p.x-POSTE.x*(1-.0f))*.16f; return mul(v3(.20f,.08f,.022f),g->tempo*expf(-x*x*3)*(.3f+1.4f*fbm(v3(p.x*.7f,0,p.z*.16f),4))*ss(0,-20,p.z)); }
  return v3(0,0,0); }
static V ponto(V p,V n,V al,V l,V c,float q){ V d=sub(l,p);float D=len(d);return mulv(al,mul(c,cl(dot(n,d)/D*.8f+.2f,0,1)/(1+q*D*D))); }
static V vizinha(V p,V n,V al){
  if(CENA==1)return ponto(p,n,al,v3(POSTE.x,POSTE.y-.4f,POSTE.z+.6f),mul(v3(5.5f,2.5f,.85f),g->tempo),.010f);
  if(GUA)return ponto(p,n,al,v3(-1.2f,-2.1f,1.6f),v3(.55f,.42f,.20f),.28f);
  return v3(0,0,0); }
static V halo(V o,V d,float t){ V l=CENA==1?POSTE:LUST; if(CENA==0||CENA==4)return v3(0,0,0); float h=dot(sub(l,o),d); h=cl(h,0,t); float q=len(sub(add(o,mul(d,h)),l)); float k=CENA==1?.55f/(1+q*q*.35f)+.10f/(1+q*q*.02f):.22f/(1+q*q*2.2f)+.03f/(1+q*q*.2f); return mul(v3(1,.46f,.16f),k*g->tempo); }
