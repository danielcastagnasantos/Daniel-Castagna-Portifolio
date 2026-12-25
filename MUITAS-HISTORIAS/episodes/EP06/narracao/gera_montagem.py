"""Gera montagem.json e tempos_originais.json do EP06 (ritmo e pausas num lugar só). Batida da música a 1,25x: 0,5108 s."""
import json,os
AQUI=os.path.dirname(os.path.abspath(__file__)); N,Z,M,V,O='narrador','zeca','morte','vo','narrador_onze' # O: frase de abertura regravada com 'onze' destacado
def tempos(s): # "palavra:ini:fim …"
    return [[w,float(a),float(b)] for w,a,b in (x.rsplit(':',2) for x in s.split())]
T={O:tempos("Essa:0.02:.16 semana,:.16:.64 eu:.98:1.06 já:1.06:1.22 morri:1.22:1.82 onze:2.55:2.93 vezes.:2.95:3.58"),
N:tempos("Essa:0.03:.16 semana,:.16:.6 eu:.88:.98 já:.98:1.08 morri:1.08:1.36 onze:1.36:1.66 vezes.:1.66:2.3 E:2.68:2.8 hoje:2.8:2.92 é:2.92:3.02 terça.:3.02:3.54 Teve:3.93:4.08 raio.:4.08:4.6 Teve:4.86:4.98 bigorna.:4.98:5.64 Teve:5.95:6.06 um:6.06:6.14 tubarão…:6.14:6.66 no:6.78:7.04 meu:7.04:7.16 BANHEIRO.:7.16:7.84 Toda:8.18:8.46 vez,:8.46:8.8 ela:8.9:9.2 aparece.:9.2:9.83 Aí:10.1:10.34 ela:10.34:10.48 apelou.:10.48:10.92 Mandou:11.08:11.38 DOIS:11.38:11.74 pianos.:11.74:12.35 Até:12.64:12.84 que:12.84:13.02 eu:13.02:13.14 li:13.14:13.28 a:13.28:13.38 minha:13.38:13.48 ficha.:13.48:14.02 Nove:14.38:14.72 mil:14.72:15.04 partidas.:15.04:15.94 A:16.18:16.24 minha:16.24:16.36 vó:16.36:16.58 nunca:16.58:16.8 perdeu:16.8:17.36 UMA.:17.36:17.82 Aí:18.1:18.3 eu:18.3:18.46 olhei:18.46:18.72 as:18.72:18.86 pedras:18.86:19.24 da:19.24:19.36 Morte.:19.36:19.86 Eu:20.16:20.24 não:20.24:20.32 consigo:20.32:20.74 morrer.:20.74:21.18 A:21.46:21.6 minha:21.6:21.74 vó:21.74:21.96 não:21.96:22.06 deixa.:22.06:22.5"),
Z:tempos("Tô:.05:.24 bem!:.24:.87 De:1.35:1.52 novo.:1.52:1.96 Tenta:2.42:2.6 por:2.6:2.82 aproximação.:2.82:3.58 Tô:3.95:4.15 beeem…:4.15:4.94 Bloqueado…:5.5:6.2 por:6.45:6.6 quem?:6.6:6.9 A:7.21:7.3 minha:7.3:7.5 VÓ?!:7.5:8.08 Vó,:8.42:8.72 eu:8.92:9.04 nem:9.04:9.18 avisei:9.18:9.58 que:9.58:9.66 vinha.:9.66:10.14 Vocês:10.36:10.66 se:10.66:10.84 CONHECEM?!:10.84:11.62 Desde:11.94:12.2 quando?:12.2:12.71 Peraí…:13.06:13.4 você:13.81:13.98 tava:13.98:14.24 com:14.24:14.42 a:14.42:14.46 peça:14.46:14.72 boa!:14.72:15.28 Você:15.62:15.76 perde:15.76:16.1 de:16.1:16.28 PROPÓSITO?:16.28:17.18"),
M:tempos("De:.3:.72 novo,:.72:1.16 Zeca?:1.4:2.02 Encosta:2.36:2.74 aqui.:2.74:3.22 Recusado.:3.56:4.27 Eu:4.6:4.7 tenho:4.7:4.9 METAS,:4.9:5.54 menino!:5.62:6.13 Ih…:6.38:7.02 Pela:7.3:7.44 dona:7.44:7.78 Cida.:7.78:8.44 Shhh!:8.68:9.19 Quando:9.37:9.54 eu:9.54:9.7 chego…:9.7:10.32 todo:10.71:10.86 mundo:10.86:11.24 chora.:11.24:11.83 Aqui…:12.32:12.85 tem:13.06:13.18 bolo.:13.18:13.59 Com:13.85:13.98 COBERTURA?!:13.98:14.86 BATI!:15.04:15.77 …Não:16.02:16.2 valeu.:16.2:16.74"),
V:tempos("Tá:.05:.2 atrasada!:.2:1.06 O:1.24:1.32 café:1.32:1.6 esfriou.:1.6:2.28 Não:2.61:2.74 é:2.74:2.84 com:2.84:2.98 você.:2.98:3.54 É:3.76:3.82 com:3.82:4.02 ELA.:4.02:4.57 Toda:4.93:5.2 noite,:5.2:5.56 ela:5.56:5.92 vem:5.92:6.12 te:6.12:6.22 buscar.:6.22:6.7 E:7.02:7.12 toda:7.3:7.42 noite,:7.42:7.96 a:7.96:8.24 gente:8.24:8.44 joga:8.44:8.9 dominó.:8.9:9.36 Se:9.71:9.94 eu:9.94:10.08 ganho…:10.08:10.66 você:10.91:11.14 fica.:11.14:11.69 Desde:12.09:12.42 que:12.42:12.64 você:12.64:12.88 nasceu.:12.88:13.44 Vou:13.79:13.9 buscar:13.9:14.18 o:14.18:14.32 bolo!:14.32:14.7 De:14.95:15.12 cenoura!:15.12:16.1 Melhor:16.29:16.54 de:16.54:16.78 três!:16.78:17.31")}
json.dump(T,open(f'{AQUI}/tempos_originais.json','w'),ensure_ascii=False)
s=[]
def a(t,f,p=.2,**k):
    k.setdefault('v',{N:1.3,O:1.3,Z:1.22,M:1.22,V:1.2}[f]); s.append(dict(t=t,f=f,p=p,**k))
a('Essa semana, eu já morri',O,.12,si=.08,v=1.4,ate=1.8)
a('onze vezes.',O,.4,v=1.25,junta=True,ate=3.6)
a('E hoje é terça.',N,.2,bat=.5)
a('Tô bem!',Z,.4,v=1.1)
a('Teve raio.',N,.5,bat=1)
a('Teve bigorna.',N,.5,bat=1)
a('Teve um tubarão… no meu BANHEIRO.',N,.75,bat=1,si=.4,v=1.25)
a('Toda vez, ela aparece.',N,1.0,bat=1,si=.15)
a('De novo, Zeca?',M,.15,si=.2)
a('De novo.',Z,.3)
a('Encosta aqui.',M,.75)
a('Recusado.',M,.3,v=1.12)
a('Tenta por aproximação.',Z,.85,v=1.2)
a('Eu tenho METAS, menino!',M,.5,v=1.15)
a('Aí ela apelou.',N,.2,bat=1)
a('Mandou DOIS pianos.',N,1.0)
a('Tô beeem…',Z,.5,v=1.05)
a('Até que eu li a minha ficha.',N,.8,bat=1,v=1.2)
a('Bloqueado… por quem?',Z,.35,si=.3,v=1.15)
a('Ih…',M,.35,v=1.05)
a('Pela dona Cida.',M,.45,v=1.1)
a('A minha VÓ?!',Z,4.0,v=1.05)
a('Tá atrasada! O café esfriou.',V,.25,si=.15,bat=.5)
a('Vó, eu nem avisei que vinha.',Z,.25)
a('Não é com você.',V,.25)
a('É com ELA.',V,.75,v=1.1)
a('Vocês se CONHECEM?!',Z,.45,v=1.15)
a('Toda noite, ela vem te buscar.',V,.25)
a('E toda noite, a gente joga dominó.',V,.45)
a('Se eu ganho… você fica.',V,.5,si=.45,v=1.12)
a('Desde quando?',Z,.4,v=1.12)
a('Desde que você nasceu.',V,3.3,v=1.12)
a('Nove mil partidas.',N,.25,bat=.5,v=1.25)
a('A minha vó nunca perdeu UMA.',N,.4,v=1.25)
a('Vou buscar o bolo!',V,.6,v=1.15)
a('Aí eu olhei as pedras da Morte.',N,.7,v=1.2)
a('Peraí… você tava com a peça boa!',Z,.12,si=.25,v=1.18)
a('Shhh!',M,.3,v=1.0)
a('Você perde de PROPÓSITO?',Z,1.0,v=1.12)
a('Quando eu chego… todo mundo chora.',M,.8,si=.45,v=1.02)
a('Aqui… tem bolo.',M,1.1,si=.4,v=1.0)
a('De cenoura!',V,.3,v=1.1)
a('Com COBERTURA?!',M,4.3,v=1.05)
a('Eu não consigo morrer.',N,.3,bat=1,v=1.2)
a('A minha vó não deixa.',N,.6,v=1.2)
a('BATI!',M,1.75,v=1.0)
a('…Não valeu.',M,.45,v=1.0)
a('Melhor de três!',V,1.6,v=1.08)
json.dump(dict(_leia='Gerado por gera_montagem.py; montado por scripts/montar_sequencia.py',vel=1.3,inicio=.92,fim=.1,falas=True,batida=[.6385/1.25,0],sequencia=s),open(f'{AQUI}/montagem.json','w'),ensure_ascii=False,indent=1)
