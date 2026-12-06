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
    // Pedra/Peso de 60 meses rachando
    const leftHalf = roughGen.polygon(
      [
        [45, 235],
        [75, 110],
        [175, 70],
        [240, 145],
        [218, 235],
      ],
      { stroke: '#FF7B7B', strokeWidth: 4.5, fill: '#FF7B7B', fillStyle: 'hachure', hachureGap: 14, seed: 4401 },
    );
    const rightHalf = roughGen.polygon(
      [
        [258, 76],
        [368, 115],
        [395, 235],
        [238, 235],
        [262, 145],
      ],
      { stroke: '#FF7B7B', strokeWidth: 4.5, fill: '#FF7B7B', fillStyle: 'hachure', hachureGap: 14, seed: 4402 },
    );
    const crack = roughGen.linearPath(
      [
        [226, 60],
        [250, 136],
        [220, 186],
        [244, 248],
      ],
      { stroke: CHALK_COLORS.yellow, strokeWidth: 7, seed: 4403 },
    );
    const chain = roughGen.line(225, 240, 225, 315, { stroke: CHALK_COLORS.muted, strokeWidth: 5, seed: 4404 });
    const flowArrow = roughGen.curve(
      [
        [460, 175],
        [635, 135],
        [810, 175],
      ],
      { stroke: CHALK_COLORS.green, strokeWidth: 8, roughness: 1.5, seed: 4405 },
    );
    const flowHead = roughGen.linearPath(
      [
        [778, 148],
        [816, 176],
        [776, 200],
      ],
      { stroke: CHALK_COLORS.green, strokeWidth: 8, seed: 4406 },
    );
    const wealthBox = roughGen.rectangle(845, 74, 480, 210, {
      stroke: CHALK_COLORS.green,
      strokeWidth: 4.5,
      fill: CHALK_COLORS.green,
      fillStyle: 'hachure',
      hachureGap: 15,
      seed: 4407,
    });
    return {
      leftHalf: roughGen.toPaths(leftHalf),
      rightHalf: roughGen.toPaths(rightHalf),
      crack: roughGen.toPaths(crack),
      chain: roughGen.toPaths(chain),
      arrow: [...roughGen.toPaths(flowArrow), ...roughGen.toPaths(flowHead)],
      wealth: roughGen.toPaths(wealthBox),
    };
  }, []);

  const splitOffset = interpolate(breakProg, [0, 1], [0, 28]);

  return (
    <ChalkClipShell
      timestamps={ts}
      chapterTag="14/16 • O EFEITO SECRETO: LIBERDADE"
      background="06_lousa_bordas_financas.jpg"
    >
      <SfxEvent sfx="crack" from={F_VIRA - 6} />
      <SfxEvent sfx="cash_ding" from={F_INVESTIR} />

      {/* Tubarão: 14_entediado_sono -> corta para 07_feliz_rindo */}
      <SharkSwap
        poseA="entediado_sono"
        poseB="feliz_rindo"
        switchFrame={F_VIRA}
        x={1475}
        y={490}
        size={270}
        delay={6}
      />

      <div style={{ marginTop: 22, textAlign: 'center' }}>
        <ChalkText
          text="O GANHO QUE NENHUMA CALCULADORA MOSTRA: PAZ MENTAL"
          startFrame={8}
          durationFrames={30}
          font="caveat"
          size={72}
          weight={700}
          color={CHALK_COLORS.yellow}
          align="center"
        />
      </div>

      {/* Ilustração: Pedra 60 MESES quebrando -> Seta -> R$ 1.151/mês investidos para você */}
      <div style={{ position: 'relative', width: 1380, height: 360, marginTop: 36, marginLeft: 40 }}>
        <svg width={1380} height={360} viewBox="0 0 1380 360" style={{ overflow: 'visible' }}>
          {/* Pedra 60 MESES se partindo ao meio */}
          <g transform={`translate(${-splitOffset} ${splitOffset * 0.35}) rotate(${-splitOffset * 0.25} 180 180)`}>
            <RoughPaths paths={geo.leftHalf} progress={stoneProg} fillOpacity={0.22} />
          </g>
          <g transform={`translate(${splitOffset} ${splitOffset * 0.35}) rotate(${splitOffset * 0.25} 300 180)`}>
            <RoughPaths paths={geo.rightHalf} progress={stoneProg} fillOpacity={0.22} />
          </g>
          <RoughPaths paths={geo.crack} progress={breakProg} />
          <g opacity={1 - breakProg * 0.8}>
            <RoughPaths paths={geo.chain} progress={stoneProg} />
          </g>

          <text
            x={222}
            y={178}
            textAnchor="middle"
            fill={CHALK_COLORS.white}
            fontFamily={CHALK_FONTS.caveat}
            fontSize={52}
            fontWeight={700}
            opacity={stoneProg}
          >
            60 MESES
          </text>
          <text
            x={222}
            y={216}
            textAnchor="middle"
            fill="#FF9E9E"
            fontFamily={CHALK_FONTS.patrick}
            fontSize={24}
            opacity={stoneProg}
          >
            {breakProg > 0.5 ? 'CORRENTE QUEBRADA!' : 'CORRENTE NO TORNOZELO'}
          </text>

          {/* Seta verde transformando parcela em patrimônio */}
          <RoughPaths paths={geo.arrow} progress={arrowProg} />
          <text
            x={640}
            y={120}
            textAnchor="middle"
            fill={CHALK_COLORS.yellow}
            fontFamily={CHALK_FONTS.patrick}
            fontSize={28}
            opacity={arrowProg}
          >
            3 ANOS ANTES DO PREVISTO
          </text>

          {/* Caixa de patrimônio */}
          <RoughPaths paths={geo.wealth} progress={arrowProg} fillOpacity={0.2} />
          <text
            x={1085}
            y={146}
            textAnchor="middle"
            fill={CHALK_COLORS.yellow}
            fontFamily={CHALK_FONTS.patrick}
            fontSize={28}
            opacity={arrowProg}
          >
            AGORA SOBRA LIMPO PRA VOCÊ:
          </text>
          <text
            x={1085}
            y={218}
            textAnchor="middle"
            fill={CHALK_COLORS.green}
            fontFamily={CHALK_FONTS.caveat}
            fontSize={78}
            fontWeight={700}
            opacity={arrowProg}
          >
            +R$ 1.151 / mês
          </text>
          <text
            x={1085}
            y={260}
            textAnchor="middle"
            fill={CHALK_COLORS.white}
            fontFamily={CHALK_FONTS.patrick}
            fontSize={26}
            opacity={arrowProg}
          >
            INVESTIDOS NO SEU PATRIMÔNIO
          </text>
        </svg>
      </div>

      <div style={{ marginTop: 22 }}>
        <ChalkInteractiveBox
          variant="green"
          icon="spark"
          explode
          startFrame={F_PATRIMONIO - 30}
          width={1380}
          height={132}
          title="DE DEVEDOR DO BANCO A CONSTRUTOR DE PATRIMÔNIO"
          subtitle="Você usa o mesmo hábito mensal que pagava juros para multiplicar o seu próprio dinheiro."
          seed={4420}
        />
      </div>
    </ChalkClipShell>
  );
};
