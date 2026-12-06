import React, { useMemo } from 'react';
import { Easing, interpolate, useCurrentFrame } from 'remotion';
import { ChalkText } from '../../components/ChalkText';
import { ChalkShark } from '../../components/ChalkShark';
import { SfxEvent } from '../../components/SfxEvent';
import {
  ChalkArrow,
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
import rawTs from '../../data/video01-verdade-sobre-dinheiro/clipe03_timestamps.json';

const ts = rawTs as ClipAudioTimestamps;
export const VIDEO01_CLIPE03_FRAMES = ts.durationInFrames;

const F_CANOA = getWordFrame(ts.words, 'canoa', { fallback: 170 });
const F_VIROU = getWordFrame(ts.words, 'virou', { fallback: 280 });
const F_CIRCULANDO = getWordFrame(ts.words, 'circulando', { fallback: 560 });
const F_ACORDO = getWordFrame(ts.words, 'acordo', { fallback: 1220 });

export const Clipe03: React.FC = () => {
  const frame = useCurrentFrame();

  const seaProg = useDrawProgress(25, 42);
  const canoeProg = useDrawProgress(F_CANOA - 20, 32);
  const sinkProg = interpolate(frame, [F_VIROU, F_VIROU + 95], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.inOut(Easing.cubic),
  });

  const waveShift = Math.sin(frame * 0.1) * 14;
  const canoeTilt = interpolate(sinkProg, [0, 0.4, 1], [0, -34, -52]);
  const canoeY = interpolate(sinkProg, [0, 0.5, 1], [0, 28, 72]);
  const stoneY = interpolate(sinkProg, [0, 1], [0, 330]);
  const stoneX = interpolate(sinkProg, [0, 0.5, 1], [0, 36, 12]);

  const geo = useMemo(() => {
    const wave1 = roughGen.curve(
      [
        [80, 265],
        [240, 225],
        [420, 275],
        [620, 220],
        [840, 275],
        [1060, 225],
        [1280, 275],
        [1500, 228],
        [1680, 268],
      ],
      { stroke: CHALK_COLORS.blue, strokeWidth: 4.5, roughness: 1.8, seed: 301 },
    );
    const wave2 = roughGen.curve(
      [
        [60, 315],
        [280, 282],
        [520, 326],
        [760, 278],
        [1020, 325],
        [1300, 285],
        [1680, 318],
      ],
      { stroke: CHALK_COLORS.blue, strokeWidth: 3, roughness: 1.6, seed: 302 },
    );
    const seabed = roughGen.curve(
      [
        [80, 610],
        [440, 588],
        [860, 622],
        [1280, 594],
        [1680, 614],
      ],
      { stroke: CHALK_COLORS.muted, strokeWidth: 3.5, roughness: 1.7, seed: 303 },
    );

    const canoe = roughGen.polygon(
      [
        [420, 212],
        [675, 212],
        [630, 260],
        [462, 260],
      ],
      { stroke: CHALK_COLORS.cream, strokeWidth: 4.5, roughness: 1.8, seed: 310 },
    );
    const lightning = roughGen.linearPath(
      [
        [340, 65],
        [305, 130],
        [342, 130],
        [298, 200],
      ],
      { stroke: CHALK_COLORS.yellow, strokeWidth: 4.5, roughness: 1.4, seed: 311 },
    );

    const stoneOuter = roughGen.circle(555, 210, 128, {
      stroke: CHALK_COLORS.cream,
      strokeWidth: 4.5,
      fill: CHALK_COLORS.cream,
      fillStyle: 'hachure',
      hachureGap: 11,
      roughness: 1.9,
      seed: 315,
    });
    const stoneHole = roughGen.circle(555, 210, 36, {
      stroke: CHALK_COLORS.cream,
      strokeWidth: 3.5,
      fill: CHALK_COLORS.board,
      fillStyle: 'solid',
      seed: 316,
    });

    return {
      sea: [...roughGen.toPaths(wave1), ...roughGen.toPaths(wave2), ...roughGen.toPaths(seabed)],
      canoe: [...roughGen.toPaths(canoe), ...roughGen.toPaths(lightning)],
      stone: [...roughGen.toPaths(stoneOuter), ...roughGen.toPaths(stoneHole)],
    };
  }, []);

  return (
    <ChalkClipShell timestamps={ts} chapterTag="03/18 • A PEDRA NO FUNDO DO MAR">
      <SfxEvent sfx="whoosh" from={F_VIROU} />
      <SfxEvent sfx="pop" from={F_CIRCULANDO + 12} />
      <SfxEvent sfx="cash_ding" from={F_ACORDO - 25} />
      <ChalkShark pose="espantado_exclamacao" x={1480} y={32} size={245} delay={F_CIRCULANDO} />
      <div style={{ position: 'relative', width: '100%', height: 690, marginTop: 14 }}>
        <svg width={1760} height={680} viewBox="40 30 1700 640" style={{ overflow: 'visible' }}>
          {/* Ondas e fundo do mar */}
          <g transform={`translate(${waveShift}, 0)`}>
            <RoughPaths paths={geo.sea} progress={seaProg} />
          </g>

          {/* Canoa virando na tempestade */}
          <g
            transform={`translate(0, ${canoeY}) rotate(${canoeTilt} 550 235)`}
            opacity={interpolate(sinkProg, [0.7, 1], [1, 0.55], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            })}
          >
            <RoughPaths paths={geo.canoe} progress={canoeProg} />
          </g>

          {/* Disco de pedra afundando até o fundo do oceano */}
          <g transform={`translate(${stoneX}, ${stoneY})`}>
            <RoughPaths paths={geo.stone} progress={canoeProg} />
          </g>

          {/* Rótulo Fundo do Oceano */}
          <text
            x={160}
            y={570}
            fill={CHALK_COLORS.muted}
            fontFamily={CHALK_FONTS.patrick}
            fontSize={30}
            opacity={seaProg}
          >
            FUNDO DO OCEANO — INVISÍVEL E INTOCÁVEL
          </text>

          {/* Seta amarela apontando para a pedra submersa */}
          <ChalkArrow
            from={[920, 445]}
            to={[645, 535]}
            control={[790, 440]}
            startFrame={F_CIRCULANDO}
            durationFrames={26}
            color={CHALK_COLORS.yellow}
            strokeWidth={5.5}
            seed={320}
          />
        </svg>

        {/* Selo "AINDA VALE!" apontando para a pedra submersa */}
        <div style={{ position: 'absolute', left: 930, top: 370 }}>
          <ChalkStamp
            text="AINDA VALE!"
            startFrame={F_CIRCULANDO + 12}
            color={CHALK_COLORS.yellow}
            rotate={-6}
            size={54}
            width={340}
            height={98}
            seed={325}
          />
          <div style={{ marginTop: 14 }}>
            <ChalkText
              text="A ilha inteira concordou que continuava lá."
              startFrame={F_CIRCULANDO + 35}
              durationFrames={34}
              font="patrick"
              size={34}
              color={CHALK_COLORS.cream}
            />
          </div>
        </div>
      </div>

      {/* Conclusão gigante embaixo: DINHEIRO = ACORDO */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'center',
          marginTop: 8,
        }}
      >
        <ChalkText
          text="DINHEIRO  =  ACORDO"
          startFrame={F_ACORDO - 25}
          durationFrames={38}
          font="caveat"
          size={104}
          weight={700}
          color={CHALK_COLORS.green}
          underline
          underlineColor={CHALK_COLORS.yellow}
          underlineWidth={780}
          align="center"
          seed={330}
        />
      </div>
    </ChalkClipShell>
  );
};
