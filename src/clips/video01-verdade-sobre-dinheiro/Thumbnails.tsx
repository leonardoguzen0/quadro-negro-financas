import React, { useMemo } from 'react';
import { Chalkboard } from '../../components/Chalkboard';
import { roughGen, RoughPaths } from '../../components/ChalkPrimitives';
import { ChalkShark } from '../../components/ChalkShark';
import { CHALK_COLORS, CHALK_FONTS } from '../../components/chalkTheme';

const CLEAN_CHALK = {
  white: CHALK_COLORS.white,
  yellow: '#FFE066',
  red: '#FF6B6B',
  cream: CHALK_COLORS.cream,
};

/**
 * Thumb01 (1280x720) — Padrão Quadro Negro Limpo + ChalkShark
 * 03_chocado + "PARE DE GUARDAR" + "-88%" + cofrinho quebrando em giz
 */
export const Thumb01: React.FC = () => {
  const geo = useMemo(() => {
    // Cofrinho em giz branco rachando (posicionado à direita sem encostar no texto)
    const body = roughGen.ellipse(1065, 255, 235, 165, {
      stroke: CLEAN_CHALK.white,
      strokeWidth: 5.5,
      roughness: 1.8,
      seed: 9101,
    });
    const snout = roughGen.ellipse(942, 260, 44, 58, {
      stroke: CLEAN_CHALK.white,
      strokeWidth: 4.8,
      seed: 9102,
    });
    const ear = roughGen.polygon(
      [
        [982, 180],
        [1005, 136],
        [1032, 175],
      ],
      { stroke: CLEAN_CHALK.white, strokeWidth: 4.5, seed: 9103 },
    );
    const leg1 = roughGen.rectangle(992, 330, 32, 44, { stroke: CLEAN_CHALK.white, strokeWidth: 4.2, seed: 9104 });
    const leg2 = roughGen.rectangle(1105, 330, 32, 44, { stroke: CLEAN_CHALK.white, strokeWidth: 4.2, seed: 9105 });
    const crackMain = roughGen.linearPath(
      [
        [1070, 172],
        [1052, 222],
        [1088, 258],
        [1060, 305],
        [1080, 338],
      ],
      { stroke: CLEAN_CHALK.red, strokeWidth: 7.5, roughness: 1.6, seed: 9106 },
    );
    const crackSide = roughGen.linearPath(
      [
        [1088, 258],
        [1128, 240],
        [1152, 268],
      ],
      { stroke: CLEAN_CHALK.red, strokeWidth: 5.5, seed: 9107 },
    );
    const shard1 = roughGen.polygon(
      [
        [1036, 378],
        [1062, 370],
        [1052, 396],
      ],
      { stroke: CLEAN_CHALK.cream, strokeWidth: 3.2, seed: 9108 },
    );
    const shard2 = roughGen.polygon(
      [
        [1092, 384],
        [1116, 376],
        [1108, 402],
      ],
      { stroke: CLEAN_CHALK.cream, strokeWidth: 3.2, seed: 9109 },
    );
    const underline = roughGen.line(400, 412, 865, 404, {
      stroke: CLEAN_CHALK.yellow,
      strokeWidth: 7,
      roughness: 1.7,
      seed: 9110,
    });

    return {
      pig: [
        ...roughGen.toPaths(body),
        ...roughGen.toPaths(snout),
        ...roughGen.toPaths(ear),
        ...roughGen.toPaths(leg1),
        ...roughGen.toPaths(leg2),
        ...roughGen.toPaths(shard1),
        ...roughGen.toPaths(shard2),
      ],
      cracks: [...roughGen.toPaths(crackMain), ...roughGen.toPaths(crackSide)],
      underline: roughGen.toPaths(underline),
    };
  }, []);

  return (
    <Chalkboard showFrame={false} showChalkDust padding="0px">
      <svg width={1280} height={720} viewBox="0 0 1280 720" style={{ position: 'absolute', inset: 0 }}>
        <RoughPaths paths={geo.pig} progress={1} />
        <RoughPaths paths={geo.cracks} progress={1} />
        <RoughPaths paths={geo.underline} progress={1} />
      </svg>

      {/* Mascote tubarão chocado à esquerda */}
      <ChalkShark pose="chocado" x={30} y={248} size={355} staticMode rotate={-3} />

      {/* Texto principal limpo e gigante, sem encostar no cofrinho */}
      <div style={{ position: 'absolute', left: 396, top: 82 }}>
        <div
          style={{
            fontFamily: CHALK_FONTS.caveat,
            fontSize: 122,
            fontWeight: 700,
            lineHeight: 0.92,
            color: CLEAN_CHALK.white,
            whiteSpace: 'nowrap',
            filter: 'url(#chalk-text-texture)',
          }}
        >
          PARE DE
        </div>
        <div
          style={{
            fontFamily: CHALK_FONTS.caveat,
            fontSize: 132,
            fontWeight: 700,
            lineHeight: 0.92,
            color: CLEAN_CHALK.yellow,
            whiteSpace: 'nowrap',
            filter: 'url(#chalk-text-texture)',
          }}
        >
          GUARDAR
        </div>
      </div>

      {/* Número de impacto -88% (mantendo canto inferior direito livre) */}
      <div
        style={{
          position: 'absolute',
          left: 445,
          top: 448,
          fontFamily: CHALK_FONTS.caveat,
          fontSize: 188,
          fontWeight: 700,
          lineHeight: 0.95,
          color: CLEAN_CHALK.red,
          whiteSpace: 'nowrap',
          filter: 'url(#chalk-text-texture)',
        }}
      >
        -88%
      </div>
    </Chalkboard>
  );
};

/**
 * Thumb02 (1280x720) — Padrão Quadro Negro Limpo + ChalkShark
 * 04_apontando (flipX apontando para a direita) + "97%" + "DO NADA!"
 */
export const Thumb02: React.FC = () => {
  const geo = useMemo(() => {
    const circle = roughGen.ellipse(860, 260, 470, 290, {
      stroke: CLEAN_CHALK.yellow,
      strokeWidth: 6.5,
      roughness: 2,
      seed: 9201,
    });
    const underline = roughGen.line(625, 588, 1085, 578, {
      stroke: CLEAN_CHALK.red,
      strokeWidth: 8,
      roughness: 1.8,
      seed: 9202,
    });
    return {
      circle: roughGen.toPaths(circle),
      underline: roughGen.toPaths(underline),
    };
  }, []);

  return (
    <Chalkboard showFrame={false} showChalkDust padding="0px">
      <svg width={1280} height={720} viewBox="0 0 1280 720" style={{ position: 'absolute', inset: 0 }}>
        <RoughPaths paths={geo.circle} progress={1} />
        <RoughPaths paths={geo.underline} progress={1} />
      </svg>

      {/* Mascote apontando da esquerda para o número gigante à direita */}
      <ChalkShark pose="apontando" x={44} y={208} size={470} flipX staticMode />

      {/* Número e frase curtíssima de alto impacto */}
      <div style={{ position: 'absolute', left: 575, top: 82, width: 580, textAlign: 'center' }}>
        <div
          style={{
            fontFamily: CHALK_FONTS.caveat,
            fontSize: 278,
            fontWeight: 700,
            lineHeight: 0.88,
            color: CLEAN_CHALK.yellow,
            filter: 'url(#chalk-text-texture)',
          }}
        >
          97%
        </div>
        <div
          style={{
            fontFamily: CHALK_FONTS.caveat,
            fontSize: 138,
            fontWeight: 700,
            lineHeight: 0.95,
            color: CLEAN_CHALK.white,
            marginTop: 58,
            filter: 'url(#chalk-text-texture)',
          }}
        >
          DO NADA!
        </div>
      </div>
    </Chalkboard>
  );
};

/**
 * Thumb03 (1280x720) — Padrão Quadro Negro Limpo + ChalkShark
 * 05_panico + "R$ 100 → R$ 12" em linha única + nota apagando em giz
 */
export const Thumb03: React.FC = () => {
  const geo = useMemo(() => {
    // Nota de R$ 100 em giz apagando/encolhendo embaixo (canto inferior direito livre)
    const fullOutline = roughGen.rectangle(425, 455, 585, 138, {
      stroke: CHALK_COLORS.muted,
      strokeWidth: 3.4,
      roughness: 1.5,
      seed: 9301,
    });
    const remainingSlice = roughGen.rectangle(425, 455, 88, 138, {
      stroke: CLEAN_CHALK.red,
      strokeWidth: 5.5,
      fill: CLEAN_CHALK.red,
      fillStyle: 'hachure',
      hachureGap: 11,
      seed: 9302,
    });
    const arrow = roughGen.curve(
      [
        [765, 206],
        [812, 196],
        [858, 206],
      ],
      { stroke: CLEAN_CHALK.red, strokeWidth: 9.5, roughness: 1.5, seed: 9303 },
    );
    const arrowHead = roughGen.linearPath(
      [
        [830, 180],
        [862, 206],
        [830, 232],
      ],
      { stroke: CLEAN_CHALK.red, strokeWidth: 9.5, seed: 9304 },
    );

    return {
      bill: [...roughGen.toPaths(fullOutline), ...roughGen.toPaths(remainingSlice)],
      arrow: [...roughGen.toPaths(arrow), ...roughGen.toPaths(arrowHead)],
    };
  }, []);

  return (
    <Chalkboard showFrame={false} showChalkDust padding="0px">
      <svg width={1280} height={720} viewBox="0 0 1280 720" style={{ position: 'absolute', inset: 0 }}>
        <RoughPaths paths={geo.bill} progress={1} />
        <RoughPaths paths={geo.arrow} progress={1} />
        <text
          x={760}
          y={536}
          textAnchor="middle"
          fill={CHALK_COLORS.cream}
          fontFamily={CHALK_FONTS.patrick}
          fontSize={36}
          style={{ filter: 'url(#chalk-text-texture)' }}
        >
          APAGADO PELA INFLAÇÃO
        </text>
      </svg>

      {/* Mascote em pânico à esquerda */}
      <ChalkShark pose="panico" x={28} y={220} size={365} staticMode rotate={-2} />

      {/* Comparação gigante em linha única com margem confortável: R$ 100 -> R$ 12 */}
      <div
        style={{
          position: 'absolute',
          left: 420,
          top: 126,
          fontFamily: CHALK_FONTS.caveat,
          fontSize: 132,
          fontWeight: 700,
          lineHeight: 1,
          color: CLEAN_CHALK.white,
          whiteSpace: 'nowrap',
          filter: 'url(#chalk-text-texture)',
        }}
      >
        R$ 100
      </div>

      <div
        style={{
          position: 'absolute',
          left: 888,
          top: 116,
          fontFamily: CHALK_FONTS.caveat,
          fontSize: 148,
          fontWeight: 700,
          lineHeight: 1,
          color: CLEAN_CHALK.yellow,
          whiteSpace: 'nowrap',
          filter: 'url(#chalk-text-texture)',
        }}
      >
        R$ 12
      </div>

      {/* Frase curta e limpa (2 palavras) */}
      <div
        style={{
          position: 'absolute',
          left: 425,
          top: 306,
          fontFamily: CHALK_FONTS.caveat,
          fontSize: 108,
          fontWeight: 700,
          lineHeight: 1,
          color: CLEAN_CHALK.red,
          whiteSpace: 'nowrap',
          filter: 'url(#chalk-text-texture)',
        }}
      >
        DERRETEU -88%!
      </div>
    </Chalkboard>
  );
};
