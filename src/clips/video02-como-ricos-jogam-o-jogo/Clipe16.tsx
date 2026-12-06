import React from 'react';
import { ChalkChart } from '../../components/ChalkChart';
import { ChalkText } from '../../components/ChalkText';
import { ChalkBox, ChalkClipShell } from '../../components/ChalkPrimitives';
import { CHALK_COLORS, CHALK_FONTS, ClipAudioTimestamps, getWordFrame } from '../../components/chalkTheme';
import rawTs from '../../data/video02-como-ricos-jogam-o-jogo/clipe16_timestamps.json';

const ts = rawTs as ClipAudioTimestamps;
export const VIDEO02_CLIPE16_FRAMES = ts.durationInFrames;

const F_QUINHENTOS = getWordFrame(ts.words, 'quinhentos', { fallback: 150 });
const F_CINCO = getWordFrame(ts.words, 'cinco', { fallback: 360 });
const F_TRINTA = getWordFrame(ts.words, 'trinta', { fallback: 780 });
const F_BOLSO = getWordFrame(ts.words, 'bolso', { fallback: 980 });
const F_NOVECENTOS = getWordFrame(ts.words, 'novecentos', { fallback: 1120 });

export const Clipe16: React.FC = () => {
  return (
    <ChalkClipShell timestamps={ts} chapterTag="PARTE 2 • 16/18 • A CONTA REAL NO QUADRO">
      <div style={{ marginTop: 8 }}>
        <ChalkText
          text="Aporte: R$ 500/mês  •  10% a.a. Acima da Inflação"
          startFrame={F_QUINHENTOS - 25}
          durationFrames={38}
          font="caveat"
          size={68}
          color={CHALK_COLORS.yellow}
          underline
          underlineWidth={1020}
          seed={3600}
        />
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 32, marginTop: 14 }}>
        {/* Gráfico de 30 anos */}
        <ChalkChart
          width={1180}
          height={585}
          title="Evolução Real em 30 Anos"
          xLabels={['Ano 0', 'Ano 5', 'Ano 10', 'Ano 20', 'Ano 30']}
          yMax={1250000}
          yTicks={4}
          axesStartFrame={F_CINCO - 40}
          axesDurationFrames={30}
          seed={3610}
          series={[
            {
              id: 'bolso',
              label: 'Dinheiro do seu bolso',
              color: CHALK_COLORS.blue,
              values: [0, 30000, 60000, 120000, 180000],
              type: 'line',
              strokeWidth: 4.5,
              startFrame: F_CINCO,
              endFrame: F_TRINTA,
              endLabel: 'R$ 180k',
            },
            {
              id: 'total',
              label: 'Total com Juros Compostos',
              color: '#39FF9E',
              values: [0, 38000, 102000, 379000, 1130000],
              type: 'area',
              strokeWidth: 6,
              startFrame: F_CINCO + 25,
              endFrame: F_TRINTA + 110,
              endLabel: 'R$ 1,1M+',
            },
          ]}
          annotations={[
            {
              seriesId: 'total',
              pointIndex: 2,
              label: 'Ano 10: ~R$ 102k',
              startFrame: F_CINCO + 95,
              color: CHALK_COLORS.peach,
              offset: [-190, -85],
            },
            {
              seriesId: 'total',
              pointIndex: 3,
              label: 'Ano 20: ~R$ 379k',
              startFrame: F_TRINTA - 65,
              color: CHALK_COLORS.yellow,
              offset: [-230, -95],
            },
          ]}
        />

        {/* Coluna lateral de destaque dos números */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 24, width: 495 }}>
          <ChalkBox width={490} height={158} startFrame={F_BOLSO - 20} color={CHALK_COLORS.blue} seed={3620} padding="18px 28px">
            <div style={{ filter: 'url(#chalk-text-texture)' }}>
              <div style={{ fontFamily: CHALK_FONTS.patrick, fontSize: 27, color: CHALK_COLORS.cream }}>
                DINHEIRO DO SEU BOLSO (30 ANOS)
              </div>
              <div style={{ fontFamily: CHALK_FONTS.caveat, fontSize: 72, fontWeight: 700, color: CHALK_COLORS.blue, lineHeight: 1.05 }}>
                R$ 180 MIL
              </div>
            </div>
          </ChalkBox>

          <ChalkBox width={490} height={175} startFrame={F_NOVECENTOS - 15} color="#39FF9E" fillHachure seed={3621} padding="18px 28px">
            <div style={{ filter: 'url(#chalk-text-texture)' }}>
              <div style={{ fontFamily: CHALK_FONTS.patrick, fontSize: 27, color: CHALK_COLORS.white }}>
                SÓ DE JUROS COMPOSTOS
              </div>
              <div style={{ fontFamily: CHALK_FONTS.caveat, fontSize: 78, fontWeight: 700, color: '#39FF9E', lineHeight: 1.02 }}>
                + R$ 950 MIL
              </div>
              <div style={{ fontFamily: CHALK_FONTS.patrick, fontSize: 24, color: CHALK_COLORS.yellow }}>
                84% veio do tempo trabalhando!
              </div>
            </div>
          </ChalkBox>

          <ChalkBox width={490} height={148} startFrame={F_TRINTA + 20} color={CHALK_COLORS.yellow} seed={3622} padding="16px 28px">
            <div style={{ filter: 'url(#chalk-text-texture)' }}>
              <div style={{ fontFamily: CHALK_FONTS.patrick, fontSize: 26, color: CHALK_COLORS.cream }}>
                PATRIMÔNIO REAL FINAL
              </div>
              <div style={{ fontFamily: CHALK_FONTS.caveat, fontSize: 72, fontWeight: 700, color: CHALK_COLORS.yellow, lineHeight: 1.05 }}>
                R$ 1,1 MILHÃO+
              </div>
            </div>
          </ChalkBox>
        </div>
      </div>
    </ChalkClipShell>
  );
};
