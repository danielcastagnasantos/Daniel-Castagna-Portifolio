# Top Brasil Proteção Veicular | Anúncio para Stories

Anúncio vertical (1080 × 1920, 60 fps) em três versões de teste A/B, com a consultora Thays Miranda. Os veículos são modelos 3D iluminados em um estúdio virtual, com câmera, luz e reflexos calculados quadro a quadro em Three.js + React Three Fiber dentro do Remotion.

Os arquivos prontos ficam em [`Vídeos finalizados`](./Vídeos%20finalizados).

| Arquivo | Versão | Gancho | Duração |
| --- | --- | --- | --- |
| `TopBrasil_Thays_Emocional.mp4` | A | "Você trabalhou tanto pra conquistar o seu veículo…" | 24,0 s |
| `TopBrasil_Thays_Curiosidade.mp4` | B | "Você sabe quanto custa proteger o seu veículo?" | 24,6 s |
| `TopBrasil_Thays_Identificacao.mp4` | C | "Se o seu veículo parasse hoje, quanto isso afetaria a sua rotina?" | 24,9 s |
| `TopBrasil_Thays_Capa.png` | capa | "Você conquistou. Agora, proteja." | imagem |

## Trocar textos e contatos

Tudo o que muda com frequência está em dois arquivos:

- `src/dados/anuncio.ts`: consultora, cargo, telefone, chamada do botão, aviso legal e cores;
- `src/dados/versoes.ts`: textos dos ganchos e o instante em que cada palavra aparece.

Também dá para editar pelo painel de propriedades do Remotion Studio, sem mexer em código:

```bash
npm install
npm run studio
```

O Studio calcula os veículos ao vivo, com menos amostras por quadro. Depois de rodar `npm run placas`, ligue a propriedade `placas` para reproduzir as imagens já renderizadas, com qualidade final e sem engasgos.

## Renderizar de novo

```bash
npm run placas                  # planos 3D em sequência de imagens (demora; retoma de onde parou)
npm run videos                  # as três versões + capa em "Vídeos finalizados"
npm run videos -- --versoes=a   # só uma versão
npm run videos -- --trabalho=out/blocos   # guarda os trechos: se for interrompido, continua de onde parou
npm run quadros -- --id=TopBrasil-Thays-Emocional --t=1,5,12,20   # folha de contato para revisão
```

### Anúncio do Daniel (serviço de criação de vídeos)

Cenas em `src/daniel`; contato, cores e tempos ficam em `src/daniel/base.tsx`. Resultado em "Anúncio Daniel Castagna".

```bash
npm run placas -- --planos=malha --de=48 --ate=186   # malha 3D
npm run placas -- --planos=abre,vitrine              # abertura e vitrine
python3 ferramentas/audio/daniel.py                  # narração, trilha e master
npm run daniel                                       # Instagram, WhatsApp e capa
```

Mudou só texto, telefone ou áudio? As placas 3D continuam valendo: rode apenas `npm run videos`.

Em computador com placa de vídeo o 3D sai muito mais rápido. Sem ela, veja as variáveis no topo de `ferramentas/render/comum.mjs`.

## Áudio

`public/audio` guarda, em FLAC, a mixagem final (`master-*`) e as pistas separadas (`voz-*`, `trilha-*`, `efeitos-*`). A propriedade `audio: "pistas"` abre cada camada na linha do tempo do Studio. Para refazer a partir das fontes (Python 3 com `numpy`, `scipy`, `soundfile`, `pyloudnorm` e `pedalboard`):

```bash
cd ferramentas/audio
python mixar.py          # voz + trilha + efeitos, -14 LUFS, pico real abaixo de -1 dBTP
```

## Organização

```
src/dados       textos, contatos, tempos da narração
src/anuncio     composição, tipografia, tela de contato e capa
src/cenas       câmera, luz e movimento de cada plano 3D
src/estudio     motor de iluminação: softboxes, reflexos, piso, lente, cor
src/marca       logomarca original em curvas e símbolo do WhatsApp
public/modelos  veículos 3D preparados
ferramentas     preparação dos modelos, áudio, marca e renderização
```

Autores e licenças em [`CREDITOS.md`](./CREDITOS.md).
