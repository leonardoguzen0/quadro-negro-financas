import React, { useMemo } from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { ChalkText } from '../../components/ChalkText';
import { SfxEvent } from '../../components/SfxEvent';
import {
  ChalkClipShell,
  roughGen,
  RoughPaths,
  useDrawProgress,
} from '../../components/ChalkPrimitives';
import { SavingsLiveCounter } from '../../components/interactive';
import {
  CHALK_COLORS,
  CHALK_FONTS,
  ClipAudioTimestamps,
  getWordFrame,
} from '../../components/chalkTheme';
import rawTs from '../../data/video03-quitar-financiamento/clipe06_timestamps.json';

const ts = rawTs as ClipAudioTimestamps;
export const VIDEO03_CLIPE06_FRAMES = ts.durationInFrames;

const F_P60 = getWordFrame(ts.words, '60', { fallback: 110 });
const F_P59 = getWordFrame(ts.words, '59', { fallback: 360 });
const F_P58 = getWordFrame(ts.words, '58', { fallback: 500 });
const F_SOMA = getWordFrame(ts.words, '3452', { fallback: 660 });
const F_ECONOMIA = getWordFrame(ts.words, 'apagar', { fallback: 820 });

const CARDS = [
  { label: 'PARCELA 60 (ÚLTIMA)', full: 'R$ 1.151', now: 'R$ 351', off: '-70% OFF', start: F_P60, seed: 3601 },
  { label: 'PARCELA 59', full: 'R$ 1.151', now: 'R$ 358', off: '-69% OFF', start: F_P59, seed: 3602 },
  { label: 'PARCELA 58', full: 'R$ 1.151', now: 'R$ 365', off: '-68% OFF', start: F_P58, seed: 3603 },
];

const DiscountRowCard: React.FC<{
  item: (typeof CARDS)[number];
}> = ({ item }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const drawProg = useDrawProgress(item.start, 18);
  const strikeProg = useDrawProgress(item.start + 14, 14);
  const pop = spring({
    frame: Math.max(0, frame - item.start),
    fps,
    config: { damping: 13, stiffness: 170 },
  });

  const w = 1580;
  const h = 128;

  const geo = useMemo(() => {
    const box = roughGen.rectangle(5, 5, w - 10, h - 10, {
      stroke: CHALK_COLORS.white,
      strokeWidth: 3.4,
      roughness: 1.6,
      seed: item.seed,
    });
    const strike = roughGen.line(2, 42, 224, 24, {
      stroke: '#FF5C5C',
      strokeWidth: 7.5,
      roughness: 1.5,
      seed: item.seed + 10,
    });
    return {
      box: roughGen.toPaths(box),
      strike: roughGen.toPaths(strike),
    };
  }, [item.seed]);

  if (frame < item.start) {
    return <div style={{ width: w, height: h }} />;
  }

  return (
    <div
      style={{
        position: 'relative',
        width: w,
        height: h,
        borderRadius: 12,
        backgroundColor: 'rgba(14, 24, 21, 0.58)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '0 48px',
        boxSizing: 'border-box',
        opacity: interpolate(pop, [0, 0.35, 1], [0, 1, 1]),
        transform: `translateX(${interpolate(pop, [0, 1], [-36, 0])}px)`,
      }}
    >
      <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
        <RoughPaths paths={geo.box} progress={drawProg} />
      </svg>

      <div style={{ position: 'relative', zIndex: 2, width: 520, fontFamily: CHALK_FONTS.caveat, fontSize: 54, fontWeight: 700, color: CHALK_COLORS.yellow, filter: 'url(#chalk-text-texture)' }}>
        {item.label}
      </div>

      <div style={{ position: 'relative', zIndex: 2, display: 'flex', alignItems: 'baseline', gap: 36, filter: 'url(#chalk-text-texture)' }}>
        {/* Risco vermelho alinhado exatamente sobre "de R$ 1.151" */}
        <span style={{ position: 'relative', display: 'inline-block', padding: '0 6px' }}>
          <span style={{ fontFamily: CHALK_FONTS.caveat, fontSize: 58, color: CHALK_COLORS.cream, opacity: 0.78 }}>
            de {item.full}
          </span>
          <svg
            width={230}
            height={68}
            viewBox="0 0 230 68"
            style={{ position: 'absolute', left: -2, top: 2, pointerEvents: 'none', overflow: 'visible' }}
          >
            <RoughPaths paths={geo.strike} progress={strikeProg} />
          </svg>
        </span>

        <span style={{ fontFamily: CHALK_FONTS.caveat, fontSize: 58, color: CHALK_COLORS.yellow }}>→</span>
        <span style={{ fontFamily: CHALK_FONTS.caveat, fontSize: 74, fontWeight: 700, color: CHALK_COLORS.green }}>
          {item.now}
        </span>
      </div>

      <div
        style={{
          position: 'relative',
          zIndex: 2,
          padding: '8px 24px',
          borderRadius: 10,
          border: `2px solid ${CHALK_COLORS.green}`,
          backgroundColor: 'rgba(140, 224, 176, 0.18)',
          fontFamily: CHALK_FONTS.patrick,
          fontSize: 28,
          color: CHALK_COLORS.green,
        }}
      >
        {item.off}
      </div>
    </div>
  );
};

export const Clipe06: React.FC = () => {
  return (
    <ChalkClipShell
      timestamps={ts}
      chapterTag="06/16 • A CONTA QUE FAZ CAIR O QUEIXO"
      background="04_lousa_grade_quadriculada.jpg"
    >
      <SfxEvent sfx="chalk_write" from={F_P60} />
      <SfxEvent sfx="crack" from={F_P60 + 16} />
      <SfxEvent sfx="crack" from={F_P59 + 14} />
      <SfxEvent sfx="cash_ding" from={F_ECONOMIA} />

      <div style={{ marginTop: 18, textAlign: 'center' }}>
        <ChalkText
          text="ANTECIPANDO AS 3 ÚLTIMAS PARCELAS HOJE:"
          startFrame={6}
          durationFrames={28}
          font="caveat"
          size={78}
          weight={700}
          color={CHALK_COLORS.yellow}
          align="center"
        />
      </div>

      {/* 3 cartões empilhados centralizados */}
      <div style={{ marginTop: 28, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 22 }}>
        {CARDS.map((card) => (
          <DiscountRowCard key={card.label} item={card} />
        ))}
      </div>

      {/* SavingsLiveCounter centralizado */}
      <div style={{ marginTop: 38, display: 'flex', justifyContent: 'center' }}>
        <SavingsLiveCounter
          startFrame={F_SOMA - 15}
          durationFrames={44}
          paidAmount={1074}
          eliminatedAmount={3452}
          targetSavings={2378}
          label="ECONOMIA IMEDIATA COM 3 PARCELAS"
          width={1580}
          seed={3620}
        />
      </div>
    </ChalkClipShell>
  );
};
