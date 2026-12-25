# Validação técnica — EP02 "Orelha"

Medido em `videos-finalizados/EP02_Orelha_FINAL.mp4` com `npm run validar -- videos-finalizados/EP02_Orelha_FINAL.mp4`.

| Item | Pedido | Medido |
|---|---|---|
| Resolução | 1080×1920 | 1080×1920, sem bordas pretas |
| Quadros | 60 fps nativos | 60/1 constante, 6.234 quadros, nenhum idêntico ao anterior |
| Duração | 85–105 s | 103,9 s |
| Vídeo | MP4 de alta qualidade | H.264 High, yuv420p, 6,0 Mbps (82 MB) |
| Áudio | sincronizado | AAC-LC estéreo, 48 kHz, 298 kbps |
| Volume | sem distorção | −14,0 LUFS, pico real −1,5 dBTP |
| Voz × trilha (durante a fala) | voz na frente | voz −13,0 dB · trilha −30,4 dB · efeitos −29,9 dB |
| Planos | — | 42 planos, média de 2,5 s, o mais longo com 7,7 s (universo da picanha) |
| Final | corte seco | corte seco no quadro final, sem tela preta |

**Quadros realmente animados.** O md5 de cada quadro decodificado foi comparado com o anterior: zero repetidos. Como o grão muda a cada quadro, as cenas também foram desenhadas sem grão, em amostras de 1 a cada 5 quadros (1.247): nenhuma igual à anterior.

**Sincronia e clareza.** O áudio do arquivo final foi transcrito por reconhecimento de fala: 266 de 279 palavras idênticas ao roteiro. As diferenças são quase todas de grafia ("três" → "3", "dois mil e oitocentos reais" → "R$ 2.800"). Diferença mediana entre legenda e transcrição: 0,1 s.

**Revisão visual.** Folhas de contato de todas as cenas, com amostras densas na perseguição, e um quadro por segundo do arquivo final. A avaliação foi feita por quadros e medições; ninguém ouviu nem assistiu ao vídeo em tempo real antes da entrega.

**Corrigido na revisão.** Gancho escuro; coleira escondida na banheira; bandeja e costela na frente de rostos; apito na altura do olho; "SEGURANÇA" espelhado; textos saindo da tela; pata sobre o olho da piscadela; linguiças flutuando acima da bandeja; legenda demorando a sair em pausas.
