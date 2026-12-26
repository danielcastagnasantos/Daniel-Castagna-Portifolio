"""Gera episodes/EP10/som.json a partir dos tempos das palavras. uso: python3 episodes/EP10/gera_som.py"""
import json
W=json.load(open('src/episodes/EP10/palavras.json')); BT=.6385/1.25
b=lambda n:n*BT
def p(l,i=0): return [w for w in W if w['l']==l][i]['a']
def f(l,i=-1): return [w for w in W if w['l']==l][i]['b']
E=[]
def e(n,t,v,*o): E.append([n,round(t,3),v,*o])
# [batida do episódio, batida da música, duração em batidas, LUFS, velocidade, abafado, fade final]
M=[[0,79,7.6,-19,1.25,0,.03],[7.7,8,2.9,-21,1.25,0,.03],[10.7,12,9.9,-20.5,1.25,.2,.03],[20.7,0,4.2,-22.5,.95,.2,.1],[25,8,4.3,-24.5,.85,.4,.03],[35.8,31,8.15,-12.5,1.25,0,.1],[44.2,80,9.6,-20,1.25,0,.1],[54.5,0,2.4,-26,.85,.5,.05],
[57.8,0,8.7,-26,.85,.6,.03],[67.4,8,5.9,-21.5,1.25,0,.03],[73.4,0,11.4,-21.5,1.25,0,.1],[85,4,4.9,-26,.85,.4,.05],[92,12,5.3,-21.5,1.25,0,.05],[97.5,67,2.1,-12.5,1.25,0,.12],[100.3,0,5.4,-24,.95,.2,.05],[105.8,8,7.5,-21.5,1.25,0,.03],
[114.4,16,2.5,-23,1.25,0,.1],[119.8,80,3.6,-18.5,1.25,0,.03],[123.5,20,3.2,-21.5,1.25,0,.1],[126.8,0,13,-23.5,.95,.15,.03],[148,75,10.6,-12.5,1.25,0,.15],[158.8,0,3.0,-23,1.25,0,.03],[164,80,4.5,-20.5,1.25,0,.03],[168.6,8,4.8,-20.5,1.25,0,.1],[173.6,8,3.4,-26,.85,.4,.1],[177,77.4,1.62,-17,1.25,0,.02]]
e('dong',.09,.5); e('tombo',p(0,8)+.2,.11,.8); e('ohh',f(0)+.03,.14,.9,.5); e('toque',f(1)+.03,.2)
# a gravação: bolo, flores, arroz
e('estatica',b(10.7)+.06,.14,1.1,.2); e('boing',f(2)+.06,.3,.8); e('estatica',b(13.4)+.06,.12,1.1,.2); e('brilho',f(3)+.05,.24,1.1,.6); e('whoosh',f(3)+.12,.2,1.2); e('estatica',b(16.5)+.06,.1,1.1,.2); e('cascata',f(4)+.05,.3,1.5,.8)
e('coro',f(5)+.05,.3,1,1.0); [e('passo',b(25.4)+i*.4,.12,.9,.25) for i in (0,1,3)]; e('coracao',f(6)+.12,.3,.9)
e('riser',p(7,3)-.02,.14,1.1,.8); e('estatica',f(7)+.1,.32,1,.35); e('desliga',f(7)+.42,.36,.8)
e('impacto',b(31.65),.36,1); e('panico',f(8)+.04,.26,1.1,.5)
# prova do véu (cantado)
[(e('pop',b(35.7+2.1*i)+.3,.22,1.2),e('erro',b(35.7+2.1*i)+.64,.24,1.1,.3)) for i in range(3)]; e('pop',b(42)+.3,.22,1.2); e('brilho',b(42)+.42,.3,1.2,.4); e('blink' if 0 else 'pop',b(42)+.76,.24,.7)
[e('tique',b(n)+.02,.3,.8) for n in (45.65,)]; e('mordida',f(9)+.05,.3,.9)
[e('pop',p(10,0)+.34+i*.06,.09,.9+.06*i) for i in range(8)]; e('gelo',p(10,4)+.02,.2,1,.4); e('fita',f(10)+.05,.4,1,.5)
e('dong',b(57)+.09,.62); e('tombo',b(57)+.6,.2,1)
e('brilho',f(13)+.05,.16,.9,.4); e('nhac',f(14,2)+.0,.0); e('pop',p(14,2)+.045,.0); e('boing',p(14,2)+.3,.26,1.2,.25); e('fita',f(14)+.05,.22,1.3,.3)
e('impacto',f(15)+.05,.4,1.1); e('pop',f(16,3)+.04,.24,1.3); e('papel',b(76.5),.14,1.2,.25); e('campainha',f(16)+.05,.2,1.2,.5)
e('boing',f(17)+.05,.24,.8); e('whoosh',b(84.4),.4,.8); e('impacto',f(20)+.05,.44,.9); e('dundun',f(18)+.03,.26,.9)
e('bipe',b(91.95),.12,.8,.2); e('risada',f(21)+.05,.12,1.1,.6); e('brilho',b(98),.14,1.3,.4)
e('whoosh',p(22,3)-.1,.14,1.2); [e('tombo',f(22)+.03+i*.13,.4-.04*i,.8+.07*i) for i in range(5)]; e('ronco',b(105.6),.2,1,.6)
e('grilo',f(23)+.02,.2,1.1,.4); e('brilho',b(107.6)-.05,.0)
[e('caneta' if 0 else 'tique',p(24,5)+.06+i*.085,.12,1.1+.03*i,.12) for i in range(7)]; e('carimbo',f(24,7)+.05,.26); e('ronco',f(24)+.36,.26,1.1,.7)
e('coracao',f(25)+.12,.32,.9); [e('pop',b(119.85)+i*.05,.07,.9+.04*i) for i in range(10)]; e('festa',f(26)+.03,.22); e('coro',f(26)+.03,.12,1.2,.5)
e('trombone',f(27)+.02,.0); e('coracao',f(28,2)+.35,.26,.9); e('brilho',f(28)+.1,.3,.9,.8)
e('baque',f(29)+.0,.26,1); e('brilho',f(29)+.24,.3,1.2,.6)
e('servo',p(30,2)+.1,.08,1.6,.5); e('rolha' if 0 else 'pop',f(30)+.03,.5,1.4); e('baque',f(30)+.36,.6,.8); e('ronco',b(142.4)+.1,.5); e('grilo',b(143.9),.2,1,.3)
e('carimbo',f(31)+.05,.46,1.1)
[e('whoosh',b(148+2.12*i)+.05,.16,1.2,.3) for i in range(1,5)]; e('pop',b(152.24)+.62,.24,1.5); e('mordida',b(154.36)+.64,.4,.7); e('buzina',b(156.48)+.35,.18,1.1,.5)
e('brilho',f(32)+.05,.44,1.1); e('panico',f(33)+.05,.34,1.1,.6); e('captura',f(34)+.04,.4,1); e('boing',b(171.3),.2,1.3); e('dundun',f(35)+.03,.0)
[e('tombo',p(36,0)+.8+i*.12,.2,.85+.08*i) for i in range(4)]; e('ronco',b(178.1),.3,1,1.1)
D=round(b(178.6),3); E=sorted([x for x in E if x[2]>0],key=lambda x:x[1])
json.dump({'_leia':"Gerado por gera_som.py. Efeito: [arquivo, instante em que o PICO soa (s), volume, velocidade opcional, duração máxima opcional]. 'assinatura': música fixa do canal, editada por scripts/assinatura.py; 1 batida = 0,5108 s a 1,25x. Silêncio de propósito: 29,4 a 35,8 (acabou a bateria), 113,3 (trinta e OITO) e 139,9 a 148 (o protetor cai). A música termina na batida 79 e o começo entra na 79: em laço, ela continua.",'duracao':D,'corte':D,'assinatura':{'velocidade':1.25,'duck':.48,'trechos':M},'efeitos':E},open('episodes/EP10/som.json','w'),ensure_ascii=False,indent=1)
print(len(E),'efeitos')
# efeitos colados em palavra que começa com vogal ou no ataque de uma palavra forte
import unicodedata
for n,t,v,*_ in E:
    for w in W:
        c=unicodedata.normalize('NFD',w['t'].lower())[0]
        if v>=.12 and ((c in 'aeiou' and len(w['t'])>2 and -.13<t-w['a']<.12) or (v>=.3 and 0<=t-w['a']<.08)): print('  perto:',n,t,v,w['t'],w['a'])
