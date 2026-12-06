import React from 'react';
import { ChalkText } from '../../components/ChalkText';
import { SfxEvent } from '../../components/SfxEvent';
import { ChalkClipShell } from '../../components/ChalkPrimitives';
import { InstallmentXRayBar } from '../../components/interactive';
import {
  CHALK_COLORS,
  ClipAudioTimestamps,
  getWordFrame,
} from '../../components/chalkTheme';
import { SharkSwap } from './shared';
import rawTs from '../../data/video03-quitar-financiamento/clipe04_timestamps.json';

const ts = rawTs as ClipAudioTimestamps;
export const VIDEO03_CLIPE04_FRAMES = ts.durationInFrames;

const F_JUROS800 = getWordFrame(ts.words, '800', { fallback: 220 });
const F_MES2 = getWordFrame(ts.words, '793', { fallback: 620 });
const F_METADE = getWordFrame(ts.words, 'metade', { fallback: 860 });

export const Clipe04: React.FC = () => {
  return (
    <ChalkClipShell
      timestamps={ts}
      chapterTag="04/16 • O RAIO-X BRUTAL DA PRIMEIRA PARCELA"
      background="04_lousa_grade_quadriculada.jpg"
    >
      <SfxEvent sfx="whoosh" from={16} />
      <SfxEvent sfx="alert_drop" from={F_JUROS800} />
      <SfxEvent sfx="chalk_write" from={F_MES2 - 20} />

      {/* Tubarão: 05_panico -> 10_bravo */}
      <SharkSwap
        poseA="panico"
        poseB="bravo"
        switchFrame={F_METADE - 40}
        x={1500}
        y={10}
        size={235}
        delay={12}
      />

      <div style={{ marginTop: 22 }}>
        <ChalkText
          text="O RAIO-X BRUTAL DA SUA 1ª PARCELA"
          startFrame={8}
          durationFrames={28}
          font="caveat"
          size={78}
          weight={700}
          color="#FF7B7B"
        />
        <ChalkText
          text="Financiamento de R$ 40.000 em 60x de R$ 1.151 (taxa de 2% ao mês)"
          startFrame={36}
          durationFrames={28}
          font="patrick"
          size={32}
          color={CHALK_COLORS.cream}
        />
      </div>

      {/* InstallmentXRayBar gigante ocupando o centro da tela + mini tabela Mês 1, 2 e 3 */}
      <div style={{ marginTop: 34 }}>
        <InstallmentXRayBar
          startFrame={26}
          splitFrame={F_JUROS800 - 8}
          tableStartFrame={F_MES2 - 40}
          width={1540}
          totalValue={1151}
          interestValue={800}
          principalValue={351}
          showMiniTable
          seed={3410}
        />
      </div>
    </ChalkClipShell>
  );
};
