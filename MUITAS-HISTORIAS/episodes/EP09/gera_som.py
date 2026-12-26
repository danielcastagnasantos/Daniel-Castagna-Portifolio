"""Gera episodes/EP09/som.json a partir dos tempos das palavras. uso: python3 episodes/EP09/gera_som.py"""
import json
W=json.load(open('src/episodes/EP09/palavras.json')); BT=.6385/1.25
b=lambda n:n*BT
def p(l,i=0): return [w for w in W if w['l']==l][i]['a']
def f(l,i=-1): return [w for w in W if w['l']==l][i]['b']
E=[]
def e(n,t,v,*o): E.append([n,round(t,3),v,*o])
# [batida do episódio, batida da música, duração em batidas, LUFS, velocidade, abafado, fade final]
M=[[0,79,4.5,-19,1.25,0,.3],[6.2,0,3,-25,.85,.5,.1],[9.3,8,6,-20.5,1.25,0,.03],[19.6,0,4,-24.5,.85,.4,.2],[23.7,8,15.6,-20.5,1.25,0,.03],[39.4,20,9.5,-20.5,1.25,0,.03],[49,8,9.1,-20.5,1.25,0,.03],[58.2,0,4,-21.5,1.25,0,.03],
[62.35,71.4,4.6,-12.5,1.25,0,.2],[67.1,0,2.35,-26,.85,.5,.05],[72.8,8,4.9,-22.5,.95,.2,.3],[77.9,0,11.7,-26,.85,.55,.05],[89.6,8,14,-23.5,.85,.4,.05],[103.7,17,6.9,-26,.85,.6,.05],[122.2,8,6.9,-22.5,1.0,.2,.05],[132,76,3.02,-16,1.25,0,.02]]
# 22:00: a badalada abre e todo mundo cai em onda
e('dong',.09,.62); [e('tombo',t+.5,v,.8+.07*(i%4)) for i,(t,v) in enumerate([(.5,.1),(.74,.13),(1.0,.15),(1.4,.1)])]; e('tombo',p(0,4)+.58,.42,.75); e('ronco',b(6.1),.14,1.1,1.2)
# em pé, discurso
e('buzina',b(8.95)+.14,.1,.9,.4); e('toque',b(9.35),.1,1.4,.2); e('microfone' if 0 else 'baque',f(2)+.36,.42,.9); e('grilo',f(2)+.75,.26,1,.7)
e('pop',b(17)+.06,.12,1.2); [e('tique',b(19.0)+.1+i*.13,.12,1.4) for i in range(2)]; e('desliga',b(19.75),.16,1.2,.4); e('brilho',f(4)+.05,.18,.8,.5)
# acordando
e('campainha',b(23.75),.12,1.3,.35); e('panico',f(5)+.05,.18,1.1,.5); e('nhac',f(6)+.05,.0); e('boing',f(6)+.05,.24,.8); e('servo',f(7)+.02,.2,1.3,.3); e('chuva' if 0 else 'moedas',f(8)+.04,.16,1.7,.5)
e('trombone',f(9)+.02,.0); e('whoosh',b(39.4),.22,1.1)
[e('pop',p(10,7)+.42+i*.13,.16,.9+.15*i) for i in range(3)]; e('ohh',f(10)+.05,.16,1,.6); e('grilo',f(11)+.02,.18,1.1,.35)
e('brilho',b(51.4),.2,1.2,.6); e('coro',b(50.6),.08,1.1,.5); e('moedas',f(13)+.1,.13,1.9,.4)
e('folhas' if 0 else 'papel',b(58.3),.18,.9,.4); e('blink' if 0 else 'bipe',f(14)+.06,.24,1.2,.2)
[e('tique',b(62.4+1.53*i)+.03,.26,.9+.1*i) for i in range(3)]
# DONG de novo
e('bipe',b(66.95),.18,1.4,.15); e('dong',b(69.5)+.09,.8); e('tombo',b(69.5)+.72,.24,1.1); e('tombo',b(69.5)+.84,.24,.95); e('baque',b(69.5)+1.02,.6,.8); e('ronco',b(69.5)+1.42,.34,1.1,1.2)
e('toque',f(16)+.04,.34,.9)
# a gravação
e('estatica',b(77.9)+.1,.24,1,.3); e('passo',b(80.3),.26,.8); e('patinhas',b(79.9),.0)
e('porta',p(18,2)+.14,.2,.8,.5); e('porta',f(18,4)+.05,.32,.95,.5); [e('porta',f(18)+.04+i*.07,.26,.85+.06*i,.4) for i in range(4)]; e('grave',f(18)+.2,.34)
[e('passo',b(89.7)+i*.347,.13,.8+.05*(i%2),.25) for i in (0,3,4,6,7,8)]; e('dundun',f(19)+.05,.26,.8)
e('whoosh',f(20,2)+.04,.24,.8); e('grave',f(20)+.06,.36); 
e('servo',f(21)+.0,.24,1.2,.3); e('estatica',f(21)+.03,.1,1.2,.2); e('servo',f(22)+.0,.28,.9,.4); e('estatica',f(22)+.03,.14,1,.25); e('riser',b(110.6),.22,.9,1.1)
e('impacto',f(23)+.05,.62,.9); e('coracao',f(23)+.4,.36,.85); e('coracao',b(114.6),.36,.9)
e('estatica',f(24)+.36,.42,1,.8)
# não vou dormir
e('dong',b(129.2)+.09,.85); e('ronco',b(130.75),.42,1,1.2); e('risco',b(131.9),.16,.9,.3); e('impacto',b(132.05)+.02,.42,1.1)
D=round(b(135),3); E=sorted([x for x in E if x[2]>0],key=lambda x:x[1])
json.dump({'_leia':"Gerado por gera_som.py. Efeito: [arquivo, instante em que o PICO soa (s), volume, velocidade opcional, duração máxima opcional]. 'assinatura': música fixa do canal, editada por scripts/assinatura.py; 1 batida = 0,5108 s a 1,25x. Silêncio de propósito: depois da badalada da batida 69,5 e de 110,6 a 122,2 (Era EU / Shhh). A música termina na batida 79 e o começo entra na 79: em laço, ela continua.",'duracao':D,'corte':D,'assinatura':{'velocidade':1.25,'duck':.48,'trechos':M},'efeitos':E},open('episodes/EP09/som.json','w'),ensure_ascii=False,indent=1)
print(len(E),'efeitos')
# efeitos colados em palavra que começa com vogal ou no ataque de uma palavra forte
import unicodedata
for n,t,v,*_ in E:
    for w in W:
        c=unicodedata.normalize('NFD',w['t'].lower())[0]
        if v>=.12 and ((c in 'aeiou' and len(w['t'])>2 and -.13<t-w['a']<.12) or (v>=.3 and 0<=t-w['a']<.08)): print('  perto:',n,t,v,w['t'],w['a'])
