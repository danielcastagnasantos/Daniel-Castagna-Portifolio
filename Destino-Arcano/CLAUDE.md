# Destino Arcano: regras permanentes

Série vertical de RPG "você decide". Universo, voz e trilha próprios: não misturar com outros canais. Responder em pt-BR.

## Antes de escrever um episódio
1. Leia `campanha/episodios/` em ordem, `campanha/regras.md`, `campanha/arcos.md` e, se existir, `campanha/privado/`.
2. Rode `npm run campanha -- estado EPxx`. O `estadoFinal` do anterior é o `estadoAnterior` do novo.
3. Sem resultado registrado, a votação está pendente: não invente votos nem produza o seguinte.

## "EP01 ganhou B, produz o EP02"
1. `npm run campanha -- resultado EP01 B` (recusa letra inválida; repetir não altera nada).
2. Crie `campanha/episodios/EP02.json` (com `decisao` = voto do anterior) e `src/episodios/ep02/` (config.json, linha.json, Episodio.tsx, Capa.tsx), registre em `src/Raiz.tsx`. Os testes de `testes/episodios.test.mjs` já valem para ele.
3. Abra no caos, já com a consequência do voto e o custo cobrado. A história segue dali para a frente, sem voltar no tempo (veja Roteiro). Termine com três novas escolhas e a votação aberta.
   - Toda opção perde algo de verdade e divide opinião. O custo vai em `opcoes[].custo` e aparece no menu quando é narrado. Se uma opção parece segura, reescreva.
4. Produza inteiro, confira e entregue sem esperar aprovação.
5. Escreva as três aberturas do seguinte em `campanha/privado/` e, no roteiro novo, compare o gráfico de retenção com o anterior nos mesmos segundos.

## Roteiro
Aprendido com a retenção do EP01: o gancho funcionou, e a maior perda veio na volta "1 hora antes", quando a cena de perigo parou para contar a origem. Quem passou dali quase não saiu mais. O EP01 fica como está; isto vale do EP02 em diante.
- O gancho é a primeira cena da história, não um trailer. A cena seguinte continua a mesma situação e a piora. Nada de "horas antes", recomeço ou apresentação de personagem depois dele.
- Passado e regra do mundo só em uma frase, no meio da ação, e só quando mudam a decisão daquele momento.
- A cada 8 a 10 segundos algo muda: alguém perde, descobre, trai ou decide. Entre uma cena e outra cabe "mas" ou "por isso"; se só cabe "e aí", reescreva.
- O gancho abre uma pergunta e a resposta só vem perto da votação. Antes de responder uma, abra outra.
- Nilo age e a ação dele causa o próximo problema. Lia e Ivo querem coisas diferentes e batem de frente com ele.
- Teste do corte: tire a cena; se a história continua fazendo sentido, ela sai.
- A votação é curta: cada letra em uma frase com o custo, chamada, fim. Nada depois da chamada.
- Alvo de 70 a 90 s, com respiro. Encurtar é tirar cena que não muda nada, nunca acelerar a voz.
- Antes de gerar a voz, escreva a lista de viradas com os segundos de cada uma e confira estas regras.

## Produção
- Visual 100% por código. ElevenLabs só para áudio: voz, trilha e efeitos. Não comprar créditos nem planos. Não repetir geração sem conferir se a anterior saiu.
- Voz do Nilo e origem dos sons: `config/audio.json`. Mesma voz para falas citadas.
- 1080×1920, 60 FPS, H.264 yuv420p, AAC 48 kHz, 60 a 120 s. O EP01 abre no golpe, volta "1 hora antes" e termina na votação (1min50). As versões anteriores estão em `versao-1/` (82 s) e `versao-2/` (56 s).
- Ritmo com respiro: a versão de 56 s foi reprovada por parecer apressada. Voz em ritmo de conversa, sem acelerar, com pausa de verdade nas viradas, e cada ideia com a sua cena.
- Antes de desenhar algo novo, procure em `src/plano.ts`, `src/fx/` e `src/cenarios/`: porta que derrete, bolha de lembrança, legião, fogo e nicho já existem.
- Personagens só pelo rig: `src/personagens/elenco.tsx` + poses com `atuar()`. A marca fica na palma DIREITA do Nilo (braço N). Proteja a identidade: não mude rosto, cabelo ou cores.
- Origem: os três são do mundo real e foram puxados pelo D20 no aniversário do Nilo. Só voltam zerando o jogo; quem morre lá morre de verdade. Roupas de casa (`niloCasa`, `liaCasa`, `ivoCasa`) só em cenas do mundo real.
- Quem chega agora precisa entender: nos primeiros segundos de cada episódio, diga ou mostre o que está em jogo sem depender do anterior.
- Eixo da câmara: rei ao fundo no alto, pedra no centro, guardas à direita, Lia e passagem à esquerda.
- Nada imóvel: `respira()`, piscadas, fogo, poeira. Caminhada por `andar()` com pé plantado.
- Vida, dano, exército e opções vêm de `config.json` do episódio e precisam bater com o JSON da campanha (há teste).
- Legenda entre 68% e 73% da altura. Lateral direita e rodapé livres. Sem legenda sobre o menu, que fica 7 s ou mais.
- Confira quadros do gancho, contato, reação e menu, e rode `npm test` e `npm run verificar`.

## Entrega
Só três coisas: vídeo completo com música, capa e legenda do post com hashtags. Não enviar prévia nem versão sem música.
- O pedido de voto é só a letra, na fala, no menu e no post. Nunca pedir o motivo.
- Hashtags de descoberta primeiro (#animação #historinha), nunca só o nome da série.
- Junto do post vai `comentario-fixado.txt`: o próprio perfil vota primeiro, em uma frase.

## Limites
- Não publicar, agendar, criar contas nem responder seguidores sem autorização.
- O repositório é público: `campanha/privado/`, gravações de referência e segredos nunca entram no git.
- D20 só com incerteza, com dificuldade e efeitos definidos antes. A rolagem fica gravada e não se refaz.
- Quem morre continua morto.
