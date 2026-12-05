---
name: quadro-negro-financas
description: >-
  Guia oficial de estilo, arquitetura e fluxo automatizado de produção para
  criação de clipes de finanças no Remotion (1920x1080, 30fps, 15 a 60 segundos)
  com estética de quadro negro, giz de cera pastel, roughjs, filtros SVG de giz,
  narração neural via scripts/gerar_audio.py (edge-tts WordBoundary) e entrega
  automática no GitHub.
---

# Skill: Quadro Negro Finanças (Remotion)

Use esta skill sempre que o usuário colar um roteiro dividido em clipes ou pedir
para criar, editar ou revisar clipes, gráficos, áudios e animações neste projeto.

## 0. Fluxo Obrigatório de Produção (Ponta a Ponta)

Sempre que o usuário colar um roteiro dividido em clipes, execute **obrigatoriamente**
as 4 etapas abaixo em ordem:

### Etapa (A) — Gerar Áudios e Timestamps Exatos (`scripts/gerar_audio.py`)
- Rode `python scripts/gerar_audio.py` para cada clipe (ou via `--script` em lote) usando a voz padrão `pt-BR-AntonioNeural` e eventos `WordBoundary` (`fps: 30`).
- O script gera automaticamente:
  - Áudio narrado em `public/audio/<slug>.mp3` (ex.: `public/audio/clipe01.mp3`)
  - Timestamps exatos em `src/data/<slug>_timestamps.json` com `fps: 30`, `durationInFrames`, `segments` e `words` contendo `startFrame` e `endFrame` exatos.
- *Nota de ambiente:* Como `edge-tts` acessa a rede (Microsoft Speech), se a execução sandboxed não tiver rede, rode o comando do gerador de áudio com acesso à rede habilitado.

### Etapa (B) — Criar Cada Clipe em `src/clips/` Sincronizado com `<Audio>`
- Crie um componente independente por clipe em `src/clips/` (ex.: `Clipe01_Intro.tsx`, `Clipe02_Selic.tsx`).
- Importe o JSON `src/data/<slug>_timestamps.json` e inclua `<Audio src={staticFile(timestamps.audioFile)} />` dentro do `<Chalkboard>`.
- Sincronize títulos, subtítulos, curvas de gráfico, cards, anotações e legendas usando diretamente os `startFrame` e `endFrame` reais do JSON (ex.: `getWordFrame(timestamps.words, 'palavra')` ou `secToFrame(sec, 30)`).
- Exporte `durationInFrames` vindo do próprio JSON (`timestamps.durationInFrames`).

### Etapa (C) — Registrar Todas as Composições no `src/Root.tsx` com Hífen no ID
- Registre cada clipe como uma `<Composition>` em `src/Root.tsx` com:
  - **`id` usando SEMPRE hífen (`-`) e NUNCA underline (`_`)** — o Remotion aceita apenas letras, números e hífen (ex.: `Clipe01-Intro`, `Clipe01-Teste`, `Clipe02-Selic`).
  - `width={1920}`, `height={1080}`, `fps={30}` e `durationInFrames` vindo do JSON de timestamps gerado.
- Valide com `npm.cmd run typecheck` (`tsc --noEmit`) antes de versionar.

### Etapa (D) — Publicar no GitHub (`git add`, `git commit`, `git push`)
- Confirme que `node_modules/`, `out/`, `build/` e `.remotion/` estão no `.gitignore`.
- Execute `git add`, `git commit` (com mensagem descritiva dos clipes criados/atualizados) e `git push` para o repositório remoto no GitHub.

---

## 1. Especificações Técnicas Obrigatórias

- **Resolução**: `1920x1080` (Full HD 16:9)
- **Framerate**: `30 fps`
- **Duração por clipe**: Definida exatamente por `durationInFrames` do `src/data/<slug>_timestamps.json` gerado pelo `edge-tts` (normalmente 15 a 60 segundos = `450` a `1800` frames).
- **Arquitetura de clipes**: Cada clipe é um componente independente em `src/clips/`, registrado como uma `<Composition>` própria em `src/Root.tsx`.
- **Regra de ID de composição (obrigatória)**: **Nunca usar underline (`_`) no `id` das composições do Remotion** — use sempre hífen (`-`), ex.: `Clipe01-Intro`, `Clipe01-Teste`, `Clipe02-Selic`.
- **Áudio**: Armazenar arquivos de narração em `public/audio/<slug>.mp3` e referenciar com `<Audio src={staticFile('audio/<slug>.mp3')} />`.

## 2. Estética de Lousa Escura e Paleta Giz Pastel

O fundo nunca deve ser preto puro (`#000000`). Use a lousa verde-grafite profunda:

- **Fundo principal da lousa**: `#1A2421`
- **Bordas / vinheta sutil**: `#111816`
- **Centro iluminado sutil**: `#22302B`
- **Textura de giz / poeira**: camadas sutis com ruído SVG e riscos esmaecidos de apagador.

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

## 3. Tipografia Manuscrita (`@remotion/google-fonts`)

Carregue e reutilize sempre as fontes configuradas em `src/components/chalkTheme.ts`:

- **`Caveat`** (pesos `600`, `700`): Títulos principais, números grandes de impacto, fórmulas destacadas, anotações manuscritas.
- **`Patrick Hand`** (peso `400`): Corpo de texto, frases explicativas, legendas de gráficos, eixos e valores de tabela.

## 4. Filtro SVG de Textura de Giz

Para dar aspecto poroso e granulado de giz verdadeiro em textos e desenhos SVG,
utilize os filtros SVG definidos em `Chalkboard.tsx` (`#chalk-texture` e `#chalk-text-texture`):

- Baseados em `<feTurbulence>` + `<feDisplacementMap>` com `seed` fixo para zero flicker entre frames.
- Use `scale` moderado (`1.5` para texto em `#chalk-text-texture`; `2.6` para traços grossos em `#chalk-texture`).
- Sempre envolva a cena com `<Chalkboard>`.

## 5. Traços Orgânicos com `roughjs` Desenhados Progressivamente

Todos os gráficos, caixas, setas, sublinhados e ilustrações devem usar `roughjs` com desenho progressivo controlado por `useCurrentFrame()`:

1. **Determinismo absoluto**: Sempre passe um `seed` numérico constante (nunca `Math.random()`).
2. **Geração em SVG via `rough.generator()`**: Converta com `generator.toPaths(drawable)`.
3. **Animação progressiva de traço**: Use `pathLength={1}`, `strokeDasharray={1}` e `strokeDashoffset={1 - progress}` para linhas/curvas, e `<clipPath>` progressivo para áreas com hachura (`fillStyle: 'hachure'`).

## 6. Sincronia Exata via `*_timestamps.json` (`edge-tts` / Whisper)

### Formato padrão gerado por `scripts/gerar_audio.py`

```json
{
  "clipId": "Clipe01-Teste",
  "slug": "clipe01_teste",
  "audioFile": "audio/clipe01_teste.mp3",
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
  "segments": [
    {
      "id": 0,
      "startSec": 0.1,
      "endSec": 3.4375,
      "startFrame": 3,
      "endFrame": 103,
      "text": "Se você investir...",
      "words": []
    }
  ]
}
```

- Prefira sempre usar `startFrame` / `endFrame` diretamente via `getWordFrame(timestamps.words, 'palavra')` (ou `secToFrame(sec, 30)` = `Math.round(sec * fps)` quando trabalhar com segundos).

## 7. Estrutura de Pastas do Projeto

```text
scripts/
└── gerar_audio.py                 # Gera MP3 (edge-tts) + *_timestamps.json com WordBoundary
src/
├── Root.tsx                       # Registro de todas as composições (ID sempre com hífen)
├── index.ts                       # Entry point do Remotion (registerRoot)
├── clips/                         # Clipes independentes sincronizados com <Audio>
│   └── Clipe01_Teste.tsx
├── components/                    # Componentes-base reutilizáveis
│   ├── chalkTheme.ts              # Paleta giz pastel, fontes, secToFrame e getWordFrame
│   ├── Chalkboard.tsx             # Fundo de lousa #1A2421 + filtros SVG de giz
│   ├── ChalkText.tsx              # Texto manuscrito com escrita progressiva
│   └── ChalkChart.tsx             # Gráfico financeiro em roughjs sincronizado
└── data/                          # Arquivos <slug>_timestamps.json gerados por clipe
    └── clipe01_teste_timestamps.json
public/
└── audio/                         # Narrações em MP3 geradas pelo edge-tts
    └── clipe01_teste.mp3
```
