"""Gera episodes/EP08/som.json a partir dos tempos das palavras. uso: python3 episodes/EP08/gera_som.py"""
import json
W=json.load(open('src/episodes/EP08/palavras.json')); BT=.6385/1.25
b=lambda n:n*BT
def p(l,i=0): return [w for w in W if w['l']==l][i]['a']
def f(l,i=-1): return [w for w in W if w['l']==l][i]['b']
E=[]
def e(n,t,v,*o): E.append([n,round(t,3),v,*o])
# [batida do episódio, batida da música, duração em batidas, LUFS, velocidade, abafado, fade final]
M=[[0,79,8,-18.5],[8,0,24.4,-20.5],[32.4,8,15.1,-20.5],[47.5,0,5,-24,1.25,.35,.05],[52.5,8,5.2,-21,1.25,0,.03],
[58,0,8.3,-26,.85,.6,.2],[66.4,31,8.15,-12.5,1.25,0,.1],[74.6,80,3.4,-20,1.25,0,.03],[78,8,10.9,-20.5],[88.9,20,10.9,-19.5,1.25,0,.03],[99.8,4,5.6,-20.5,1.25,0,.03],
[105.4,71.4,4.6,-12.5,1.25,0,.25],[110.7,0,7.3,-25,.85,.55,.3],[121.5,4,6.6,-25,.85,.4,.2],[128.2,8,9.6,-24,.95,.3,.3],
[152.6,80,8,-20.5,1.25,0,.03],[160.6,63.8,7.45,-12.5,1.25,0,.05],[168,8,15,-20.5,1.25,0,.03],[183,0,7,-23.5,1.0,.3,.1],
[196.4,80,7.6,-16.5,1.25,0,.02],[204,4,4,-20.5,1.25,0,.03],[208,76,3.02,-16,1.25,0,.02]]
# abertura
e('pop',.09,.2,.9); e('impacto',f(0)+.05,.26); e('coracao',f(0)+.32,.2)
# a rua: uma data por batida
[e('pop',b(4+.5*(i+1))+.02,.13,.9+.08*i) for i in range(1,5) if i!=1]
# pastel e academia: números girando e parando
e('mordida',b(8)+.02,.24); [e('tique',p(2,4)+.02+i*.1,.1,1.4+.05*i) for i in range(4)]; e('caixa',f(2)+.06,.24,1.1,.6)
e('whoosh',b(12.5),.3); e('servo',b(13),.14,.8,.4); e('parede',f(3)+.05,.32,1.2,.4); e('ohh',f(3)+.12,.1,1,.4)
e('nhac',f(4)+.42,.36); e('whoosh',f(4)+.08,.22,1.3); e('festa',f(4)+.5,.08,1,.4)
# chefe
e('dundun',f(5)+.05,.3,1.1); e('moedas',f(6)+.05,.2,1,.5); e('dinheiro_some',f(7,1)+.06,.0); e('grilo',f(7)+.08,.2,1,.35)
# dona Cida
e('boing',f(8)+.12,.24,1.1); e('risco',f(8)+.3-.04,.34,1.2); [e('pop',p(9,4)+.5+i*.06,.1,.9+.07*i) for i in range(6)]
e('lambida',f(10)+.18,.24,1.3); e('brilho',f(10)+.06,.16,1.3,.5)
e('mente',b(47.7),.14,.9,.8); e('falha',f(11)+.08,.24,.9,.5)
# HOJE
e('desliga',p(13)-.16,.3,.9); e('grave',f(13)+.02,.5); e('coracao',b(60.4),.36,.9)
e('panico',f(15)+.05,.3,1.1,.7); e('whoosh',b(66.5),.28)
[e('erro',b(n),.12,1.3+.05*i,.18) for i,n in enumerate([67.5,69,70])]; e('subida',b(70.8),.18,1.3,.4)
e('piscina',b(72.4),.12,1.2,.5); e('parede',b(74),.24,.8,.4)
# meia-noite
[e('tique',b(75.1)+i*.1,.1,1.1+.04*i) for i in range(3)]; e('impacto',f(16)+.05,.36,.9)
e('brilho',f(17,3)+.0,.0); e('fita',f(17)+.05,.4,1.1,.6); e('whoosh',b(80.9),.24,1.3)
e('pop',b(85.95),.16,1.5); e('joinha' if 0 else 'brilho',f(19)+.05,.3,1.2); e('pop',f(19)+.18,.26,1.3)
# tira o perigo
[e('whoosh',b(89.3+i*.5)+.12,.12,1.2+.06*i,.3) for i in range(7) if i not in (1,3)]; e('talher',b(92.05),.16,1.1,.4); e('caixa',f(20)+.06,.2,1.1,.5)
e('escorrega',b(92.9)+.02,.5,1.1); e('baque',b(94),.5); e('risco',b(94.5),.16,.7,.5); e('impacto',b(95.2)+.02,.6,1.2); e('pratos',b(95.3),.22,1.1,.5)
e('carro_queda',b(95.6),.0); e('poof',f(21)+.06,.42,.8); e('talher',f(21)+.22,.22,.9,.4)
# banheiro
[e('boing',b(100+i)+.0,.1,1.3+.1*i,.25) for i in (0,3)]; e('piscina',f(23)+.06,.3,1.1,.9)
# trancados
[e('tique',b(106+i),.16,1) for i in range(4)]; e('porta',b(105.3),.24,.8)
# 23:59 — silêncio, três batidas
e('dundun',b(110.7)+.02,.3,.7); [e('tique',b(112+i*1)+.0,.0) for i in range(2)]; e('coracao',f(24)+.2,.3,.85)
[e('baque',b(n)+.01,.75,.8) for n in (118.6,119.3,120)]; [e('porta',b(n)+.02,.2,.7,.2) for n in (118.6,119.3,120)]
e('parede',b(120.95),.3,.8,.4); e('porta',b(121.3),.34,.6,.9)
e('alma',b(122)-.1,.16,.7,.7); e('whoosh',p(27)-.12,.34,1.1); e('impacto',f(27)+.05,.4,1); e('grilo',f(27)+.45,.3,1,.6)
e('pop',f(28)+.05,.26,.8); e('dundun',f(29)+.05,.34,.8); e('coracao',f(30)+.12,.22,.8); e('brilho',f(31)+.12,.26,.8)
# letra miúda
e('subida',f(32,0)+.12,.14,1.2,.3); e('boing',f(32)+.08,.34,.9); e('servo',b(151.2),.14,1,.6); e('grilo',b(151.6),.26,1,.4)
[e('pop',b(156.6+i*.5),.13,1.2+.1*i) for i in range(5) if abs(b(156.6+i*.5)-p(33,1))>.15]; e('campainha',f(33)+.1,.36,.7,.9); e('festa',f(33)+.14,.3); e('poof',f(33)+.12,.4,1.1)
# tudo bem
e('fanfarra',b(160.9),.14,1.1,.5)
[e('whoosh',b(168+2*i)+.15,.16,1.4,.3) for i in range(2)]; e('risada',f(35)+.05,.16,1.1,.8)
[e('risco',f(35)+.0+i*.085,.12,1.2+.05*i,.12) for i in range(3)]
e('fita',f(36,3)+.05,.26,.8,.4); e('falha',f(36)+.06,.36,.8,.7)
# e eu?
e('coracao',b(186.2),.22,.85); e('impacto',f(38)+.05,.5,.9); e('panico',f(39)+.04,.24,1.1,.5); e('grilo',f(40)+.05,.3,1,.45)
e('coleira',b(196.45),.24,.8,.4); e('whoosh',b(196.7),.4,.8); e('risada',b(198),.4,1); e('ohh',b(197.3),.26,1,.8); e('festa',b(197.3),.2)
[e('captura',b(n)+.01,.32,1.1) for n in (197.4,198.6,200.4,202,203.2)]; e('risada',b(201.2),.3,1.12)
e('subida',b(200.85),.12,1.4,.3); e('descida',b(202.8),.34,.9,.7); 
# hoje eu leio tudo
e('brilho',f(41)+.06,.16,1.3,.4); e('whoosh',b(207.7),.2,1.1); e('riser',b(210.9),.24,1.2,.7)
D=round(b(211),3); E=sorted([x for x in E if x[2]>0],key=lambda x:x[1])
json.dump({'_leia':"Gerado por gera_som.py. Efeito: [arquivo, instante em que o PICO soa (s), volume, velocidade opcional, duração máxima opcional]. 'assinatura': música fixa do canal, editada por scripts/assinatura.py; 1 batida = 0,5108 s a 1,25x. Silêncio de propósito: batidas 118 a 121,5 (as batidas na porta) e 138 a 152,6 (a letra miúda). A música termina na batida 79 e o começo entra na 79: em laço, ela continua.",'duracao':D,'corte':D,'assinatura':{'velocidade':1.25,'duck':.48,'trechos':M},'efeitos':E},open('episodes/EP08/som.json','w'),ensure_ascii=False,indent=1)
print(len(E),'efeitos')
# efeitos colados em palavra que começa com vogal ou no ataque de uma palavra forte
import unicodedata
for n,t,v,*_ in E:
    for w in W:
        c=unicodedata.normalize('NFD',w['t'].lower())[0]
        if v>=.12 and ((c in 'aeiou' and len(w['t'])>2 and -.13<t-w['a']<.12) or (v>=.3 and 0<=t-w['a']<.08)): print('  perto:',n,t,v,w['t'],w['a'])
