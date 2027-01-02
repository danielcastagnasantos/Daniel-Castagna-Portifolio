"""Da escultura ao quadro pintado: curva de tom, paleta fechada, pinceladas, tinta nas bordas, relevo e grão."""
import ctypes,numpy as np
from motor import esculpe,_lib,PT
def borra(a,s):
    L=_lib('pintor'); a=np.ascontiguousarray(a,np.float32); o=np.empty_like(a); H,W=a.shape[:2]; L.borrar(PT(a),PT(o),W,H,1 if a.ndim==2 else a.shape[2],ctypes.c_float(s)); return o
def esculpe_rapido(W,H,f=.55,**k):
    """esculpe menor e amplia: a pincelada mais fina é maior que o pixel perdido"""
    w,h=round(W*f),round(H*f); r,n,z,m=esculpe(w,h,**k); y=(np.arange(H)+.5)*h/H-.5; x=(np.arange(W)+.5)*w/W-.5
    yy=np.clip(y,0,h-1); xx=np.clip(x,0,w-1); i=np.minimum(yy.astype(int),h-2); j=np.minimum(xx.astype(int),w-2); fy=(yy-i).astype(np.float32); fx=(xx-j).astype(np.float32)
    def b(a): e=(None,)*(a.ndim-2); u=fy[(slice(None),None)+e]; v=fx[(None,slice(None))+e]; return (a[i][:,j]*(1-v)+a[i][:,j+1]*v)*(1-u)+(a[i+1][:,j]*(1-v)+a[i+1][:,j+1]*v)*u
    return b(r),b(n),b(z),m[np.round(yy).astype(int)][:,np.round(xx).astype(int)]
def tom(rgb,exp=1.):
    """linear -> tela, com a paleta presa em marrom, vermelho escuro, laranja queimado e preto"""
    x=np.maximum(rgb*exp,0); x=x*(1+x/6.)/(1+x); x=x**(1/2.0); l=x@np.array([.35,.5,.15],np.float32)
    frio=(np.clip((x[...,2]-x[...,0])*2.2,0,1)*(l<.5))[...,None]                       # só o uniforme guarda um resto de azul
    sombra=np.array([.050,.020,.022],np.float32); x=sombra+x*(1-sombra)
    k=np.clip(l,0,1)[...,None]; quente=np.stack([k[...,0]**.92*1.05,k[...,0]**1.32*.86,k[...,0]**1.8*.64],-1); x=x*.5+quente*.5*(1-frio)+x*.5*frio
    x=np.clip(x,0,1); q=np.clip((l-.55)*4,0,1); x[...,1]=np.minimum(x[...,1],x[...,0]*.90+.2*(1-q)); x[...,2]=np.minimum(x[...,2],x[...,1]*.72+.3*(1-q)); c=.5; x=x+(x-c)*.30*(1-np.abs(2*x-1)); return np.clip(x,0,1).astype(np.float32)
def ruido(H,W,esc,sem):
    r=np.random.default_rng(sem); g=r.random((int(H/esc)+3,int(W/esc)+3)).astype(np.float32); y=np.linspace(0,H/esc,H,endpoint=False);x=np.linspace(0,W/esc,W,endpoint=False); i=y.astype(int);j=x.astype(int);fy=(y-i)[:,None];fx=(x-j)[None]; fy=fy*fy*(3-2*fy);fx=fx*fx*(3-2*fx)
    a=g[i][:,j];b=g[i][:,j+1];c=g[i+1][:,j];d=g[i+1][:,j+1]; return ((a*(1-fx)+b*fx)*(1-fy)+(c*(1-fx)+d*fx)*fy).astype(np.float32)
def pinta(rgb,nr,z,m,exp=1.,semente=1,raios=(44,24,13,7,3.6,2.2),solta=1.,erro=.085,tinta=1.,focos=()):
    H,W=z.shape; e=W/1080; img=tom(rgb,exp); lum=borra(img.mean(-1),2.2*e)
    # bordas de forma: viram traço de tinta quebrado, engrossando na sombra
    lz=np.log(z+1e-3); bz=np.zeros((H,W),np.float32); bz[1:-1,1:-1]=np.abs(lz[1:-1,2:]-lz[1:-1,:-2])+np.abs(lz[2:,1:-1]-lz[:-2,1:-1]); bm=np.zeros((H,W),bool); bm[1:,1:]=(m[1:,1:]!=m[:-1,1:])|(m[1:,1:]!=m[1:,:-1])
    tr=np.clip(bz*9,0,1)*.9+.55*bm*np.isin(m,[3,4,18,5,19]); tr=borra(tr.astype(np.float32),1.5*e)*(.35+1.2*ruido(H,W,26*e,semente+5)); img=img*(1-np.clip(tr*1.5*tinta,0,.88))[...,None]+np.array([.035,.014,.016])*np.clip(tr*1.5*tinta,0,.88)[...,None]; img=img.astype(np.float32)
    # direção: através do gradiente de luz, misturado com a forma (normal) onde a luz não diz nada
    gy,gx=np.gradient(lum); Jxx,Jyy,Jxy=[borra(q.astype(np.float32),7*e) for q in (gx*gx,gy*gy,gx*gy)]; a=.5*np.arctan2(2*Jxy,Jxx-Jyy)+np.pi/2; f=np.sqrt((Jxx-Jyy)**2+4*Jxy**2)
    nx,ny=borra(nr[...,0],5*e),borra(nr[...,1],5*e); b=np.arctan2(-ny,nx)+np.pi/2; fb=(nx*nx+ny*ny)*2.5e-5; solto=(ruido(H,W,210*e,semente+2)-.5)*2.4+.9; fc=4e-7
    c2=np.cos(2*a)*f+np.cos(2*b)*fb+np.cos(2*solto)*fc; s2=np.sin(2*a)*f+np.sin(2*b)*fb+np.sin(2*solto)*fc; d=(.5*np.arctan2(s2,c2)).astype(np.float32)
    foco=np.where(np.isin(m,[1,2,4,18]),.30,.0).astype(np.float32); foco[m==3]=1; foco=np.maximum(foco,np.clip(borra((m==3).astype(np.float32),16*e)*2.6,0,1)); foco=np.maximum(foco,np.clip(borra(np.isin(m,[4,18]).astype(np.float32),9*e)*1.2,0,.75))
    yy,xx=np.mgrid[0:H,0:W]
    for (cx,cy,r,v) in focos: foco=np.maximum(foco,v*np.exp(-(((xx-cx*W)**2+(yy-cy*H)**2)/(r*W)**2)))
    foco=foco.astype(np.float32); L=_lib('pintor'); tela=np.full((H,W,3),[.075,.032,.028],np.float32); rel=np.zeros((H,W),np.float32); R=np.array([x*e for x in raios],np.float32)
    L.pinta(PT(np.ascontiguousarray(img)),PT(d),PT(foco),W,H,len(R),PT(R),ctypes.c_uint(semente),ctypes.c_float(erro),ctypes.c_float(solta),PT(tela),PT(rel))
    # relevo da tinta, trama da tela e grão
    gy,gx=np.gradient(borra(rel,.8*e)); luz=np.clip((-gx*.7-gy*.7)*.55/e**.0,-.12,.12); g=ruido(H,W,2.1*e,semente+9)*.5+ruido(H,W,1.01,semente+11)*.5-.5; suj=ruido(H,W,90*e,semente+21)*.55+ruido(H,W,17*e,semente+22)*.45
    l=tela.mean(-1,keepdims=True); tela=tela*(1+luz[...,None]*1.5)+g[...,None]*(.045+.10*l*(1-l)*2)*np.array([1,.9,.82]); tela*=(.86+.28*suj)[...,None]
    return np.clip(tela,0,1).astype(np.float32)
