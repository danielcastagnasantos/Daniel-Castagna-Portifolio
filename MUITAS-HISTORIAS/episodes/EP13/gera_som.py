"""Gera episodes/EP13/som.json a partir dos tempos das palavras. uso: python3 episodes/EP13/gera_som.py"""
import json,unicodedata
W=json.load(open('src/episodes/EP13/palavras.json')); BT=.6385/1.25
b=lambda n:n*BT
def p(l,i=0): return [w for w in W if w['l']==l][i]['a']
def f(l,i=-1): return [w for w in W if w['l']==l][i]['b']
E=[]
def e(n,t,v,*o): E.append([n,round(t,3),v,*o])
# [batida do episódio, batida da música, duração em batidas, LUFS, velocidade, abafado, fade final, telefone]
M=[[0,8,2.95,-22.5,1.25,0,.04],[4.35,12.35,6.65,-21,1.25,0,.03],[12.2,4,3.25,-21,1.25,0,.03],[16.4,0,7.7,-25,.9,.4,.1],[26.9,16,5.4,-20.5,1.25,0,.03],[32.3,12,6.1,-20,1.25,0,.03],[38.4,4,2.25,-23.5,1.25,.3,.06],
[42.3,8,9.65,-22,1.25,0,.03],[54.4,0,4.4,-25,.9,.35,.08],[58.9,16,8.4,-21,1.25,0,.03],[67.4,12,3.3,-20,1.25,0,.02],[71.8,0,3.15,-25,.85,.5,.05],[76.35,31.3,4.4,-12.5,1.25,0,.12],
[81,0,5.3,-25.5,.85,.5,.08],[86.4,4,3.6,-23.5,1.25,.2,.03],[92,0,8.7,-25.5,.85,.5,.1],[100.8,12,3.4,-23,1.25,.15,.06],[104.4,4,5.6,-25,.85,.4,.15],[110.1,0,2.3,-28,.85,.5,.3],
[115.8,8,8.25,-21.5,1.25,0,.02],[125.4,16,6.2,-19.5,1.25,0,.03],[131.7,0,10.5,-26,.85,.5,.15],[142.3,4,3.2,-23.5,1.25,.2,.04],[148.25,67.15,2.7,-14.5,1,0,.12],[151,4,5.4,-25,1.25,.5,.04],[156.6,0,3.15,-25,.85,.5,.04],
[160.4,8,8.62,-22,1.25,0,.01],[169.25,0,5.2,-17.5,1.25,0,.03,1],[174.4,5.15,2.3,-18.5,1.25,0,.1],[176.7,0,7,-24.5,.95,.25,.12],[184.2,63.7,5.95,-12.5,1.25,0,.12]]
# bloco 1
e('seringa',1.08,.17,1.6,.6); o=p(0,6); e('pop',o+.0,.11,.9,.3); e('cascata',o+.24,.3,1.3,.7); e('impacto',o+.22,.4,1.2,.4); e('tombo',b(4.35)+.44,.62); e('talher',b(8.9)+.24,.12,1.3,.4)
e('dundun',f(2)+.05,.24,1.1,.5); e('papel',p(3,1)+.1,.34,1,.4); e('fita',p(3,1)+.24,.18,1.2,.35); e('whoosh',b(14.1)+.1,.26,1.2,.35)
e('toque',b(15.5)+.03,.42,1.15,.36); e('bipe',b(16.28)+.02,.36,.9,.25); e('servo',p(4,10)-.12,.26,1.1,.4); [e('tique',b(23.05)+i*.25,.2) for i in range(4)]
e('boing',p(5,3)+.1,.5,1,.6); e('blink',p(5,3)+.42,.24); [e('foto',p(6,i)+.09,.28,1+.08*j,.25) for j,i in enumerate((2,4,5))]
e('porta',b(32.32)+.0,.5); [e('passo',b(32.9)+i*.2,.2,1.1+.06*(i%2)) for i in range(10)]; e('whoosh',b(34.4)+.05,.24,1.1,.35)
e('pop',p(10,1)+.15,.16,1.3,.2); e('brilho',p(10,1)+.3,.16,1.1,.5); e('pop',p(11)+.1,.3,.7,.25); e('tombo',p(11)+.52,.14,1.5,.3); [e('passo',b(40.8)+i*.21,.12,1.15) for i in range(6)]
# bloco 2
e('grilo',b(42.4),.16,1,2.2); e('pop',p(12,5)+.26,.26,1,.2); e('tombo',p(12,8)+.1,.34,1.5,.35); e('blink',f(12)+.06,.2); e('bipe',b(47.3)+.1,.2,1.1,.2); e('servo',b(47.3)+.34,.34,1,.5); e('servo',p(13,3)+.1,.3,.8,.5); e('boing',p(13,5)+.15,.32,1.1,.4)
e('impacto',p(14,1)+.1,.3,1.3,.35); e('impacto',b(53.72)+.01,.55,1.5,.3); e('boing',p(15)-.03,.3,1.3,.35); e('boing',p(15,2)-.02,.11,1.4,.3); e('buzina',f(15)+.03,.32,1,.35)
e('freada',b(59.45),.6); e('van_porta',b(60.15)+.22,.6); e('servo',p(16,2)+.26,.2,1.3,.3); e('porta',b(62.86)+.02,.3,1.6,.25)
e('estatica',b(63.7),.1,1.3,.3); e('erro',p(17,6)+.15,.3,1.1,.35); e('fita',p(18,3)+.14,.56,1,.4); e('carimbo',b(70.75)+.01,.72); e('plantao_tv',b(70.95),.2,1.3,.5)
[e('tique',b(72)+i*.24,.26) for i in range(3)]; [e('tique',b(73.5)+i*.12,.22,1.2) for i in range(6)]; e('dong',f(19)+.03,.6)
e('tique',b(76.18),.6,.8); [e('chave_geral',b(n)+.08,.5,sp) for n,sp in ((76.55,1.1),(78.05,1),(79.55,.9))]; e('desliga',b(79.55)+.28,.4)
# bloco 3
[e('passo',b(81.75)+i*.12,.11,1.3) for i in range(4)]; e('van_porta',b(82.2)+.1,.3,1.3,.5); e('blink',b(82.95),.3); e('eletrico',p(20,7)+.15,.26,1.1,.35); e('digitando',b(84.4),.16,1.2,.45); e('brilho',b(85.4),.4,1,.5)
e('tombo',p(21)-.02,.34,1.6,.3); e('notif',p(21,1)+.14,.24,1,.4); e('erro',f(21)+.05,.36,.9,.4)
e('bipe',b(92)+.02,.24,.9,.25); [e('foto',b(n)+.01,.42,sp,.3) for n,sp in ((94,1),(94.8,1.1),(95.6,1.2))]; e('grave',b(95.6)+.05,.3,1,.4); e('bipe',p(23,1)+.21,.3,1.2,.2); e('bipe',p(24,2)+.21,.3,1,.2)
[e('papelao',t,.24,1.5,.3) for t in (b(100.9),b(101.6),b(102.3)+.06)]; e('whoosh',b(103.1),.2,.9,.4)
[e('tique',p(26,2)-.02+i*.085,.11,1.3) for i in range(6)]; e('bipe',b(106.77),.22,.8,.25); e('carimbo',p(26,7)+.09,.3,1.1); e('subida',b(108.9),.14,1,.7)
[e('passo',b(110.2)+i*.26,.07,1.2) for i in range(5)]; e('tombo',p(27,3)+.52,.12,1.6,.3); e('gota',b(114.4),.0); e('gota',b(115.5)+.01,.6); e('tique',b(115.5)+.05,.6,.7); e('bipe',b(115.66),.3,.7,.25)
e('impacto',p(28)+.1,.36,.9,.5); [e('erro',b(116.85)+i*.5,.17,1.2,.24) for i in range(2)]; e('onibus',b(119.9),.11,1.2,1.4); e('tique',b(118.4)+.04,.42,.8); e('erro',b(118.4)+.18,.14,.9,.3); [e('tombo',b(120.2)+i*.3,.26,1.2+.2*i,.35) for i in range(3)]
e('freada',b(122.95),.42,1.1,.7); e('voo',b(123.85),.26,1.3,.45); q=p(29,10)+.41; e('porta',q,.7,.85); e('impacto',q+.02,.7)
# bloco 4
e('fanfarra',b(125.5),.3,1.1,1.0); e('poof',p(30)+.1,.34); e('whoosh',p(30,3)-.06,.11,1.2,.2); e('impacto',p(30,3)+.14,.5,1.1,.5); e('papel',b(129.4)-.03,.28,1,.35); e('caixa',f(30)-.12,.26,1.1,.5); e('grave',b(131.85),.36,.9,.8); e('risco',b(132.1),.26,1,.35)
e('whoosh',p(31,1)-.14,.18,.9,.3); e('tombo',p(31,1)+.09,.16,1.6,.25); e('whoosh',b(136.05),.12,1.2,.3); e('servo',b(137.2),.0)
e('caneta',b(138.75)+.1,.42,.7,.4); [e('caneta',b(139.95)+i*.158,.4,1.35+.12*(i%2),.17) for i in range(5)]; e('whoosh',b(142.25),.26,1.2,.3); e('papel',b(142.3)+.03,.28,1.1,.3); e('trombone',f(32)+.02,.16,1.3,.6)
e('impacto',p(33,1)+.1,.3,1.2,.4); e('whoosh',b(148.15),.3,1.2,.3); e('brilho',b(148.35),.42,1,.8)
[e('servo',b(151.1)+i*.286,.13,1.3,.2) for i in range(4)]; e('notif',p(34,1)-.1,.24,1.1,.35); e('fita',p(34,6)+.1,.36,1.1,.35)
e('blink',b(156.75),.34); [e('coracao',b(157.5)+i*.0,.34,1,.6) for i in range(1)]; e('caneta',b(158.45),.6,.8,.35); e('caneta',b(158.85),.6,.9,.32); e('impacto',b(159.85),.66,1.2); e('carimbo',b(159.86),.4)
e('bipe',b(160.45),.2,1.2,.2); e('erro',b(161.22),.26,.9,.3); e('erro',f(35)+.04,.16,.8,.3); e('desliga',f(36)+.03,.34,1.2,.4); e('blink',f(36)+.12,.3); [e('whoosh',b(169.75)+i*.12,.2,1.1+.2*i,.25) for i in range(2)]; e('boing',b(170.57),.4,1,.6)
[e('pop',b(172.3)+.03+i*.08,.2,.9+.2*i,.15) for i in range(2)]; e('controle_cai',b(173.55),.3,1.1,.4); e('chave_geral',p(37,4)-.05,.34,1); e('tique',b(174.06),.4,.9)
e('pop',p(38,2)+.15,.18,1.2,.2); e('brilho',p(38,2)+.75,.2,1.1,.5); e('gota',b(181.55),.14,.8)
[e('passo',b(185.3)+i*.2,.18) for i in range(4)]; e('papel',b(186.5)+.05,.3,1,.3); e('dundun',b(187.5)+.02,.2,1.2,.5); e('tombo',b(188.95)+.44,.7)
D=round(b(190.25),3); E=sorted([x for x in E if x[2]>0],key=lambda x:x[1])
json.dump({'_leia':"Gerado por gera_som.py. Efeito: [arquivo, instante em que o PICO soa (s), volume, velocidade opcional, duração máxima opcional]. 'assinatura': música fixa do canal, editada por scripts/assinatura.py; 1 batida = 0,5108 s a 1,25x. Silêncio de propósito: em 'TÁ!', em 'DOIS?', depois do segundo 'TÁ' e antes de MINHA MÃE. Quando a atendente trava, a música de espera é a própria assinatura com som de telefone; ela abre em 'Eu tenho MÃE'.",'duracao':D,'corte':D,'assinatura':{'velocidade':1.25,'duck':.48,'trechos':M},'efeitos':E},open('episodes/EP13/som.json','w'),ensure_ascii=False,indent=1)
print(len(E),'efeitos')
# efeitos colados em palavra que começa com vogal ou no ataque de uma palavra forte
for n,t,v,*_ in E:
    for w in W:
        c=unicodedata.normalize('NFD',w['t'].lower())[0]
        if v>=.12 and ((c in 'aeiou' and len(w['t'])>2 and -.13<t-w['a']<.12) or (v>=.3 and 0<=t-w['a']<.08)): print('  perto:',n,t,v,w['t'],w['a'])
