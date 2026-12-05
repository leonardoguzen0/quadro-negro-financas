# Pasta de Áudios (`public/audio/`)

Coloque aqui os arquivos de narração (`.mp3` ou `.wav`) de cada clipe.

## Convenção recomendada

- Áudio do clipe: `public/audio/clipe01_teste.mp3`
- Timestamps gerados pelo Whisper (Etapa A do `render_colab.ipynb`): `src/data/clipe01_teste.timestamps.json`
- Uso dentro de um clipe Remotion:

```tsx
import { Audio, staticFile } from 'remotion';

<Audio src={staticFile('audio/clipe01_teste.mp3')} />
```
