import React, { useMemo } from 'react';
import { Easing, interpolate, useCurrentFrame } from 'remotion';
import { ChalkText } from '../../components/ChalkText';
import { SfxEvent } from '../../components/SfxEvent';
import {
  ChalkClipShell,
  roughGen,
  RoughPaths,
  useDrawProgress,
} from '../../components/ChalkPrimitives';
import { ChalkInteractiveBox } from '../../components/interactive';
import {
  CHALK_COLORS,
  CHALK_FONTS,
  ClipAudioTimestamps,
  getWordFrame,
} from '../../components/chalkTheme';
import rawTs from '../../data/video03-quitar-financiamento/clipe10_timestamps.json';

const ts = rawTs as ClipAudioTimestamps;
export const VIDEO03_CLIPE10_FRAMES = ts.durationInFrames;

const F_FIN = getWordFrame(ts.words, 'sugando', { fallback: 280 });
const F_CDB = getWordFrame(ts.words, 'poupanca', { fallback: 480 });
const F_REGRA = getWordFrame(ts.words, 'inteligente', { fallback: 780 });

const PIVOT_X = 720;
const PIVOT_Y = 148;
const ARM_LEN = 430;

export const Clipe10: React.FC = () => {
  const frame = useCurrentFrame();

  const scaleProg = useDrawProgress(F_FIN - 35, 28);
  const tiltProg = interpolate(frame, [F_FIN, F_FIN + 42], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

  // Ângulo positivo inclina o prato direito (Financiamento 2%–3% a.m.) para baixo
  const beamAngleDeg = interpolate(tiltProg, [0, 1], [0, 11]);
  const rad = (beamAngleDeg * Math.PI) / 180;
  const leftEndX = PIVOT_X - ARM_LEN * Math.cos(rad);
  const leftEndY = PIVOT_Y - ARM_LEN * Math.sin(rad);
  const rightEndX = PIVOT_X + ARM_LEN * Math.cos(rad);
  const rightEndY = PIVOT_Y + ARM_LEN * Math.sin(rad);

  const scaleGeo = useMemo(() => {
    const base = roughGen.polygon(
      [
        [PIVOT_X - 135, 420],
        [PIVOT_X + 135, 420],
        [PIVOT_X, 360],
      ],
      { stroke: CHALK_COLORS.white, strokeWidth: 4, seed: 4001 },
    );
    const pillar = roughGen.line(PIVOT_X, PIVOT_Y - 12, PIVOT_X, 360, {
      stroke: CHALK_COLORS.white,
      strokeWidth: 5,
      seed: 4002,
    });
    const beam = roughGen.line(PIVOT_X - ARM_LEN, PIVOT_Y, PIVOT_X + ARM_LEN, PIVOT_Y, {
      stroke: CHALK_COLORS.yellow,
      strokeWidth: 6.5,
      seed: 4003,
    });
    const leftPan = roughGen.rectangle(-160, 0, 320, 126, {
      stroke: CHALK_COLORS.green,
      strokeWidth: 4,
      roughness: 1.5,
      seed: 4004,
    });
    const rightPan = roughGen.rectangle(-190, 0, 380, 146, {
      stroke: '#FF6B6B',
      strokeWidth: 4.5,
      roughness: 1.5,
      seed: 4005,
    });
    return {
      stand: [...roughGen.toPaths(base), ...roughGen.toPaths(pillar)],
      beam: roughGen.toPaths(beam),
      leftPan: roughGen.toPaths(leftPan),
      rightPan: roughGen.toPaths(rightPan),
    };
  }, []);

  return (
    <ChalkClipShell
      timestamps={ts}
      chapterTag="10/16 • OBJEÇÃO #1: RESERVA DE EMERGÊNCIA"
      background="07_lousa_azul_marinho.jpg"
    >
      <SfxEvent sfx="whoosh" from={F_FIN - 25} />
      <SfxEvent sfx="chalk_write" from={F_CDB} />
      <SfxEvent sfx="pop" from={F_REGRA} />

      <div style={{ marginTop: 14, textAlign: 'center' }}>
        <ChalkText
          text='OBJEÇÃO #1: "E A MINHA RESERVA NO CDB?"'
          startFrame={6}
          durationFrames={28}
          font="caveat"
          size={78}
          weight={700}
          color={CHALK_COLORS.yellow}
          align="center"
        />
      </div>

      {/* Balança perfeitamente articulada e centralizada */}
      <div style={{ position: 'relative', width: 1440, height: 450, margin: '10px auto 0' }}>
        <svg width={1440} height={450} viewBox="0 0 1440 450" style={{ overflow: 'visible' }}>
          <RoughPaths paths={scaleGeo.stand} progress={scaleProg} />
          <g transform={`rotate(${beamAngleDeg} ${PIVOT_X} ${PIVOT_Y})`}>
            <RoughPaths paths={scaleGeo.beam} progress={scaleProg} />
          </g>

          {/* Corda + Prato Esquerdo: CDB / Poupança ~1% a.m. */}
          <line
            x1={leftEndX}
            y1={leftEndY}
            x2={leftEndX}
            y2={leftEndY + 72}
            stroke={CHALK_COLORS.muted}
            strokeWidth={3.2}
            opacity={scaleProg}
          />
          <g transform={`translate(${leftEndX} ${leftEndY + 72})`}>
            <rect x={-160} y={0} width={320} height={126} rx={10} fill="rgba(16, 44, 34, 0.72)" opacity={scaleProg} />
            <RoughPaths paths={scaleGeo.leftPan} progress={scaleProg} />
            <text x={0} y={48} textAnchor="middle" fill={CHALK_COLORS.green} fontFamily={CHALK_FONTS.caveat} fontSize={44} fontWeight={700} opacity={scaleProg}>
              CDB / POUPANÇA
            </text>
            <text x={0} y={102} textAnchor="middle" fill={CHALK_COLORS.white} fontFamily={CHALK_FONTS.caveat} fontSize={52} fontWeight={700} opacity={scaleProg}>
              ~1% ao mês
            </text>
          </g>

          {/* Corda + Prato Direito pesado: Financiamento 2% a 3% a.m. */}
          <line
            x1={rightEndX}
            y1={rightEndY}
            x2={rightEndX}
            y2={rightEndY + 72}
            stroke={CHALK_COLORS.muted}
            strokeWidth={3.2}
            opacity={scaleProg}
          />
          <g transform={`translate(${rightEndX} ${rightEndY + 72})`}>
            <rect x={-190} y={0} width={380} height={146} rx={10} fill="rgba(58, 18, 22, 0.74)" opacity={scaleProg} />
            <RoughPaths paths={scaleGeo.rightPan} progress={scaleProg} />
            <text x={0} y={46} textAnchor="middle" fill="#FF7B7B" fontFamily={CHALK_FONTS.caveat} fontSize={44} fontWeight={700} opacity={scaleProg}>
              FINANCIAMENTO
            </text>
            <text x={0} y={96} textAnchor="middle" fill={CHALK_COLORS.white} fontFamily={CHALK_FONTS.caveat} fontSize={50} fontWeight={700} opacity={scaleProg}>
              2% a 3% ao mês
            </text>
            <text x={0} y={132} textAnchor="middle" fill={CHALK_COLORS.yellow} fontFamily={CHALK_FONTS.patrick} fontSize={26} opacity={scaleProg}>
              (27% a 42% ao ano!)
            </text>
          </g>
        </svg>
      </div>

      {/* ChalkInteractiveBox amarela centralizada */}
      <div style={{ marginTop: 22, display: 'flex', justifyContent: 'center' }}>
        <ChalkInteractiveBox
          variant="yellow"
          icon="target"
          explode
          startFrame={F_REGRA}
          width={1600}
          height={146}
          badge="REGRA DE OURO DA MATEMÁTICA FRIA"
          title="DEIXE UMA MINI-RESERVA (R$ 2.000 A R$ 3.000)"
          subtitle="E ataque a dívida do financiamento com TODO o resto que sobrar!"
          seed={4020}
        />
      </div>
    </ChalkClipShell>
  );
};
