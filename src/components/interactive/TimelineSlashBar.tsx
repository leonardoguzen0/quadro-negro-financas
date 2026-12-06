import React, { useMemo } from 'react';
import { Easing, interpolate, useCurrentFrame } from 'remotion';
import { roughGen, RoughPaths, useDrawProgress } from '../ChalkPrimitives';
import { CHALK_COLORS, CHALK_FONTS } from '../chalkTheme';

export interface TimelineSlashBarProps {
  startFrame: number;
  slashStartFrame?: number;
  slashDurationFrames?: number;
  /** Total de meses na grade (padrão 60 = 12 colunas x 5 linhas) */
  totalMonths?: number;
  /** Quantos meses ficam ativos no final (ex.: 15 para riscar 45 meses de trás pra frente) */
  targetRemainingMonths?: number;
  /** Opcional: número de parcelas pagas normalmente pela frente (ex.: 1, 2, 3 no Efeito Dominó) */
  frontPaidCount?: number;
  /** Opcional: número exato de parcelas eliminadas de trás pra frente (sobrescreve a interpolação contínua quando fornecido) */
  manualBackSlashedCount?: number;
  width?: number;
  compact?: boolean;
  seed?: number;
}

/**
 * Grade de 60 meses em giz sendo riscados de trás pra frente (60 -> 16),
 * com contador ao vivo de meses restantes e barra visual de progresso.
 */
export const TimelineSlashBar: React.FC<TimelineSlashBarProps> = ({
  startFrame,
  slashStartFrame,
  slashDurationFrames = 65,
  totalMonths = 60,
  targetRemainingMonths = 15,
  frontPaidCount = 0,
  manualBackSlashedCount,
  width = 1320,
  compact = false,
  seed = 840,
}) => {
  const frame = useCurrentFrame();
  const sSlash = slashStartFrame ?? startFrame + 22;

  const boxProg = useDrawProgress(startFrame, 20);
  const slashProg = interpolate(
    frame,
    [sSlash, sSlash + Math.max(1, slashDurationFrames)],
    [0, 1],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: Easing.out(Easing.cubic),
    },
  );

  const height = compact ? 320 : 376;
  const cellHeight = compact ? 38 : 45;
  const framePaths = useMemo(() => {
    const rect = roughGen.rectangle(5, 5, width - 10, height - 10, {
      stroke: CHALK_COLORS.white,
      strokeWidth: 3.4,
      roughness: 1.6,
      seed,
    });
    return roughGen.toPaths(rect);
  }, [width, height, seed]);

  if (frame < startFrame) {
    return null;
  }

  const maxBackSlashes = Math.max(0, totalMonths - targetRemainingMonths);
  const backSlashed =
    manualBackSlashedCount !== undefined
      ? Math.max(0, Math.min(totalMonths, manualBackSlashedCount))
      : Math.round(maxBackSlashes * slashProg);

  const remaining = Math.max(0, totalMonths - backSlashed - frontPaidCount);

  return (
    <div
      style={{
        position: 'relative',
        width,
        height,
        padding: '14px 24px',
        boxSizing: 'border-box',
        backgroundColor: 'rgba(14, 22, 20, 0.56)',
        borderRadius: 14,
        opacity: boxProg,
      }}
    >
      <svg
        width={width}
        height={height}
        viewBox={`0 0 ${width} ${height}`}
        style={{ position: 'absolute', inset: 0, pointerEvents: 'none', overflow: 'visible' }}
      >
        <RoughPaths paths={framePaths} progress={boxProg} />
      </svg>

      {/* Cabeçalho com contador ao vivo */}
      <div
        style={{
          position: 'relative',
          zIndex: 2,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'baseline',
          marginBottom: 10,
          filter: 'url(#chalk-text-texture)',
        }}
      >
        <div style={{ fontFamily: CHALK_FONTS.caveat, fontSize: 44, fontWeight: 700, color: CHALK_COLORS.yellow }}>
          LINHA DO TEMPO DO FINANCIAMENTO ({totalMonths} PARCELAS)
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
          <span style={{ fontFamily: CHALK_FONTS.patrick, fontSize: 26, color: '#FF7B7B' }}>
            Riscadas: {backSlashed}
          </span>
          <span style={{ fontFamily: CHALK_FONTS.caveat, fontSize: 46, fontWeight: 700, color: CHALK_COLORS.green }}>
            RESTAM: {remaining} MESES
          </span>
        </div>
      </div>

      {/* Grade 12 x 5 = 60 meses */}
      <div
        style={{
          position: 'relative',
          zIndex: 2,
          display: 'grid',
          gridTemplateColumns: 'repeat(12, 1fr)',
          gap: 8,
        }}
      >
        {Array.from({ length: totalMonths }, (_, idx) => {
          const monthNum = idx + 1;
          const isFrontPaid = monthNum <= frontPaidCount;
          const isBackSlashed = monthNum > totalMonths - backSlashed;

          let bg = 'rgba(244, 243, 238, 0.08)';
          let borderColor = `${CHALK_COLORS.muted}66`;
          let textColor: string = CHALK_COLORS.white;

          if (isFrontPaid) {
            bg = 'rgba(149, 213, 242, 0.22)';
            borderColor = CHALK_COLORS.blue;
            textColor = CHALK_COLORS.blue;
          } else if (isBackSlashed) {
            bg = 'rgba(255, 107, 107, 0.16)';
            borderColor = '#FF6B6B88';
            textColor = '#FF8A8A';
          } else if (remaining <= 15) {
            bg = 'rgba(140, 224, 176, 0.2)';
            borderColor = CHALK_COLORS.green;
            textColor = CHALK_COLORS.green;
          }

          return (
            <div
              key={monthNum}
              style={{
                position: 'relative',
                height: cellHeight,
                borderRadius: 7,
                backgroundColor: bg,
                border: `1.5px solid ${borderColor}`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontFamily: CHALK_FONTS.patrick,
                fontSize: compact ? 20 : 23,
                color: textColor,
                opacity: isBackSlashed ? 0.52 : 1,
                overflow: 'hidden',
              }}
            >
              <span>{monthNum}</span>
              {isBackSlashed && (
                <div
                  style={{
                    position: 'absolute',
                    left: -4,
                    right: -4,
                    top: '50%',
                    height: 3.5,
                    backgroundColor: '#FF5C5C',
                    transform: 'rotate(-16deg)',
                  }}
                />
              )}
              {isFrontPaid && (
                <div
                  style={{
                    position: 'absolute',
                    right: 4,
                    top: 1,
                    fontSize: 15,
                    color: CHALK_COLORS.green,
                  }}
                >
                  ✓
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
