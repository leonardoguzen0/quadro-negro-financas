import React, { useMemo } from 'react';
import { Easing, interpolate, useCurrentFrame } from 'remotion';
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
import rawTs from '../../data/video01-verdade-sobre-dinheiro/clipe18_timestamps.json';

const ts = rawTs as ClipAudioTimestamps;
export const VIDEO01_CLIPE18_FRAMES = ts.durationInFrames;

const F_QUEM_DEVE = getWordFrame(ts.words, 'deve', { fallback: 180 });
const F_GOVERNOS = getWordFrame(ts.words, 'governos', { fallback: 460 });
const F_ATIVOS = getWordFrame(ts.words, 'ativos', { fallback: 780 });
const F_SISTEMA = getWordFrame(ts.words, 'falha', { fallback: 930 });
const F_PARTE2 = getWordFrame(ts.words, 'Parte', { fallback: 1380 });

export const Clipe18: React.FC = () => {
  const frame = useCurrentFrame();

  const scaleProg = useDrawProgress(30, 38);
  const governosProg = useDrawProgress(F_GOVERNOS, 24);
  const tiltProg = interpolate(
    frame,
    [F_QUEM_DEVE, Math.max(F_QUEM_DEVE + 1, F_ATIVOS + 40)],
    [0, 1],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: Easing.inOut(Easing.cubic),
    },
  );
  const tilt = interpolate(tiltProg, [0, 1], [0, -14]);
  const leftDrop = interpolate(tiltProg, [0, 1], [0, 88]);
  const rightLift = interpolate(tiltProg, [0, 1], [0, -88]);

  const geo = useMemo(() => {
    // Base triangular da balança
    const base = roughGen.polygon(
      [
        [870, 290],
        [785, 515],
        [955, 515],
      ],
      {
        stroke: CHALK_COLORS.cream,
        strokeWidth: 4.5,
        fill: CHALK_COLORS.cream,
        fillStyle: 'hachure',
        hachureGap: 14,
        seed: 1801,
      },
    );
    const ground = roughGen.line(690, 520, 1050, 520, {
      stroke: CHALK_COLORS.white,
      strokeWidth: 5,
      seed: 1802,
    });
    const beam = roughGen.line(430, 290, 1310, 290, {
      stroke: CHALK_COLORS.yellow,
      strokeWidth: 6,
      seed: 1803,
    });
    const pivot = roughGen.circle(870, 290, 26, {
      stroke: CHALK_COLORS.yellow,
      fill: CHALK_COLORS.yellow,
      fillStyle: 'solid',
      seed: 1804,
    });

    // Pratos
    const leftPan = roughGen.curve(
      [
        [270, 395],
        [430, 442],
        [590, 395],
      ],
      { stroke: '#FF5C5C', strokeWidth: 5, seed: 1810 },
    );
    const rightPan = roughGen.curve(
      [
        [1150, 395],
        [1310, 442],
        [1470, 395],
      ],
      { stroke: '#39FF9E', strokeWidth: 5, seed: 1811 },
    );

    return {
      base: [...roughGen.toPaths(base), ...roughGen.toPaths(ground), ...roughGen.toPaths(pivot)],
      beam: roughGen.toPaths(beam),
      leftPan: roughGen.toPaths(leftPan),
      rightPan: roughGen.toPaths(rightPan),
    };
  }, []);

  return (
    <ChalkClipShell timestamps={ts} chapterTag="18/18 • QUEM GANHA ESSE JOGO?">
      <SfxEvent sfx="whoosh" from={F_QUEM_DEVE} />
      <SfxEvent sfx="alert_drop" from={F_SISTEMA - 10} />
      <SfxEvent sfx="cash_ding" from={F_ATIVOS} />
      <SfxEvent sfx="pop" from={F_PARTE2 - 15} />
      <ChalkShark pose="apontando" x={1510} y={-8} size={235} delay={F_SISTEMA} />
      {/* Frase central de impacto no topo */}
      <div style={{ textAlign: 'center', marginTop: 8 }}>
        <ChalkText
          text="NÃO É UMA FALHA. É O SISTEMA."
          startFrame={F_SISTEMA - 10}
          durationFrames={40}
          font="caveat"
          size={92}
          weight={700}
          color={CHALK_COLORS.yellow}
          underline
          underlineColor="#FF5C5C"
          underlineWidth={1020}
          align="center"
          seed={1800}
        />
      </div>

      {/* Balança animada em giz */}
      <div style={{ position: 'relative', height: 540, marginTop: 4 }}>
        <svg width={1740} height={540} viewBox="0 80 1740 460" style={{ overflow: 'visible' }}>
          <RoughPaths paths={geo.base} progress={scaleProg} />

          {/* Barra inclinável */}
          <g transform={`rotate(${tilt} 870 290)`}>
            <RoughPaths paths={geo.beam} progress={scaleProg} />
          </g>

          {/* Prato esquerdo afundando: QUEM GUARDA DINHEIRO */}
          <g transform={`translate(0, ${leftDrop})`}>
            <RoughPaths paths={geo.leftPan} progress={scaleProg} />
            <text x={430} y={325} textAnchor="middle" fill="#FF5C5C" fontFamily={CHALK_FONTS.caveat} fontSize={52} fontWeight={700} opacity={scaleProg} style={{ filter: 'url(#chalk-text-texture)' }}>
              QUEM GUARDA DINHEIRO
            </text>
            <text x={430} y={372} textAnchor="middle" fill={CHALK_COLORS.coral} fontFamily={CHALK_FONTS.patrick} fontSize={30} opacity={scaleProg}>
              Poupança / Saldo parado → Paga a conta
            </text>
          </g>

          {/* Prato direito subindo: QUEM TOMA DÍVIDA / DONOS DE ATIVOS */}
          <g transform={`translate(0, ${rightLift})`}>
            <RoughPaths paths={geo.rightPan} progress={scaleProg} />
            <text x={1310} y={310} textAnchor="middle" fill="#39FF9E" fontFamily={CHALK_FONTS.caveat} fontSize={48} fontWeight={700} opacity={scaleProg} style={{ filter: 'url(#chalk-text-texture)' }}>
              QUEM TOMA DÍVIDA /
            </text>
            <text x={1310} y={358} textAnchor="middle" fill="#39FF9E" fontFamily={CHALK_FONTS.caveat} fontSize={52} fontWeight={700} opacity={scaleProg} style={{ filter: 'url(#chalk-text-texture)' }}>
              DONOS DE ATIVOS REAIS
            </text>
            <text x={1310} y={472} textAnchor="middle" fill={CHALK_COLORS.cream} fontFamily={CHALK_FONTS.patrick} fontSize={28} opacity={governosProg}>
              Governos + Investidores vencem o jogo
            </text>
          </g>
        </svg>

        {/* CTA / Gancho para Parte 2 no rodapé direito */}
        <div style={{ position: 'absolute', left: 40, bottom: 0 }}>
          <ChalkStamp
            text="TROQUE PAPEL POR ATIVOS!"
            startFrame={F_ATIVOS}
            color="#39FF9E"
            rotate={-3}
            size={38}
            width={450}
            height={82}
            seed={1825}
          />
        </div>

        <div style={{ position: 'absolute', right: 40, bottom: 0 }}>
          <ChalkBox width={650} height={96} startFrame={F_PARTE2 - 15} color={CHALK_COLORS.yellow} fillHachure seed={1830} padding="12px 24px">
            <div style={{ fontFamily: CHALK_FONTS.caveat, fontSize: 42, fontWeight: 700, color: CHALK_COLORS.yellow, textAlign: 'center', filter: 'url(#chalk-text-texture)' }}>
              PARTE 2: Onde os ricos colocam o dinheiro ➔
            </div>
          </ChalkBox>
        </div>
      </div>
    </ChalkClipShell>
  );
};
