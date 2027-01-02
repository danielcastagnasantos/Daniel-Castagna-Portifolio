/* Pintor: recebe a imagem esculpida e refaz tudo em pinceladas, da mais larga à mais fina.
   Cada pincelada segue a forma (campo de direção), leva uma cor só, falha nas cerdas e deixa relevo de tinta. */
#include <math.h>
#include <stdlib.h>
#include <string.h>
static inline float cl(float x,float a,float b){return x<a?a:x>b?b:x;}
static inline float ss(float a,float b,float x){x=cl((x-a)/(b-a),0,1);return x*x*(3-2*x);}
static inline unsigned mx(unsigned h){h^=h>>16;h*=0x7feb352du;h^=h>>15;h*=0x846ca68bu;h^=h>>16;return h;}
static inline float rnd(unsigned*s){*s=*s*1664525u+1013904223u;return (mx(*s)&0xffffff)/16777216.f;}
static void borra(const float*a,float*o,int W,int H,int C,float sg){ /* gaussiana separável */
  int R=(int)ceilf(sg*2.6f); if(R<1){memcpy(o,a,sizeof(float)*W*H*C);return;} float*k=malloc(sizeof(float)*(2*R+1)),S=0; for(int i=-R;i<=R;i++){k[i+R]=expf(-i*i/(2*sg*sg));S+=k[i+R];} for(int i=0;i<=2*R;i++)k[i]/=S;
  float*t=malloc(sizeof(float)*W*H*C);
  #pragma omp parallel for
  for(int y=0;y<H;y++)for(int x=0;x<W;x++)for(int c=0;c<C;c++){float s=0;for(int i=-R;i<=R;i++){int q=x+i;q=q<0?0:q>=W?W-1:q;s+=a[(y*W+q)*C+c]*k[i+R];}t[(y*W+x)*C+c]=s;}
  #pragma omp parallel for
  for(int y=0;y<H;y++)for(int x=0;x<W;x++)for(int c=0;c<C;c++){float s=0;for(int i=-R;i<=R;i++){int q=y+i;q=q<0?0:q>=H?H-1:q;s+=t[(q*W+x)*C+c]*k[i+R];}o[(y*W+x)*C+c]=s;}
  free(k);free(t);}
/* img: HxWx3 em 0..1 (já com a curva de tom) · dir: ângulo sugerido · foco: 0 solto .. 1 detalhado · tela: saída · relevo: altura da tinta */
int pinta(const float*img,const float*dir,const float*foco,int W,int H,int nc,const float*raios,unsigned semente,float erro,float solta,float*tela,float*relevo){
  long N=(long)W*H; float*ref=malloc(N*3*sizeof(float));
  for(int c=0;c<nc;c++){ float R=raios[c]; borra(img,ref,W,H,3,R*.42f); float ps=fmaxf(1.6f,R*.78f); int nx=(int)ceilf(W/ps)+2,ny=(int)ceilf(H/ps)+2,T=nx*ny; int*ord=malloc(T*sizeof(int)); unsigned sd=semente*7919u+c*104729u; for(int i=0;i<T;i++)ord[i]=i; for(int i=T-1;i>0;i--){int j=(int)(rnd(&sd)*(i+1));int q=ord[i];ord[i]=ord[j];ord[j]=q;}
    /* faixas horizontais em paralelo: cada linha de execução só escreve na sua, todas veem todas as pinceladas na mesma ordem */
    float*xs=malloc(T*6*sizeof(float)); char*vale=calloc(T,1); unsigned*sm=malloc(T*sizeof(unsigned));
    #pragma omp parallel for schedule(static,256)
    for(int a=0;a<T;a++){ int i=ord[a]; unsigned s=mx(semente*31u+c*977u+i*2654435u)+i; float x=(i%nx-.5f+rnd(&s))*ps,y=(i/nx-.5f+rnd(&s))*ps; int px=(int)cl(x,0,W-1),py=(int)cl(y,0,H-1); long k=(long)py*W+px; float f=foco[k];
      if(c>0){ if(R<4.5f&&f<.25f&&rnd(&s)>f*3+.12f)continue; float e=0;int n=0,g=(int)fmaxf(1,R*.5f); for(int v=-1;v<2;v++)for(int u=-1;u<2;u++){int qx=px+u*g,qy=py+v*g;if(qx<0||qy<0||qx>=W||qy>=H)continue;long q=3*((long)qy*W+qx);e+=fabsf(tela[q]-ref[q])+fabsf(tela[q+1]-ref[q+1])+fabsf(tela[q+2]-ref[q+2]);n++;} if(e/n<erro*(1.35f-f)*(.55f+.9f*rnd(&s)))continue; }
      vale[a]=1; sm[a]=s; xs[a*6]=x;xs[a*6+1]=y;xs[a*6+2]=ref[3*k];xs[a*6+3]=ref[3*k+1];xs[a*6+4]=ref[3*k+2];xs[a*6+5]=f; }
    #pragma omp parallel for schedule(dynamic,1)
    for(int b=0;b<16;b++){ int y0=H*b/16,y1=H*(b+1)/16;
      for(int a=0;a<T;a++) if(vale[a]){ float x=xs[a*6],y=xs[a*6+1],f=xs[a*6+5]; float Lm=R*(7.5f-3.2f*f)+4; if(y+Lm+2*R<y0||y-Lm-2*R>y1)continue; unsigned s=sm[a];
        float L=R*(2.2f+3.6f*rnd(&s))*(1-.45f*f)*(R>10?1.15f:1), jt=(rnd(&s)-.5f)*(.9f-.5f*f)*solta, cv=(rnd(&s)-.5f)*.25f, lum=(rnd(&s)-.5f)*.085f*solta*(1-.45f*f), te=(rnd(&s)-.5f)*.045f*solta, op=.82f+.18f*rnd(&s), lg=R*(.62f+.55f*rnd(&s)); unsigned cs=s;
        float cr=xs[a*6+2],cg=xs[a*6+3],cb=xs[a*6+4]; float am=.35f+cr; cr+=(lum+te)*am;cg+=lum*am*.8f;cb+=(lum-te)*am*.7f;
        /* espinha da pincelada: 9 pontos seguindo o campo nos dois sentidos */
        float X[9],Y[9]; X[4]=x;Y[4]=y; for(int sn=-1;sn<2;sn+=2){float qx=x,qy=y,ua=0,va=0;for(int i=1;i<5;i++){int px=(int)cl(qx,0,W-1),py=(int)cl(qy,0,H-1);float an=dir[(long)py*W+px]+jt+cv*i*sn;float u=cosf(an),v=sinf(an);if(i==1){u*=sn;v*=sn;}else if(u*ua+v*va<0){u=-u;v=-v;}qx+=u*L/8;qy+=v*L/8;X[4+sn*i]=qx;Y[4+sn*i]=qy;ua=u;va=v;}}
        float ax=1e9,bx=-1e9,ay=1e9,by=-1e9;for(int i=0;i<9;i++){ax=fminf(ax,X[i]);bx=fmaxf(bx,X[i]);ay=fminf(ay,Y[i]);by=fmaxf(by,Y[i]);} int ix0=(int)fmaxf(0,ax-lg-1),ix1=(int)fminf(W-1,bx+lg+1),iy0=(int)fmaxf(y0,ay-lg-1),iy1=(int)fminf(y1-1,by+lg+1);
        for(int yy=iy0;yy<=iy1;yy++)for(int xx=ix0;xx<=ix1;xx++){ float bd=1e9,bt=0,bs=0; for(int i=0;i<8;i++){float ex=X[i+1]-X[i],ey=Y[i+1]-Y[i],fx=xx-X[i],fy=yy-Y[i];float h=cl((fx*ex+fy*ey)/(ex*ex+ey*ey+1e-6f),0,1);float gx=fx-h*ex,gy=fy-h*ey,D=gx*gx+gy*gy;if(D<bd){bd=D;bt=(i+h)/8;bs=(ex*fy-ey*fx)>0?1:-1;}}
          bd=sqrtf(bd); float af=lg*(.55f+.45f*sqrtf(fmaxf(0,1-powf(fabsf(bt*2-1),3)))); if(bd>af+.7f)continue; float v=bs*bd/af; /* -1..1 através */
          float ce=(v*.5f+.5f)*(4+R*.55f); int ci=(int)ce; float cf=ce-ci; float h0=(mx(cs+ci*7177u)&1023)/1023.f,h1=(mx(cs+(ci+1)*7177u)&1023)/1023.f,cd=h0+(h1-h0)*ss(0,1,cf); /* cerdas */
          float seco=ss(.55f,1.0f,bt+.35f*(cd-.5f)); float A=op*cl(af+.6f-bd,0,1)*(R>3?1-.85f*seco*ss(.35f,.75f,cd):1); if(A<=.01f)continue; float t=(cd-.5f)*.07f*solta*(R>3); long q=(long)yy*W+xx; float am2=.25f+cr;
          tela[3*q]+=(cr+t*am2-tela[3*q])*A;tela[3*q+1]+=(cg+t*am2*.8f-tela[3*q+1])*A;tela[3*q+2]+=(cb+t*am2*.6f-tela[3*q+2])*A;
          float rl=(cd*.75f+.35f*ss(.55f,1,fabsf(v)))*fminf(R,13)*.11f; relevo[q]+=(rl-relevo[q])*A; } } }
    free(xs);free(vale);free(sm);free(ord); }
  free(ref); return 0; }
void borrar(const float*a,float*o,int W,int H,int C,float s){borra(a,o,W,H,C,s);}
