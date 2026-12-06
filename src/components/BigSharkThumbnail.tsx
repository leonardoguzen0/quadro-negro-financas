import React, { useMemo } from 'react';
import { Img, staticFile } from 'remotion';
import { ChalkBackgroundSource } from './ChalkBackground';
import { Chalkboard } from './Chalkboard';
import { roughGen, RoughPaths } from './ChalkPrimitives';
import { SHARK_POSES, SharkPose } from './ChalkShark';
import { CHALK_COLORS, CHALK_FONTS } from './chalkTheme';

export const THUMB_CHALK = {
  white: CHALK_COLORS.white,
  yellow: '#FFE066',
  red: '#FF6B6B',
  green: '#8CE0B0',
  cream: CHALK_COLORS.cream,
} as const;

export interface BigSharkThumbnailProps {
  /** Background Full HD da lousa (padrão: 01_lousa_preta_classica.jpg) */
  background?: ChalkBackgroundSource;
  /** Pose do tubarão gigante ancorado no canto inferior esquerdo */
  pose: SharkPose;
  /** Espelha horizontalmente o tubarão para olhar em direção ao texto à direita */
  flipX?: boolean;
  /** Largura do tubarão em px (padrão: 660px — ocupa ~52% da largura e ~80% da altura) */
  sharkSize?: number;
  /** Deslocamento horizontal do tubarão (padrão: -34px para encostar no canto esquerdo) */
  sharkLeft?: number;
  /** Deslocamento inferior do tubarão (padrão: -42px para recorte estilo closeup) */
  sharkBottom?: number;
  /** Rotação leve opcional do tubarão em graus */
  sharkRotate?: number;
  /** Largura reservada para a coluna de texto à direita (padrão: 645px) */
  textLeft?: number;
  /** Conteúdo tipográfico gigante na metade direita */
  children: React.ReactNode;
}

/**
 * Template oficial de Thumbnail (1280x720) do canal Máquina de Cash:
 * - Fundo de quadro negro limpo
 * - Mascote tubarão GIGANTE ancorado no canto inferior esquerdo (~50% largura / ~80% altura)
 * - Texto gigante, limpo e de alto impacto na metade direita (canto inferior direito livre para duração)
 */
export const BigSharkThumbnail: React.FC<BigSharkThumbnailProps> = ({
  background = '01_lousa_preta_classica.jpg',
  pose,
  flipX = false,
  sharkSize = 660,
  sharkLeft = -34,
  sharkBottom = -42,
  sharkRotate = 0,
  textLeft = 615,
  children,
}) => {
  const sharkFile = SHARK_POSES[pose];

  return (
    <Chalkboard background={background} showFrame={false} showChalkDust={false} overlayOpacity={0.12} padding="0px">
      {/* Mascote gigante ancorado no canto inferior esquerdo (padrão de referência) */}
      <div
        style={{
          position: 'absolute',
          left: sharkLeft,
          bottom: sharkBottom,
          zIndex: 12,
          pointerEvents: 'none',
          transformOrigin: 'center bottom',
          transform: `rotate(${sharkRotate}deg) scaleX(${flipX ? -1 : 1})`,
        }}
      >
        <Img
          src={staticFile(`mascote/${sharkFile}`)}
          style={{
            width: sharkSize,
            height: 'auto',
            display: 'block',
            filter: 'drop-shadow(0 14px 28px rgba(0, 0, 0, 0.55))',
          }}
        />
      </div>

      {/* Metade direita: Texto gigante e limpo (mantendo canto inferior direito livre) */}
      <div
        style={{
          position: 'absolute',
          left: textLeft,
          right: 42,
          top: 32,
          bottom: 72,
          zIndex: 15,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
          textAlign: 'center',
        }}
      >
        {children}
      </div>
    </Chalkboard>
  );
};

/**
 * Linha de sublinhado orgânico em giz para destacar uma palavra-chave na thumbnail.
 */
export const ThumbUnderline: React.FC<{
  width: number;
  color: string;
  seed?: number;
  marginTop?: number;
}> = ({ width, color, seed = 9001, marginTop = -6 }) => {
  const paths = useMemo(() => {
    const line = roughGen.line(6, 10, width - 6, 6, {
      stroke: color,
      strokeWidth: 8.5,
      roughness: 1.7,
      seed,
    });
    return roughGen.toPaths(line);
  }, [width, color, seed]);

  return (
    <svg
      width={width}
      height={20}
      viewBox={`0 0 ${width} 20`}
      style={{ display: 'block', marginTop, overflow: 'visible' }}
    >
      <RoughPaths paths={paths} progress={1} />
    </svg>
  );
};

/**
 * Texto riscado em giz vermelho (ex.: R$ 100 ou R$ 1.151) perfeitamente alinhado.
 */
export const ThumbStrikeText: React.FC<{
  text: string;
  fontSize: number;
  color?: string;
  seed?: number;
}> = ({ text, fontSize, color = THUMB_CHALK.cream, seed = 9050 }) => {
  const estWidth = Math.max(160, Math.round(text.length * fontSize * 0.44));
  const estHeight = Math.round(fontSize * 0.96);

  const paths = useMemo(() => {
    const l1 = roughGen.line(0, estHeight * 0.62, estWidth, estHeight * 0.36, {
      stroke: THUMB_CHALK.red,
      strokeWidth: 9.5,
      roughness: 1.6,
      seed,
    });
    const l2 = roughGen.line(6, estHeight * 0.72, estWidth - 6, estHeight * 0.26, {
      stroke: THUMB_CHALK.red,
      strokeWidth: 6,
      roughness: 1.5,
      seed: seed + 1,
    });
    return [...roughGen.toPaths(l1), ...roughGen.toPaths(l2)];
  }, [estWidth, estHeight, seed]);

  return (
    <span style={{ position: 'relative', display: 'inline-block', padding: '0 8px' }}>
      <span
        style={{
          fontFamily: CHALK_FONTS.caveat,
          fontSize,
          fontWeight: 700,
          lineHeight: 0.94,
          color,
          opacity: 0.9,
          whiteSpace: 'nowrap',
          filter: 'url(#chalk-text-texture)',
          textShadow: '0 6px 20px rgba(0,0,0,0.75)',
        }}
      >
        {text}
      </span>
      <svg
        width="100%"
        height="100%"
        viewBox={`0 0 ${estWidth} ${estHeight}`}
        preserveAspectRatio="none"
        style={{ position: 'absolute', inset: 0, pointerEvents: 'none', overflow: 'visible' }}
      >
        <RoughPaths paths={paths} progress={1} />
      </svg>
    </span>
  );
};

/**
 * Caixa limpa de giz para destaque curto na thumbnail (ex.: ART. 52 CDC, PARTE 2).
 */
export const ThumbChalkPill: React.FC<{
  text: string;
  color: string;
  fontSize?: number;
  width?: number;
  height?: number;
  bg?: string;
  seed?: number;
}> = ({
  text,
  color,
  fontSize = 92,
  width = 490,
  height = 122,
  bg = 'rgba(20, 22, 16, 0.58)',
  seed = 9090,
}) => {
  const paths = useMemo(() => {
    const rect = roughGen.rectangle(5, 5, width - 10, height - 10, {
      stroke: color,
      strokeWidth: 6.5,
      roughness: 1.7,
      seed,
    });
    return roughGen.toPaths(rect);
  }, [width, height, color, seed]);

  return (
    <div
      style={{
        position: 'relative',
        width,
        height,
        backgroundColor: bg,
        borderRadius: 12,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: 14,
      }}
    >
      <svg
        width={width}
        height={height}
        viewBox={`0 0 ${width} ${height}`}
        style={{ position: 'absolute', inset: 0, pointerEvents: 'none', overflow: 'visible' }}
      >
        <RoughPaths paths={paths} progress={1} />
      </svg>
      <span
        style={{
          position: 'relative',
          zIndex: 2,
          fontFamily: CHALK_FONTS.caveat,
          fontSize,
          fontWeight: 700,
          lineHeight: 0.95,
          color,
          whiteSpace: 'nowrap',
          filter: 'url(#chalk-text-texture)',
          textShadow: '0 4px 16px rgba(0,0,0,0.85)',
        }}
      >
        {text}
      </span>
    </div>
  );
};

export const thumbLineStyle = (
  fontSize: number,
  color: string,
  extra?: React.CSSProperties,
): React.CSSProperties => ({
  fontFamily: CHALK_FONTS.caveat,
  fontSize,
  fontWeight: 700,
  lineHeight: 0.92,
  color,
  whiteSpace: 'nowrap',
  filter: 'url(#chalk-text-texture)',
  textShadow: '0 6px 24px rgba(0, 0, 0, 0.82)',
  ...extra,
});
