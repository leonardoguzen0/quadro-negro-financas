import React, { useMemo } from 'react';
import { AbsoluteFill } from 'remotion';
import { Chalkboard } from '../../components/Chalkboard';
import { roughGen, RoughPaths } from '../../components/ChalkPrimitives';
import { CHALK_FONTS } from '../../components/chalkTheme';

const CTR_COLORS = {
  yellow: '#FFE64D',
  neonGreen: '#39FF9E',
  red: '#FF5C5C',
  white: '#FFFFFF',
  muted: '#C8D4CE',
};

const ThumbBackdrop: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <Chalkboard showFrame={false} showChalkDust padding="0px">
    <AbsoluteFill
      style={{
        background:
          'radial-gradient(ellipse at 50% 45%, rgba(34,48,43,0.18) 0%, rgba(13,20,18,0.68) 100%)',
        padding: '44px 56px',
        boxSizing: 'border-box',
      }}
    >
      {children}
    </AbsoluteFill>
  </Chalkboard>
);

/**
 * Thumb01 (1280x720) — Ângulo: Curiosidade / Contraste
 * "GUARDAR vs O JOGO REAL" (cofrinho rachado em vermelho vs curva verde neon)
 */
export const Thumb01: React.FC = () => {
  const geo = useMemo(() => {
    const divider = roughGen.line(635, 36, 615, 684, {
      stroke: CTR_COLORS.yellow,
      strokeWidth: 7,
      roughness: 1.9,
      seed: 9101,
    });
    // Cofrinho rachado à esquerda
    const pigBody = roughGen.ellipse(295, 455, 250, 175, {
      stroke: CTR_COLORS.red,
      strokeWidth: 6.5,
      fill: CTR_COLORS.red,
      fillStyle: 'hachure',
      hachureGap: 14,
      roughness: 1.8,
      seed: 9102,
    });
    const pigSnout = roughGen.ellipse(162, 460, 48, 64, {
      stroke: CTR_COLORS.red,
      strokeWidth: 5.5,
      seed: 9103,
    });
    const pigCrack = roughGen.linearPath(
      [
        [300, 366],
        [282, 422],
        [324, 460],
        [292, 535],
      ],
      { stroke: CTR_COLORS.yellow, strokeWidth: 7, seed: 9104 },
    );

    // Curva exponencial verde neon subindo à direita (canto inferior direito livre)
    const upCurve = roughGen.curve(
      [
        [710, 560],
        [835, 520],
        [975, 410],
        [1145, 215],
      ],
      { stroke: CTR_COLORS.neonGreen, strokeWidth: 10, roughness: 1.5, seed: 9105 },
    );
    const arrowHead = roughGen.linearPath(
      [
        [1092, 224],
        [1148, 212],
        [1138, 270],
      ],
      { stroke: CTR_COLORS.neonGreen, strokeWidth: 9, seed: 9106 },
    );

    return {
      divider: roughGen.toPaths(divider),
      pig: [...roughGen.toPaths(pigBody), ...roughGen.toPaths(pigSnout), ...roughGen.toPaths(pigCrack)],
      up: [...roughGen.toPaths(upCurve), ...roughGen.toPaths(arrowHead)],
    };
  }, []);

  return (
    <ThumbBackdrop>
      <svg
        width={1280}
        height={720}
        viewBox="0 0 1280 720"
        style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}
      >
        <RoughPaths paths={geo.divider} progress={1} />
        <RoughPaths paths={geo.pig} progress={1} />
        <RoughPaths paths={geo.up} progress={1} />
      </svg>

      {/* Lado Esquerdo: GUARDAR = -88% */}
      <div style={{ position: 'absolute', left: 54, top: 44, width: 540 }}>
        <div
          style={{
            fontFamily: CHALK_FONTS.caveat,
            fontSize: 126,
            fontWeight: 700,
            lineHeight: 0.92,
            color: CTR_COLORS.red,
            filter: 'url(#chalk-text-texture)',
            textShadow: '0 6px 24px rgba(0,0,0,0.8)',
          }}
        >
          GUARDAR
        </div>
        <div
          style={{
            fontFamily: CHALK_FONTS.caveat,
            fontSize: 104,
            fontWeight: 700,
            lineHeight: 0.95,
            color: CTR_COLORS.white,
            marginTop: 4,
            filter: 'url(#chalk-text-texture)',
            textShadow: '0 6px 22px rgba(0,0,0,0.8)',
          }}
        >
          -88% VALOR
        </div>
      </div>

      {/* Lado Direito: O JOGO REAL */}
      <div style={{ position: 'absolute', left: 682, top: 44, width: 550 }}>
        <div
          style={{
            fontFamily: CHALK_FONTS.caveat,
            fontSize: 126,
            fontWeight: 700,
            lineHeight: 0.92,
            color: CTR_COLORS.neonGreen,
            filter: 'url(#chalk-text-texture)',
            textShadow: '0 6px 24px rgba(0,0,0,0.8)',
          }}
        >
          O JOGO
        </div>
        <div
          style={{
            fontFamily: CHALK_FONTS.caveat,
            fontSize: 122,
            fontWeight: 700,
            lineHeight: 0.92,
            color: CTR_COLORS.yellow,
            filter: 'url(#chalk-text-texture)',
            textShadow: '0 6px 24px rgba(0,0,0,0.8)',
          }}
        >
          REAL
        </div>
      </div>
    </ThumbBackdrop>
  );
};

/**
 * Thumb02 (1280x720) — Ângulo: Número / Resultado Chocante
 * "R$ 100 -> R$ 12" gigante + gráfico despencando em vermelho + destaque "97% DIGITAL"
 */
export const Thumb02: React.FC = () => {
  const geo = useMemo(() => {
    const axisY = roughGen.line(685, 110, 685, 560, { stroke: CTR_COLORS.white, strokeWidth: 5, seed: 9201 });
    const axisX = roughGen.line(685, 560, 1215, 560, { stroke: CTR_COLORS.white, strokeWidth: 5, seed: 9202 });
    const crashCurve = roughGen.curve(
      [
        [705, 155],
        [835, 225],
        [980, 380],
        [1165, 520],
      ],
      { stroke: CTR_COLORS.red, strokeWidth: 11, roughness: 1.7, seed: 9203 },
    );
    const arrowDown = roughGen.linearPath(
      [
        [1112, 522],
        [1172, 526],
        [1156, 468],
      ],
      { stroke: CTR_COLORS.red, strokeWidth: 9, seed: 9204 },
    );
    const underline = roughGen.line(55, 515, 575, 505, {
      stroke: CTR_COLORS.yellow,
      strokeWidth: 9,
      roughness: 1.8,
      seed: 9205,
    });
    const pill = roughGen.rectangle(60, 555, 420, 96, {
      stroke: CTR_COLORS.neonGreen,
      strokeWidth: 5,
      fill: CTR_COLORS.neonGreen,
      fillStyle: 'hachure',
      hachureGap: 14,
      seed: 9206,
    });
    return {
      chart: [
        ...roughGen.toPaths(axisY),
        ...roughGen.toPaths(axisX),
        ...roughGen.toPaths(crashCurve),
        ...roughGen.toPaths(arrowDown),
      ],
      accents: [...roughGen.toPaths(underline), ...roughGen.toPaths(pill)],
    };
  }, []);

  return (
    <ThumbBackdrop>
      <svg
        width={1280}
        height={720}
        viewBox="0 0 1280 720"
        style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}
      >
        <RoughPaths paths={geo.chart} progress={1} />
        <RoughPaths paths={geo.accents} progress={1} />
      </svg>

      {/* Números gigantes à esquerda */}
      <div style={{ position: 'absolute', left: 56, top: 44, width: 610 }}>
        <div
          style={{
            fontFamily: CHALK_FONTS.caveat,
            fontSize: 152,
            fontWeight: 700,
            lineHeight: 0.9,
            color: CTR_COLORS.white,
            filter: 'url(#chalk-text-texture)',
            textShadow: '0 6px 26px rgba(0,0,0,0.85)',
          }}
        >
          R$ 100
        </div>
        <div
          style={{
            fontFamily: CHALK_FONTS.caveat,
            fontSize: 168,
            fontWeight: 700,
            lineHeight: 0.92,
            color: CTR_COLORS.yellow,
            filter: 'url(#chalk-text-texture)',
            textShadow: '0 6px 28px rgba(0,0,0,0.85)',
          }}
        >
          ➔ R$ 12
        </div>
        <div
          style={{
            fontFamily: CHALK_FONTS.caveat,
            fontSize: 112,
            fontWeight: 700,
            lineHeight: 1,
            color: CTR_COLORS.red,
            marginTop: 6,
            filter: 'url(#chalk-text-texture)',
            textShadow: '0 6px 24px rgba(0,0,0,0.85)',
          }}
        >
          DERRETEU -88%
        </div>
      </div>

      {/* Badge 97% embaixo à esquerda (mantendo canto inferior direito livre) */}
      <div
        style={{
          position: 'absolute',
          left: 88,
          top: 572,
          fontFamily: CHALK_FONTS.caveat,
          fontSize: 64,
          fontWeight: 700,
          color: CTR_COLORS.neonGreen,
          filter: 'url(#chalk-text-texture)',
        }}
      >
        97% É DO NADA!
      </div>
    </ThumbBackdrop>
  );
};

/**
 * Thumb03 (1280x720) — Ângulo: Alerta / Urgência
 * "PARE DE GUARDAR!" gigante + nota de R$ 100 riscada com X vermelho + selo "ARMADILHA!"
 */
export const Thumb03: React.FC = () => {
  const geo = useMemo(() => {
    const bill = roughGen.rectangle(710, 145, 495, 295, {
      stroke: CTR_COLORS.white,
      strokeWidth: 6,
      fill: CTR_COLORS.white,
      fillStyle: 'hachure',
      hachureGap: 18,
      fillWeight: 0.9,
      seed: 9301,
    });
    const x1 = roughGen.line(685, 115, 1225, 465, { stroke: CTR_COLORS.red, strokeWidth: 16, roughness: 1.9, seed: 9302 });
    const x2 = roughGen.line(1225, 115, 685, 465, { stroke: CTR_COLORS.red, strokeWidth: 16, roughness: 1.9, seed: 9303 });

    const alertBox = roughGen.rectangle(66, 510, 520, 118, {
      stroke: CTR_COLORS.red,
      strokeWidth: 6.5,
      fill: CTR_COLORS.red,
      fillStyle: 'hachure',
      hachureGap: 14,
      seed: 9304,
    });
    return {
      bill: roughGen.toPaths(bill),
      cross: [...roughGen.toPaths(x1), ...roughGen.toPaths(x2)],
      alertBox: roughGen.toPaths(alertBox),
    };
  }, []);

  return (
    <ThumbBackdrop>
      <svg
        width={1280}
        height={720}
        viewBox="0 0 1280 720"
        style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}
      >
        <RoughPaths paths={geo.bill} progress={1} />
        <text
          x={958}
          y={322}
          textAnchor="middle"
          fill={CTR_COLORS.yellow}
          fontFamily={CHALK_FONTS.caveat}
          fontSize={132}
          fontWeight={700}
          style={{ filter: 'url(#chalk-text-texture)' }}
        >
          R$ 100
        </text>
        <RoughPaths paths={geo.cross} progress={1} />
        <RoughPaths paths={geo.alertBox} progress={1} />
      </svg>

      {/* Texto gigante de alerta à esquerda */}
      <div style={{ position: 'absolute', left: 58, top: 52, width: 630 }}>
        <div
          style={{
            fontFamily: CHALK_FONTS.caveat,
            fontSize: 168,
            fontWeight: 700,
            lineHeight: 0.88,
            color: CTR_COLORS.yellow,
            filter: 'url(#chalk-text-texture)',
            textShadow: '0 6px 26px rgba(0,0,0,0.85)',
          }}
        >
          PARE DE
        </div>
        <div
          style={{
            fontFamily: CHALK_FONTS.caveat,
            fontSize: 164,
            fontWeight: 700,
            lineHeight: 0.9,
            color: CTR_COLORS.white,
            filter: 'url(#chalk-text-texture)',
            textShadow: '0 6px 26px rgba(0,0,0,0.85)',
          }}
        >
          GUARDAR!
        </div>
      </div>

      {/* Carimbo de alerta embaixo à esquerda (canto inferior direito livre) */}
      <div
        style={{
          position: 'absolute',
          left: 102,
          top: 526,
          fontFamily: CHALK_FONTS.caveat,
          fontSize: 82,
          fontWeight: 700,
          color: CTR_COLORS.white,
          letterSpacing: '0.04em',
          filter: 'url(#chalk-text-texture)',
          textShadow: '0 4px 16px rgba(0,0,0,0.85)',
        }}
      >
        ARMADILHA!
      </div>
    </ThumbBackdrop>
  );
};
