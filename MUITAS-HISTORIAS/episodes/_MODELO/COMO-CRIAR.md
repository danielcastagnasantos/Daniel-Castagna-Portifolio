# Como criar um episódio

1. Copie `episodes/EP01/roteiro` para `episodes/EP02/roteiro`. Escreva `narracao.txt` com uma frase por linha.
2. Faça o `plano_de_direcao.md` antes do código: movimento, luz, câmera e som de cada plano.
3. Gere a narração (ElevenLabs, voz "Micael") e salve em `episodes/EP02/narracao/`.
4. Transcreva e alinhe: `scripts/transcrever.py`, `scripts/montar_narracao.py`, `scripts/alinhar.py`. Eles trazem os caminhos e pausas do EP01 no topo; ajuste para o EP02. O resultado é `palavras.json` e `envelope.json` em `src/episodes/EP02/`.
5. Copie `src/episodes/EP01/{Episodio.tsx,planos.ts,voz.ts}`, troque os planos e registre a composição em `src/Root.tsx`.
6. Reaproveite personagens, praça, sala, cozinha, efeitos e transições. Crie só o que faltar.
7. Prévia de 8 s, folha de contato, correções, `som.json`, mixagem e render final.
