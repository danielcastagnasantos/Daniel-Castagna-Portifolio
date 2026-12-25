# Validação técnica — EP03 "Vida Secreta do Orelha"

Medido em `videos-finalizados/EP03_Vida_Secreta_do_Orelha_FINAL.mp4`.

| Item | Pedido | Medido |
|---|---|---|
| Resolução | 1080×1920 | 1080×1920, sem bordas pretas |
| Quadros | 60 fps nativos | 60/1 constante, 6.894 quadros, nenhum idêntico ao anterior |
| Duração | 90–115 s | 114,9 s |
| Vídeo | MP4 de alta qualidade | H.264 High, yuv420p, 5,5 Mbps (84 MB) |
| Áudio | sincronizado | AAC-LC estéreo, 48 kHz, 298 kbps |
| Volume | sem distorção | −14,0 LUFS, pico −1,6 dBFS |
| Voz × trilha (durante a fala) | voz na frente | voz −13,3 dB · trilha −30,7 dB · efeitos −28,4 dB |
| Pós-créditos | ~1 s de preto antes | preto de 108,25 a 109,10 s |
| Final | corte seco para preto | corte em 114,62 s |

**Sincronia e clareza.** O áudio do arquivo final foi transcrito por reconhecimento de fala: 318 de 332 palavras idênticas ao roteiro; quase todas as diferenças são de grafia ("cinco" → "5"). Diferença mediana entre legenda e transcrição: 0,015 s. No coro "PARABÉNS, ALEXANDRE!", o nome foi reconhecido quando o trecho é transcrito sozinho e trocado por "Orelha" na transcrição do vídeo inteiro; a faixa e a legenda mostram o nome.

**Revisão visual.** Folhas de contato a cada 0,5 s antes do render e um quadro por segundo do arquivo final. 28 quadros do MP4 foram comparados com os mesmos quadros desenhados do zero: no pior caso, 0,23% dos pixels mudam de forma visível. A avaliação foi feita por quadros e medições; ninguém ouviu nem assistiu ao vídeo em tempo real antes da entrega.

**Corrigido na revisão.** Olhos do Orelha duplicados depois de cada piscada (chave repetida no React, só visível no render contínuo; agora há `npm run chaves`); bilhete que entregava a piada antes da hora; eco dobrado em "ALEXANDRE?"; efeitos encobrindo o coro; braços sobre rostos na festa e na capa; mão da mãe fora da cabeça do Orelha; gravata pouco visível na fuga.
