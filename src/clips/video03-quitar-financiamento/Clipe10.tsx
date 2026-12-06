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
import { SharkSwap } from './shared';
import rawTs from '../../data/video03-quitar-financiamento/clipe10_timestamps.json';

const ts = rawTs as ClipAudioTimestamps;
export const VIDEO03_CLIPE10_FRAMES = ts.durationInFrames;

const F_FIN = getWordFrame(ts.words, 'sugando', { fallback: 280 });
const F_CDB = getWordFrame(ts.words, 'poupanca', { fallback: 480 });
const F_REGRA = getWordFrame(ts.words, 'inteligente', { fallback: 780 });

export const Clipe10: React.FC = () => {
  const frame = useCurrentFrame();

  const scaleProg = useDrawProgress(F_FIN - 35, 28);
  const tiltProg = interpolate(frame, [F_FIN, F_FIN + 42], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

  // Ângulo positivo inclina o prato direito (Financiamento 2%–3% a.m.) para baixo
  const beamAngle = interpolate(tiltProg, [0, 1], [0, 14]);
  const leftY = interpolate(tiltProg, [0, 1], [0, -68]);
  const rightY = interpolate(tiltProg, [0, 1], [0, 68]);

  const scaleGeo = useMemo(() => {
    const base = roughGen.polygon(
      [
        [520, 410],
        [760, 410],
        [640, 355],
      ],
      { stroke: CHALK_COLORS.white, strokeWidth: 4, seed: 4001 },
    );
    const pillar = roughGen.line(640, 110, 640, 355, { stroke: CHALK_COLORS.white, strokeWidth: 5, seed: 4002 });
    const beam = roughGen.line(220, 140, 1060, 140, { stroke: CHALK_COLORS.yellow, strokeWidth: 6, seed: 4003 });
    const leftPan = roughGen.rectangle(90, 220, 290, 116, {
      stroke: CHALK_COLORS.green,
      strokeWidth: 4,
      fill: CHALK_COLORS.green,
      fillStyle: 'hachure',
      hachureGap: 14,
      seed: 4004,
    });
    const rightPan = roughGen.rectangle(890, 220, 350, 134, {
      stroke: '#FF6B6B',
      strokeWidth: 4.5,
      fill: '#FF6B6B',
      fillStyle: 'hachure',
      hachureGap: 12,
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

      {/* Tubarão: 02_pensando -> 11_professor_lousa */}
      <SharkSwap
        poseA="pensando"
        poseB="professor_lousa"
        switchFrame={F_REGRA - 15}
        x={1485}
        y={500}
        size={265}
        delay={8}
      />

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

      {/* Balança desenhada em giz */}
      <div style={{ position: 'relative', width: 1320, height: 435, margin: '20px auto 0', marginLeft: 70 }}>
        <svg width={1320} height={435} viewBox="0 0 1320 435" style={{ overflow: 'visible' }}>
          <RoughPaths paths={scaleGeo.stand} progress={scaleProg} />
          <g transform={`rotate(${beamAngle} 640 140)`}>
            <RoughPaths paths={scaleGeo.beam} progress={scaleProg} />
          </g>

          {/* Prato Esquerdo: CDB / Poupança ~1% a.m. */}
          <g transform={`translate(0 ${leftY})`}>
            <line x1={235} y1={140} x2={235} y2={220} stroke={CHALK_COLORS.muted} strokeWidth={3} opacity={scaleProg} />
            <RoughPaths paths={scaleGeo.leftPan} progress={scaleProg} fillOpacity={0.22} />
            <text x={235} y={266} textAnchor="middle" fill={CHALK_COLORS.green} fontFamily={CHALK_FONTS.caveat} fontSize={44} fontWeight={700} opacity={scaleProg}>
              CDB / POUPANÇA
            </text>
            <text x={235} y={314} textAnchor="middle" fill={CHALK_COLORS.white} fontFamily={CHALK_FONTS.caveat} fontSize={50} fontWeight={700} opacity={scaleProg}>
              ~1% ao mês
            </text>
          </g>

          {/* Prato Direito pesado: Financiamento 2% a 3% a.m. */}
          <g transform={`translate(0 ${rightY})`}>
            <line x1={1060} y1={140} x2={1060} y2={220} stroke={CHALK_COLORS.muted} strokeWidth={3} opacity={scaleProg} />
            <RoughPaths paths={scaleGeo.rightPan} progress={scaleProg} fillOpacity={0.26} />
            <text x={1065} y={264} textAnchor="middle" fill="#FF7B7B" fontFamily={CHALK_FONTS.caveat} fontSize={44} fontWeight={700} opacity={scaleProg}>
              FINANCIAMENTO
            </text>
            <text x={1065} y={308} textAnchor="middle" fill={CHALK_COLORS.white} fontFamily={CHALK_FONTS.caveat} fontSize={48} fontWeight={700} opacity={scaleProg}>
              2% a 3% ao mês
            </text>
            <text x={1065} y={342} textAnchor="middle" fill={CHALK_COLORS.yellow} fontFamily={CHALK_FONTS.patrick} fontSize={26} opacity={scaleProg}>
              (27% a 42% ao ano!)
            </text>
          </g>
        </svg>
      </div>

      {/* ChalkInteractiveBox amarela: Regra de Ouro */}
      <div style={{ marginTop: 24 }}>
        <ChalkInteractiveBox
          variant="yellow"
          icon="target"
          explode
          startFrame={F_REGRA}
          width={1420}
          height={144}
          badge="REGRA DE OURO DA MATEMÁTICA FRIA"
          title="DEIXE UMA MINI-RESERVA (R$ 2.000 A R$ 3.000)"
          subtitle="E ataque a dívida do financiamento com TODO o resto que sobrar!"
          seed={4020}
        />
      </div>
    </ChalkClipShell>
  );
};
