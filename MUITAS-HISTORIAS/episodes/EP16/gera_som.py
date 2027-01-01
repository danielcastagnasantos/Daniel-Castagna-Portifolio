"""Gera episodes/EP16/som.json a partir dos tempos das palavras. uso: python3 episodes/EP16/gera_som.py"""
import json,unicodedata
W=json.load(open('src/episodes/EP16/palavras.json')); BT=.6385/1.25
b=lambda n:n*BT
def p(l,i=0): return [w for w in W if w['l']==l][i]['a']
def f(l,i=-1): return [w for w in W if w['l']==l][i]['b']
E=[]
def e(n,t,v,*o): E.append([n,round(t,3),v,*o])
MAC=.5814; M0=36.806; m=lambda n:M0+(n+4)*MAC # passo n da coreografia
# Trilha: a pedido do dono do projeto, a música deste episódio é a Macarena inteira, não a assinatura. A 1,138x a batida dela cai na grade dos cortes (0,5108 s).
# [batida do episódio, batida da música, duração em batidas, LUFS, velocidade, abafado, fade final]. Batidas 15-50 riff de abertura; 71-102 refrão cantado; 167-191 só base, para ficar sob a fala.
N=round(.5814/.5108,4)
M=[[0,15,6.1,-20.5,N,0,.03],[6.3,167,4,-21,N,0,.01],[10.4,171,8.2,-21,N,0,.02],[18.9,19,7.2,-20,N,0,.03],[26.4,167,6,-25,.9,.45,.05],[32.9,175,3.4,-21,N,0,.02],[40.3,179,2.9,-21,N,0,.02],[43.5,31,5,-20,N,0,.02],[48.6,183,2.5,-21,N,0,.005],[52.3,167,8.9,-21,N,0,.01],
[65.9,171,5.9,-25,.9,.5,.005],[101.5,35,2.7,-20,N,0,.02],[104.9,39,1.2,-20.5,N,0,.005],[108.7,71,10,-19,N,0,.03],[118.8,79,10.6,-19,N,0,.03],[129.9,167,4.2,-25,.9,.45,.02],[136.9,171,6.2,-25,.9,.45,.005],[149.2,31,3.3,-21,N,0,.03],
[152.7,19,3.35,-23.5,.9,.15,.005],[156.2,167,7.6,-20.5,N,0,.03],[164,175,5.9,-24.5,.95,.25,.005],[171.3,183,2.2,-21,N,0,.02],[173.6,39,1.25,-20.5,N,0,.005],[177.8,87,3.6,-20,N,0,.05],[181.9,167,5.2,-26,.85,.5,.3],[191.8,171,3.4,-26,.85,.55,.005],[197,167,4.5,-26.5,.85,.55,.05],[206,99,4.4,-14,N,0,.12]]
M=[[a,k,d,round(v+(2 if v>-22 and v<-15 else 1.5 if v<-22 else 0),1),*o] for a,k,d,v,*o in M] # a música pode aparecer: a fala continua 16 dB acima
X=[['assets/audio/musica/macarena.mp3',M0,39.086,round(m(16)-M0,3),-11.8,.004]]
# 1 · cerco, memória, cama, pão, rua
e('helicoptero',0,.16,1,3.1); e('impacto',p(0,6)+.02,.0); e('papelao',p(0,6)-.07,.4,1.1,.4); e('dundun',p(0,6)+.16,.3,1.1,.8)
e('estatica',b(7.7),.12,1.1,.9); e('desliga',p(1,7)+.42,.34,1,.5); e('plim',p(1,7)+.56,.2,.8,.4)
e('ronco',b(10.5),.0); e('boing',p(2,1)+.2,.24,.9,.4); e('coro',f(3)+.1,.34,1.05,1.0); e('brilho',b(16.35),.1,1,.9)
[e('passo',b(19.1)+.18+i*.29,.28,1.5,.12) for i in range(6)]; e('boing',p(4,4)+.2,.32,1.3,.35); e('eletrico',b(21.9),.08,1.3,.3)
# 2 · padaria
e('sineta',b(22.72),.42,1,.8); e('whoosh',p(5,4)-.1,.16,1.2,.3); e('papelao',p(5,4)+.3,.26,1.2,.4); [e('pop',p(5,4)+.34+i*.09,.14,.9-.1*i,.12) for i in range(4)]; e('descida',p(5,4)+.5,.26,1.2,.6)
e('gota',p(6,2)-.3,.2,1,.3); e('grave',p(6,2)+.2,.3,1,1.0); e('dundun',p(6,5)+.24,.42,.9,1.0); e('coracao',f(6)+.05,.0); e('mastiga',f(7)+.02,.3,1.1,.4)
e('riser',p(8,4)-.1,.16,1.1,1.0); e('carimbo',p(8,4)+.17,.62,.9,.4); e('erro',p(8,4)+.34,.26,.8,.6); e('plim',p(9,2)+.3,.34,1.3,.4); e('viaturas',b(41.9),.13,1,2.0)
# 3 · cerco
[e('freada',p(10,1)-.12+i*.26,.3,1.1+.08*i,.4) for i in range(3)]; [e('impacto',p(10,1)-.02+i*.26,.0) for i in range(3)]; e('viaturas',b(43.5),.16,1,3.9); e('sirene',f(10,1)+.04,.16,1,.5); e('helicoptero',p(10,4)+.45,.26,1,4.6)
e('desliga',f(11)+.05,.0); e('impacto',f(11)+.06,.5,.8,.5); e('plim',f(11)+.08,.24,.6,.4)
e('megafone',p(12,0)-.16,.34,1,.3); e('helicoptero',b(53.8),.05,1,3.6); e('grilo',b(61.9),.0); e('coro',b(62.95),.42,1.2,1.0); e('brilho',b(62.95),.36,1.1,.8); e('grave',b(61.8),.14,.8,1.2)
e('megafone',p(15,0)-.14,.26,1,.25); e('coracao',b(69.5),.24,1.1,1.3); [e('whoosh',t,.26,1.2,.25) for t in (b(69.4),p(15,5)+.14,p(15,6)+.02)]; e('dundun',p(15,6)+.16,.28,1.2,.4)
# 4 · Macarena: cada pose tem um som seco, o resto é da música
e('scratch',M0-.01,.0); [e('pop',m(n)+.02,.1,1.2,.1) for n in range(12)]; [e('sirene',m(n)+.02,.0) for n in (13,)]; e('voo',m(15)+.05,.2,1,.5); e('impacto',m(15.75),.5,.9,.4); [e('tombo',m(15.76)+i*.03,.2,1.1,.3) for i in range(2)]
e('scratch',m(16)+.03,.5,1,.35); e('grilo',m(16)+.35,.4,1,.75)
e('servo',b(97.35),.0); e('papel',b(97.4),.24,.9,.3); e('plim',p(16,4)+.3,.22,1.4,.3); e('megafone',p(17,0)-.13,.36,1,.25); e('viaturas',b(101.4),.15,1,1.8)
# 5 · fuga
e('nhac',p(18,3)+.12,.9,.9); [e('mastiga',p(18,5)+.25+i*.0,.34,1,.6) for i in range(1)]; e('voo',p(19,1)+.3,.4,1.3,.5); e('poof',p(19,1)+.02,.0); e('tombo',p(19,1)+.6,.34,.9,.4); e('tombo',p(19,1)+.74,.18,1.1,.4); e('viaturas',b(110.2),.1,1,3.9)
[e('passo',b(110.5)+i*.161,.14,1.3,.1) for i in range(11)]; e('festa',b(112),.16,1,4.0); e('fanfarra',p(20,6)+.34,.28,1.1,1.0); e('festa',b(121.8),.12,1,3.8)
e('sineta',p(21,3)+.42,.34,1.3,.4); e('sineta',p(21,3)+.6,.26,1.3,.4); e('moto',b(118.9),.3,1,1.6); e('buzina',f(22)+.1,.26,1.2,.4); e('risco',p(23,3)+.66,.3,1.2,.5); e('sineta',b(125.4),.3,1.3,.4); e('confete' if False else 'fita',b(125.5),.16,1,.4)
# 6 · beco e cartaz
e('voo',b(129.6),.24,.9,.5); e('papelao',p(25,2)+.02,.0); e('tombo',p(25,2)-.12,.3,.8,.5); e('coracao',b(132.3),.3,1,.9); e('dundun',p(26,4)+.24,.0); e('whoosh',p(26,4)-.1,.26,1,.3); e('impacto',p(26,4)+.2,.36,.9,.4)
e('carimbo',p(27,1)-.1,.0); e('papel',p(27,0)-.1,.2,1,.3); e('carimbo',p(27,2)+.24,.34,1,.3); e('dundun',p(27,4)+.24,.44,.9,1.0); e('caixa',p(27,4)+.94,.0); e('grilo',f(28)+.1,.34,1,.45); e('pop',p(28,1)+.42,.24,1,.15)
# 7 · a noite
e('mente',p(29,2)+.1,.0); e('subida',p(29,2)+.3,.24,1,.9); e('voo',b(152.45),.3,1,.6); e('coleira',b(152.9),.0); e('espreme',b(154.9),.14,1,.3); e('voo',b(155.9),.34,1.1,.4); e('papelao',b(156.17),.6,1.2,.4); e('brilho',b(156.3),.24,.8,.8)
[e('passo',b(157.9)+i*.33,.13,1.1,.12) for i in range(5)]; e('trombone',p(32,2)+.7,.0); e('dundun',p(31,5)+.1,.26,1.2,.5); e('eletrico',f(32)+.02,.24,1,.4); e('boing',p(32,2)+.2,.26,.9,.4)
e('chave_geral',b(170)+.01,.56,1,.8); e('desliga',b(170.15),.3,.8,.6); e('papel',p(35,2)-.02,.16,1,.4); e('impacto',p(35,2)+.16,.3,1.1,.3); [e('tique',p(36,1)+((i*7)%15)*.075,.16,.8,.08) for i in range(15)]; e('desliga',f(36)+.05,.4,.7,.9); e('coro',b(176.5),.34,.9,1.3); e('brilho',b(176.4),.3,.9,1.1)
# 8 · delegacia
e('festa',b(177.9),.16,1,1.8); e('porta',b(181.5),.34,.8,.5); e('gota',p(38,5)+.4,.26,1,.3); e('grilo',f(38)+.12,.34,1,.6); e('servo',b(187.5),.0); e('porta',b(187.45),.12,1.5,.3); e('dundun',p(39,4)+.24,.36,.9,1.0)
e('riser',p(40,6)-.12,.2,1,1.3); e('papel',p(40,6)+.16,.36,.8,.4); e('impacto',p(40,6)+.3,.44,.8,.5); e('foto',b(196.72),.5,1,.4); e('cava',b(197.9),.36,1,.9); e('cava',b(200.1),.34,1,.9); e('brilho',b(198.6),.14,.7,1.0)
e('grave',b(201.8),.16,.8,1.2); e('impacto',b(206)+.1,.55,.9,.5); e('tombo',b(208),.34,.7,.5); e('grave',b(208),.3,.9,1.0)
V=[['episodes/EP16/narracao/risada.wav',round(b(196.95),3),-1]]
D=round(b(210.5),3); E=sorted([x for x in E if x[2]>0],key=lambda x:x[1])
json.dump({'_leia':"Gerado por gera_som.py. Efeito: [arquivo, instante em que o PICO soa (s), volume, velocidade opcional, duração máxima opcional]. 'assinatura': neste episódio a trilha inteira é a Macarena, a pedido do dono do projeto (arquivo de terceiros, fora do repositório), editada por scripts/assinatura.py; 1 batida = 0,5108 s a 1,138x. 'extra' é a cena da dança, na velocidade original. Silêncio de propósito: quando ele olha a mão, depois que a dança para, em 'COMIGO', depois de 'LUA?', no clique do poste e na última frase.",'duracao':D,'corte':D,'assinatura':{'velocidade':round(.5814/.5108,4),'musica':{'arquivo':'assets/audio/musica/macarena.mp3','batida':.5814,'fase':.1322},'duck':.5,'trechos':M,'extra':X},'vozes':V,'efeitos':E},open('episodes/EP16/som.json','w'),ensure_ascii=False,indent=1)
print(len(E),'efeitos')
import os
for n in sorted({x[0] for x in E}):
    if not any(os.path.exists(f'assets/audio/sfx/{n}.{x}') for x in ('mp3','wav','m4a')): print('  FALTA',n)
for n,t,v,*_ in E:
    for w in W:
        c=unicodedata.normalize('NFD',w['t'].lower())[0]
        if v>=.12 and ((c in 'aeiou' and len(w['t'])>2 and -.13<t-w['a']<.12) or (v>=.3 and 0<=t-w['a']<.08)): print('  perto:',n,t,v,w['t'],w['a'])
for a,m in zip(M,M[1:]):
    if a[0]+a[2]>m[0]+.01: print('  sobrepõe',a,m)
