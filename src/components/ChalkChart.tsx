import React, { useMemo } from 'react';
import { Easing, interpolate, useCurrentFrame, useVideoConfig } from 'remotion';
import rough from 'roughjs';
import { CHALK_COLORS, CHALK_FONTS, secToFrame } from './chalkTheme';

export interface ChalkChartSeries {
  id: string;
  label: string;
  color: string;
  values: number[];
  /** Tipo de série: linha curva, área hachurada ou barras desenhadas à mão */
  type?: 'line' | 'area' | 'bar';
  /** Segundo de início do desenho desta série */
  startSec?: number;
  /** Segundo de término do desenho desta série */
  endSec?: number;
  /** Frame exato de início (tem prioridade sobre startSec) */
  startFrame?: number;
  /** Frame exato de término (tem prioridade sobre endSec) */
  endFrame?: number;
  /** Espessura do traço em px */
  strokeWidth?: number;
  /** Destaque opcional no ponto final da série */
  endLabel?: string;
}

export interface ChalkChartAnnotation {
  /** Índice no eixo X onde a anotação aponta */
  pointIndex: number;
  /** ID da série alvo */
  seriesId: string;
  /** Texto da anotação manuscrita */
  label: string;
  /** Segundo em que a anotação aparece */
  startSec?: number;
  /** Frame exato em que a anotação aparece (tem prioridade sobre startSec) */
  startFrame?: number;
  /** Cor do giz da anotação */
  color?: string;
  /** Deslocamento [dx, dy] do texto em relação ao ponto */
  offset?: [number, number];
}

export interface ChalkChartProps {
  /** Rótulos do eixo X (ex.: ['Ano 0', 'Ano 5', 'Ano 10', ...]) */
  xLabels: string[];
  /** Séries financeiras a desenhar no gráfico */
  series: ChalkChartSeries[];
  /** Título opcional no topo do gráfico */
  title?: string;
  /** Anotações sincronizadas por timestamp */
  annotations?: ChalkChartAnnotation[];
  /** Largura do SVG em px */
  width?: number;
  /** Altura do SVG em px */
  height?: number;
  /** Segundo em que os eixos começam a ser desenhados */
  axesStartSec?: number;
  /** Frame exato em que os eixos começam (tem prioridade sobre axesStartSec) */
  axesStartFrame?: number;
  /** Duração do desenho dos eixos em segundos */
  axesDurationSec?: number;
  /** Duração do desenho dos eixos em frames (tem prioridade sobre axesDurationSec) */
  axesDurationFrames?: number;
  /** Valor máximo do eixo Y (calculado automaticamente se omitido) */
  yMax?: number;
  /** Quantidade de divisões horizontais no eixo Y */
  yTicks?: number;
  /** Formatador de valores do eixo Y */
  yFormatter?: (val: number) => string;
  /** Semente determinística para o roughjs */
  seed?: number;
  /** Estilo adicional do container */
  style?: React.CSSProperties;
}

const roughGenerator = rough.generator();

const defaultYFormatter = (v: number): string => {
  if (v >= 1_000_000) {
    return `R$ ${(v / 1_000_000).toFixed(1)}M`;
  }
  if (v >= 1_000) {
    return `R$ ${Math.round(v / 1_000)}k`;
  }
  return `R$ ${Math.round(v)}`;
};

/**
 * Gráfico financeiro desenhado progressivamente à mão com roughjs
 * e sincronizado exatamente em segundos via Math.round(sec * fps).
 */
export const ChalkChart: React.FC<ChalkChartProps> = ({
  xLabels,
  series,
  title,
  annotations = [],
  width = 1120,
  height = 600,
  axesStartSec = 0,
  axesStartFrame: axesStartFrameProp,
  axesDurationSec = 1.4,
  axesDurationFrames: axesDurationFramesProp,
  yMax,
  yTicks = 4,
  yFormatter = defaultYFormatter,
  seed = 42,
  style,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const padLeft = 148;
  const padRight = 155;
  const padTop = title ? 74 : 42;
  const padBottom = 86;

  const plotW = width - padLeft - padRight;
  const plotH = height - padTop - padBottom;

  const computedMax = useMemo(() => {
    if (yMax !== undefined && yMax > 0) {
      return yMax;
    }
    const allVals = series.flatMap((s) => s.values);
    const maxVal = Math.max(1, ...allVals);
    return maxVal * 1.12;
  }, [series, yMax]);

  const pointCount = Math.max(2, xLabels.length);
  const getX = (index: number) =>
    padLeft + (index / (pointCount - 1)) * plotW;
  const getY = (value: number) =>
    padTop + plotH - (Math.max(0, value) / computedMax) * plotH;

  // Progresso dos eixos
  const axesStartFrame = axesStartFrameProp ?? secToFrame(axesStartSec, fps);
  const axesEndFrame =
    axesStartFrame +
    Math.max(1, axesDurationFramesProp ?? secToFrame(axesDurationSec, fps));
  const axesProgress = interpolate(
    frame,
    [axesStartFrame, axesEndFrame],
    [0, 1],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: Easing.out(Easing.cubic),
    },
  );

  // Geometria dos eixos X e Y + setas + grade com roughjs determinístico
  const axesGeometry = useMemo(() => {
    const yAxis = roughGenerator.line(
      padLeft,
      padTop + plotH,
      padLeft,
      padTop - 10,
      {
        stroke: CHALK_COLORS.white,
        strokeWidth: 3.2,
        roughness: 1.5,
        bowing: 1.2,
        seed: seed + 1,
      },
    );

    const xAxis = roughGenerator.line(
      padLeft,
      padTop + plotH,
      padLeft + plotW + 18,
      padTop + plotH,
      {
        stroke: CHALK_COLORS.white,
        strokeWidth: 3.2,
        roughness: 1.5,
        bowing: 1.2,
        seed: seed + 2,
      },
    );

    const yArrow = roughGenerator.linearPath(
      [
        [padLeft - 9, padTop + 4],
        [padLeft, padTop - 12],
        [padLeft + 9, padTop + 4],
      ],
      {
        stroke: CHALK_COLORS.white,
        strokeWidth: 2.8,
        roughness: 1.2,
        seed: seed + 3,
      },
    );

    const xArrow = roughGenerator.linearPath(
      [
        [padLeft + plotW + 4, padTop + plotH - 9],
        [padLeft + plotW + 20, padTop + plotH],
        [padLeft + plotW + 4, padTop + plotH + 9],
      ],
      {
        stroke: CHALK_COLORS.white,
        strokeWidth: 2.8,
        roughness: 1.2,
        seed: seed + 4,
      },
    );

    const gridLines = Array.from({ length: yTicks }, (_, idx) => {
      const ratio = (idx + 1) / yTicks;
      const y = padTop + plotH - ratio * plotH;
      const line = roughGenerator.line(padLeft + 6, y, padLeft + plotW, y, {
        stroke: CHALK_COLORS.muted,
        strokeWidth: 1.2,
        roughness: 0.9,
        seed: seed + 10 + idx,
      });
      return {
        y,
        value: computedMax * ratio,
        paths: roughGenerator.toPaths(line),
      };
    });

    return {
      axisPaths: [
        ...roughGenerator.toPaths(yAxis),
        ...roughGenerator.toPaths(xAxis),
        ...roughGenerator.toPaths(yArrow),
        ...roughGenerator.toPaths(xArrow),
      ],
      gridLines,
    };
  }, [padLeft, padTop, plotW, plotH, yTicks, computedMax, seed]);

  // Geometria de cada série com roughjs
  const seriesGeometry = useMemo(() => {
    return series.map((s, sIdx) => {
      const coords: [number, number][] = s.values.map((v, i) => [
        getX(i),
        getY(v),
      ]);

      const mode = s.type ?? 'line';
      const strokeWidth = s.strokeWidth ?? 4.5;

      if (mode === 'bar') {
        const barSlot = plotW / Math.max(1, s.values.length);
        const barWidth = Math.min(58, barSlot * 0.56);
        const bars = s.values.map((v, i) => {
          const cx = getX(i);
          const yTop = getY(v);
          const barH = Math.max(4, padTop + plotH - yTop);
          const rect = roughGenerator.rectangle(
            cx - barWidth / 2,
            yTop,
            barWidth,
            barH,
            {
              stroke: s.color,
              strokeWidth: 2.8,
              fill: s.color,
              fillStyle: 'hachure',
              hachureAngle: -41,
              hachureGap: 8,
              fillWeight: 1.6,
              roughness: 1.6,
              seed: seed + 100 + sIdx * 50 + i,
            },
          );
          return {
            x: cx - barWidth / 2,
            y: yTop,
            width: barWidth,
            height: barH,
            paths: roughGenerator.toPaths(rect),
          };
        });
        return { series: s, coords, mode, linePaths: [], areaPaths: [], bars };
      }

      const curveDrawable = roughGenerator.curve(coords, {
        stroke: s.color,
        strokeWidth,
        roughness: 1.5,
        bowing: 1.3,
        seed: seed + 200 + sIdx * 31,
      });

      const areaPaths =
        mode === 'area'
          ? roughGenerator.toPaths(
              roughGenerator.polygon(
                [
                  ...coords,
                  [coords[coords.length - 1][0], padTop + plotH],
                  [coords[0][0], padTop + plotH],
                ],
                {
                  stroke: 'none',
                  fill: s.color,
                  fillStyle: 'hachure',
                  hachureAngle: -45,
                  hachureGap: 11,
                  fillWeight: 1.5,
                  roughness: 1.4,
                  seed: seed + 300 + sIdx * 31,
                },
              ),
            )
          : [];

      return {
        series: s,
        coords,
        mode,
        linePaths: roughGenerator.toPaths(curveDrawable),
        areaPaths,
        bars: [],
      };
    });
  }, [series, padLeft, padTop, plotW, plotH, computedMax, pointCount, seed]);

  // Geometria das anotações (círculo rabiscado + seta)
  const annotationGeometry = useMemo(() => {
    return annotations.map((ann, idx) => {
      const targetSeries = series.find((s) => s.id === ann.seriesId);
      const val = targetSeries?.values[ann.pointIndex] ?? 0;
      const px = getX(ann.pointIndex);
      const py = getY(val);
      const [dx, dy] = ann.offset ?? [-150, -85];
      const tx = px + dx;
      const ty = py + dy;
      const color = ann.color ?? targetSeries?.color ?? CHALK_COLORS.yellow;

      const circle = roughGenerator.circle(px, py, 24, {
        stroke: color,
        strokeWidth: 2.8,
        roughness: 1.9,
        seed: seed + 500 + idx * 17,
      });

      const pointer = roughGenerator.curve(
        [
          [tx + (dx < 0 ? 70 : -10), ty + 16],
          [(px + tx) / 2, py + dy * 0.3],
          [px + (dx < 0 ? -15 : 15), py + (dy < 0 ? -14 : 14)],
        ],
        {
          stroke: color,
          strokeWidth: 2.4,
          roughness: 1.6,
          seed: seed + 550 + idx * 17,
        },
      );

      return {
        ann,
        px,
        py,
        tx,
        ty,
        color,
        paths: [
          ...roughGenerator.toPaths(circle),
          ...roughGenerator.toPaths(pointer),
        ],
      };
    });
  }, [annotations, series, padLeft, padTop, plotW, plotH, computedMax, pointCount, seed]);

  return (
    <div style={{ position: 'relative', width, height, ...style }}>
      <svg
        width={width}
        height={height}
        viewBox={`0 0 ${width} ${height}`}
        style={{ overflow: 'visible' }}
      >
        <defs>
          {seriesGeometry.map(({ series: s }) => {
            const sStart = s.startFrame ?? secToFrame(s.startSec ?? 0, fps);
            const sEnd = Math.max(
              sStart + 1,
              s.endFrame ?? secToFrame(s.endSec ?? 1, fps),
            );
            const prog = interpolate(frame, [sStart, sEnd], [0, 1], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
              easing: Easing.inOut(Easing.cubic),
            });
            return (
              <clipPath key={`clip-${s.id}`} id={`chart-clip-${seed}-${s.id}`}>
                <rect
                  x={padLeft - 12}
                  y={padTop - 20}
                  width={(plotW + 32) * prog}
                  height={plotH + 36}
                />
              </clipPath>
            );
          })}
        </defs>

        {/* Título opcional do gráfico */}
        {title && (
          <text
            x={padLeft}
            y={34}
            fill={CHALK_COLORS.cream}
            fontFamily={CHALK_FONTS.caveat}
            fontSize={40}
            fontWeight={700}
            opacity={axesProgress}
            style={{ filter: 'url(#chalk-text-texture)' }}
          >
            {title}
          </text>
        )}

        {/* Grade horizontal sutil */}
        <g opacity={axesProgress * 0.45} filter="url(#chalk-texture)">
          {axesGeometry.gridLines.map((gl, i) => (
            <g key={i}>
              {gl.paths.map((p, pIdx) => (
                <path
                  key={pIdx}
                  d={p.d}
                  stroke={p.stroke}
                  strokeWidth={p.strokeWidth}
                  strokeDasharray="8 10"
                  fill="none"
                />
              ))}
            </g>
          ))}
        </g>

        {/* Rótulos do eixo Y */}
        <g opacity={axesProgress} style={{ filter: 'url(#chalk-text-texture)' }}>
          <text
            x={padLeft - 18}
            y={padTop + plotH + 8}
            textAnchor="end"
            fill={CHALK_COLORS.muted}
            fontFamily={CHALK_FONTS.patrick}
            fontSize={24}
          >
            {yFormatter(0)}
          </text>
          {axesGeometry.gridLines.map((gl, i) => (
            <text
              key={i}
              x={padLeft - 18}
              y={gl.y + 8}
              textAnchor="end"
              fill={CHALK_COLORS.cream}
              fontFamily={CHALK_FONTS.patrick}
              fontSize={24}
            >
              {yFormatter(gl.value)}
            </text>
          ))}
        </g>

        {/* Eixos X e Y desenhados progressivamente */}
        <g filter="url(#chalk-texture)">
          {axesGeometry.axisPaths.map((p, idx) => (
            <path
              key={idx}
              d={p.d}
              stroke={p.stroke}
              strokeWidth={p.strokeWidth}
              fill="none"
              strokeLinecap="round"
              pathLength={1}
              strokeDasharray={1}
              strokeDashoffset={1 - axesProgress}
            />
          ))}
        </g>

        {/* Rótulos do eixo X */}
        <g opacity={axesProgress} style={{ filter: 'url(#chalk-text-texture)' }}>
          {xLabels.map((label, i) => (
            <text
              key={i}
              x={getX(i)}
              y={padTop + plotH + 42}
              textAnchor="middle"
              fill={CHALK_COLORS.cream}
              fontFamily={CHALK_FONTS.patrick}
              fontSize={26}
            >
              {label}
            </text>
          ))}
        </g>

        {/* Séries de dados desenhadas com roughjs */}
        {seriesGeometry.map(({ series: s, coords, mode, linePaths, areaPaths, bars }) => {
          const sStart = s.startFrame ?? secToFrame(s.startSec ?? 0, fps);
          const sEnd = Math.max(
            sStart + 1,
            s.endFrame ?? secToFrame(s.endSec ?? 1, fps),
          );
          const prog = interpolate(frame, [sStart, sEnd], [0, 1], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
            easing: Easing.inOut(Easing.cubic),
          });

          const lastCoord = coords[coords.length - 1];
          const endLabelOpacity = interpolate(prog, [0.85, 1], [0, 1], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          });

          return (
            <g key={s.id}>
              {/* Preenchimento hachurado da área (revelado com clipPath) */}
              {areaPaths.length > 0 && (
                <g
                  clipPath={`url(#chart-clip-${seed}-${s.id})`}
                  opacity={0.34}
                  filter="url(#chalk-texture)"
                >
                  {areaPaths.map((p, idx) => (
                    <path
                      key={idx}
                      d={p.d}
                      stroke={p.stroke !== 'none' ? p.stroke : s.color}
                      strokeWidth={p.strokeWidth || 1.5}
                      fill="none"
                    />
                  ))}
                </g>
              )}

              {/* Curva ou linha desenhada traço a traço */}
              {mode !== 'bar' && (
                <g filter="url(#chalk-texture)">
                  {linePaths.map((p, idx) => (
                    <path
                      key={idx}
                      d={p.d}
                      stroke={p.stroke}
                      strokeWidth={p.strokeWidth}
                      fill="none"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      pathLength={1}
                      strokeDasharray={1}
                      strokeDashoffset={1 - prog}
                    />
                  ))}
                </g>
              )}

              {/* Barras hachuradas (crescem sequencialmente da esquerda para a direita) */}
              {mode === 'bar' && (
                <g filter="url(#chalk-texture)">
                  {bars.map((bar, bIdx) => {
                    const barStart = bIdx / Math.max(1, bars.length);
                    const barEnd = (bIdx + 1) / Math.max(1, bars.length);
                    const barProg = interpolate(prog, [barStart, barEnd], [0, 1], {
                      extrapolateLeft: 'clamp',
                      extrapolateRight: 'clamp',
                    });
                    if (barProg <= 0) {
                      return null;
                    }
                    return (
                      <g
                        key={bIdx}
                        style={{
                          transformOrigin: `${bar.x + bar.width / 2}px ${padTop + plotH}px`,
                          transform: `scaleY(${barProg})`,
                        }}
                      >
                        {bar.paths.map((p, pIdx) => (
                          <path
                            key={pIdx}
                            d={p.d}
                            stroke={p.stroke !== 'none' ? p.stroke : s.color}
                            strokeWidth={p.strokeWidth || 2}
                            fill="none"
                          />
                        ))}
                      </g>
                    );
                  })}
                </g>
              )}

              {/* Rótulo no final da curva */}
              {s.endLabel && lastCoord && endLabelOpacity > 0 && (
                <g
                  opacity={endLabelOpacity}
                  style={{ filter: 'url(#chalk-text-texture)' }}
                >
                  <circle
                    cx={lastCoord[0]}
                    cy={lastCoord[1]}
                    r={6.5}
                    fill={s.color}
                  />
                  <text
                    x={lastCoord[0] + 16}
                    y={lastCoord[1] + 9}
                    fill={s.color}
                    fontFamily={CHALK_FONTS.caveat}
                    fontSize={34}
                    fontWeight={700}
                  >
                    {s.endLabel}
                  </text>
                </g>
              )}
            </g>
          );
        })}

        {/* Anotações sincronizadas por timestamp */}
        {annotationGeometry.map((item, idx) => {
          const aStart = item.ann.startFrame ?? secToFrame(item.ann.startSec ?? 0, fps);
          const aEnd = aStart + Math.round(fps * 0.65);
          const aProg = interpolate(frame, [aStart, aEnd], [0, 1], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
            easing: Easing.out(Easing.cubic),
          });

          if (aProg <= 0) {
            return null;
          }

          return (
            <g key={idx}>
              <g filter="url(#chalk-texture)">
                {item.paths.map((p, pIdx) => (
                  <path
                    key={pIdx}
                    d={p.d}
                    stroke={p.stroke}
                    strokeWidth={p.strokeWidth}
                    fill="none"
                    strokeLinecap="round"
                    pathLength={1}
                    strokeDasharray={1}
                    strokeDashoffset={1 - aProg}
                  />
                ))}
              </g>
              <text
                x={item.tx}
                y={item.ty}
                fill={item.color}
                fontFamily={CHALK_FONTS.caveat}
                fontSize={34}
                fontWeight={700}
                opacity={aProg}
                style={{ filter: 'url(#chalk-text-texture)' }}
              >
                {item.ann.label}
              </text>
            </g>
          );
        })}
      </svg>

      {/* Legenda manuscrita no topo direito */}
      <div
        style={{
          position: 'absolute',
          top: 12,
          right: 24,
          display: 'flex',
          gap: 28,
          alignItems: 'center',
        }}
      >
        {series.map((s) => {
          const sStart = s.startFrame ?? secToFrame(s.startSec ?? 0, fps);
          const legOpacity = interpolate(
            frame,
            [sStart, sStart + Math.round(fps * 0.4)],
            [0, 1],
            {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            },
          );
          return (
            <div
              key={s.id}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 10,
                opacity: legOpacity,
                filter: 'url(#chalk-text-texture)',
              }}
            >
              <span
                style={{
                  display: 'inline-block',
                  width: 24,
                  height: 6,
                  borderRadius: 4,
                  backgroundColor: s.color,
                }}
              />
              <span
                style={{
                  fontFamily: CHALK_FONTS.patrick,
                  fontSize: 25,
                  color: s.color,
                }}
              >
                {s.label}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
};
