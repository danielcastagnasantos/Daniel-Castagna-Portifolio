"""Imagem do perfil Turno da Noite: o duplo de perto, com o vermelho do alarme atrás. uso: perfil.py [lado]"""
import sys; from planos import *; from quadro import *; from PIL import Image,ImageDraw
def perfil(L,roll=.40,cam=4.1,cx=-.36,cy=.02,fov=.64,luz=(.30,-3.1,3.3),cor=(8.6,3.7,1.3)):
    b,q=enc({**FALA,'cam':[cx+.06,.10,cam],'alvo':[cx,cy,0],'fov':fov,'luz':list(luz),'luzcor':list(cor),'contracor':[5.,.35,.12]},{**DUPLO,'pitch':-.05,'olho':.20,'iris':.215,'roll':roll})
    rgb,nr,z,m=esculpe(L,L,**{**b,**q}); yy,xx=np.mgrid[0:L,0:L]/L-.5; r=np.sqrt(xx**2+yy**2)
    corpo=np.isin(np.round(m).astype(int),[1,2,3,4,5,7,19]); fundo=(np.array([.62,.020,.010])*(np.exp(-(r/.46)**4)*1.05+.05)[...,None]).astype(np.float32)
    x=np.where(corpo[...,None],rgb*(1.08-.80*np.clip((r-.20)/.32,0,1)**1.5)[...,None],fundo); x=np.where((np.round(m)==3)[...,None],x*2.3,x).astype(np.float32); z=np.where(corpo,z,z.max()); nr=np.where(corpo[...,None] if nr.ndim==3 else corpo,nr,0).astype(nr.dtype)
    return Image.fromarray((pinta(x,nr,z.astype(np.float32),m,exp=1.05)*255).astype(np.uint8))
if __name__=='__main__': perfil(int((sys.argv+[1080])[1])).save(f'{A}/../../assets/Perfil_Turno_da_Noite.png')
