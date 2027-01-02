"""Os 17 planos do T01: quando entram, quantos desenhos têm e qual desenho aparece em cada instante."""
import sys,os
A=os.path.dirname(os.path.abspath(__file__)); RZ=os.path.normpath(f'{A}/../..'); sys.path[:0]=[f'{RZ}/motor',A]
import numpy as np; from elenco import *; import piloto
DUR=68.6; G,P,D=GUARITA,PORTEIRO,DUPLO
E=lambda a,b,x:(lambda q:q*q*(3-2*q))(np.clip((x-a)/(b-a),0,1))
ol=lambda q,x,y,**k:{**q,'olhar':[x,y],**k}
def enc(b,q): return b,encara(q,b['cam'])
CICLO=lambda a,n,r=6:(lambda u:a+int(u*r)%n)
MESA={**G,'cam':[.1,.1,9.4],'alvo':[.1,-.25,0],'fov':.80}
ROSTO={**G,'cam':[.1,-.22,6.6],'alvo':[.05,-.55,0],'fov':.66,'luz':[3.1,1.6,3.6],'luzcor':[8.2,4.1,1.6]}
FONE={**G,'cam':[.42,-.25,7.2],'alvo':[.34,-.62,0],'fov':.68,'luz':[-3.0,2.2,3.6]}
FONEP={**FONE,'cam':[.30,-.10,5.3],'alvo':[.24,-.42,0],'fov':.62,'luz':[-2.6,-.9,3.8],'luzcor':[7.5,3.7,1.4]}
TEL={**G,'cam':[1.35,-.35,1.1],'alvo':[2.03,-.5,-3],'fov':.62,'giro':.05,'luz':[.6,1.6,1.8],'luzcor':[3.4,1.8,.75]}
TEL2={**TEL,'cam':[2.5,-1.05,.2],'alvo':[2.06,-.42,-3],'fov':.66,'giro':-.10,'luz':[3.2,-1.4,.6],'luzcor':[3.6,1.7,.65]}
CX={**PORTAO,'adereco':3,'cam':[-.25,1.15,8.8],'alvo':[-.36,-.62,0],'fov':.86,'luz':[-.95,-.6,4.4],'luzcor':[7.5,3.5,1.3]}
CXP={**CX,'cam':[-.30,-.95,5.9],'alvo':[-.28,-1.62,0],'fov':.66,'luz':[-.8,-1.0,4.2],'luzcor':[5.6,2.6,.95]}
OLHA={**PORTAO,'adereco':0,'cam':[-.38,.55,5.2],'alvo':[-.45,.05,0],'fov':.72,'luz':[-.35,-2.2,4.4],'luzcor':[5.6,2.6,.95]}
FALA={**PORTAO,'adereco':0,'cam':[-.46,.10,3.95],'alvo':[-.50,-.02,0],'fov':.76,'luz':[.55,-2.1,4.3],'luzcor':[5.0,2.25,.8]}
MEIO=dict(cam=[0,-.3,8.2],alvo=[0,-.19,0],fov=.68)
S=lambda k,n:k/(n-1)
# nome: (início, fim, nº de desenhos, desenho(i)->(cena,personagem), qual(u), zoom inicial, zoom final, câmera de segurança?)
PL=[
 ('abre',0,4.0,26,piloto.cena,lambda u:min(25,int(u*26/4.0)),1.0,1.035,1),
 ('cola',4.25,6.3,14,lambda i:piloto.cena(26+i),lambda u:min(13,int(u*7)),1.01,1.05,1),
 ('guarita',6.3,9.45,8,lambda i:(G,{**(ol(P,.35,-.12) if i<4 else ol(P,-.45,-.28)),'yaw':.12-.14*(i>=4),'pitch':.05,'olho':[.112,.112,.112,.045,.0,.118,.118,.118][i]}),lambda u:int(u*6)%3 if u<1.45 else 3 if u<1.53 else 4 if u<1.66 else 5+int(u*6)%3,1.0,1.06,0),
 ('sindica',9.45,12.05,12,lambda i:({**G,'cena':3,'cam':[1.0,1.5,4.6],'alvo':[1.0,1.35,-3],'vulto':.62+.42*S(i,12),'luz':[-.6,1.2,4.5]},{'corpo':0}),lambda u:min(11,int(u*12/2.6)),1.0,1.03,0),
 ('semrosto',12.05,15.3,13,lambda i:({**PORTAO,'adereco':0,'luzcor':[0,0,0],'amb':[.0035,.0016,.0014],'contracor':[.9,.10,.03]},{**P,'olho':0.,'boca':0.,'sorriso':0.,'medo':0.,'roll':.30*E(.3,1,S(i,13))}),lambda u:min(12,int(u*4)),1.0,1.05,1),
 ('fonepar',15.3,19.4,6,lambda i:({**TEL,'vulto':float(i<3)},{'corpo':0}),lambda u:(0 if u%1.0<.5 else 3)+int(u*6)%3,1.0,1.06,0),
 ('porta',19.4,25.0,4,lambda i:({**G,'cena':4,'cam':[-.5,-.9,6.6],'alvo':[0,-.55,-3],'fov':.86,'luz':[-.9,3.6,1.2],'luzcor':[9,4.6,1.8]},{'corpo':0}),CICLO(0,4),1.0,1.10,0),
 ('morreu',25.0,28.4,6,lambda i:(ROSTO,ol(P,-.55,-.25,olho=.105,boca=.010)) if i<3 else enc(ROSTO,{**P,'olho':.135,'boca':.028}),lambda u:(0 if u<1.55 else 3)+int(u*6)%3,1.0,1.07,0),
 ('toca',28.4,32.6,6,lambda i:({**TEL2,'vulto':float(i<3)},{'corpo':0}),lambda u:(0 if u<1.15 or u%1.0<.5 else 3)+int(u*6)%3,1.0,1.05,0),
 ('atende',32.6,36.5,6,lambda i:(FONE,{**ol(P,-.30,-.10),'adereco':2,'yaw':-.08,'olho':[.11,.11,.11,.03,.128,.128][i],'boca':.016+.012*(i>3)}),lambda u:int(u*6)%3 if u<1.9 else 3 if u<2.02 else 4+int(u*6)%2,1.0,1.05,0),
 ('naoabre',36.5,39.3,12,lambda i:enc(FONEP,{**P,'adereco':2,'yaw':-.08,'olho':.110+.055*S(i,12),'iris':.38-.07*S(i,12),'boca':.012+.05*S(i,12)}),lambda u:min(11,int(u*6)) if u<2 else 9+int(u*6)%3,1.0,1.05,0),
 ('denovo',39.3,41.9,6,lambda i:({**MESA,'vulto':float(i<3)},{**ol(P,.75,-.05),'yaw':.42,'olho':.14,'boca':.03}),lambda u:(0 if u<1.05 or u%.8<.4 else 3)+int(u*6)%3,1.0,1.05,0),
 ('caixa',41.9,46.0,8,lambda i:(CX,{**ol(D,.05,-.5),'adereco':3,'roll':.26+.10*S(i,8),'pitch':.14,'sorriso':.74+.1*S(i,8)}),lambda u:min(7,int(u*3.2)) if u<2.3 else 5+int(u*6)%3,1.0,1.06,1),
 ('etiqueta',46.0,50.6,4,lambda i:(CXP,{**ol(D,.05,-.55),'adereco':3,'roll':.36,'pitch':.16,'sorriso':.95}),CICLO(0,4),1.0,1.10,1),
 ('olhou',50.6,52.7,9,lambda i:(OLHA,ol({**D,'roll':.42,'pitch':.10},.0,-.62,olho=.14)) if i<3 else enc(OLHA,{**D,'roll':.42+.05*min(i-3,3),'pitch':.10-.05*min(i-3,3),'olho':.15+.01*min(i-3,3),'iris':.24}),lambda u:int(u*6)%3 if u<1.17 else min(8,3+int((u-1.17)*12)) if u<1.58 else 6+int(u*6)%3,1.0,1.03,1),
 ('fala',52.7,57.5,10,lambda i:enc(FALA,{**D,'roll':.56,'pitch':-.05,'olho':.18,'iris':.19,'sorriso':.95-.16*(i//2)/4,'boca':[0,.010,.020,.032,.045][i//2]}),None,1.0,1.07,1),
 ('alarme',57.5,62.3,6,lambda i:({**MESA,'luz':[3.3,2.5,4.2],'luzcor':[2.6,1.25,.5]} if i<3 else {**MESA,'luz':[-3.4,2.9,3.6],'luzcor':[9.,.75,.22]},{**ol(P,-.25,.55),'yaw':-.12,'pitch':-.16,'olho':.15,'boca':.045}),CICLO(0,3),1.0,1.07,0),
 ('escolha',62.3,DUR,6,lambda i:enc({**G,**MEIO,'luz':[-3.2,1.8,3.6],'luzcor':[7.4,3.7,1.5]},{**P,'olho':.125}) if i<3 else enc({**RETRATO,**MEIO,'luz':[2.3,-1.9,3.6],'luzcor':[6.4,2.7,.9]},{**D,'roll':0.,'pescoco':0.}),CICLO(0,3),1.0,1.05,0),
]
CAPA=lambda:enc({**FALA,'cam':[-.46,.30,4.9],'alvo':[-.52,.42,0],'fov':.78},{**D,'roll':.58,'pitch':-.05,'olho':.18,'iris':.20})
