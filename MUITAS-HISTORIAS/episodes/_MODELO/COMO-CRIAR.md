# Como criar um episódio

1. Copie `episodes/EP02/roteiro` para `episodes/EPxx/roteiro`. Escreva `narracao.txt` com uma frase por linha.
2. Faça o `plano_de_direcao.md` antes do código: movimento, luz, câmera e som de cada plano.
3. Gere a narração (ElevenLabs, voz "Micael") e salve em `episodes/EPxx/narracao/`.
4. Descreva pausas e encaixes em `narracao/montagem.json` (veja o do EP02). Rode `python3 scripts/montar.py EPxx`, transcreva e rode `python3 scripts/alinhar.py EPxx`. O resultado é `palavras.json` e `envelope.json` em `src/episodes/EPxx/`. Confira de ouvido ou por transcrição as palavras gritadas: o alinhamento erra mais nelas.
5. Copie `src/episodes/EP02/{Episodio.tsx,planos.ts,voz.ts}`, troque os planos e registre a composição em `src/Root.tsx`.
6. Reaproveite personagens (Orelha incluído), praça, casa, churrascaria, efeitos e transições. Crie só o que faltar.
7. Prévia de 8 s, folha de contato, correções, `som.json`, mixagem e render final.
