"""Gera episodes/EP07/som.json a partir dos tempos das palavras. uso: python3 episodes/EP07/gera_som.py"""
import json
W=json.load(open('src/episodes/EP07/palavras.json')); BT=.6385/1.25
b=lambda n:n*BT
def p(l,i=0): return [w for w in W if w['l']==l][i]['a']
def f(l,i=-1): return [w for w in W if w['l']==l][i]['b']
E=[]
def e(n,t,v,*o): E.append([n,round(t,3),v,*o])
M=[[0,79,10,-18.5],[10,0,12.6,-20.5],[22.6,12,8,-20.5],[30.6,8,4.4,-20.5,1.25,0,.03],[35,12.4,3,-29,1.25,0,.03],[38,15.4,12.8,-20.5,1.25,0,.03],[52,0,5,-26,.85,.6,.4],
[62.65,31,8.15,-12.5,1.25,0,.1],[70.8,4,16.2,-20.5],[87,20,3.8,-20.5,1.25,0,.03],[91,71.4,4.6,-12.5,1.25,0,.25],[95.7,8,2.35,-19.5,1.25,0,.02],
[98.7,10,3.1,-24,.85,.55,.12],[119.6,0,5.4,-22],[125,80,4.8,-18.5,1.25,0,.02],[133.5,8,12.2,-21,1.25,0,.2],[146,0,11,-25,.85,.35,.1],[157,7.48,8.8,-24.5,.85,.45,.5],
[174,20,2.3,-19.5,1.25,0,.05],[176.35,75,4.25,-12.5,1.25,0,.03],[180.6,79.25,1.1,-15.5],[181.7,12,5.9,-22,1.25,.25,.05],[189,76,3.02,-15.5,1.25,0,.02]]
# 1 abertura
e('pop',b(.5)+.05,.2,.9); e('pop',b(1.5)+.05,.22,1.05); e('pop',1.2,.1,1.2); e('impacto',f(1,3)+.05,.2)
# 2 abraço falso
e('whoosh',b(7.5),.26,1.2); e('brilho',b(7.5)+.1,.16,1.3,.5); e('mente',f(2,3)-.02,.3,1.1,.8); e('pop',f(2,3)+.03,.2)
# 3 barbeiro
e('risco',b(10)-.02,.12,1.6,.12); e('brilho',f(3)-.35,.2,1.1,.4); r=p(4)-.22; e('fita',r,.3,1.2,.3); e('erro',r+.12,.32,.9); e('mente',p(4,1)+.3,.14,1,.7); e('dundun',f(4)+.0,.18)
# 4 dentista
e('blink',b(17)+.02,.2); r=p(6)-.08; e('servo',f(5)+.03,.16,1.6,.3); e('talher',f(6)+.02,.24,1.2,.5); e('servo',f(6)+.12,.2,1.9,.3)
# 5 chefe
e('fanfarra',b(22.6)+.05,.16,1.2,.7); e('festa',f(7)-.2,.13,1,.5); r=p(8)-.06; e('mente',r,.26,.9,.7); e('vilao',r+.02,.16,1.1,1.2); [e('tique',r+.35+i*.255,.12,1.3) for i in range(5)]; e('caixa',f(8)+.06,.26,1,.7)
# 6 vaga
e('whoosh',b(30.5),.3); e('mente',b(30.7),.2,1,.6); e('freada',p(9,4)-.16,.2,1.2,.4); e('buzina',f(9)+.04,.26,1.1,.35)
# 7 neném
e('mente',b(35.1),.2,1.1,.6); v=p(10,4); e('subida',v-.05,.2,1.5,.4); e('brilho',f(10)+.05,.36,1.1); e('coro',f(10)+.05,.12,1.2,.8)
# 8 derrubo
e('mente',b(41.1),.18,1,.5); v=p(11,1); e('impacto',f(11)+.03,.5,1.2); e('parede',f(11)+.08,.2,1.2,.5)
# 9 presunto
e('arfar',22.98,.12,1.3,.3); e('coro',f(12)+.02,.2,1.1,.7); e('panico',f(12)+.16,.1,1.2,.4); e('lambida',f(12)+.3,.2)
# 10 entra
e('bipe',26.3,.3,.8); e('servo',b(52.8),.14,.8,.9); e('brilho',f(13)+.03,.3,.9); 
# 11 música
e('mente',f(14,4)+.02,.18,1.1,.5); e('poof',f(14)+.02,.3,1.1); e('brilho',b(62.65),.34)
e('whoosh',b(66.7),.26,.8); e('brilho',b(67.2),.2,1.3)
# 13 prédio, 14 dias, 15 térreo
e('ar_hum',b(71),.12,1,1.6); e('bipe',b(74.7),.24,.8); [e('calendario',b(75+i*.5),.24,1+i*.06) for i in range(7)]
e('servo',b(78.5),.12,.8,.5); e('erro',f(17)+.05,.4,.95); e('porta',b(82)-.1,.16,1.1)
# 16 hoje / 17 elevador / 18 vergonha
e('coracao',f(18)+.05,.34); e('subida',b(86.7),.12,1.3,.5); e('parede',f(19)+.03,.34,1.2,.4); e('parede',f(19)+.22,.28,1.3,.4)
e('baque',b(91.6),.3); e('pop',b(91.8),.12,1.3); e('pop',b(92),.12,1.5); e('baque',b(91)+.36,.3,.8)
# 19 apagão
e('desliga',f(20)+.03,.5,.9); [e('tique',f(20)+.05+i*.07,.3,.8+.05*i) for i in range(5)]; e('controle_cai',f(20)+.3,.26,.8,.5); e('grave',f(20)+.12,.4)
# 20 parou
e('scratch',f(21)+.02,.34,.8); [e('talher',f(21)+.32+i*.09,.2,.8+i*.1,.3) for i in range(5)]; e('eletrico',b(103),.24,1.1,.25); e('tique',b(103.2),.34)
# 21 gelei
e('gelo',f(22)+.02,.6); e('brilho',f(22)+.1,.2,.7)
# 22 fone
e('pop',f(23,0)+.05,.24); e('blink',f(23)+.05,.3,1.2)
# 23-24 você
e('impacto',f(24)+.03,.5,.9); e('grave',f(24)+.05,.4); e('whoosh',b(115),.34); e('grilo',b(115.7),.3,1,.5); e('trovao',f(25)+.03,.34,1.2,.7)
# 25 legenda
e('pop',f(26)+.02,.3); e('boing',62.96,.42,1.1); e('boing',63.33,.44,1.25); e('dundun',63.7,.3)
# 26 tão alto
e('riser',p(27,3)-.05,.14,1.3,.5); e('ar_hum',p(27,2),.2,1,1.8); e('panico',f(27)+.05,.2)
e('tique',b(130)-.02,.26); e('tique',b(131.5)-.02,.26,1.2); e('grilo',f(29)+.12,.26,1,.45)
e('whoosh',b(133.5),.2,1.3); e('dundun',f(30)+.03,.2,1.2)
e('whoosh',b(136.4),.32); e('papel_conta',b(136.8),.2,1.2,.4); e('baque',f(31)+.03,.4,1.2); e('festa',f(31)+.05,.1,1,.4)
e('whoosh',b(140.3),.32); e('choro',f(32)+.05,.36,1,.9); e('piscina',b(141),.1,1.4,.5)
# 30 sincera
e('coracao',b(151.8),.3,.9); e('brilho',f(35)+.04,.26,.9); e('coracao',b(156.8),.26,.9); e('coracao',b(160.5),.34,.95); e('coracao',b(161.2),.34,1); e('mente',p(37)-.15,.26,1.1,.9); e('brilho',f(37)+.08,.24,1.2)
e('whoosh',b(166),.2,1.2); e('ohh',f(38)+.04,.3,1,.6); e('grilo',b(172.2),.4,1,.9); e('servo',b(172.4),.12,.6,.6)
# 35 volta
e('tique',88.74,.4,.8); e('bipe',f(40)+.03,.34,.8); e('servo',b(174.3),.08,.9,.6); e('brilho',f(40)+.04,.36); e('festa',b(177),.3); e('poof',b(177)+.02,.4,1.1); e('fanfarra',b(180.9),.18,1.1,.5); e('latido',b(181),.3)
# 38 pensa baixo
e('whoosh',b(181.7),.24,.9); [e('tique',93.5+(i+.5)*2.1/20,.13,.9+.03*i) for i in range(20) if not any(-.13<93.5+(i+.5)*2.1/20-p(41,k)<.12 for k in (1,3,4,5))]; e('riser',b(187.6),.2,1.2,.5)
e('trovao',f(42)+.02,.4,1.1); e('parede',f(42)+.02,.4); e('whoosh',b(190.4),.34,.8); e('riser',b(191.9),.3,1.1,.9)
D=round(b(192),3); E=sorted([x for x in E if x[2]>0],key=lambda x:x[1])
json.dump({'_leia':"Gerado por gera_som.py. Efeito: [arquivo, instante em que o PICO soa (s), volume, velocidade opcional, duração máxima opcional]. 'assinatura': música fixa do canal, editada por scripts/assinatura.py; 1 batida = 0,5108 s a 1,25x. Silêncio de propósito: batidas 102 a 119 (a música da Lia parou) e 166 a 174. A música termina na batida 79 e o começo entra na 79: em laço, ela continua.",'duracao':D,'corte':D,'assinatura':{'velocidade':1.25,'duck':.48,'trechos':M},'efeitos':E},open('episodes/EP07/som.json','w'),ensure_ascii=False,indent=1)
print(len(E),'efeitos')
