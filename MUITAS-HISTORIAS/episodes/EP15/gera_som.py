"""Gera episodes/EP15/som.json a partir dos tempos das palavras. uso: python3 episodes/EP15/gera_som.py"""
import json,unicodedata
W=json.load(open('src/episodes/EP15/palavras.json')); BT=.6385/1.25
b=lambda n:n*BT
def p(l,i=0): return [w for w in W if w['l']==l][i]['a']
def f(l,i=-1): return [w for w in W if w['l']==l][i]['b']
E=[]
def e(n,t,v,*o): E.append([n,round(t,3),v,*o])
# [batida do episódio, batida da música, duração em batidas, LUFS, velocidade, abafado, fade final, telefone]
M=[[0,8,4.55,-22.5,1.25,0,.03],[6.55,12,9.2,-20.5,1.25,0,.03],[16.4,4,9.4,-20.5,1.25,0,.03],[26.3,14,2.9,-20.5,1.25,0,.02],[31.3,16,4.4,-20,1.25,0,.03],[36,0,2.7,-25,.9,.4,.03],[38.8,8,8.1,-20.5,1.25,0,.03],
[47,0,3.9,-24.5,.9,.3,.1],[58.6,12,3.1,-19.5,1.25,0,.02],[62.1,4,3.2,-22,1.25,0,.02],[65.6,16,3.9,-19.5,1.25,0,.02],[73.4,0,4.4,-24.5,.9,.3,.04],[78,0,4.4,-23,1.25,.2,.03],[85.1,8,10.9,-20.5,1.25,0,.03],
[96.4,0,1.9,-25,.9,.3,.04],[101.2,12,6,-20.5,1.25,0,.02],[107.6,16,5,-20.5,1.25,0,.03],[114.95,32.4,3.05,-12.5,1.25,0,.12],[118.4,12,13,-19,1.25,0,.03],[131.4,8,4.4,-21,1.25,0,.4],
[138.1,0,5.7,-26.5,.85,.5,.3],[152.45,75.1,2.7,-13,1.25,0,.15],[167.35,16,1.95,-18,1.25,0,.03],[169.4,4,3.4,-22.5,1.25,0,.03],[174,12,2.1,-20.5,1.25,0,.03],[177.4,4.2,3.8,-20.5,1.25,0,.005]]
# bloco 1
e('grave',p(0,7)+.28,.0); e('arrulho',f(0)+.06,.42,1.1,.7); e('pop',f(0)+.02,.0)
[e('asas',b(6.75)+i*.42,.2,1.2,.4) for i in range(4)]; e('boing',p(1,6)+.16,.42,1,.45); [e('asas',p(1,6)+.4+i*.3,.22-.03*i,1.1,.3) for i in range(4)]
e('dundun',p(2,1)-.02,.0); e('plim',p(2,1)+.16,.24,1.3,.4); e('arrulho',f(2,2)+.06,.0); e('boing',p(2,4)+.28,.34,1.2,.4); e('impacto',p(2,4)+.44,.3,1.4,.3)
e('caixa',p(3,4)+.16,.36,1.1,.8); [e('papel',p(3,4)+.12+i*.13,.16,1.3,.2) for i in range(3)]; e('brilho',p(3,6)+.12,.3,1.1,.9); e('gota',p(3,9)+.2,.3,1,.3); e('plim',p(3,9)+.36,.3,1.2,.5)
e('impacto',p(4,3)+.12,.2,1.3,.3); e('onda',p(4,4)+.14,.16,1.4,.6); e('boing',p(5,4)+.22,.3,.8,.5); e('grilo',f(5)+.3,.34,1,.7); e('grilo',f(5)+.95,.24,1,.5)
e('papel',p(6,4)-.06,.2,.9,.4); e('impacto',p(6,4)+.13,.5,1.1,.5); e('papel_conta',b(35.2)+.1,.22,1,.5)
e('riser',b(38.6),.16,1.2,1.0); e('porta',p(7,6)+.12,.4,1,.5); e('brilho',p(7,6)+.36,.3,.9,.9); e('dundun',p(7,6)+.14,.26,1.2,.5)
e('porta',p(8,1)+.1,.16,1.3,.4); e('porta',p(8,1)+1.2,.16,1.2,.3); e('trombone',f(8)+.12,.0); e('desliga',f(8)+.16,.2,1.2,.4)
# bloco 2
e('servo',p(9,3)+.15,.26,.8,.6); e('escorrega',p(9,4)+.5,.24,.7,.9); e('gota',b(53.7),.34,.9,.3); e('gota',b(54.1),.0)
e('grilo',f(10)+.35,.34,1,.6); e('impacto',p(11,1)+.12,.3,.9,.4); e('trovao',p(11,2)+.2,.24,1.3,.9); e('plim',p(12,0)+.24,.28,1.4,.4); e('voo',p(12,2)-.05,.14,1.2,.4)
e('whoosh',p(12,6)-.12,.18,1.1,.3); e('coro',p(12,6)+.6,.4,1,1.5); e('brilho',p(12,6)+.55,.22,.9,.9)
e('martelo',p(13,0)+.1,.5); e('martelo',p(13,2)+.12,.5); e('martelo',f(13)+.12,.42)
e('coracao',p(14,6)-.14,.0); e('barriga',f(14)+.03,.0); e('barriga',p(14,6)+.46,.62,1,1.1); e('lambida',b(77.5),.0)
e('voo',b(78.4),.18,1,.7); e('espreme',b(82),.2,.8,.5); e('boing',b(82.78),.44,1.2,.4); e('ohh',b(83.2),.0); e('nhac',b(83.6),.9,.9); e('impacto',b(83.62),.36,.8,.4); [e('mastiga',b(84.5)+i*.0,.34,1,.5) for i in range(1)]
e('mastiga',f(16)+.0,.3,1,.6); e('papel',b(88.3)+.22,.2,.8,.4); e('tombo',b(88.3)+.3,.2,1.2,.3); e('caneta',p(17,5)+.16,.0)
e('voo',p(17,8)-.1,.16,1.3,.4); e('poof',p(17,8)+.16,.34,1.2,.3); e('poof',p(17,10)+.12,.46,1,.5); e('plim',f(17)+.05,.26,1,.4)
# bloco 3
e('grilo',f(18)+.08,.0); e('voo',p(19,2)+.12,.22,1.1,.5); e('tombo',p(19,5)+.12,.46,1,.4); e('riser',p(20,1)-.05,.14,1.3,.9); e('martelo',p(20,1)+.14,.7,.9); e('martelo',p(20,1)+.42,.0)
e('erro',f(20)+.03,.2,1.1,.3); e('impacto',p(21,3)+.14,.34,1.1,.4); e('ohh',f(21)+.04,.24,1,.5)
[e('espreme',b(115.4)+i*.62,.16+.05*i,.9-.1*i,.5) for i in range(3)]; e('coracao',b(115.8),.26,.9,.6); e('coracao',b(117),.32,1,.6)
e('porta',b(118.38),.0); e('impacto',b(118.4)-.03,.0); e('porta',p(23,0)+.14,.6,.9,.5); e('impacto',p(23,0)+.15,.4,.9,.5)
[e('patinhas',b(121)+i*.4,.1,1.3,.4) for i in range(3)]; e('apito',p(24,4)+.14,.0); e('fanfarra',p(24,4)+.5,.34,1.1,1.6); e('fita',p(24,4)+.14,.2,1.2,.4); [e('foto',p(24,4)+.5+i*.21,.12,1+.1*i,.2) for i in range(3)]
e('festa',p(25,2)+.4,.34,1,2.4); [e('tombo',b(126+i)+.0,.12,1.2,.25) for i in range(6)]; e('carimbo',p(26,4)+.24,.0); e('carimbo',p(26,2)+.32,.34,1,.35); [e('passo',b(134.9)+i*.32,.1,1) for i in range(8)]
# bloco 4
[e('pop',p(27,3)+.2+i*.17,.09,1.7+.1*(i%3),.15) for i in range(8)]; e('gota',p(28,2)+1.2,.24,.8,.3); e('papelao',p(29,1)-.18,.26,1.2,.3); e('arrulho',f(29)+.35,.4,.9,.8); e('mastiga',f(29)+1.0,.2,1.1,.5)
e('chafariz',b(159.3),.2,1,3.0); e('sirene',f(30)+.05,.34,1,1.0); e('scratch',p(30,4)+.34,.3,1,.4); [e('caneta',b(160.95)+i*.2,.0,1.1,.2) for i in range(2)]
[e('patinhas',f(32)+.1+i*.3,.3,1.1,.35) for i in range(4)]; e('gota',f(32)+.6,.24,1.2,.2); e('gota',f(32)+.85,.24,1.4,.2)
e('caixa',p(33,3)+.2,.3,1,.8); e('papel',p(34)+.12,.16,1.4,.3); e('impacto',p(34,3)+.14,.3,1.2,.3); e('plim',p(34,3)+.4,.4,1.5,.5); e('asas',p(35,1)+.2,.34,.7,.7); e('grave',b(179.5),.3,.9,1.0)
D=round(b(181.2),3); E=sorted([x for x in E if x[2]>0],key=lambda x:x[1])
json.dump({'_leia':"Gerado por gera_som.py. Efeito: [arquivo, instante em que o PICO soa (s), volume, velocidade opcional, duração máxima opcional]. 'assinatura': música fixa do canal, editada por scripts/assinatura.py; 1 batida = 0,5108 s a 1,25x. Silêncio de propósito: antes de 'POMBO', depois de 'PROMOÇÃO', no branco do Leleco, depois de 'DIVIDIU' e na chegada do guarda. O fim da música cai na batida 8, que é onde o vídeo recomeça.",'duracao':D,'corte':D,'assinatura':{'velocidade':1.25,'duck':.48,'trechos':M},'efeitos':E},open('episodes/EP15/som.json','w'),ensure_ascii=False,indent=1)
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
