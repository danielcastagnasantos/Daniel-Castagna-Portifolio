"""Piloto da cena 1 (5 s). uso: piloto.py som | desenhos k n | video k n | juntar
Os desenhos são repintados 8 vezes por segundo; câmera, tremida, luz e texto andam a 60 quadros reais."""
import sys,os,subprocess,numpy as np
A=os.path.dirname(os.path.abspath(__file__)); RZ=f'{A}/../..'; sys.path.insert(0,f'{RZ}/motor')
from quadro import *; from elenco import *; from PIL import Image,ImageDraw,ImageFont
T=f'{RZ}/.tmp/piloto'; os.makedirs(T,exist_ok=True); DUR,FPS,DPS=5.0,60,8; W,H=1080,1920; PW,PH=1188,2112; CORTE=3.25
E=lambda a,b,x:(lambda q:q*q*(3-2*q))(np.clip((x-a)/(b-a),0,1))
def cena(i):
    t=i/DPS
    if t<CORTE-.05:      # parado no portão, entortando devagar sem piscar
        k=E(.5,2.9,t); q={**DUPLO,'roll':.40+.24*k,'pitch':-.12,'sorriso':.86+.18*k,'olho':.160+.018*k,'iris':.25-.03*k}; b={**PORTAO,'luz':[-.95,-1.45,4.1],'luzcor':[6.2,2.95,1.1],'fov':.80}
    else:                # depois da falha de luz: colado na câmera
        k=E(CORTE,DUR,t); q={**DUPLO,'roll':.60+.03*k,'pitch':-.05,'olho':.18,'iris':.20-.02*k,'sorriso':1.0+.05*k}; b={**PORTAO,'luz':[-.3,-2.3,4.6],'cam':[-.42,.35,4.5-.25*k],'alvo':[-.52,-.12,0],'fov':.74}
    return b,encara(q,b['cam'])
def desenhos(k=0,n=1):
    for i in range(k,int(DUR*DPS),n):
        b,q=cena(i); im=pinta(*esculpe_rapido(PW,PH,**{**b,**q}),exp=.92,semente=1+i%4); Image.fromarray((im*255).astype(np.uint8)).save(f'{T}/d{i:03d}.png'); print(i,flush=True)
# luz da rua/painel ao longo do tempo: pisca, apaga, volta com ele perto
def luz(t):
    l=1+.035*np.sin(t*53)*np.sin(t*7.1)
    for a,b,v in ((1.34,1.39,.62),(2.52,2.57,.45),(2.66,2.70,.6),(2.92,2.97,.25),(3.02,3.28,.0),(3.33,3.37,.35)):
        if a<=t<b: l*=v
    return l
def texto(linhas,y,tam):
    im=Image.new('RGBA',(W,H)); d=ImageDraw.Draw(im); f=ImageFont.truetype(f'{RZ}/assets/fonts/Anton.ttf',tam)
    for ln in linhas:
        larg=sum(d.textlength(p,font=f) for p,_ in ln); x=(W-larg)/2; xs=x
        for p,c in ln: d.text((xs+5,y+9),p,font=f,fill=(0,0,0,255),stroke_width=17,stroke_fill=(0,0,0,255)); xs+=d.textlength(p,font=f)
        xs=x
        for p,c in ln: d.text((xs,y),p,font=f,fill=c,stroke_width=0); xs+=d.textlength(p,font=f)
        y+=int(tam*1.16)
    return np.asarray(im,np.float32)/255
AZ,AM=(150,214,255,255),(255,214,48,255)
def video(k,n_):
    """monta a parte k de n_; juntar() cola as partes e põe o som"""
    sai=f'{T}/p{k}.mp4'; F=int(DUR*FPS); ini,fim=F*k//n_,F*(k+1)//n_
    D=[np.asarray(Image.open(f'{T}/d{i:03d}.png')) for i in range(int(DUR*DPS))]; TX=texto([[('EU VI ',AZ),('EU MESMO',AM)]],318,158)
    yy,xx=np.mgrid[0:H,0:W].astype(np.float32); vin=np.clip(1.10-.78*(((xx/W-.5)/.66)**2+((yy/H-.47)/.66)**2),.10,1)[...,None]; linhas=(1-.05*((np.arange(H)//3)%2))[:,None,None].astype(np.float32)
    f0=ImageFont.truetype(f'{RZ}/assets/fonts/Anton.ttf',40); R=np.random.default_rng(3); gr=[(R.random((H//2,W//2,1),np.float32)-.5).repeat(2,0).repeat(2,1)*.035 for _ in range(8)]
    ff=subprocess.Popen(['ffmpeg','-v','error','-y','-f','rawvideo','-pix_fmt','rgb24','-s',f'{W}x{H}','-r','60','-i','-','-c:v','libx264','-crf','20','-threads','1','-preset','medium','-pix_fmt','yuv420p','-color_primaries','bt709','-color_trc','bt709','-colorspace','bt709','-vf','scale=out_color_matrix=bt709',sai],stdin=subprocess.PIPE)
    for n in range(ini,fim):
        t=n/FPS; i=min(int(t*DPS),len(D)-1); perto=t>=CORTE; u=t-CORTE if perto else t
        z=1.0+(.030*u/3 if not perto else .012+.030*u/1.75+.03*np.exp(-u*9)); imp=np.exp(-u*7)*(1 if perto else 0)   # zoom lento, soco no corte
        sx=5*np.sin(t*2.1)+3*np.sin(t*5.3+1)+imp*26*np.sin(u*71); sy=6*np.sin(t*1.7+2)+3*np.sin(t*4.4)+imp*30*np.cos(u*63); a=np.deg2rad(.28*np.sin(t*1.3)+imp*1.2*np.sin(u*50))
        e=1/z; ca,sa=np.cos(a)*e,np.sin(a)*e; cx,cy=PW/2+sx,PH/2+sy
        im=Image.fromarray(D[i]).transform((W,H),Image.AFFINE,(ca,-sa,cx-ca*W/2+sa*H/2,sa,ca,cy-sa*W/2-ca*H/2),Image.BICUBIC); x=np.asarray(im,np.float32)/255
        l=luz(t); x=x*vin*linhas*l+gr[(n//3)%8]*(.6+.4*l)
        if .0<=2.9-t<.03 or 0<=t-3.29<.05: x=np.roll(x,14,1)                                               # sinal escorrega
        hud=Image.new('RGBA',(W,H)); d=ImageDraw.Draw(hud); d.text((84,262),f'CÂM 02   03:33:{int(7+t):02d}',font=f0,fill=(226,206,178,205)); 
        if int(t*2)%2==0: d.ellipse((W-118,272,W-92,298),fill=(205,42,26,230))
        h=np.asarray(hud,np.float32)/255; x=x*(1-h[...,3:])+h[...,:3]*h[...,3:]*(.35+.65*l if l>.1 else .25)
        if .18<=t<2.98:
            k=min(1,(t-.18)/.10); es=1+.16*(1-k)**2; g=TX
            if es>1.002: g=np.asarray(Image.fromarray((TX*255).astype(np.uint8)).transform((W,H),Image.AFFINE,(1/es,0,W/2*(1-1/es),0,1/es,420*(1-1/es)),Image.BICUBIC),np.float32)/255
            al=g[...,3:]*k; x=x*(1-al)+g[...,:3]*al
        if n==FPS: Image.fromarray((np.clip(x,0,1)*255).astype(np.uint8)).save(f'{T}/q1.png')
        ff.stdin.write((np.clip(x,0,1)*255).astype(np.uint8).tobytes())
    ff.stdin.close(); assert ff.wait()==0; print('pronto',sai)
def juntar(n_=4):
    sai=f'{A}/T01_Piloto_Cena1.mp4'; open(f'{T}/l.txt','w').write(''.join(f"file 'p{k}.mp4'\n" for k in range(n_)))
    subprocess.run(['ffmpeg','-v','error','-y','-f','concat','-i',f'{T}/l.txt','-i',f'{T}/som.wav','-map','0:v','-map','1:a','-c:v','copy','-c:a','aac','-b:a','256k','-t',str(DUR),'-movflags','+faststart',sai],check=True); print('pronto',sai)
def som():
    """tudo sintetizado: interfone, zumbido de monitor, rua vazia, relé, respiração"""
    from scipy.signal import butter,sosfilt; from scipy.io import wavfile
    sr=48000; N=int(DUR*sr); t=np.arange(N)/sr; R=np.random.default_rng(7); f=lambda x,a,b:sosfilt(butter(2,[a,b],'bandpass',fs=sr,output='sos'),x); br=R.standard_normal(N); env=lambda a,b,s=.004:np.clip((t-a)/s,0,1)*np.clip((b-t)/s,0,1)
    viva=np.where(t<3.02,1.,0.); ligado=np.clip((t-3.30)/.01,0,1)
    zum=(np.sin(2*np.pi*60*t)+.6*np.sin(2*np.pi*120*t+.4)+.35*np.sin(2*np.pi*180*t)+.12*np.sin(2*np.pi*420*t))*.020*viva*(1+.3*np.sin(t*11)); ch=f(br,2600,7200)*.010*viva
    rua=f(R.standard_normal(N),90,420)*.030*(1+.5*np.sin(t*1.1))*viva
    # interfone: cigarra de dois tons, som de caixinha, com eco curto de guarita
    tr=env(.02,.52)+env(.66,1.16); ci=np.sign(np.sin(2*np.pi*24*t))*.5+.5; it=np.tanh(2.2*(np.sin(2*np.pi*(740*ci+590*(1-ci))*t)+.5*np.sin(2*np.pi*1480*t)*ci))*tr; it=f(it,480,3400)*.30
    for dl,g in ((.031,.30),(.067,.18),(.113,.09)): k=int(dl*sr); it[k:]+=it[:-k]*g
    sub=np.sin(2*np.pi*(34*t+2.6*t*t))*.20*np.clip((t-1.3)/1.7,0,1)**2*viva; uiv=np.sin(2*np.pi*np.cumsum(1900+1100*np.clip((t-1.4)/1.6,0,1)**2)/sr)*.010*np.clip((t-1.4)/1.6,0,1)*viva
    est=np.zeros(N)
    for a,g in ((1.34,.12),(2.52,.16),(2.66,.12),(2.92,.26),(3.02,.55)): k=int(a*sr); m=int(.05*sr); est[k:k+m]+=f(R.standard_normal(m),900,6500)*np.exp(-np.arange(m)/sr*110)*g*2
    u=np.clip(t-3.30,0,None); golpe=(np.sin(2*np.pi*(46*u+9*(1-np.exp(-u*9))))*np.exp(-u*3.4)*.72+f(R.standard_normal(N),180,1400)*np.exp(-u*16)*.5)*ligado
    rs=np.clip(np.sin(np.pi*np.clip((t-3.86)/.62,0,1)),0,1)**1.4*.9+np.clip(np.sin(np.pi*np.clip((t-4.50)/.46,0,1)),0,1)**1.2*.6; resp=(f(R.standard_normal(N),380,1500)+.5*f(R.standard_normal(N),2200,5200))*rs*.20
    L=zum+ch+rua+it+sub+uiv+est+golpe+resp; k=int(.011*sr); Rr=L.copy(); Rr[k:]+=(rua+est)[:-k]*.4; L[k:]+=(ch*.8)[:-k]; x=np.stack([L,Rr],1); x=np.tanh(x*1.25); x*=np.clip((DUR-t)/.06,0,1)[:,None]; x*=10**(-2/20)/np.abs(x).max(); wavfile.write(f'{T}/som.wav',sr,(x*32767).astype(np.int16)); print('som ok')
if __name__=='__main__':
    m=sys.argv[1]; {'desenhos':lambda:desenhos(*map(int,sys.argv[2:])),'som':som,'video':lambda:video(*map(int,sys.argv[2:])),'juntar':juntar}[m]()
