import React, { useMemo } from 'react';
import { useCurrentFrame } from 'remotion';
import { ChalkShark, SharkPose } from '../../components/ChalkShark';
import { roughGen, RoughPaths } from '../../components/ChalkPrimitives';
import { CHALK_COLORS } from '../../components/chalkTheme';

/**
 * Alterna entre duas poses do mascote tubarão no frame exato da virada da narração,
 * sempre com Hooks no topo absoluto.
 */
export const SharkSwap: React.FC<{
  poseA: SharkPose;
  poseB: SharkPose;
  switchFrame: number;
  x?: number;
  y?: number;
  size?: number;
  flipX?: boolean;
  delay?: number;
  rotate?: number;
}> = ({
  poseA,
  poseB,
  switchFrame,
  x = 1490,
  y = 510,
  size = 250,
  flipX = false,
  delay = 4,
  rotate = 0,
}) => {
  const frame = useCurrentFrame();
  const isB = frame >= switchFrame;

  return isB ? (
    <ChalkShark
      key={`b-${poseB}`}
      pose={poseB}
      x={x}
      y={y}
      size={size}
      flipX={flipX}
      delay={switchFrame}
      rotate={rotate}
    />
  ) : (
    <ChalkShark
      key={`a-${poseA}`}
      pose={poseA}
      x={x}
      y={y}
      size={size}
      flipX={flipX}
      delay={delay}
      rotate={rotate}
    />
  );
};

/**
 * Desenho orgânico de carro em giz via roughjs.
 */
export const ChalkCarIllustration: React.FC<{
  width?: number;
  height?: number;
  color?: string;
  progress: number;
  seed?: number;
}> = ({
  width = 360,
  height = 180,
  color = CHALK_COLORS.white,
  progress,
  seed = 3101,
}) => {
  const paths = useMemo(() => {
    const body = roughGen.polygon(
      [
        [36, 126],
        [44, 84],
        [98, 78],
        [136, 36],
        [232, 36],
        [274, 80],
        [324, 92],
        [330, 126],
      ],
      { stroke: color, strokeWidth: 4.2, roughness: 1.6, seed },
    );
    const winL = roughGen.polygon(
      [
        [114, 78],
        [142, 46],
        [182, 46],
        [182, 78],
      ],
      { stroke: color, strokeWidth: 2.5, roughness: 1.3, seed: seed + 1 },
    );
    const winR = roughGen.polygon(
      [
        [194, 78],
        [194, 46],
        [226, 46],
        [258, 78],
      ],
      { stroke: color, strokeWidth: 2.5, roughness: 1.3, seed: seed + 2 },
    );
    const wheelL = roughGen.circle(102, 132, 46, {
      stroke: color,
      strokeWidth: 4,
      fill: '#141D1A',
      fillStyle: 'solid',
      seed: seed + 3,
    });
    const wheelR = roughGen.circle(268, 132, 46, {
      stroke: color,
      strokeWidth: 4,
      fill: '#141D1A',
      fillStyle: 'solid',
      seed: seed + 4,
    });
    const ground = roughGen.line(18, 158, 344, 158, {
      stroke: CHALK_COLORS.muted,
      strokeWidth: 2.4,
      seed: seed + 5,
    });
    return [
      ...roughGen.toPaths(body),
      ...roughGen.toPaths(winL),
      ...roughGen.toPaths(winR),
      ...roughGen.toPaths(wheelL),
      ...roughGen.toPaths(wheelR),
      ...roughGen.toPaths(ground),
    ];
  }, [color, seed]);

  return (
    <svg width={width} height={height} viewBox="0 0 360 180" style={{ overflow: 'visible' }}>
      <RoughPaths paths={paths} progress={progress} />
    </svg>
  );
};
