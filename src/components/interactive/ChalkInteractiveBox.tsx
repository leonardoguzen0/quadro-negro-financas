import React, { useMemo } from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { roughGen, RoughPaths, useDrawProgress } from '../ChalkPrimitives';
import { CHALK_COLORS, CHALK_FONTS } from '../chalkTheme';

export type InteractiveBoxVariant = 'red' | 'yellow' | 'green' | 'blue' | 'white';
export type InteractiveBoxIcon =
  | 'alert'
  | 'law'
  | 'check'
  | 'comment'
  | 'spark'
  | 'target'
  | 'steps'
  | 'none';

const VARIANT_PALETTE: Record<
  InteractiveBoxVariant,
  { stroke: string; bg: string; accent: string }
> = {
  red: { stroke: '#FF6B6B', bg: 'rgba(62, 18, 22, 0.52)', accent: '#FF8A8A' },
  yellow: { stroke: '#FFE066', bg: 'rgba(54, 45, 14, 0.48)', accent: '#F7E396' },
  green: { stroke: '#8CE0B0', bg: 'rgba(16, 48, 34, 0.48)', accent: '#A3F0C3' },
  blue: { stroke: '#95D5F2', bg: 'rgba(16, 36, 52, 0.48)', accent: '#B8E4F8' },
  white: { stroke: CHALK_COLORS.white, bg: 'rgba(20, 28, 26, 0.5)', accent: CHALK_COLORS.cream },
};

const BoxIconSvg: React.FC<{
  icon: InteractiveBoxIcon;
  color: string;
  progress: number;
  seed: number;
}> = ({ icon, color, progress, seed }) => {
  const paths = useMemo(() => {
    if (icon === 'none') return [];
    if (icon === 'alert') {
      const tri = roughGen.polygon(
        [
          [32, 8],
          [58, 54],
          [6, 54],
        ],
        { stroke: color, strokeWidth: 3.4, roughness: 1.5, seed },
      );
      const line = roughGen.line(32, 22, 32, 39, { stroke: color, strokeWidth: 4, seed: seed + 1 });
      const dot = roughGen.circle(32, 47, 5, {
        stroke: color,
        fill: color,
        fillStyle: 'solid',
        seed: seed + 2,
      });
      return [...roughGen.toPaths(tri), ...roughGen.toPaths(line), ...roughGen.toPaths(dot)];
    }
    if (icon === 'law') {
      const pillar = roughGen.line(32, 10, 32, 54, { stroke: color, strokeWidth: 3.4, seed });
      const base = roughGen.line(16, 54, 48, 54, { stroke: color, strokeWidth: 3.6, seed: seed + 1 });
      const beam = roughGen.line(10, 18, 54, 18, { stroke: color, strokeWidth: 3.4, seed: seed + 2 });
      const leftPan = roughGen.polygon(
        [
          [10, 18],
          [4, 38],
          [20, 38],
        ],
        { stroke: color, strokeWidth: 2.6, seed: seed + 3 },
      );
      const rightPan = roughGen.polygon(
        [
          [54, 18],
          [44, 38],
          [60, 38],
        ],
        { stroke: color, strokeWidth: 2.6, seed: seed + 4 },
      );
      return [
        ...roughGen.toPaths(pillar),
        ...roughGen.toPaths(base),
        ...roughGen.toPaths(beam),
        ...roughGen.toPaths(leftPan),
        ...roughGen.toPaths(rightPan),
      ];
    }
    if (icon === 'check') {
      const circle = roughGen.circle(32, 32, 48, { stroke: color, strokeWidth: 3.2, seed });
      const check = roughGen.linearPath(
        [
          [19, 33],
          [29, 43],
          [47, 22],
        ],
        { stroke: color, strokeWidth: 4.4, seed: seed + 1 },
      );
      return [...roughGen.toPaths(circle), ...roughGen.toPaths(check)];
    }
    if (icon === 'comment') {
      const bubble = roughGen.rectangle(8, 10, 48, 34, { stroke: color, strokeWidth: 3.2, seed });
      const tail = roughGen.linearPath(
        [
          [18, 44],
          [14, 56],
          [29, 44],
        ],
        { stroke: color, strokeWidth: 3.2, seed: seed + 1 },
      );
      const l1 = roughGen.line(16, 22, 46, 22, { stroke: color, strokeWidth: 2.6, seed: seed + 2 });
      const l2 = roughGen.line(16, 32, 38, 32, { stroke: color, strokeWidth: 2.6, seed: seed + 3 });
      return [
        ...roughGen.toPaths(bubble),
        ...roughGen.toPaths(tail),
        ...roughGen.toPaths(l1),
        ...roughGen.toPaths(l2),
      ];
    }
    if (icon === 'target') {
      const c1 = roughGen.circle(32, 32, 48, { stroke: color, strokeWidth: 3, seed });
      const c2 = roughGen.circle(32, 32, 28, { stroke: color, strokeWidth: 2.8, seed: seed + 1 });
      const c3 = roughGen.circle(32, 32, 9, { stroke: color, fill: color, fillStyle: 'solid', seed: seed + 2 });
      return [...roughGen.toPaths(c1), ...roughGen.toPaths(c2), ...roughGen.toPaths(c3)];
    }
    if (icon === 'steps') {
      const s1 = roughGen.line(12, 18, 52, 18, { stroke: color, strokeWidth: 3.4, seed });
      const s2 = roughGen.line(12, 32, 52, 32, { stroke: color, strokeWidth: 3.4, seed: seed + 1 });
      const s3 = roughGen.line(12, 46, 52, 46, { stroke: color, strokeWidth: 3.4, seed: seed + 2 });
      return [...roughGen.toPaths(s1), ...roughGen.toPaths(s2), ...roughGen.toPaths(s3)];
    }
    // spark
    const star = roughGen.polygon(
      [
        [32, 6],
        [38, 25],
        [58, 32],
        [38, 39],
        [32, 58],
        [26, 39],
        [6, 32],
        [26, 25],
      ],
      { stroke: color, strokeWidth: 3.2, seed },
    );
    return roughGen.toPaths(star);
  }, [icon, color, seed]);

  if (icon === 'none') {
    return null;
  }

  return (
    <svg width={64} height={64} viewBox="0 0 64 64" style={{ flexShrink: 0, overflow: 'visible' }}>
      <RoughPaths paths={paths} progress={progress} />
    </svg>
  );
};

export interface ChalkInteractiveBoxProps {
  title?: string;
  subtitle?: string;
  badge?: string;
  variant?: InteractiveBoxVariant;
  icon?: InteractiveBoxIcon;
  startFrame: number;
  width?: number;
  height?: number;
  titleSize?: number;
  subtitleSize?: number;
  explode?: boolean;
  seed?: number;
  style?: React.CSSProperties;
  children?: React.ReactNode;
}

/**
 * Caixa de destaque com borda dupla de giz animada via roughjs, ícone em giz
 * e entrada elástica (spring). Todos os Hooks no topo absoluto.
 */
export const ChalkInteractiveBox: React.FC<ChalkInteractiveBoxProps> = ({
  title,
  subtitle,
  badge,
  variant = 'yellow',
  icon = 'spark',
  startFrame,
  width = 860,
  height = 148,
  titleSize = 48,
  subtitleSize = 28,
  explode = false,
  seed = 710,
  style,
  children,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const palette = VARIANT_PALETTE[variant];

  const drawProg = useDrawProgress(startFrame, 20);
  const elapsed = Math.max(0, frame - startFrame);

  const pop = spring({
    frame: elapsed,
    fps,
    config: explode
      ? { damping: 10, stiffness: 210, mass: 0.72 }
      : { damping: 14, stiffness: 165, mass: 0.85 },
  });

  const paths = useMemo(() => {
    const outer = roughGen.rectangle(5, 5, width - 10, height - 10, {
      stroke: palette.stroke,
      strokeWidth: 4.2,
      roughness: 1.85,
      bowing: 1.4,
      seed,
    });
    const inner = roughGen.rectangle(12, 12, width - 24, height - 24, {
      stroke: palette.stroke,
      strokeWidth: 1.6,
      roughness: 1.3,
      seed: seed + 5,
    });
    return [...roughGen.toPaths(outer), ...roughGen.toPaths(inner)];
  }, [width, height, palette.stroke, seed]);

  if (frame < startFrame) {
    return null;
  }

  const scaleVal = explode
    ? interpolate(pop, [0, 1], [1.26, 1])
    : interpolate(pop, [0, 1], [0.88, 1]);
  const opacityVal = interpolate(pop, [0, 0.3, 1], [0, 1, 1]);

  return (
    <div
      style={{
        position: 'relative',
        width,
        minHeight: height,
        backgroundColor: palette.bg,
        borderRadius: 14,
        padding: '18px 28px',
        boxSizing: 'border-box',
        display: 'flex',
        alignItems: 'center',
        gap: 22,
        opacity: opacityVal,
        transform: `scale(${scaleVal})`,
        transformOrigin: 'center center',
        boxShadow: '0 10px 28px rgba(0, 0, 0, 0.36)',
        ...style,
      }}
    >
      <svg
        width="100%"
        height="100%"
        viewBox={`0 0 ${width} ${height}`}
        preserveAspectRatio="none"
        style={{ position: 'absolute', inset: 0, pointerEvents: 'none', overflow: 'visible' }}
      >
        <RoughPaths paths={paths} progress={Math.max(0.15, drawProg)} />
      </svg>

      {icon !== 'none' && (
        <BoxIconSvg icon={icon} color={palette.stroke} progress={Math.min(1, drawProg * 1.25)} seed={seed + 20} />
      )}

      <div style={{ position: 'relative', zIndex: 2, flex: 1, minWidth: 0 }}>
        {badge && (
          <div
            style={{
              fontFamily: CHALK_FONTS.patrick,
              fontSize: 22,
              letterSpacing: '0.09em',
              textTransform: 'uppercase',
              color: palette.accent,
              marginBottom: 2,
              filter: 'url(#chalk-text-texture)',
            }}
          >
            {badge}
          </div>
        )}
        {title && (
          <div
            style={{
              fontFamily: CHALK_FONTS.caveat,
              fontSize: titleSize,
              fontWeight: 700,
              lineHeight: 1.04,
              color: palette.stroke,
              filter: 'url(#chalk-text-texture)',
            }}
          >
            {title}
          </div>
        )}
        {subtitle && (
          <div
            style={{
              fontFamily: CHALK_FONTS.patrick,
              fontSize: subtitleSize,
              lineHeight: 1.2,
              color: CHALK_COLORS.white,
              marginTop: 4,
              filter: 'url(#chalk-text-texture)',
            }}
          >
            {subtitle}
          </div>
        )}
        {children}
      </div>
    </div>
  );
};
