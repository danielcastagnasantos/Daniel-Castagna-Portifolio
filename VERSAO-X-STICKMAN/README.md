# Versão X — Stickman

Projeto Remotion (React + TypeScript + Canvas 2D) de animações procedurais de stickman para o canal Versão X.
Cada quadro é desenhado de forma determinística como função do tempo, a 1080 × 1920 e 60 FPS reais.

## Episódio 1 — "Transforme as críticas"

| Item | Arquivo |
| --- | --- |
| Vídeo final (H.264 + AAC, 1080×1920, 60 fps, 33,27 s) | `vídeos finalizados/VERSAO_X_TRANSFORME_AS_CRITICAS.mp4` |
| Prévia dos 5 primeiros segundos (60 fps) | `previa/VERSAO_X_TRANSFORME_AS_CRITICAS_previa_5s.mp4` |
| Capa vertical (PNG 1080×1920) | `capa/VERSAO_X_TRANSFORME_AS_CRITICAS_capa.png` |
| Trilha + efeitos (WAV 48 kHz, gerado) | `public/audio/transforme-as-criticas.wav` |
| Versão só com efeitos sonoros (sem música) | `vídeos finalizados/VERSAO_X_TRANSFORME_AS_CRITICAS_SO_EFEITOS.mp4` (`npm run render:efeitos`) |
| Manifesto do episódio | `episodio.json` |

A trilha é **original**, sintetizada em código (`src/audio`). A música do vídeo de referência não foi usada,
porque não havia autorização de uso. Os efeitos sonoros saem da mesma lista de eventos (`fx.ts`) que move
a animação, por isso cada impacto, salto, aterrissagem e respingo cai no quadro exato.

## Bastidor — Método VIRA

Vídeo de venda do Método VIRA no formato bastidor do canal (43,5 s, 1080×1920, 60 fps), feito só com a capa
oficial e as quatro páginas reais do ebook (`public/bastidor/`), o episódio "Transforme as críticas" renderizado
ao vivo pelo mesmo motor e narração ElevenLabs com legenda palavra a palavra.

| Item | Arquivo |
| --- | --- |
| Vídeo final | `vídeos finalizados/VERSAO_X_BASTIDOR_METODO_VIRA.mp4` |
| Prévia 5 s | `previa/VERSAO_X_BASTIDOR_METODO_VIRA_previa_5s.mp4` |
| Capa | `capa/VERSAO_X_BASTIDOR_METODO_VIRA_capa.png` |
| Narração / mix | `public/bastidor/narracao.mp3`, `public/bastidor/mix.wav` |

`npm run render:bastidor`, `npm run preview:bastidor`, `npm run cover:bastidor`. Os tempos de cada palavra
(para legendas e cortes) ficam em `src/episodes/bastidor-metodo-vira/timing.ts`.

## "A hora de subir" v2 (stickman 3D na identidade do canal)

- Composição: `AHoraDeSubir` · final: `vídeos finalizados/VERSAO_X_A_HORA_DE_SUBIR_v2.mp4` · legenda ao lado.
- Coreografia: `src/episodes/a-hora-de-subir/show.ts`; cenário, blocos e objetos: `world.ts`; legendas: `timing.ts`.
- Personagem 3D reutilizável: `src/holo3d/stick.ts` (`hero`, `critic`, `mom`), com poses por direção e rostos.
- `npm run audio:subir2`, `npm run render:subir2`, `npm run cover:subir2`. Áudio só com narração e efeitos, sem música.
- Revisão rápida: `npx tsx scripts/3d/lab.ts scripts/3d/lab-subir.ts saida.png 0.3 8 1.7 4.4 35`.

## "A hora de subir" v1, substituída (abertura realista + holograma 3D)

Post normal do canal, sem anúncio, no formato do vídeo de referência enviado em 22/12/2026 (roteiro, cenas e trilha próprios).

- Composição: `VoceTemQueSubir` · final: `vídeos finalizados/VERSAO_X_A_HORA_DE_SUBIR.mp4` · legenda ao lado.
- Tempos, legendas e cortes: `src/episodes/voce-tem-que-subir/timing.ts`; cenas: `show.ts`.
- Kit 3D reutilizável em `src/holo3d/`: `human.ts` (pessoa com ossos, poses por direção), `materials.ts` (holograma, rede elástica, partículas), `post.ts` (brilho), `poses.ts`.
- Pessoas: malha base do MakeHuman (CC0), convertida por `scripts/3d/build-human.py` para `public/holo/`.
- Abertura: `scripts/3d/trampolim.py` (Blender/Cycles via `pip install bpy`), quadros montados em `public/volta/abertura.mp4`.
- Revisão rápida de quadros sem Remotion: `npx tsx scripts/3d/lab.ts scripts/3d/lab-volta.ts saida.png 0.3 8 10 12 14`.
- `npm run audio:subir`, `npm run render:subir`, `npm run cover:subir`. Sem GPU o render 3D leva cerca de uma hora; `scripts/render-subir.sh <pasta> <de> <até>` faz por blocos.

## Comandos

```bash
npm install
npm run studio      # abre o Remotion Studio
npm run audio       # regenera a trilha/efeitos (≈3 s)
npm run qa          # QA físico quadro a quadro (continuidade, interpenetração, pés no apoio)
npm run preview     # prévia de 5 s
npm run render      # vídeo final em "vídeos finalizados/"
npm run cover       # capa
npm run typecheck
```

Em ambientes sem Chrome próprio, passe `--browser-executable=<caminho do chrome-headless-shell>`.

## Arquitetura (reutilizável em próximos episódios)

```
src/engine/   math (easing, molas, ruído, balística), câmera (planos, cortes, trauma/shake), CanvasStage (motion blur por acumulação)
src/rig/      esqueleto 2-ossos com IK analítico, poses e expressões faciais, desenho do herói e dos críticos
src/world/    bloco 2.5D com texto auto-ajustado (branco → dourado), partículas procedurais, cenário/abismo/poeira
src/audio/    DSP (filtros, reverb, master) e instrumentos sintetizados (808, kick, cowbell, impactos, whooshes, líquido…)
src/episodes/transforme-as-criticas/
  layout.ts     geometria do cenário e das colunas da escada
  timeline.ts   batidas (120 BPM, drop em 17,25 s) e todos os instantes-chave
  blocks.ts     trajetória contínua de cada bloco (segurado → voo balístico → assentamento → repouso)
  hero.ts / enemies.ts   coreografia procedural (antecipação, compressão, transferência de peso, pés plantados)
  rocks.ts, stream.ts, fx.ts, shots.ts, scene.ts, soundtrack.ts
```

Para um novo episódio, crie outra pasta em `src/episodes/` reaproveitando `engine`, `rig`, `world` e `audio`,
e registre a composição em `src/Root.tsx`.
