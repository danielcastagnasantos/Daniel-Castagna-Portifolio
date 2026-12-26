# Destino Arcano: regras permanentes

Série vertical de RPG "você decide". Universo, voz e trilha próprios: não misturar com outros canais. Responder em pt-BR.

## Antes de escrever um episódio
1. Leia `campanha/episodios/` em ordem, `campanha/regras.md`, `campanha/arcos.md` e, se existir, `campanha/privado/`.
2. Rode `npm run campanha -- estado EPxx`. O `estadoFinal` do anterior é o `estadoAnterior` do novo.
3. Sem resultado registrado, a votação está pendente: não invente votos nem produza o seguinte.

## "EP01 ganhou B, produz o EP02"
1. `npm run campanha -- resultado EP01 B` (recusa letra inválida; repetir não altera nada).
2. Crie `campanha/episodios/EP02.json` e `src/episodios/ep02/` (config.json, linha.json, Episodio.tsx), registre em `src/Raiz.tsx`.
3. Abra no caos, já com a consequência do voto e o custo cobrado. O contexto vem depois, curto. Termine com três novas escolhas e a votação aberta.
   - Toda opção perde algo de verdade e divide opinião. O custo vai em `opcoes[].custo` e aparece no menu quando é narrado. Se uma opção parece segura, reescreva.
4. Produza inteiro, confira e entregue sem esperar aprovação.

## Produção
- Visual 100% por código. ElevenLabs só para áudio: voz, trilha e efeitos. Não comprar créditos nem planos. Não repetir geração sem conferir se a anterior saiu.
- Voz do Nilo e origem dos sons: `config/audio.json`. Mesma voz para falas citadas.
- 1080×1920, 60 FPS, H.264 yuv420p, AAC 48 kHz, 60 a 120 s. O EP01 abre no golpe, volta "1 hora antes" e termina na votação (1min50). As versões anteriores estão em `versao-1/` (82 s) e `versao-2/` (56 s).
- Ritmo com respiro: a versão de 56 s foi reprovada por parecer apressada. Voz em ritmo de conversa, sem acelerar, com pausa de verdade nas viradas, e cada ideia com a sua cena.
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
