"""Monta a narração de um episódio a partir de narracao/montagem.json: pausas cômicas, falas encaixadas e leve aceleração.
uso: montar.py EP02 -> episodes/EP02/narracao/EP02_Narracao_seca.wav"""
import json,os,subprocess,sys,numpy as np,soundfile as sf
EP=sys.argv[1]; N=f'episodes/{EP}/narracao'; R=48000; C=json.load(open(f'{N}/montagem.json')); V=C['vel']
def load(f,af=None):
    t='/tmp/_n.wav'; subprocess.run(['ffmpeg','-v','error','-y','-i',f]+(['-af',af] if af else [])+['-ac','1','-ar',str(R),t],check=True); return sf.read(t)[0]
y=load(f"{N}/{C['take']}"); PK=np.abs(y).max(); h=480
r=np.array([np.sqrt((y[i:i+2*h]**2).mean()) for i in range(0,len(y)-2*h,h)]); q=20*np.log10(r+1e-9)<-45
cortes=[(a,b,d) for a,b,d in C['pausas']]; i=0
while i<len(q):           # pausas não listadas: no máximo 0.2 s
    if q[i]:
        j=i
        while j<len(q) and q[j]: j+=1
        a,b=i*h/R,j*h/R
        if b-a>.24 and not any(p<b and f>a for p,f,_ in cortes): cortes.append((a,b,.2))
        i=j
    else: i+=1
cortes.sort(); out=[]; p=0.0; pad=.045; T=0; marcas=[]
def poe(s): out.append(s)
def fala(a,b):
    s=y[int(max(0,a)*R):int(b*R)].copy(); n=min(240,len(s)//2); s[:n]*=np.linspace(0,1,n); m=min(720,len(s)//2); s[-m:]*=np.linspace(1,0,m); poe(s)
inv=1/V
proc=lambda s: s
# a fala é acelerada em blocos; as pausas ficam no tempo real
def acelera(s):
    sf.write('/tmp/_a.wav',s,R); subprocess.run(['ffmpeg','-v','error','-y','-i','/tmp/_a.wav','-af',f'rubberband=tempo={V}:formant=preserved','/tmp/_b.wav'],check=True); return sf.read('/tmp/_b.wav')[0]
enc={e['em']:e for e in C['encaixes']}
for a,b,d in cortes+[(len(y)/R-.2,0,C['fim'])]:
    s=y[int(max(0,p-pad)*R):int((a+pad)*R)].copy()
    if len(s)>2000: s=acelera(s); s[:240]*=np.linspace(0,1,240); s[-900:]*=np.linspace(1,0,900); poe(s)
    if a in enc:
        e=enc[a]; v=load(f"{N}/{e['arq']}",e.get('af')); v=v/np.abs(v).max()*PK*e['ganho']; poe(np.zeros(int(e['antes']*R)))
        marcas.append((e['arq'],round(sum(map(len,out))/R,2),round(len(v)/R,2))); poe(v); poe(np.zeros(int(e['depois']*R)))
    else: poe(np.zeros(max(0,int((d-2*pad*inv)*R))))
    p=b
o=np.concatenate(out); sf.write(f'{N}/_bruta.wav',o,R)
subprocess.run(['ffmpeg','-v','error','-y','-i',f'{N}/_bruta.wav','-af','highpass=f=75,acompressor=threshold=-20dB:ratio=3:attack=6:release=120:makeup=3,equalizer=f=3200:t=q:w=1.2:g=2,loudnorm=I=-15:TP=-1.5:LRA=9','-ac','1','-ar',str(R),f'{N}/{EP}_Narracao_seca.wav'],check=True)
os.remove(f'{N}/_bruta.wav'); print('duração',round(len(o)/R,2),'| encaixes',marcas)
