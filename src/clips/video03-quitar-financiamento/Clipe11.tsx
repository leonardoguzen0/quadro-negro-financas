import React, { useMemo } from 'react';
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
import rawTs from '../../data/video03-quitar-financiamento/clipe11_timestamps.json';

const ts = rawTs as ClipAudioTimestamps;
export const VIDEO03_CLIPE11_FRAMES = ts.durationInFrames;

const F_RISCO = getWordFrame(ts.words, 'bolsa', { fallback: 140 });
const F_GARANTIDO = getWordFrame(ts.words, 'antecipa', { fallback: 650 });
const F_MELHOR = getWordFrame(ts.words, 'melhor', { occurrence: 0, fallback: 880 });

export const Clipe11: React.FC = () => {
  const axesProg = useDrawProgress(F_RISCO - 20, 24);
  const volatileProg = useDrawProgress(F_RISCO + 10, 48);
  const straightProg = useDrawProgress(F_GARANTIDO - 10, 44);

  const chartGeo = useMemo(() => {
    const axisY = roughGen.line(110, 40, 110, 415, { stroke: CHALK_COLORS.white, strokeWidth: 4, seed: 4101 });
    const axisX = roughGen.line(110, 415, 1340, 415, { stroke: CHALK_COLORS.white, strokeWidth: 4, seed: 4102 });
    const volatileLine = roughGen.curve(
      [
        [120, 380],
        [270, 240],
        [410, 355],
        [570, 180],
        [720, 320],
        [890, 210],
        [1040, 360],
        [1220, 250],
      ],
      { stroke: '#FF7B7B', strokeWidth: 6.5, roughness: 1.7, seed: 4103 },
    );
    const straightLine = roughGen.line(120, 385, 1290, 72, {
      stroke: CHALK_COLORS.green,
      strokeWidth: 8.5,
      roughness: 1.3,
      seed: 4104,
    });
    const arrowHead = roughGen.linearPath(
      [
        [1250, 62],
        [1296, 70],
        [1266, 108],
      ],
      { stroke: CHALK_COLORS.green, strokeWidth: 7.5, seed: 4105 },
    );
    return {
      axes: [...roughGen.toPaths(axisY), ...roughGen.toPaths(axisX)],
      volatile: roughGen.toPaths(volatileLine),
      straight: [...roughGen.toPaths(straightLine), ...roughGen.toPaths(arrowHead)],
    };
  }, []);

  return (
    <ChalkClipShell
      timestamps={ts}
      chapterTag="11/16 • OBJEÇÃO #2: AÇÕES OU CRIPTO?"
      background="04_lousa_grade_quadriculada.jpg"
    >
      <SfxEvent sfx="whoosh" from={F_RISCO} />
      <SfxEvent sfx="pop" from={F_GARANTIDO} />
      <SfxEvent sfx="cash_ding" from={F_MELHOR} />

      {/* Tubarão: 08_desconfiado_oculos -> 06_positivo_joinha */}
      <SharkSwap
        poseA="desconfiado_oculos"
        poseB="positivo_joinha"
        switchFrame={F_GARANTIDO}
        x={1485}
        y={500}
        size={265}
        delay={8}
      />

      <div style={{ marginTop: 14, textAlign: 'center' }}>
        <ChalkText
          text='OBJEÇÃO #2: "NÃO É MELHOR INVESTIR EM AÇÕES OU CRIPTO?"'
          startFrame={6}
          durationFrames={30}
          font="caveat"
          size={72}
          weight={700}
          color={CHALK_COLORS.yellow}
          align="center"
        />
      </div>

      {/* Gráfico comparativo: Montanha-russa vs Linha reta garantida */}
      <div style={{ position: 'relative', width: 1420, height: 455, marginTop: 22 }}>
        <svg width={1420} height={455} viewBox="0 0 1420 455" style={{ overflow: 'visible' }}>
          <RoughPaths paths={chartGeo.axes} progress={axesProg} />
          <RoughPaths paths={chartGeo.volatile} progress={volatileProg} />
          <RoughPaths paths={chartGeo.straight} progress={straightProg} />

          {/* Rótulo da linha volátil */}
          <text
            x={870}
            y={388}
            fill="#FF8A8A"
            fontFamily={CHALK_FONTS.caveat}
            fontSize={44}
            fontWeight={700}
            opacity={volatileProg}
          >
            Ações / Cripto: Alto Risco + Imposto de Renda
          </text>

          {/* Rótulo da linha garantida */}
          <text
            x={460}
            y={104}
            fill={CHALK_COLORS.green}
            fontFamily={CHALK_FONTS.caveat}
            fontSize={52}
            fontWeight={700}
            opacity={straightProg}
          >
            AMORTIZAR: +27% a +40% ao ano GARANTIDO!
          </text>
          <text
            x={460}
            y={146}
            fill={CHALK_COLORS.yellow}
            fontFamily={CHALK_FONTS.patrick}
            fontSize={30}
            opacity={straightProg}
          >
            ✓ Risco Zero  •  ✓ Livre de Imposto de Renda
          </text>
        </svg>
      </div>

      <div style={{ marginTop: 18 }}>
        <ChalkInteractiveBox
          variant="green"
          icon="check"
          explode
          startFrame={F_MELHOR - 12}
          width={1400}
          height={132}
          title="QUITAR DÍVIDA CARA É O MELHOR INVESTIMENTO QUE EXISTE"
          subtitle="Nenhum gestor garante 35% ao ano líquido de IR sem risco pesado."
          seed={4120}
        />
      </div>
    </ChalkClipShell>
  );
};
