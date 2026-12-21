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
| Manifesto do episódio | `episodio.json` |

A trilha é **original**, sintetizada em código (`src/audio`). A música do vídeo de referência não foi usada,
porque não havia autorização de uso. Os efeitos sonoros saem da mesma lista de eventos (`fx.ts`) que move
a animação, por isso cada impacto, salto, aterrissagem e respingo cai no quadro exato.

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
