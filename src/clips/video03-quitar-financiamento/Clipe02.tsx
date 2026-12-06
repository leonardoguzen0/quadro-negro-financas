import React from 'react';
import { ChalkText } from '../../components/ChalkText';
import { SfxEvent } from '../../components/SfxEvent';
import { ChalkClipShell, ChalkStamp } from '../../components/ChalkPrimitives';
import { ChalkInteractiveBox, TimelineSlashBar } from '../../components/interactive';
import {
  CHALK_COLORS,
  ClipAudioTimestamps,
  getWordFrame,
} from '../../components/chalkTheme';
import rawTs from '../../data/video03-quitar-financiamento/clipe02_timestamps.json';

const ts = rawTs as ClipAudioTimestamps;
export const VIDEO03_CLIPE02_FRAMES = ts.durationInFrames;

const F_LEI = getWordFrame(ts.words, 'mecanismo', { fallback: 220 });
const F_ESMAGAR = getWordFrame(ts.words, 'esmagar', { fallback: 360 });
const F_GOLPE = getWordFrame(ts.words, 'golpe', { fallback: 580 });
const F_BOTAO = getWordFrame(ts.words, 'botao', { fallback: 820 });

export const Clipe02: React.FC = () => {
  return (
    <ChalkClipShell
      timestamps={ts}
      chapterTag="02/16 • A PROMESSA E O OPEN LOOP"
      background="01_lousa_preta_classica.jpg"
    >
      <SfxEvent sfx="whoosh" from={F_LEI} />
      <SfxEvent sfx="cash_ding" from={F_ESMAGAR + 25} />
      <SfxEvent sfx="pop" from={F_GOLPE} />
      <SfxEvent sfx="pop" from={F_BOTAO} />

      {/* Cabeçalho em flex sem colisão entre título e selo de alerta */}
      <div
        style={{
          marginTop: 22,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: 32,
          maxWidth: 1620,
          marginLeft: 'auto',
          marginRight: 'auto',
        }}
      >
        <div style={{ flex: 1, minWidth: 0 }}>
          <ChalkText
            text="DE 60 MESES PARA APENAS 15 MESES"
            startFrame={8}
            durationFrames={30}
            font="caveat"
            size={68}
            weight={700}
            color={CHALK_COLORS.yellow}
          />
          <ChalkText
            text="Economize entre R$ 10.000 e R$ 22.434 em juros usando a lei brasileira."
            startFrame={F_LEI}
            durationFrames={30}
            font="patrick"
            size={32}
            color={CHALK_COLORS.cream}
          />
        </div>

        <div style={{ flexShrink: 0 }}>
          <ChalkStamp
            text="⚠️ ERRO NO BOTÃO DO APP (Clipe 09)"
            startFrame={F_BOTAO}
            color="#FF7B7B"
            rotate={2}
            size={30}
            width={480}
            height={78}
            seed={3210}
          />
        </div>
      </div>

      {/* TimelineSlashBar centralizada */}
      <div style={{ marginTop: 26, display: 'flex', justifyContent: 'center' }}>
        <TimelineSlashBar
          startFrame={F_LEI + 10}
          slashStartFrame={F_ESMAGAR}
          slashDurationFrames={75}
          totalMonths={60}
          targetRemainingMonths={15}
          width={1620}
          seed={3220}
        />
      </div>

      {/* ChalkInteractiveBox amarela centralizada */}
      <div style={{ marginTop: 32, display: 'flex', justifyContent: 'center' }}>
        <ChalkInteractiveBox
          variant="yellow"
          icon="law"
          startFrame={F_GOLPE}
          width={1620}
          height={146}
          badge="ZERO GOLPE • ZERO NEGOCIAÇÃO MILAGROSA"
          title="NÃO É MÁGICA. É LEI + MATEMÁTICA."
          subtitle="Você usa as próprias regras do banco contra os juros compostos dele."
          seed={3230}
        />
      </div>
    </ChalkClipShell>
  );
};
