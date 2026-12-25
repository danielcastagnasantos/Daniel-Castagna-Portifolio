"""Gera o .srt a partir das mesmas palavras alinhadas usadas na tela. uso: python3 scripts/legendas_srt.py [EP01]"""
import json,sys,re
EP=sys.argv[1] if len(sys.argv)>1 else 'EP01'; P=json.load(open(f'src/episodes/{EP}/palavras.json'))
B=[];c=[]
def f():
    global c
    if c: B.append(c); c=[]
for i,p in enumerate(P):
    if c and (c[0]['l']!=p['l'] or len(' '.join(w['t'] for w in c+[p]))>38 or p['a']-c[-1]['b']>.6): f()
    c.append(p)
    if re.search(r'[.!?…:]["”]?$',p['t']): f()
f(); h=lambda s:'%02d:%02d:%02d,%03d'%(s//3600,s%3600//60,s%60,round(s%1*1000)%1000)
o=[]
for i,b in enumerate(B):
    fim=min(b[-1]['b']+.25,B[i+1][0]['a']-.02 if i+1<len(B) else b[-1]['b']+.4); o.append(f"{i+1}\n{h(b[0]['a'])} --> {h(fim)}\n{' '.join(w['t'] for w in b)}\n")
open(f'videos-finalizados/{EP}_Legendas.srt','w').write('\n'.join(o)); print(len(B),'blocos')
