"""Porteiro e duplo: um rosto só. O duplo é o porteiro com poucos números mudados, nunca outro desenho."""
import numpy as np
PORTEIRO=dict(corpo=1,yaw=0.,pitch=0.,roll=0.,pescoco=0.,olho=.112,iris=.38,olhar=[0,0],sorriso=-.13,boca=.022,medo=1.,mancha=0.,magro=.35)
DUPLO={**PORTEIRO,'roll':.50,'pitch':0.,'pescoco':.40,'olho':.172,'iris':.235,'sorriso':1.,'boca':.0,'medo':.0,'mancha':1.,'magro':1.}
def encara(q,cam):
    """aponta as pupilas para a câmera, esteja a cabeça como estiver"""
    a,b,c=q['yaw'],q['pitch'],q['roll']; v=np.array(cam,float)-[0,-1.15,-.12]
    x,y=np.cos(c)*v[0]+np.sin(c)*v[1],-np.sin(c)*v[0]+np.cos(c)*v[1]; v=np.array([x,y,v[2]])
    y,z=np.cos(b)*v[1]+np.sin(b)*v[2],-np.sin(b)*v[1]+np.cos(b)*v[2]; v=np.array([v[0],y,z])
    x,z=np.cos(a)*v[0]-np.sin(a)*v[2],np.sin(a)*v[0]+np.cos(a)*v[2]; e=np.array([x,v[1]-1.15,z-.12+0])-[0,.04,.645]
    return {**q,'olhar':[e[0]/e[2],e[1]/e[2]]}
RETRATO=dict(cam=[0,-.3,6.2],alvo=[0,-.42,0],fov=.64,luz=[2.7,2.1,2.9],luzcor=[6.0,3.3,1.5],luzr=.10,contra=[-3.5,1.5,-2.5],contracor=[1.5,.14,.04],amb=[.035,.014,.012],tempo=1)
PORTAO=dict(cena=1,adereco=1,cam=[-.25,1.25,7.6],alvo=[-.36,-.50,0],fov=.78,giro=.05,barril=.055,luz=[.05,-2.15,4.1],luzcor=[5.4,2.55,.95],luzr=.10,contra=[-5,3.5,-5],contracor=[2.2,.24,.06],amb=[.022,.009,.008],nevoa=.010,tempo=1)
GUARITA=dict(cena=2,cam=[.15,.35,11.2],alvo=[.1,.05,0],fov=.80,giro=-.035,luz=[3.3,2.5,4.2],luzcor=[9.5,4.9,2.0],luzr=.14,contra=[4,1,-1],contracor=[.9,.10,.03],amb=[.030,.014,.011],tempo=1)
