#!/usr/bin/env bash
# Render em blocos: cada bloco vira um MP4 sem áudio; no fim junta tudo com a mixagem.
# Uso: scripts/render-a-hora-de-subir.sh <pasta> <de> <ate>   |   scripts/render-a-hora-de-subir.sh <pasta> junta
set -euo pipefail
cd "$(dirname "$0")/.."
OUT=$1
BROWSER=${REMOTION_BROWSER:+--browser-executable=$REMOTION_BROWSER}
mkdir -p "$OUT"
if [ "$2" = junta ]; then
  (cd "$OUT" && ls bloco-*.mp4 | sort | sed "s/.*/file '&'/" > lista.txt)
  ffmpeg -v error -y -f concat -safe 0 -i "$OUT/lista.txt" -i public/subir/mix.wav -map 0:v -map 1:a -c:v libx264 -preset medium -crf 18 -maxrate 18M -bufsize 30M -pix_fmt yuv420p -c:a aac -b:a 320k -shortest -movflags +faststart "vídeos finalizados/VERSAO_X_A_HORA_DE_SUBIR_v2.mp4"
else
  npx remotion render src/index.ts AHoraDeSubir "$OUT/$(printf 'bloco-%05d.mp4' "$2")" --frames="$2-$3" --muted --codec=h264 --crf=15 --image-format=jpeg --jpeg-quality=95 --concurrency="${CONC:-2}" --gl=swangle $BROWSER
fi
