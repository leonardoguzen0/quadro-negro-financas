import React from 'react';
import { AbsoluteFill } from 'remotion';
import { CHALK_COLORS } from './chalkTheme';

export interface ChalkboardProps {
  children: React.ReactNode;
  /** Exibe moldura discreta de madeira nas bordas da lousa */
  showFrame?: boolean;
  /** Exibe manchas sutis de apagador e poeira de giz no fundo */
  showChalkDust?: boolean;
  /** Padding interno seguro para o conteúdo da cena */
  padding?: number | string;
  /** Estilo adicional aplicado ao container de conteúdo */
  style?: React.CSSProperties;
}

/**
 * Fundo de quadro negro (#1A2421) com textura sutil de lousa, poeira de giz
 * e definições de filtros SVG (feTurbulence + feDisplacementMap) reutilizáveis
 * por textos (url(#chalk-text-texture)) e desenhos/gráficos (url(#chalk-texture)).
 */
export const Chalkboard: React.FC<ChalkboardProps> = ({
  children,
  showFrame = true,
  showChalkDust = true,
  padding = '64px 88px',
  style,
}) => {
  return (
    <AbsoluteFill
      style={{
        backgroundColor: CHALK_COLORS.board,
        backgroundImage: `radial-gradient(ellipse at 50% 42%, ${CHALK_COLORS.boardCenter} 0%, ${CHALK_COLORS.board} 58%, ${CHALK_COLORS.boardEdge} 100%)`,
        overflow: 'hidden',
        color: CHALK_COLORS.white,
      }}
    >
      {/* Filtros SVG globais de textura de giz + granulação da lousa */}
      <svg
        width="100%"
        height="100%"
        viewBox="0 0 1920 1080"
        preserveAspectRatio="none"
        style={{
          position: 'absolute',
          inset: 0,
          pointerEvents: 'none',
          zIndex: 0,
        }}
      >
        <defs>
          {/* Filtro principal de textura de giz para gráficos, setas e traços roughjs */}
          <filter
            id="chalk-texture"
            x="-12%"
            y="-12%"
            width="124%"
            height="124%"
            colorInterpolationFilters="sRGB"
          >
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.68"
              numOctaves="3"
              seed="7"
              result="chalkNoise"
            />
            <feDisplacementMap
              in="SourceGraphic"
              in2="chalkNoise"
              scale="2.6"
              xChannelSelector="R"
              yChannelSelector="G"
              result="displaced"
            />
            <feComponentTransfer in="chalkNoise" result="grainMask">
              <feFuncA type="table" tableValues="0.72 0.88 1 1" />
            </feComponentTransfer>
            <feComposite in="displaced" in2="grainMask" operator="in" />
          </filter>

          {/* Filtro mais suave para preservar nitidez de textos manuscritos */}
          <filter
            id="chalk-text-texture"
            x="-8%"
            y="-8%"
            width="116%"
            height="116%"
            colorInterpolationFilters="sRGB"
          >
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.85"
              numOctaves="2"
              seed="13"
              result="textNoise"
            />
            <feDisplacementMap
              in="SourceGraphic"
              in2="textNoise"
              scale="1.5"
              xChannelSelector="R"
              yChannelSelector="G"
            />
          </filter>

          {/* Granulação mineral da superfície da ardósia */}
          <filter id="slate-grain" x="0%" y="0%" width="100%" height="100%">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.55"
              numOctaves="4"
              seed="3"
              result="slate"
            />
            <feColorMatrix
              type="matrix"
              values="
                0 0 0 0 0.85
                0 0 0 0 0.90
                0 0 0 0 0.88
                0 0 0 0.055 0"
            />
          </filter>

          {/* Névoa de apagador de giz */}
          <radialGradient id="eraser-smudge-1" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#F4F3EE" stopOpacity="0.065" />
            <stop offset="60%" stopColor="#F4F3EE" stopOpacity="0.025" />
            <stop offset="100%" stopColor="#F4F3EE" stopOpacity="0" />
          </radialGradient>

          <radialGradient id="eraser-smudge-2" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#D7E3DC" stopOpacity="0.05" />
            <stop offset="100%" stopColor="#D7E3DC" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Textura de ardósia em toda a lousa */}
        <rect width="1920" height="1080" filter="url(#slate-grain)" />

        {/* Manchas suaves de giz apagado */}
        {showChalkDust && (
          <g opacity="0.9">
            <ellipse
              cx="420"
              cy="280"
              rx="420"
              ry="190"
              fill="url(#eraser-smudge-1)"
              transform="rotate(-11 420 280)"
            />
            <ellipse
              cx="1480"
              cy="760"
              rx="510"
              ry="240"
              fill="url(#eraser-smudge-2)"
              transform="rotate(9 1480 760)"
            />
            <ellipse
              cx="1120"
              cy="260"
              rx="360"
              ry="140"
              fill="url(#eraser-smudge-1)"
              transform="rotate(5 1120 260)"
            />
            {/* Linhas muito sutis de apagador */}
            <path
              d="M 160 920 Q 560 890 980 930 T 1740 905"
              stroke="#F4F3EE"
              strokeOpacity="0.03"
              strokeWidth="42"
              fill="none"
              strokeLinecap="round"
            />
          </g>
        )}
      </svg>

      {/* Moldura sutil de lousa escolar */}
      {showFrame && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            border: `16px solid ${CHALK_COLORS.boardFrame}`,
            boxShadow: `inset 0 0 0 3px ${CHALK_COLORS.boardFrameHighlight}, inset 0 0 42px rgba(0, 0, 0, 0.55)`,
            pointerEvents: 'none',
            zIndex: 20,
          }}
        />
      )}

      {/* Camada de conteúdo da cena */}
      <div
        style={{
          position: 'relative',
          zIndex: 10,
          width: '100%',
          height: '100%',
          padding,
          boxSizing: 'border-box',
          ...style,
        }}
      >
        {children}
      </div>
    </AbsoluteFill>
  );
};
