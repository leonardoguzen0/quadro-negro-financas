import React, { useMemo } from 'react';
import { useCurrentFrame } from 'remotion';
import { ChalkChart } from '../../components/ChalkChart';
import { ChalkText } from '../../components/ChalkText';
import { ChalkShark } from '../../components/ChalkShark';
import { SfxEvent } from '../../components/SfxEvent';
import {
  ChalkClipShell,
  ChalkStamp,
  roughGen,
  RoughPaths,
  useDrawProgress,
} from '../../components/ChalkPrimitives';
import {
  CHALK_COLORS,
  CHALK_FONTS,
  ClipAudioTimestamps,
  getWordFrame,
} from '../../components/chalkTheme';
import rawTs from '../../data/video01-verdade-sobre-dinheiro/clipe17_timestamps.json';

const ts = rawTs as ClipAudioTimestamps;
export const VIDEO01_CLIPE17_FRAMES = ts.durationInFrames;

const F_META = getWordFrame(ts.words, 'meta', { fallback: 360 });
const F_DOIS = getWordFrame(ts.words, 'dois', { fallback: 540 });
const F_BRASIL = getWordFrame(ts.words, 'Brasil', { fallback: 820 });
const F_SERRANDO = getWordFrame(ts.words, 'serrando', { fallback: 1120 });

export const Clipe17: React.FC = () => {
  const frame = useCurrentFrame();

  const rulerProg = useDrawProgress(25, 34);
  const sawProg = useDrawProgress(F_META - 15, 28);
  const sawMotion = frame >= F_META ? Math.sin((frame - F_META) * 0.45) * 18 : 0;

  const geo = useMemo(() => {
    const ruler = roughGen.rectangle(20, 48, 720, 74, {
      stroke: CHALK_COLORS.yellow,
      strokeWidth: 4,
      fill: CHALK_COLORS.yellow,
      fillStyle: 'hachure',
      hachureGap: 18,
      seed: 1701,
    });
    // Serrote desenhado em giz cortando a régua
    const blade = roughGen.polygon(
      [
        [520, 22],
        [635, 165],
        [590, 185],
        [485, 42],
      ],
      { stroke: '#FF5C5C', strokeWidth: 4, fill: '#FF5C5C', fillStyle: 'hachure', hachureGap: 9, seed: 1705 },
    );
    const handle = roughGen.rectangle(442, 4, 80, 46, {
      stroke: CHALK_COLORS.peach,
      strokeWidth: 4,
      seed: 1706,
    });
    return {
      ruler: roughGen.toPaths(ruler),
      saw: [...roughGen.toPaths(blade), ...roughGen.toPaths(handle)],
    };
  }, []);

  return (
    <ChalkClipShell timestamps={ts} chapterTag="17/18 • A META OFICIAL DE INFLAÇÃO">
      <SfxEvent sfx="chalk_write" from={20} />
      <SfxEvent sfx="alert_drop" from={F_META} />
      <SfxEvent sfx="whoosh" from={F_BRASIL} />
      <SfxEvent sfx="crack" from={F_SERRANDO} />
      <ChalkShark pose="bravo" x={865} y={18} size={215} delay={F_META} />
      {/* Cabeçalho com a régua sendo serrada + carimbo META DE INFLAÇÃO */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 8 }}>
        <div>
          <ChalkText
            text="Não É Acidente — É Meta Oficial"
            startFrame={20}
            durationFrames={34}
            font="caveat"
            size={68}
            color={CHALK_COLORS.yellow}
          />
          <svg width={760} height={155} viewBox="0 0 760 190" style={{ overflow: 'visible', marginTop: 4 }}>
            <RoughPaths paths={geo.ruler} progress={rulerProg} />
            <text x={240} y={98} textAnchor="middle" fill={CHALK_COLORS.white} fontFamily={CHALK_FONTS.caveat} fontSize={42} fontWeight={700} opacity={rulerProg}>
              RÉGUA DO SEU DINHEIRO
            </text>
            <g transform={`translate(${sawMotion}, ${sawMotion * 0.4})`}>
              <RoughPaths paths={geo.saw} progress={sawProg} />
            </g>
          </svg>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 18 }}>
          <ChalkStamp
            text="META DE INFLAÇÃO"
            startFrame={F_META}
            color="#FF5C5C"
            rotate={-5}
            size={48}
            width={430}
            height={94}
            seed={1710}
          />
          <ChalkText
            text="Serrada de propósito, todos os anos."
            startFrame={F_SERRANDO - 20}
            durationFrames={30}
            font="patrick"
            size={32}
            color={CHALK_COLORS.coral}
            align="right"
          />
        </div>
      </div>

      {/* Gráfico de queda do poder de compra: Exterior (2% a.a.) vs Brasil (5% a.a.) */}
      <div style={{ display: 'flex', justifyContent: 'center', marginTop: -8 }}>
        <ChalkChart
          width={1540}
          height={495}
          title="Queda do Poder de Compra de R$ 100 Parados"
          xLabels={['Hoje', '5 anos', '10 anos', '15 anos', '25 anos', '35 anos']}
          yMax={110}
          yTicks={4}
          yFormatter={(v) => `${Math.round(v)}%`}
          axesStartFrame={F_DOIS - 30}
          axesDurationFrames={30}
          seed={1720}
          series={[
            {
              id: 'exterior',
              label: 'EUA / Europa (2% a.a.)',
              color: CHALK_COLORS.blue,
              values: [100, 91, 82, 74, 61, 50],
              type: 'line',
              strokeWidth: 4.5,
              startFrame: F_DOIS,
              endFrame: F_DOIS + 125,
              endLabel: '50% (35 anos)',
            },
            {
              id: 'brasil',
              label: 'Brasil (4,5%–5% a.a.)',
              color: '#FF5C5C',
              values: [100, 79, 62, 49, 30, 19],
              type: 'area',
              strokeWidth: 5.5,
              startFrame: F_BRASIL,
              endFrame: F_BRASIL + 135,
              endLabel: '19% (35 anos)',
            },
          ]}
          annotations={[
            {
              seriesId: 'brasil',
              pointIndex: 3,
              label: 'Metade some em < 15 anos!',
              startFrame: F_BRASIL + 85,
              color: CHALK_COLORS.yellow,
              offset: [-80, -110],
            },
          ]}
        />
      </div>
    </ChalkClipShell>
  );
};
