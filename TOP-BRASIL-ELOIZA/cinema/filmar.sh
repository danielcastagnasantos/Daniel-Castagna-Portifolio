#!/bin/bash
# filma os quatro planos da abertura em 1080x1920; pode ser interrompido e retomado
AQUI="$(cd "$(dirname "$0")" && pwd)"; CARRO="$1"; SAIDA="$2"
filma(){ for p in frontal garagem porta partida; do python "$AQUI/cena.py" "$CARRO" "$SAIDA/$p" --plano $p --ate 999 --amostras 6 --fios 3 --partes 2 --resto $1 2>&1 | grep -E "^QUADRO|rror"; done; }
filma 0 & filma 1 & wait
