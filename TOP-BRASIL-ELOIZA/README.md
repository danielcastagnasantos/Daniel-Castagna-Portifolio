# TOP-BRASIL-ELOIZA

Comercial da consultora Eloiza, Top Brasil Proteção Veicular. Projeto independente: nada aqui altera `topbrasil-anuncio/`.

**Etapa atual: prévia de 5 s, aguardando aprovação.** Direção e crítica em `DIRECAO.md`, licenças em `CREDITOS.md`.

```bash
npm install
python cinema/painel.py                                   # mostradores do painel
cinema/filmar.sh carro.blend filme                        # filma em 1080x1920 (Blender 5.2, retomável)
for p in garagem porta partida frontal; do python cinema/revelar.py filme/$p public/filme/$p 0 1 --estavel; done
python audio/previa.py                                    # voz, trilha e efeitos
npm run previa                                            # Remotion + FFmpeg, 60 quadros por segundo
```

Python: `bpy opencv-python-headless OpenEXR pillow` para `cinema/`; `numpy scipy soundfile pyloudnorm` para `audio/`. Vídeos em `Vídeos finalizados/Top Brasil/Eloiza/`, na raiz do repositório.
