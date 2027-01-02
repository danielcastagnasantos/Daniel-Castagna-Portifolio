# Turno da Noite — terror de quem trabalha de madrugada

Projeto separado do Muitas Histórias: nada do visual, das vozes ou do humor de lá entra aqui.

- **Imagem só por código**, a pedido do dono do projeto: sem gerador de imagem. ElevenLabs é liberado **só para a voz** ("Will – Grave Suspense", eleven_v4). O duplo é a mesma voz a 0,92x, perto do microfone.
- **Motor** (`motor/`): `escultor.c` esculpe personagem e cenário em 3D com uma luz quente; `pintor.c` refaz tudo em pinceladas; `quadro.py` fecha a paleta (marrom, vermelho escuro, laranja queimado, preto), a tinta nas bordas, o relevo e o grão.
- **Identidade:** porteiro e duplo são o mesmo rosto em `elenco.py`. O duplo só muda números (inclinação, olhos, pescoço, sorriso, manchas). Nunca desenhar um segundo rosto.
- **Luz do duplo vem de baixo.** De frente ele fica simpático.
- **Guarita:** luz de lado. Luz de cima faz a sombra do nariz parecer um bigode.
- **Movimento:** desenhos repintados 8 vezes por segundo; câmera, luz e texto a 60 quadros reais.
- **Texto** entra na edição: Anton, caixa alta, azul claro com a palavra-chave em amarelo e contorno preto. Não cobrir rosto nem mão.
- Nada é publicado automaticamente. Chaves de API nunca entram no repositório.

## Comandos
```
cd episodios/T01
python3 episodio.py prova            # folha pequena com todos os planos, em .tmp/v.png
python3 episodio.py som              # fazer antes do vídeo: gera também a boca do duplo
for k in 0 1 2 3; do OMP_NUM_THREADS=1 python3 episodio.py desenhos $k 4 & done; wait
for k in 0 1 2 3; do python3 episodio.py video $k 8 & done; wait   # depois 4 a 7
python3 episodio.py juntar
python3 episodio.py capa
```
Precisa de gcc, ffmpeg, numpy, scipy e pillow. `desenhos` pula o que já existe: apague o PNG em `.tmp/t01/` para refazer.

- `planos.py`: planos, poses e tempos. `episodio.py`: falas, textos, montagem. `som.py`: mixagem.
- Fala só se corta no silêncio medido, nunca no meio da palavra.
- `adereco`: 1 mão na grade, 2 fone no ouvido, 3 caixa. `cena`: 1 portão, 2 guarita, 3 sombra da síndica, 4 porta do 1204.
- O áudio-assinatura entra só na pergunta final, a 0,85x, para não cobrir a tensão.

## Situação
T01 produzido. T02 e T03 só depois do retorno do dono do projeto.
