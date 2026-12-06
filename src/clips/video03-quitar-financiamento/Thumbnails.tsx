import React, { useMemo } from 'react';
import { Chalkboard } from '../../components/Chalkboard';
import { roughGen, RoughPaths } from '../../components/ChalkPrimitives';
import { ChalkShark } from '../../components/ChalkShark';
import { CHALK_COLORS, CHALK_FONTS } from '../../components/chalkTheme';

const CLEAN = {
  white: CHALK_COLORS.white,
  yellow: '#FFE066',
  red: '#FF6B6B',
  green: '#8CE0B0',
  cream: CHALK_COLORS.cream,
};

/** Helper geométrico para desenhar um carro simplificado em giz */
const buildChalkCar = (
  cx: number,
  cy: number,
  scale: number,
  stroke: string,
  seed: number,
) => {
  const s = (x: number, y: number): [number, number] => [cx + x * scale, cy + y * scale];
  const body = roughGen.polygon(
    [
      s(-115, 22),
      s(-108, -16),
      s(-64, -22),
      s(-34, -56),
      s(42, -56),
      s(76, -20),
      s(118, -10),
      s(122, 22),
    ],
    { stroke, strokeWidth: 4.5, roughness: 1.6, seed },
  );
  const win1 = roughGen.polygon(
    [s(-52, -20), s(-28, -46), s(4, -46), s(4, -20)],
    { stroke, strokeWidth: 2.6, roughness: 1.3, seed: seed + 1 },
  );
  const win2 = roughGen.polygon(
    [s(14, -20), s(14, -46), s(38, -46), s(64, -20)],
    { stroke, strokeWidth: 2.6, roughness: 1.3, seed: seed + 2 },
  );
  const wheelL = roughGen.circle(cx - 64 * scale, cy + 26 * scale, 42 * scale, {
    stroke,
    strokeWidth: 4.4,
    fill: '#141D1A',
    fillStyle: 'solid',
    seed: seed + 3,
  });
  const wheelR = roughGen.circle(cx + 68 * scale, cy + 26 * scale, 42 * scale, {
    stroke,
    strokeWidth: 4.4,
    fill: '#141D1A',
    fillStyle: 'solid',
    seed: seed + 4,
  });
  return [
    ...roughGen.toPaths(body),
    ...roughGen.toPaths(win1),
    ...roughGen.toPaths(win2),
    ...roughGen.toPaths(wheelL),
    ...roughGen.toPaths(wheelR),
  ];
};

/**
 * Thumb01 (1280x720) — Quadro Negro Limpo + Tubarão Chocado
 * BG 01_lousa_preta_classica.jpg, tubarão 03_chocado.png à esquerda,
 * texto amarelo grande "5 ANOS → 1 ANO" + "R$ 1.151 → R$ 351" (R$ 1.151 riscado em vermelho)
 * + carro em giz com selo verde "-70%".
 */
export const Video03Thumb01: React.FC = () => {
  const geo = useMemo(() => {
    const car = buildChalkCar(618, 560, 1.15, CLEAN.white, 9701);
    const strikePrice = roughGen.line(398, 326, 672, 304, {
      stroke: CLEAN.red,
      strokeWidth: 8.5,
      roughness: 1.6,
      seed: 9710,
    });
    const strikePrice2 = roughGen.line(404, 340, 666, 290, {
      stroke: CLEAN.red,
      strokeWidth: 6,
      roughness: 1.5,
      seed: 9711,
    });
    const badgeCircle = roughGen.ellipse(915, 540, 210, 124, {
      stroke: CLEAN.green,
      strokeWidth: 6.5,
      roughness: 1.7,
      seed: 9712,
    });
    const underline = roughGen.line(400, 198, 1218, 190, {
      stroke: CLEAN.yellow,
      strokeWidth: 7,
      roughness: 1.6,
      seed: 9713,
    });
    return {
      car,
      strike: [...roughGen.toPaths(strikePrice), ...roughGen.toPaths(strikePrice2)],
      badge: roughGen.toPaths(badgeCircle),
      underline: roughGen.toPaths(underline),
    };
  }, []);

  return (
    <Chalkboard background="01_lousa_preta_classica.jpg" showFrame={false} showChalkDust padding="0px">
      <svg width={1280} height={720} viewBox="0 0 1280 720" style={{ position: 'absolute', inset: 0 }}>
        <RoughPaths paths={geo.car} progress={1} />
        <RoughPaths paths={geo.strike} progress={1} />
        <RoughPaths paths={geo.badge} progress={1} fillOpacity={0.22} />
        <RoughPaths paths={geo.underline} progress={1} />
      </svg>

      {/* Tubarão chocado à esquerda */}
      <ChalkShark pose="chocado" x={18} y={208} size={390} staticMode rotate={-2} />

      {/* Título gigante em amarelo: 5 ANOS → 1 ANO */}
      <div
        style={{
          position: 'absolute',
          left: 400,
          top: 58,
          fontFamily: CHALK_FONTS.caveat,
          fontSize: 126,
          fontWeight: 700,
          lineHeight: 0.95,
          color: CLEAN.yellow,
          whiteSpace: 'nowrap',
          filter: 'url(#chalk-text-texture)',
          textShadow: '0 6px 22px rgba(0,0,0,0.72)',
        }}
      >
        5 ANOS → 1 ANO
      </div>

      {/* Comparação de preço: R$ 1.151 (riscado) → R$ 351 */}
      <div
        style={{
          position: 'absolute',
          left: 402,
          top: 252,
          display: 'flex',
          alignItems: 'baseline',
          gap: 20,
          whiteSpace: 'nowrap',
          filter: 'url(#chalk-text-texture)',
        }}
      >
        <span
          style={{
            fontFamily: CHALK_FONTS.caveat,
            fontSize: 96,
            fontWeight: 700,
            color: CLEAN.cream,
            opacity: 0.88,
          }}
        >
          R$ 1.151
        </span>
        <span
          style={{
            fontFamily: CHALK_FONTS.caveat,
            fontSize: 94,
            fontWeight: 700,
            color: CLEAN.yellow,
          }}
        >
          →
        </span>
        <span
          style={{
            fontFamily: CHALK_FONTS.caveat,
            fontSize: 124,
            fontWeight: 700,
            color: CLEAN.green,
            textShadow: '0 6px 20px rgba(0,0,0,0.75)',
          }}
        >
          R$ 351
        </span>
      </div>

      {/* Selo verde -70% (canto inferior direito livre para duração do YouTube) */}
      <div
        style={{
          position: 'absolute',
          left: 816,
          top: 486,
          width: 200,
          textAlign: 'center',
          fontFamily: CHALK_FONTS.caveat,
          fontSize: 96,
          fontWeight: 700,
          lineHeight: 1,
          color: CLEAN.green,
          transform: 'rotate(-6deg)',
          filter: 'url(#chalk-text-texture)',
          textShadow: '0 4px 14px rgba(0,0,0,0.8)',
        }}
      >
        -70%
      </div>
    </Chalkboard>
  );
};

/**
 * Thumb02 (1280x720) — Alerta / Lei
 * BG 08_lousa_alerta_vermelho_sutil.jpg, tubarão 05_panico.png à esquerda,
 * texto branco/vermelho "O BANCO ESCONDE" + caixa amarela "ART. 52 CDC" + calendário rasgando em giz.
 */
export const Video03Thumb02: React.FC = () => {
  const geo = useMemo(() => {
    const lawBox = roughGen.rectangle(418, 415, 456, 134, {
      stroke: CLEAN.yellow,
      strokeWidth: 6.5,
      roughness: 1.7,
      seed: 9801,
    });
    // Calendário rasgando em giz à direita (mantendo canto inferior direito livre)
    const calLeft = roughGen.polygon(
      [
        [930, 345],
        [1045, 345],
        [1030, 412],
        [1055, 468],
        [1028, 535],
        [1042, 578],
        [930, 578],
      ],
      { stroke: CLEAN.white, strokeWidth: 4.5, roughness: 1.5, seed: 9802 },
    );
    const calRight = roughGen.polygon(
      [
        [1078, 358],
        [1198, 358],
        [1198, 588],
        [1076, 588],
        [1062, 542],
        [1088, 476],
        [1062, 420],
      ],
      { stroke: CLEAN.red, strokeWidth: 4.5, roughness: 1.6, seed: 9803 },
    );
    const tearZig = roughGen.linearPath(
      [
        [1060, 338],
        [1042, 412],
        [1072, 470],
        [1044, 538],
        [1062, 592],
      ],
      { stroke: CLEAN.yellow, strokeWidth: 5.5, roughness: 1.4, seed: 9804 },
    );
    const ring1 = roughGen.circle(968, 345, 16, { stroke: CLEAN.white, strokeWidth: 3.6, seed: 9805 });
    const ring2 = roughGen.circle(1156, 358, 16, { stroke: CLEAN.red, strokeWidth: 3.6, seed: 9806 });

    return {
      lawBox: roughGen.toPaths(lawBox),
      calendar: [
        ...roughGen.toPaths(calLeft),
        ...roughGen.toPaths(calRight),
        ...roughGen.toPaths(ring1),
        ...roughGen.toPaths(ring2),
      ],
      tear: roughGen.toPaths(tearZig),
    };
  }, []);

  return (
    <Chalkboard background="08_lousa_alerta_vermelho_sutil.jpg" showFrame={false} showChalkDust padding="0px">
      <svg width={1280} height={720} viewBox="0 0 1280 720" style={{ position: 'absolute', inset: 0 }}>
        <RoughPaths paths={geo.lawBox} progress={1} fillOpacity={0.22} />
        <RoughPaths paths={geo.calendar} progress={1} />
        <RoughPaths paths={geo.tear} progress={1} />
        <text
          x={984}
          y={482}
          textAnchor="middle"
          fill={CLEAN.white}
          fontFamily={CHALK_FONTS.caveat}
          fontSize={62}
          fontWeight={700}
        >
          60x
        </text>
        <text
          x={1138}
          y={496}
          textAnchor="middle"
          fill={CLEAN.red}
          fontFamily={CHALK_FONTS.caveat}
          fontSize={52}
          fontWeight={700}
        >
          RASGA!
        </text>
      </svg>

      {/* Tubarão em pânico à esquerda */}
      <ChalkShark pose="panico" x={18} y={204} size={390} staticMode rotate={-2} />

      {/* Texto principal branco + vermelho */}
      <div style={{ position: 'absolute', left: 416, top: 52 }}>
        <div
          style={{
            fontFamily: CHALK_FONTS.caveat,
            fontSize: 146,
            fontWeight: 700,
            lineHeight: 0.9,
            color: CLEAN.white,
            whiteSpace: 'nowrap',
            filter: 'url(#chalk-text-texture)',
            textShadow: '0 6px 22px rgba(0,0,0,0.8)',
          }}
        >
          O BANCO
        </div>
        <div
          style={{
            fontFamily: CHALK_FONTS.caveat,
            fontSize: 162,
            fontWeight: 700,
            lineHeight: 0.92,
            color: CLEAN.red,
            whiteSpace: 'nowrap',
            filter: 'url(#chalk-text-texture)',
            textShadow: '0 6px 24px rgba(0,0,0,0.82)',
          }}
        >
          ESCONDE!
        </div>
      </div>

      {/* Caixa amarela ART. 52 CDC */}
      <div
        style={{
          position: 'absolute',
          left: 422,
          top: 419,
          width: 448,
          height: 126,
          backgroundColor: 'rgba(54, 42, 10, 0.56)',
          borderRadius: 10,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontFamily: CHALK_FONTS.caveat,
          fontSize: 88,
          fontWeight: 700,
          color: CLEAN.yellow,
          filter: 'url(#chalk-text-texture)',
          textShadow: '0 4px 16px rgba(0,0,0,0.85)',
        }}
      >
        ART. 52 CDC
      </div>
    </Chalkboard>
  );
};

/**
 * Thumb03 (1280x720) — Resultado Chocante em Dinheiro
 * BG 09_lousa_positivo_verde_sutil.jpg, tubarão 19_olhos_dinheiro.png à esquerda,
 * texto verde "-R$ 22.434" gigante + "EM JUROS!" em amarelo + 2 carros riscando 1.
 */
export const Video03Thumb03: React.FC = () => {
  const geo = useMemo(() => {
    const carKeep = buildChalkCar(558, 566, 0.92, CLEAN.green, 9901);
    const carCross = buildChalkCar(885, 566, 0.92, CLEAN.cream, 9910);
    const crossA = roughGen.line(772, 502, 1002, 616, {
      stroke: CLEAN.red,
      strokeWidth: 9.5,
      roughness: 1.5,
      seed: 9920,
    });
    const crossB = roughGen.line(1002, 502, 772, 616, {
      stroke: CLEAN.red,
      strokeWidth: 9.5,
      roughness: 1.5,
      seed: 9921,
    });
    return {
      carKeep,
      carCross,
      cross: [...roughGen.toPaths(crossA), ...roughGen.toPaths(crossB)],
    };
  }, []);

  return (
    <Chalkboard background="09_lousa_positivo_verde_sutil.jpg" showFrame={false} showChalkDust padding="0px">
      <svg width={1280} height={720} viewBox="0 0 1280 720" style={{ position: 'absolute', inset: 0 }}>
        <RoughPaths paths={geo.carKeep} progress={1} />
        <g opacity={0.65}>
          <RoughPaths paths={geo.carCross} progress={1} />
        </g>
        <RoughPaths paths={geo.cross} progress={1} />
      </svg>

      {/* Tubarão olhos de dinheiro à esquerda */}
      <ChalkShark pose="olhos_dinheiro" x={16} y={208} size={392} staticMode rotate={-2} />

      {/* Número verde gigante -R$ 22.434 + EM JUROS! amarelo */}
      <div style={{ position: 'absolute', left: 416, top: 48 }}>
        <div
          style={{
            fontFamily: CHALK_FONTS.caveat,
            fontSize: 178,
            fontWeight: 700,
            lineHeight: 0.92,
            color: CLEAN.green,
            whiteSpace: 'nowrap',
            filter: 'url(#chalk-text-texture)',
            textShadow: '0 6px 24px rgba(0,0,0,0.8)',
          }}
        >
          -R$ 22.434
        </div>
        <div
          style={{
            fontFamily: CHALK_FONTS.caveat,
            fontSize: 132,
            fontWeight: 700,
            lineHeight: 0.95,
            color: CLEAN.yellow,
            marginTop: 8,
            whiteSpace: 'nowrap',
            filter: 'url(#chalk-text-texture)',
            textShadow: '0 6px 20px rgba(0,0,0,0.78)',
          }}
        >
          EM JUROS!
        </div>
      </div>

      {/* Rótulo sutil abaixo dos carros (canto inferior direito livre) */}
      <div
        style={{
          position: 'absolute',
          left: 694,
          top: 536,
          fontFamily: CHALK_FONTS.caveat,
          fontSize: 58,
          fontWeight: 700,
          color: CLEAN.yellow,
          filter: 'url(#chalk-text-texture)',
        }}
      >
        +
      </div>
    </Chalkboard>
  );
};
