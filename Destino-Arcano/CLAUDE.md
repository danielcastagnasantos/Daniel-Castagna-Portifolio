# Destino Arcano: regras permanentes

Série vertical de RPG "você decide". Universo, voz e trilha próprios: não misturar com outros canais. Responder em pt-BR.

## Antes de escrever um episódio
1. Leia `campanha/episodios/` em ordem, `campanha/regras.md`, `campanha/arcos.md` e, se existir, `campanha/privado/`.
2. Rode `npm run campanha -- estado EPxx`. O `estadoFinal` do anterior é o `estadoAnterior` do novo.
3. Sem resultado registrado, a votação está pendente: não invente votos nem produza o seguinte.

## "EP01 ganhou B, produz o EP02"
1. `npm run campanha -- resultado EP01 B` (recusa letra inválida; repetir não altera nada).
2. Crie `campanha/episodios/EP02.json` (com `decisao` = voto do anterior) e `src/episodios/ep02/` (config.json, linha.json, Episodio.tsx, Capa.tsx), registre em `src/Raiz.tsx`. Os testes de `testes/episodios.test.mjs` já valem para ele.
3. Abra no caos, já com a consequência do voto e o custo cobrado. A história segue dali para a frente, sem voltar no tempo (veja Roteiro). Termine com duas novas escolhas (A ou B) e a votação aberta.
   - Toda opção oferece algo bom, cobra algo de verdade e divide opinião. O custo vai em `opcoes[].custo` e aparece no menu quando é narrado. Se uma opção parece segura, reescreva.
4. Produza inteiro, confira e entregue sem esperar aprovação.
5. Escreva as duas aberturas do seguinte em `campanha/privado/` e, no roteiro novo, compare o gráfico de retenção com o anterior nos mesmos segundos.

## Molde do EP04 em diante (decisão do dono, comparando com @vocedecideorg1 e @ascendra.rpg)
Onde este bloco discordar do resto do arquivo, vale este bloco. Ele substitui o molde do EP03 (45 a 65 s, três opções, "só vale voto de quem me segue", autor votando primeiro).
1. Votação binária: só A ou B, na fala, no menu e na legenda. As duas doem igual e nenhuma é a "certa". Se o público pensar em uma saída melhor, feche essa saída dentro da história.
2. Duração: 90 a 150 s. O tempo a mais é história (cena, piada, virada), nunca pausa vazia nem repetição.
3. Gancho nos 3 primeiros segundos: dor e mistério em uma frase só, já com a cena acontecendo ("Minha irmã me olhou e perguntou: 'Moço… por que você tá chorando?'").
4. Sem fricção: nada de "só vale voto de quem me segue" no vídeo, no menu ou no post. Chamada: "Comenta A ou B. A mais votada vira o EPxx."
5. O autor não vota. Comentário fixado: "A ou B? 👇"
6. Legenda nesta ordem: gancho, situação em duas ou três frases curtas, 🅰️ e 🅱️ com o custo entre parênteses, chamada com 👇, hashtags #animação #historinha #rpg #escolhas #vocedecide (máximo cinco).
7. Áudio-assinatura em todo vídeo (`assinatura` em `config/audio.json`), com a velocidade ajustada ao tema.
8. Horário de teste: 19h, America/Sao_Paulo.

## Roteiro
Duas lições. No EP01 o gancho funcionou e a maior perda veio na volta "1 hora antes". A primeira versão do EP02 foi reprovada com "não me deu nem vontade de assistir": corredor escuro, gente lendo painel, regra em cima de regra, Nilo só apanhando, nada engraçado e votação só com perda. Vale do EP02 em diante:
- A história cabe em uma frase que dá vontade de ver: "um minuto, a irmã na fogueira e uma pedrinha". Se a frase precisa do episódio anterior ou de uma regra para fazer sentido, troque a ideia antes de escrever.
- O gancho é a primeira cena da história, com perigo, vilão e relógio à vista. Depois dele nada de "horas antes", recomeço ou apresentação de personagem.
- Cada frase é um acontecimento que dá para desenhar. Passado, regra e sentimento só em uma frase, no meio da ação.
- Uma regra nova por episódio, simples, que cria o problema e também a solução ("o último golpe tem que ser meu").
- Nilo é fraco e vence alguma coisa com esperteza antes da virada ruim. Lia e Ivo têm ideia própria e às vezes são eles que salvam.
- Plante no começo e colha no fim um objeto ou uma frase (a pedrinha, "tudo, menos fogo"). A virada surpreende e, olhando para trás, era óbvia.
- Pelo menos uma cena engraçada e uma que ninguém espera. Vilão com cara, voz e um motivo que muda o jogo.
- A cada 8 segundos algo muda. Entre uma cena e outra cabe "mas" ou "por isso"; se só cabe "e aí", reescreva.
- Teste do corte: tire a cena; se a história continua fazendo sentido, ela sai.
- Na votação as duas letras dão vontade de escolher e cada uma cobra um preço. Uma frase por letra, chamada, fim. Nada depois da chamada.
- Alvo de 90 a 150 s, com respiro. Encurtar é tirar cena, nunca acelerar a voz.
- Antes de gerar a voz, escreva a lista de viradas com os segundos, confira estas regras e releia só as cinco primeiras frases como quem nunca viu a série.

## Produção
- Visual 100% por código. ElevenLabs só para áudio: voz, trilha e efeitos. Não comprar créditos nem planos. Não repetir geração sem conferir se a anterior saiu.
- Voz do Nilo e origem dos sons: `config/audio.json`. Mesma voz para falas citadas.
- 1080×1920, 60 FPS, H.264 yuv420p, AAC 48 kHz, 90 a 150 s a partir do EP04 (o EP03 tem 45 a 65 s). O EP01 abre no golpe, volta "1 hora antes" e termina na votação (1min50). As versões anteriores estão em `versao-1/` (82 s) e `versao-2/` (56 s). O EP02 é "Uma pedrinha" (1min40); a versão reprovada está em `EP02/versao-1/`.
- Ritmo com respiro: a versão de 56 s foi reprovada por parecer apressada. Voz em ritmo de conversa, sem acelerar, com pausa de verdade nas viradas, e cada ideia com a sua cena.
- Antes de desenhar algo novo, procure em `src/plano.ts`, `src/fx/`, `src/pecas/`, `src/ui/` e `src/cenarios/`: porta que derrete, bolha de lembrança, legião, fogueira, bola de fogo, explosão, tocha, pedrinha, soldado sem cabeça, relógio, barra de chefe e pátio do castelo já existem. Do EP04: portão ao amanhecer (`portao`, `portaofim`, `portaoclose`, `fora`, `foraclose`), parede comprida para corrida (`patiolado`) e, em `src/episodios/ep04/base.tsx`, `ComCoroa`, `Grade`, `Barreira`, `Presas`, `Cinzas` e `Duvida`; em `PlanosLembra.tsx`, lembrança de tela cheia que se apaga (`Casa`), rosto partido ao meio (`Meio`), disfarce (`Disfarce`) e vitral com silhuetas (`Vitral`).
- Desde o EP04 o Nilo usa a coroa (`ComCoroa`): ela não sai da cabeça dele até a história tirar.
- Personagens só pelo rig: `src/personagens/elenco.tsx` + poses com `atuar()`. A marca fica na palma DIREITA do Nilo (braço N). Proteja a identidade: não mude rosto, cabelo ou cores.
- Origem: os três são do mundo real e foram puxados pelo D20 no aniversário do Nilo. Só voltam zerando o jogo; quem morre lá morre de verdade. Roupas de casa (`niloCasa`, `liaCasa`, `ivoCasa`) só em cenas do mundo real.
- Quem chega agora precisa entender: nos primeiros segundos de cada episódio, diga ou mostre o que está em jogo sem depender do anterior.
- Eixo da câmara: rei ao fundo no alto, pedra no centro, guardas à direita, Lia e passagem à esquerda. Eixo do pátio: sacada do rei ao fundo no alto, fogueira no centro, porta do castelo do lado oposto.
- Sobrancelha (`sob`): positivo é preocupação, negativo é raiva ou decisão. Rosto acima de y 1250 quando há legenda e acima de 830 quando há menu.
- Nada imóvel: `respira()`, piscadas, fogo, poeira. Caminhada por `andar()` com pé plantado.
- Vida, dano, exército e opções vêm de `config.json` do episódio e precisam bater com o JSON da campanha (há teste).
- Legenda entre 68% e 73% da altura. Lateral direita e rodapé livres. Sem legenda sobre o menu, que fica 7 s ou mais.
- O SVG do `Palco` tem `isolation: 'isolate'`. Não tire: sem ele o Chromium espalha as camadas de `mix-blend-mode` pela página e deixa de pintar pedaços da tela em quadros soltos. Todo SVG novo com brilho em `screen` precisa do mesmo.
- Esse defeito só aparece no render em sequência, nunca em quadro solto. Quem acha é o `scripts/pisca.mjs`, que roda dentro do `npm run verificar`.
- Confira quadros do gancho, contato, reação e menu, e rode `npm test` e `npm run verificar`.

## Entrega
Só três coisas: vídeo completo com música, capa e legenda do post com hashtags. Não enviar prévia nem versão sem música.
- O pedido de voto é só a letra, na fala, no menu e no post. Nunca pedir o motivo.
- Legenda, hashtags e comentário fixado seguem o molde do EP04.
- Junto do post vai `comentario-fixado.txt`: "A ou B? 👇". O perfil não vota.

## Limites
- Não publicar, agendar, criar contas nem responder seguidores sem autorização.
- O repositório é público: `campanha/privado/`, gravações de referência e segredos nunca entram no git.
- D20 só com incerteza, com dificuldade e efeitos definidos antes. A rolagem fica gravada e não se refaz.
- Quem morre continua morto.
