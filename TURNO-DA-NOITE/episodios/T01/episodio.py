"""T01 inteiro. uso: episodio.py som | desenhos k n | video k n | juntar | capa | prova (folha pequena dos planos)"""
import sys,os,json,subprocess
from planos import *; from quadro import *; from PIL import Image,ImageDraw,ImageFont
T=f'{RZ}/.tmp/t01'; os.makedirs(T,exist_ok=True); FPS,W,H=60,1080,1920; PW,PH=1188,2112
TODOS=[(n,i,f) for n,_,_,q,f,*_ in PL for i in range(q)]
def desenhos(k=0,n=1):
    for j in range(k,len(TODOS),n):
        nome,i,f=TODOS[j]; sai=f'{T}/{nome}_{i:02d}.png'
        if os.path.exists(sai): continue
        b,q=f(i); im=pinta(*esculpe_rapido(PW,PH,**{**b,**q}),exp=.92,semente=1+i%4,focos=[(.49,.27,.14,.9)] if nome=='porta' else ()); Image.fromarray((im*255).astype(np.uint8)).save(sai); print(nome,i,flush=True)
def prova():
    U=[]
    for n,_,_,q,f,*_ in PL[2:]: b,c=f(q-1); U.append(pinta(*esculpe(324,576,**{**b,**c}),exp=.92))
    b,c=PL[-1][4](0); U.append(pinta(*esculpe(324,576,**{**b,**c}),exp=.92)); b,c=CAPA(); U.append(pinta(*esculpe(324,576,**{**b,**c}),exp=.92))
    while len(U)%6: U.append(U[0]*0)
    Image.fromarray((np.vstack([np.hstack(U[i:i+6]) for i in range(0,len(U),6)])*255).astype(np.uint8)).save(f'{RZ}/.tmp/v.png')
# ---------- falas: trecho da gravação (cortado no silêncio) -> instante no vídeo ----------
FALAS=[('n',0,5.72,.40),('n',5.95,8.15,6.80),('n',8.35,10.72,9.65),('n',10.78,13.65,12.25),('n',13.78,17.4,15.60),('n',17.6,22.85,19.72),('n',23.3,26.05,25.60),('n',26.33,27.72,29.80),('n',27.85,29.05,31.25),('n',29.2,30.42,33.0),('n',30.5,32.4,34.5),('t',.05,2.1,36.95),('n',32.55,33.9,40.45),('n',33.98,36.06,42.10),('n',36.08,37.47,44.40),('n',37.47,39.9,46.20),('n',39.9,41.75,48.75),('n',41.93,43.65,50.95),('d',2.6,4.9,52.95),('d',5.5,6.8,56.0),('n',43.68,47.75,58.25),('n',47.83,48.96,62.80)]
# ---------- texto: (início, fim, lugar, linhas); *palavra* sai em amarelo ----------
TX=[(.12,4.0,'topo',['EU VI *EU MESMO*']),(4.34,6.25,'topo',['PEDINDO PARA *ENTRAR*']),(6.85,9.3,'base',['PORTEIRO DA','*MADRUGADA*']),(9.75,12.0,'base',['A SÍNDICA ME DEU','*3 REGRAS*']),
 (12.4,15.25,'base',['*1*  SEM ROSTO,','*NÃO ABRE*']),(15.75,19.35,'base',['*2*  INTERFONE SEM NÚMERO,','*NÃO ATENDE 2X*']),(19.9,24.75,'base',['*3*  AP. 1204:','*MORADOR SE MUDOU*']),(25.78,28.3,'base',['ELE *MORREU*','HÁ 3 ANOS']),
 (29.85,31.2,'base',['O INTERFONE *TOCOU*']),(31.4,32.55,'base',['*SEM NÚMERO*']),(33.1,34.45,'base',['EU *ATENDI*']),(34.6,36.45,'base',['ERA A','*MINHA VOZ*']),(37.1,39.2,'baixo',['NÃO ABRE','*PARA MIM*']),(40.6,41.85,'base',['TOCOU *DE NOVO*']),
 (42.3,44.35,'topo',['EU ESTAVA *LÁ FORA*']),(44.5,45.95,'topo',['COM A *MESMA ROUPA*']),(46.35,48.7,'meio',['A CAIXA TINHA *MEU NOME*']),(48.9,50.5,'meio',['E A DATA DE *AMANHÃ*']),(51.05,52.65,'topo',['ELE OLHOU PARA','A *CÂMERA*']),
 (53.15,55.75,'topo',['O PRÉDIO VAI','*PEGAR FOGO*']),(56.1,57.4,'topo',['*ABRE LOGO*']),(58.9,62.25,'base',['O ALARME TOCOU','NO *12º ANDAR*']),(62.85,DUR,'topo2',['VOCÊ *ABRIRIA?*']),(64.1,DUR,'op',['*A*  ABRIR O PORTÃO','*B*  SUBIR SOZINHO'])]
AZ,AM=(150,214,255),(255,214,48); FT=f'{RZ}/assets/fonts/Anton.ttf'
def texto(lugar,linhas,tam=None,esc=1.):
    im=Image.new('RGBA',(W,H)); d=ImageDraw.Draw(im); mx={'topo':900,'topo2':940,'op':700}.get(lugar,860); pos=dict(topo=(322,150),topo2=(236,186),base=(1280,138),baixo=(1345,112),meio=(1010,150),op=(1372,104),capa=(300,300))[lugar]; y=pos[0]; t0=tam or (122 if lugar=='topo' and len(linhas)>1 else pos[1]); esp=ImageFont.truetype(FT,t0); TT=[]
    for ln in linhas:
        pt=[(s,AM if i%2 else AZ) for i,s in enumerate(ln.split('*')) if s]; L=sum(d.textlength(s,font=esp) for s,_ in pt); TT.append((pt,int(t0*min(1,mx/L))))
    if lugar=='op': k=min(t for _,t in TT); TT=[(p,k) for p,_ in TT]
    if lugar=='base' and len(TT)==1: y+=90
    for pt,t in TT:
        f=ImageFont.truetype(FT,t); L=sum(d.textlength(s,font=f) for s,_ in pt); x0=(W-L)/2 if lugar!='op' else 170; st=max(10,int(t*.105))
        for p in (0,1):
            x=x0
            for s,c in pt:
                if p==0: d.text((x+4,y+7),s,font=f,fill=(0,0,0),stroke_width=st,stroke_fill=(0,0,0))
                else: d.text((x,y),s,font=f,fill=c)
                x+=d.textlength(s,font=f)
        y+=int(t*1.30)
    return np.asarray(im,np.float32)/255
# ---------- luz: quedas e piscadas que o som acompanha ----------
QUEDA=[(1.34,1.39,.62),(2.9,2.95,.45),(3.1,3.14,.6),(3.62,3.67,.25),(3.84,4.28,0),(4.33,4.37,.35),(23.1,23.16,.5),(23.3,23.34,.65),(38.9,38.95,.4),(55.72,55.78,.35),(55.9,55.95,.5),(56.9,56.95,.3),(57.1,57.16,.5),(57.38,57.62,0)]
def luz(t):
    l=1+.03*np.sin(t*53)*np.sin(t*7.1)
    for a,b,v in QUEDA: l*=v if a<=t<b else 1
    return l
TOQUES=[(.02,1.16),(28.45,29.6),(39.35,40.3)]
pulso=lambda t:float(E(0,.32,(t-57.9)%1.15)*(1-E(.42,.95,(t-57.9)%1.15))) if t>57.9 else 0.
def video(k,n_):
    F=int(round(DUR*FPS)); ini,fim=F*k//n_,F*(k+1)//n_; env=np.load(f'{T}/env.npy'); yy,xx=np.mgrid[0:H,0:W].astype(np.float32)
    vin=np.clip(1.10-.78*(((xx/W-.5)/.66)**2+((yy/H-.47)/.66)**2),.10,1)[...,None]; vin2=np.clip(1.10-.55*(((xx/W-.5)/.66)**2+((yy/H-.47)/.66)**2),.16,1)[...,None]; lin=(1-.05*((np.arange(H)//3)%2))[:,None,None].astype(np.float32)
    f0=ImageFont.truetype(FT,40); R=np.random.default_rng(3); gr=[(R.random((H//2,W//2,1),np.float32)-.5).repeat(2,0).repeat(2,1)*.035 for _ in range(8)]; bx=(np.arange(PW)-PW/2)/46.; bar=np.clip(1-np.abs(bx),0,1)**.5*(np.abs(bx)<1); cor=(np.array([.16,.070,.035])[None]*(bar[:,None]*(1.25-.9*bx[:,None]))).astype(np.float32); mb=(np.abs(bx)<1).astype(np.float32)[None,:,None]; rb=ruido(PH,PW,9,4)*.6+ruido(PH,PW,34,5)*.7
    C={}; TXC={}
    def des(nm,i):
        q=f'{nm}_{i:02d}'
        if q not in C:
            if len(C)>9: C.pop(next(iter(C)))
            C[q]=np.asarray(Image.open(f'{T}/{q}.png'))
        return C[q]
    sai=f'{T}/p{k}.mp4'; ff=subprocess.Popen(['ffmpeg','-v','error','-y','-f','rawvideo','-pix_fmt','rgb24','-s',f'{W}x{H}','-r','60','-i','-','-c:v','libx264','-crf','21','-threads','1','-preset','medium','-pix_fmt','yuv420p','-color_primaries','bt709','-color_trc','bt709','-colorspace','bt709','-vf','scale=out_color_matrix=bt709',sai],stdin=subprocess.PIPE)
    for n in range(ini,fim):
        t=n/FPS; pl=[p for p in PL if p[1]<=t] [-1]; nm,a,b,q,_,qual,z0,z1,cam=pl; u=t-a; fr=min(1,u/(b-a))
        if nm=='fala': e=env[min(len(env)-1,int(int(t*12)/12*100))]; d0=des(nm,2*int(np.clip(round(e*4),0,4))+int(t*6)%2)
        else: d0=des(nm,qual(u))
        if nm=='alarme': p=pulso(t); d0=(d0*(1-p)+des(nm,3+int(u*6)%3)*p).astype(np.uint8)
        if nm=='escolha': d1=des(nm,3+int(u*6)%3); d0=np.concatenate([d0[:,:PW//2],d1[:,PW//2:]],1)*(1-mb)+cor[None]*rb[...,None]*255*mb; d0=np.clip(d0,0,255).astype(np.uint8)
        imp=np.exp(-u*7) if nm in('cola','fala') else .35*np.exp(-u*9) if nm in('morreu','etiqueta') else 0; imp+=.55*np.exp(-(t-51.78)*9) if nm=='olhou' and t>51.78 else 0
        tq=1. if nm in('toca','denovo') and any(x<=t<y for x,y in TOQUES) else 0.
        z=z0+(z1-z0)*fr+.03*imp; m=1.35 if cam else 1.; sx=m*(3.6*np.sin(t*2.1)+2.2*np.sin(t*5.3+1))+imp*24*np.sin(u*71)+tq*5*np.sin(t*190); sy=m*(4.2*np.sin(t*1.7+2)+2.2*np.sin(t*4.4))+imp*26*np.cos(u*63)+tq*4*np.sin(t*230); an=np.deg2rad(.25*np.sin(t*1.3)+imp*1.1*np.sin(u*50))
        e=1/z; ca,sa=np.cos(an)*e,np.sin(an)*e; cx,cy=PW/2+sx,PH/2+sy; x=np.asarray(Image.fromarray(d0).transform((W,H),Image.AFFINE,(ca,-sa,cx-ca*W/2+sa*H/2,sa,ca,cy-sa*W/2-ca*H/2),Image.BICUBIC),np.float32)/255
        l=luz(t); x=x*(vin*lin if cam else vin2)*l+gr[(n//3)%8]*(.6+.4*l)
        if cam and (0<=t-4.3<.05 or 0<=t-41.9<.06 or 0<=t-51.78<.05): x=np.roll(x,14,1)
        if cam:
            h=Image.new('RGBA',(W,H)); d=ImageDraw.Draw(h); d.text((84,262),f'CÂM 02   03:{33+int(7+t)//60}:{int(7+t)%60:02d}',font=f0,fill=(226,206,178,205))
            if int(t*2)%2==0: d.ellipse((W-118,272,W-92,298),fill=(205,42,26,230))
            h=np.asarray(h,np.float32)/255; x=x*(1-h[...,3:])+h[...,:3]*h[...,3:]*(.35+.65*l if l>.1 else .25)
        for j,(ta,tb,lu,ls) in enumerate(TX):
            if ta<=t<tb:
                if j not in TXC: TXC[j]=texto(lu,ls)
                g=TXC[j]; kk=min(1,(t-ta)/.10); es=1+.14*(1-kk)**2; yc={'t':420,'m':1090}.get(lu[0],1400)
                if es>1.002: g=np.asarray(Image.fromarray((g*255).astype(np.uint8)).transform((W,H),Image.AFFINE,(1/es,0,W/2*(1-1/es),0,1/es,yc*(1-1/es)),Image.BICUBIC),np.float32)/255
                al=g[...,3:]*kk; x=x*(1-al)+g[...,:3]*al
        if t>DUR-.35: x=x*(DUR-t)/.35
        ff.stdin.write((np.clip(x,0,1)*255).astype(np.uint8).tobytes())
    ff.stdin.close(); assert ff.wait()==0; print('parte',k)
def juntar(n_=8):
    sai=f'{A}/T01_O_Porteiro_E_Ele_Mesmo_FINAL.mp4'; open(f'{T}/l.txt','w').write(''.join(f"file 'p{k}.mp4'\n" for k in range(n_)))
    subprocess.run(['ffmpeg','-v','error','-y','-f','concat','-i',f'{T}/l.txt','-i',f'{T}/som.wav','-map','0:v','-map','1:a','-c:v','libx264','-preset','medium','-b:v','8500k','-maxrate','13M','-bufsize','20M','-pix_fmt','yuv420p','-color_primaries','bt709','-color_trc','bt709','-colorspace','bt709','-c:a','aac','-b:a','256k','-t',str(DUR),'-movflags','+faststart',sai],check=True); print(sai)
def capa():
    b,q=CAPA(); im=pinta(*esculpe(W,H,**{**b,**q}),exp=1.); g=texto('capa',['ELE SOU *EU*'],290); im=im*(1-g[...,3:])+g[...,:3]*g[...,3:]; Image.fromarray((np.clip(im,0,1)*255).astype(np.uint8)).save(f'{A}/T01_Capa.png')
if __name__=='__main__':
    m,ar=sys.argv[1],[int(x) for x in sys.argv[2:]]
    if m=='som': import som; som.faz()
    else: globals()[m](*ar)
