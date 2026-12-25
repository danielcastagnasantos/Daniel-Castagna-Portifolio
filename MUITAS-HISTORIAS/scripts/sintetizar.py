"""Efeitos curtos sintetizados do zero (originais, sem licença de terceiros)."""
import numpy as np, soundfile as sf
from scipy.signal import butter, sosfilt
R=48000; rg=np.random.default_rng(7); O='assets/audio/sfx/'
t=lambda d: np.arange(int(R*d))/R
def filt(x,a,b=None): return sosfilt(butter(2,[a,b] if b else a,'band' if b else 'low',fs=R,output='sos'),x)
def salva(n,x,dly=.004):
    x=x/np.abs(x).max()*.89; n2=int(.004*R); x[:n2]*=np.linspace(0,1,n2); x[-600:]*=np.linspace(1,0,600)
    e=np.concatenate([np.zeros(int(dly*R)),x]); sf.write(O+n+'.wav',np.stack([np.concatenate([x,np.zeros(int(dly*R))]),e],1)*.95,R)
fase=lambda f: 2*np.pi*np.cumsum(f)/R
T=t(.13); salva('pop',np.sin(fase(320+900*np.exp(-T*38)))*np.exp(-T*34)+.15*rg.normal(size=len(T))*np.exp(-T*300))
T=t(.09); salva('blink',np.sin(fase(1500+1700*T/.09))*np.exp(-T*48))
T=t(.42); salva('baque',np.sin(fase(52+130*np.exp(-T*34)))*np.exp(-T*11)+.5*filt(rg.normal(size=len(T)),900)*np.exp(-T*34))
T=t(.45); n=filt(rg.normal(size=len(T)),500,5200); salva('poof',n*np.minimum(1,T/.012)*np.exp(-T*11)+.5*np.sin(fase(260-300*T))*np.exp(-T*18))
T=t(1.3); s=sum(np.sin(2*np.pi*f*T)*np.exp(-np.maximum(0,T-i*.055)*6)*(T>i*.055) for i,f in enumerate([1318,1760,2093,2637,3520,4186])); salva('brilho',s)
T=t(.55); salva('boing',np.sin(fase(150+120*np.sin(2*np.pi*13*T)*np.exp(-T*5)+260*np.exp(-T*9)))*np.exp(-T*6))
T=t(.62); salva('freada',(np.sin(fase(1150-520*T/.62+60*np.sin(2*np.pi*31*T)))+.4*filt(rg.normal(size=len(T)),900,3000))*np.exp(-((T-.18)/.2)**2))
T=t(1.0); salva('mente',np.sin(fase(620+70*np.sin(2*np.pi*6.5*T)))*np.sin(np.pi*T/1.0)*(.6+.4*np.sin(2*np.pi*6.5*T)))
T=t(.5); salva('tempo_volta',np.sin(fase(180+1100*(T/.5)**2))*np.sin(np.pi*T/.5)**.7)
x=np.zeros(int(.3*R)); 
for a,g in ((0,1),(.055,.7),(.1,.45)):
    q=t(.05); i=int(a*R); x[i:i+len(q)]+=g*filt(rg.normal(size=len(q)),700,4200)*np.exp(-q*85)
salva('mordida',x)
T=t(.24); salva('papel',filt(rg.normal(size=len(T)),1800,8500)*np.sin(np.pi*(T/.24)**.6)*(1+.6*np.sin(2*np.pi*46*T)))
x=np.zeros(int(1.25*R))
for i,(f,d) in enumerate(((233,.24),(220,.24),(207.6,.24),(196,.5))):
    q=t(d); y=sum(np.sin(fase(np.full(len(q),f*k)*(1+(.016*np.sin(2*np.pi*6*q) if i==3 else 0))))/k**1.1 for k in range(1,9)); j=int(i*.25*R); y=y*np.minimum(1,q/.03)*np.minimum(1,(d-q)/.05); x[j:j+len(y)]+=filt(y,1700)
salva('trombone',x)
x=np.zeros(int(.62*R))
for k in range(3):
    q=t(.13); y=np.sin(2*np.pi*4300*q)*(.5+.5*np.sin(2*np.pi*62*q))*np.sin(np.pi*q/.13); j=int(k*.17*R); x[j:j+len(y)]+=y
salva('grilo',x)
x=np.zeros(int(.62*R))
for a,d in ((0,.17),(.23,.34)):
    q=t(d); y=sum(np.sign(np.sin(2*np.pi*f*q))*.5+np.sin(2*np.pi*f*q) for f in (392,494)); y=filt(y,2600)*np.minimum(1,q/.01)*np.minimum(1,(d-q)/.03); j=int(a*R); x[j:j+len(y)]+=y
salva('buzina',x)
T=t(.16); salva('pedra',(filt(rg.normal(size=len(T)),500,2600)+.7*np.sin(2*np.pi*410*T))*np.exp(-T*40))
T=t(2.2); salva('trovao',filt(filt(rg.normal(size=len(T)),170),170)*np.minimum(1,T/.02)*np.exp(-T*1.9)*(1+.5*np.sin(2*np.pi*5*T+np.sin(T*9))))
T=t(.9); salva('subida',(np.sin(fase(170+430*(T/.9)**1.5+9*np.sin(2*np.pi*8*T))))*np.sin(np.pi*T/.9))
T=t(.5); salva('descida',np.sin(fase(1150-850*(T/.5)**.8))*np.minimum(1,T/.03)*np.minimum(1,(.5-T)/.08))
T=t(.5); salva('risco',filt(rg.normal(size=len(T)),2200,7000)*np.sin(np.pi*T/.5)*(.6+.4*np.sin(2*np.pi*9*T)))
T=t(1.1); salva('onda',(np.sin(fase(430-300*T/1.1))+.5*np.sin(fase(645-450*T/1.1)))*np.minimum(1,T/.02)*np.exp(-T*4.2)+.25*filt(rg.normal(size=len(T)),900)*np.exp(-T*7))
x=np.zeros(int(.5*R))
for i in range(7):
    q=t(.2); f=[2100,2600,3300,2900,3900,4400,3600][i]; j=int(i*.035*R); x[j:j+len(q)]+=np.sin(2*np.pi*f*q)*np.exp(-q*34)
salva('gelo',x)
T=t(.3); salva('carimbo',np.sin(fase(70+110*np.exp(-T*45)))*np.exp(-T*17)+.8*filt(rg.normal(size=len(T)),2600)*np.exp(-T*70))
T=t(.035); salva('tique',np.sin(2*np.pi*2400*T)*np.exp(-T*150))
x=np.zeros(int(1.0*R))
for a,f in ((0,1568),(.09,2093)):
    q=t(.85); j=int(a*R); y=(np.sin(2*np.pi*f*q)+.5*np.sin(2*np.pi*f*2.01*q)+.3*np.sin(2*np.pi*f*3.02*q))*np.exp(-q*6); x[j:j+len(y)]+=y
salva('caixa',x)
