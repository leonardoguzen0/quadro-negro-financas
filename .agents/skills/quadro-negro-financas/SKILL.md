---
name: quadro-negro-financas
description: >-
  Guia oficial de estilo, arquitetura por VIDEO_ID e fluxo automatizado de
  produção para criação de clipes de finanças no Remotion (Full HD 1080p
  1920x1080, 30fps, 15 a 60 segundos) com estética de quadro negro, giz de cera
  pastel, roughjs, filtros SVG de giz, narração neural via scripts/gerar_audio.py
  (edge-tts WordBoundary), 3 thumbnails <Still> + pacote SEO (skill
  youtube-ctr-seo), entrega no GitHub e junção automática em 1080p no Google
  Colab Pro.
---

# Skill: Quadro Negro Finanças (Remotion)

Use esta skill sempre que o usuário colar um roteiro dividido em clipes ou pedir
para criar, editar ou revisar vídeos, clipes, gráficos, áudios e animações neste projeto.

## 0. Organização Obrigatória por Vídeo (`VIDEO_ID`)

Cada novo vídeo deve ter um **`VIDEO_ID`** exclusivo em kebab-case com numeração de dois dígitos, por exemplo:
- `video01-juros-compostos`
- `video02-taxa-selic`
- `video03-reserva-emergencia`

Todos os arquivos de um vídeo ficam isolados em suas pastas exclusivas:

```text
src/clips/<VIDEO_ID>/         # Clipes TSX (Clipe01.tsx, Clipe02.tsx, ...) + Thumbnails.tsx
src/data/<VIDEO_ID>/          # roteiro.txt (+ roteiro.docx), clipeXX_timestamps.json e youtube_seo.txt
public/audio/<VIDEO_ID>/      # Narrações MP3 (clipe01.mp3, clipe02.mp3, ...)
```

### Padrão Obrigatório de ID de Composição e Still no `src/Root.tsx`
- **Clipes de vídeo (`<Composition>`)**: `<VIDEO_ID>-Clipe01`, `<VIDEO_ID>-Clipe02`, `<VIDEO_ID>-Clipe03`, ...
- **Thumbnails (`<Still>` 1280x720)**: `<VIDEO_ID>-Thumb01`, `<VIDEO_ID>-Thumb02`, `<VIDEO_ID>-Thumb03`
- **Nunca use underline (`_`) no `id`** — o Remotion aceita apenas letras, números e hífen (`-`).
- **Use sempre zero à esquerda (`01`, `02`, ..., `09`, `10`)** para garantir ordenação alfabética exata na renderização em lote e na junção automática com `ffmpeg concat` no Google Colab.

---

## 1. Fluxo Obrigatório de Produção (Ponta a Ponta)

Sempre que o usuário colar um roteiro dividido em clipes, defina o `<VIDEO_ID>` e
execute **obrigatoriamente** as 5 etapas abaixo em ordem (consultando também a skill `.agents/skills/youtube-ctr-seo/SKILL.md`):

### Etapa (A) — Salvar Roteiro + Gerar Áudios e Timestamps Exatos (`scripts/gerar_audio.py`)
- Salve o texto completo do roteiro dividido por clipes (com cabeçalhos `=== Clipe01 ===`, `=== Clipe02 ===`, ...) em `src/data/<VIDEO_ID>/roteiro.txt`.
- Gere também (para abrir diretamente como documento formatado no Google Docs) `src/data/<VIDEO_ID>/roteiro.docx` usando `python-docx` (com título do vídeo e seções por clipe).
- Rode `python scripts/gerar_audio.py --video <VIDEO_ID> --script src/data/<VIDEO_ID>/roteiro.txt` (ou clipe a clipe) usando a voz padrão `pt-BR-AntonioNeural` e eventos `WordBoundary` (`fps: 30`).
- O script gera automaticamente:
  - Áudio narrado em `public/audio/<VIDEO_ID>/clipe01.mp3`, `clipe02.mp3`, ...
  - Timestamps exatos em `src/data/<VIDEO_ID>/clipe01_timestamps.json` com `videoId`, `clipId` (`<VIDEO_ID>-Clipe01`), `audioFile`, `fps: 30`, `durationInFrames`, `segments` e `words` contendo `startFrame` e `endFrame` exatos.
- *Nota de ambiente:* Como `edge-tts` acessa a rede (Microsoft Speech), se a execução sandboxed não tiver rede, rode o comando com acesso à rede habilitado.

### Etapa (B) — Criar Cada Clipe em `src/clips/<VIDEO_ID>/` Sincronizado com `<Audio>`, `<ChalkShark>` e `<SfxEvent>`
- Crie um componente independente por clipe em `src/clips/<VIDEO_ID>/` (ex.: `src/clips/video01-juros-compostos/Clipe01.tsx`).
- Importe o JSON `src/data/<VIDEO_ID>/clipe01_timestamps.json` e inclua `<Audio src={staticFile(timestamps.audioFile)} />` dentro do `<Chalkboard>` (via `<ChalkClipShell>`).
- **Obrigatório — Mascote `<ChalkShark>`**: inclua o mascote tubarão (`src/components/ChalkShark.tsx`) em cenas-chave de todos os novos clipes, escolhendo a pose mais expressiva dentre as **20 poses reais** em `public/mascote/`:
  `neutro`, `pensando`, `chocado`, `apontando`, `panico`, `positivo_joinha`, `feliz_rindo`, `desconfiado_oculos`, `triste`, `bravo`, `professor_lousa`, `gritando_surpreso`, `comemorando`, `entediado_sono`, `nervoso_timido`, `espantado_exclamacao`, `duvida_tanto_faz`, `anotando_estudando`, `olhos_dinheiro`, `envergonhado`.
- **Obrigatório — Efeitos Sonoros `<SfxEvent>`**: adicione de 2 a 4 `<SfxEvent>` (`src/components/SfxEvent.tsx`) sincronizados nos frames exatos das ações visuais (título escrevendo, impacto, quebra, dinheiro, transição), usando os 6 SFX locais em `public/sfx/` (`chalk_write`, `pop`, `whoosh`, `alert_drop`, `crack`, `cash_ding`) com volume equilibrado (`0.15` a `0.25`) para nunca competir com a narração.
- Sincronize títulos, subtítulos, curvas de gráfico, cards, mascote, SFX e legendas usando diretamente os `startFrame` e `endFrame` reais do JSON (ex.: `getWordFrame(timestamps.words, 'palavra')` ou `secToFrame(sec, 30)`).
- Exporte `durationInFrames` vindo do próprio JSON (`timestamps.durationInFrames`).

### Etapa (C) — Criar 3 Thumbnails (`<Still>`) e Pacote SEO (Skill `youtube-ctr-seo`)
- **Obrigatório em todo vídeo novo** seguindo todas as regras de `.agents/skills/youtube-ctr-seo/SKILL.md`:
  1. Crie `src/clips/<VIDEO_ID>/Thumbnails.tsx` com 3 componentes de alto CTR (`1280x720`, 3–4 palavras gigantes, alto contraste em quadro negro, giz vibrante):
     - `Thumb01`: Curiosidade / Contraste
     - `Thumb02`: Número / Resultado chocante
     - `Thumb03`: Alerta / Urgência
  2. Gere `src/data/<VIDEO_ID>/youtube_seo.txt` contendo:
     - 5 opções de títulos de alto CTR (até 60 caracteres cada)
     - Descrição otimizada com gancho nas 2 primeiras linhas + resumo + capítulos calculados a partir da duração real dos clipes
     - Tags separadas por vírgula (até 500 caracteres no total)

### Etapa (D) — Registrar Clipes e Thumbnails no `src/Root.tsx`
- Registre todos os clipes como `<Composition>` em `src/Root.tsx` (`id` no padrão `<VIDEO_ID>-Clipe01`, `width={1920}`, `height={1080}`, `fps={30}`, `durationInFrames` do JSON).
- Registre as 3 thumbnails como `<Still>` em `src/Root.tsx` (`id` no padrão `<VIDEO_ID>-Thumb01`, `<VIDEO_ID>-Thumb02`, `<VIDEO_ID>-Thumb03`, `width={1280}`, `height={720}`).
- Valide com `npm.cmd run typecheck` (`tsc --noEmit`) antes de versionar.

### Etapa (E) — Publicar no GitHub (`git add`, `git commit`, `git push`)
- Confirme que `node_modules/`, `out/`, `build/` e `.remotion/` estão no `.gitignore`.
- Execute `git add .`, `git commit` (com mensagem descritiva do `<VIDEO_ID>` criado/atualizado) e `git push origin main`.
- Em seguida, no Google Colab Pro (`render_colab.ipynb`), basta informar `NOME_DO_VIDEO = "<VIDEO_ID>"` para:
  1. Renderizar todos os clipes nativamente em **Full HD 1080p (`1920x1080`, 30fps, H.264 `yuv420p`)** em `.../clipes/`
  2. Renderizar as 3 thumbnails PNG em `.../thumbnails/`
  3. Copiar `youtube_seo.txt`, `roteiro.txt` (e `roteiro.docx`, se existir) para a pasta do vídeo no Drive
  4. Copiar todos os MP3s para `.../audios/` e gerar `{VIDEO_ID}_AUDIO_COMPLETO.mp3` via `ffmpeg concat`
  5. Juntar apenas os `Clipe*` no arquivo final `{VIDEO_ID}_FINAL_1080P.mp4` e desligar o Colab automaticamente.

---

## 2. Especificações Técnicas Obrigatórias

- **Resolução padrão**: **Full HD 1080p (`1920x1080`, 16:9)** — exportada nativamente sem `--scale=2` (`--codec=h264 --pixel-format=yuv420p`), combinando alta nitidez vetorial de SVG/`roughjs`/Google Fonts com render rápido em CPU no Colab Pro.
- **Framerate**: `30 fps`
- **Duração por clipe**: Definida exatamente por `durationInFrames` do `*_timestamps.json` gerado pelo `edge-tts` (normalmente 15 a 60 segundos = `450` a `1800` frames).
- **Áudio**: Armazenar em `public/audio/<VIDEO_ID>/<slug>.mp3` e referenciar com `<Audio src={staticFile(timestamps.audioFile)} />`.
- **Regras de Hooks do React (obrigatório)**: Sempre declarar todos os hooks (`useCurrentFrame`, `useVideoConfig`, `useMemo`, `useDrawProgress`, etc.) no topo absoluto do componente, **antes** de qualquer retorno condicional (`if (...) return null`) ou JSX, e nunca chamar hooks dentro de `if`, loops ou ternários, para evitar **React Error #310** no render.

## 3. Estética de Lousa, 10 Backgrounds Full HD e Paleta Giz Pastel

O projeto usa 10 backgrounds reais em Full HD em `public/backgrounds/` integrados ao componente `Chalkboard.tsx` (com seleção automática via `background="auto"` + `context={chapterTag}` no `ChalkClipShell`, ou escolha manual via prop `background`):

| Key (`background`) | Arquivo em `public/backgrounds/` | Contexto Recomendado |
| :--- | :--- | :--- |
| `classica` *(padrão)* | `01_lousa_preta_classica.jpg` | Padrão geral, aberturas, fechamentos e thumbnails limpas |
| `verde_escolar` | `02_lousa_verde_escolar.jpg` | Aulas conceituais e explicações didáticas clássicas |
| `ardosia_carvao` | `03_ardosia_carvao_texturizada.jpg` | Contexto histórico (Londres séc. XVII, escambo, ouro) |
| `grade_quadriculada` | `04_lousa_grade_quadriculada.jpg` | Gráficos (`ChalkChart`), simulações numéricas, juros compostos, estatísticas |
| `moldura_madeira` | `05_lousa_moldura_madeira.jpg` | Cenas especiais com moldura clássica embutida |
| `bordas_financas` | `06_lousa_bordas_financas.jpg` | Resumos financeiros e quadros temáticos |
| `azul_marinho` | `07_lousa_azul_marinho.jpg` | Mapas globais, dólar, proteção internacional, oceano/ilhas |
| `alerta_vermelho` | `08_lousa_alerta_vermelho_sutil.jpg` | Perdas, inflação, armadilhas, dívida ruim, fraude, alertas |
| `positivo_verde` | `09_lousa_positivo_verde_sutil.jpg` | Ativos, ganhos, dividendos, 3 baldes, multiplicação, saída |
| `grade_pontilhada` | `10_lousa_grade_pontilhada.jpg` | Fluxogramas, mapas mentais, passo a passo, linhas do tempo, ciclos |

- **Regra obrigatória**: sempre deixar `background="auto"` no `<ChalkClipShell>` (que escolhe automaticamente via `resolveChalkboardBackground(chapterTag)`) ou passar explicitamente a key mais adequada ao tema da cena quando quiser controle fino.
- **Cor de fallback da lousa**: `#1A2421` (nunca preto puro `#000000`).

### Paleta Giz Pastel (Semântica Financeira)

| Token | Hex | Uso recomendado |
| :--- | :--- | :--- |
| `white` | `#F4F3EE` | Texto principal, eixos, divisórias, fórmulas |
| `cream` | `#EAE6D9` | Subtítulos, rótulos secundários |
| `yellow` | `#F7E396` | Destaques, títulos de impacto, palavras-chave |
| `green` | `#8CE0B0` | Juros compostos, crescimento, lucro, rendimento |
| `blue` | `#95D5F2` | Aportes mensais, capital investido, base |
| `coral` | `#F4A6A6` | Inflação, dívidas, custos, alertas |
| `lavender` | `#CDB4DB` | Metas de longo prazo, comparações |
| `peach` | `#F8C291` | Callouts, setas explicativas, badges |
| `muted` | `#9FB0AA` | Grades sutis, notas de rodapé, eixos secundários |

## 4. Tipografia Manuscrita (`@remotion/google-fonts`)

Carregue e reutilize sempre as fontes configuradas em `src/components/chalkTheme.ts`:

- **`Caveat`** (pesos `600`, `700`): Títulos principais, números grandes de impacto, fórmulas destacadas, anotações manuscritas.
- **`Patrick Hand`** (peso `400`): Corpo de texto, frases explicativas, legendas de gráficos, eixos e valores de tabela.

## 5. Filtro SVG de Textura de Giz

Para dar aspecto poroso e granulado de giz verdadeiro em textos e desenhos SVG,
utilize os filtros SVG definidos em `Chalkboard.tsx` (`#chalk-texture` e `#chalk-text-texture`):

- Baseados em `<feTurbulence>` + `<feDisplacementMap>` com `seed` fixo para zero flicker entre frames.
- Use `scale` moderado (`1.5` para texto em `#chalk-text-texture`; `2.6` para traços grossos em `#chalk-texture`).
- Sempre envolva a cena com `<Chalkboard>`.

## 6. Traços Orgânicos com `roughjs` Desenhados Progressivamente

Todos os gráficos, caixas, setas, sublinhados e ilustrações devem usar `roughjs` com desenho progressivo controlado por `useCurrentFrame()`:

1. **Determinismo absoluto**: Sempre passe um `seed` numérico constante (nunca `Math.random()`).
2. **Geração em SVG via `rough.generator()`**: Converta com `generator.toPaths(drawable)`.
3. **Animação progressiva de traço**: Use `pathLength={1}`, `strokeDasharray={1}` e `strokeDashoffset={1 - progress}` para linhas/curvas, e `<clipPath>` progressivo para áreas com hachura (`fillStyle: 'hachure'`).

## 7. Sincronia Exata via `*_timestamps.json` (`edge-tts`)

### Formato padrão gerado por `scripts/gerar_audio.py --video <VIDEO_ID>`

```json
{
  "videoId": "video01-juros-compostos",
  "clipId": "video01-juros-compostos-Clipe01",
  "slug": "clipe01",
  "audioFile": "audio/video01-juros-compostos/clipe01.mp3",
  "voice": "pt-BR-AntonioNeural",
  "fps": 30,
  "durationSeconds": 17.69,
  "durationInFrames": 531,
  "text": "Texto completo narrado...",
  "words": [
    {
      "index": 0,
      "word": "Se",
      "startSec": 0.1,
      "endSec": 0.3,
      "startFrame": 3,
      "endFrame": 9
    }
  ],
  "segments": []
}
```

- Prefira sempre usar `startFrame` / `endFrame` diretamente via `getWordFrame(timestamps.words, 'palavra')` (ou `secToFrame(sec, 30)` = `Math.round(sec * fps)` quando trabalhar com segundos).

## 8. Estrutura de Pastas do Projeto

```text
scripts/
├── gerar_audio.py                       # Gera MP3 (edge-tts) + *_timestamps.json por VIDEO_ID
├── gerar_roteiro_docx.py                # Converte roteiro.txt em roteiro.docx formatado
└── generate_sfx.py                      # Gera os 6 SFX locais sem copyright em public/sfx/
src/
├── Root.tsx                             # <VIDEO_ID>-Clipe01..NN + <VIDEO_ID>-Thumb01..03
├── index.ts                             # Entry point do Remotion (registerRoot)
├── clips/
│   └── <VIDEO_ID>/                      # Clipes sincronizados + Thumbnails <Still>
│       ├── Clipe01.tsx
│       ├── Clipe02.tsx
│       └── Thumbnails.tsx
├── components/                          # Componentes-base reutilizáveis
│   ├── chalkTheme.ts                    # Paleta giz pastel, fontes, secToFrame e getWordFrame
│   ├── Chalkboard.tsx                   # Fundo de lousa #1A2421 + filtros SVG de giz
│   ├── ChalkText.tsx                    # Texto manuscrito com escrita progressiva
│   ├── ChalkChart.tsx                   # Gráfico financeiro em roughjs sincronizado
│   ├── ChalkPrimitives.tsx              # Primitivos roughjs, carimbos, setas e legendas
│   ├── ChalkShark.tsx                   # Mascote tubarão em giz (20 poses PNG)
│   └── SfxEvent.tsx                     # Efeitos sonoros sincronizados (<Sequence> + <Audio>)
└── data/
    └── <VIDEO_ID>/                      # Roteiro, Timestamps JSON e Pacote SEO YouTube
        ├── roteiro.txt
        ├── roteiro.docx
        ├── clipe01_timestamps.json
        ├── clipe02_timestamps.json
        └── youtube_seo.txt
public/
├── audio/
│   └── <VIDEO_ID>/                      # Narrações em MP3 geradas pelo edge-tts
│       ├── clipe01.mp3
│       └── clipe02.mp3
├── backgrounds/                         # 10 backgrounds Full HD de lousa (01..10)
├── mascote/                             # 20 PNGs transparentes do mascote tubarão (01..20)
└── sfx/                                 # 6 efeitos sonoros locais (chalk_write, pop, whoosh, alert_drop, crack, cash_ding)
```
