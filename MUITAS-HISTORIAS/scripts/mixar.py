"""Mixagem final: narração na frente, trilha que cede espaço, efeitos no quadro exato, silêncios.
uso: python3 scripts/mixar.py [EP01]"""
import json, sys, numpy as np, soundfile as sf, librosa, pyloudnorm as pyln
from scipy.signal import butter, sosfiltfilt, sosfilt
EP=sys.argv[1] if len(sys.argv)>1 else 'EP01'; R=48000
C=json.load(open(f'episodes/{EP}/som.json')); DUR=C.get('duracao',82.75); CORTE=C.get('corte',82.05); N=int(DUR*R)
db=lambda x: 10**(x/20)
def filt(x,f,b): return sosfiltfilt(butter(2,f,b,fs=R,output='sos'),x,axis=0)
nar,_=sf.read(f'episodes/{EP}/narracao/{EP}_Narracao_seca.wav'); v=np.zeros(N); v[:min(N,len(nar))]=nar[:N]
v*=db(-15.2-pyln.Meter(R).integrated_loudness(v))
# --- efeitos na voz: ['eco',a,b,atraso,repetições,ganho] · ['grave',a,b,semitons,ganho]; a voz original fica inteira por cima
for tipo,a,b,x,y,*z in C.get('voz_fx',[]):
    i,j=int(a*R),int(b*R); u=v[i:j].copy(); f=int(.012*R); u[:f]*=np.linspace(0,1,f); u[-f:]*=np.linspace(1,0,f)
    if tipo=='eco':
        for k in range(1,int(y)+1):
            u=filt(filt(u,2600/k**.5,'low'),260,'high'); o=i+int(k*x*R); n=min(len(u),N-o); v[o:o+n]+=u[:n]*z[0]**k*1.35
    elif tipo=='grave': g=librosa.effects.pitch_shift(u,sr=R,n_steps=x); v[i:j]+=np.tanh(g*3)/3*y
# --- trilha: versão normal e sombria (3 semitons abaixo e filtrada)
def trilha(M):
    m,_=librosa.load(f"assets/audio/musica/{M['arquivo']}.mp3",sr=R,mono=False); m=m.T
    m=np.pad(m,((int(M.get('inicio',0)*R),0),(0,0)))
    m=np.pad(m,((0,max(0,N-len(m))),(0,0)))[:N]; m/=np.abs(m).max()
    K=np.array(M['curva'],float); t=np.arange(N)/R; g=np.interp(t,K[:,0],K[:,1]); s=np.interp(t,K[:,0],K[:,2])[:,None]
    esc=0
    if K[:,2].any(): esc=np.stack([librosa.effects.pitch_shift(m[:,c],sr=R,n_steps=-3) for c in (0,1)],1)[:N]; esc=filt(esc,1500,'low')*1.5
    w=int(.02*R); g=np.convolve(g,np.ones(w)/w,'same')
    return (m*np.cos(s*np.pi/2)+esc*np.sin(s*np.pi/2))*g[:,None]*M['volume']/.17
ASS=C.get('assinatura') # montada antes por scripts/assinatura.py
Ms=C.get('musicas') or ([C['musica']] if 'musica' in C else []); partes=[trilha(M) for M in Ms]
# faixas diferentes entram com o mesmo volume percebido
if len(partes)>1: partes=[p*db(-23-pyln.Meter(R).integrated_loudness(p)) for p in partes]
if ASS: mus=filt(sf.read(f'assets/audio/{EP}_mix_assinatura.wav')[0][:N],60,'high')
else:
    mus=sum(partes)
    mus=filt(mus,170,'high')
    mus*=db(-23.5-pyln.Meter(R).integrated_loudness(mus))
# --- efeitos: alinhados pelo pico
fx=np.zeros((N,2)); cache={}; ant=[]
for i,(n,tp,vol,*r) in enumerate(C['efeitos']):
    vel=r[0] if r else 1; dmax=r[1] if len(r)>1 else None
    if n not in cache:
        a,sr=sf.read(f'assets/audio/sfx/{n}.wav'); a=a if a.ndim==2 else np.stack([a,a],1); assert sr==R,n; cache[n]=a
    a=cache[n]
    if vel!=1: L=int(len(a)/vel); p=np.linspace(0,len(a)-1,L); a=np.stack([np.interp(p,np.arange(len(a)),a[:,c]) for c in (0,1)],1)
    pk=int(np.argmax(np.convolve(np.abs(a).sum(1),np.ones(240)/240,'same'))) if n not in ('panico','cidade','noite_sala','grilo','coleira','trovao','risada','coracao','churrasc','patinhas','festa','piscina','ar_hum','terror','digitando','toque','banquete','helicoptero','viaturas') else 0
    if dmax: # corta mantendo o pico
        ini=max(0,pk-int(dmax*R*.85)); a=a[ini:ini+int(dmax*R)].copy(); pk-=ini; f=min(len(a)//4,int(.25*R)); a[:min(f,2400)]*=np.linspace(0,1,min(f,2400))[:,None]; a[-f:]*=np.linspace(1,0,f)[:,None]
    j=int(tp*R)-pk; k0=max(0,-j); k1=min(len(a),N-j)
    if k1>k0: fx[j+k0:j+k1]+=a[k0:k1]*vol
    ant.append((n,tp))
fx=filt(fx,45,'high')
# --- falas fora da narração (gritos fora de quadro)
extra=np.zeros(N)
for arq,ini,g in C.get('vozes',[]):
    a,_=librosa.load(arq,sr=R); j=int(ini*R); n=min(len(a),N-j); a=a[:n]*db(-15.2+g-pyln.Meter(R).integrated_loudness(a)); extra[j:j+n]+=a+.22*np.pad(a,(int(.09*R),0))[:n]
v=v+extra
# --- voz abre espaço
env=np.abs(sosfilt(butter(1,9,'low',fs=R,output='sos'),np.abs(v))); env=np.clip(env/np.percentile(env[env>1e-3],70),0,1)[:,None]
if ASS: # música cantada: abaixa mais, começa antes da fala e volta devagar
    from scipy.ndimage import maximum_filter1d as mx, uniform_filter1d as un
    mus*=1-ASS.get('duck',.6)*un(mx(env[:,0],int(.3*R)),int(.16*R))[:,None]
else: mus*=1-.42*env
fx*=1-.36*env
# reverberação mínima para efeitos não ficarem colados
rng=np.random.default_rng(1); 
def fechar(mix):
    corte=int(CORTE*R); mix[corte:]*=np.linspace(1,0,N-corte)[:,None]**2
    mix=mix*db(-14-pyln.Meter(R).integrated_loudness(mix))
    # limitador com antecipação
    teto=db(-1.6); p=np.abs(mix).max(1); la=int(.004*R)
    from scipy.ndimage import maximum_filter1d, uniform_filter1d
    q=np.minimum(1,teto/np.maximum(maximum_filter1d(p,2*la+1),1e-9)); q=uniform_filter1d(-maximum_filter1d(-q,la),la); q=np.minimum(q,uniform_filter1d(q,int(.03*R)))
    out=mix*q[:,None]; return np.clip(out,-teto,teto)
voz=np.stack([v,v],1)
sf.write(f'assets/audio/{EP}_mix.wav',fechar(voz+mus+fx),R,subtype='PCM_24')
sf.write(f'assets/audio/{EP}_mix_sem_musica.wav',fechar(voz+fx),R,subtype='PCM_24')
ME=pyln.Meter(R); on=env[:,0]>.5
rms=lambda x: 20*np.log10(np.sqrt((x[on]**2).mean())+1e-9)
print(f'narração {rms(voz):.1f} dB | trilha {rms(mus):.1f} | efeitos {rms(fx):.1f} (durante a fala)')
