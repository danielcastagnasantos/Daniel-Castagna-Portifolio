"""Ponte entre o Python e os dois motores em C. Compila sozinho quando o código muda."""
import ctypes,os,subprocess,numpy as np
A=os.path.dirname(os.path.abspath(__file__)); CAMPOS=[('cam',3),('alvo',3),('fov',1),('giro',1),('barril',1),('luz',3),('luzcor',3),('luzr',1),('contra',3),('contracor',3),('amb',3),('yaw',1),('pitch',1),('roll',1),('pescoco',1),('olho',1),('iris',1),('olhar',2),('sorriso',1),('boca',1),('medo',1),('mancha',1),('magro',1),('cena',1),('nevoa',1),('tempo',1),('corpo',1),('adereco',1),('vulto',1)]
def _lib(n,*dep):
    so=f'{A}/{n}.so'; f=[f'{A}/{n}.c',*[f'{A}/{d}' for d in dep]]
    if not os.path.exists(so) or any(os.path.getmtime(x)>os.path.getmtime(so) for x in f): subprocess.run(['gcc','-O3','-march=native','-ffast-math','-fopenmp','-shared','-fPIC','-o',so,f[0],'-lm'],check=True)
    return ctypes.CDLL(so)
PT=lambda a:a.ctypes.data_as(ctypes.c_void_p)
def esculpe(W,H,**k):
    L=_lib('escultor','cenarios.h'); v=[]
    for n,c in CAMPOS: x=np.atleast_1d(np.asarray(k.pop(n,0 if c==1 else [0]*c),float)); assert len(x)==c,(n,c); v+=list(x)
    assert not k,k; p=np.array(v,np.float32); assert len(p)==L.tamanho()
    rgb,nr,z,m=np.zeros((H,W,3),np.float32),np.zeros((H,W,3),np.float32),np.zeros((H,W),np.float32),np.zeros((H,W),np.uint8)
    L.esculpe(PT(p),W,H,PT(rgb),PT(nr),PT(z),PT(m)); return rgb,nr,z,m
