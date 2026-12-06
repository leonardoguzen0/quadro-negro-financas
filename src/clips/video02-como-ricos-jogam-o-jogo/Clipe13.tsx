import React from 'react';
import { ChalkChart } from '../../components/ChalkChart';
import { ChalkText } from '../../components/ChalkText';
import { ChalkBox, ChalkClipShell, ChalkStamp } from '../../components/ChalkPrimitives';
import { CHALK_COLORS, CHALK_FONTS, ClipAudioTimestamps, getWordFrame } from '../../components/chalkTheme';
import rawTs from '../../data/video02-como-ricos-jogam-o-jogo/clipe13_timestamps.json';

const ts = rawTs as ClipAudioTimestamps;
export const VIDEO02_CLIPE13_FRAMES = ts.durationInFrames;

const F_JUROS = getWordFrame(ts.words, 'compostos', { fallback: 150 });
const F_VIRADA = getWordFrame(ts.words, 'virada', { fallback: 560 });
const F_NEVE = getWordFrame(ts.words, 'neve', { fallback: 1100 });

export const Clipe13: React.FC = () => {
  return (
    <ChalkClipShell timestamps={ts} chapterTag="PARTE 2 • 13/18 • O PONTO DE VIRADA DOS JUROS COMPOSTOS">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 8 }}>
        <ChalkText
          text="A Única Força Que Vence a Inflação"
          startFrame={14}
          durationFrames={34}
          font="caveat"
          size={72}
          color={CHALK_COLORS.yellow}
          underline
          underlineWidth={820}
          seed={3300}
        />
        <ChalkStamp text="PONTO DE VIRADA!" startFrame={F_VIRADA} color="#39FF9E" rotate={-4} size={44} width={380} height={84} seed={3310} />
      </div>

      <div style={{ display: 'flex', justifyContent: 'center', marginTop: 10 }}>
        <ChalkChart
          width={1580}
          height={520}
          title="Curva Exponencial: Seu Esforço vs. Seu Dinheiro Trabalhando"
          xLabels={['Ano 1', 'Ano 4', 'Ano 8', 'Ano 12', 'Ano 18', 'Ano 25']}
          yMax={1000000}
          yTicks={4}
          axesStartFrame={F_JUROS - 20}
          axesDurationFrames={30}
          seed={3320}
          series={[
            {
              id: 'esforco',
              label: 'Seu Esforço (Aportes lineares)',
              color: CHALK_COLORS.blue,
              values: [12000, 48000, 96000, 144000, 216000, 300000],
              type: 'line',
              strokeWidth: 4,
              startFrame: F_JUROS,
              endFrame: F_VIRADA + 40,
              endLabel: 'Aportes',
            },
            {
              id: 'compostos',
              label: 'Seu Dinheiro Trabalhando (Exponencial)',
              color: '#39FF9E',
              values: [13000, 58000, 152000, 315000, 620000, 980000],
              type: 'area',
              strokeWidth: 6,
              startFrame: F_JUROS + 40,
              endFrame: F_NEVE + 90,
              endLabel: 'Exponencial!',
            },
          ]}
          annotations={[
            {
              seriesId: 'compostos',
              pointIndex: 3,
              label: 'PONTO DE VIRADA: Rendimento/mês > Aporte!',
              startFrame: F_VIRADA,
              color: CHALK_COLORS.yellow,
              offset: [-360, -118],
            },
          ]}
        />
      </div>

      <div style={{ display: 'flex', justifyContent: 'center', marginTop: 4 }}>
        <ChalkBox width={1400} height={88} startFrame={F_NEVE - 20} color="#39FF9E" fillHachure seed={3330} padding="12px 26px">
          <div style={{ fontFamily: CHALK_FONTS.caveat, fontSize: 44, fontWeight: 700, color: '#39FF9E', textAlign: 'center', filter: 'url(#chalk-text-texture)' }}>
            Você para de empurrar a bola de neve morro acima — ela passa a crescer sozinha!
          </div>
        </ChalkBox>
      </div>
    </ChalkClipShell>
  );
};
