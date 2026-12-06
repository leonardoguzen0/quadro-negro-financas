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
import rawTs from '../../data/video01-verdade-sobre-dinheiro/clipe08_timestamps.json';

const ts = rawTs as ClipAudioTimestamps;
export const VIDEO01_CLIPE08_FRAMES = ts.durationInFrames;

const F_GOVERNO = getWordFrame(ts.words, 'governo', { fallback: 170 });
const F_DESASTRE = getWordFrame(ts.words, 'desastre', { fallback: 480 });
const F_IMPRIMIRAM = getWordFrame(ts.words, 'imprimiram', { fallback: 680 });
const F_REGUA = getWordFrame(ts.words, 'regua', { fallback: 870 });
const F_CONFIANCA = getWordFrame(ts.words, 'evaporou', { fallback: 1050 });

export const Clipe08: React.FC = () => {
  const frame = useCurrentFrame();

  const receiptProg = useDrawProgress(25, 32);
  const pressProg = useDrawProgress(F_DESASTRE, 36);
  const paperBurst = useDrawProgress(F_IMPRIMIRAM, 95);
  const rulerProg = useDrawProgress(F_REGUA - 30, 30);
  const snapProg = interpolate(frame, [F_CONFIANCA - 30, F_CONFIANCA + 20], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });
  const backProg = useDrawProgress(F_CONFIANCA + 15, 35);

  const geo = useMemo(() => {
    const receipt = roughGen.rectangle(90, 145, 290, 220, {
      stroke: CHALK_COLORS.yellow,
      strokeWidth: 4,
      fill: CHALK_COLORS.yellow,
      fillStyle: 'hachure',
      hachureGap: 18,
      seed: 801,
    });
    // Impressora rudimentar (prensa)
    const pressFrame = roughGen.rectangle(540, 120, 280, 230, {
      stroke: CHALK_COLORS.cream,
      strokeWidth: 4.5,
      roughness: 1.7,
      seed: 805,
    });
    const pressLever = roughGen.line(680, 80, 680, 215, {
      stroke: CHALK_COLORS.peach,
      strokeWidth: 7,
      seed: 806,
    });
    const pressBar = roughGen.line(625, 80, 735, 80, {
      stroke: CHALK_COLORS.peach,
      strokeWidth: 7,
      seed: 807,
    });
    const pressPlate = roughGen.rectangle(585, 215, 190, 34, {
      stroke: CHALK_COLORS.coral,
      strokeWidth: 4,
      fill: CHALK_COLORS.coral,
      fillStyle: 'hachure',
      seed: 808,
    });

    // Papéis multiplicando saindo da prensa
    const flyers = Array.from({ length: 12 }, (_, i) => {
      const col = i % 4;
      const row = Math.floor(i / 4);
      return roughGen.rectangle(910 + col * 115 + row * 18, 120 + row * 72, 92, 54, {
        stroke: i >= 4 ? '#FF5C5C' : CHALK_COLORS.yellow,
        strokeWidth: 3,
        roughness: 1.7,
        seed: 810 + i,
      });
    });

    // Régua em duas metades que quebram
    const rulerLeft = roughGen.rectangle(140, 505, 420, 96, {
      stroke: CHALK_COLORS.yellow,
      strokeWidth: 4,
      seed: 830,
    });
    const rulerRight = roughGen.rectangle(560, 505, 420, 96, {
      stroke: CHALK_COLORS.yellow,
      strokeWidth: 4,
      seed: 831,
    });

    // Moedas de ferro de volta à direita
    const ironBack = [
      roughGen.circle(1350, 555, 84, { stroke: CHALK_COLORS.muted, strokeWidth: 4, fill: CHALK_COLORS.muted, fillStyle: 'hachure', seed: 840 }),
      roughGen.circle(1430, 570, 84, { stroke: CHALK_COLORS.cream, strokeWidth: 4, fill: CHALK_COLORS.cream, fillStyle: 'hachure', seed: 841 }),
    ];

    return {
      receipt: roughGen.toPaths(receipt),
      press: [
        ...roughGen.toPaths(pressFrame),
        ...roughGen.toPaths(pressLever),
        ...roughGen.toPaths(pressBar),
        ...roughGen.toPaths(pressPlate),
      ],
      flyers: flyers.map((f) => roughGen.toPaths(f)),
      rulerLeft: roughGen.toPaths(rulerLeft),
      rulerRight: roughGen.toPaths(rulerRight),
      ironBack: ironBack.flatMap((c) => roughGen.toPaths(c)),
    };
  }, []);

  const shrinkX = interpolate(frame, [F_REGUA, F_CONFIANCA - 20], [1, 0.72], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <ChalkClipShell timestamps={ts} chapterTag="08/18 • O PRIMEIRO PAPEL-MOEDA OFICIAL">
      <SfxEvent sfx="chalk_write" from={F_GOVERNO - 20} />
      <SfxEvent sfx="alert_drop" from={F_GOVERNO + 12} />
      <SfxEvent sfx="whoosh" from={F_IMPRIMIRAM} />
      <SfxEvent sfx="crack" from={F_CONFIANCA - 30} />
      <ChalkShark pose="panico" x={1505} y={-6} size={235} delay={F_DESASTRE} />
      <div style={{ marginTop: 14 }}>
        <ChalkText
          text="Quando o Governo Assume a Impressora"
          startFrame={F_GOVERNO - 20}
          durationFrames={34}
          font="caveat"
          size={72}
          color={CHALK_COLORS.yellow}
          underline
          underlineWidth={880}
          seed={800}
        />
      </div>

      <div style={{ position: 'relative', marginTop: 10 }}>
        <svg width={1740} height={660} viewBox="40 60 1560 580" style={{ overflow: 'visible' }}>
          {/* Recibo inicial */}
          <RoughPaths paths={geo.receipt} progress={receiptProg} />
          <text x={235} y={225} textAnchor="middle" fill={CHALK_COLORS.yellow} fontFamily={CHALK_FONTS.caveat} fontSize={48} fontWeight={700} opacity={receiptProg}>
            RECIBO
          </text>
          <text x={235} y={272} textAnchor="middle" fill={CHALK_COLORS.cream} fontFamily={CHALK_FONTS.patrick} fontSize={26} opacity={receiptProg}>
            1º Papel-Moeda
          </text>

          <ChalkArrow
            from={[405, 255]}
            to={[515, 255]}
            startFrame={F_DESASTRE - 20}
            durationFrames={20}
            color={CHALK_COLORS.coral}
            seed={804}
          />

          {/* Prensa imprimindo */}
          <RoughPaths paths={geo.press} progress={pressProg} />
          <text x={680} y={392} textAnchor="middle" fill={CHALK_COLORS.coral} fontFamily={CHALK_FONTS.patrick} fontSize={28} opacity={pressProg}>
            IMPRESSÃO PARA GUERRAS
          </text>

          {/* Papéis multiplicando progressivamente */}
          {geo.flyers.map((paths, idx) => {
            const localP = interpolate(
              paperBurst,
              [idx / geo.flyers.length, (idx + 1) / geo.flyers.length],
              [0, 1],
              { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' },
            );
            return <RoughPaths key={idx} paths={paths} progress={localP} />;
          })}

          <text x={1150} y={385} textAnchor="middle" fill="#FF5C5C" fontFamily={CHALK_FONTS.caveat} fontSize={46} fontWeight={700} opacity={paperBurst}>
            + papel, + papel, + papel...
          </text>

          {/* Régua encolhendo e quebrando ao meio */}
          <g transform={`translate(140, 0) scale(${shrinkX}, 1) translate(-140, 0)`}>
            <g transform={`translate(${-snapProg * 28}, ${snapProg * 14}) rotate(${-snapProg * 14} 560 550)`}>
              <RoughPaths paths={geo.rulerLeft} progress={rulerProg} />
              <text x={350} y={566} textAnchor="middle" fill={CHALK_COLORS.white} fontFamily={CHALK_FONTS.caveat} fontSize={44} fontWeight={700} opacity={rulerProg}>
                RÉGUA DO
              </text>
            </g>
            <g transform={`translate(${snapProg * 32}, ${snapProg * 20}) rotate(${snapProg * 16} 560 550)`}>
              <RoughPaths paths={geo.rulerRight} progress={rulerProg} />
              <text x={770} y={566} textAnchor="middle" fill="#FF5C5C" fontFamily={CHALK_FONTS.caveat} fontSize={44} fontWeight={700} opacity={rulerProg}>
                VALOR QUEBROU
              </text>
            </g>
          </g>

          {/* Pessoas voltam para moedas de ferro */}
          <ChalkArrow
            from={[1020, 555]}
            to={[1245, 555]}
            startFrame={F_CONFIANCA}
            durationFrames={26}
            color={CHALK_COLORS.green}
            strokeWidth={5.5}
            seed={839}
          />
          <RoughPaths paths={geo.ironBack} progress={backProg} />
          <text x={1390} y={485} textAnchor="middle" fill={CHALK_COLORS.cream} fontFamily={CHALK_FONTS.patrick} fontSize={28} opacity={backProg}>
            Volta ao Ferro!
          </text>
        </svg>

        {/* Carimbo oficial do governo sobre o recibo */}
        <div style={{ position: 'absolute', left: 90, top: 270 }}>
          <ChalkStamp
            text="CARIMBO OFICIAL"
            startFrame={F_GOVERNO + 12}
            color="#FF5C5C"
            rotate={-8}
            size={34}
            width={305}
            height={74}
            seed={803}
          />
        </div>
      </div>
    </ChalkClipShell>
  );
};
