# Muitas Histórias — guia do projeto

Canal de histórias curtas de ficção em animação 2D vertical. **Independente** do Versão X, do Hipótese X e do portfólio que hospeda esta pasta: não misture identidade visual, fontes de dados nem código.

## O que define a marca
- Cartoon 2D vetorial: cabeças grandes, olhos circulares brilhantes, sobrancelhas que atuam, braços de mangueira, contorno azul-uva `#2A2044` de 7 unidades.
- Amarelo `#FFC933` e roxo `#7A3FF2`. Calçadão em ondas, ipês e bandeirinhas são a assinatura do cenário.
- Etiqueta amarela torta com sombra roxa para rótulos. Pouco texto fora da legenda.
- Proibido: emoji no lugar de personagem, imagem parada com zoom, fotorrealismo, 3D, copiar quadros ou voz de outro criador.

## Regras de direção (skill em `scripts/SKILL-diretor.md`)
1. Plano escrito antes do código (`episodes/EPxx/roteiro/plano_de_direcao.md`): movimento, luz, câmera e som por plano.
2. Nada linear em gesto. Use `E.back`, `E.outExpo`, `mola`, `eco`. Antecipe todo gesto grande.
3. Caminhada só com `caminhada()` e deslocamento por `velocidade()`, que mantém o pé de apoio plantado.
4. Um ponto mais claro por plano (`Foco`) e vinheta sempre.
5. Informação visual nova a cada 1,5–3 s.
6. Gesto grande tem som no mesmo quadro. Silêncio antes de revelação. Narração sempre na frente.
7. O rosto de quem importa fica acima de y≈1400: a legenda ocupa y≈1440–1580.

## Onde fica cada coisa
| Quero mudar | Arquivo |
|---|---|
| cores, tamanho e posição da legenda, 60 fps | `src/config/tema.ts` |
| personagem (cabelo, roupa, medidas) | `src/config/personagens.ts` |
| expressão facial | `src/config/expressoes.ts` |
| rig, mãos, pernas, capa | `src/characters/` |
| cenários / objetos / efeitos | `src/environments/`, `src/props/`, `src/effects/` |
| ordem e corte dos planos | `src/episodes/EP01/planos.ts` |
| sons e curva da trilha | `episodes/EP01/som.json` |

## Convenções técnicas
- Tempo é sempre em **segundos absolutos do episódio** (`T`); os cortes casam com `palavras.json`.
- Animação é função pura do tempo. Sem `Math.random`, sem CSS transition: use `rand`/`ruido` com semente.
- Origem do personagem = chão, entre os pés. Léo tem ~850 unidades. `Solto` gira pelo meio do corpo (voo, queda).
- Mão erguida com o cotovelo cruzando o rosto: use `cotE`/`cotD` negativo.
- `brilhoOlhos` é exclusivo de quem está usando poder (Gravitus).
- Nunca rode dois scripts que empacotam (`render.mjs`, `quadros.mjs`) no mesmo instante com o cache vazio: o webpack disputa o arquivo.
- Vídeo de 60 quadros reais. Não interpole de 30.

## Decisões do EP01
- **Trilha**: a música do vídeo de referência não tem licença conhecida, então a trilha é original, na mesma linguagem (caixinha de música dedilhada, lá menor harmônico, ~100 BPM). Existe versão sem música para usar o som oficial dentro do aplicativo.
- **Vozes**: narrador e Léo = "Micael" (ElevenLabs v4); Gravitus = "Davi", 16% mais grave. Nenhuma voz clonada.
- **Poder do Léo**: bolha quase transparente de alcance fixo que anda com ele. O que está dentro perde o poder; o que está fora continua. Vale para todos os planos.
- **Datas**: 17 anos em 2026, foto de 14/03/2015 aos 6 (11 anos antes).
- Falas adaptadas do roteiro entregue estão em `narracao.txt` palavra por palavra.

## Segurança
Chaves de API nunca entram no repositório. Nada é publicado automaticamente em rede social.
