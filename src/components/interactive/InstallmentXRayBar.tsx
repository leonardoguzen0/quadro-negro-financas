import React, { useMemo } from 'react';
import { Easing, interpolate, useCurrentFrame } from 'remotion';
import { roughGen, RoughPaths, useDrawProgress } from '../ChalkPrimitives';
import { CHALK_COLORS, CHALK_FONTS } from '../chalkTheme';

export interface InstallmentXRayBarProps {
  startFrame: number;
  splitFrame?: number;
  tableStartFrame?: number;
  width?: number;
  totalValue?: number;
  interestValue?: number;
  principalValue?: number;
  showMiniTable?: boolean;
  seed?: number;
}

const MINI_ROWS = [
  { mes: 'Mês 1', parcela: 'R$ 1.151', juros: 'R$ 800 (70%)', carro: 'R$ 351 (30%)' },
  { mes: 'Mês 2', parcela: 'R$ 1.151', juros: 'R$ 793 (69%)', carro: 'R$ 358 (31%)' },
  { mes: 'Mês 3', parcela: 'R$ 1.151', juros: 'R$ 786 (68%)', carro: 'R$ 365 (32%)' },
];

/**
 * Barra Raio-X gigante em giz: mostra a parcela (R$ 1.151) sendo fatiada ao vivo
 * em 70% Juros Puros (vermelho) vs 30% Carro Real (verde) + mini-tabela Mês 1–3.
 */
export const InstallmentXRayBar: React.FC<InstallmentXRayBarProps> = ({
  startFrame,
  splitFrame,
  tableStartFrame,
  width = 1480,
  totalValue = 1151,
  interestValue = 800,
  principalValue = 351,
  showMiniTable = true,
  seed = 740,
}) => {
  const frame = useCurrentFrame();
  const sSplit = splitFrame ?? startFrame + 24;
  const sTable = tableStartFrame ?? sSplit + 75;

  const outlineProg = useDrawProgress(startFrame, 24);
  const splitProg = interpolate(frame, [sSplit, sSplit + 34], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });
  const row1Prog = useDrawProgress(sTable, 16);
  const row2Prog = useDrawProgress(sTable + 42, 16);
  const row3Prog = useDrawProgress(sTable + 84, 16);

  const barH = 154;
  const interestRatio = interestValue / totalValue;
  const interestW = Math.round((width - 20) * interestRatio);
  const principalW = width - 20 - interestW;

  const geo = useMemo(() => {
    const outer = roughGen.rectangle(6, 6, width - 12, barH - 12, {
      stroke: CHALK_COLORS.white,
      strokeWidth: 4.2,
      roughness: 1.7,
      seed,
    });
    const redFill = roughGen.rectangle(10, 10, interestW - 4, barH - 20, {
      stroke: '#FF6B6B',
      strokeWidth: 3.5,
      fill: '#FF6B6B',
      fillStyle: 'hachure',
      hachureAngle: -42,
      hachureGap: 13,
      fillWeight: 2.2,
      seed: seed + 1,
    });
    const greenFill = roughGen.rectangle(10 + interestW + 4, 10, principalW - 8, barH - 20, {
      stroke: CHALK_COLORS.green,
      strokeWidth: 3.5,
      fill: CHALK_COLORS.green,
      fillStyle: 'hachure',
      hachureAngle: 42,
      hachureGap: 13,
      fillWeight: 2.2,
      seed: seed + 2,
    });
    const divider = roughGen.line(10 + interestW, 4, 10 + interestW, barH - 4, {
      stroke: CHALK_COLORS.yellow,
      strokeWidth: 6,
      roughness: 1.4,
      seed: seed + 3,
    });
    return {
      outer: roughGen.toPaths(outer),
      redFill: roughGen.toPaths(redFill),
      greenFill: roughGen.toPaths(greenFill),
      divider: roughGen.toPaths(divider),
    };
  }, [width, barH, interestW, principalW, seed]);

  if (frame < startFrame) {
    return null;
  }

  const currentInterest = Math.round(interestValue * splitProg);
  const currentPrincipal = Math.round(principalValue * splitProg);
  const currentRedPct = Math.round(interestRatio * 100 * splitProg);
  const currentGreenPct = Math.round((1 - interestRatio) * 100 * splitProg);
  const rowProgs = [row1Prog, row2Prog, row3Prog];

  return (
    <div style={{ width, margin: '0 auto' }}>
      {/* Cabeçalho da parcela */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'baseline',
          marginBottom: 14,
          opacity: outlineProg,
          filter: 'url(#chalk-text-texture)',
        }}
      >
        <div
          style={{
            fontFamily: CHALK_FONTS.caveat,
            fontSize: 54,
            fontWeight: 700,
            color: CHALK_COLORS.yellow,
          }}
        >
          PARCELA 1 — R$ {totalValue.toLocaleString('pt-BR')} (2% a.m.)
        </div>
          <div
            style={{
              fontFamily: CHALK_FONTS.patrick,
              fontSize: 28,
              color: CHALK_COLORS.cream,
              marginRight: 230,
            }}
          >
            Raio-X da Tabela Price
          </div>
      </div>

      {/* Barra Raio-X principal */}
      <div
        style={{
          position: 'relative',
          width,
          height: barH,
          borderRadius: 10,
          backgroundColor: 'rgba(14, 20, 18, 0.45)',
        }}
      >
        <svg
          width={width}
          height={barH}
          viewBox={`0 0 ${width} ${barH}`}
          style={{ position: 'absolute', inset: 0, overflow: 'visible' }}
        >
          <RoughPaths paths={geo.outer} progress={outlineProg} />
          <RoughPaths paths={geo.redFill} progress={splitProg} fillOpacity={0.2} strokeOpacity={0.42} />
          <RoughPaths paths={geo.greenFill} progress={splitProg} fillOpacity={0.2} strokeOpacity={0.42} />
          <RoughPaths paths={geo.divider} progress={splitProg} />
        </svg>

        {/* Rótulo 70% Juros */}
        <div
          style={{
            position: 'absolute',
            left: 24,
            top: 0,
            width: interestW - 36,
            height: barH,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            opacity: splitProg,
            filter: 'url(#chalk-text-texture)',
          }}
        >
          <div
            style={{
              fontFamily: CHALK_FONTS.caveat,
              fontSize: 64,
              fontWeight: 700,
              color: '#FF7B7B',
              lineHeight: 0.96,
              textShadow: '0 4px 14px rgba(0,0,0,0.8)',
            }}
          >
            R$ {currentInterest} JUROS PUROS ({currentRedPct}%)
          </div>
          <div
            style={{
              fontFamily: CHALK_FONTS.patrick,
              fontSize: 28,
              color: CHALK_COLORS.white,
              marginTop: 4,
            }}
          >
            Vai direto pro lucro do banco
          </div>
        </div>

        {/* Rótulo 30% Carro Real */}
        <div
          style={{
            position: 'absolute',
            left: 14 + interestW,
            top: 0,
            width: principalW - 22,
            height: barH,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            opacity: splitProg,
            filter: 'url(#chalk-text-texture)',
          }}
        >
          <div
            style={{
              fontFamily: CHALK_FONTS.caveat,
              fontSize: 56,
              fontWeight: 700,
              color: CHALK_COLORS.green,
              lineHeight: 0.96,
              textShadow: '0 4px 14px rgba(0,0,0,0.8)',
            }}
          >
            R$ {currentPrincipal} ({currentGreenPct}%)
          </div>
          <div
            style={{
              fontFamily: CHALK_FONTS.patrick,
              fontSize: 26,
              color: CHALK_COLORS.white,
              marginTop: 4,
            }}
          >
            CARRO REAL
          </div>
        </div>
      </div>

      {/* Mini tabela Mês 1, Mês 2, Mês 3 */}
      {showMiniTable && (
        <div
          style={{
            marginTop: 34,
            display: 'flex',
            flexDirection: 'column',
            gap: 12,
          }}
        >
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '180px 260px 1fr 1fr',
              padding: '8px 24px',
              fontFamily: CHALK_FONTS.patrick,
              fontSize: 26,
              color: CHALK_COLORS.muted,
              borderBottom: `2px dashed ${CHALK_COLORS.muted}55`,
              opacity: row1Prog,
            }}
          >
            <span>PERÍODO</span>
            <span>BOLETO PAGO</span>
            <span style={{ color: '#FF8585' }}>JUROS (BANCO)</span>
            <span style={{ color: CHALK_COLORS.green }}>ABATE DA DÍVIDA</span>
          </div>

          {MINI_ROWS.map((r, idx) => {
            const p = rowProgs[idx];
            return (
              <div
                key={r.mes}
                style={{
                  display: 'grid',
                  gridTemplateColumns: '180px 260px 1fr 1fr',
                  alignItems: 'center',
                  padding: '12px 24px',
                  borderRadius: 10,
                  backgroundColor: 'rgba(18, 28, 25, 0.56)',
                  border: `1.5px solid ${CHALK_COLORS.muted}44`,
                  opacity: p,
                  transform: `translateY(${interpolate(p, [0, 1], [16, 0])}px)`,
                  filter: 'url(#chalk-text-texture)',
                }}
              >
                <span style={{ fontFamily: CHALK_FONTS.caveat, fontSize: 40, fontWeight: 700, color: CHALK_COLORS.yellow }}>
                  {r.mes}
                </span>
                <span style={{ fontFamily: CHALK_FONTS.patrick, fontSize: 30, color: CHALK_COLORS.white }}>
                  {r.parcela}
                </span>
                <span style={{ fontFamily: CHALK_FONTS.caveat, fontSize: 42, fontWeight: 700, color: '#FF7B7B' }}>
                  {r.juros}
                </span>
                <span style={{ fontFamily: CHALK_FONTS.caveat, fontSize: 42, fontWeight: 700, color: CHALK_COLORS.green }}>
                  {r.carro}
                </span>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
