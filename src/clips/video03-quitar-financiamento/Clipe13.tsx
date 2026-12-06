import React from 'react';
import { ChalkText } from '../../components/ChalkText';
import { SfxEvent } from '../../components/SfxEvent';
import { ChalkClipShell } from '../../components/ChalkPrimitives';
import { ScenarioComparisonCards } from '../../components/interactive';
import {
  CHALK_COLORS,
  ClipAudioTimestamps,
  getWordFrame,
} from '../../components/chalkTheme';
import rawTs from '../../data/video03-quitar-financiamento/clipe13_timestamps.json';

const ts = rawTs as ClipAudioTimestamps;
export const VIDEO03_CLIPE13_FRAMES = ts.durationInFrames;

const F_C1 = getWordFrame(ts.words, 'Sobrevivencia', { fallback: 220 });
const F_C2 = getWordFrame(ts.words, 'Acelerado', { fallback: 580 });
const F_C3 = getWordFrame(ts.words, 'Tubarao', { fallback: 880 });

export const Clipe13: React.FC = () => {
  return (
    <ChalkClipShell
      timestamps={ts}
      chapterTag="13/16 • OS 3 CENÁRIOS REAIS"
      background="09_lousa_positivo_verde_sutil.jpg"
    >
      <SfxEvent sfx="whoosh" from={F_C1 - 10} />
      <SfxEvent sfx="pop" from={F_C1} />
      <SfxEvent sfx="pop" from={F_C2} />
      <SfxEvent sfx="cash_ding" from={F_C3} />

      <div style={{ marginTop: 18, textAlign: 'center' }}>
        <ChalkText
          text="OS 3 CENÁRIOS REAIS: QUANTO VOCÊ ARRANCA DO BANCO"
          startFrame={6}
          durationFrames={30}
          font="caveat"
          size={74}
          weight={700}
          color={CHALK_COLORS.yellow}
          align="center"
        />
        <ChalkText
          text="Simulação real: Financiamento de R$ 40.000 em 60x de R$ 1.151 (R$ 29.043 de juros)"
          startFrame={34}
          durationFrames={28}
          font="patrick"
          size={31}
          color={CHALK_COLORS.cream}
          align="center"
        />
      </div>

      {/* ScenarioComparisonCards centralizados */}
      <div style={{ marginTop: 40, width: 1640, marginLeft: 'auto', marginRight: 'auto' }}>
        <ScenarioComparisonCards cardFrames={[F_C1 - 8, F_C2 - 8, F_C3 - 8]} seed={4310} />
      </div>
    </ChalkClipShell>
  );
};
