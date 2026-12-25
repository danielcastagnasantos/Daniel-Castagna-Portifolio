# Validação técnica — EP01

Medido em `videos-finalizados/EP01_Superpoderes_FINAL.mp4` com `npm run validar`.

| Item | Pedido | Medido |
|---|---|---|
| Resolução | 1080×1920 | 1080×1920, sem bordas pretas |
| Quadros | 60 fps reais | 60/1 constante, 4.965 quadros, nenhum idêntico ao anterior |
| Duração | 65–85 s | 82,75 s |
| Vídeo | H.264, yuv420p | H.264 High, yuv420p, 7,1 Mbps |
| Áudio | AAC 48 kHz | AAC-LC estéreo, 48 kHz, 300 kbps |
| Volume | sem distorção | −14,0 LUFS, pico real −1,5 dBTP |
| Voz × trilha (durante a fala) | voz na frente | voz −12,9 dB · trilha −29,9 dB · efeitos −26,7 dB |
| Planos | ~25–35+ | 44 planos, média de 1,9 s, o mais longo com 4,6 s |
| Final | corte seco e silêncio | corte para preto em 81,3 s |

**Quadros duplicados.** O teste compara o md5 de cada quadro decodificado. Um vídeo de controle, com 30 fps duplicados para 60, acusou 30 repetidos em 60; o episódio acusou zero. Como o grão também muda a cada quadro, há uma segunda medida: as cenas foram desenhadas sem grão, em amostras de 1 a cada 3 quadros, e nenhuma saiu igual à anterior.

**Sincronia e clareza.** A mixagem final foi transcrita por reconhecimento de fala: 238 de 246 palavras idênticas ao roteiro. Seis das sete diferenças são de grafia ("oito" → "8"); a outra é "impedir" ouvido como "pedir" (37,5 s). Diferença mediana entre legenda e transcrição: 0,1 s.

**Revisão visual.** Um quadro a cada 0,5 s do render de revisão e um a cada 2 s do final. A avaliação foi feita por quadros e medições; ninguém ouviu nem assistiu ao vídeo em tempo real antes da entrega.

**Corrigido na revisão.** Fundo sem desfoque na abertura; poucas pessoas com poder na praça; tênis atravessando o chão na passada; legenda sobre os pés em "mais dois passos"; "VUOOOM!" sobre os rostos; buzina cobrindo "excursão".
