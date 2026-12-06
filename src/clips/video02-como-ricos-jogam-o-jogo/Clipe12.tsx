import React from 'react';
import { ChalkChart } from '../../components/ChalkChart';
import { ChalkText } from '../../components/ChalkText';
import { ChalkBox, ChalkClipShell, ChalkStamp } from '../../components/ChalkPrimitives';
import { CHALK_COLORS, CHALK_FONTS, ClipAudioTimestamps, getWordFrame } from '../../components/chalkTheme';
import rawTs from '../../data/video02-como-ricos-jogam-o-jogo/clipe12_timestamps.json';

const ts = rawTs as ClipAudioTimestamps;
export const VIDEO02_CLIPE12_FRAMES = ts.durationInFrames;

const F_TRES = getWordFrame(ts.words, 'tres', { fallback: 180 });
const F_SEIS = getWordFrame(ts.words, 'seis', { fallback: 360 });
const F_OPOSTO = getWordFrame(ts.words, 'oposto', { fallback: 780 });
const F_DIFERENCA = getWordFrame(ts.words, 'diferenca', { fallback: 1020 });

export const Clipe12: React.FC = () => {
  return (
    <ChalkClipShell timestamps={ts} chapterTag="PARTE 2 • 12/18 • INFLAÇÃO DO ESTILO DE VIDA">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 8 }}>
        <ChalkText
          text="A Armadilha Mais Silenciosa: Estilo de Vida"
          startFrame={14}
          durationFrames={34}
          font="caveat"
          size={70}
          color={CHALK_COLORS.yellow}
          underline
          underlineWidth={920}
          seed={3200}
        />
        <ChalkStamp
          text="TRAVE O CUSTO DE VIDA!"
          startFrame={F_OPOSTO}
          color="#39FF9E"
          rotate={-4}
          size={38}
          width={430}
          height={82}
          seed={3210}
        />
      </div>

      {/* Gráfico de Renda vs Custo de Vida (encostando no início e depois abrindo a boca da Margem de Investimento) */}
      <div style={{ display: 'flex', justifyContent: 'center', marginTop: 10 }}>
        <ChalkChart
          width={1580}
          height={525}
          title="Renda Subindo vs. Custo de Vida Travado"
          xLabels={['Ano 1', 'Ano 2', 'Ano 3', 'Ano 4', 'Ano 5', 'Ano 6']}
          yMax={11000}
          yTicks={4}
          yFormatter={(v) => `R$ ${Math.round(v / 1000)}k`}
          axesStartFrame={F_TRES - 40}
          axesDurationFrames={30}
          seed={3220}
          series={[
            {
              id: 'renda',
              label: 'Sua Renda (Subindo)',
              color: '#39FF9E',
              values: [3000, 3000, 6000, 6000, 9000, 10000],
              type: 'area',
              strokeWidth: 5.5,
              startFrame: F_TRES,
              endFrame: F_OPOSTO + 160,
              endLabel: 'R$ 10k',
            },
            {
              id: 'custo_comum',
              label: 'Custo Comum (Sem margem)',
              color: '#FF5C5C',
              values: [3000, 3000, 6000, 6000, 6000, 6000],
              type: 'line',
              strokeWidth: 4.2,
              startFrame: F_SEIS - 20,
              endFrame: F_OPOSTO + 40,
              endLabel: 'Travado!',
            },
            {
              id: 'custo_inteligente',
              label: 'Custo Travado (Constrói Riqueza)',
              color: CHALK_COLORS.peach,
              values: [3000, 3000, 3600, 3800, 4000, 4200],
              type: 'line',
              strokeWidth: 5,
              startFrame: F_OPOSTO,
              endFrame: F_DIFERENCA + 120,
              endLabel: 'R$ 4,2k',
            },
          ]}
          annotations={[
            {
              seriesId: 'renda',
              pointIndex: 4,
              label: 'MARGEM DE INVESTIMENTO (+R$ 5k/mês!)',
              startFrame: F_DIFERENCA - 10,
              color: CHALK_COLORS.yellow,
              offset: [-390, 95],
            },
          ]}
        />
      </div>

      <div style={{ display: 'flex', justifyContent: 'center', marginTop: 4 }}>
        <ChalkBox width={1360} height={88} startFrame={F_DIFERENCA} color={CHALK_COLORS.yellow} seed={3230} padding="12px 26px">
          <div style={{ fontFamily: CHALK_FONTS.caveat, fontSize: 44, fontWeight: 700, color: CHALK_COLORS.yellow, textAlign: 'center', filter: 'url(#chalk-text-texture)' }}>
            Riqueza = (O Que Você Ganha − O Que Você Gasta) × Tempo
          </div>
        </ChalkBox>
      </div>
    </ChalkClipShell>
  );
};
