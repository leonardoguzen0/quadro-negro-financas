import React, { useMemo } from 'react';
import { Easing, interpolate, useCurrentFrame } from 'remotion';
import { ChalkText } from '../../components/ChalkText';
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
import rawTs from '../../data/video02-como-ricos-jogam-o-jogo/clipe18_timestamps.json';

const ts = rawTs as ClipAudioTimestamps;
export const VIDEO02_CLIPE18_FRAMES = ts.durationInFrames;

const F_MUDAR = getWordFrame(ts.words, 'mudar', { fallback: 320 });
const F_MAQUINA = getWordFrame(ts.words, 'lute', { fallback: 680 });
const F_BALDES = getWordFrame(ts.words, 'Seguranca', { fallback: 980 });
const F_PROXIMO = getWordFrame(ts.words, 'proximo', { fallback: 1320 });

export const Clipe18: React.FC = () => {
  const frame = useCurrentFrame();

  const scaleProg = useDrawProgress(25, 36);
  const glowProg = useDrawProgress(F_MUDAR, 36);
  const tiltProg = interpolate(
    frame,
    [F_MUDAR, Math.max(F_MUDAR + 1, F_MAQUINA + 40)],
    [0, 1],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: Easing.inOut(Easing.cubic),
    },
  );
  const tilt = interpolate(tiltProg, [0, 1], [0, -14]);
  const leftDrop = interpolate(tiltProg, [0, 1], [0, 84]);
  const rightLift = interpolate(tiltProg, [0, 1], [0, -84]);

  const geo = useMemo(() => {
    const base = roughGen.polygon(
      [
        [870, 290],
        [785, 505],
        [955, 505],
      ],
      {
        stroke: CHALK_COLORS.cream,
        strokeWidth: 4.5,
        fill: CHALK_COLORS.cream,
        fillStyle: 'hachure',
        hachureGap: 14,
        seed: 3801,
      },
    );
    const ground = roughGen.line(680, 510, 1060, 510, { stroke: CHALK_COLORS.white, strokeWidth: 5, seed: 3802 });
    const beam = roughGen.line(430, 290, 1310, 290, { stroke: CHALK_COLORS.yellow, strokeWidth: 6.5, seed: 3803 });
    const pivot = roughGen.circle(870, 290, 26, { stroke: CHALK_COLORS.yellow, fill: CHALK_COLORS.yellow, fillStyle: 'solid', seed: 3804 });

    const leftPan = roughGen.curve(
      [
        [290, 395],
        [430, 438],
        [570, 395],
      ],
      { stroke: '#FF5C5C', strokeWidth: 4.5, seed: 3810 },
    );

    // Lado direito DONO DE ATIVOS gigante e iluminado
    const rightHalo = roughGen.ellipse(1310, 325, 490, 225, {
      stroke: '#39FF9E',
      strokeWidth: 6,
      fill: '#39FF9E',
      fillStyle: 'hachure',
      hachureGap: 16,
      fillWeight: 1,
      seed: 3811,
    });
    const rightPan = roughGen.curve(
      [
        [1095, 435],
        [1310, 485],
        [1525, 435],
      ],
      { stroke: '#39FF9E', strokeWidth: 6, seed: 3812 },
    );

    return {
      base: [...roughGen.toPaths(base), ...roughGen.toPaths(ground), ...roughGen.toPaths(pivot)],
      beam: roughGen.toPaths(beam),
      leftPan: roughGen.toPaths(leftPan),
      rightSide: [...roughGen.toPaths(rightHalo), ...roughGen.toPaths(rightPan)],
    };
  }, []);

  return (
    <ChalkClipShell timestamps={ts} chapterTag="PARTE 2 • 18/18 • O MAPA COMPLETO">
      {/* Frase final gigante em giz amarelo */}
      <div style={{ textAlign: 'center', marginTop: 6 }}>
        <ChalkText
          text="NÃO LUTE CONTRA A MÁQUINA. USE A MÁQUINA."
          startFrame={F_MAQUINA - 15}
          durationFrames={44}
          font="caveat"
          size={82}
          weight={700}
          color={CHALK_COLORS.yellow}
          underline
          underlineColor="#39FF9E"
          underlineWidth={1180}
          align="center"
          seed={3800}
        />
      </div>

      {/* Balança com o lado DONO DE ATIVOS gigante e iluminado */}
      <div style={{ position: 'relative', height: 545, marginTop: 4 }}>
        <svg width={1740} height={540} viewBox="0 80 1740 460" style={{ overflow: 'visible' }}>
          <RoughPaths paths={geo.base} progress={scaleProg} />

          <g transform={`rotate(${tilt} 870 290)`}>
            <RoughPaths paths={geo.beam} progress={scaleProg} />
          </g>

          {/* Esquerda afundando */}
          <g transform={`translate(0, ${leftDrop})`} opacity={0.72}>
            <RoughPaths paths={geo.leftPan} progress={scaleProg} />
            <text x={430} y={345} textAnchor="middle" fill="#FF5C5C" fontFamily={CHALK_FONTS.caveat} fontSize={44} fontWeight={700} opacity={scaleProg}>
              PAPEL PARADO
            </text>
            <text x={430} y={385} textAnchor="middle" fill={CHALK_COLORS.coral} fontFamily={CHALK_FONTS.patrick} fontSize={26} opacity={scaleProg}>
              Empobrece em silêncio
            </text>
          </g>

          {/* Direita gigante e iluminada: DONO DE ATIVOS */}
          <g transform={`translate(0, ${rightLift})`}>
            <RoughPaths paths={geo.rightSide} progress={glowProg} />
            <text x={1310} y={322} textAnchor="middle" fill="#39FF9E" fontFamily={CHALK_FONTS.caveat} fontSize={78} fontWeight={700} opacity={glowProg} style={{ filter: 'url(#chalk-text-texture)', textShadow: '0 0 24px rgba(57,255,158,0.45)' }}>
              DONO DE ATIVOS
            </text>
            <text x={1310} y={376} textAnchor="middle" fill={CHALK_COLORS.white} fontFamily={CHALK_FONTS.patrick} fontSize={30} opacity={glowProg}>
              Segurança • Proteção • Multiplicação
            </text>
          </g>
        </svg>

        <div style={{ position: 'absolute', left: 32, bottom: 0 }}>
          <ChalkStamp
            text="QUAL DOS 3 BALDES VOCÊ ESTÁ?"
            startFrame={F_BALDES - 30}
            color={CHALK_COLORS.yellow}
            rotate={-2}
            size={36}
            width={520}
            height={82}
            seed={3825}
          />
        </div>

        <div style={{ position: 'absolute', right: 32, bottom: 0 }}>
          <ChalkBox width={740} height={96} startFrame={F_PROXIMO - 15} color="#39FF9E" fillHachure seed={3830} padding="12px 24px">
            <div style={{ fontFamily: CHALK_FONTS.caveat, fontSize: 42, fontWeight: 700, color: '#39FF9E', textAlign: 'center', filter: 'url(#chalk-text-texture)' }}>
              PRÓXIMO: 1ª Carteira do Zero com &lt; R$ 1.000 ➔
            </div>
          </ChalkBox>
        </div>
      </div>
    </ChalkClipShell>
  );
};
