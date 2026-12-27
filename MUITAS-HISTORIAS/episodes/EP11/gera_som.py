"""Gera episodes/EP11/som.json a partir dos tempos das palavras. uso: python3 episodes/EP11/gera_som.py"""
import json,unicodedata
W=json.load(open('src/episodes/EP11/palavras.json')); BT=.6385/1.25
b=lambda n:n*BT
def p(l,i=0): return [w for w in W if w['l']==l][i]['a']
def f(l,i=-1): return [w for w in W if w['l']==l][i]['b']
E=[]
def e(n,t,v,*o): E.append([n,round(t,3),v,*o])
# [batida do episódio, batida da música, duração em batidas, LUFS, velocidade, abafado, fade final]
M=[[0,79,6.25,-19,1.25,0,.03],[6.3,8,13.85,-21,1.25,0,.03],[20.2,12,10.4,-20.5,1.25,0,.03],[30.7,0,2.1,-23,.95,.3,.03],[32.9,80,4.6,-20,1.25,0,.2],[37.7,8,8.1,-21,1.25,0,.03],[45.9,16,6.4,-21,1.25,0,.03],[52.4,12,6.3,-20.5,1.25,.2,.03],
[61.45,31.3,4.1,-12.5,1.25,0,.12],[65.6,12,8.9,-21,1.25,0,.05],[74.6,0,6.9,-24,.95,.3,.05],[81.6,4,8.6,-24.5,.95,.2,.1],[96,0,8.3,-26,.85,.5,.1],[104.4,16,3.8,-21,1.25,0,.03],[108.3,8,4.85,-21,1.25,0,.03],[113.2,12,4.95,-21,1.25,0,.03],[118.2,16,5.6,-21,1.25,0,.12],
[123.9,0,5.5,-26,.85,.4,.5],[144.1,75,8.2,-12.5,1.25,0,.03],[152.3,80,6.7,-20.5,1.25,0,.1],[164.5,67.2,2.2,-12.5,1.25,0,.12],[167.5,0,12.5,-24.5,.95,.2,.1],[181.35,77.35,1.65,-17,1.25,0,.02]]
# os 12 toques, um por mentira. Nenhum outro som de sino no episódio.
for l,v in zip([0,8,10,12,18,22,23,24,30,32,33,34],[.58,.56,.56,.56,.66,.56,.56,.6,.76,.56,.44,.28]): e('dong',f(l)+.13,v,.8 if l==30 else 1)
e('pop',p(1,5)+.0,.0); e('pedra',p(1,5)+.44,.34,.9); e('boing',p(2,3)+.22,.22,1.2); e('risco',p(3,3)+.6,.0); e('ohh',f(3)+.03,.12,1.1,.4); e('whoosh',p(4,4)-.12,.22,1.1); e('dinheiro_some' if 0 else 'moedas',f(4)+.05,.26,1.1,.6); e('festa',f(4)+.12,.12,1.1,.5)
[e('carimbo',t,v,s) for t,v,s in [(b(26.4),.3,1),(f(5,1)+.05,.24,1.05),(p(5,3)-.1,.24,1.1),(f(5)+.06,.4,.9)]]
e('riser',p(6,6)-.03,.14,1.2,.7); e('brilho',f(6,6)+.05,.34,1,.6); e('grave' if 0 else 'dundun',f(6)+.05,.24,1.1,.7)
[e('mastiga',b(39.3)+i*.3,.22,1,.28) for i in range(2)]; e('nhac',b(39.0),.24); e('choro',b(44.3),.14,1.2,.6); [e('tombo',b(43.9)+.2+i*.062*2,.2+.02*i,.9+.05*i,.2) for i in range(5)]
e('digitando',b(46),.0); e('notif',b(45.95),.16,1,.3); e('whoosh',p(10,0)-.16,.16,1.2); e('piscina',f(10)+.36,.16,1.2,.5)
e('aviao',b(52.6),.0); e('panico',b(52.45),.11,1.1,.5); e('panico',f(13)+.1,.16,1,.6); e('aviao',b(59.4),.13,1.1,1.1); e('voo',b(63.6),.0); e('impacto',b(64.2),.44); e('poof',b(64.25),.3)
[e('pedra',b(70.6)+x,v,1.3) for x,v in [(.06,.22),(.36,.22)]]; e('fita',f(15)+.1,.4,1.1,.5)
e('grilo',b(75.1),.0); e('scratch',p(16,8)-.06,.0); e('whoosh',f(16)+.02,.2,1.1); e('mmmf',f(16)+.5,.4)
e('balao',b(81.7),.14,1.1,.4); e('patinhas',p(18,2)-.3,.1,1,.4); e('boing',f(17)+.05,.16,1.2,.2); e('grilo',b(93),.18,1,.5)
e('pop',f(19)+.06,.26,.8); e('riser',p(20,3)-.03,.16,1,.9); e('impacto',f(20)+.03,.4,.8); e('terror',f(20)+.1,.16,1.1,.5)
e('foto',b(104.45),.2); [e('foto',b(104.9+i*.7),.1,1.1+.1*i,.2) for i in range(4)]
[e('foto',b(n)+.05,.28) for n in (108.3,113.2,118.2)]; e('erro',b(108.55)+.02,.16,1.2,.3); e('gelo',b(114.6),.26,1.2,.4); e('fogo',f(24)+.35,.34,1,.9); e('fogo',b(118.6),.2,1,.8)
e('coracao',b(129.7),.0); e('coracao',b(132.4),.2,.9,.5); e('voo',b(134.9),.16,1.3,.4); e('servo',b(135.5),.14,.7,.5); e('coracao',b(136.9),.28,.9,.5); e('coracao',b(137.9),.32,.9,.5)
e('brilho',f(27)+.05,.3,1.1,.5); e('fita',b(142.38),.36,1.2,.12); e('festa',f(28)+.04,.34,1,1.4); e('impacto',f(28)+.05,.36); e('lingua_sogra',f(28)+.4,.18); [e('pop',f(28)+.1+i*.09,.16,.9+.08*i) for i in range(6)]
e('fita',p(29,5)-.1,.0); [e('pop',f(29)+.05+i*.07,.14,1+.1*i) for i in range(4)]; e('festa',f(29)+.1,.1,1.1,.4)
e('escorrega',p(30,4)+.24,.0); e('boing',f(30,4)+.04,.2,1.2,.25); e('descida',b(161.2),.3,1,.35); e('impacto',b(161.3),.7,.8); e('poof',b(161.35),.5,.8); e('ohh',b(161.9),.24,.9,.6)
e('mordida',b(171.9)+.4,.0); e('grilo',b(170.0) if 0 else f(32)+.5,.12,1,.3); e('grilo',f(33)+.42,.12,1,.3); e('boing',f(34)+.5,.0)
D=round(b(183),3); E=sorted([x for x in E if x[2]>0],key=lambda x:x[1])
json.dump({'_leia':"Gerado por gera_som.py. Efeito: [arquivo, instante em que o PICO soa (s), volume, velocidade opcional, duração máxima opcional]. 'assinatura': música fixa do canal, editada por scripts/assinatura.py; 1 batida = 0,5108 s a 1,25x. O sino ('dong') toca exatamente 12 vezes, uma por mentira. Silêncio de propósito: depois do toque do NADA (47 s) e do 'Amo.' até o 'Não tocou' (67 a 71 s). A música termina na batida 79 e o começo entra na 79: em laço, ela continua.",'duracao':D,'corte':D,'assinatura':{'velocidade':1.25,'duck':.48,'trechos':M},'efeitos':E},open('episodes/EP11/som.json','w'),ensure_ascii=False,indent=1)
print(len(E),'efeitos ·',sum(x[0]=='dong' for x in E),'toques do sino')
# efeitos colados em palavra que começa com vogal ou no ataque de uma palavra forte
for n,t,v,*_ in E:
    for w in W:
        c=unicodedata.normalize('NFD',w['t'].lower())[0]
        if v>=.12 and ((c in 'aeiou' and len(w['t'])>2 and -.13<t-w['a']<.12) or (v>=.3 and 0<=t-w['a']<.08)): print('  perto:',n,t,v,w['t'],w['a'])
