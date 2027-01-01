# Muitas Histórias

Animações 2D verticais (1080×1920, 60 fps) feitas em Remotion + React + TypeScript + SVG, com mixagem em Python e FFmpeg.

## Começar
```bash
cd MUITAS-HISTORIAS
npm install
pip install numpy scipy soundfile librosa pyloudnorm   # só para refazer o áudio
npm run studio                                         # editar vendo ao vivo
```

## Renderizar o episódio de novo
```bash
npm run render        # = python3 scripts/mixar.py EP01 && node scripts/render.mjs
```
Sai em `videos-finalizados/EP01_Superpoderes_FINAL.mp4`. Outras saídas:
```bash
node scripts/render.mjs --ate 8 --saida videos-finalizados/EP01_Preview.mp4   # prévia de 8 s
node scripts/quadros.mjs EP01-Capa 0 capas 1 png                                  # capa
scripts/folha.sh 1,2,3,4 revisao.jpg 4                                            # folha de contato
python3 scripts/legendas_srt.py EP01                                              # .srt
node scripts/render.mjs --audio assets/audio/EP01_mix_sem_musica.wav --saida videos-finalizados/EP01_Superpoderes_SEM_MUSICA.mp4
npm run varrer    # procura erros e quadros idênticos em todo o episódio
npm run validar   # mede formato, 60 fps reais, volume e silêncio do vídeo final
```

Episódio 02:
```bash
npm run render:ep02   # mixagem + render final
npm run capa:ep02     # capa em videos-finalizados
npm run validar -- videos-finalizados/EP02_Orelha_FINAL.mp4
```

Episódio 03:
```bash
npm run render:ep03
npm run capa:ep03
npm run validar -- videos-finalizados/EP03_Vida_Secreta_do_Orelha_FINAL.mp4
```

Episódio 04:
```bash
npm run render:ep04
npm run capa:ep04
npm run validar -- videos-finalizados/EP04_Craude_8_Mil_Prints_FINAL.mp4
```

## Pastas
- `src/characters` rig articulado reutilizável · `src/config` elenco, expressões e tema · `src/animations` easing, molas, caminhada
- `src/environments`, `src/props`, `src/effects`, `src/camera`, `src/transitions`, `src/subtitles` biblioteca de cena
- `src/episodes/EPxx` planos e cenas · `episodes/EPxx` roteiro, narração, sons e prévias
- `assets` fontes, trilha e efeitos · `videos-finalizados`, `capas` entregas
- `assets/characters` folhas de expressões, poses e elenco

## Usar um personagem
```tsx
<Personagem d={LEO} t={T} x={540} y={1600} expr={[[0, 'neutro'], [1.2, 'susto']]}
  olhar={[0.6, 0]} p={{ maoD: [200, -60], formaD: 'aponta', cabRot: 6 }} />
```
Personagem novo é uma linha em `src/config/personagens.ts`.

O Orelha tem rig próprio, com quatro vistas (`sentado`, `lado`, `empe`, `barriga`):
```tsx
<Orelha t={T} x={540} y={1500} vista="lado" expr="sapeca" corpo={0.2} item={<Costela />} />
```
`corpo` é a visibilidade do corpo. Coleira e objetos continuam visíveis em qualquer valor. Expressões em `src/config/expressoesOrelha.ts`.

Craude, Gato e Sherex (EP04) também têm rig próprio em `src/characters`. A folha de modelos é a composição `Folha-EP04`. Janelas, chamada de vídeo, contador, chat, contrato e webcam ficam em `src/props/Computador.tsx`.

O elenco do EP05 usa o rig comum (`src/config/personagens.ts`); folha de modelos em `Folha-EP05`, objetos em `src/props/Fidelia.tsx`, lojas, estátua e palanque em `src/environments/Fidelia.tsx`. A música-assinatura é editada por `scripts/assinatura.py EP05`, a partir do bloco `assinatura` de `episodes/EP05/som.json`, e `npm run audio:ep05` faz edição e mixagem.

O EP06 segue o mesmo caminho: folha de modelos em `Folha-EP06`, objetos em `src/props/Zeca.tsx` (piano, foice-maquininha, dominó, ficha, bolo), casa da vó em `src/environments/CasaVo.tsx`, e `npm run audio:ep06`, `render:ep06` e `capa:ep06`.

O EP07 também: folha de modelos em `Folha-EP07`, objetos em `src/props/Ipe.tsx` (balão de pensamento, fone, gelo), prédio e elevador em `src/environments/Ipe.tsx`, e `npm run audio:ep07`, `render:ep07` e `capa:ep07`.

O EP08 também: etiquetas de data, lupa e armadura em `src/props/Data.tsx`, e `npm run audio:ep08`, `render:ep08` e `capa:ep08`.

O EP09 e o EP10 são as Partes 1 e 2 de uma história: Santa Fidélia à noite em `src/environments/FideliaNoite.tsx`, objetos em `src/props/Sono.tsx`, e `npm run audio:ep09`, `render:ep09`, `capa:ep09` (idem `ep10`).

O EP11 volta a Santa Fidélia de dia: objetos em `src/props/Verdade.tsx`, e `npm run audio:ep11`, `render:ep11`, `capa:ep11`.

O EP12 tem cenários em `src/environments/CasaDuda.tsx`, objetos em `src/props/Bilhetes.tsx`, e `npm run audio:ep12`, `render:ep12`, `capa:ep12`.

O EP13 tem cenários em `src/environments/Garantia.tsx`, objetos em `src/props/Garantia.tsx`, e `npm run audio:ep13`, `render:ep13`, `capa:ep13`.

O EP14 tem cenários em `src/environments/Portas.tsx`, objetos em `src/props/MicroOndas.tsx`, e `npm run audio:ep14`, `render:ep14`, `capa:ep14`.

O EP15 tem elenco em `src/characters/ElencoFiado.tsx`, cenários em `src/environments/Fiado.tsx`, objetos em `src/props/Fiado.tsx`, e `npm run audio:ep15`, `render:ep15`, `capa:ep15`.
O EP16 tem objetos em `src/props/Procurado.tsx`, cenários em `src/environments/Procurado.tsx`, e `npm run audio:ep16`, `render:ep16`, `capa:ep16`. O áudio precisa de `assets/audio/musica/macarena.mp3`, que é de terceiros e não está no repositório.

## Criar o próximo episódio
Veja `episodes/_MODELO/COMO-CRIAR.md`. As próximas histórias estão em `episodes/PROXIMOS.md`.
