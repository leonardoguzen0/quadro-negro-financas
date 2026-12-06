import React, { useMemo } from 'react';
import { ChalkChart } from '../../components/ChalkChart';
import { ChalkText } from '../../components/ChalkText';
import { ChalkShark } from '../../components/ChalkShark';
import { SfxEvent } from '../../components/SfxEvent';
import {
  ChalkBox,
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
import rawTs from '../../data/video01-verdade-sobre-dinheiro/clipe11_timestamps.json';

const ts = rawTs as ClipAudioTimestamps;
export const VIDEO01_CLIPE11_FRAMES = ts.durationInFrames;

const F_CEM = getWordFrame(ts.words, 'cem', { fallback: 120 });
const F_CINQUENTA = getWordFrame(ts.words, 'cinquenta', { occurrence: 1, fallback: 280 });
const F_PRECOS = getWordFrame(ts.words, 'precos', { fallback: 610 });
const F_REI = getWordFrame(ts.words, 'rei', { fallback: 980 });

export const Clipe11: React.FC = () => {
  const vaultProg = useDrawProgress(F_CEM - 20, 34);
  const receiptsProg = useDrawProgress(F_CEM + 20, 38);
  const fakeProg = useDrawProgress(F_CINQUENTA - 15, 36);

  const geo = useMemo(() => {
    const vault = roughGen.rectangle(45, 95, 290, 290, {
      stroke: CHALK_COLORS.yellow,
      strokeWidth: 4.5,
      fill: CHALK_COLORS.yellow,
      fillStyle: 'hachure',
      hachureGap: 14,
      seed: 1101,
    });

    // 100 recibos legítimos (brancos/amarelos)
    const realSlips = Array.from({ length: 6 }, (_, i) =>
      roughGen.rectangle(430, 330 - i * 28, 250, 44, {
        stroke: CHALK_COLORS.cream,
        strokeWidth: 3.2,
        seed: 1110 + i,
      }),
    );

    // 50 recibos extras brilhando em vermelho
    const fakeSlips = Array.from({ length: 4 }, (_, i) =>
      roughGen.rectangle(430, 155 - i * 28, 250, 44, {
        stroke: '#FF5C5C',
        strokeWidth: 3.8,
        fill: '#FF5C5C',
        fillStyle: 'hachure',
        hachureGap: 10,
        seed: 1120 + i,
      }),
    );

    return {
      vault: roughGen.toPaths(vault),
      realSlips: realSlips.flatMap((s) => roughGen.toPaths(s)),
      fakeSlips: fakeSlips.flatMap((s) => roughGen.toPaths(s)),
    };
  }, []);

  return (
    <ChalkClipShell timestamps={ts} chapterTag="11/18 • CRIANDO DINHEIRO DO NADA">
      <SfxEvent sfx="chalk_write" from={20} />
      <SfxEvent sfx="alert_drop" from={F_CINQUENTA} />
      <SfxEvent sfx="whoosh" from={F_PRECOS} />
      <SfxEvent sfx="pop" from={F_REI - 15} />
      <ChalkShark pose="gritando_surpreso" x={1520} y={-10} size={225} delay={F_CINQUENTA} />
      <div style={{ marginTop: 14 }}>
        <ChalkText
          text="100 Quilos de Ouro  ➔  150 Recibos no Mercado"
          startFrame={20}
          durationFrames={34}
          font="caveat"
          size={72}
          color={CHALK_COLORS.yellow}
          underline
          underlineWidth={980}
          seed={1100}
        />
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 22, gap: 28 }}>
        {/* Esquerda: Cofre 100 Ouros vs Pilha 150 Recibos */}
        <div style={{ position: 'relative', width: 760, height: 550 }}>
          <svg width={740} height={470} viewBox="20 30 700 410" style={{ overflow: 'visible' }}>
            <RoughPaths paths={geo.vault} progress={vaultProg} />
            <text x={190} y={225} textAnchor="middle" fill={CHALK_COLORS.yellow} fontFamily={CHALK_FONTS.caveat} fontSize={62} fontWeight={700} opacity={vaultProg}>
              100 OUROS
            </text>
            <text x={190} y={272} textAnchor="middle" fill={CHALK_COLORS.cream} fontFamily={CHALK_FONTS.patrick} fontSize={28} opacity={vaultProg}>
              No cofre físico
            </text>

            <RoughPaths paths={geo.realSlips} progress={receiptsProg} />
            <RoughPaths paths={geo.fakeSlips} progress={fakeProg} />

            <text x={555} y={420} textAnchor="middle" fill={CHALK_COLORS.white} fontFamily={CHALK_FONTS.caveat} fontSize={48} fontWeight={700} opacity={receiptsProg}>
              150 RECIBOS
            </text>
          </svg>

          <div style={{ position: 'absolute', left: 390, top: 38 }}>
            <ChalkStamp
              text="50 CRIADOS DO NADA"
              startFrame={F_CINQUENTA}
              color="#FF5C5C"
              rotate={-6}
              size={34}
              width={355}
              height={76}
              seed={1130}
            />
          </div>

          <ChalkBox width={720} height={106} startFrame={F_REI - 15} color={CHALK_COLORS.lavender} fillHachure seed={1135} padding="12px 24px">
            <div style={{ fontFamily: CHALK_FONTS.caveat, fontSize: 42, fontWeight: 700, color: CHALK_COLORS.lavender, filter: 'url(#chalk-text-texture)' }}>
              1694 • Rei da Inglaterra: &ldquo;Eu quero esse poder para mim.&rdquo;
            </div>
          </ChalkBox>
        </div>

        {/* Direita: Gráfico de preços subindo rapidamente */}
        <div style={{ width: 920 }}>
          <ChalkChart
            width={910}
            height={520}
            title="Preços na Cidade (Sem Lastro Extra)"
            xLabels={['Ano 1', 'Ano 2', 'Ano 3', 'Ano 4', 'Ano 5']}
            yMax={220}
            yTicks={4}
            yFormatter={(v) => `${Math.round(v)}%`}
            axesStartFrame={F_PRECOS - 25}
            axesDurationFrames={28}
            seed={1140}
            series={[
              {
                id: 'precos',
                label: 'Índice de Preços',
                color: '#FF5C5C',
                values: [100, 112, 134, 168, 205],
                type: 'area',
                strokeWidth: 5,
                startFrame: F_PRECOS,
                endFrame: F_PRECOS + 140,
                endLabel: '+105%',
              },
            ]}
            annotations={[
              {
                seriesId: 'precos',
                pointIndex: 3,
                label: 'Inflação disparando!',
                startFrame: F_PRECOS + 85,
                color: CHALK_COLORS.yellow,
                offset: [-230, -70],
              },
            ]}
          />
        </div>
      </div>
    </ChalkClipShell>
  );
};
