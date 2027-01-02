# Turno da Noite — terror de quem trabalha de madrugada

Projeto separado do Muitas Histórias: nada do visual, das vozes ou do humor de lá entra aqui.

- **Imagem só por código**, a pedido do dono do projeto: sem ElevenLabs e sem gerador de imagem.
- **Motor** (`motor/`): `escultor.c` esculpe personagem e cenário em 3D com uma luz quente; `pintor.c` refaz tudo em pinceladas; `quadro.py` fecha a paleta (marrom, vermelho escuro, laranja queimado, preto), a tinta nas bordas, o relevo e o grão.
- **Identidade:** porteiro e duplo são o mesmo rosto em `elenco.py`. O duplo só muda números (inclinação, olhos, pescoço, sorriso, manchas). Nunca desenhar um segundo rosto.
- **Luz do duplo vem de baixo.** De frente ele fica simpático.
- **Guarita:** luz de lado. Luz de cima faz a sombra do nariz parecer um bigode.
- **Movimento:** desenhos repintados 8 vezes por segundo; câmera, luz e texto a 60 quadros reais.
- **Texto** entra na edição: Anton, caixa alta, azul claro com a palavra-chave em amarelo e contorno preto. Não cobrir rosto nem mão.
- Nada é publicado automaticamente. Chaves de API nunca entram no repositório.

## Comandos
```
python3 episodios/T01/aprovacao.py
python3 episodios/T01/piloto.py som
for k in 0 1 2 3; do OMP_NUM_THREADS=1 python3 episodios/T01/piloto.py desenhos $k 4 & done; wait
for k in 0 1 2 3; do python3 episodios/T01/piloto.py video $k 4 & done; wait
python3 episodios/T01/piloto.py juntar
```
Precisa de gcc, ffmpeg, numpy, scipy e pillow.

## Situação do T01
Piloto da cena 1 pronto. O episódio inteiro só começa depois da aprovação dos dois rostos e do clima.
