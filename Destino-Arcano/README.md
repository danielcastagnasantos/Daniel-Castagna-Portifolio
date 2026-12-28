# Destino Arcano

RPG animado em episódios verticais. O público vota na próxima ação do Nilo.

## Instalar

```bash
npm install      # Node 22 ou mais novo, FFmpeg no PATH
```

O Remotion baixa o navegador dele se não encontrar um. Para usar outro: `CHROME_PATH=/caminho/do/chrome`. Assar cenários e mural precisa do Playwright (`npm i -g playwright`).

## Produzir um episódio de novo

Troque `ep02` pelo episódio.

```bash
npm run audio -- ep02        # opcional: refaz o mix (precisa da trilha e dos efeitos em fontes-audio/)
npm run previa -- ep02       # primeiros 5 segundos, em 60 FPS
npm run episodio -- ep02     # vídeo completo com música
npm run capa -- ep02
npm run episodio -- ep02 so=3,7   # refaz só esses trechos e junta com os já renderizados
npm run verificar -- ep02    # resolução, FPS, codecs, duração, trechos pretos, pedaço da tela piscando, volume, mono
node scripts/quadros.mjs EP02 pasta 60,120,300 .4   # quadros soltos para conferir, em escala 0,4
```

O vídeo completo leva uns 12 minutos em 4 núcleos. O corpo é dividido em 16 trechos iguais: ao usar `so=`, inclua todos os trechos que o plano alterado toca, senão aparece um pulo na emenda.

Saída: `Vídeos finalizados/Destino Arcano/T01/EP02/`. Os MP4 e WAV não vão para o git.

## Outros comandos

```bash
npm run studio       # editor do Remotion
npm test             # regras da campanha e números da tela
npm run typecheck
npm run cenarios     # assa todos os fundos (ou: npm run cenarios geral luta)
npm run mural        # textura do mural, antes dos cenários
npm run pecas        # guerreiros usados na legião
npm run fichas       # folhas de poses em referencias/fichas
npm run avatar       # marca/avatar.png (símbolo) e marca/avatar-nilo.png (foto de perfil)
```

## Votação

```bash
npm run campanha -- estado EP01
npm run campanha -- resultado EP01 B
npm run campanha -- apurar EP01 comentarios.json 2027-01-02T15:00:00-03:00 --gravar
npm run campanha -- rolar EP02 fuga-porta 12 "passa sem ruído" "a porta prende a capa"
```

`comentarios.json` é uma lista de `{"plataforma","perfil","texto","data"}`. Vale o último voto de cada perfil em cada plataforma até o prazo. Empate pede desempate. Sem votos, continua pendente.

## Onde fica cada coisa

| Pasta | Conteúdo |
|---|---|
| `config/` | nome da série (`serie.json`), nomes dos personagens, voz e origem do áudio |
| `src/rig/` | esqueleto, poses, caminhada, rosto e mãos, para qualquer personagem |
| `src/personagens/` | desenho de cada personagem |
| `src/cenarios/` | castelo, cripta, túnel e pátio em shader, câmeras e projeção |
| `src/plano.ts` | atalhos para montar um plano: ator em cena, câmera de perto, mistura de luz |
| `src/fx/`, `src/ui/` | fogo, fogueira, explosão, faíscas, magia, porta que derrete, bolha de lembrança, placas, vida, barra de chefe, relógio, itens, fichas, legendas e votação |
| `src/pecas/` | D20 em 3D, caixa, vórtice, objetos do quarto do Nilo, pedrinha, tocha e soldado sem cabeça |
| `src/episodios/epXX/` | roteiro com tempos (`linha.json`), números e opções (`config.json`), a ordem dos planos (`Episodio.tsx`), os planos e a capa |
| `campanha/` | regras, arcos e um JSON por episódio |
