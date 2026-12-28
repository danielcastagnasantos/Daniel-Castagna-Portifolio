"""Gera episodes/EP14/som.json a partir dos tempos das palavras. uso: python3 episodes/EP14/gera_som.py"""
import json,unicodedata
W=json.load(open('src/episodes/EP14/palavras.json')); BT=.6385/1.25
b=lambda n:n*BT
def p(l,i=0): return [w for w in W if w['l']==l][i]['a']
def f(l,i=-1): return [w for w in W if w['l']==l][i]['b']
E=[]
def e(n,t,v,*o): E.append([n,round(t,3),v,*o])
# [batida do episódio, batida da música, duração em batidas, LUFS, velocidade, abafado, fade final, telefone]
M=[[0,8,3.25,-22.5,1.25,0,.03],[3.35,12,4.1,-21.5,1.25,0,.02],[8.75,4,4.8,-21.5,1.25,0,.03],[13.75,0,4.4,-25.5,.9,.4,.04],[19.05,16.75,6.15,-20.5,1.25,0,.03],[26.55,12,3.2,-20.5,1.25,0,.03],[30.55,16,4.2,-20.5,1.25,0,.03],
[36,0,9.05,-25.5,.9,.4,.05],[45.2,8,4.1,-20,1.25,0,.03],[49.7,0,4,-26.5,.85,.5,.12],[56.7,16,9.65,-20.5,1.25,0,.015],[72,12,2.75,-19.5,1.25,0,.02],[77.05,8,5.7,-21,1.25,0,.015],[85.5,31.3,4.3,-12.5,1.25,0,.12],
[90,0,4.7,-26.5,.85,.5,.3],[95.1,4,8.9,-26.5,.85,.5,.15],[104.6,0,7,-27,.85,.5,.5],[116.3,12,1.75,-20.5,1.25,0,.02],[125.2,16,3.65,-19,1.25,0,.015],[133.7,4,6.6,-20,1.25,0,.03],[140.5,0,4.7,-24.5,1.25,.25,.04],
[149.25,75,4.25,-12.5,1.25,0,.12],[154.2,8,6.6,-24.5,1.25,.3,.03],[161.1,12,1.6,-20.5,1.25,0,.03],[164.4,4,4.7,-24,1.25,.25,.03],[170.4,8,6.6,-24,1.25,.25,.05],[177.2,63.7,5.95,-12.5,1.25,0,.1],[184.35,0,3.9,-26,.9,.4,.03],[188.4,5.1,2.9,-20.5,1.25,0,.005]]
# bloco 1
e('dingdong',b(2.86),.34,1.15,.5); e('espreme',p(1,5)-.06,.34,1,.9); e('pop',p(1,5)+.12,.4,.7,.3); e('tombo',p(1,5)+.5,.42,1.1,.5); e('whoosh',p(2,1)+.1,.08,1.2,.3)
e('papel',p(3,3)+.2,.26,1.2,.35); [e('passo',b(11)+i*.15,.0) for i in range(2)]; e('papel',p(4,3)+.16,.11,1.1,.3); e('papel',p(4,3)+.36,.11,1.25,.3); e('grilo',b(15.95),.14,1,.5)
e('dingdong',f(4)-.03,.62); e('pop',f(4)+.3,.14,1.4,.2); [e('passo',b(19.4)+i*.09,.1,1.6) for i in range(4)]
e('whoosh',p(5,2)+.12,.2,1,.35); e('freada',b(22.3)+.02,.0); e('gesso',p(6,5)+.12,.5); 
e('plim',b(26),.7); e('whoosh',b(26)+.12,.28,1,.4); e('tombo',b(26)+.46,.46); e('dinheiro_some',f(7)+.05,.3,1.2,.7); e('papel',p(7,3)+.1,.16,1.4,.3)
e('plim',b(30),.7,.94); e('whoosh',b(30)+.12,.28,.95,.4); e('tombo',b(30)+.46,.46,.95); e('seringa',p(8,3)+.12,.2,1.5,.4); e('ronco',f(8)+.35,.2,1.2,.6)
e('plim',b(34.95),.6,.8); [e('passo',b(35.6)+i*.2,.1,.9) for i in range(3)]; e('papelao',p(10,2)+.12,.3,.9,.5); e('pop',p(10,2)+.62,.16,.8,.25); e('dingdong',f(10)+.05,.22,1,.9)
# bloco 2
[e('tombo',b(45.25)+i*.11,(.11,.36,.44)[i],1.3-.12*i,.35) for i in range(3)]; e('boing',f(11)+.05,.24,.9,.5); [e('passo',b(54.65)+i*.27,.34-.032*i,1.05) for i in range(8)]
e('gesso',p(13,2)+.12,.34,1.2,.4); e('brilho',p(13,2)+.26,.24,1.1,.6); e('moedas',p(14,2)+.12,.28,1.1,.9); e('papel',p(14)+.02,.2,1.2,.3)
e('whoosh',p(15,2)+.05,.2,1.1,.3); e('tombo',p(15,2)+.34,.4,.8,.5); e('ronco',b(65.4),.22,1.1,.7)
e('coracao',b(69.9),.34,.9,.7); e('coracao',b(71),.38,.9,.6)
e('dundun',f(17)+.05,.3,1.1,.5); e('porta',b(74.85),.5,1.1,.5); e('bipe',b(75.6),.26,.8,.25); e('bipe',b(76.3),.26,.75,.25); [e('passo',b(75.05)+i*.12,.08,1.7) for i in range(6)]
[e('tique',b(77.15)+i*.11,.18,1.2+.1*(i%3)) for i in range(18)]; e('whoosh',p(19,3)+.12,.22,1.2,.3); e('bipe',p(19,3)+.22,.42,1,.3); e('gelo',p(19,4)+.22,.4,1,1.1); e('voo',b(84.4),.14,1,.7)
e('poof',b(88.3),.3,1.3,.3); e('mamute',b(85.2),.62,1.1,1.0); [e('talher',b(86.2)+i*.13,.05,1.8,.12) for i in range(8)]
e('desliga',b(90)-.02,.3,.8,.6); [e('dinheiro_some',p(20,3)+t,.2,.9-.1*i,.8) for i,t in enumerate((.25,.7,1.15))]
# bloco 3
e('coracao',b(112.6),.24,.8,.7); e('coracao',b(113.9),.3,.85,.7); e('coracao',b(114.9),.36,.95,.5); [e('passo',p(25,3)+.12+i*.13,.32,1.15+.08*(i%2)) for i in range(7)]; e('whoosh',p(25,3)+.05,.22,.9,.4)
e('grave',b(118.15),.3,.8,1.2); [e('pedra',b(121.2),.0)]; e('riser',b(125.1),.2,1.2,.8); e('whoosh',f(27)-.02,.3,.8,.5)
z=(b(128.9)-b(125.2))/5
[e('tombo',b(125.2)+z*(k/3),.3+.05*(k%3),1.3-.03*k,.3) for k in range(1,15)]; e('escada',b(126.6),.36,1.1,1.6); e('gesso',b(128.75),.6,.9,.5); e('impacto',b(128.92),.7); [e('talher',b(129.05)+i*.2,.0) for i in range(2)]
e('brilho',p(29)-.12,.0); e('boing',f(29)+.03,.4,1.1,.5); [e('boing',b(135.9)+i*.5,.18,1.3,.3) for i in range(1)]
[e('poof',b(137.2)+t,.4,1+.1*i,.4) for i,t in enumerate((.1,.42,.76))]; e('gesso',b(137.2)+.16,.2,1.2,.3); e('papel',b(137.2)+.5,.24,1.2,.3); e('brilho',b(137.2)+.95,.4,1,.9); e('ohh',b(139),.0)
# bloco 4
e('passo',b(140.7),.2); [e('passo',b(145)-.1+i*.0,.0) for i in range(1)]; e('passo',f(31)-.1,.5,.8); e('brilho',b(148.6),.26,.9,.8)
e('papelao',b(150.6),.16,.8,.5); [e('pop',p(32,3)+.14+i*.1,.16,1.2-.1*i,.2) for i in range(3)]; e('servo',b(158.3)+.1,.0)
e('impacto',b(161),.62,1.2,.4); e('gelo',b(161)+.06,.3,1.4,.4); e('plim',b(161.5),.6); e('pop',b(162.7)+.05,.3,.9,.25); e('dundun',f(34)+.05,.24,1.2,.5)
e('pop',p(36,3)+.14,.22,1.2,.2); [e('pop',p(36,3)+.4+i*.17,.1,1.6+.15*(i%2),.15) for i in range(4)]; e('risada',f(36)+.02,.2,1.1,.7)
[e('passo',b(177.7)+i*.255,.12,1.1) for i in range(5)]; e('porta',b(180.95),.3,1.6,.3); [e('caneta',b(181.3)+i*.19,.34,1.2+.12*(i%2),.2) for i in range(4)]
e('plim',b(183.2),.8); e('dundun',b(183.55),.26,1,.5); e('servo',b(184.05),.0)
[e('toctoc',b(188.35)+.0+i*.37,.55+.06*i,1.05-.05*i,.32) for i in range(3)]
D=round(b(191.3),3); E=sorted([x for x in E if x[2]>0],key=lambda x:x[1])
json.dump({'_leia':"Gerado por gera_som.py. Efeito: [arquivo, instante em que o PICO soa (s), volume, velocidade opcional, duração máxima opcional]. 'assinatura': música fixa do canal, editada por scripts/assinatura.py; 1 batida = 0,5108 s a 1,25x. Silêncio de propósito: em 'E era EU', depois de 'FILHA?', depois de 'Só mais uma VEZ', no alto da escada e em 'Sem MIM?'. O fim da música cai na batida 8, que é onde o vídeo recomeça.",'duracao':D,'corte':D,'assinatura':{'velocidade':1.25,'duck':.48,'trechos':M},'efeitos':E},open('episodes/EP14/som.json','w'),ensure_ascii=False,indent=1)
print(len(E),'efeitos')
# efeitos colados em palavra que começa com vogal ou no ataque de uma palavra forte
for n,t,v,*_ in E:
    for w in W:
        c=unicodedata.normalize('NFD',w['t'].lower())[0]
        if v>=.12 and ((c in 'aeiou' and len(w['t'])>2 and -.13<t-w['a']<.12) or (v>=.3 and 0<=t-w['a']<.08)): print('  perto:',n,t,v,w['t'],w['a'])
