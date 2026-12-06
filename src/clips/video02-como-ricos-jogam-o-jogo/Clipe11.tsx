import React, { useMemo } from 'react';
import { Easing, interpolate, useCurrentFrame } from 'remotion';
import { ChalkText } from '../../components/ChalkText';
import {
  ChalkArrow,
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
import rawTs from '../../data/video02-como-ricos-jogam-o-jogo/clipe11_timestamps.json';

const ts = rawTs as ClipAudioTimestamps;
export const VIDEO02_CLIPE11_FRAMES = ts.durationInFrames;

const F_COMPRANDO = getWordFrame(ts.words, 'Comprando', { fallback: 220 });
const F_SOBE = getWordFrame(ts.words, 'sobe', { fallback: 680 });
const F_ONDA = getWordFrame(ts.words, 'onda', { fallback: 1020 });

export const Clipe11: React.FC = () => {
  const frame = useCurrentFrame();

  const rowProg = useDrawProgress(20, 34);
  const jumpProg = interpolate(
    frame,
    [F_COMPRANDO, Math.max(F_COMPRANDO + 1, F_COMPRANDO + 70)],
    [0, 1],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.inOut(Easing.cubic) },
  );

  // Trajetória em arco do bonequinho saindo do fim da fila para o lado dos DONOS DE ATIVOS
  const personX = interpolate(jumpProg, [0, 1], [1340, 560]);
  const personY = interpolate(jumpProg, [0, 0.5, 1], [350, 130, 350]);

  const geo = useMemo(() => {
    const tap = roughGen.rectangle(60, 290, 210, 130, {
      stroke: CHALK_COLORS.yellow,
      strokeWidth: 4.5,
      fill: CHALK_COLORS.yellow,
      fillStyle: 'hachure',
      seed: 3101,
    });
    const ownersZone = roughGen.rectangle(340, 235, 530, 240, {
      stroke: '#39FF9E',
      strokeWidth: 5,
      fill: '#39FF9E',
      fillStyle: 'hachure',
      hachureGap: 18,
      fillWeight: 0.7,
      seed: 3102,
    });
    const endZone = roughGen.rectangle(1170, 290, 420, 185, {
      stroke: '#FF5C5C',
      strokeWidth: 4,
      seed: 3103,
    });

    // Bonequinho em giz (centrado em 0,0 para transladar no arco)
    const head = roughGen.circle(0, -52, 48, { stroke: CHALK_COLORS.white, strokeWidth: 4.5, seed: 3110 });
    const body = roughGen.line(0, -28, 0, 42, { stroke: CHALK_COLORS.white, strokeWidth: 4.5, seed: 3111 });
    const arms = roughGen.line(-34, 0, 34, 0, { stroke: CHALK_COLORS.white, strokeWidth: 4.5, seed: 3112 });
    const legs = roughGen.linearPath(
      [
        [-28, 86],
        [0, 42],
        [28, 86],
      ],
      { stroke: CHALK_COLORS.white, strokeWidth: 4.5, seed: 3113 },
    );

    return {
      zones: [...roughGen.toPaths(tap), ...roughGen.toPaths(ownersZone), ...roughGen.toPaths(endZone)],
      person: [
        ...roughGen.toPaths(head),
        ...roughGen.toPaths(body),
        ...roughGen.toPaths(arms),
        ...roughGen.toPaths(legs),
      ],
    };
  }, []);

  return (
    <ChalkClipShell timestamps={ts} chapterTag="PARTE 2 • 11/18 • COMO SAIR DO FIM DA FILA">
      <div style={{ marginTop: 10 }}>
        <ChalkText
          text="Mude de Lugar na Fila Comprando os Mesmos Ativos"
          startFrame={14}
          durationFrames={34}
          font="caveat"
          size={70}
          color={CHALK_COLORS.yellow}
          underline
          underlineWidth={1020}
          seed={3100}
        />
      </div>

      <svg width={1740} height={510} viewBox="20 60 1640 440" style={{ overflow: 'visible', marginTop: 16 }}>
        <RoughPaths paths={geo.zones} progress={rowProg} />

        <text x={165} y={350} textAnchor="middle" fill={CHALK_COLORS.yellow} fontFamily={CHALK_FONTS.caveat} fontSize={40} fontWeight={700} opacity={rowProg}>
          TORNEIRA
        </text>
        <text x={165} y={392} textAnchor="middle" fill={CHALK_COLORS.cream} fontFamily={CHALK_FONTS.patrick} fontSize={24} opacity={rowProg}>
          (Emissão)
        </text>

        <text x={605} y={280} textAnchor="middle" fill="#39FF9E" fontFamily={CHALK_FONTS.caveat} fontSize={50} fontWeight={700} opacity={rowProg}>
          DONOS DE ATIVOS
        </text>
        <text x={670} y={445} textAnchor="middle" fill={CHALK_COLORS.white} fontFamily={CHALK_FONTS.patrick} fontSize={26} opacity={rowProg}>
          Ações • Imóveis • Dólar • IPCA+
        </text>

        <text x={1380} y={335} textAnchor="middle" fill="#FF5C5C" fontFamily={CHALK_FONTS.caveat} fontSize={44} fontWeight={700} opacity={rowProg}>
          FIM DA FILA
        </text>
        <text x={1380} y={452} textAnchor="middle" fill={CHALK_COLORS.coral} fontFamily={CHALK_FONTS.patrick} fontSize={26} opacity={rowProg}>
          Só salário parado
        </text>

        {/* Grande seta verde em arco mostrando o salto */}
        <ChalkArrow
          from={[1340, 265]}
          to={[620, 220]}
          control={[980, 55]}
          startFrame={F_COMPRANDO - 10}
          durationFrames={34}
          color="#39FF9E"
          strokeWidth={7}
          seed={3118}
        />
        <text x={980} y={115} textAnchor="middle" fill="#39FF9E" fontFamily={CHALK_FONTS.caveat} fontSize={48} fontWeight={700} opacity={jumpProg}>
          SALTO DE POSIÇÃO!
        </text>

        {/* Bonequinho saltando em arco */}
        <g transform={`translate(${personX}, ${personY})`}>
          <RoughPaths paths={geo.person} progress={rowProg} />
        </g>
      </svg>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 12 }}>
        <ChalkBox width={1050} height={110} startFrame={F_SOBE} color="#39FF9E" fillHachure seed={3125} padding="14px 28px">
          <div style={{ fontFamily: CHALK_FONTS.caveat, fontSize: 46, fontWeight: 700, color: '#39FF9E', filter: 'url(#chalk-text-texture)' }}>
            Posicione seu patrimônio no caminho da onda — em vez de tomar o caldo!
          </div>
        </ChalkBox>
        <ChalkStamp text="SURFE A ONDA!" startFrame={F_ONDA - 20} color={CHALK_COLORS.yellow} rotate={-4} size={46} width={350} height={86} seed={3130} />
      </div>
    </ChalkClipShell>
  );
};
