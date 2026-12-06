import React, { useMemo } from 'react';
import {
  Audio,
  Easing,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import rough from 'roughjs';
import { Chalkboard } from './Chalkboard';
import { ChalkBackgroundSource } from './ChalkBackground';
import {
  CHALK_COLORS,
  CHALK_FONTS,
  ClipAudioTimestamps,
} from './chalkTheme';

export const roughGen = rough.generator();

export interface RoughPathData {
  d: string;
  stroke: string;
  strokeWidth: number;
  fill?: string;
}

/**
 * Calcula progresso 0 -> 1 suave e determinístico a partir de startFrame e durationFrames.
 */
export const useDrawProgress = (
  startFrame: number,
  durationFrames: number = 24,
): number => {
  const frame = useCurrentFrame();
  return interpolate(
    frame,
    [startFrame, startFrame + Math.max(1, durationFrames)],
    [0, 1],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: Easing.out(Easing.cubic),
    },
  );
};

/**
 * Renderiza caminhos gerados por rough.generator().toPaths(...) com animação progressiva.
 */
export const RoughPaths: React.FC<{
  paths: RoughPathData[];
  progress: number;
  strokeOverride?: string;
  strokeOpacity?: number;
  fillOpacity?: number;
  useFilter?: boolean;
}> = ({
  paths,
  progress,
  strokeOverride,
  strokeOpacity = 0.95,
  fillOpacity = 0.22,
  useFilter = true,
}) => {
  if (progress <= 0) {
    return null;
  }

  return (
    <g filter={useFilter ? 'url(#chalk-texture)' : undefined}>
      {paths.map((p, idx) => {
        const isFillPath = p.fill && p.fill !== 'none' && p.stroke === 'none';
        if (isFillPath) {
          return (
            <path
              key={idx}
              d={p.d}
              fill={p.fill}
              fillOpacity={fillOpacity * progress}
              stroke="none"
            />
          );
        }
        return (
          <path
            key={idx}
            d={p.d}
            stroke={strokeOverride ?? (p.stroke !== 'none' ? p.stroke : CHALK_COLORS.white)}
            strokeWidth={p.strokeWidth || 2.5}
            strokeOpacity={strokeOpacity}
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
            pathLength={1}
            strokeDasharray={1}
            strokeDashoffset={1 - progress}
          />
        );
      })}
    </g>
  );
};

/**
 * Carimbo/selo rabiscado (ex.: "AINDA VALE!", "MITO", "CRIADOS DO NADA") com entrada elástica.
 */
export const ChalkStamp: React.FC<{
  text: string;
  startFrame: number;
  color?: string;
  x?: number;
  y?: number;
  rotate?: number;
  size?: number;
  width?: number;
  height?: number;
  seed?: number;
  style?: React.CSSProperties;
}> = ({
  text,
  startFrame,
  color = CHALK_COLORS.yellow,
  rotate = -7,
  size = 44,
  width,
  height = 84,
  seed = 77,
  style,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const boxW = width ?? Math.max(210, text.length * size * 0.58 + 48);

  const paths = useMemo(() => {
    const outer = roughGen.rectangle(5, 5, boxW - 10, height - 10, {
      stroke: color,
      strokeWidth: 4,
      roughness: 1.9,
      bowing: 1.5,
      seed,
    });
    const inner = roughGen.rectangle(11, 11, boxW - 22, height - 22, {
      stroke: color,
      strokeWidth: 1.8,
      roughness: 1.5,
      seed: seed + 1,
    });
    return [...roughGen.toPaths(outer), ...roughGen.toPaths(inner)];
  }, [boxW, height, color, seed]);

  if (frame < startFrame) {
    return null;
  }

  const pop = spring({
    frame: frame - startFrame,
    fps,
    config: { damping: 12, stiffness: 190, mass: 0.7 },
  });

  return (
    <div
      style={{
        position: 'relative',
        width: boxW,
        height,
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        transform: `rotate(${rotate}deg) scale(${interpolate(pop, [0, 1], [1.45, 1])})`,
        opacity: interpolate(pop, [0, 0.35, 1], [0, 1, 1]),
        ...style,
      }}
    >
      <svg
        width={boxW}
        height={height}
        viewBox={`0 0 ${boxW} ${height}`}
        style={{ position: 'absolute', inset: 0, overflow: 'visible' }}
      >
        <RoughPaths paths={paths} progress={Math.min(1, pop * 1.3)} />
      </svg>
      <span
        style={{
          position: 'relative',
          zIndex: 2,
          fontFamily: CHALK_FONTS.caveat,
          fontSize: size,
          fontWeight: 700,
          color,
          letterSpacing: '0.04em',
          filter: 'url(#chalk-text-texture)',
          textShadow: '0 2px 10px rgba(0,0,0,0.45)',
        }}
      >
        {text}
      </span>
    </div>
  );
};

/**
 * Caixa rabiscada com roughjs para destacar conceitos, marcos ou comparações.
 */
export const ChalkBox: React.FC<{
  width: number;
  height: number;
  startFrame: number;
  durationFrames?: number;
  color?: string;
  fillHachure?: boolean;
  seed?: number;
  padding?: string;
  children?: React.ReactNode;
  style?: React.CSSProperties;
}> = ({
  width,
  height,
  startFrame,
  durationFrames = 20,
  color = CHALK_COLORS.white,
  fillHachure = false,
  seed = 101,
  padding = '20px 26px',
  children,
  style,
}) => {
  const prog = useDrawProgress(startFrame, durationFrames);
  const contentOpacity = useDrawProgress(startFrame + 4, 14);

  const paths = useMemo(() => {
    const rect = roughGen.rectangle(6, 6, width - 12, height - 12, {
      stroke: color,
      strokeWidth: 3,
      roughness: 1.7,
      bowing: 1.4,
      fill: fillHachure ? color : undefined,
      fillStyle: fillHachure ? 'hachure' : undefined,
      hachureAngle: -41,
      hachureGap: 14,
      fillWeight: 0.9,
      seed,
    });
    return roughGen.toPaths(rect);
  }, [width, height, color, fillHachure, seed]);

  return (
    <div
      style={{
        position: 'relative',
        width,
        height,
        padding,
        boxSizing: 'border-box',
        ...style,
      }}
    >
      <svg
        width={width}
        height={height}
        viewBox={`0 0 ${width} ${height}`}
        style={{ position: 'absolute', inset: 0, overflow: 'visible' }}
      >
        {paths.map((p, idx) => {
          const isHatch = fillHachure && idx === 0;
          return (
            <path
              key={idx}
              d={p.d}
              stroke={p.stroke !== 'none' ? p.stroke : color}
              strokeWidth={p.strokeWidth || 2}
              strokeOpacity={isHatch ? 0.14 : 0.94}
              fill="none"
              strokeLinecap="round"
              filter="url(#chalk-texture)"
              pathLength={1}
              strokeDasharray={1}
              strokeDashoffset={1 - prog}
            />
          );
        })}
      </svg>
      <div style={{ position: 'relative', zIndex: 2, opacity: contentOpacity, height: '100%' }}>
        {children}
      </div>
    </div>
  );
};

/**
 * Seta desenhada à mão em SVG (reta ou curva quadrática) com ponta automática.
 */
export const ChalkArrow: React.FC<{
  from: [number, number];
  to: [number, number];
  control?: [number, number];
  startFrame: number;
  durationFrames?: number;
  color?: string;
  strokeWidth?: number;
  seed?: number;
}> = ({
  from,
  to,
  control,
  startFrame,
  durationFrames = 20,
  color = CHALK_COLORS.yellow,
  strokeWidth = 4,
  seed = 303,
}) => {
  const prog = useDrawProgress(startFrame, durationFrames);

  const paths = useMemo(() => {
    const mid: [number, number] = control ?? [
      (from[0] + to[0]) / 2,
      (from[1] + to[1]) / 2,
    ];
    const shaft = roughGen.curve([from, mid, to], {
      stroke: color,
      strokeWidth,
      roughness: 1.5,
      bowing: 1.2,
      seed,
    });
    const angle = Math.atan2(to[1] - mid[1], to[0] - mid[0]);
    const headLen = 18;
    const left: [number, number] = [
      to[0] - headLen * Math.cos(angle - Math.PI / 6),
      to[1] - headLen * Math.sin(angle - Math.PI / 6),
    ];
    const right: [number, number] = [
      to[0] - headLen * Math.cos(angle + Math.PI / 6),
      to[1] - headLen * Math.sin(angle + Math.PI / 6),
    ];
    const head = roughGen.linearPath([left, to, right], {
      stroke: color,
      strokeWidth,
      roughness: 1.2,
      seed: seed + 1,
    });
    return [...roughGen.toPaths(shaft), ...roughGen.toPaths(head)];
  }, [from, to, control, color, strokeWidth, seed]);

  return <RoughPaths paths={paths} progress={prog} />;
};

/**
 * Legenda sincronizada palavra a palavra com startFrame / endFrame reais do edge-tts.
 */
export const ChalkCaption: React.FC<{
  timestamps: ClipAudioTimestamps;
}> = ({ timestamps }) => {
  const frame = useCurrentFrame();

  const activeSegment = timestamps.segments.find((seg, idx) => {
    const nextSeg = timestamps.segments[idx + 1];
    const segEnd = nextSeg
      ? Math.min(seg.endFrame + 10, nextSeg.startFrame - 1)
      : seg.endFrame + 22;
    return frame >= seg.startFrame && frame <= segEnd;
  });

  if (!activeSegment) {
    return null;
  }

  return (
    <div
      style={{
        position: 'absolute',
        left: 86,
        right: 86,
        bottom: 34,
        display: 'flex',
        justifyContent: 'center',
        pointerEvents: 'none',
        zIndex: 30,
      }}
    >
      <div
        style={{
          backgroundColor: 'rgba(14, 20, 18, 0.78)',
          border: `1.5px dashed ${CHALK_COLORS.muted}55`,
          borderRadius: 14,
          padding: '10px 26px',
          maxWidth: 1520,
          textAlign: 'center',
          filter: 'url(#chalk-text-texture)',
        }}
      >
        <span
          style={{
            fontFamily: CHALK_FONTS.patrick,
            fontSize: 31,
            lineHeight: 1.32,
          }}
        >
          {activeSegment.words.map((w) => {
            const isSpoken = frame >= w.startFrame;
            const isCurrent = frame >= w.startFrame && frame <= w.endFrame + 1;
            return (
              <span
                key={w.index}
                style={{
                  color: isCurrent
                    ? CHALK_COLORS.yellow
                    : isSpoken
                      ? CHALK_COLORS.white
                      : `${CHALK_COLORS.muted}88`,
                  marginRight: 9,
                  display: 'inline-block',
                }}
              >
                {w.word}
              </span>
            );
          })}
        </span>
      </div>
    </div>
  );
};

/**
 * Shell padrão dos clipes do vídeo: lousa com background automático por contexto,
 * áudio sincronizado, selo de capítulo discreto e legenda.
 */
export const ChalkClipShell: React.FC<{
  timestamps: ClipAudioTimestamps;
  chapterTag: string;
  background?: ChalkBackgroundSource | 'auto';
  switchToBackground?: ChalkBackgroundSource;
  switchBackgroundAt?: number;
  backgroundTransitionFrames?: number;
  children: React.ReactNode;
}> = ({
  timestamps,
  chapterTag,
  background = 'auto',
  switchToBackground,
  switchBackgroundAt,
  backgroundTransitionFrames = 10,
  children,
}) => {
  return (
    <Chalkboard
      background={background}
      switchToBackground={switchToBackground}
      switchBackgroundAt={switchBackgroundAt}
      backgroundTransitionFrames={backgroundTransitionFrames}
      context={chapterTag}
      showFrame
      showChalkDust={false}
      padding="46px 78px 104px"
    >
      <Audio src={staticFile(timestamps.audioFile)} />

      {/* Tag discreta no canto superior esquerdo */}
      <div
        style={{
          position: 'absolute',
          top: 34,
          left: 78,
          fontFamily: CHALK_FONTS.patrick,
          fontSize: 22,
          color: CHALK_COLORS.muted,
          letterSpacing: '0.08em',
          textTransform: 'uppercase',
          opacity: 0.78,
          filter: 'url(#chalk-text-texture)',
          zIndex: 25,
        }}
      >
        {chapterTag}
      </div>

      {/* Conteúdo principal desenhado no quadro */}
      <div style={{ position: 'relative', width: '100%', height: '100%' }}>
        {children}
      </div>

      {/* Legenda sincronizada palavra a palavra */}
      <ChalkCaption timestamps={timestamps} />
    </Chalkboard>
  );
};
