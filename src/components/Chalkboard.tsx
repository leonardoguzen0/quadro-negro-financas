import React from 'react';
import { AbsoluteFill, Img, staticFile } from 'remotion';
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

/**
 * Escolhe automaticamente o background mais adequado ao contexto/tema da cena.
 * Padrão quando nenhum contexto específico casa: 'classica' (01_lousa_preta_classica.jpg).
 */
export const resolveChalkboardBackground = (
  context?: string,
): ChalkboardBackgroundKey => {
  if (!context) {
    return 'classica';
  }

  const norm = context
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');

  // 1) Gráficos, contas, juros compostos, estatísticas -> grade quadriculada (04)
  if (
    /(grafico|curva|simulacao|conta|juros compostos|ponto de virada|estilo de vida|97%|precos|criando dinheiro)/.test(
      norm,
    )
  ) {
    return 'grade_quadriculada';
  }

  // 2) Perdas, inflação, alerta, fraude, sangramento, dívida, tédio -> alerta vermelho sutil (08)
  if (
    /(inflacao|derret|perda|alerta|armadilha|fraude|golpe|desastre|sangramento|divida|tedio|fim do padrao|coroa|mito|encolhe|desigualdade|de onde vem os juros)/.test(
      norm,
    )
  ) {
    return 'alerta_vermelho';
  }

  // 3) Ativos, ganhos, imóveis, empresas, baldes, multiplicação, saída -> positivo verde sutil (09)
  if (
    /(ativos|ganh|imoveis|empresas|negocios|baldes|multiplicacao|saida|use a maquina|surfar|piloto automatico|positivo|dividendos|bilhete|playbook|fim da fila)/.test(
      norm,
    )
  ) {
    return 'positivo_verde';
  }

  // 4) Fluxogramas, mapas, etapas, estratégia, ciclos, linha do tempo -> grade pontilhada (10)
  if (
    /(fluxo|mapa|passo|estrategia|ciclo|cantillon|linha do tempo|comprar|emprestar|origem|promessas|recibo|ancora|cofre)/.test(
      norm,
    )
  ) {
    return 'grade_pontilhada';
  }

  // 5) Geografia, oceano, ilhas, dólar/proteção global -> azul marinho (07)
  if (/(ilha|yap|mar|oceano|global|dolar|escassez|mundo)/.test(norm)) {
    return 'azul_marinho';
  }

  // 6) Contexto histórico clássico -> ardósia carvão (03)
  if (/(seculo|londres|historia|escambo|ouro|papel-moeda)/.test(norm)) {
    return 'ardosia_carvao';
  }

  return 'classica';
};

export interface ChalkboardProps {
  children: React.ReactNode;
  /**
   * Background Full HD de public/backgrounds/.
   * Use 'auto' (padrão) para escolher automaticamente com base em `context`
   * (ou 'classica' quando `context` não for informado).
   */
  background?: ChalkboardBackgroundKey | 'auto';
  /** Texto/título da cena usado na seleção automática de background */
  context?: string;
  /** Exibe moldura discreta nas bordas (desativada automaticamente em backgrounds que já têm moldura) */
  showFrame?: boolean;
  /** Exibe manchas sutis de apagador/poeira adicionais */
  showChalkDust?: boolean;
  /** Escurecimento sutil sobre a imagem de fundo para máxima legibilidade do giz (0 a 0.5) */
  overlayOpacity?: number;
  /** Padding interno seguro para o conteúdo da cena */
  padding?: number | string;
  /** Estilo adicional aplicado ao container de conteúdo */
  style?: React.CSSProperties;
}

/**
 * Fundo de quadro negro com 10 backgrounds Full HD reais em public/backgrounds/,
 * seleção automática por contexto de cena e definições globais de filtros SVG
 * de textura de giz (feTurbulence + feDisplacementMap).
 */
export const Chalkboard: React.FC<ChalkboardProps> = ({
  children,
  background = 'auto',
  context,
  showFrame = true,
  showChalkDust = false,
  overlayOpacity = 0.14,
  padding = '64px 88px',
  style,
}) => {
  const resolvedKey: ChalkboardBackgroundKey =
    background === 'auto' ? resolveChalkboardBackground(context) : background;
  const bgFile = CHALKBOARD_BACKGROUNDS[resolvedKey];
  const hasBuiltInFrame =
    resolvedKey === 'moldura_madeira' || resolvedKey === 'bordas_financas';

  return (
    <AbsoluteFill
      style={{
        backgroundColor: CHALK_COLORS.board,
        overflow: 'hidden',
        color: CHALK_COLORS.white,
      }}
    >
      {/* Background real Full HD da lousa */}
      <Img
        src={staticFile(`backgrounds/${bgFile}`)}
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          zIndex: 0,
        }}
      />

      {/* Overlay sutil para garantir alto contraste do giz em todos os backgrounds */}
      {overlayOpacity > 0 && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: `radial-gradient(ellipse at 50% 45%, rgba(16, 22, 20, ${overlayOpacity * 0.6}) 0%, rgba(10, 14, 13, ${overlayOpacity * 1.4}) 100%)`,
            pointerEvents: 'none',
            zIndex: 1,
          }}
        />
      )}

      {/* Filtros SVG globais de textura de giz */}
      <svg
        width="100%"
        height="100%"
        viewBox="0 0 1920 1080"
        preserveAspectRatio="none"
        style={{
          position: 'absolute',
          inset: 0,
          pointerEvents: 'none',
          zIndex: 2,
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

          {/* Névoa opcional de apagador de giz */}
          <radialGradient id="eraser-smudge-1" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#F4F3EE" stopOpacity="0.045" />
            <stop offset="60%" stopColor="#F4F3EE" stopOpacity="0.015" />
            <stop offset="100%" stopColor="#F4F3EE" stopOpacity="0" />
          </radialGradient>
        </defs>

        {showChalkDust && (
          <g opacity="0.75">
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
              rx="480"
              ry="220"
              fill="url(#eraser-smudge-1)"
              transform="rotate(9 1480 760)"
            />
          </g>
        )}
      </svg>

      {/* Moldura discreta opcional (omitida quando o JPG já traz moldura própria) */}
      {showFrame && !hasBuiltInFrame && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            border: `14px solid ${CHALK_COLORS.boardFrame}`,
            boxShadow: `inset 0 0 0 2px ${CHALK_COLORS.boardFrameHighlight}, inset 0 0 38px rgba(0, 0, 0, 0.55)`,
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
