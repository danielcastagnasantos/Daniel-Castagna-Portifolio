"""Quadros parados para aprovar: rosto do porteiro, rosto do duplo e guarita. uso: aprovacao.py [porteiro|duplo|guarita]"""
import sys,os
A=os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0,f'{A}/../../motor')
from quadro import *; from elenco import *; from PIL import Image
Q={'porteiro':(RETRATO,PORTEIRO),'duplo':({**RETRATO,'cam':[-.5,-.3,6.5],'alvo':[-.5,-.45,0]},DUPLO),'guarita':(GUARITA,{**PORTEIRO,'yaw':.12,'pitch':.05,'olhar':[.35,-.12]})}
for n in sys.argv[1:] or Q:
    b,q=Q[n]; q=q if n=='guarita' else encara(q,b['cam']); Image.fromarray((pinta(*esculpe(1080,1920,**{**b,**q}))*255).astype(np.uint8)).save(f'{A}/T01_Aprovar_{n.capitalize()}.png'); print(n)
