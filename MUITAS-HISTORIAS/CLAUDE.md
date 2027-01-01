# Muitas Histórias — guia do projeto

Canal de histórias curtas de ficção em animação 2D vertical. **Independente** do Versão X, do Hipótese X e do portfólio que hospeda esta pasta: não misture identidade visual, fontes de dados nem código.

## O que define a marca
- Cartoon 2D vetorial: cabeças grandes, olhos circulares brilhantes, sobrancelhas que atuam, braços de mangueira, contorno azul-uva `#2A2044` de 7 unidades.
- Amarelo `#FFC933` e roxo `#7A3FF2`. Calçadão em ondas, ipês e bandeirinhas são a assinatura do cenário.
- Etiqueta amarela torta com sombra roxa para rótulos. Pouco texto fora da legenda.
- Proibido: emoji no lugar de personagem, imagem parada com zoom, fotorrealismo, 3D, copiar quadros ou voz de outro criador.

## Regra permanente: áudio-assinatura
Pedido do dono do projeto em 25/12/2026. Vale para **todos os vídeos** feitos daqui em diante (EP01 a EP04 são anteriores; EP05 é o primeiro com ele) e prevalece sobre as decisões de trilha dos episódios antigos.
1. O arquivo é `assets/audio/assinatura.m4a`, item fixo de produção como personagens e cenários. Nunca gere um vídeo sem ele.
2. A velocidade acompanha o tema: rápida, caótica ou comédia acelerada 1,15x a 1,35x; história normal 0,95x a 1,1x; mistério, suspense ou drama 0,8x a 0,95x. Ajuste o tom junto se precisar, para não soar robótico nem distorcido, e mantenha a qualidade.
3. Presente do início ao fim ou nos trechos que fizerem sentido, sem cobrir a narração: abaixa quando há fala e sobe nos momentos sem fala.
4. Sincronize cortes e animações com as batidas e os momentos fortes sempre que possível.
5. Na entrega, diga em uma linha a velocidade usada e o porquê.
6. **Se o arquivo não estiver no projeto, pare e peça.** Nunca substitua por som parecido.

Ficha do áudio: 60,0 s, AAC 44,1 kHz estéreo, −14,1 LUFS. Cerca de 96 BPM (batida a cada 0,64 s; primeira em ~0,67 s). Mais calmo até ~21 s, sobe aos poucos e fica forte de ~30 s ao fim. É cantado em inglês, então a voz da música disputa com a narração: abaixe mais do que uma trilha instrumental. Em vídeo com mais de 60 s ÷ velocidade, repita na batida ou escolha trechos. Ao mudar a velocidade, divida os tempos das batidas por ela.

É música de terceiros. O dono do projeto autorizou guardar o arquivo no repositório em 25/12/2026.

## Regra permanente: o que entregar
Pedido do dono do projeto em 25/12/2026. Em todo vídeo, mande só três coisas: o vídeo completo **com música**, a capa e uma legenda para o post com as hashtags. Não mande versão sem música nem prévia.

## Regra permanente: gancho, roteiro e história
Pedido do dono do projeto em 27/12/2026: "nos proximos melhore gancho, roteiro e historia". Vale do EP13 em diante e vem **antes** de voz, cenário e código.

**O que a releitura do EP05 ao EP12 mostrou.** Quase todos abrem com o narrador explicando a premissa e seguem com uma lista de três piadas; o problema de verdade demora. O protagonista costuma assistir, e a virada chega explicada por outra pessoa. EP05 e EP12 têm a mesma virada ("era contratado"), e no EP12 ela apaga o perigo e sobra explicação. O que funcionou: EP06 (a Morte perde de propósito, há emoção) e EP08 (o Vito age e piora tudo).

**Gancho**
1. A primeira frase é um **acontecimento**, não uma premissa. "Fui tirar sangue e saiu óleo" em vez de "eu sou um robô". A imagem do primeiro quadro já mostra o absurdo sem som.
2. A segunda frase **piora ou contradiz** a primeira. Nada de lista de exemplos logo depois do gancho.
3. Escreva cinco ganchos de tipos diferentes (acontecimento, fala de outra pessoa, flagrante, prazo, confissão) e registre no plano por que o escolhido ganhou. Não repita o tipo do episódio anterior.
4. O gancho promete algo que a história cumpre. Sem isca falsa.

**História**
5. Até uns 10 s o público sabe o que o protagonista **quer**, o que o **impede** e o que ele **perde** se falhar.
6. Cenas ligadas por "por isso" ou "só que", nunca por "e depois". Cena que pode sair sem quebrar a história, sai.
7. O protagonista **tenta** pelo menos duas vezes, e cada tentativa piora a situação.
8. A virada nasce de uma ação dele, muda o sentido do que já foi visto e cabe em **uma imagem e uma frase**. Depois dela, no máximo duas falas de explicação.
9. Virada proibida por repetição: contratado, encenado, sonho, "todo mundo já sabia". Ela nunca pode anular o que estava em jogo.
10. Termina com uma **escolha** do protagonista e um sentimento de verdade; a última piada vem depois. Laço só quando a história pedir.

**Roteiro**
11. Cada fala faz avançar, revela alguém ou faz rir. Se a imagem já mostra, corte a fala.
12. Cada personagem fala de um jeito que dá para reconhecer sem ver quem é. Ninguém explica o que os dois já sabem.
13. Uma pergunta nova abre antes de a anterior fechar, do começo ao fim.
14. Duração é a que a história pede; na dúvida, mais curto.

**Trava.** `plano_de_direcao.md` começa com: os cinco ganchos, uma frase de quer / impede / perde, a corrente de "por isso" e "só que", a virada em uma frase e a escolha final. Depois, leia o roteiro inteiro em voz de crítico e reescreva pelo menos uma vez. Só então gere as vozes.

## Regras de direção (skill em `scripts/SKILL-diretor.md`)
1. Plano escrito antes do código (`episodes/EPxx/roteiro/plano_de_direcao.md`): movimento, luz, câmera e som por plano.
2. Nada linear em gesto. Use `E.back`, `E.outExpo`, `mola`, `eco`. Antecipe todo gesto grande.
3. Caminhada só com `caminhada()` e deslocamento por `velocidade()`, que mantém o pé de apoio plantado.
4. Um ponto mais claro por plano (`Foco`) e vinheta sempre.
5. Informação visual nova a cada 1,5–3 s.
6. Gesto grande tem som no mesmo quadro. Silêncio antes de revelação. Narração sempre na frente.
7. O rosto de quem importa fica acima de y≈1400: a legenda ocupa y≈1440–1580.

## Onde fica cada coisa
| Quero mudar | Arquivo |
|---|---|
| cores, tamanho e posição da legenda, 60 fps | `src/config/tema.ts` |
| personagem (cabelo, roupa, medidas) | `src/config/personagens.ts` |
| expressão facial | `src/config/expressoes.ts` |
| rig, mãos, pernas, capa | `src/characters/` |
| cenários / objetos / efeitos | `src/environments/`, `src/props/`, `src/effects/` |
| ordem e corte dos planos | `src/episodes/EPxx/planos.ts` |
| sons e curva da trilha | `episodes/EPxx/som.json` |

## Convenções técnicas
- Tempo é sempre em **segundos absolutos do episódio** (`T`); os cortes casam com `palavras.json`.
- Animação é função pura do tempo. Sem `Math.random`, sem CSS transition: use `rand`/`ruido` com semente.
- Origem do personagem = chão, entre os pés. Léo tem ~850 unidades. `Solto` gira pelo meio do corpo (voo, queda).
- Mão erguida com o cotovelo cruzando o rosto: use `cotE`/`cotD` negativo.
- `brilhoOlhos` é exclusivo de quem está usando poder (Gravitus).
- Nunca rode dois scripts que empacotam (`render.mjs`, `quadros.mjs`) no mesmo instante com o cache vazio: o webpack disputa o arquivo.
- Irmãos com a mesma `key` deixam o desenho antigo por baixo no render contínuo, e isso **não aparece** nas folhas de `quadros.mjs`. Rode `npm run chaves -- EPxx` antes do render final e confira quadros tirados do MP4.
- **Voz: use sempre `corte: 'silencio'` em `montagem.json`.** Sem isso `montar_sequencia.py` corta pela hora da transcrição, que erra até 0,3 s: o fim de uma fala leva um pedaço da próxima e a próxima perde a primeira sílaba. O dono do projeto ouviu isso no EP16 ("pão de quê?"). `em` fixa o começo da fala e `cabe` diz o tempo disponível, para acelerar só o necessário. Transcreva **cada arquivo de `falas/` sozinho** antes do render: na mixagem inteira o contexto esconde a sílaba cortada.
- Eco de megafone repetido borra a palavra: um só, a 110 ms e fraco.
- Vídeo de 60 quadros reais. Não interpole de 30.

## Decisões do EP01
- **Trilha**: a música do vídeo de referência não tem licença conhecida, então a trilha é original, na mesma linguagem (caixinha de música dedilhada, lá menor harmônico, ~100 BPM). Existe versão sem música para usar o som oficial dentro do aplicativo.
- **Vozes**: narrador e Léo = "Micael" (ElevenLabs v4); Gravitus = "Davi", 16% mais grave. Nenhuma voz clonada.
- **Poder do Léo**: bolha quase transparente de alcance fixo que anda com ele. O que está dentro perde o poder; o que está fora continua. Vale para todos os planos.
- **Datas**: 17 anos em 2026, foto de 14/03/2015 aos 6 (11 anos antes).
- Falas adaptadas do roteiro entregue estão em `narracao.txt` palavra por palavra.

## Decisões do EP02
- **Orelha é personagem fixo**: vira-lata caramelo, uma orelha em pé e outra caída, coleira vermelha com medalha dourada. Come tudo, é inteligente demais e age como dono da casa. Rig em `src/characters/Orelha.tsx`.
- **Regra do poder**: `corpo` some; coleira, `item`, óculos e coroa nunca. O vulto a 20% (`VULTO`) existe para o público acompanhar a ação.
- **Nome**: no EP01 a casinha do cachorro diz "PIPOCO". Do EP02 em diante ele se chama Orelha (`Quintal nome="ORELHA"`).
- **Vozes**: narrador e Léo = "Micael"; pensamento do Orelha = "Sergio Funny" (ElevenLabs v4). Nenhuma voz clonada.
- **Trilha**: duas músicas originais, `ep02_malandra` e `ep02_forro` (só na perseguição). Sem risada artificial.
- **Mixagem**: `som.json` aceita `duracao`, `corte`, `musicas` (várias, com `inicio`) e `vozes` (falas fora da narração).
- **Entrega**: CRF 22, para ficar abaixo do limite de 100 MB por arquivo do GitHub.

## Decisões do EP03
- **Vida dupla do Orelha**: Roberto (dona Márcia), Thor (Bianca, 104), Paçoca (Sofia, 201), Alexandre (seu Joaquim, 101) e Cléber (a veterinária). Os donos são personagens fixos do Condomínio Flor do Ipê. O vizinho Cláudio, 302, nunca acha quem parou na vaga dele.
- **Memes**: sempre recriados como situação, com os nossos personagens. Nada de vídeo, foto, logotipo ou áudio de terceiros. Uma piada principal por plano, com respiro sem fala depois da palavra-chave.
- **Acessórios do Orelha**: `acess` (cabeça) e `pescoco` (gravata) nunca somem. Na fuga, quem corre é a gravata.
- **Personagem**: `chapeu` e `peito` são espaços para adereços. A letra do bilhete é a Gochi Hand (licença OFL em `assets/fonts`).
- **Vozes** (ElevenLabs, nenhuma clonada): Léo e narrador = "Micael"; mãe = "Marilita"; Orelha = "Sergio Funny"; demais donos = "Edna", "Manoel Lopes", "Bianca" e "Prister".
- **Mixagem**: `som.json` aceita `voz_fx` (`eco` e `grave`), somados por cima da voz original para não perder clareza.
- **Pós-créditos**: preto de ~1 s e uma cena curta sem fala, com corte seco no fim.

## Decisões do EP04
- **Independente**: não usa Léo, Orelha nem o condomínio. Narrador próprio (`NARRADOR`, moletom azul, mora sozinho). Craude, Gato e Sherex têm rig em `src/characters/`. Paródia fictícia: não imitar pessoa real, nem marca ou interface existente.
- **Comédia**: o Gato grita, o Craude responde com meio segundo de "processando" (`pensa`) e educação crescente, e o Sherex aparece no fundo e maior a cada cena antes de virar assunto.
- **Mapa do quarto** (`src/environments/Quarto.tsx`): vista A = guarda-roupa à esquerda, mesa à direita; vista B = da tela para o narrador, guarda-roupa no alto à direita; print 8.001 = de cima do guarda-roupa, cabeceira à direita, luar pela esquerda.
- **Fita da webcam**: uma peça só (`Webcam`), igual em todos os planos. Nunca dar destaque antes do final.
- **Janelas em cascata**: no máximo 16 desenhadas, recicladas por `key`; quem conta até 8.000 é o `Contador`.
- **O jogo** é desenhado a 12 quadros por segundo de propósito até o pouso. O resto do vídeo é 60.
- **A pata do Gato não ergue um dedo sozinho**: parece gesto ofensivo.
- **Vozes** (ElevenLabs, nenhuma clonada): narrador = "Micael"; Gato = "Zel"; Craude = "Pedro", com filtro sintético leve.
- **Trilha original**: `ep04_craude`, `ep04_banquete` e `ep04_contrato`. Depois do clique final não há som.

## Decisões do EP05
- **Independente**: Santa Fidélia, cidade fictícia. Nando (narrador), Marina (agente de teste de fidelidade), mãe do Nando, padeiro, barbeiro, médico, prefeito, florista e a estátua do fundador. Todos adultos. Rig comum, sem rig novo.
- **Pistas da virada**: a prancheta, o cronômetro, os jantares "a trabalho" e a mãe escondida atrás da planta aparecem antes da revelação. Nunca destacar.
- **Áudio-assinatura** a 1,25x (comédia rápida), 0,85x no suspense e na parte triste. Os cortes ficam em `b(n)`, a n-ésima batida (`src/episodes/EP05/planos.ts`). As frases cantadas entram só nos vãos sem fala: "I don't know what to do" (flagrante), "I got a nice mom" (mãe) e "But I finally got a girlfriend" (abraço).
- **Edição da música**: `scripts/assinatura.py`. Muda a velocidade sem mudar o tom e recorta nas batidas; `duck` em `som.json` diz quanto ela cede à voz. É o caminho para os próximos episódios.
- **Vozes** (ElevenLabs, nenhuma clonada): narrador e Nando = "Micael"; Marina = "Rebeca"; mãe = "Marilita"; prefeito = "Davi"; médico = "Manoel Lopes"; florista = "Prister". Takes em `episodes/EP05/narracao/`.

## Decisões do EP06
- **Independente**: Zeca (narrador, 25 anos), a Morte e a vó, dona Cida. Humor pastelão: os acidentes acontecem com ele, nunca por escolha dele, e ele sempre volta inteiro. Manter assim se voltarem.
- **A Morte** é uma funcionária cansada: crachá "COLETA", foice com maquininha, metas. Rosto comum do rig com o adereço `Capuz`; mãos precisam ficar abaixo do capuz ou a mais de 250 unidades do centro para aparecer.
- **Pistas da virada**: pedra 6|6 pendurada no crachá, migalhas de bolo na ficha, placar "CIDA × ELA" na parede desde a primeira cena da casa. Nunca destacar antes da hora.
- **Laço**: o último plano é a própria `Abertura` com tempo negativo, e a música termina na batida 79 e recomeça na 79. Quem assiste em repetição não percebe a emenda.
- **Impactos** ficam logo antes ou logo depois da palavra, nunca em cima dela. Antes de palavra que começa com vogal (sobretudo números), deixe um respiro na voz e nenhum efeito colado: um "pop" antes de "onze" foi ouvido como "quinze", e a transcrição automática não pega isso.
- **Áudio-assinatura** a 1,25x, com 0,85x na chegada da Morte e na confissão. Frases cantadas nos vãos: "I don't know what to do" (corrida até a vó) e "Things just really aren't that bad" (bolo).
- **Vozes** (ElevenLabs, nenhuma clonada): narrador e Zeca = "Micael"; Morte = "Lucinda"; dona Cida = "Bianca".

## Decisões do EP07
- **Flor do Ipê, por dentro do elevador**: Téo (narrador, mora no térreo) e Lia. Voltam Cláudio, Bruno, seu Joaquim e o Orelha.
- **A narração é o pensamento do Téo**, e o prédio inteiro ouve. Por isso a legenda faz parte da cena: ele cutuca a palavra "LEGENDA!" e ela encolhe em "pensar BAIXO" (`Episodio.tsx`).
- **Pistas da virada**: os vizinhos olham para o Téo no primeiro "pensamentos", o fone aparece na orelha da Lia, os vizinhos tapam os ouvidos em "PAZ" e a Lia espera quando ele pensa "é HOJE". Nunca destacar.
- **Balão de pensamento** (`Pensa`, em `src/props/Ipe.tsx`) recorta o que está dentro. A voz pensada tem eco curto e a boca fica fechada.
- **Cenário acompanha a câmera**: todo cenário precisa estar dentro de `Camada`. Fora dela, o zoom só mexe nos personagens.
- **Laço**: o último plano entra pelo poço do elevador e emenda na `Abertura`; a música termina na batida 79 e recomeça na 79.
- **Som** gerado por `episodes/EP07/gera_som.py`, a partir dos tempos das palavras.
- **Áudio-assinatura** a 1,25x, com 0,85x na parte sincera. Dentro da história, é a música da cabeça da Lia: para no apagão. Frases cantadas nos vãos: "I don't know what to do" (depois de "MÚSICA"), "I just stay in my room too long" (vergonha) e "But I finally got a girlfriend" (festa).
- **Vozes** (ElevenLabs, nenhuma clonada): narrador e Téo = "Micael"; Lia = "Mayla"; Cláudio = "Pedro"; Bruno = "Davi"; seu Joaquim = "Manoel Lopes"; Orelha = "Sergio Funny"; barbeiro = "BETINHO"; dentista = "Rebeca"; chefe = "Wallace".

## Decisões do EP08
- **Mesmo universo do EP06**: voltam a Morte e a dona Cida. Novos: Vito (narrador; Caio e Nando já existiam), Juca, o cara do pastel e o chefe.
- **A letra miúda está em todas as etiquetas desde o primeiro quadro** (`Data`, em `src/props/Data.tsx`): 2090 "de sede" e "de fome", SEXTA "de vergonha", sete datas "de rir", HOJE "de rir". Nunca destacar antes de "Você leu a letra MIÚDA?".
- **Cor da etiqueta**: branca = longe, amarela = breve, vermelha = hoje.
- **O Vito não vê a própria data** (o espelho mostra "???"). Quem vê é a Morte.
- **A sala** tem duas versões: a do Juca e a `SalaFofa`, forrada de colchão depois que ele tranca tudo.
- **Laço**: "A sua, por exemplo…" termina no enquadramento do primeiro quadro, com a etiqueta VOCÊ · HOJE; a música termina na batida 79 e recomeça na 79.
- **Som** gerado por `episodes/EP08/gera_som.py`. **Áudio-assinatura** a 1,25x, com 0,85x a 0,95x no susto e na visita da Morte. Frases cantadas: "I don't know what to do" (pânico), "I just stay in my room too long" (trancados), "Things just really aren't that bad" (depois de "MORRI!").
- **Vozes** (ElevenLabs, nenhuma clonada): Vito e narrador = "Micael"; Juca = "Gabriel – Casual"; Morte = "Lucinda"; dona Cida = "Bianca"; chefe = "Wallace".

## Decisões do EP09 e do EP10 (Partes 1 e 2)
- **Uma história em duas partes**, em Santa Fidélia (EP05). A Parte 1 termina no cartão PARTE 2; a Parte 2 se explica na primeira frase para quem não viu a outra.
- **Pistas nunca comentadas na Parte 1**: cornetas de som (`Corneta`, `PosteSom`), protetor laranja da Marina (`Plugs`), arroz, gravata, bolo, flores. Só a noiva é circulada, no cartão final.
- **Explicação**: a mãe do Nando canta no alto-falante para ele dormir cedo e a cidade cai junto. Dormindo, ele ensaia o casamento. A Marina usa protetor de ouvido e já disse sim 38 vezes.
- **Cenário** em `src/environments/FideliaNoite.tsx`; objetos em `src/props/Sono.tsx`; elenco com voz em `src/characters/ElencoFidelia.tsx` (`elenco(fala)`, cada episódio passa a sua). `Apaga` derruba qualquer personagem num instante.
- **Efeitos novos**: `dong`, `ronco`, `ronco2`, `estatica`, `tombo`.
- **Áudio-assinatura** a 1,25x, com 0,85x abafado quando sai da corneta. Frases cantadas: "I just stay in my room too long" (EP09); "I don't know what to do", "I got a nice mom" e "But I finally got a girlfriend and she's the bomb" (EP10).
- **Vozes** (ElevenLabs, nenhuma clonada): Nando = "Micael"; Marina = "Rebeca"; mãe = "Marilita"; prefeito = "Davi"; florista = "Prister"; padeiro = "Pedro".
- **Disco**: `render.mjs` e `quadros.mjs` apagam o pacote temporário ao sair; cada um copia o `assets/` inteiro para `/tmp`.

## Decisões do EP11
- **Um vídeo só, com laço**, em Santa Fidélia. Abre pelo fim: Nando coberto de bolo ao lado do sino caído.
- **Regra do sino**: toca quando alguém mente, 12 vezes, uma por mentira (`TOQUES` em `src/episodes/EP11/voz.ts`). A primeira mentira é a frase de abertura; "Amo." não toca. O post pergunta quantas foram, então **nenhum outro som de sino** entra neste episódio, e o número nunca aparece na tela.
- **Pistas**: curativo e placa "EM MANUTENÇÃO" no sino; bolo, balões e o chapéu do padeiro passando na janela. A mãe também mente: é de família.
- **Objetos** em `src/props/Verdade.tsx` (sino, fita na boca, bolo na cara, avião, pombo, `Selo`, `Lembranca`); praça de dia com a torre em `PracaDia` (`cenas/comum.tsx`).
- **Efeitos novos**: `aviao`, `mmmf`.
- **Áudio-assinatura** a 1,25x, com 0,95x na cidade muda e 0,85x no suspense. Frases cantadas: "I don't know what to do" (avião), "But I finally got a girlfriend" (festa), "I got a nice mom" (depois de "MÃE?!").
- **Vozes** (ElevenLabs, nenhuma clonada): Nando = "Micael"; Marina = "Rebeca"; mãe = "Marilita"; prefeito = "Davi"; padeiro = "Pedro"; florista = "Prister"; médico = "Manoel Lopes". O coro de "SURPRESA!" soma as seis últimas.

## Decisões do EP12
- **Independente**: Duda (narradora), Beto (o "marido"), diretor e equipe. O Orelha faz uma ponta como ator (sexto emprego, depois das cinco vidas do EP03).
- **Virada**: a casa é cenário; a Duda contrata um mistério por dia e paga para esquecer.
- **Sete pistas, nunca comentadas** antes de o céu cair: nuvem no barbante, crachá ELENCO, zíper do monstro, microfone na cozinha, X de fita no chão, palma da mão do Beto e refletor no espelho. O post pergunta quantas são: **não acrescente outro sinal de cenário** antes da batida 104.
- **Objetos** em `src/props/Bilhetes.tsx`; cenários em `src/environments/CasaDuda.tsx` (casa, `Estudio`, `CampoFalso`).
- **Efeitos novos**: `monstro`, `papelao`, `claquete`, `cenario_cai`, `toctoc`.
- **Laço**: o botão ESQUECER vira o primeiro quadro; a música termina na batida 79 e recomeça na 79.
- **Áudio-assinatura** a 1,25x, com 0,85x a 0,95x no bilhete, no banheiro e no vídeo. Frase cantada: "I don't know what to do" (corrida até o banheiro). Silêncio depois de "SOZINHA" e quando o céu cai.
- **Vozes** (ElevenLabs, nenhuma clonada): Duda = "Celina"; Beto = "João"; diretor = "Elvis"; Orelha = "Sergio Funny".

## Decisões do EP13
- **Primeiro com a regra "gancho, roteiro e história"**: o plano começa pelos cinco ganchos, por quer / impede / perde e pela corrente de "por isso" e "só que". Use-o como modelo.
- **Independente**: Ivo (narrador, 30 anos), a mãe, a atendente da Fábrica de Família e a enfermeira. A mãe é idosa de propósito: ela não envelhece nas fotos.
- **Virada**: o endereço tem dois itens. A mãe também veio de fábrica, venceu há 20 anos e estava escondida; quem a entrega é o Ivo, tentando se salvar.
- **Regra do mundo**: "Já comeu?" e "Leva um casaco!" são frases de fábrica; "te amo" não consta na lista, então é dela. A etiqueta vale o que estiver escrito nela: MINHA MÃE, V + IVO.
- **Três pistas da mãe, nunca destacadas** antes de "DOIS?": fio da tomada para trás da cadeira, igual nas três fotos, ponta de etiqueta debaixo do lenço. O post pergunta das três: não acrescente outra. A etiqueta na gola da atendente é brinde.
- **O fim não é laço**: a história pedia o "te amo" dito em voz alta. A última piada (5W30) vem depois da escolha.
- **Objetos** em `src/props/Garantia.tsx`; cenários em `src/environments/Garantia.tsx`. `MaeCafe` e `TeAmo` aceitam `cam`, para reaparecerem como lembrança.
- **Efeitos novos**: `seringa`, `caneta`, `van_porta`, `chave_geral`, `gota`.
- **Áudio-assinatura** a 1,25x, com 0,85x abafado na ficha da mãe e na caneta. `scripts/assinatura.py` ganhou a opção `telefone`: quando a atendente trava, a música de espera é a própria assinatura, que abre em "Eu tenho MÃE". Frases cantadas: "I don't know what to do" (três apagões), "I got a nice mom" (a etiqueta vira MINHA MÃE, a 1x) e "Things just really aren't that bad / I got a nice mom" (fim). Silêncio em "DOIS?", depois do segundo "TÁ" e antes de MINHA MÃE.
- **Nada de efeito em cima da primeira frase**: a seringa cobria "tirar sangue" e a transcrição da mixagem pegou. Confira o gancho na mixagem, não só na voz seca.
- **Vozes** (ElevenLabs, nenhuma clonada): Ivo e narrador = "Micael"; mãe = "Edna"; fábrica e atendente = "Betina".

## Decisões do EP14
- **Independente**: Gil em cinco idades (hoje, amanhã, 1 ano, 3 anos, 50 anos) e Nina em duas. O coral é dele, o amarelo e o roxo são dela. A filha é só manta e gorrinho no canguru, sem rosto.
- **Gancho de fala de outra pessoa** ("NÃO ABRE essa PORTA!"), diferente do acontecimento do EP13.
- **Virada**: ele obedece, e junto com os problemas some a filha. O velho não veio avisar: veio vê-la entrar de novo.
- **Escolha**: ele desce a escada sabendo que vai quebrar o braço.
- **O nome NINA aparece três vezes antes dela, sem destaque**: etiqueta da caixa, assinatura no gesso, convite no bolso do noivo. O post pergunta das três: não escreva o nome em outro lugar antes da batida 129. Os sapatos vermelhos na fresta da porta são brinde.
- **O fim ecoa o começo**: "a gente NÃO ABRE" → "NÃO ABRE essa PORTA!"; a música termina na batida 8 e recomeça na 8.
- **Objetos** em `src/props/MicroOndas.tsx`; cenários em `src/environments/Portas.tsx`. `VelhoSentado` com `cad` desenha a cadeira no mesmo grupo: assim, translúcido, ela não aparece através do rosto. `sai()` gira pelo meio do corpo, não pelos pés, para o voo não sair da tela.
- **Raios** em plano com câmera girando: `prof={0}` e escala 1,2, senão aparece canto escuro.
- **Efeitos novos**: `plim`, `espreme`, `mamute`, `escada`, `gesso`, `dingdong`.
- **Áudio-assinatura** a 1,25x, com 0,85x a 0,9x abafado na solidão, no sumiço e na fala do velho. Frases cantadas: "I don't know what to do" (era do gelo), "But I finally got a girlfriend" (o velho se levanta) e "Things just really aren't that bad" (o casal vai embora). Silêncio em "E era EU", depois de "FILHA?", depois de "Só mais uma VEZ" e no alto da escada.
- **Vozes** (ElevenLabs, nenhuma clonada): Gil, narrador e versões jovens = "Micael" com tom diferente; velho = "Manoel Lopes"; Nina = "Mayla"; Nina velha = "Bianca".

## Decisões do EP15
- **Independente, sem sentido de propósito**: pedido do dono do projeto por uma história de quem fumou demais, engraçada e com palavrão. Cada cena é absurda, mas decorre da anterior, e ninguém na história estranha nada.
- **Ninguém aparece fumando nem com droga na mão.** A piada está no jeito de contar e na pergunta do guarda. Todos adultos. Mantenha assim se o Leleco voltar.
- **Palavrão**: a voz diz inteiro; a legenda sai com asterisco (`CENSURA`, em `src/episodes/EP15/Episodio.tsx`).
- **Legenda que segura a piada**: `Legendas` aceita `segredo` (a palavra só aparece quando a voz chega nela) e `troca`; `montaBlocos(ps, true)` separa o bloco nas reticências.
- **Gancho de confissão**, diferente do EP13 (acontecimento) e do EP14 (fala de outra pessoa).
- **Virada**: "E foi isso, seu GUARDA." Tudo era depoimento, mas nada é anulado: o peixe passa correndo de tênis na frente de todos.
- **O guarda aparece em três cenas antes da hora**, sem destaque: atrás do portão, na plateia do tribunal e atrás da árvore. O post pergunta das três: `Audiencia` tem `guarda={false}` nos outros planos.
- **Laço**: a fiança é R$ 300 e quem paga é o pombo; o último plano é a própria `Abertura` com tempo negativo, e a música termina na batida 8 e recomeça na 8.
- **Elenco** em `src/characters/ElencoFiado.tsx` (Nilson, Doutora, Coxinha, Peixe, objetos da plateia); cenários em `src/environments/Fiado.tsx`; objetos em `src/props/Fiado.tsx`. `Personagem` ganhou `cueca` e `chapado` (pálpebra pesada e olho vermelho).
- **Efeitos novos**: `arrulho`, `asas`, `martelo`, `barriga`, `chafariz`, `sirene`.
- **Áudio-assinatura** a 1,25x, com 0,85x a 0,9x abafado na chegada da advogada, na poltrona e na conversa do pão. Frases cantadas: "I don't know what to do" (o elástico da cueca) e "But I finally got a girlfriend" (o pombo encosta a cabeça). Silêncio antes de "POMBO", depois de "PROMOÇÃO", no branco do Leleco, depois de "DIVIDIU" e na chegada do guarda.
- **Vozes** (ElevenLabs, nenhuma clonada): Leleco = "Gabriel – Casual"; Nilson = "Leonardo Deep"; geladeira = "Bianca Smooth"; coxinha = "Lucinda"; peixe = "Zel"; guarda = "Wallace".

## Decisões do EP16 (Parte 1 de uma série)
- **Volta do Leleco** (EP15), agora de chinelo (`LELECO16`). Roteiro, final e cena da Macarena vieram do dono do projeto. Continua no EP17.
- **Continuidade para a Parte 2:** às 03:07 ele enterrou, rindo, algo que brilha em rosa. **O objeto nunca foi mostrado nem explicado**, e não é a luminária. A polícia já tem a foto. Em aberto também: por que o bairro o trata como lenda (sem luz, todo mundo viu as estrelas; a imagem sugere, ninguém diz), e como o pão de queijo foi parar na mão dele.
- **Pistas no quarto, nunca comentadas:** pá suja, saco aceso, pegadas de terra. O post pergunta das três: não acrescente outra no quarto. O suporte sem luminária e a caixa do poste são brinde.
- **Nenhuma arma em cena**: a polícia aponta o dedo. Ninguém aparece fumando.
- **Rebolada**: pés plantados e quadril saindo do lugar (`requebra`), com a cara séria. Balançar o corpo inteiro não tinha graça.
- **Macarena**: `macarena(k)` e `Danca`, em `src/episodes/EP16/cenas/comum.tsx`, dão a pose do passo contínuo `k` para qualquer personagem. A grade da música (`MAC`, `M0`, `M1`) está em `voz.ts`, e os cortes entram 0,3 batida antes do tempo forte. O quadro do cerco (`Sitio`) é o mesmo antes e depois.
- **A música é de terceiros** e foi enviada pelo dono do projeto. Fica em `assets/audio/musica/macarena.mp3`, **fora do repositório** (`.gitignore`). Sem ela `scripts/assinatura.py` para e pede o arquivo.
- **Música de dentro da história**: campo `assinatura.extra` em `som.json`, lido por `scripts/assinatura.py`. A trilha cala enquanto ela toca.
- **Cartaz** (`CartazLua`): `vis` controla as linhas. −1 é a versão da abertura ("VIVO OU COM PÃO"); o crime só aparece quando a voz lê.
- **Luz por cima de personagem**: use `Luz` (soft-light), não `Foco`. `Foco` depois do personagem lava o rosto.
- **Mãos para cima** com cabeça grande: ±236 na horizontal e −70 na vertical. Mais para dentro, somem atrás da cabeça.
- **Objetos** em `src/props/Procurado.tsx`; cenários em `src/environments/Procurado.tsx`; quadros reaproveitados em `cenas/lugares.tsx`.
- **Efeitos novos**: `helicoptero`, `viaturas`, `megafone`, `sineta`, `moto`, `cava`.
- **Trilha**: neste episódio a música inteira é a Macarena, a pedido do dono do projeto em 01/01/2027 ("seja a Macarena, não a musiquinha lá"). É exceção só do EP16: a regra do áudio-assinatura segue valendo para os outros. Campo `assinatura.musica` em `som.json`. A 1,138x a batida dela cai na mesma grade dos cortes (0,5108 s); na dança, velocidade original. Base sem canto (batidas 167–191) sob a fala, refrão na fuga e na delegacia, "Hey Macarena" na cartela final.
- **Vozes** (ElevenLabs, nenhuma clonada): Leleco e narração = "Gabriel – Casual"; policial = "Wallace"; padeiro = "Pedro"; velhinha = "Edna"; motoboy = "João"; criança = "Mayla"; delegado = "Davi".

## Segurança
Chaves de API nunca entram no repositório. Nada é publicado automaticamente em rede social.
