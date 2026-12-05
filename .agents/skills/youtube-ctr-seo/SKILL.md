---
name: youtube-ctr-seo
description: >-
  Guia oficial de YouTube CTR e SEO para o canal Quadro Negro Finanças:
  criação obrigatória de 3 opções de Thumbnails de alto CTR (1280x720) como
  composições <Still> no Remotion (<VIDEO_ID>-Thumb01, Thumb02, Thumb03) e
  geração do pacote completo de SEO em src/data/<VIDEO_ID>/youtube_seo.txt
  (5 títulos <= 60 caracteres, descrição com gancho + capítulos e tags <= 500
  caracteres).
---

# Skill: YouTube CTR & SEO (Quadro Negro Finanças)

Use esta skill em **todo vídeo novo** (em conjunto com `quadro-negro-financas`)
para maximizar taxa de cliques (CTR), retenção inicial e descoberta orgânica no YouTube.

---

## 1. Três Opções de Thumbnail de Alto CTR (`<Still>` 1280x720 no Remotion)

Todo vídeo `<VIDEO_ID>` deve ter **3 composições `<Still>` independentes** registradas no `src/Root.tsx`, testando 3 gatilhos psicológicos diferentes para Teste A/B no YouTube Studio:

- `<VIDEO_ID>-Thumb01`
- `<VIDEO_ID>-Thumb02`
- `<VIDEO_ID>-Thumb03`

### Especificações Técnicas das Thumbnails
- **Componente no Remotion**: `<Still>` (importado de `'remotion'`)
- **Resolução**: `width={1280}` e `height={720}` (16:9 padrão YouTube)
- **IDs**: sempre com hífen (`-`), nunca underline (`_`)
- **Arquivo local**: `src/clips/<VIDEO_ID>/Thumbnails.tsx` (exportando `Thumb01`, `Thumb02`, `Thumb03`)
- **Exportação no Colab**: renderizadas automaticamente via `npx remotion still` como `.png` em `/content/drive/MyDrive/YouTube_Financas_Clipes/<VIDEO_ID>/thumbnails/`

### Regras Visuais de Alto CTR (Legibilidade no Celular)
1. **Estética de quadro negro de alto contraste**:
   - Fundo lousa escura `#1A2421` com vinheta mais profunda (`#0D1412`) para fazer texto e gráficos saltarem na tela pequena do celular.
   - Reutilize `<Chalkboard showFrame={false} showChalkDust>` com filtro `#chalk-texture` e `#chalk-text-texture`.
2. **Máximo de 3 a 4 palavras GIGANTES**:
   - Use `Caveat` (`weight: 700`) em tamanho massivo (`115px` a `185px`), com `lineHeight: 0.92` a `1.02` e sombra escura nítida (`0 6px 22px rgba(0,0,0,0.75)`).
   - Nunca repita o título inteiro do vídeo na thumbnail — a thumbnail deve **complementar** o título e abrir um loop de curiosidade.
3. **Paleta Giz Vibrante para CTR**:
   - **Amarelo impacto**: `#FFE64D` (destaque principal / choque)
   - **Verde neon giz**: `#39FF9E` (lucro, multiplicação, curva subindo)
   - **Vermelho alerta**: `#FF5C5C` (perigo, perda, erro, curva caindo, X rabiscado)
   - **Branco giz puro**: `#FFFFFF` (contraste máximo para texto âncora)
4. **Elementos gráficos com `roughjs` (determinísticos com `seed` fixo)**:
   - Setas grossas (`strokeWidth: 7–10`), curvas exponenciais, círculos de destaque, sublinhados duplos ou linhas divisórias de contraste.
   - Sempre deixe o **canto inferior direito (`190x75px`) livre** para não colidir com o selo de duração do YouTube.

### Os 3 Ângulos Obrigatórios

| ID | Ângulo / Gatilho | Diretriz Visual |
| :--- | :--- | :--- |
| `<VIDEO_ID>-Thumb01` | **Curiosidade / Contraste** | Comparação visual imediata ("Antes vs Depois", "R$ 120k vs R$ 359k", "Erro Comum"). Divida a lousa em 2 lados contrastantes (ex.: vermelho/cinza à esquerda vs verde neon/amarelo à direita) com seta ou divisória em giz. |
| `<VIDEO_ID>-Thumb02` | **Número / Resultado Chocante** | Foco absoluto em 1 número gigante de impacto (`+R$ 239 MIL`, `3× MAIS`, `-42%`) acompanhado de gráfico dramático em `roughjs` subindo ou caindo com seta vibrante apontando para o pico. |
| `<VIDEO_ID>-Thumb03` | **Alerta / Urgência** | Gatilho de aversão à perda ("O QUE NÃO CONTAM", "ARMADILHA!", "PARE DE PERDER"). Use vermelho alerta `#FF5C5C` + amarelo `#FFE64D`, X rabiscado, ponto de exclamação ou círculo de alerta em `roughjs`. |

---

## 2. Pacote Completo de SEO (`src/data/<VIDEO_ID>/youtube_seo.txt`)

Para todo vídeo novo, gere obrigatoriamente o arquivo `src/data/<VIDEO_ID>/youtube_seo.txt` pronto para copiar e colar no YouTube Studio, contendo:

### A. 5 Opções de Títulos de Alto CTR (até 60 caracteres cada)
- Cada título deve ter **no máximo 60 caracteres** (conte os caracteres reais antes de salvar para nunca truncar no celular).
- Varie os 5 ângulos:
  1. **Curiosidade / Loop aberto**
  2. **Número concreto / Resultado**
  3. **Alerta / Erro comum**
  4. **Comparação / Contraste**
  5. **Benefício direto / Clareza prática**

### B. Descrição Otimizada
1. **Gancho nas 2 primeiras linhas (até ~150 caracteres)**: frase magnética contendo a palavra-chave principal logo no início — é o trecho visível acima da dobra nos resultados de busca.
2. **Resumo do vídeo**: 1 parágrafo curto + 3 a 4 tópicos objetivos do que o espectador vai dominar.
3. **Capítulos (`Timestamps`)**: calculados automaticamente a partir da duração real (`durationSeconds`) acumulada de cada clipe em `src/data/<VIDEO_ID>/clipeXX_timestamps.json`:
   - Sempre comece em `00:00` (obrigatório para o YouTube ativar capítulos).
   - Formato `MM:SS - Título curto do capítulo`.
4. **CTA curto + Aviso legal educacional** (conteúdo educativo, não é recomendação de investimento) + **3 hashtags** finais (ex.: `#financas #investimentos #juroscompostos`).

### C. Tags do YouTube (até 500 caracteres no total)
- Uma única linha com tags separadas por vírgula (pronta para colar direto no campo Tags do YouTube Studio).
- Misture palavras-chave principais (head terms), cauda longa (long-tail) e variações sem acento/sinônimos relevantes do tema.
- **Limite rígido**: soma total de caracteres da linha **<= 500 caracteres**.

---

## 3. Template Padrão de `src/data/<VIDEO_ID>/youtube_seo.txt`

```text
================================================================
YOUTUBE SEO & CTR — <VIDEO_ID>
================================================================

--- 5 OPÇÕES DE TÍTULOS (ATÉ 60 CARACTERES) ---
1. [Título 1 - Curiosidade] (XX chars)
2. [Título 2 - Número/Resultado] (XX chars)
3. [Título 3 - Alerta/Erro Comum] (XX chars)
4. [Título 4 - Contraste] (XX chars)
5. [Título 5 - Benefício Direto] (XX chars)

--- THUMBNAILS GERADAS (1280x720) ---
- <VIDEO_ID>-Thumb01.png : Curiosidade / Contraste
- <VIDEO_ID>-Thumb02.png : Número / Resultado chocante
- <VIDEO_ID>-Thumb03.png : Alerta / Urgência

--- DESCRIÇÃO OTIMIZADA ---
[Linha 1: Gancho forte com palavra-chave principal]
[Linha 2: Promessa clara do que o vídeo revela na lousa]

Neste vídeo desenhado no quadro negro, você vai entender na prática:
• [Ponto 1]
• [Ponto 2]
• [Ponto 3]

📌 Capítulos do vídeo:
00:00 Introdução
00:XX [Capítulo 2]
01:XX [Capítulo 3]

Se este conteúdo clareou suas finanças, deixe o like e inscreva-se para mais explicações visuais no quadro negro!

Aviso: Este vídeo tem caráter exclusivamente educacional e não constitui recomendação de investimento.

#financas #educacaofinanceira #investimentos

--- TAGS (PRONTAS PARA COLAR — ATÉ 500 CARACTERES) ---
tag 1, tag 2, tag 3, ...
```

---

## 4. Checklist de Validação Antes do `git push`

1. As 3 `<Still>` (`<VIDEO_ID>-Thumb01`, `Thumb02`, `Thumb03`) estão registradas no `src/Root.tsx` em `1280x720` (sem underline no `id`).
2. Cada thumbnail tem no máximo 3–4 palavras gigantes, alto contraste e canto inferior direito livre.
3. `src/data/<VIDEO_ID>/youtube_seo.txt` foi gerado com 5 títulos (`<= 60` caracteres cada), capítulos coerentes com a soma dos clipes e linha de tags (`<= 500` caracteres).
4. `npm.cmd run typecheck` passa sem erros.
