"""Monta a narração do EP01: aperta/estica pausas, encaixa a fala do vilão, acelera de leve.
Gera EP01_Narracao_seca.wav (mono 48k) usada na mixagem."""
import json,subprocess,numpy as np,soundfile as sf,os
N='episodes/EP01/narracao'; SR=48000
def load(f,af=None):
    t='/tmp/_n.wav'; subprocess.run(['ffmpeg','-v','error','-y','-i',f]+(['-af',af] if af else [])+['-ac','1','-ar',str(SR),t],check=True); return sf.read(t)[0]
y=load(f'{N}/take1.mp3'); v=load(f'{N}/vilao1.mp3','rubberband=pitch=0.84')
h=480; r=np.array([np.sqrt((y[i:i+h*2]**2).mean()) for i in range(0,len(y)-h*2,h)]); db=20*np.log10(r+1e-9); q=db<-42
# trechos de fala = tudo que não é silêncio >= 0.16s
seg=[];i=0
while i<len(q):
    if q[i]:
        j=i
        while j<len(q) and q[j]: j+=1
        if (j-i)*h/SR>=0.16: seg.append((i*h/SR,j*h/SR))
        i=j
    else: i+=1
sil=seg
# pausa desejada após o instante (tempo no take original) -> duração
esp={2.9:.50,4.05:.62,5.4:.24,7.5:.34,10.3:.34,11.0:.45,11.9:.50,13.95:.50,18.3:.32,20.2:.30,21.95:.34,24.6:.62,34.95:.42,42.4:.62,44.8:.42,46.95:.48,48.0:.42,49.0:.38,50.3:.42,51.95:.42,55.4:.45,58.6:.18,59.5:.75,61.85:.60,64.75:.32,67.75:.85,70.7:.34,73.95:.55,75.5:.75,77.4:.45,79.9:1.35}
def alvo(a,b):
    m=(a+b)/2; k=[x for x in esp if abs(x-m)<.45]
    if k: return esp[min(k,key=lambda x:abs(x-m))]
    return min(b-a,.26)
out=[];p=0.0;vil=None;pad=.05
def push(a): out.append(a)
t=0
for a,b in sil+[(len(y)/SR,len(y)/SR)]:
    e=min(len(y)/SR,a+pad); s=y[int(p*SR):int(e*SR)].copy()
    if len(s)>960: s[:240]*=np.linspace(0,1,240); s[-480:]*=np.linspace(1,0,480)
    if a-p>0.02: push(s); t+=len(s)/SR
    if a>=len(y)/SR: break
    d=alvo(a,b)
    if not out: p=max(0,b-pad); continue
    if 58.2<(a+b)/2<59.05 and vil is None:   # depois de "perguntou:"
        push(np.zeros(int(.22*SR))); vil=sum(map(len,out))/SR
        vv=v/np.abs(v).max()*np.abs(y).max(); push(vv); push(np.zeros(int(.34*SR)))
    else: push(np.zeros(max(0,int((d-2*pad)*SR))))
    p=max(0,b-pad)
o=np.concatenate(out); sf.write(f'{N}/_bruta.wav',o,SR)
VEL=1.10
subprocess.run(['ffmpeg','-v','error','-y','-i',f'{N}/_bruta.wav','-af',f'rubberband=tempo={VEL}:formant=preserved,highpass=f=75,acompressor=threshold=-20dB:ratio=3:attack=6:release=120:makeup=3,equalizer=f=3200:t=q:w=1.2:g=2,loudnorm=I=-15:TP=-1.5:LRA=9','-ac','1','-ar',str(SR),f'{N}/EP01_Narracao_seca.wav'],check=True)
os.remove(f'{N}/_bruta.wav'); print('dur',len(o)/SR/VEL,'vilão em',vil/VEL, len(sil),'pausas')
