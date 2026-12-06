import React, { useMemo } from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { roughGen, RoughPaths, useDrawProgress } from '../ChalkPrimitives';
import { CHALK_COLORS, CHALK_FONTS } from '../chalkTheme';

export interface ChalkBankAppMockupProps {
  startFrame: number;
  /** Frames de destaque para cada uma das 4 etapas no app [step1, step2, step3, step4] */
  stepFrames?: [number, number, number, number];
  width?: number;
  height?: number;
  seed?: number;
}

const PARCELAS_APP = [
  { num: '60ª', full: 'R$ 1.151', discounted: 'R$ 351', off: '-70%' },
  { num: '59ª', full: 'R$ 1.151', discounted: 'R$ 358', off: '-69%' },
  { num: '58ª', full: 'R$ 1.151', discounted: 'R$ 365', off: '-68%' },
];

/**
 * Tela de celular desenhada em giz simulando o aplicativo do banco:
 * Meus Contratos -> Amortizar -> Selecionar de trás pra frente (60ª R$ 1.151 -> R$ 351) -> Pix/Quitar.
 */
export const ChalkBankAppMockup: React.FC<ChalkBankAppMockupProps> = ({
  startFrame,
  stepFrames,
  width = 560,
  height = 760,
  seed = 770,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const [f1, f2, f3, f4] = stepFrames ?? [
    startFrame + 20,
    startFrame + 140,
    startFrame + 280,
    startFrame + 420,
  ];

  const phoneProg = useDrawProgress(startFrame, 24);
  const click3Prog = spring({
    frame: Math.max(0, frame - f3),
    fps,
    config: { damping: 12, stiffness: 180 },
  });
  const payProg = spring({
    frame: Math.max(0, frame - f4),
    fps,
    config: { damping: 12, stiffness: 175 },
  });

  const geo = useMemo(() => {
    const outer = roughGen.rectangle(10, 10, width - 20, height - 20, {
      stroke: CHALK_COLORS.white,
      strokeWidth: 4.5,
      roughness: 1.6,
      seed,
    });
    const screen = roughGen.rectangle(26, 62, width - 52, height - 134, {
      stroke: CHALK_COLORS.muted,
      strokeWidth: 2.4,
      roughness: 1.3,
      seed: seed + 1,
    });
    const speaker = roughGen.line(width / 2 - 44, 36, width / 2 + 44, 36, {
      stroke: CHALK_COLORS.muted,
      strokeWidth: 4,
      seed: seed + 2,
    });
    const homeBtn = roughGen.circle(width / 2, height - 36, 30, {
      stroke: CHALK_COLORS.muted,
      strokeWidth: 2.6,
      seed: seed + 3,
    });
    return {
      frame: [
        ...roughGen.toPaths(outer),
        ...roughGen.toPaths(screen),
        ...roughGen.toPaths(speaker),
        ...roughGen.toPaths(homeBtn),
      ],
    };
  }, [width, height, seed]);

  if (frame < startFrame) {
    return null;
  }

  const activeStep = frame >= f4 ? 4 : frame >= f3 ? 3 : frame >= f2 ? 2 : frame >= f1 ? 1 : 0;

  return (
    <div
      style={{
        position: 'relative',
        width,
        height,
        backgroundColor: 'rgba(12, 18, 17, 0.72)',
        borderRadius: 34,
        boxShadow: '0 14px 36px rgba(0,0,0,0.45)',
        opacity: phoneProg,
      }}
    >
      <svg
        width={width}
        height={height}
        viewBox={`0 0 ${width} ${height}`}
        style={{ position: 'absolute', inset: 0, pointerEvents: 'none', overflow: 'visible' }}
      >
        <RoughPaths paths={geo.frame} progress={phoneProg} />
      </svg>

      {/* Conteúdo interno da tela do app */}
      <div
        style={{
          position: 'absolute',
          left: 38,
          right: 38,
          top: 76,
          bottom: 84,
          display: 'flex',
          flexDirection: 'column',
          gap: 10,
          filter: 'url(#chalk-text-texture)',
        }}
      >
        {/* Header do App */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            paddingBottom: 10,
            borderBottom: `1.5px dashed ${CHALK_COLORS.muted}55`,
          }}
        >
          <span style={{ fontFamily: CHALK_FONTS.caveat, fontSize: 38, fontWeight: 700, color: CHALK_COLORS.yellow }}>
            APP DO BANCO
          </span>
          <span style={{ fontFamily: CHALK_FONTS.patrick, fontSize: 22, color: CHALK_COLORS.green }}>
            ● CONTRATO ATIVO
          </span>
        </div>

        {/* Botão Etapa 1 */}
        <div
          style={{
            padding: '10px 16px',
            borderRadius: 10,
            border: `2px solid ${activeStep >= 1 ? CHALK_COLORS.blue : `${CHALK_COLORS.muted}44`}`,
            backgroundColor: activeStep === 1 ? 'rgba(149, 213, 242, 0.16)' : 'rgba(255,255,255,0.03)',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <span style={{ fontFamily: CHALK_FONTS.patrick, fontSize: 25, color: CHALK_COLORS.white }}>
            1. Meus Contratos / Financiamentos
          </span>
          <span style={{ color: CHALK_COLORS.blue, fontSize: 24 }}>{activeStep >= 1 ? '✓' : '›'}</span>
        </div>

        {/* Botão Etapa 2 */}
        <div
          style={{
            padding: '10px 16px',
            borderRadius: 10,
            border: `2px solid ${activeStep >= 2 ? CHALK_COLORS.yellow : `${CHALK_COLORS.muted}44`}`,
            backgroundColor: activeStep === 2 ? 'rgba(247, 227, 150, 0.16)' : 'rgba(255,255,255,0.03)',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <span style={{ fontFamily: CHALK_FONTS.patrick, fontSize: 25, color: CHALK_COLORS.white }}>
            2. Amortizar / Antecipar Parcelas
          </span>
          <span style={{ color: CHALK_COLORS.yellow, fontSize: 24 }}>{activeStep >= 2 ? '✓' : '›'}</span>
        </div>

        {/* Lista de Parcelas (de trás pra frente) */}
        <div
          style={{
            marginTop: 2,
            padding: '10px 12px',
            borderRadius: 12,
            border: `2px dashed ${activeStep >= 3 ? CHALK_COLORS.green : `${CHALK_COLORS.muted}44`}`,
            backgroundColor: activeStep >= 3 ? 'rgba(140, 224, 176, 0.08)' : 'transparent',
            display: 'flex',
            flexDirection: 'column',
            gap: 10,
          }}
        >
          <div style={{ fontFamily: CHALK_FONTS.patrick, fontSize: 22, color: CHALK_COLORS.green }}>
            ↓ ÚLTIMAS PARCELAS (DE TRÁS PRA FRENTE)
          </div>

          {PARCELAS_APP.map((p, idx) => {
            const selected = frame >= f3 + idx * 14;
            const pulse = selected && idx === 0 ? interpolate(click3Prog, [0, 1], [0.94, 1]) : 1;
            return (
              <div
                key={p.num}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '9px 14px',
                  borderRadius: 10,
                  backgroundColor: selected ? 'rgba(140, 224, 176, 0.18)' : 'rgba(255,255,255,0.04)',
                  border: `2px solid ${selected ? CHALK_COLORS.green : `${CHALK_COLORS.muted}44`}`,
                  transform: `scale(${pulse})`,
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <span
                    style={{
                      width: 24,
                      height: 24,
                      borderRadius: 6,
                      border: `2px solid ${selected ? CHALK_COLORS.green : CHALK_COLORS.muted}`,
                      backgroundColor: selected ? CHALK_COLORS.green : 'transparent',
                      color: '#111816',
                      fontWeight: 700,
                      fontSize: 18,
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    {selected ? '✓' : ''}
                  </span>
                  <span style={{ fontFamily: CHALK_FONTS.caveat, fontSize: 34, fontWeight: 700, color: CHALK_COLORS.white }}>
                    {p.num}
                  </span>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <span
                    style={{
                      fontFamily: CHALK_FONTS.patrick,
                      fontSize: 24,
                      color: '#FF7B7B',
                      textDecoration: 'line-through',
                    }}
                  >
                    {p.full}
                  </span>
                  <span style={{ color: CHALK_COLORS.yellow, fontSize: 24 }}>→</span>
                  <span style={{ fontFamily: CHALK_FONTS.caveat, fontSize: 38, fontWeight: 700, color: CHALK_COLORS.green }}>
                    {p.discounted}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Botão Etapa 4: Gerar Pix / Quitar */}
        <div
          style={{
            marginTop: 'auto',
            padding: '10px 14px',
            borderRadius: 12,
            textAlign: 'center',
            backgroundColor: activeStep >= 4 ? CHALK_COLORS.green : 'rgba(140, 224, 176, 0.18)',
            border: `2.5px solid ${CHALK_COLORS.green}`,
            transform: activeStep >= 4 ? `scale(${interpolate(payProg, [0, 1], [0.92, 1])})` : 'none',
          }}
        >
          <span
            style={{
              fontFamily: CHALK_FONTS.caveat,
              fontSize: 33,
              fontWeight: 700,
              whiteSpace: 'nowrap',
              color: activeStep >= 4 ? '#11221B' : CHALK_COLORS.green,
            }}
          >
            {activeStep >= 4 ? '✓ PIX PAGO — QUITADO!' : 'GERAR PIX / BOLETO E QUITAR'}
          </span>
        </div>
      </div>
    </div>
  );
};
