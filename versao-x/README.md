# Versão X — Divulgação Método VIRA

Composição Remotion independente (não altera episódios anteriores) que começa como o
EP11 do Versão X e vira a apresentação do curso em e-book **Método VIRA**.

| Saída | Arquivo |
| --- | --- |
| Vídeo final (1080×1920, 60 fps, H.264 + AAC 48 kHz estéreo) | `Vídeos Finalizados/VERSAOX_METODO_VIRA_FINAL.mp4` |
| Capa | `Vídeos Finalizados/VERSAOX_METODO_VIRA_CAPA.png` |
| Narração separada | `Vídeos Finalizados/VERSAOX_METODO_VIRA_NARRACAO.wav` |
| Versão com gancho de venda (34,6 s) | `Vídeos Finalizados/VERSAOX_METODO_VIRA_GANCHO.mp4` |
| Narração da versão com gancho | `Vídeos Finalizados/VERSAOX_METODO_VIRA_GANCHO_NARRACAO.wav` |
| Legenda para publicação | `Vídeos Finalizados/VERSAOX_METODO_VIRA_LEGENDA.txt` |

O repositório é público: o vídeo, a capa e a narração **não** são versionados (ficam só
na máquina de quem renderiza, até a decisão de publicar), e o e-book pago também não
(`fontes/` e `public/vira/pages/` estão no `.gitignore`).

## Comandos

```bash
npm install
# coloque o e-book em fontes/Metodo_VIRA_Ebook.pdf e gere as páginas da cena 8:
python3 scripts/extract_pages.py
python3 scripts/mix_audio.py      # trilha + efeitos + mix (-14 LUFS) -> public/vira/audio/
npm run studio                    # pré-visualização
npm run render:vira               # render final -> out/VERSAOX_METODO_VIRA_FINAL.mp4
python3 scripts/mix_gancho.py     # mix da versão com gancho
npm run render:gancho             # versão com gancho -> out/VERSAOX_METODO_VIRA_GANCHO.mp4
npm run capa:vira                 # capa -> out/VERSAOX_METODO_VIRA_CAPA.png
```

Se o Chrome do Remotion não puder ser baixado, aponte para um Chrome local:
`REMOTION_BROWSER=/caminho/do/chrome-headless-shell npm run render:vira`.

## Estrutura

- `src/vira/timeline.json` — **fonte única de tempo**: cenas, falas (com tempos palavra a
  palavra), grupos de legenda, palavras douradas e marcas de sincronia. Lida pelo Remotion
  e pelo script de áudio.
- `src/vira/Main.tsx` — composição `VersaoXMetodoVira` (transições entre cenas, legendas, grão, áudio).
- `src/vira/scenes/` — uma cena por arquivo (S1S2 = EP11 → celular, S3 Claude, S4 editor,
  S5 calendário, S6 impacto, S7 e-book 3D, S8 páginas, S9 card final).
- `src/vira/components/` — fundo, personagem, legendas, logo VX vetorial, e-book 3D, efeitos.
- `src/vira/gancho/` — composição `VersaoXMetodoViraGancho`: abre com o gancho ("Esse vídeo
  inteiro foi feito sem eu aparecer"), cena da câmera que trava, reaproveita as cenas 3, 4, 5,
  7, 8 e 9 (reposicionadas; mesma fala = mesma sincronia) e fecha com "Não deixa pra amanhã".
  Tempos em `src/vira/timeline_gancho.json`; mix em `scripts/mix_gancho.py`.
- `src/vira/Capa.tsx` — still `VersaoXMetodoViraCapa`.
- `scripts/mix_audio.py` — trilha e efeitos sintetizados do zero (originais, livres para
  uso comercial), ducking automático pela voz, áudio original do EP11 nos primeiros 5,15 s,
  normalização -14 LUFS / pico verdadeiro ≤ -1 dBTP.
- `public/vira/` — EP11, capa original do e-book, páginas do PDF, miniaturas do EP11,
  fontes Montserrat, texturas de grão, falas (`vo/`) e mix (`audio/`).
- `scripts/extract_pages.py` — renderiza as páginas do e-book usadas na cena 8.
- `fontes/` (local, fora do git) — e-book e textos de venda usados como referência de conteúdo.

## Narração

ElevenLabs, voz "Lucas Z. – Warm & Credible Narrator (PT-BR)", modelo eleven_v4, gerada
frase a frase. A voz original do EP11 não estava disponível no workspace do ElevenLabs.
Tempos das legendas: ElevenLabs Scribe; conferência final da pronúncia com Whisper (medium).

## Paleta

Preto `#070707` · Branco `#F9F9F8` · Dourado `#D1B57D` · Vermelho `#C62539` (só alertas) · Montserrat 800/900.

## "Degraus" (animação original, sem narração)

Placas com insultos jogadas pela multidão viram a escada do personagem.
Composição `VersaoXDegraus` (1080x1920, 60 fps, 32 s).

```bash
npm run story:degraus   # gera src/vira/degraus/story.json (tempos, física, câmera)
npm run mix:degraus     # trilha + efeitos originais -> public/vira/audio/VERSAOX_DEGRAUS_MIX.wav
npm run render:degraus  # out/VERSAOX_DEGRAUS.mp4
```

- `src/vira/degraus/rig.tsx` — boneco articulado com poses e cinemática inversa nas pernas
- `src/vira/degraus/anim.ts` — interpolação de poses, trajetórias balísticas das placas, câmera suavizada (PCHIP)
- `src/vira/degraus/Degraus.tsx` — cenário, placas, luz dourada, texto final
