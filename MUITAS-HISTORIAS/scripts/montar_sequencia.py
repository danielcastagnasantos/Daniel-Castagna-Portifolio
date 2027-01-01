"""Monta uma narração com várias vozes a partir de narracao/montagem.json ("sequencia") e já escreve palavras.json + envelope.json.
Cada item: {t: texto da linha, f: arquivo, v: velocidade, p: pausa depois (s), g: ganho dB, af: filtro ffmpeg, junta: continua a linha anterior, graves: camada grave (dB), bat: começa na batida (com "batida": [período, fase])}.
O trecho é localizado pelas palavras em tempos_originais.json, aparado pela energia e sobreposto (caudas de eco não atrasam a fala seguinte).
uso: montar_sequencia.py EP03"""
import json,os,re,subprocess,sys,tempfile,unicodedata,numpy as np,soundfile as sf,pyloudnorm as pyln
EP=sys.argv[1]; N=f'episodes/{EP}/narracao'; R=48000; C=json.load(open(f'{N}/montagem.json')); W0=json.load(open(f'{N}/tempos_originais.json')); D=tempfile.mkdtemp()
NUM={'5':'cinco','10':'dez','15':'quinze'}; EXP={'74':'setentaequatro','2022':'doismilevinteedois'}
nz=lambda s:re.sub(r'[^a-z0-9]','',unicodedata.normalize('NFD',s.lower()).encode('ascii','ignore').decode())
def norm(s): s=nz(s); return NUM.get(s,s)
def ff(y,af):
    sf.write(f'{D}/a.wav',y,R); subprocess.run(['ffmpeg','-v','error','-y','-i',f'{D}/a.wav','-af',af,'-ac','1','-ar',str(R),f'{D}/b.wav'],check=True); return sf.read(f'{D}/b.wav')[0]
raw={}
def fonte(f):
    if f not in raw:
        subprocess.run(['ffmpeg','-v','error','-y','-i',f'{N}/{f}.mp3','-ac','1','-ar',str(R),f'{D}/r.wav'],check=True); raw[f]=sf.read(f'{D}/r.wav')[0]
    return raw[f]
pos={}
def acha(f,toks):
    """índices em W0[f] que casam com os tokens (a partir do último uso)"""
    ws=W0[f]; alvo=''.join(EXP.get(norm(t),norm(t)) for t in toks); n=len(ws)
    for i in list(range(pos.get(f,0),n))+list(range(0,pos.get(f,0))):
        s=''; 
        for j in range(i,n):
            s+=EXP.get(norm(ws[j][0]),norm(ws[j][0]))
            if s==alvo: pos[f]=j+1; return i,j
            if len(s)>len(alvo)+8: break
    raise SystemExit(f'não achei {toks} em {f}')
BAT=C.get('batida')  # [período, fase]: item com "bat": 1 (ou .5) começa na batida da música mais próxima
def batida(T,m): q=BAT[0]*m; k=-(-(T-.08-BAT[1])//q); return BAT[1]+k*q
# corte 'silencio' (usar em todo episódio novo): a fronteira entre duas falas é o silêncio real entre elas, não a hora escrita na transcrição,
# que erra até 0,3 s e deixava o começo da fala seguinte grudado no fim desta
SIL=C.get('corte')=='silencio'; env={}
def nivel(f):
    if f not in env: y=fonte(f); c=np.cumsum(np.r_[0,y**2]); k=np.arange(0,len(y)-480,120); env[f]=10*np.log10((c[k+480]-c[k])/480+1e-12); env[f]-=np.percentile(env[f],98)
    return env[f]
def fronteira(f,i):
    """fim audível da palavra i-1 e começo audível da palavra i, em segundos"""
    ws=W0[f]; d=nivel(f); t=lambda k:k*120/R; n=len(d)
    if i==0: k=np.where(d>-45)[0][0]; return 0,t(k)
    if i==len(ws): k=np.where(d>-45)[0][-1]; return t(k)+.01,len(fonte(f))/R
    a=int(max(ws[i-1][1]+.05,ws[i-1][2]-.4)*R/120); b=int(min(ws[i][2]-.03,ws[i][1]+.06)*R/120); q=d[a:b]<-40; m=(0,0); k=0
    while k<len(q):
        e=k
        while e<len(q) and q[e]: e+=1
        if e-k>m[1]-m[0]: m=(k,e)
        k=max(e,k+1)
    if m[1]-m[0]<6: k=int(np.argmin(d[a:b])); m=(k,k+1); print(f'  AVISO: sem silêncio antes de "{ws[i][0]}" em {f}, {t(a+k):.2f} s ({d[a+k]:.0f} dB)')
    return t(a+m[0])+.01,t(a+m[1])
REF=None; T=C.get('inicio',0.0); clips=[]; pal=[]; li=-1
for c in C['sequencia']:
    toks=c['t'].split(); 
    if not c.get('junta'): li+=1
    if 'em' in c: T=c['em']
    if BAT and c.get('bat'): T=max(0,batida(T,c['bat']))
    y=fonte(c['f']); ws=W0[c['f']]; i,j=acha(c['f'],[t for t in toks])
    a0=max(ws[i][1]-.18,ws[i-1][2]-.02 if i else 0); b0=min(ws[j][2]+.45,ws[j+1][1]-.02 if j+1<len(ws) else 1e9,len(y)/R)
    if SIL: z,e=fronteira(c['f'],i); a0=max((z+e)/2,e-.05); z,e=fronteira(c['f'],j+1); b0=min((z+e)/2,z+.12)
    if 'de' in c: a0=c['de']
    if 'ate' in c: b0=c['ate']
    s=y[int(a0*R):int(b0*R)].copy(); h=240; r=np.array([np.sqrt((s[k:k+h*2]**2).mean()) for k in range(0,len(s)-h*2,h)]); on=np.where(r>r.max()*.035)[0]
    k0=max(0,on[0]*h-int(.03*R)); k1=min(len(s),on[-1]*h+int(.07*R))
    if SIL: k0,k1=0,len(s)
    s=s[k0:k1]
    # silêncios internos: no máximo c['si'] (padrão .13 s)
    r=np.array([np.sqrt((s[k:k+h*2]**2).mean()) for k in range(0,len(s)-h*2,h)]); q=r<r.max()*(.008 if SIL else .03); mx=int(c.get('si',.13)*R); keep=np.ones(len(s),bool); k=0
    while k<len(q):
        if q[k]:
            e=k
            while e<len(q) and q[e]: e+=1
            if (e-k)*h>mx+960: keep[k*h+mx//2:e*h-mx//2]=False
            k=e
        else: k+=1
    cum=np.concatenate([[0],np.cumsum(keep)]); em=np.where(np.diff(cum)[1:]>np.diff(cum)[:-1])[0] if SIL else []
    for k in em: # emenda macia onde um silêncio foi encurtado
        k+=1; u=min(240,k); ini=max(0,k-1)
        while ini>0 and not keep[ini]: ini-=1
        g=min(240,ini+1,len(s)-k); s[ini+1-g:ini+1]*=np.linspace(1,0,g); s[k:k+g]*=np.linspace(0,1,g)
    s=s[keep]; m=min(240,len(s)); s[:m]*=np.linspace(0,1,m); s[-960:]*=np.linspace(1,0,960)
    v=c.get('v',C['vel'])
    if 'cabe' in c: v=max(c.get('vmin',1.0),min(v,len(s)/R/c['cabe'])) # tempo disponível: só acelera o necessário
    L=len(s)/v
    s=ff(s,f"rubberband=tempo={v}:formant=preserved"+(f":pitch={c['pitch']}" if 'pitch' in c else ''))[:int(L)+480]
    lu=20*np.log10(np.sqrt((s**2).mean())+1e-9); s*=10**((-20+(lu+20)*.35-lu+c.get('g',0))/20) if False else 10**((-(lu+20)*.7+c.get('g',0))/20)
    if 'graves' in c: g=ff(s,'rubberband=pitch=0.55'); n=min(len(g),len(s)); s[:n]+=g[:n]*10**(c['graves']/20)
    if 'af' in c: s=ff(np.pad(s,(0,int(1.4*R))),c['af'])
    clips.append((T,s))
    # tempos das palavras
    G=[(EXP.get(norm(w[0]),norm(w[0])),w[1],w[2]) for w in ws[i:j+1]]; tot=sum(len(g[0]) for g in G); mapa=[];x=0
    for g,a,b in G: mapa.append((x/tot,a,x and 0)); x+=len(g)
    xs=[0];ts=[G[0][1]];x=0
    for q,(g,a,b) in enumerate(G):
        x+=len(g); xs+= [x/tot-1e-6]; ts+=[b]
        if q+1<len(G): xs+=[x/tot]; ts+=[G[q+1][1]]
    A=[len(EXP.get(norm(t),norm(t))) or 1 for t in toks]; cu=np.cumsum([0]+A)/sum(A); f0=a0+k0/R
    tm=lambda t: T+min(max(0,cum[int(min(max(0,(t-f0)*R),len(cum)-1))]/R/v),L/R)
    for q,t in enumerate(toks):
        a,b=tm(np.interp(cu[q],xs,ts)),tm(np.interp(cu[q+1]-2e-6,xs,ts)); 
        if q==0 : a=T+.02
        if q==len(toks)-1: b=T+L/R-.05
        pal.append(dict(t=t,l=li,a=round(a,3),b=round(max(b,a+.07),3)))
    print(f"[{li}] v{v:.2f} {T:6.2f}–{T+L/R:6.2f} {c['t']}")
    T+=L/R+c.get('p',.25)
fim=T; o=np.zeros(int((fim+C.get('fim',0))*R))
def poe(t,s): i=int(t*R); n=min(len(s),len(o)-i); o[i:i+n]+=s[:n]
for t,s in clips: poe(t,s)
base=np.sqrt(np.mean(np.concatenate([s for _,s in clips])**2))
# coros: vozes empilhadas no mesmo ponto de uma linha
for q in C.get('coros',[]):
    ini=[p for p in pal if p['l']==q['linha']][0]['a']
    for f,a,b,pi,dt,g in q['vozes']:
        s=fonte(f)[int(a*R):int(b*R)].copy(); s=ff(s,f'rubberband=tempo={(b-a)/q["dur"]:.4f}:pitch={pi},aecho=0.8:0.6:55|120:0.25|0.18'); s*=10**(g/20)*base/np.sqrt((s**2).mean()); s[:480]*=np.linspace(0,1,480); s[-1200:]*=np.linspace(1,0,1200); poe(ini+dt,s)
sf.write(f'{D}/m.wav',o,R)
subprocess.run(['ffmpeg','-v','error','-y','-i',f'{D}/m.wav','-af','highpass=f=75,acompressor=threshold=-20dB:ratio=3:attack=6:release=120:makeup=3,equalizer=f=3200:t=q:w=1.2:g=2,loudnorm=I=-15:TP=-1.5:LRA=9','-ac','1','-ar',str(R),f'{N}/{EP}_Narracao_seca.wav'],check=True)
for p,q in zip(pal,pal[1:]): p['b']=min(p['b'],max(q['a'],p['a']+.05))
if C.get('falas'):  # falas separadas: uma por arquivo, já com o tratamento de cada personagem
    F=f'{N}/falas'; os.makedirs(F,exist_ok=True)
    for q,((t,s),c) in enumerate(zip(clips,C['sequencia'])):
        ff_=s*.89/max(np.abs(s).max(),1e-9); e=np.where(np.abs(ff_)>.004)[0]; sf.write(f'{D}/f.wav',ff_[:e[-1]+2400],R)
        subprocess.run(['ffmpeg','-v','error','-y','-i',f'{D}/f.wav','-b:a','192k',f"{F}/{q+1:02d}_{c['f']}_{t:05.2f}s.mp3"],check=True)
json.dump(pal,open(f'src/episodes/{EP}/palavras.json','w'),ensure_ascii=False,indent=0)
y,_=sf.read(f'{N}/{EP}_Narracao_seca.wav'); h=R//60; n=len(y)//h; r=np.array([np.sqrt((y[max(0,i*h-h//2):i*h+h*3//2]**2).mean()) for i in range(n)]); r=np.clip(r/np.percentile(r,96),0,1)**.8
json.dump([round(float(x),2) for x in r],open(f'src/episodes/{EP}/envelope.json','w'))
rot=[]; 
for p in pal:
    while len(rot)<=p['l']: rot.append([])
    rot[p['l']].append(p['t'])
open(f'episodes/{EP}/roteiro/narracao.txt','w').write('\n'.join(' '.join(x) for x in rot)+'\n')
print('fim da narração',round(fim,2),'| pausas somam',round(sum(c.get('p',.25) for c in C['sequencia']),1))
