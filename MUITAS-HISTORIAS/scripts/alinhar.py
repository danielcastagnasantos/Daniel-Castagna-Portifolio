"""Alinha o whisper ao roteiro exato -> src/episodes/<EP>/palavras.json + envelope de boca (60fps). uso: alinhar.py EP01"""
import json,sys,re,difflib,unicodedata,numpy as np,soundfile as sf
EP=sys.argv[1]; N=f'episodes/{EP}/narracao'
nz=lambda s:re.sub(r'[^a-z0-9]','',unicodedata.normalize('NFD',s.lower()).encode('ascii','ignore').decode())
num={'15':'quinze','40':'quarenta','3':'tres','2':'dois','8':'oito','17':'dezessete','100':'cem','6':'seis'}
W=json.load(open(f'{N}/whisper.json')); rot=[l.split() for l in open(f'episodes/{EP}/roteiro/narracao.txt') if l.strip()]
A=[(t,li) for li,l in enumerate(rot) for t in l]; a=[nz(t) for t,_ in A]; b=[num.get(nz(w['t']),nz(w['t'])) for w in W]
T=[None]*len(A)
for op,i1,i2,j1,j2 in difflib.SequenceMatcher(None,a,b,autojunk=False).get_opcodes():
    if op=='equal':
        for k in range(i2-i1): T[i1+k]=(W[j1+k]['a'],W[j1+k]['b'])
    elif op=='replace':
        s,e=W[j1]['a'],W[j2-1]['b']; L=[len(x)+1 for x in a[i1:i2]]; c=np.cumsum([0]+L)/sum(L)
        for k in range(i2-i1): T[i1+k]=(s+(e-s)*c[k],s+(e-s)*c[k+1])
        print('subst',a[i1:i2],b[j1:j2])
    else: print(op,a[i1:i2],b[j1:j2])
for i in range(len(T)):
    if T[i] is None: p=T[i-1][1]; T[i]=(p-.08,p)
y,sr=sf.read(f'{N}/{EP}_Narracao_seca.wav')
h=sr//60; n=len(y)//h; r=np.array([np.sqrt((y[max(0,i*h-h//2):i*h+h*3//2]**2).mean()) for i in range(n)]); r=np.clip(r/np.percentile(r,96),0,1)**.8
# corrige início das frases com a energia real (whisper adianta o começo após pausas)
out=[]
for i,((s,e),(t,li)) in enumerate(zip(T,A)):
    if i==0 or A[i-1][1]!=li:
        f=int(s*60)
        while f<min(n-1,int((s+.45)*60)) and r[f]<.12: f+=1
        s=max(s,f/60)
    out.append(dict(t=t,l=li,a=round(s,3),b=round(max(e,s+.08),3)))
json.dump(out,open(f'src/episodes/{EP}/palavras.json','w'),ensure_ascii=False,indent=0)
json.dump([round(float(x),2) for x in r],open(f'src/episodes/{EP}/envelope.json','w'))
l=-1
for w in out:
    if w['l']!=l: l=w['l']; print(f"\n[{l}] ",end='')
    print(f"{w['a']:.2f}:{w['t']}",end=' ')
print('\nfim',len(y)/sr)
