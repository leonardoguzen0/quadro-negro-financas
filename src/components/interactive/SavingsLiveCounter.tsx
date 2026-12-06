import React, { useMemo } from 'react';
import { Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { roughGen, RoughPaths, useDrawProgress } from '../ChalkPrimitives';
import { CHALK_COLORS, CHALK_FONTS } from '../chalkTheme';

export interface SavingsLiveCounterProps {
  startFrame: number;
  durationFrames?: number;
  targetSavings: number;
  paidAmount?: number;
  eliminatedAmount?: number;
  monthsEliminated?: number;
  label?: string;
  width?: number;
  seed?: number;
}

const formatBRL = (val: number): string =>
  `R$ ${Math.round(val).toLocaleString('pt-BR')}`;

/**
 * Placar animado em giz que soma ao vivo a economia em reais (e opcionalmente
 * o valor pago vs eliminado ou meses cortados). Todos os Hooks no topo absoluto.
 */
export const SavingsLiveCounter: React.FC<SavingsLiveCounterProps> = ({
  startFrame,
  durationFrames = 42,
  targetSavings,
  paidAmount,
  eliminatedAmount,
  monthsEliminated,
  label = 'ECONOMIA IMEDIATA EM JUROS',
  width = 1480,
  seed = 810,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const drawProg = useDrawProgress(startFrame, 18);
  const countProg = interpolate(
    frame,
    [startFrame + 4, startFrame + 4 + Math.max(1, durationFrames)],
    [0, 1],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: Easing.out(Easing.cubic),
    },
  );
  const pop = spring({
    frame: Math.max(0, frame - startFrame),
    fps,
    config: { damping: 12, stiffness: 175, mass: 0.78 },
  });

  const height = 144;
  const paths = useMemo(() => {
    const outer = roughGen.rectangle(5, 5, width - 10, height - 10, {
      stroke: CHALK_COLORS.green,
      strokeWidth: 4.2,
      roughness: 1.8,
      seed,
    });
    const inner = roughGen.rectangle(12, 12, width - 24, height - 24, {
      stroke: CHALK_COLORS.yellow,
      strokeWidth: 1.8,
      roughness: 1.4,
      seed: seed + 1,
    });
    return [...roughGen.toPaths(outer), ...roughGen.toPaths(inner)];
  }, [width, height, seed]);

  if (frame < startFrame) {
    return null;
  }

  const currentSavings = targetSavings * countProg;
  const currentPaid = paidAmount !== undefined ? paidAmount * countProg : undefined;
  const currentEliminated = eliminatedAmount !== undefined ? eliminatedAmount * countProg : undefined;
  const currentMonths = monthsEliminated !== undefined ? Math.round(monthsEliminated * countProg) : undefined;

  return (
    <div
      style={{
        position: 'relative',
        width,
        height,
        borderRadius: 14,
        backgroundColor: 'rgba(14, 42, 30, 0.62)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '0 42px',
        boxSizing: 'border-box',
        opacity: interpolate(pop, [0, 0.35, 1], [0, 1, 1]),
        transform: `scale(${interpolate(pop, [0, 1], [0.9, 1])})`,
      }}
    >
      <svg
        width={width}
        height={height}
        viewBox={`0 0 ${width} ${height}`}
        style={{ position: 'absolute', inset: 0, pointerEvents: 'none', overflow: 'visible' }}
      >
        <RoughPaths paths={paths} progress={drawProg} />
      </svg>

      {/* Bloco Esquerdo: Paga X -> Elimina Y (ou Meses Eliminados) */}
      <div style={{ position: 'relative', zIndex: 2, filter: 'url(#chalk-text-texture)' }}>
        {currentPaid !== undefined && currentEliminated !== undefined ? (
          <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
            <div>
              <div style={{ fontFamily: CHALK_FONTS.patrick, fontSize: 22, color: CHALK_COLORS.muted }}>
                VOCÊ PAGA HOJE
              </div>
              <div style={{ fontFamily: CHALK_FONTS.caveat, fontSize: 52, fontWeight: 700, color: CHALK_COLORS.blue }}>
                {formatBRL(currentPaid)}
              </div>
            </div>
            <div style={{ fontFamily: CHALK_FONTS.caveat, fontSize: 54, color: CHALK_COLORS.yellow }}>→</div>
            <div>
              <div style={{ fontFamily: CHALK_FONTS.patrick, fontSize: 22, color: CHALK_COLORS.muted }}>
                ELIMINA DA DÍVIDA
              </div>
              <div style={{ fontFamily: CHALK_FONTS.caveat, fontSize: 52, fontWeight: 700, color: CHALK_COLORS.white }}>
                {formatBRL(currentEliminated)}
              </div>
            </div>
          </div>
        ) : (
          <div>
            <div style={{ fontFamily: CHALK_FONTS.patrick, fontSize: 24, color: CHALK_COLORS.muted }}>
              MESES ELIMINADOS
            </div>
            <div style={{ fontFamily: CHALK_FONTS.caveat, fontSize: 58, fontWeight: 700, color: CHALK_COLORS.yellow }}>
              -{currentMonths ?? 0} MESES
            </div>
          </div>
        )}
      </div>

      {/* Divisória vertical */}
      <div
        style={{
          width: 2,
          height: 86,
          backgroundColor: `${CHALK_COLORS.yellow}55`,
          position: 'relative',
          zIndex: 2,
        }}
      />

      {/* Bloco Direito: Economia Total Gigante */}
      <div style={{ position: 'relative', zIndex: 2, textAlign: 'right', filter: 'url(#chalk-text-texture)' }}>
        <div
          style={{
            fontFamily: CHALK_FONTS.patrick,
            fontSize: 24,
            letterSpacing: '0.07em',
            color: CHALK_COLORS.yellow,
          }}
        >
          {label}
        </div>
        <div
          style={{
            fontFamily: CHALK_FONTS.caveat,
            fontSize: 78,
            fontWeight: 700,
            lineHeight: 0.95,
            color: CHALK_COLORS.green,
            textShadow: '0 4px 16px rgba(0,0,0,0.65)',
          }}
        >
          +{formatBRL(currentSavings)}!
        </div>
      </div>
    </div>
  );
};
