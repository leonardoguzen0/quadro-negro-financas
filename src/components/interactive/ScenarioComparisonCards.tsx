import React, { useMemo } from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { roughGen, RoughPaths, useDrawProgress } from '../ChalkPrimitives';
import { CHALK_COLORS, CHALK_FONTS } from '../chalkTheme';

export interface ScenarioComparisonCardsProps {
  /** Frames de entrada de cada um dos 3 cards [Sobrevivência, Acelerado, Tubarão] */
  cardFrames: [number, number, number];
  seed?: number;
}

const SCENARIOS = [
  {
    id: 'sobrevivencia',
    badge: 'CENÁRIO 1',
    title: 'MODO SOBREVIVÊNCIA',
    extra: '+R$ 300 / mês',
    monthsFrom: '60 meses',
    monthsTo: '41 meses',
    cutText: '-1 ano e 7 meses',
    savings: 'R$ 10.305',
    color: CHALK_COLORS.blue,
    bg: 'rgba(18, 36, 48, 0.58)',
    highlight: false,
  },
  {
    id: 'acelerado',
    badge: 'CENÁRIO 2',
    title: 'MODO ACELERADO',
    extra: '+R$ 1.000 / mês',
    monthsFrom: '60 meses',
    monthsTo: '24 meses',
    cutText: '5 anos → 2 anos cravados',
    savings: 'R$ 18.517',
    color: CHALK_COLORS.yellow,
    bg: 'rgba(48, 40, 14, 0.58)',
    highlight: false,
  },
  {
    id: 'tubarao',
    badge: 'CENÁRIO 3 • NOCAUTE',
    title: 'MODO TUBARÃO',
    extra: '+R$ 2.000 / mês (c/ 13º + extras)',
    monthsFrom: '60 meses',
    monthsTo: '15 meses',
    cutText: '1 ano e 3 meses • ZERO DÍVIDA',
    savings: 'R$ 22.434',
    color: CHALK_COLORS.green,
    bg: 'rgba(14, 48, 34, 0.66)',
    highlight: true,
  },
];

const SingleScenarioCard: React.FC<{
  item: (typeof SCENARIOS)[number];
  startFrame: number;
  seed: number;
}> = ({ item, startFrame, seed }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const drawProg = useDrawProgress(startFrame, 20);
  const pop = spring({
    frame: Math.max(0, frame - startFrame),
    fps,
    config: item.highlight
      ? { damping: 11, stiffness: 185, mass: 0.78 }
      : { damping: 14, stiffness: 165, mass: 0.85 },
  });

  const cardW = 528;
  const cardH = 530;

  const paths = useMemo(() => {
    const outer = roughGen.rectangle(6, 6, cardW - 12, cardH - 12, {
      stroke: item.color,
      strokeWidth: item.highlight ? 4.8 : 3.4,
      roughness: 1.75,
      seed,
    });
    const divider = roughGen.line(28, 175, cardW - 28, 175, {
      stroke: `${item.color}99`,
      strokeWidth: 2,
      seed: seed + 1,
    });
    const innerGlow = item.highlight
      ? roughGen.rectangle(14, 14, cardW - 28, cardH - 28, {
          stroke: CHALK_COLORS.yellow,
          strokeWidth: 1.8,
          seed: seed + 2,
        })
      : null;
    return [
      ...roughGen.toPaths(outer),
      ...roughGen.toPaths(divider),
      ...(innerGlow ? roughGen.toPaths(innerGlow) : []),
    ];
  }, [item.color, item.highlight, seed]);

  if (frame < startFrame) {
    return <div style={{ width: cardW, height: cardH }} />;
  }

  return (
    <div
      style={{
        position: 'relative',
        width: cardW,
        height: cardH,
        borderRadius: 16,
        backgroundColor: item.bg,
        padding: '26px 28px',
        boxSizing: 'border-box',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        opacity: interpolate(pop, [0, 0.35, 1], [0, 1, 1]),
        transform: `translateY(${interpolate(pop, [0, 1], [34, 0])}px) scale(${interpolate(pop, [0, 1], [0.92, item.highlight ? 1.03 : 1])})`,
        boxShadow: item.highlight ? '0 16px 38px rgba(0,0,0,0.52)' : '0 10px 24px rgba(0,0,0,0.36)',
      }}
    >
      <svg
        width={cardW}
        height={cardH}
        viewBox={`0 0 ${cardW} ${cardH}`}
        style={{ position: 'absolute', inset: 0, pointerEvents: 'none', overflow: 'visible' }}
      >
        <RoughPaths paths={paths} progress={drawProg} />
      </svg>

      {/* Topo */}
      <div style={{ position: 'relative', zIndex: 2, filter: 'url(#chalk-text-texture)' }}>
        <div
          style={{
            fontFamily: CHALK_FONTS.patrick,
            fontSize: 23,
            letterSpacing: '0.09em',
            color: item.highlight ? CHALK_COLORS.yellow : CHALK_COLORS.muted,
          }}
        >
          {item.badge}
        </div>
        <div
          style={{
            fontFamily: CHALK_FONTS.caveat,
            fontSize: 52,
            fontWeight: 700,
            lineHeight: 1.02,
            color: item.color,
            marginTop: 4,
          }}
        >
          {item.title}
        </div>
        <div
          style={{
            fontFamily: CHALK_FONTS.patrick,
            fontSize: 28,
            color: CHALK_COLORS.white,
            marginTop: 6,
          }}
        >
          {item.extra}
        </div>
      </div>

      {/* Meio: Redução de prazo */}
      <div style={{ position: 'relative', zIndex: 2, textAlign: 'center', filter: 'url(#chalk-text-texture)' }}>
        <div style={{ fontFamily: CHALK_FONTS.patrick, fontSize: 24, color: CHALK_COLORS.muted }}>
          PRAZO DO FINANCIAMENTO
        </div>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 14, marginTop: 4 }}>
          <span
            style={{
              fontFamily: CHALK_FONTS.patrick,
              fontSize: 34,
              color: '#FF7B7B',
              textDecoration: 'line-through',
            }}
          >
            {item.monthsFrom}
          </span>
          <span style={{ fontFamily: CHALK_FONTS.caveat, fontSize: 46, color: CHALK_COLORS.yellow }}>→</span>
          <span style={{ fontFamily: CHALK_FONTS.caveat, fontSize: 64, fontWeight: 700, color: item.color }}>
            {item.monthsTo}
          </span>
        </div>
        <div style={{ fontFamily: CHALK_FONTS.patrick, fontSize: 24, color: CHALK_COLORS.cream }}>
          {item.cutText}
        </div>
      </div>

      {/* Rodapé: Economia em juros */}
      <div
        style={{
          position: 'relative',
          zIndex: 2,
          padding: '14px 16px',
          borderRadius: 12,
          backgroundColor: 'rgba(10, 16, 14, 0.55)',
          border: `1.5px dashed ${item.color}88`,
          textAlign: 'center',
          filter: 'url(#chalk-text-texture)',
        }}
      >
        <div style={{ fontFamily: CHALK_FONTS.patrick, fontSize: 22, color: CHALK_COLORS.muted }}>
          VOCÊ ECONOMIZA EM JUROS
        </div>
        <div
          style={{
            fontFamily: CHALK_FONTS.caveat,
            fontSize: 66,
            fontWeight: 700,
            lineHeight: 1,
            color: item.highlight ? CHALK_COLORS.yellow : item.color,
            marginTop: 2,
          }}
        >
          {item.savings}
        </div>
      </div>
    </div>
  );
};

/**
 * 3 cards animados em sequência: Sobrevivência, Acelerado e Modo Tubarão.
 */
export const ScenarioComparisonCards: React.FC<ScenarioComparisonCardsProps> = ({
  cardFrames,
  seed = 870,
}) => {
  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 28,
        width: '100%',
      }}
    >
      {SCENARIOS.map((item, idx) => (
        <SingleScenarioCard
          key={item.id}
          item={item}
          startFrame={cardFrames[idx]}
          seed={seed + idx * 10}
        />
      ))}
    </div>
  );
};
