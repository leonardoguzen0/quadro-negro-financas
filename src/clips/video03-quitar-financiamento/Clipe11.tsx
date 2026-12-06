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
    const axisY = roughGen.line(90, 32, 90, 425, { stroke: CHALK_COLORS.white, strokeWidth: 4, seed: 4101 });
    const axisX = roughGen.line(90, 425, 1520, 425, { stroke: CHALK_COLORS.white, strokeWidth: 4, seed: 4102 });
    // Linha irregular (montanha-russa) contida entre y=245 e y=365
    const volatileLine = roughGen.curve(
      [
        [105, 360],
        [285, 255],
        [455, 355],
        [640, 240],
        [820, 345],
        [1015, 255],
        [1205, 350],
        [1415, 275],
      ],
      { stroke: '#FF7B7B', strokeWidth: 6.5, roughness: 1.7, seed: 4103 },
    );
    // Linha reta verde sólida subindo de (105, 395) até (1470, 62)
    const straightLine = roughGen.line(105, 395, 1470, 62, {
      stroke: CHALK_COLORS.green,
      strokeWidth: 8.5,
      roughness: 1.3,
      seed: 4104,
    });
    const arrowHead = roughGen.linearPath(
      [
        [1430, 52],
        [1478, 60],
        [1446, 98],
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

      {/* Gráfico comparativo centralizado com legendas em zonas 100% livres */}
      <div style={{ position: 'relative', width: 1580, height: 460, margin: '18px auto 0' }}>
        <svg width={1580} height={460} viewBox="0 0 1580 460" style={{ overflow: 'visible' }}>
          <RoughPaths paths={chartGeo.axes} progress={axesProg} />
          <RoughPaths paths={chartGeo.volatile} progress={volatileProg} />
          <RoughPaths paths={chartGeo.straight} progress={straightProg} />

          {/* Legenda verde no espaço aberto superior esquerdo (bem acima da reta) */}
          <g opacity={straightProg}>
            <rect x={128} y={40} width={915} height={118} rx={12} fill="rgba(12, 36, 26, 0.76)" stroke={CHALK_COLORS.green} strokeWidth={2.2} />
            <text x={156} y={96} fill={CHALK_COLORS.green} fontFamily={CHALK_FONTS.caveat} fontSize={48} fontWeight={700}>
              AMORTIZAR: +27% a +40% ao ano GARANTIDO!
            </text>
            <text x={156} y={138} fill={CHALK_COLORS.yellow} fontFamily={CHALK_FONTS.patrick} fontSize={28}>
              ✓ Risco Zero   •   ✓ Livre de Imposto de Renda
            </text>
          </g>

          {/* Legenda vermelha posicionada abaixo da montanha-russa (zona livre inferior direita) */}
          <g opacity={volatileProg}>
            <rect x={785} y={356} width={715} height={56} rx={10} fill="rgba(48, 16, 20, 0.8)" stroke="#FF7B7B" strokeWidth={2} />
            <text x={1142} y={395} textAnchor="middle" fill="#FF8A8A" fontFamily={CHALK_FONTS.caveat} fontSize={40} fontWeight={700}>
              Ações / Cripto: Alto Risco + Imposto de Renda
            </text>
          </g>
        </svg>
      </div>

      <div style={{ marginTop: 22, display: 'flex', justifyContent: 'center' }}>
        <ChalkInteractiveBox
          variant="green"
          icon="check"
          explode
          startFrame={F_MELHOR - 12}
          width={1580}
          height={140}
          title="QUITAR DÍVIDA CARA É O MELHOR INVESTIMENTO QUE EXISTE"
          subtitle="Nenhum gestor garante 35% ao ano líquido de IR sem risco pesado."
          seed={4120}
        />
      </div>
    </ChalkClipShell>
  );
};
