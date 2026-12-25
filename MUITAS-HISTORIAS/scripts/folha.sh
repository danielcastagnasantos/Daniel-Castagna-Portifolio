#!/bin/bash
# folha de contato para revisão: scripts/folha.sh <tempos separados por vírgula> <saida.jpg> [colunas] [comp]
D=$(mktemp -d); node scripts/quadros.mjs ${4:-EP01} s:$1 $D 0.34 || exit 1
ffmpeg -v error -y -framerate 1 -pattern_type glob -i "$D/*.jpeg" -vf "tile=${3:-7}x$(( ( $(ls $D | wc -l) + ${3:-7} - 1 ) / ${3:-7} )):padding=6" -frames:v 1 -q:v 3 $2; rm -r $D
