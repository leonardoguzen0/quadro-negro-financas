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
import rawTs from '../../data/video02-como-ricos-jogam-o-jogo/clipe04_timestamps.json';

const ts = rawTs as ClipAudioTimestamps;
export const VIDEO02_CLIPE04_FRAMES = ts.durationInFrames;

const F_POUPANCA = getWordFrame(ts.words, 'poupanca', { fallback: 220 });
const F_RESERVA = getWordFrame(ts.words, 'reserva', { fallback: 440 });
const F_IPCA = getWordFrame(ts.words, 'IPCA', { fallback: 850 });
const F_REAL = getWordFrame(ts.words, 'real', { fallback: 1180 });

export const Clipe04: React.FC = () => {
  const frame = useCurrentFrame();

  const seaProg = useDrawProgress(25, 38);
  const sinkBoatProg = useDrawProgress(F_POUPANCA - 30, 36);
  const safeBoatProg = useDrawProgress(F_RESERVA - 20, 40);

  const sinkProgress = interpolate(
    frame,
    [F_POUPANCA, Math.max(F_POUPANCA + 1, F_POUPANCA + 130)],
    [0, 1],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.inOut(Easing.cubic) },
  );
  const waveX = Math.sin(frame * 0.08) * 14;
  const floatBob = Math.sin(frame * 0.1) * 7;

  const geo = useMemo(() => {
    const wave1 = roughGen.curve(
      [
        [40, 415],
        [260, 380],
        [500, 425],
        [760, 378],
        [1040, 425],
        [1320, 382],
        [1680, 418],
      ],
      { stroke: '#FF5C5C', strokeWidth: 5, roughness: 1.7, seed: 2401 },
    );
    const wave2 = roughGen.curve(
      [
        [40, 468],
        [320, 440],
        [640, 478],
        [980, 438],
        [1340, 475],
        [1680, 445],
      ],
      { stroke: CHALK_COLORS.coral, strokeWidth: 3.2, roughness: 1.6, seed: 2402 },
    );

    // Barco furado "POUPANÇA"
    const badHull = roughGen.polygon(
      [
        [190, 345],
        [630, 345],
        [560, 435],
        [260, 435],
      ],
      { stroke: '#FF5C5C', strokeWidth: 4.5, fill: '#FF5C5C', fillStyle: 'hachure', hachureGap: 14, seed: 2410 },
    );
    const hole = roughGen.circle(410, 408, 34, { stroke: CHALK_COLORS.yellow, strokeWidth: 4, fill: CHALK_COLORS.board, fillStyle: 'solid', seed: 2411 });
    const badMast = roughGen.line(410, 345, 410, 210, { stroke: CHALK_COLORS.coral, strokeWidth: 4.5, seed: 2412 });

    // Barco reforçado "TESOURO IPCA+ / SELIC"
    const goodHull = roughGen.polygon(
      [
        [980, 305],
        [1560, 305],
        [1480, 405],
        [1060, 405],
      ],
      { stroke: '#39FF9E', strokeWidth: 5, fill: '#39FF9E', fillStyle: 'hachure', hachureGap: 13, seed: 2420 },
    );
    const goodMast = roughGen.line(1270, 305, 1270, 125, { stroke: CHALK_COLORS.yellow, strokeWidth: 5, seed: 2421 });
    const sail = roughGen.polygon(
      [
        [1270, 130],
        [1475, 275],
        [1270, 285],
      ],
      { stroke: CHALK_COLORS.yellow, strokeWidth: 4, fill: CHALK_COLORS.yellow, fillStyle: 'hachure', hachureGap: 12, seed: 2422 },
    );

    return {
      waves: [...roughGen.toPaths(wave1), ...roughGen.toPaths(wave2)],
      badBoat: [...roughGen.toPaths(badHull), ...roughGen.toPaths(hole), ...roughGen.toPaths(badMast)],
      goodBoat: [...roughGen.toPaths(goodHull), ...roughGen.toPaths(goodMast), ...roughGen.toPaths(sail)],
    };
  }, []);

  const sinkY = interpolate(sinkProgress, [0, 1], [0, 74]);
  const sinkAngle = interpolate(sinkProgress, [0, 1], [0, -18]);

  return (
    <ChalkClipShell timestamps={ts} chapterTag="PARTE 2 • 04/18 • PASSO 1: ESTANCAR O SANGRAMENTO">
      <div style={{ marginTop: 10 }}>
        <ChalkText
          text="Primeiro Escudo: Estancar o Sangramento"
          startFrame={14}
          durationFrames={34}
          font="caveat"
          size={72}
          color={CHALK_COLORS.yellow}
          underline
          underlineWidth={880}
          seed={2400}
        />
      </div>

      <div style={{ position: 'relative', marginTop: 10 }}>
        <svg width={1740} height={540} viewBox="0 80 1740 470" style={{ overflow: 'visible' }}>
          {/* Barco furado POUPANÇA afundando */}
          <g transform={`translate(0, ${sinkY}) rotate(${sinkAngle} 410 390)`}>
            <RoughPaths paths={geo.badBoat} progress={sinkBoatProg} />
            <text x={410} y={392} textAnchor="middle" fill={CHALK_COLORS.white} fontFamily={CHALK_FONTS.caveat} fontSize={50} fontWeight={700} opacity={sinkBoatProg}>
              POUPANÇA
            </text>
          </g>

          {/* Barco reforçado TESOURO IPCA+ / SELIC flutuando acima da água */}
          <g transform={`translate(0, ${floatBob})`}>
            <RoughPaths paths={geo.goodBoat} progress={safeBoatProg} />
            <text x={1270} y={368} textAnchor="middle" fill={CHALK_COLORS.white} fontFamily={CHALK_FONTS.caveat} fontSize={48} fontWeight={700} opacity={safeBoatProg}>
              TESOURO IPCA+ / SELIC
            </text>
          </g>

          {/* Mar da INFLAÇÃO */}
          <g transform={`translate(${waveX}, 0)`}>
            <RoughPaths paths={geo.waves} progress={seaProg} />
          </g>
          <text x={870} y={525} textAnchor="middle" fill="#FF5C5C" fontFamily={CHALK_FONTS.caveat} fontSize={58} fontWeight={700} opacity={seaProg} style={{ filter: 'url(#chalk-text-texture)' }}>
            MAR DA INFLAÇÃO (CORRÓI QUEM FICA PARADO)
          </text>
        </svg>

        <div style={{ display: 'flex', justifyContent: 'space-between', gap: 28, marginTop: 12 }}>
          <ChalkBox width={820} height={116} startFrame={F_RESERVA} color={CHALK_COLORS.blue} seed={2430} padding="14px 26px">
            <div style={{ filter: 'url(#chalk-text-texture)' }}>
              <div style={{ fontFamily: CHALK_FONTS.caveat, fontSize: 44, fontWeight: 700, color: CHALK_COLORS.blue }}>
                Reserva de Emergência: Liquidez Diária (100% CDI / Selic)
              </div>
              <div style={{ fontFamily: CHALK_FONTS.patrick, fontSize: 26, color: CHALK_COLORS.cream }}>
                Segurança imediata para nunca perder valor na conta corrente.
              </div>
            </div>
          </ChalkBox>

          <ChalkBox width={850} height={116} startFrame={F_IPCA} color="#39FF9E" fillHachure seed={2435} padding="14px 26px">
            <div style={{ filter: 'url(#chalk-text-texture)' }}>
              <div style={{ fontFamily: CHALK_FONTS.caveat, fontSize: 44, fontWeight: 700, color: '#39FF9E' }}>
                Médio/Longo Prazo: Tesouro IPCA+ (Inflação + Juro Real)
              </div>
              <div style={{ fontFamily: CHALK_FONTS.patrick, fontSize: 26, color: CHALK_COLORS.white }}>
                O governo devolve a inflação inteira + ganho real acima dela.
              </div>
            </div>
          </ChalkBox>
        </div>

        <div style={{ position: 'absolute', right: 80, top: 20 }}>
          <ChalkStamp text="INFLAÇÃO + JURO REAL!" startFrame={F_REAL - 20} color={CHALK_COLORS.yellow} rotate={-4} size={38} width={410} height={80} seed={2440} />
        </div>
      </div>
    </ChalkClipShell>
  );
};
