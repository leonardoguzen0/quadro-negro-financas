import React, { useMemo } from 'react';
import { ChalkText } from '../../components/ChalkText';
import { ChalkShark } from '../../components/ChalkShark';
import { SfxEvent } from '../../components/SfxEvent';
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
import rawTs from '../../data/video01-verdade-sobre-dinheiro/clipe02_timestamps.json';

const ts = rawTs as ClipAudioTimestamps;
export const VIDEO01_CLIPE02_FRAMES = ts.durationInFrames;

const F_YAP = getWordFrame(ts.words, 'novecentos', { fallback: 180 });
const F_PEDRA = getWordFrame(ts.words, 'discos', { fallback: 520 });
const F_ELEFANTE = getWordFrame(ts.words, 'elefante', { fallback: 670 });
const F_PARADA = getWordFrame(ts.words, 'paradas', { fallback: 860 });
const F_CONCORDAVA = getWordFrame(ts.words, 'concordava', { fallback: 1180 });

export const Clipe02: React.FC = () => {
  const mapProg = useDrawProgress(30, 50);
  const pinProg = useDrawProgress(F_YAP, 26);
  const stoneProg = useDrawProgress(F_PEDRA, 44);
  const elephantProg = useDrawProgress(F_ELEFANTE - 25, 42);
  const transferProg = useDrawProgress(F_CONCORDAVA - 20, 32);

  const geo = useMemo(() => {
    // Mapa-múndi simplificado em giz
    const americas = roughGen.polygon(
      [
        [95, 115],
        [170, 95],
        [195, 165],
        [155, 225],
        [205, 290],
        [160, 385],
        [120, 345],
        [130, 245],
        [85, 185],
      ],
      { stroke: CHALK_COLORS.muted, strokeWidth: 2.5, roughness: 1.8, seed: 201 },
    );
    const eurasia = roughGen.polygon(
      [
        [305, 110],
        [490, 95],
        [565, 165],
        [520, 240],
        [435, 235],
        [385, 280],
        [325, 215],
      ],
      { stroke: CHALK_COLORS.muted, strokeWidth: 2.5, roughness: 1.8, seed: 202 },
    );
    const australia = roughGen.ellipse(545, 325, 105, 68, {
      stroke: CHALK_COLORS.muted,
      strokeWidth: 2.4,
      roughness: 1.7,
      seed: 203,
    });
    const pacificWaves = roughGen.curve(
      [
        [580, 235],
        [630, 225],
        [675, 240],
        [720, 230],
      ],
      { stroke: CHALK_COLORS.blue, strokeWidth: 2.2, roughness: 1.4, seed: 204 },
    );
    const yapDot = roughGen.circle(635, 238, 22, {
      stroke: CHALK_COLORS.yellow,
      strokeWidth: 4,
      fill: CHALK_COLORS.yellow,
      fillStyle: 'solid',
      seed: 205,
    });
    const yapRing = roughGen.circle(635, 238, 52, {
      stroke: CHALK_COLORS.yellow,
      strokeWidth: 2.8,
      roughness: 1.6,
      seed: 206,
    });

    // Disco gigante de pedra calcária (Rai Stone) com furo central
    const stoneOuter = roughGen.circle(235, 275, 340, {
      stroke: CHALK_COLORS.cream,
      strokeWidth: 5.5,
      fill: CHALK_COLORS.cream,
      fillStyle: 'hachure',
      hachureAngle: -38,
      hachureGap: 14,
      fillWeight: 1.1,
      roughness: 2.1,
      seed: 210,
    });
    const stoneInner = roughGen.circle(235, 275, 92, {
      stroke: CHALK_COLORS.cream,
      strokeWidth: 4.5,
      fill: CHALK_COLORS.board,
      fillStyle: 'solid',
      roughness: 1.6,
      seed: 211,
    });

    // Silhueta simplificada de elefante em giz ao lado
    const elBody = roughGen.ellipse(620, 300, 210, 140, {
      stroke: CHALK_COLORS.blue,
      strokeWidth: 4,
      roughness: 1.8,
      seed: 220,
    });
    const elHead = roughGen.circle(492, 260, 108, {
      stroke: CHALK_COLORS.blue,
      strokeWidth: 4,
      roughness: 1.7,
      seed: 221,
    });
    const elEar = roughGen.ellipse(534, 264, 58, 86, {
      stroke: CHALK_COLORS.blue,
      strokeWidth: 3.4,
      roughness: 1.8,
      seed: 222,
    });
    const elTrunk = roughGen.curve(
      [
        [442, 280],
        [422, 345],
        [442, 405],
        [472, 392],
      ],
      { stroke: CHALK_COLORS.blue, strokeWidth: 5, roughness: 1.6, seed: 223 },
    );
    const elTusk = roughGen.curve(
      [
        [456, 302],
        [424, 326],
        [406, 316],
      ],
      { stroke: CHALK_COLORS.white, strokeWidth: 4.2, roughness: 1.2, seed: 224 },
    );
    const elLeg1 = roughGen.rectangle(535, 358, 36, 86, {
      stroke: CHALK_COLORS.blue,
      strokeWidth: 3.6,
      roughness: 1.5,
      seed: 225,
    });
    const elLeg2 = roughGen.rectangle(665, 358, 36, 86, {
      stroke: CHALK_COLORS.blue,
      strokeWidth: 3.6,
      roughness: 1.5,
      seed: 226,
    });

    return {
      map: [
        ...roughGen.toPaths(americas),
        ...roughGen.toPaths(eurasia),
        ...roughGen.toPaths(australia),
        ...roughGen.toPaths(pacificWaves),
      ],
      pin: [...roughGen.toPaths(yapDot), ...roughGen.toPaths(yapRing)],
      stone: [...roughGen.toPaths(stoneOuter), ...roughGen.toPaths(stoneInner)],
      elephant: [
        ...roughGen.toPaths(elBody),
        ...roughGen.toPaths(elHead),
        ...roughGen.toPaths(elEar),
        ...roughGen.toPaths(elTrunk),
        ...roughGen.toPaths(elTusk),
        ...roughGen.toPaths(elLeg1),
        ...roughGen.toPaths(elLeg2),
      ],
    };
  }, []);

  return (
    <ChalkClipShell timestamps={ts} chapterTag="02/18 • A ILHA DE YAP (1903)">
      <SfxEvent sfx="chalk_write" from={15} />
      <SfxEvent sfx="whoosh" from={F_YAP} />
      <SfxEvent sfx="pop" from={F_ELEFANTE} />
      <ChalkShark pose="pensando" x={1520} y={-10} size={225} delay={F_PEDRA - 20} />
      <div style={{ marginTop: 22 }}>
        <ChalkText
          text="O Dinheiro de Pedra da Ilha de Yap"
          startFrame={15}
          durationFrames={34}
          font="caveat"
          size={76}
          color={CHALK_COLORS.yellow}
          underline
          underlineWidth={820}
          seed={200}
        />
      </div>

      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginTop: 18,
          gap: 32,
        }}
      >
        {/* Esquerda: Mapa-múndi + ponto no Pacífico */}
        <div style={{ position: 'relative', width: 780, height: 520 }}>
          <svg width={780} height={470} viewBox="40 60 740 380" style={{ overflow: 'visible' }}>
            <RoughPaths paths={geo.map} progress={mapProg} />
            <RoughPaths paths={geo.pin} progress={pinProg} />
            <ChalkArrow
              from={[520, 120]}
              to={[620, 206]}
              control={[610, 130]}
              startFrame={F_YAP + 8}
              durationFrames={22}
              color={CHALK_COLORS.yellow}
              seed={208}
            />
            <text
              x={385}
              y={108}
              fill={CHALK_COLORS.yellow}
              fontFamily={CHALK_FONTS.caveat}
              fontSize={44}
              fontWeight={700}
              opacity={pinProg}
              style={{ filter: 'url(#chalk-text-texture)' }}
            >
              ILHA DE YAP • 1903
            </text>
            <text
              x={555}
              y={292}
              fill={CHALK_COLORS.blue}
              fontFamily={CHALK_FONTS.patrick}
              fontSize={24}
              opacity={mapProg}
            >
              Oceano Pacífico
            </text>
          </svg>

          {/* Caixa inferior: pedra não sai do lugar, só muda o acordo */}
          <ChalkBox
            width={740}
            height={136}
            startFrame={F_PARADA}
            color={CHALK_COLORS.green}
            seed={230}
            style={{ marginTop: -24 }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                height: '100%',
                filter: 'url(#chalk-text-texture)',
              }}
            >
              <div>
                <div style={{ fontFamily: CHALK_FONTS.patrick, fontSize: 26, color: CHALK_COLORS.cream }}>
                  A pedra nunca saía da estrada.
                </div>
                <div style={{ fontFamily: CHALK_FONTS.caveat, fontSize: 44, fontWeight: 700, color: CHALK_COLORS.green }}>
                  Família A  ➔  Família B (Acordo da Vila)
                </div>
              </div>
              <div
                style={{
                  fontFamily: CHALK_FONTS.caveat,
                  fontSize: 40,
                  color: CHALK_COLORS.yellow,
                  opacity: transferProg,
                }}
              >
                0 cm movidos!
              </div>
            </div>
          </ChalkBox>
        </div>

        {/* Direita: Disco de pedra calcária + Elefante + "4 TONELADAS" */}
        <div
          style={{
            position: 'relative',
            width: 900,
            height: 580,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
          }}
        >
          <svg width={860} height={470} viewBox="30 70 760 410" style={{ overflow: 'visible' }}>
            <RoughPaths paths={geo.stone} progress={stoneProg} />
            <RoughPaths paths={geo.elephant} progress={elephantProg} />

            <text
              x={235}
              y={476}
              textAnchor="middle"
              fill={CHALK_COLORS.cream}
              fontFamily={CHALK_FONTS.patrick}
              fontSize={28}
              opacity={stoneProg}
            >
              Disco de Pedra Calcária
            </text>
            <text
              x={600}
              y={476}
              textAnchor="middle"
              fill={CHALK_COLORS.blue}
              fontFamily={CHALK_FONTS.patrick}
              fontSize={28}
              opacity={elephantProg}
            >
              = Peso de 1 Elefante Adulto
            </text>
          </svg>

          <div style={{ marginTop: 10 }}>
            <ChalkStamp
              text="4 TONELADAS"
              startFrame={F_ELEFANTE}
              color={CHALK_COLORS.peach}
              rotate={-4}
              size={52}
              width={360}
              height={92}
              seed={240}
            />
          </div>
        </div>
      </div>
    </ChalkClipShell>
  );
};
