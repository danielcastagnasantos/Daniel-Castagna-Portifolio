"""Edita o áudio-assinatura para um episódio: muda a velocidade sem mudar o tom, recorta nas batidas e monta a trilha.
uso: python3 scripts/assinatura.py EP05   (lê "assinatura" em episodes/EPxx/som.json)
trecho: [batida do episódio, batida da música, batidas de duração, volume em LUFS, velocidade opcional, abafado 0..1 opcional, fade final em s opcional, telefone 0..1 opcional]
"musica": {"arquivo":…, "batida": s, "fase": s} troca a música fixa por outra, só quando o dono do projeto pedir para aquele episódio.
telefone: faixa estreita e mono, como música de espera; em 1 sai só do aparelho, em 0 é o som inteiro."""
import json, os, subprocess, sys, numpy as np, soundfile as sf, pyloudnorm as pyln
from scipy.signal import butter, sosfiltfilt
EP=sys.argv[1]; R=48000
C=json.load(open(f'episodes/{EP}/som.json')); A=C['assinatura']; MU=A.get('musica',{}); ARQ=MU.get('arquivo','assets/audio/assinatura.m4a')
if not os.path.exists(ARQ): sys.exit(f'ERRO: falta {ARQ}. Peça o arquivo ao dono do projeto; não substitua.')
N=int(C['duracao']*R); VEL=A['velocidade']
BAT,FASE=MU.get('batida',.6385),MU.get('fase',.02) # segundos por batida e primeira batida, no arquivo original
fontes={}
def fonte(v):
    if v not in fontes:
        r=subprocess.run(['ffmpeg','-v','error','-i',ARQ,'-ar',str(R),'-ac','2','-af',f'rubberband=tempo={v}:pitchq=quality:transients=crisp','-f','f32le','-'],stdout=subprocess.PIPE,check=True).stdout
        fontes[v]=np.frombuffer(r,np.float32).reshape(-1,2).astype(float)
    return fontes[v]
out=np.zeros((N,2)); P=BAT/VEL; M=pyln.Meter(R,block_size=.2)
for ini,k,n,lufs,*o in A['trechos']:
    v=o[0] if o else VEL; ab=o[1] if len(o)>1 else 0; fim=o[2] if len(o)>2 else .03; tel=o[3] if len(o)>3 else 0
    a=fonte(v); i=int((FASE+k*BAT)/v*R)-int(.004*R); L=int(n*P*R)+int(fim*R*.5); s=a[max(0,i):i+L].copy()
    if ab: s=s*(1-ab)+sosfiltfilt(butter(2,900,'low',fs=R,output='sos'),s,axis=0)*ab*1.5
    if tel: m1=sosfiltfilt(butter(3,[380,3100],'band',fs=R,output='sos'),s.mean(1)); m1=np.tanh(m1*3.2)/2.2; s=s*(1-tel)+np.stack([m1,m1],1)*tel
    s*=10**((lufs-M.integrated_loudness(s))/20)
    e=int(.004*R); s[:e]*=np.linspace(0,1,e)[:,None]; f=min(len(s),int(fim*R)); s[-f:]*=np.cos(np.linspace(0,np.pi/2,f))[:,None]
    j=int(ini*P*R); m=min(len(s),N-j); out[j:j+m]+=s[:m]
# música de dentro da história: [arquivo, início no episódio s, início no arquivo s, duração s, LUFS, fade final s]
for arq,ini,de,dur,lufs,fim in A.get('extra',[]):
    if not os.path.exists(arq): sys.exit(f'ERRO: falta {arq}. Música de terceiros, fora do repositório: peça o arquivo ao dono do projeto.')
    r=subprocess.run(['ffmpeg','-v','error','-ss',str(de),'-t',str(dur),'-i',arq,'-ar',str(R),'-ac','2','-f','f32le','-'],stdout=subprocess.PIPE,check=True).stdout
    s=np.frombuffer(r,np.float32).reshape(-1,2).astype(float); s*=10**((lufs-M.integrated_loudness(s))/20)
    e=int(.004*R); s[:e]*=np.linspace(0,1,e)[:,None]; f=int(fim*R); s[-f:]*=np.cos(np.linspace(0,np.pi/2,f))[:,None]
    j=int(ini*R); m=min(len(s),N-j); out[j:j+m]+=s[:m]
sf.write(f'assets/audio/{EP}_mix_assinatura.wav',out,R,subtype='PCM_24'); print('ok',EP,f'{VEL}x',f'{len(A["trechos"])} trechos')
