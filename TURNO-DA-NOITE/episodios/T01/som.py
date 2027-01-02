"""Som do T01: falas cortadas no silêncio, ambiente e efeitos sintetizados, áudio-assinatura lento só no final."""
import subprocess,numpy as np
from scipy.signal import butter,sosfilt,sosfiltfilt; from scipy.io import wavfile
from episodio import FALAS,TOQUES,QUEDA,T,A,RZ,DUR,pulso
sr=48000; N=int(DUR*sr); t=np.arange(N)/sr; R=np.random.default_rng(11)
ler=lambda f,*a:np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f,*a,'-ac','1','-ar',str(sr),'-f','f32le','-'],capture_output=True,check=True).stdout,np.float32).copy()
bp=lambda x,a,b,o=2:sosfilt(butter(o,[a,b],'bandpass',fs=sr,output='sos'),x); lp=lambda x,a:sosfilt(butter(2,a,'low',fs=sr,output='sos'),x); hp=lambda x,a:sosfilt(butter(2,a,'high',fs=sr,output='sos'),x); ru=lambda n=N:R.standard_normal(n)
def rampa(*p): a=np.array(p,float); return np.interp(t,a[:,0],a[:,1])
def eco(x,tam=.5,g=.2,cor=2600): k=int(tam*sr); h=lp(R.standard_normal(k)*np.exp(-np.arange(k)/sr*6.9/tam),cor); h/=np.sqrt((h**2).sum()); return np.convolve(x,h)[:len(x)]*g if len(x)<sr*3 else fft(x,h)[:len(x)]*g
def fft(a,b): n=len(a)+len(b); return np.fft.irfft(np.fft.rfft(a,n)*np.fft.rfft(b,n),n)
def bota(y,x,i,g=1.): a=int(i*sr); b=min(len(y),a+len(x)); y[a:b]+=x[:b-a]*g
def faz():
    fo={'n':ler(f'{A}/voz/narrador.mp3'),'d':ler(f'{A}/voz/duplo.mp3')}; voz=np.zeros(N); tel=np.zeros(N); dup=np.zeros(N)
    lento=ler(f'{A}/voz/duplo.mp3','-af','rubberband=tempo=0.92'); k92=1/.92
    for q,a,b,i in FALAS:
        src=fo['n'] if q=='n' else lento; kk=1 if q=='n' else k92; x=src[int(a*kk*sr):int(b*kk*sr)].copy(); m=int(.012*sr); x[:m]*=np.linspace(0,1,m); x[-m*2:]*=np.linspace(1,0,m*2); rms=np.sqrt((x[np.abs(x)>.01]**2).mean()); alvo={'n':.115,'t':.125,'d':.135}[q]; x*=min(alvo/rms,6.) if q!='n' else np.clip((.085 if i in(25.60,62.80) else .11)/rms,.6,7)   # sussurro um pouco abaixo, mas nunca perdido
        bota({'n':voz,'t':tel,'d':dup}[q],x,i)
    v=hp(voz,75); g=.115/np.sqrt((v[np.abs(v)>.01]**2).mean()); v*=g
    e=np.sqrt(lp(v**2,9).clip(1e-9)); v*=(np.maximum(e,.03)/.11)**-.30*(e>1e-4)+1*(e<=1e-4)                  # compressão leve: o sussurro não some
    tl=bp(np.tanh(tel*2.2)*.6,330,3300,3)*1.5+.0; dd=(hp(dup,60)+.55*lp(hp(dup,60),240))*1.0; dd=dd+bp(np.tanh(dup*3)*.4,500,3600)*.25   # perto demais do microfone
    en=np.sqrt(lp(dup**2,12).clip(0)); en=en[::sr//100]; np.save(f'{T}/env.npy',np.clip(en/np.percentile(en[en>.01],92),0,1))
    falas=v+eco(v,.28,.10)+tl+eco(tl,.2,.10)+dd+eco(dd,.9,.13,1800)
    # ambientes: câmera do portão (chiado, rua) x guarita (zumbido, relógio)
    cam=np.zeros(N); 
    for a,b in ((0,3.86),(4.3,6.3),(12.05,15.3),(41.9,57.38)): cam+=np.clip((t-a)/.02,0,1)*np.clip((b-t)/.02,0,1)
    gu=np.zeros(N)
    for a,b in ((6.3,12.05),(15.3,25.05),(25.9,36.5),(36.5,41.9),(57.9,DUR)): gu+=np.clip((t-a)/.05,0,1)*np.clip((b-t)/.05,0,1)
    zum=np.sin(2*np.pi*60*t)+.6*np.sin(2*np.pi*120*t+.4)+.3*np.sin(2*np.pi*180*t); amb=cam*(zum*.014+bp(ru(),2600,7000)*.008+bp(ru(),90,420)*.030*(1+.5*np.sin(t*1.1)))+gu*(zum*.007+bp(ru(),70,300)*.016)
    tic=np.zeros(N); tk=bp(ru(int(.03*sr)),1900,5200)*np.exp(-np.arange(int(.03*sr))/sr*230)
    for s in np.arange(6.5,41.5,.5): bota(tic,tk,s,.20 if round(s*2)%2 else .13)
    tic*=gu; tic*=1-.0*t
    # interfone
    it=np.zeros(N)
    for n,(a,b) in enumerate(TOQUES):
        L=int((b-a)*sr); u=np.arange(L)/sr; ci=np.sign(np.sin(2*np.pi*24*u))*.5+.5; y=np.tanh(2.2*(np.sin(2*np.pi*(740*ci+590*(1-ci))*u)+.5*np.sin(2*np.pi*1480*u)*ci)); gap=(np.abs(u-(b-a)*.52)>.06) if b-a>1 else 1; y=y*gap*np.clip(u/.004,0,1)*np.clip((b-a-u)/.004,0,1); bota(it,bp(y,480,3400),a,(.13,.26,.30)[n])
    it=it+eco(it,.45,.16)
    fx=np.zeros(N)
    for a,_,vv in QUEDA: L=int(.05*sr); bota(fx,bp(ru(L),900,6500)*np.exp(-np.arange(L)/sr*110),a,.9 if vv==0 else .22)
    def golpe(i,g=1,f=46): L=int(1.6*sr); u=np.arange(L)/sr; bota(fx,(np.sin(2*np.pi*(f*u+9*(1-np.exp(-u*9))))*np.exp(-u*3.2)*.55+bp(ru(L),160,1300)*np.exp(-u*15)*.35),i,g)
    for i,g in ((4.30,1.),(12.05,.35),(15.3,.35),(19.4,.35),(41.9,.45),(46.0,.40),(51.78,.95),(52.72,.6),(62.3,.8)): golpe(i,g)
    clk=bp(ru(int(.06*sr)),500,3000)*np.exp(-np.arange(int(.06*sr))/sr*70); bota(fx,clk,32.72,.55); bota(fx,clk,32.86,.35); bota(fx,clk,39.0,.5)   # tira e põe no gancho
    ch=bp(ru(),500,3200)*.020*(1+.6*np.sign(np.sin(t*37)*np.sin(t*23)))*np.clip((t-32.9)/.05,0,1)*np.clip((39.0-t)/.02,0,1)
    # guincho de porta do 1204, olhos virando (agudo de trás para a frente), respiração, coração
    u=np.clip(t-23.1,0,None); por=bp(np.sign(np.sin(2*np.pi*np.cumsum(70+60*np.sin(u*3.1)+12*ru()*.2)/sr)),500,2400)*.030*np.clip(u/.3,0,1)*np.clip((24.9-t)/.3,0,1)
    gui=sum(np.sin(2*np.pi*f*t+p) for f,p in ((1760,0),(1864,1),(2093,2),(2637,.5)))*.028*np.where(t<51.78,np.clip((t-50.9)/.88,0,1)**3,np.exp(-(t-51.78)*2.6))
    def resp(a,d,g): return np.clip(np.sin(np.pi*np.clip((t-a)/d,0,1)),0,1)**1.3*g
    br=(bp(ru(),380,1500)+.5*bp(ru(),2200,5200))*(resp(4.55,.6,.12)+resp(5.3,.7,.09)+resp(38.95,.35,.13)+resp(52.2,.5,.15)+resp(55.45,.5,.18)+resp(57.0,.38,.15)+resp(64.1,.5,.05))
    cor=np.zeros(N); bt=np.sin(2*np.pi*52*np.arange(int(.22*sr))/sr)*np.exp(-np.arange(int(.22*sr))/sr*19); s=34.4
    while s<57.2: bota(cor,bt,s,.15+.20*(s-34.4)/23); bota(cor,bt,s+.17,.10+.12*(s-34.4)/23); s+=1.05-.42*(s-34.4)/23
    dr=(np.sin(2*np.pi*41*t)+.8*np.sin(2*np.pi*43.3*t)+.4*np.sin(2*np.pi*61.7*t))*(.62)*rampa((0,0),(1.2,0),(3.8,.09),(3.86,0),(12,0),(19,.05),(25,.07),(25.05,0),(28.4,0),(36.5,.06),(39,.10),(39.1,.03),(46,.06),(51.7,.11),(57.3,.15),(57.38,0),(58.5,.02),(62.3,.05),(64,.03),(DUR,0))
    # alarme distante: sirene de dois tons pela escada, com muito eco
    L=N; f=np.where(((t-57.9)%1.15)<.55,960,760); al=np.sign(np.sin(2*np.pi*np.cumsum(f)/sr))*(t>57.9); al=bp(al,500,1700)*rampa((0,0),(58.19,0),(58.35,.032),(61.5,.050),(62.25,.055),(62.34,0),(DUR,0)); al=(al*.6+eco(al,1.8,.9,1500))*(.95-.58*np.clip((t-58.1)/.15,0,1)*np.clip((62.2-t)/.1,0,1))
    # áudio-assinatura: só no final, lento (0,85x), por baixo da pergunta
    ass=ler(f'{RZ}/../MUITAS-HISTORIAS/assets/audio/assinatura.m4a','-ss','30.10','-t','7','-af','rubberband=tempo=0.85:pitch=0.94'); i0=62.3; L=min(len(ass),N-int(i0*sr)); au=np.zeros(N); au[int(i0*sr):int(i0*sr)+L]=ass[:L]; rr=np.sqrt((ass[:L]**2).mean()); au*=.10/rr*rampa((0,0),(62.3,0),(62.7,.10),(63.9,.12),(64.6,1.),(67.6,1.),(DUR,0))
    est=lambda x,ms:(x,np.concatenate([np.zeros(int(ms/1000*sr)),x])[:N]); amb=amb+tic+ch+por; Lc,Rc=est(amb,11); ef=it+fx+gui+br+cor+dr+al; e1,e2=est(eco(fx+gui+al,1.1,.18),17)
    buraco=rampa((0,1),(25.02,1),(25.08,.0),(25.75,.0),(25.95,1),(DUR,1))   # meio segundo sem nada antes de "ele morreu"
    pr=np.sqrt(lp(falas**2,5).clip(0)); buraco=buraco*(1-.55*np.clip(pr/.07,0,1))                          # o fundo abaixa quando alguém fala
    M=np.stack([falas+(Lc+ef+e1)*buraco+au,falas+(Rc+ef+e2)*buraco+au],1); M*=rampa((0,1),(57.44,1),(57.50,0),(58.17,0),(58.21,1),(DUR,1))[:,None]   # silêncio total: a luz vermelha pulsa muda antes do alarme
    M=np.tanh(M*1.15)/1.15; M*=np.clip((DUR-t)/.25,0,1)[:,None]
    cr=f'{T}/cru.wav'; wavfile.write(cr,sr,(np.clip(M*.8,-1,1)*32767).astype(np.int16)); wavfile.write(f'{T}/voz.wav',sr,(np.clip(falas*.8,-1,1)*32767).astype(np.int16))
    o=subprocess.run(['ffmpeg','-i',cr,'-af','loudnorm=I=-14:TP=-1.5:LRA=14:print_format=json','-f','null','-'],capture_output=True,text=True).stderr; import json; j=json.loads(o[o.rindex('{'):o.rindex('}')+1]); g=min(-14-float(j['input_i']),12)
    subprocess.run(['ffmpeg','-v','error','-y','-i',cr,'-af',f'volume={g}dB,aresample=192000,alimiter=limit=0.72:attack=1:release=60:level=false','-ar',str(sr),f'{T}/som.wav'],check=True); print('ganho',round(g,1))
    for nm,x in (('voz',falas),('resto',(Lc+ef)*buraco),('assinatura',au)): print(nm,round(20*np.log10(np.sqrt((x[np.abs(falas)>.01]**2).mean())+1e-9),1),'dB durante a fala')
