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
import rawTs from '../../data/video01-verdade-sobre-dinheiro/clipe13_timestamps.json';

const ts = rawTs as ClipAudioTimestamps;
export const VIDEO01_CLIPE13_FRAMES = ts.durationInFrames;

const F_1944 = getWordFrame(ts.words, 'quarenta', { fallback: 140 });
const F_FRANCA = getWordFrame(ts.words, 'Franca', { fallback: 660 });
const F_NIXON = getWordFrame(ts.words, 'agosto', { fallback: 920 });
const F_CORTADA = getWordFrame(ts.words, 'cortada', { fallback: 1220 });

export const Clipe13: React.FC = () => {
  const frame = useCurrentFrame();

  const bwProg = useDrawProgress(F_1944 - 20, 42);
  const chainProg = useDrawProgress(F_1944 + 25, 36);
  const scissorsProg = useDrawProgress(F_NIXON - 25, 32);

  const snip = interpolate(frame, [F_NIXON + 18, F_NIXON + 46], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.inOut(Easing.cubic),
  });
  const breakOffset = interpolate(snip, [0.45, 1], [0, 46], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const geo = useMemo(() => {
    const currencies = roughGen.rectangle(70, 210, 310, 190, {
      stroke: CHALK_COLORS.blue,
      strokeWidth: 4,
      seed: 1301,
    });
    const dollar = roughGen.rectangle(520, 210, 310, 190, {
      stroke: CHALK_COLORS.green,
      strokeWidth: 4.5,
      fill: CHALK_COLORS.green,
      fillStyle: 'hachure',
      hachureGap: 16,
      seed: 1302,
    });
    const gold = roughGen.polygon(
      [
        [1235, 385],
        [1295, 225],
        [1515, 225],
        [1575, 385],
      ],
      {
        stroke: CHALK_COLORS.yellow,
        strokeWidth: 5,
        fill: CHALK_COLORS.yellow,
        fillStyle: 'hachure',
        hachureGap: 11,
        seed: 1303,
      },
    );

    // Corrente ligando moedas -> dólar e dólar -> ouro
    const link1 = [
      roughGen.ellipse(425, 305, 58, 30, { stroke: CHALK_COLORS.cream, strokeWidth: 4, seed: 1310 }),
      roughGen.ellipse(475, 305, 58, 30, { stroke: CHALK_COLORS.cream, strokeWidth: 4, seed: 1311 }),
    ];
    const chainLeft = [
      roughGen.ellipse(895, 305, 68, 34, { stroke: CHALK_COLORS.yellow, strokeWidth: 5, seed: 1312 }),
      roughGen.ellipse(965, 305, 68, 34, { stroke: CHALK_COLORS.yellow, strokeWidth: 5, seed: 1313 }),
    ];
    const chainRight = [
      roughGen.ellipse(1095, 305, 68, 34, { stroke: CHALK_COLORS.yellow, strokeWidth: 5, seed: 1314 }),
      roughGen.ellipse(1165, 305, 68, 34, { stroke: CHALK_COLORS.yellow, strokeWidth: 5, seed: 1315 }),
    ];

    // Tesoura gigante
    const blade1 = roughGen.line(1030, 305, 975, 130, { stroke: '#FF5C5C', strokeWidth: 8, seed: 1320 });
    const blade2 = roughGen.line(1030, 305, 1085, 130, { stroke: '#FF5C5C', strokeWidth: 8, seed: 1321 });
    const handle1 = roughGen.circle(962, 105, 48, { stroke: '#FF5C5C', strokeWidth: 5, seed: 1322 });
    const handle2 = roughGen.circle(1098, 105, 48, { stroke: '#FF5C5C', strokeWidth: 5, seed: 1323 });

    return {
      boxes: [...roughGen.toPaths(currencies), ...roughGen.toPaths(dollar), ...roughGen.toPaths(gold)],
      link1: link1.flatMap((l) => roughGen.toPaths(l)),
      chainLeft: chainLeft.flatMap((l) => roughGen.toPaths(l)),
      chainRight: chainRight.flatMap((l) => roughGen.toPaths(l)),
      blade1: [...roughGen.toPaths(blade1), ...roughGen.toPaths(handle1)],
      blade2: [...roughGen.toPaths(blade2), ...roughGen.toPaths(handle2)],
    };
  }, []);

  const bladeAngle = interpolate(snip, [0, 0.5, 1], [18, 0, -4]);

  return (
    <ChalkClipShell timestamps={ts} chapterTag="13/18 • O FIM DO PADRÃO OURO (1971)">
      <SfxEvent sfx="chalk_write" from={F_1944 - 15} />
      <SfxEvent sfx="whoosh" from={F_FRANCA} />
      <SfxEvent sfx="crack" from={F_NIXON + 18} />
      <SfxEvent sfx="alert_drop" from={F_CORTADA - 30} />
      <ChalkShark pose="chocado" x={1515} y={372} size={220} delay={F_NIXON} />
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 14 }}>
        <ChalkText
          text="1944 — BRETTON WOODS"
          startFrame={F_1944 - 15}
          durationFrames={34}
          font="caveat"
          size={74}
          color={CHALK_COLORS.yellow}
          underline
          underlineWidth={660}
          seed={1300}
        />
        <ChalkStamp
          text="AGOSTO DE 1971 • NIXON"
          startFrame={F_NIXON}
          color="#FF5C5C"
          rotate={-4}
          size={40}
          width={455}
          height={86}
          seed={1330}
        />
      </div>

      <svg width={1740} height={500} viewBox="30 50 1600 420" style={{ overflow: 'visible', marginTop: 16 }}>
        <RoughPaths paths={geo.boxes} progress={bwProg} />
        <RoughPaths paths={geo.link1} progress={chainProg} />

        {/* Corrente Dólar <-> Ouro que parte ao meio */}
        <g transform={`translate(${-breakOffset}, ${breakOffset * 0.4}) rotate(${-breakOffset * 0.25} 930 305)`}>
          <RoughPaths paths={geo.chainLeft} progress={chainProg} />
        </g>
        <g transform={`translate(${breakOffset}, ${breakOffset * 0.4}) rotate(${breakOffset * 0.25} 1130 305)`}>
          <RoughPaths paths={geo.chainRight} progress={chainProg} />
        </g>

        {/* Tesoura gigante fechando na corrente */}
        <g transform={`rotate(${bladeAngle} 1030 305)`}>
          <RoughPaths paths={geo.blade1} progress={scissorsProg} />
        </g>
        <g transform={`rotate(${-bladeAngle} 1030 305)`}>
          <RoughPaths paths={geo.blade2} progress={scissorsProg} />
        </g>

        {/* Textos nas caixas */}
        <g opacity={bwProg} style={{ filter: 'url(#chalk-text-texture)' }}>
          <text x={225} y={290} textAnchor="middle" fill={CHALK_COLORS.blue} fontFamily={CHALK_FONTS.caveat} fontSize={46} fontWeight={700}>
            MOEDAS
          </text>
          <text x={225} y={342} textAnchor="middle" fill={CHALK_COLORS.cream} fontFamily={CHALK_FONTS.patrick} fontSize={28}>
            £  ¥  FR  DM
          </text>

          <text x={675} y={292} textAnchor="middle" fill={CHALK_COLORS.green} fontFamily={CHALK_FONTS.caveat} fontSize={54} fontWeight={700}>
            DÓLAR (US$)
          </text>
          <text x={675} y={346} textAnchor="middle" fill={CHALK_COLORS.cream} fontFamily={CHALK_FONTS.patrick} fontSize={28}>
            Moeda reserva mundial
          </text>

          <text x={1405} y={310} textAnchor="middle" fill={CHALK_COLORS.yellow} fontFamily={CHALK_FONTS.caveat} fontSize={58} fontWeight={700}>
            OURO
          </text>
          <text x={1405} y={358} textAnchor="middle" fill={CHALK_COLORS.white} fontFamily={CHALK_FONTS.patrick} fontSize={28}>
            US$ 35 = 1 ONÇA
          </text>
        </g>
      </svg>

      {/* Linha do tempo inferior */}
      <div style={{ display: 'flex', justifyContent: 'space-between', gap: 28, marginTop: 8 }}>
        <ChalkBox width={820} height={122} startFrame={F_FRANCA} color={CHALK_COLORS.peach} seed={1340} padding="14px 26px">
          <div style={{ filter: 'url(#chalk-text-texture)' }}>
            <div style={{ fontFamily: CHALK_FONTS.caveat, fontSize: 42, fontWeight: 700, color: CHALK_COLORS.peach }}>
              EUA imprimem demais → França exige o ouro de volta
            </div>
            <div style={{ fontFamily: CHALK_FONTS.patrick, fontSize: 26, color: CHALK_COLORS.cream }}>
              O cofre americano começa a esvaziar rápido demais.
            </div>
          </div>
        </ChalkBox>

        <ChalkBox width={860} height={122} startFrame={F_CORTADA - 60} color="#FF5C5C" fillHachure seed={1345} padding="14px 26px">
          <div style={{ filter: 'url(#chalk-text-texture)' }}>
            <div style={{ fontFamily: CHALK_FONTS.caveat, fontSize: 44, fontWeight: 700, color: '#FF5C5C' }}>
              15/08/1971: Última âncora do dinheiro mundial cortada
            </div>
            <div style={{ fontFamily: CHALK_FONTS.patrick, fontSize: 26, color: CHALK_COLORS.white }}>
              Desde então, 100% das moedas no planeta são papel sem lastro físico.
            </div>
          </div>
        </ChalkBox>
      </div>
    </ChalkClipShell>
  );
};
