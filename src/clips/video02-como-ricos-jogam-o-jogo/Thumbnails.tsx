import React, { useMemo } from 'react';
import { AbsoluteFill } from 'remotion';
import { Chalkboard } from '../../components/Chalkboard';
import { roughGen, RoughPaths } from '../../components/ChalkPrimitives';
import { CHALK_FONTS } from '../../components/chalkTheme';

const CTR = {
  yellow: '#FFE64D',
  neonGreen: '#39FF9E',
  red: '#FF5C5C',
  white: '#FFFFFF',
  blue: '#95D5F2',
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
 * Thumb01 (1280x720) — Curiosidade / Contraste
 * "SEU SALDO" (afundando em vermelho) vs "OS RICOS" (ativos subindo em verde neon)
 */
export const Video02Thumb01: React.FC = () => {
  const geo = useMemo(() => {
    const divider = roughGen.line(635, 34, 615, 686, {
      stroke: CTR.yellow,
      strokeWidth: 7,
      roughness: 1.9,
      seed: 9401,
    });
    // Nota / Poupança afundando à esquerda
    const downCurve = roughGen.curve(
      [
        [85, 365],
        [240, 420],
        [385, 515],
        [520, 610],
      ],
      { stroke: CTR.red, strokeWidth: 11, roughness: 1.7, seed: 9402 },
    );
    const downHead = roughGen.linearPath(
      [
        [462, 610],
        [525, 615],
        [508, 555],
      ],
      { stroke: CTR.red, strokeWidth: 9, seed: 9403 },
    );
    // Árvore / Curva de ativos verde neon à direita (canto inferior direito livre)
    const upCurve = roughGen.curve(
      [
        [695, 555],
        [835, 505],
        [980, 380],
        [1160, 200],
      ],
      { stroke: CTR.neonGreen, strokeWidth: 11, roughness: 1.5, seed: 9404 },
    );
    const upHead = roughGen.linearPath(
      [
        [1102, 210],
        [1162, 198],
        [1152, 258],
      ],
      { stroke: CTR.neonGreen, strokeWidth: 9, seed: 9405 },
    );
    return {
      divider: roughGen.toPaths(divider),
      left: [...roughGen.toPaths(downCurve), ...roughGen.toPaths(downHead)],
      right: [...roughGen.toPaths(upCurve), ...roughGen.toPaths(upHead)],
    };
  }, []);

  return (
    <ThumbBackdrop>
      <svg width={1280} height={720} viewBox="0 0 1280 720" style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
        <RoughPaths paths={geo.divider} progress={1} />
        <RoughPaths paths={geo.left} progress={1} />
        <RoughPaths paths={geo.right} progress={1} />
      </svg>

      <div style={{ position: 'absolute', left: 54, top: 44, width: 540 }}>
        <div style={{ fontFamily: CHALK_FONTS.caveat, fontSize: 132, fontWeight: 700, lineHeight: 0.9, color: CTR.red, filter: 'url(#chalk-text-texture)', textShadow: '0 6px 24px rgba(0,0,0,0.85)' }}>
          SEU SALDO
        </div>
        <div style={{ fontFamily: CHALK_FONTS.caveat, fontSize: 108, fontWeight: 700, lineHeight: 0.95, color: CTR.white, marginTop: 4, filter: 'url(#chalk-text-texture)', textShadow: '0 6px 22px rgba(0,0,0,0.85)' }}>
          DERRETENDO
        </div>
      </div>

      <div style={{ position: 'absolute', left: 682, top: 44, width: 550 }}>
        <div style={{ fontFamily: CHALK_FONTS.caveat, fontSize: 132, fontWeight: 700, lineHeight: 0.9, color: CTR.neonGreen, filter: 'url(#chalk-text-texture)', textShadow: '0 6px 24px rgba(0,0,0,0.85)' }}>
          OS RICOS
        </div>
        <div style={{ fontFamily: CHALK_FONTS.caveat, fontSize: 112, fontWeight: 700, lineHeight: 0.95, color: CTR.yellow, marginTop: 4, filter: 'url(#chalk-text-texture)', textShadow: '0 6px 24px rgba(0,0,0,0.85)' }}>
          3 BALDES
        </div>
      </div>
    </ThumbBackdrop>
  );
};

/**
 * Thumb02 (1280x720) — Número / Resultado Chocante
 * "R$ 500 -> R$ 1,1M" gigante + curva exponencial verde neon + "+R$ 950 MIL JUROS"
 */
export const Video02Thumb02: React.FC = () => {
  const geo = useMemo(() => {
    const axisY = roughGen.line(695, 95, 695, 555, { stroke: CTR.white, strokeWidth: 5, seed: 9501 });
    const axisX = roughGen.line(695, 555, 1215, 555, { stroke: CTR.white, strokeWidth: 5, seed: 9502 });
    const expCurve = roughGen.curve(
      [
        [710, 540],
        [845, 520],
        [995, 425],
        [1175, 130],
      ],
      { stroke: CTR.neonGreen, strokeWidth: 12, roughness: 1.5, seed: 9503 },
    );
    const arrowUp = roughGen.linearPath(
      [
        [1120, 152],
        [1178, 125],
        [1182, 188],
      ],
      { stroke: CTR.neonGreen, strokeWidth: 10, seed: 9504 },
    );
    const badge = roughGen.rectangle(56, 540, 530, 108, {
      stroke: CTR.yellow,
      strokeWidth: 5.5,
      fill: CTR.yellow,
      fillStyle: 'hachure',
      hachureGap: 14,
      seed: 9505,
    });
    return {
      chart: [
        ...roughGen.toPaths(axisY),
        ...roughGen.toPaths(axisX),
        ...roughGen.toPaths(expCurve),
        ...roughGen.toPaths(arrowUp),
      ],
      badge: roughGen.toPaths(badge),
    };
  }, []);

  return (
    <ThumbBackdrop>
      <svg width={1280} height={720} viewBox="0 0 1280 720" style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
        <RoughPaths paths={geo.chart} progress={1} />
        <RoughPaths paths={geo.badge} progress={1} />
      </svg>

      <div style={{ position: 'absolute', left: 56, top: 42, width: 625 }}>
        <div style={{ fontFamily: CHALK_FONTS.caveat, fontSize: 146, fontWeight: 700, lineHeight: 0.9, color: CTR.white, filter: 'url(#chalk-text-texture)', textShadow: '0 6px 24px rgba(0,0,0,0.85)' }}>
          R$ 500/MÊS
        </div>
        <div style={{ fontFamily: CHALK_FONTS.caveat, fontSize: 164, fontWeight: 700, lineHeight: 0.92, color: CTR.neonGreen, filter: 'url(#chalk-text-texture)', textShadow: '0 6px 28px rgba(0,0,0,0.85)' }}>
          ➔ R$ 1,1M
        </div>
        <div style={{ fontFamily: CHALK_FONTS.caveat, fontSize: 96, fontWeight: 700, lineHeight: 1, color: CTR.yellow, marginTop: 8, filter: 'url(#chalk-text-texture)', textShadow: '0 6px 22px rgba(0,0,0,0.85)' }}>
          USE A MÁQUINA!
        </div>
      </div>

      <div style={{ position: 'absolute', left: 82, top: 556, fontFamily: CHALK_FONTS.caveat, fontSize: 66, fontWeight: 700, color: CTR.white, filter: 'url(#chalk-text-texture)', textShadow: '0 4px 14px rgba(0,0,0,0.85)' }}>
        +R$ 950 MIL SÓ JUROS
      </div>
    </ThumbBackdrop>
  );
};

/**
 * Thumb03 (1280x720) — Alerta / Urgência
 * "SAIA DA FILA!" gigante + 3 baldes vibrantes + selo "PARTE 2"
 */
export const Video02Thumb03: React.FC = () => {
  const geo = useMemo(() => {
    const b1 = roughGen.polygon(
      [
        [705, 195],
        [855, 195],
        [838, 385],
        [722, 385],
      ],
      { stroke: CTR.blue, strokeWidth: 6, fill: CTR.blue, fillStyle: 'hachure', hachureGap: 12, seed: 9601 },
    );
    const b2 = roughGen.polygon(
      [
        [890, 165],
        [1040, 165],
        [1023, 385],
        [907, 385],
      ],
      { stroke: CTR.yellow, strokeWidth: 6, fill: CTR.yellow, fillStyle: 'hachure', hachureGap: 12, seed: 9602 },
    );
    const b3 = roughGen.polygon(
      [
        [1075, 125],
        [1225, 125],
        [1208, 385],
        [1092, 385],
      ],
      { stroke: CTR.neonGreen, strokeWidth: 6, fill: CTR.neonGreen, fillStyle: 'hachure', hachureGap: 12, seed: 9603 },
    );
    const stamp = roughGen.rectangle(62, 515, 520, 118, {
      stroke: CTR.red,
      strokeWidth: 6.5,
      fill: CTR.red,
      fillStyle: 'hachure',
      hachureGap: 14,
      seed: 9604,
    });
    return {
      buckets: [...roughGen.toPaths(b1), ...roughGen.toPaths(b2), ...roughGen.toPaths(b3)],
      stamp: roughGen.toPaths(stamp),
    };
  }, []);

  return (
    <ThumbBackdrop>
      <svg width={1280} height={720} viewBox="0 0 1280 720" style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
        <RoughPaths paths={geo.buckets} progress={1} />
        <RoughPaths paths={geo.stamp} progress={1} />
        <text x={780} y={445} textAnchor="middle" fill={CTR.blue} fontFamily={CHALK_FONTS.caveat} fontSize={44} fontWeight={700}>
          1. CAIXA
        </text>
        <text x={965} y={445} textAnchor="middle" fill={CTR.yellow} fontFamily={CHALK_FONTS.caveat} fontSize={44} fontWeight={700}>
          2. DÓLAR
        </text>
        <text x={1150} y={445} textAnchor="middle" fill={CTR.neonGreen} fontFamily={CHALK_FONTS.caveat} fontSize={44} fontWeight={700}>
          3. ATIVOS
        </text>
      </svg>

      <div style={{ position: 'absolute', left: 56, top: 48, width: 635 }}>
        <div style={{ fontFamily: CHALK_FONTS.caveat, fontSize: 162, fontWeight: 700, lineHeight: 0.88, color: CTR.yellow, filter: 'url(#chalk-text-texture)', textShadow: '0 6px 26px rgba(0,0,0,0.85)' }}>
          SAIA DA
        </div>
        <div style={{ fontFamily: CHALK_FONTS.caveat, fontSize: 168, fontWeight: 700, lineHeight: 0.9, color: CTR.white, filter: 'url(#chalk-text-texture)', textShadow: '0 6px 26px rgba(0,0,0,0.85)' }}>
          ARMADILHA!
        </div>
      </div>

      <div style={{ position: 'absolute', left: 96, top: 530, fontFamily: CHALK_FONTS.caveat, fontSize: 80, fontWeight: 700, color: CTR.white, filter: 'url(#chalk-text-texture)', textShadow: '0 4px 16px rgba(0,0,0,0.85)' }}>
        PARTE 2: O MAPA
      </div>
    </ThumbBackdrop>
  );
};
