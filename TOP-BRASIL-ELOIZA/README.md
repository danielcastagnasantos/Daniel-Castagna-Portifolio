# TOP-BRASIL-ELOIZA

Comercial das consultoras Eloiza e Thays Miranda, Top Brasil Proteção Veicular. Projeto independente: nada aqui altera `topbrasil-anuncio/`.

Comercial completo: 26,5 s, 1080x1920, 60 quadros por segundo. Nome, telefone e Instagram ficam só em `src/dados.ts`. Direção e crítica em `DIRECAO.md`, licenças em `CREDITOS.md`.

```bash
npm install
python cinema/painel.py                                   # mostradores do painel
cinema/filmar.sh carro.blend filme                        # filma em 1080x1920 (Blender 5.2, retomável)
for p in garagem porta partida frontal; do python cinema/revelar.py filme/$p public/filme/$p 0 1 --estavel; done
python cinema/clipes.py rife49.onnx public/filme          # cenas com pessoas e veículos: 24 para 60 quadros, cor, placas apagadas
python audio/comercial.py                                 # voz, trilha, efeitos e src/falas.json (tempos do filme)
npm run comercial                                         # Remotion + FFmpeg, 60 quadros por segundo
python audio/comercial.py thays && npm run comercial -- --consultora=thays   # a mesma peça para a Thays Miranda
npm run comercial -- --quadros=320,700 --pasta=out/provas # só imagens de conferência
```

Python: `bpy opencv-python-headless OpenEXR onnxruntime pillow` para `cinema/`; `numpy scipy soundfile pyloudnorm` para `audio/`. Vídeos em `Vídeos finalizados/Top Brasil/`, uma pasta por consultora, na raiz do repositório.
