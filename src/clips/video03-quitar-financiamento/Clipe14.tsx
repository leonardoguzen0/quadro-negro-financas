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
import rawTs from '../../data/video03-quitar-financiamento/clipe14_timestamps.json';

const ts = rawTs as ClipAudioTimestamps;
export const VIDEO03_CLIPE14_FRAMES = ts.durationInFrames;

const F_VIRA = getWordFrame(ts.words, 'volante', { fallback: 480 });
const F_INVESTIR = getWordFrame(ts.words, '1151', { fallback: 760 });
const F_PATRIMONIO = getWordFrame(ts.words, 'patrimonio', { fallback: 980 });

export const Clipe14: React.FC = () => {
  const frame = useCurrentFrame();

  const stoneProg = useDrawProgress(20, 26);
  const breakProg = interpolate(frame, [F_VIRA - 10, F_VIRA + 26], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });
  const arrowProg = useDrawProgress(F_INVESTIR - 15, 28);

  const geo = useMemo(() => {
    const leftHalf = roughGen.polygon(
      [
        [80, 240],
        [110, 106],
        [218, 66],
        [285, 145],
        [262, 240],
      ],
      { stroke: '#FF7B7B', strokeWidth: 4.5, roughness: 1.5, seed: 4401 },
    );
    const rightHalf = roughGen.polygon(
      [
        [305, 72],
        [418, 112],
        [446, 240],
        [284, 240],
        [308, 145],
      ],
      { stroke: '#FF7B7B', strokeWidth: 4.5, roughness: 1.5, seed: 4402 },
    );
    const crack = roughGen.linearPath(
      [
        [272, 58],
        [296, 136],
        [266, 188],
        [290, 252],
      ],
      { stroke: CHALK_COLORS.yellow, strokeWidth: 7, seed: 4403 },
    );
    const flowArrow = roughGen.curve(
      [
        [520, 168],
        [720, 128],
        [910, 168],
      ],
      { stroke: CHALK_COLORS.green, strokeWidth: 8, roughness: 1.5, seed: 4405 },
    );
    const flowHead = roughGen.linearPath(
      [
        [876, 142],
        [916, 169],
        [874, 194],
      ],
      { stroke: CHALK_COLORS.green, strokeWidth: 8, seed: 4406 },
    );
    const wealthBox = roughGen.rectangle(956, 60, 520, 224, {
      stroke: CHALK_COLORS.green,
      strokeWidth: 4.5,
      roughness: 1.5,
      seed: 4407,
    });
    return {
      leftHalf: roughGen.toPaths(leftHalf),
      rightHalf: roughGen.toPaths(rightHalf),
      crack: roughGen.toPaths(crack),
      arrow: [...roughGen.toPaths(flowArrow), ...roughGen.toPaths(flowHead)],
      wealth: roughGen.toPaths(wealthBox),
    };
  }, []);

  const splitOffset = interpolate(breakProg, [0, 1], [0, 30]);

  return (
    <ChalkClipShell
      timestamps={ts}
      chapterTag="14/16 • O EFEITO SECRETO: LIBERDADE"
      background="06_lousa_bordas_financas.jpg"
    >
      <SfxEvent sfx="crack" from={F_VIRA - 6} />
      <SfxEvent sfx="cash_ding" from={F_INVESTIR} />

      <div style={{ marginTop: 22, textAlign: 'center' }}>
        <ChalkText
          text="O GANHO QUE NENHUMA CALCULADORA MOSTRA: PAZ MENTAL"
          startFrame={8}
          durationFrames={30}
          font="caveat"
          size={74}
          weight={700}
          color={CHALK_COLORS.yellow}
          align="center"
        />
      </div>

      {/* Ilustração centralizada: Pedra 60 MESES quebrando -> Seta -> R$ 1.151/mês investidos */}
      <div style={{ position: 'relative', width: 1540, height: 370, margin: '34px auto 0' }}>
        <svg width={1540} height={370} viewBox="0 0 1540 370" style={{ overflow: 'visible' }}>
          <g transform={`translate(${-splitOffset} ${splitOffset * 0.3}) rotate(${-splitOffset * 0.2} 220 180)`}>
            <RoughPaths paths={geo.leftHalf} progress={stoneProg} />
          </g>
          <g transform={`translate(${splitOffset} ${splitOffset * 0.3}) rotate(${splitOffset * 0.2} 340 180)`}>
            <RoughPaths paths={geo.rightHalf} progress={stoneProg} />
          </g>
          <RoughPaths paths={geo.crack} progress={breakProg} />

          {/* Rótulo legível com fundo escuro suave sobre a pedra */}
          <g opacity={stoneProg}>
            <rect x={144} y={136} width={240} height={64} rx={10} fill="rgba(22, 16, 18, 0.84)" />
            <text x={264} y={184} textAnchor="middle" fill={CHALK_COLORS.white} fontFamily={CHALK_FONTS.caveat} fontSize={54} fontWeight={700}>
              60 MESES
            </text>
            <text x={264} y={306} textAnchor="middle" fill={breakProg > 0.5 ? CHALK_COLORS.green : '#FF9E9E'} fontFamily={CHALK_FONTS.patrick} fontSize={28}>
              {breakProg > 0.5 ? '✓ CORRENTE QUEBRADA!' : 'CORRENTE NO TORNOZELO'}
            </text>
          </g>

          {/* Seta verde */}
          <RoughPaths paths={geo.arrow} progress={arrowProg} />
          <text
            x={716}
            y={108}
            textAnchor="middle"
            fill={CHALK_COLORS.yellow}
            fontFamily={CHALK_FONTS.patrick}
            fontSize={29}
            opacity={arrowProg}
          >
            3 ANOS ANTES DO PREVISTO
          </text>

          {/* Caixa de patrimônio com fundo limpo */}
          <rect x={958} y={62} width={516} height={220} rx={12} fill="rgba(14, 44, 32, 0.68)" opacity={arrowProg} />
          <RoughPaths paths={geo.wealth} progress={arrowProg} />
          <text x={1216} y={128} textAnchor="middle" fill={CHALK_COLORS.yellow} fontFamily={CHALK_FONTS.patrick} fontSize={28} opacity={arrowProg}>
            AGORA SOBRA LIMPO PRA VOCÊ:
          </text>
          <text x={1216} y={204} textAnchor="middle" fill={CHALK_COLORS.green} fontFamily={CHALK_FONTS.caveat} fontSize={82} fontWeight={700} opacity={arrowProg}>
            +R$ 1.151 / mês
          </text>
          <text x={1216} y={252} textAnchor="middle" fill={CHALK_COLORS.white} fontFamily={CHALK_FONTS.patrick} fontSize={26} opacity={arrowProg}>
            INVESTIDOS NO SEU PATRIMÔNIO
          </text>
        </svg>
      </div>

      <div style={{ marginTop: 24, display: 'flex', justifyContent: 'center' }}>
        <ChalkInteractiveBox
          variant="green"
          icon="spark"
          explode
          startFrame={F_PATRIMONIO - 30}
          width={1580}
          height={142}
          title="DE DEVEDOR DO BANCO A CONSTRUTOR DE PATRIMÔNIO"
          subtitle="Você usa o mesmo hábito mensal que pagava juros para multiplicar o seu próprio dinheiro."
          seed={4420}
        />
      </div>
    </ChalkClipShell>
  );
};
