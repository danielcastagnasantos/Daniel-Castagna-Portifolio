# Validação técnica — EP04 "Deixei uma IA morando no meu PC por 24 horas"

Medido em `videos-finalizados/EP04_Craude_8_Mil_Prints_FINAL.mp4`.

| Item | Pedido | Medido |
|---|---|---|
| Resolução | 1080×1920 | 1080×1920, sem bordas pretas |
| Quadros | 60 fps nativos | 60/1 constante, 5.394 quadros, nenhum idêntico ao anterior |
| Duração | até 90 s | 89,9 s |
| Vídeo | MP4 H.264 | H.264 High, yuv420p, 4,2 Mbps (51 MB) |
| Áudio | AAC 48 kHz | AAC-LC estéreo, 48 kHz, 298 kbps |
| Volume | voz clara, sem distorção | −14,0 LUFS, pico −1,5 dBFS |
| Voz × trilha (durante a fala) | voz na frente | voz −13,1 dB · trilha −31,1 dB · efeitos −30,5 dB |
| Voz × boca e legenda | sincronizadas | 0 ms de desvio entre a voz do arquivo final e a narração que gerou bocas e legendas |
| Final | clique e corte | corte em 88,2 s; silêncio total de 88,9 s ao fim |

**Clareza da fala.** O áudio do arquivo final foi transcrito por reconhecimento de fala: 177 de 198 palavras iguais ao roteiro. As outras são quase todas grafia ("Craude" → "Claud", "vinte e oito" → "28"); a única troca de sentido foi "a assinatura" → "essa natura", na fala de 57 s. A diferença mediana entre legenda e transcrição é 0,05 s. Em inícios de frase depois de pausa ela chega a 0,5 s, porque o reconhecedor marca o começo ainda no silêncio.

**Conferências pedidas.**
- Fita da webcam: mesma peça, posição e inclinação no plano em que o narrador cola a fita (7,9 s) e no plano final (84 s).
- Cláusula "Beneficiário • dono da IA": dentro da lupa e destacada, legível de 71,5 a 73,4 s.
- Print 8.001: vista de cima, com a borda do guarda-roupa e um tufo de pelo escuro em primeiro plano; cama e luar batem com o mapa do quarto.
- Legenda, chat e contador não se cobrem nos quadros revisados.

**Revisão visual.** Prévia de 8 s, folhas de contato a cada 0,5 s antes do render e um quadro por segundo do arquivo final. 33 quadros do MP4 foram comparados com os mesmos quadros desenhados do zero: no pior caso, 0,26% dos pixels mudam de forma visível. A avaliação foi feita por quadros, medições e transcrição, não assistindo em tempo real.

**Corrigido entre o primeiro e o segundo render.** Relógio da madrugada, que voltava no tempo durante a cascata de prints (agora vai de 00:00 a 03:07); janelas da pilha que tampavam os olhos do Sherex; sombra em cima do guarda-roupa, que tinha borda reta e aparecia cedo demais.

**Limitação conhecida.** No jogo, o quadro é atualizado a 12 por segundo de propósito, como piada, até o pouso; as legendas e o resto do vídeo seguem a 60.
