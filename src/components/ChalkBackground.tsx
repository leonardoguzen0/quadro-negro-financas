import React from 'react';
import { AbsoluteFill, Easing, Img, interpolate, staticFile, useCurrentFrame } from 'remotion';
import { CHALK_COLORS } from './chalkTheme';

export const CHALKBOARD_BACKGROUNDS = {
  classica: '01_lousa_preta_classica.jpg',
  verde_escolar: '02_lousa_verde_escolar.jpg',
  ardosia_carvao: '03_ardosia_carvao_texturizada.jpg',
  grade_quadriculada: '04_lousa_grade_quadriculada.jpg',
  moldura_madeira: '05_lousa_moldura_madeira.jpg',
  bordas_financas: '06_lousa_bordas_financas.jpg',
  azul_marinho: '07_lousa_azul_marinho.jpg',
  alerta_vermelho: '08_lousa_alerta_vermelho_sutil.jpg',
  positivo_verde: '09_lousa_positivo_verde_sutil.jpg',
  grade_pontilhada: '10_lousa_grade_pontilhada.jpg',
} as const;

export type ChalkboardBackgroundKey = keyof typeof CHALKBOARD_BACKGROUNDS;

export type ChalkBackgroundSource =
  | ChalkboardBackgroundKey
  | (typeof CHALKBOARD_BACKGROUNDS)[ChalkboardBackgroundKey];

const FILENAME_TO_FILE = new Set<string>(Object.values(CHALKBOARD_BACKGROUNDS));

export const resolveBackgroundFile = (source: ChalkBackgroundSource): string => {
  if (FILENAME_TO_FILE.has(source)) {
    return source;
  }
  return CHALKBOARD_BACKGROUNDS[source as ChalkboardBackgroundKey] ?? CHALKBOARD_BACKGROUNDS.classica;
};

export interface ChalkBackgroundProps {
  /** Background inicial (chave semântica ou nome exato do .jpg em public/backgrounds/) */
  background: ChalkBackgroundSource;
  /** Background secundário opcional para corte/transição no meio da cena */
  switchTo?: ChalkBackgroundSource;
  /** Frame em que ocorre a transição para `switchTo` */
  switchAt?: number;
  /** Duração da transição suave em frames (0 = corte seco, padrão = 10 frames) */
  transitionFrames?: number;
  /** Escurecimento radial sutil para legibilidade do giz (0 a 0.5) */
  overlayOpacity?: number;
}

/**
 * Carrega os 10 backgrounds Full HD reais em public/backgrounds/ com suporte
 * a transição limpa (crossfade ou corte direto) no meio de uma cena.
 * Todos os Hooks ficam no topo absoluto do componente.
 */
export const ChalkBackground: React.FC<ChalkBackgroundProps> = ({
  background,
  switchTo,
  switchAt = 0,
  transitionFrames = 10,
  overlayOpacity = 0.14,
}) => {
  const frame = useCurrentFrame();

  const primaryFile = resolveBackgroundFile(background);
  const secondaryFile = switchTo ? resolveBackgroundFile(switchTo) : null;

  const secondaryOpacity = secondaryFile
    ? transitionFrames <= 0
      ? frame >= switchAt
        ? 1
        : 0
      : interpolate(
          frame,
          [switchAt, switchAt + Math.max(1, transitionFrames)],
          [0, 1],
          {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
            easing: Easing.out(Easing.cubic),
          },
        )
    : 0;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: CHALK_COLORS.board,
        pointerEvents: 'none',
        zIndex: 0,
      }}
    >
      <Img
        src={staticFile(`backgrounds/${primaryFile}`)}
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          objectFit: 'cover',
        }}
      />

      {secondaryFile && secondaryOpacity > 0 && (
        <Img
          src={staticFile(`backgrounds/${secondaryFile}`)}
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            opacity: secondaryOpacity,
          }}
        />
      )}

      {overlayOpacity > 0 && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: `radial-gradient(ellipse at 50% 45%, rgba(16, 22, 20, ${overlayOpacity * 0.6}) 0%, rgba(10, 14, 13, ${overlayOpacity * 1.4}) 100%)`,
          }}
        />
      )}
    </AbsoluteFill>
  );
};
