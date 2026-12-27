"""Gera episodes/EP12/som.json a partir dos tempos das palavras. uso: python3 episodes/EP12/gera_som.py"""
import json,unicodedata
W=json.load(open('src/episodes/EP12/palavras.json')); BT=.6385/1.25
b=lambda n:n*BT
def p(l,i=0): return [w for w in W if w['l']==l][i]['a']
def f(l,i=-1): return [w for w in W if w['l']==l][i]['b']
E=[]
def e(n,t,v,*o): E.append([n,round(t,3),v,*o])
# [batida do episódio, batida da música, duração em batidas, LUFS, velocidade, abafado, fade final]
M=[[0,79,5.6,-19,1.25,0,.03],[5.6,8,13.9,-21,1.25,0,.03],[22.7,12,7.45,-21.5,1.25,0,.03],[30.2,0,3.1,-21.5,1.25,0,.06],[35.2,0,4.35,-25,.85,.5,.1],[41.75,16,9.4,-21,1.25,0,.05],[51.2,4,9.6,-24,.95,.25,.1],
[61.3,31.3,4.4,-12.5,1.25,0,.12],[66.4,0,7.9,-24.5,.9,.4,.1],[74.4,8,14.4,-25.5,.85,.5,.1],[91.6,4,5.1,-26,.85,.5,.1],[96.9,12,7.3,-19.5,1.25,0,.02],[109.2,0,4.4,-24,1.25,.3,.12],
[125,8,11.15,-21.5,1.25,0,.05],[136.2,16,12.95,-20.5,1.25,0,.03],[149.2,12,8.45,-20,1.25,0,.03],[157.7,0,3.45,-23,1.25,.15,.03],[161.2,8,6.45,-20,1.25,0,.03],[167.7,4,5.75,-21.5,1.25,0,.03],[173.5,16,9.2,-22,1.25,0,.02],[185.35,77.35,1.65,-17,1.25,0,.02]]
e('papel',f(0)+.08,.2,1.1,.4); [e('papel',b(5.6)+.08+i*.26,.13,1+.06*i,.22) for i in range(7)]
e('fita',b(9.7)+.2,.2,1.2,.35); e('brilho',f(2)+.06,.2,1.1,.4); e('patinhas',b(12.3),.14,1,.4); e('boing',f(3)+.08,.24,1.2,.25)
e('porta',b(19.5)+.14,.4,1.1,.4); e('monstro',b(19.5)+.42,.72); e('impacto',b(21.7),.6); e('papel',b(21.7)+.16,.24,1.1,.3)
e('vilao',b(22.7)+.08,.0); e('coracao',p(5,4)-.62,.0); e('riser',p(5,4)-.02,.13,1.2,.7); e('scratch',f(5)+.1,.26,1.2,.3)
e('talher',b(27.4),.2); e('servo',b(27.2)+.55,.1,1,.5)
e('porta',b(30.2)+.06,.34,1.1,.4); e('tempo_para',f(7)+.3,.34,1.1,.8); e('blink',f(7)+1.2,.24)
e('papel',b(35.2)+.04,.26,1,.4); e('grave',f(8)+.06,.5,1,1.0); e('whoosh',b(40.3)+.14,.3,.9)
e('whoosh',b(41.75),.34,1.2,.3); e('brilho',b(44.2)+.04,.24,1.1,.4); [e('foto',b(51.2)+.04+i*.52,.16,1+.06*i,.2) for i in range(4)]
e('fita',f(12)+.24,.5,1,.5); e('terror',f(12)+.5,.2,1.1,.8)
[e('passo',b(61.3)+i*.263,.2,1.1+.05*(i%2)) for i in range(9)]; e('panico',b(61.3)+.1,.12,1.1,.5); e('porta',b(66.35),.7,.9); e('impacto',b(66.35)+.01,.4,1.1)
e('notif',p(14,5)-.12,.0); e('bipe',b(74.4)-.03,.22,1,.2); e('estatica',b(74.4)+.05,.14,1,.25); e('estatica',b(83.6)+.04,.12,1,.2)
e('dundun',f(17,1)+.05,.22,1,.6); e('risco',f(17)+.06,.24,1,.4)
[e('toctoc',b(n),v) for n,v in ((89.5,.7),(90.25,.76),(91,.84))]; e('parede',p(18,1)+.0,.0); e('servo',p(18,1)-.22,.16,.6,.45)
e('whoosh',p(19,2)-.14,.22,1.2,.3); e('pratos',b(100.2)+.05,.0); e('controle_cai',b(100.2)+.05,.0); e('talher',b(100.2)+.06,.5,1.2,.5); e('voo',b(100.9),.24,1.2,.6)
[e('passo',b(101.8)+i*.238,.22,1.15+.05*(i%2)) for i in range(5)]
e('papelao',b(104.25),.95); e('impacto',b(104.25)+.01,.5,1.1); e('tombo',b(104.25)+.16,.2); e('escorrega',f(21)+.1,.24,1.1,.6)
e('papelao',b(109.2)+.12,.0); e('toctoc',b(109.2)+.12,.36,1.4); e('toctoc',b(109.2)+.36,.4,1.4); e('fita',f(22)+.05,.36,.9,.45)
e('parede',b(114.2),.3,.8,.6); e('riser',b(115.4),.16,1,.8); e('cenario_cai',b(115.6),.95); e('impacto',b(115.6)+.02,.6,.8); [e('mastiga',b(117.1)+i*.32,.2,1,.28) for i in range(2)]
e('claquete',b(124.0),.8); e('boing',f(25)+.08,.24,1,.3); e('papel',b(129.0),.2,1,.3); e('digitando',b(134.75),.0); e('risco',b(134.9),.2,1.1,.45); e('ohh',b(135.6),.2,1.1,.6)
[e('papel',b(136.2)+.08+i*.12,.12,.9+.07*i,.2) for i in range(6)]; e('desliga',p(28,4)-.1,.0); e('bipe',f(28)+.04,.2,.8,.25)
[e('moedas',p(29,2)+.1,.22,1.1,.6)]; e('impacto',b(148.75),.6,1.1); e('brilho',b(148.95),.36,1,.6)
[e(n,b(149.2+1.25*i)+.05,v,s,.4) for i,(n,v,s) in enumerate((('terror',.2,1.2),('vilao',.24,1.2),('monstro',.34,1.2),('latido',.26,1)))]; e('coro',p(30,9)+.4,.18,1.1,.9)
e('panico',b(157.7)+.05,.0); e('coracao',f(31)+.1,.26,1.1,.3); [e('pop',p(32,0)+.03+i*.085,.2,1+.1*i,.12) for i in range(1,5)]; e('festa',f(32,0)+.06,.24,1,1.0); e('monstro',f(32)+.1,.6,1.05)
[e('carimbo',p(33,4)+.03+i*.09,.16,1+.06*i,.12) for i in range(5)]; e('latido',f(33)+.14,.2,.9,.4)
e('scratch',f(34,0)+.1,.0); e('whoosh',p(34,7)-.1,.18,1.1,.3); e('papel',f(34)+.02,.36,1,.3)
e('impacto',b(182.75),.66,1.1); e('poof',b(182.8),.4); e('brilho',b(183.2),.3,1,.8); e('tempo_volta',b(184.1),.22,1,.8)
D=round(b(187),3); E=sorted([x for x in E if x[2]>0],key=lambda x:x[1])
json.dump({'_leia':"Gerado por gera_som.py. Efeito: [arquivo, instante em que o PICO soa (s), volume, velocidade opcional, duração máxima opcional]. 'assinatura': música fixa do canal, editada por scripts/assinatura.py; 1 batida = 0,5108 s a 1,25x. Silêncio de propósito: depois de 'Você mora SOZINHA' (20 a 21 s) e quando o céu cai (59 a 62 s). A música termina na batida 79 e o começo entra na 79: em laço, ela continua.",'duracao':D,'corte':D,'assinatura':{'velocidade':1.25,'duck':.48,'trechos':M},'efeitos':E},open('episodes/EP12/som.json','w'),ensure_ascii=False,indent=1)
print(len(E),'efeitos')
# efeitos colados em palavra que começa com vogal ou no ataque de uma palavra forte
for n,t,v,*_ in E:
    for w in W:
        c=unicodedata.normalize('NFD',w['t'].lower())[0]
        if v>=.12 and ((c in 'aeiou' and len(w['t'])>2 and -.13<t-w['a']<.12) or (v>=.3 and 0<=t-w['a']<.08)): print('  perto:',n,t,v,w['t'],w['a'])
