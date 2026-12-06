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
import { SharkSwap } from './shared';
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
      {/* SFX a cada card */}
      <SfxEvent sfx="whoosh" from={F_C1 - 10} />
      <SfxEvent sfx="pop" from={F_C1} />
      <SfxEvent sfx="pop" from={F_C2} />
      <SfxEvent sfx="cash_ding" from={F_C3} />

      {/* Tubarão: 19_olhos_dinheiro -> 13_comemorando (canto superior direito sem cobrir os cards) */}
      <SharkSwap
        poseA="olhos_dinheiro"
        poseB="comemorando"
        switchFrame={F_C3 - 10}
        x={1520}
        y={-8}
        size={205}
        delay={8}
      />

      <div style={{ marginTop: 14 }}>
        <ChalkText
          text="QUANTO VOCÊ ARRANCA DO BANCO"
          startFrame={6}
          durationFrames={30}
          font="caveat"
          size={78}
          weight={700}
          color={CHALK_COLORS.yellow}
        />
        <ChalkText
          text="Simulação real: Financiamento de R$ 40.000 em 60x de R$ 1.151 (R$ 29.043 de juros)"
          startFrame={34}
          durationFrames={28}
          font="patrick"
          size={31}
          color={CHALK_COLORS.cream}
        />
      </div>

      {/* ScenarioComparisonCards: Sobrevivência, Acelerado e Modo Tubarão */}
      <div style={{ marginTop: 42 }}>
        <ScenarioComparisonCards cardFrames={[F_C1 - 8, F_C2 - 8, F_C3 - 8]} seed={4310} />
      </div>
    </ChalkClipShell>
  );
};
