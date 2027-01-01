"""Gera montagem.json do EP16 (ritmo e pausas num lugar só). Tempos das palavras em tempos_originais.json. Batida da assinatura a 1,25x: 0,5108 s; da Macarena: 0,5814 s."""
import json,os
AQUI=os.path.dirname(os.path.abspath(__file__))
# g, p, q: regravações mais articuladas do policial (g) e do Leleco (p, q)
# n Leleco contando · d Leleco em cena · h policial do megafone · b padeiro · v velhinha · m motoboy · c criança · l delegado
VEL=dict(g=1.16,p=1.2,q=1.0,n=1.24,d=1.18,h=1.16,b=1.14,v=1.2,m=1.12,c=1.1,l=1.14); TOM=dict(p=.97,q=.97,d=.97,n=.97,c=1.24,v=1.05,b=1.03,l=.96)
MEGA='highpass=f=420,lowpass=f=3400,volume=5dB,acompressor=threshold=-22dB:ratio=6:makeup=4,aecho=0.9:0.3:110:0.1'
DANCA=.14+4*.5814+16*.5814+1.15  # música entra, 4 tempos de susto, 16 de coreografia, silêncio
s=[]
def a(q,t,p=.2,**k):
    k.setdefault('v',VEL[q])
    if q in TOM: k.setdefault('pitch',TOM[q])
    s.append(dict(t=t,f=q,p=p,**k))
a('n','Eu fui comprar PÃO… e voltei PROCURADO pela polícia.',.3,v=1.22,si=.2)
a('n','E o pior: eu não lembrava de NADA.',.35,si=.2)
a('n','Eu acordei chapado, com uma ideia só na CABEÇA.',.3,v=1.28)
a('q','Pão.',.5,v=1.0)
a('p','Desci de chinelo e CUECA.',.5)
a('d','Bom dia! Me vê um…',.3,g=1)
a('b','Você teve CORAGEM… de voltar AQUI?',.35,si=.3,g=1.5)
a('d','Tá tão ruim assim o PÃO?',.45)
a('n','Aí ele apertou um BOTÃO.',.55)
a('d','É no DÉBITO.',.75)
a('n','Três VIATURAS. E um HELICÓPTERO.',.45,si=.5)
a('d','Eita. Alguém se FERROU.',.7,v=1.14,si=.3,g=1.5)
a('g','LARGA o pão de queijo… e ninguém se MACHUCA!',.35,si=.16,af=MEGA)
a('d','Que pão de QUEIJO?',1.35)
a('d','Ué.',.55,v=1.0,g=2)
a('h','Eu vou contar até TRÊS! Um… DOIS…',DANCA,si=.4,af=MEGA)
a('h','Onde a gente TAVA? Ah, sim.',.35,v=1.1,si=.45,g=1.5)
a('g','LARGA O PÃO DE QUEIJO!',.6,af=MEGA,g=1)
a('n','Por isso, eu COMI a prova.',.4)
a('n','E CORRI!',.3)
a('n','Só que a cidade inteira me AJUDOU.',.3)
a('v','Leva a minha BICICLETA, meu filho!',.3)
a('m','VAI, LENDA!',.4)
a('c','Me dá um AUTÓGRAFO?',.5)
a('d','Gente, o que foi que eu FIZ?',.5,v=1.2)
a('n','Eu me escondi num beco.',.2)
a('p','E dei de cara… COMIGO.',.5,si=.3,g=1)
a('n','Procurado. Crime… ROUBOU a LUA.',.55,si=.3,g=1)
a('d','Eu roubei… a LUA?',.6,v=1.1,si=.35)
a('p','Aí eu LEMBREI.',.6,v=1.16,g=1)
a('d','Vem cá, sua LINDA.',1.0,v=1.08,g=2)
a('n','Só que não era a lua.',.3,v=1.2)
a('n','Era a LUMINÁRIA do vizinho.',.5)
a('p','E o interruptor do CÉU…',.35)
a('d','Boa noite, CÉU.',.8,v=1.08,g=1)
a('p','era o POSTE da rua.',.3)
a('n','Eu apaguei o BAIRRO inteiro.',.8)
a('n','Por isso, eu fui me ENTREGAR.',.45,v=1.2)
a('d','Fui eu. Eu roubei a LUA.',.7,v=1.14,si=.3)
a('l','A gente não quer VOCÊ.',.5,g=2)
a('l','A gente quer… o que você ESCONDEU.',2.75,si=.3,g=2)
a('d','Eu só queria um PÃO, mano.',.3,v=1.04,g=1)
# começo de cada fala (s) e quanto ela pode durar: as cenas dependem destes instantes, então a voz se ajusta a eles sem correr mais que o necessário
EM=[0.06,3.229,5.458,8.461,9.876,11.731,13.586,16.826,18.853,20.725,22.412,24.866,27.517,30.294,32.737,33.842,49.584,51.943,53.702,55.534,56.539,58.492,60.792,62.416,64.166,66.357,67.682,70.025,73.644,76.421,78.176,80.579,82.091,83.858,85.49,87.586,88.777,90.96,92.935,95.907,98.043,103.267]
DUR=[2.82,1.83,2.65,.87,1.3,1.51,2.84,1.53,1.27,.89,1.95,1.9,2.38,1.04,.5,2.77,1.96,1.11,1.38,.66,1.6,1.95,1.17,1.2,1.64,1.08,1.79,3.02,2.13,1.1,1.35,1.16,1.22,1.23,1.25,.84,1.33,1.48,2.22,1.59,2.42,1.9]
assert len(s)==len(EM)==len(DUR)
for k,c in enumerate(s):
    folga=(EM[k+1]-EM[k]-DUR[k]) if k+1<len(EM) else .3
    c['em']=EM[k]; c['cabe']=round(DUR[k]+min(.3,folga*.5),3)
    if k in (4,33,35): c['v']={4:1.28,33:1.28,35:1.28}[k]; c['em']={4:9.83,33:83.8,35:87.37}[k]; c['cabe']=1.3
    if k in (40,41): c['v']={40:1.15,41:1.1}[k]; c['em']={40:97.93,41:103.2}[k]; c['cabe']=1.5
    if k in (12,13): c['cabe']={12:2.72,13:1.5}[k]
json.dump(dict(_leia='Gerado por gera_montagem.py; montado por scripts/montar_sequencia.py',vel=1.2,corte='silencio',inicio=.06,fim=.1,falas=True,sequencia=s),open(f'{AQUI}/montagem.json','w'),ensure_ascii=False,indent=1)
