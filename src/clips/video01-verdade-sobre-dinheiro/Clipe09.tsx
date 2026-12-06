import React, { useMemo } from 'react';
import { ChalkText } from '../../components/ChalkText';
import { ChalkShark } from '../../components/ChalkShark';
import { SfxEvent } from '../../components/SfxEvent';
import {
  ChalkArrow,
  ChalkBox,
  ChalkClipShell,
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
import rawTs from '../../data/video01-verdade-sobre-dinheiro/clipe09_timestamps.json';

const ts = rawTs as ClipAudioTimestamps;
export const VIDEO01_CLIPE09_FRAMES = ts.durationInFrames;

const F_LONDRES = getWordFrame(ts.words, 'Londres', { fallback: 40 });
const F_COFRE = getWordFrame(ts.words, 'cofre', { fallback: 360 });
const F_RECIBO = getWordFrame(ts.words, 'recibo', { fallback: 520 });
const F_VIZINHO = getWordFrame(ts.words, 'vizinho', { fallback: 820 });
const F_IDEIA = getWordFrame(ts.words, 'ideia', { fallback: 1120 });

export const Clipe09: React.FC = () => {
  const vaultProg = useDrawProgress(F_COFRE - 40, 42);
  const depositProg = useDrawProgress(F_RECIBO - 20, 34);
  const circleProg = useDrawProgress(F_VIZINHO - 25, 42);
  const bulbProg = useDrawProgress(F_IDEIA - 20, 32);

  const geo = useMemo(() => {
    // Cofre grande do OURIVES
    const vaultBox = roughGen.rectangle(110, 175, 430, 390, {
      stroke: CHALK_COLORS.cream,
      strokeWidth: 5,
      roughness: 1.7,
      seed: 901,
    });
    const vaultDoor = roughGen.rectangle(150, 225, 350, 300, {
      stroke: CHALK_COLORS.muted,
      strokeWidth: 3.5,
      seed: 902,
    });
    const wheel = roughGen.circle(325, 375, 130, {
      stroke: CHALK_COLORS.yellow,
      strokeWidth: 5,
      seed: 903,
    });
    const spoke1 = roughGen.line(260, 375, 390, 375, { stroke: CHALK_COLORS.yellow, strokeWidth: 4, seed: 904 });
    const spoke2 = roughGen.line(325, 310, 325, 440, { stroke: CHALK_COLORS.yellow, strokeWidth: 4, seed: 905 });

    // Pessoas trocando recibos fora do cofre
    const person = (cx: number, cy: number, color: string, s: number) => [
      roughGen.circle(cx, cy - 36, 46, { stroke: color, strokeWidth: 3.8, seed: s }),
      roughGen.curve(
        [
          [cx - 38, cy + 44],
          [cx - 28, cy + 2],
          [cx + 28, cy + 2],
          [cx + 38, cy + 44],
        ],
        { stroke: color, strokeWidth: 3.8, seed: s + 1 },
      ),
    ];

    const people = [
      ...person(910, 260, CHALK_COLORS.blue, 910),
      ...person(1390, 260, CHALK_COLORS.green, 915),
      ...person(1150, 520, CHALK_COLORS.peach, 920),
    ];

    // Recibos circulando entre pessoas
    const slip1 = roughGen.rectangle(1105, 195, 92, 52, { stroke: CHALK_COLORS.yellow, strokeWidth: 3, seed: 925 });
    const slip2 = roughGen.rectangle(1275, 375, 92, 52, { stroke: CHALK_COLORS.yellow, strokeWidth: 3, seed: 926 });
    const slip3 = roughGen.rectangle(930, 375, 92, 52, { stroke: CHALK_COLORS.yellow, strokeWidth: 3, seed: 927 });

    // Lâmpada de ideia
    const bulb = roughGen.circle(325, 82, 58, {
      stroke: CHALK_COLORS.yellow,
      strokeWidth: 4,
      fill: CHALK_COLORS.yellow,
      fillStyle: 'hachure',
      seed: 930,
    });
    const rays = [
      roughGen.line(325, 34, 325, 14, { stroke: CHALK_COLORS.yellow, strokeWidth: 3.5, seed: 931 }),
      roughGen.line(276, 54, 258, 40, { stroke: CHALK_COLORS.yellow, strokeWidth: 3.5, seed: 932 }),
      roughGen.line(374, 54, 392, 40, { stroke: CHALK_COLORS.yellow, strokeWidth: 3.5, seed: 933 }),
    ];

    return {
      vault: [
        ...roughGen.toPaths(vaultBox),
        ...roughGen.toPaths(vaultDoor),
        ...roughGen.toPaths(wheel),
        ...roughGen.toPaths(spoke1),
        ...roughGen.toPaths(spoke2),
      ],
      people: people.flatMap((p) => roughGen.toPaths(p)),
      slips: [...roughGen.toPaths(slip1), ...roughGen.toPaths(slip2), ...roughGen.toPaths(slip3)],
      bulb: [...roughGen.toPaths(bulb), ...rays.flatMap((r) => roughGen.toPaths(r))],
    };
  }, []);

  return (
    <ChalkClipShell timestamps={ts} chapterTag="09/18 • LONDRES, SÉCULO XVII">
      <SfxEvent sfx="chalk_write" from={F_LONDRES} />
      <SfxEvent sfx="whoosh" from={F_RECIBO - 10} />
      <SfxEvent sfx="cash_ding" from={F_IDEIA} />
      <ChalkShark pose="olhos_dinheiro" x={625} y={365} size={235} delay={F_IDEIA - 10} />
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 14 }}>
        <ChalkText
          text="Londres, Século XVII — O Cofre do Ourives"
          startFrame={F_LONDRES}
          durationFrames={34}
          font="caveat"
          size={72}
          color={CHALK_COLORS.yellow}
          underline
          underlineWidth={940}
          seed={900}
        />
        <ChalkBox width={440} height={86} startFrame={F_IDEIA} color={CHALK_COLORS.yellow} fillHachure seed={940} padding="12px 20px">
          <div style={{ fontFamily: CHALK_FONTS.caveat, fontSize: 42, fontWeight: 700, color: CHALK_COLORS.yellow, textAlign: 'center', filter: 'url(#chalk-text-texture)' }}>
            💡 A ideia que mudou tudo
          </div>
        </ChalkBox>
      </div>

      <svg width={1740} height={680} viewBox="60 10 1540 620" style={{ overflow: 'visible', marginTop: 12 }}>
        {/* Lâmpada de ideia acima do cofre */}
        <RoughPaths paths={geo.bulb} progress={bulbProg} />

        {/* Cofre do Ourives */}
        <RoughPaths paths={geo.vault} progress={vaultProg} />
        <text x={325} y={208} textAnchor="middle" fill={CHALK_COLORS.yellow} fontFamily={CHALK_FONTS.caveat} fontSize={44} fontWeight={700} opacity={vaultProg}>
          COFRE DO OURIVES
        </text>
        <text x={325} y={606} textAnchor="middle" fill={CHALK_COLORS.cream} fontFamily={CHALK_FONTS.patrick} fontSize={30} opacity={vaultProg}>
          Ouro guardado lá dentro
        </text>

        {/* Fluxo: Deposita Ouro -> Recebe Recibo */}
        <ChalkArrow
          from={[575, 290]}
          to={[820, 260]}
          startFrame={F_RECIBO - 10}
          durationFrames={24}
          color={CHALK_COLORS.yellow}
          strokeWidth={5}
          seed={908}
        />
        <text x={700} y={248} textAnchor="middle" fill={CHALK_COLORS.yellow} fontFamily={CHALK_FONTS.patrick} fontSize={28} opacity={depositProg}>
          Recibo de papel
        </text>

        {/* Ciclo de trocas sem voltar ao cofre */}
        <RoughPaths paths={geo.people} progress={circleProg} />
        <RoughPaths paths={geo.slips} progress={circleProg} />

        <ChalkArrow from={[985, 240]} to={[1315, 240]} control={[1150, 175]} startFrame={F_VIZINHO} durationFrames={22} color={CHALK_COLORS.green} seed={928} />
        <ChalkArrow from={[1360, 325]} to={[1215, 470]} control={[1340, 435]} startFrame={F_VIZINHO + 16} durationFrames={22} color={CHALK_COLORS.green} seed={929} />
        <ChalkArrow from={[1085, 470]} to={[940, 325]} control={[960, 435]} startFrame={F_VIZINHO + 32} durationFrames={22} color={CHALK_COLORS.green} seed={930} />

        <text x={1150} y={358} textAnchor="middle" fill={CHALK_COLORS.green} fontFamily={CHALK_FONTS.caveat} fontSize={46} fontWeight={700} opacity={circleProg}>
          10× mais prático!
        </text>
        <text x={1150} y={606} textAnchor="middle" fill={CHALK_COLORS.muted} fontFamily={CHALK_FONTS.patrick} fontSize={30} opacity={circleProg}>
          Ninguém voltava ao cofre buscar o ouro físico
        </text>
      </svg>
    </ChalkClipShell>
  );
};
