---
name: youtube-ctr-seo
description: >-
  Guia oficial de YouTube CTR e SEO para o canal Quadro Negro Finanças:
  criação obrigatória de 3 opções de Thumbnails de alto CTR (1280x720) como
  composições <Still> no Remotion (<VIDEO_ID>-Thumb01, Thumb02, Thumb03) no
  padrão Quadro Negro Limpo + mascote ChalkShark, e geração do pacote completo
  de SEO em src/data/<VIDEO_ID>/youtube_seo.txt (5 títulos <= 60 caracteres,
  descrição com gancho + capítulos e tags <= 500 caracteres).
---

# Skill: YouTube CTR & SEO (Quadro Negro Finanças)

Use esta skill em **todo vídeo novo** (em conjunto com `quadro-negro-financas`)
para maximizar taxa de cliques (CTR), retenção inicial e descoberta orgânica no YouTube.

---

## 1. Padrão Oficial de Thumbnails: Quadro Negro Limpo + `ChalkShark` (`<Still>` 1280x720)

Todo vídeo `<VIDEO_ID>` deve ter **3 composições `<Still>` independentes** registradas no `src/Root.tsx`, testando 3 gatilhos psicológicos diferentes para Teste A/B no YouTube Studio:

- `<VIDEO_ID>-Thumb01`
- `<VIDEO_ID>-Thumb02`
- `<VIDEO_ID>-Thumb03`

### Especificações Técnicas das Thumbnails
- **Componente no Remotion**: `<Still>` (importado de `'remotion'`)
- **Resolução**: `width={1280}` e `height={720}` (16:9 padrão YouTube)
- **IDs**: sempre com hífen (`-`), nunca underline (`_`)
- **Arquivo local**: `src/clips/<VIDEO_ID>/Thumbnails.tsx`
- **Exportação no Colab**: renderizadas automaticamente via `npx remotion still` como `.png` em `/content/drive/MyDrive/YouTube_Financas_Clipes/<VIDEO_ID>/thumbnails/`

### Regras Visuais — Quadro Negro Limpo + Mascote Gigante (`BigSharkThumbnail`)
1. **Sem poluição visual e sem glow neon exagerado**:
   - Use sempre o componente oficial `src/components/BigSharkThumbnail.tsx` sobre um background limpo de lousa (`01_lousa_preta_classica.jpg`, `08_lousa_alerta_vermelho_sutil.jpg` ou `09_lousa_positivo_verde_sutil.jpg`, `showFrame={false}`).
   - **Proibido** encher a tela de desenhos pequenos, grades, caixas empilhadas ou brilho neon artificial. A força vem do **contraste limpo entre o mascote gigante à esquerda e a tipografia gigante à direita**.
2. **Composição oficial 50/50 (regra de ouro)**:
   - **Metade Esquerda (`left: -34` a `-60`, `bottom: -34` a `-44`, `sharkSize: 660` a `735`)**: mascote tubarão **GIGANTE** ancorado no canto inferior esquerdo (ocupando ~50% da largura e ~75–82% da altura, estilo closeup recortado na base), usando `flipX` nas poses voltadas para a esquerda (`apontando`, `desconfiado_oculos`) para encarar/apontar direto para o texto.
   - **Metade Direita (`left: ~605..1240`)**: **apenas texto gigante e limpo em giz** (`Caveat` `weight: 700`, `110px` a `278px`, 2 a 3 linhas curtíssimas de altíssimo impacto), acompanhado no máximo de um sublinhado em giz (`ThumbUnderline`), preço riscado (`ThumbStrikeText`) ou selo limpo (`ThumbChalkPill`).
3. **Paleta Giz Limpa (alto contraste natural na lousa)**:
   - **Branco giz**: `#F4F3EE` (texto âncora)
   - **Amarelo giz**: `#F7E396` / `#FFE066` (número ou palavra-chave de impacto)
   - **Vermelho/Coral giz**: `#FF6B6B` (alerta, perda, rachadura, risco)
   - **Verde giz**: `#8CE0B0` (virada, ganho, solução)
4. **Zona segura do YouTube**:
   - Mantenha sempre o **canto inferior direito (`190x75px`) livre** para não colidir com o selo de duração do vídeo no YouTube.
5. **Complementar o título**:
   - Nunca repita o título inteiro na thumbnail — use 2–3 palavras que criam curiosidade imediata junto com o título.

### Os 3 Ângulos Obrigatórios

| ID | Ângulo / Gatilho | Composição Recomendada |
| :--- | :--- | :--- |
| `<VIDEO_ID>-Thumb01` | **Curiosidade / Contraste / Ação** | `ChalkShark` (`chocado`, `desconfiado_oculos` ou `pensando`) + 1 elemento em giz quebrando/contrastando + frase curta de impacto (`PARE DE GUARDAR`, `-88%`). |
| `<VIDEO_ID>-Thumb02` | **Número / Revelação Chocante** | `ChalkShark` (`apontando` com `flipX` ou `espantado_exclamacao`) apontando para 1 número gigante (`97%`, `R$ 1,1M`) + 2 palavras curtas (`DO NADA!`, `SÓ JUROS`). |
| `<VIDEO_ID>-Thumb03` | **Alerta / Urgência / Choque** | `ChalkShark` (`panico`, `bravo` ou `gritando_surpreso`) + transformação chocante (`R$ 100 → R$ 12`, `ARMADILHA!`) + 1 desenho simples de perda/risco. |

---

## 2. Pacote Completo de SEO (`src/data/<VIDEO_ID>/youtube_seo.txt`)

Para todo vídeo novo, gere obrigatoriamente o arquivo `src/data/<VIDEO_ID>/youtube_seo.txt` pronto para copiar e colar no YouTube Studio, contendo:

### A. 5 Opções de Títulos de Alto CTR (até 60 caracteres cada)
- Cada título deve ter **no máximo 60 caracteres** (conte os caracteres reais antes de salvar).
- Varie os 5 ângulos: curiosidade, número concreto, alerta/erro comum, contraste e benefício direto.

### B. Descrição Otimizada
1. **Gancho nas 2 primeiras linhas (até ~150 caracteres)** com a palavra-chave principal logo no início.
2. **Resumo objetivo** com 3 a 4 bullet points do que será desenhado na lousa.
3. **Capítulos (`00:00 ...`)** calculados somando a duração real (`durationSeconds`) de cada clipe em `src/data/<VIDEO_ID>/clipeXX_timestamps.json`.
4. **CTA curto + Aviso legal educacional + 3 hashtags**.

### C. Tags do YouTube (até 500 caracteres no total)
- Uma única linha com tags separadas por vírgula, respeitando o limite rígido de **<= 500 caracteres**.

---

## 3. Checklist de Validação Antes do `git push`

1. As 3 `<Still>` (`<VIDEO_ID>-Thumb01`, `Thumb02`, `Thumb03`) usam `<ChalkShark ... staticMode />` no padrão **Quadro Negro Limpo**, com no máximo 2–3 palavras/números gigantes e canto inferior direito livre.
2. Nenhuma thumbnail tem excesso de caixas, poluição visual ou glow neon exagerado.
3. `src/data/<VIDEO_ID>/youtube_seo.txt` foi gerado com 5 títulos (`<= 60` chars), capítulos reais e tags (`<= 500` chars).
4. `npm.cmd run typecheck` passa sem erros.
