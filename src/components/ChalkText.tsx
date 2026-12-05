import React, { useMemo } from 'react';
import { Easing, interpolate, useCurrentFrame, useVideoConfig } from 'remotion';
import rough from 'roughjs';
import {
  CHALK_COLORS,
  CHALK_FONTS,
  ChalkFontKey,
  secToFrame,
} from './chalkTheme';

export interface ChalkTextProps {
  /** Texto exibido na lousa */
  text: string;
  /** Segundo em que a escrita inicia (convertido via Math.round(sec * fps)) */
  startSec?: number;
  /** Frame exato de início (tem prioridade sobre startSec quando informado) */
  startFrame?: number;
  /** Duração da animação de escrita em segundos */
  durationSec?: number;
  /** Duração exata em frames (tem prioridade sobre durationSec quando informado) */
  durationFrames?: number;
  /** Segundo opcional em que o texto faz fade-out */
  exitSec?: number;
  /** Frame opcional de fade-out (tem prioridade sobre exitSec) */
  exitFrame?: number;
  /** Duração do fade-out em segundos */
  exitDurationSec?: number;
  /** Fonte manuscrita: 'caveat' (títulos/impacto) ou 'patrick' (corpo/legendas) */
  font?: ChalkFontKey;
  /** Cor de giz pastel */
  color?: string;
  /** Tamanho da fonte em px */
  size?: number;
  /** Peso da fonte (Caveat suporta 600 e 700; Patrick Hand usa 400) */
  weight?: 400 | 600 | 700;
  /** Alinhamento horizontal */
  align?: 'left' | 'center' | 'right';
  /** Modo de aparição: 'wipe' (varredura contínua à mão) ou 'typewriter' (caractere por caractere) */
  mode?: 'wipe' | 'typewriter';
  /** Aplica o filtro SVG de textura de giz (#chalk-text-texture) */
  useChalkFilter?: boolean;
  /** Desenha um sublinhado orgânico com roughjs após escrever o texto */
  underline?: boolean;
  /** Cor do sublinhado orgânico */
  underlineColor?: string;
  /** Largura estimada do sublinhado em px (padrão proporcional ao texto) */
  underlineWidth?: number;
  /** Semente determinística para o sublinhado do roughjs */
  seed?: number;
  /** Altura de linha */
  lineHeight?: number;
  /** Estilo CSS adicional */
  style?: React.CSSProperties;
}

const roughGenerator = rough.generator();

/**
 * Texto manuscrito com estética de giz que aparece escrevendo progressivamente.
 * Sincronizado em segundos via secToFrame (Math.round(sec * fps)).
 */
export const ChalkText: React.FC<ChalkTextProps> = ({
  text,
  startSec = 0,
  startFrame: startFrameProp,
  durationSec = 1.1,
  durationFrames: durationFramesProp,
  exitSec,
  exitFrame: exitFrameProp,
  exitDurationSec = 0.4,
  font = 'patrick',
  color = CHALK_COLORS.white,
  size = 44,
  weight,
  align = 'left',
  mode = 'wipe',
  useChalkFilter = true,
  underline = false,
  underlineColor,
  underlineWidth,
  seed = 101,
  lineHeight = 1.2,
  style,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const startFrame = startFrameProp ?? secToFrame(startSec, fps);
  const durationFrames = Math.max(
    1,
    durationFramesProp ?? secToFrame(durationSec, fps),
  );
  const endFrame = startFrame + durationFrames;

  // Progresso da escrita (0 -> 1)
  const writeProgress = interpolate(frame, [startFrame, endFrame], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: mode === 'wipe' ? Easing.out(Easing.cubic) : Easing.linear,
  });

  // Opacidade de entrada suave + fade-out opcional
  const enterOpacity = interpolate(
    frame,
    [startFrame, startFrame + Math.max(4, Math.round(fps * 0.15))],
    [0, 1],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    },
  );

  const resolvedExitFrame =
    exitFrameProp ?? (exitSec !== undefined ? secToFrame(exitSec, fps) : undefined);

  const exitOpacity =
    resolvedExitFrame !== undefined
      ? interpolate(
          frame,
          [resolvedExitFrame, resolvedExitFrame + Math.max(1, secToFrame(exitDurationSec, fps))],
          [1, 0],
          {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          },
        )
      : 1;

  const opacity = enterOpacity * exitOpacity;

  // Sublinhado desenhado à mão com roughjs
  const estWidth = underlineWidth ?? Math.min(1400, Math.max(140, text.length * size * 0.46));
  const underlinePaths = useMemo(() => {
    if (!underline) {
      return [];
    }
    const drawable = roughGenerator.line(6, 11, estWidth - 6, 9, {
      stroke: underlineColor ?? color,
      strokeWidth: Math.max(3, size * 0.065),
      roughness: 1.8,
      bowing: 1.6,
      seed,
    });
    return roughGenerator.toPaths(drawable);
  }, [underline, estWidth, underlineColor, color, size, seed]);

  const underlineStart = startFrame + Math.round(durationFrames * 0.55);
  const underlineEnd = endFrame + Math.round(fps * 0.35);
  const underlineProgress = interpolate(
    frame,
    [underlineStart, underlineEnd],
    [0, 1],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: Easing.out(Easing.quad),
    },
  );

  // Texto visível no modo typewriter
  const visibleChars = Math.round(text.length * writeProgress);
  const renderedText = mode === 'typewriter' ? text.slice(0, visibleChars) : text;

  const resolvedWeight = weight ?? (font === 'caveat' ? 700 : 400);
  const clipRightPercent = mode === 'wipe' ? (1 - writeProgress) * 100 : 0;
  const subtleLift = interpolate(writeProgress, [0, 1], [6, 0]);

  return (
    <div
      style={{
        display: 'inline-flex',
        flexDirection: 'column',
        alignItems:
          align === 'center'
            ? 'center'
            : align === 'right'
              ? 'flex-end'
              : 'flex-start',
        opacity,
        transform: `translateY(${subtleLift}px)`,
        ...style,
      }}
    >
      <div
        style={{
          fontFamily: CHALK_FONTS[font],
          fontSize: size,
          fontWeight: resolvedWeight,
          lineHeight,
          color,
          textAlign: align,
          letterSpacing: font === 'caveat' ? '0.015em' : '0.02em',
          clipPath:
            mode === 'wipe' ? `inset(-8% ${clipRightPercent}% -8% 0%)` : undefined,
          filter: useChalkFilter ? 'url(#chalk-text-texture)' : undefined,
          textShadow: `0 0 1px ${color}66, 0 2px 8px rgba(0, 0, 0, 0.35)`,
          whiteSpace: 'pre-wrap',
        }}
      >
        {renderedText}
        {mode === 'typewriter' && writeProgress > 0 && writeProgress < 1 && (
          <span
            style={{
              display: 'inline-block',
              width: Math.max(3, size * 0.08),
              height: size * 0.78,
              marginLeft: 4,
              verticalAlign: 'middle',
              backgroundColor: color,
              opacity: 0.75,
              borderRadius: 2,
            }}
          />
        )}
      </div>

      {underline && underlinePaths.length > 0 && (
        <svg
          width={estWidth}
          height={22}
          viewBox={`0 0 ${estWidth} 22`}
          style={{
            marginTop: -4,
            overflow: 'visible',
            filter: 'url(#chalk-texture)',
          }}
        >
          {underlinePaths.map((p, idx) => (
            <path
              key={idx}
              d={p.d}
              stroke={p.stroke}
              strokeWidth={p.strokeWidth}
              fill="none"
              strokeLinecap="round"
              pathLength={1}
              strokeDasharray={1}
              strokeDashoffset={1 - underlineProgress}
            />
          ))}
        </svg>
      )}
    </div>
  );
};
