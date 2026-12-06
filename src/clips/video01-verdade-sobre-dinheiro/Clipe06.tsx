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
import rawTs from '../../data/video01-verdade-sobre-dinheiro/clipe06_timestamps.json';

const ts = rawTs as ClipAudioTimestamps;
export const VIDEO01_CLIPE06_FRAMES = ts.durationInFrames;

const F_REGUA = getWordFrame(ts.words, 'regua', { fallback: 220 });
const F_MINUTO = getWordFrame(ts.words, 'minuto', { fallback: 360 });
const F_ESTABILIDADE = getWordFrame(ts.words, 'estabilidade', { fallback: 760 });
const F_DIFERENCA = getWordFrame(ts.words, 'diferenca', { fallback: 880 });
const F_SILENCIO = getWordFrame(ts.words, 'alterados', { fallback: 1120 });

export const Clipe06: React.FC = () => {
  const frame = useCurrentFrame();

  const clockProg = useDrawProgress(F_MINUTO - 25, 36);
  const lockProg = useDrawProgress(F_ESTABILIDADE - 30, 30);
  const rulerProg = useDrawProgress(F_REGUA, 36);

  // Régua encolhendo visivelmente na tela
  const shrinkScale = interpolate(
    frame,
    [F_DIFERENCA + 40, F_SILENCIO + 120],
    [1, 0.42],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: Easing.inOut(Easing.cubic),
    },
  );

  const geo = useMemo(() => {
    const clockFace = roughGen.circle(200, 175, 190, {
      stroke: CHALK_COLORS.blue,
      strokeWidth: 4.5,
      roughness: 1.6,
      seed: 601,
    });
    const hourHand = roughGen.line(200, 175, 200, 118, {
      stroke: CHALK_COLORS.white,
      strokeWidth: 5,
      seed: 602,
    });
    const minHand = roughGen.line(200, 175, 255, 175, {
      stroke: CHALK_COLORS.yellow,
      strokeWidth: 4,
      seed: 603,
    });

    // Cadeado fechado
    const lockShackle = roughGen.curve(
      [
        [1245, 145],
        [1245, 90],
        [1305, 90],
        [1305, 145],
      ],
      { stroke: CHALK_COLORS.green, strokeWidth: 6, roughness: 1.4, seed: 605 },
    );
    const lockBody = roughGen.rectangle(1222, 142, 108, 92, {
      stroke: CHALK_COLORS.green,
      strokeWidth: 4.5,
      fill: CHALK_COLORS.green,
      fillStyle: 'hachure',
      hachureGap: 12,
      seed: 606,
    });
    const keyhole = roughGen.circle(1276, 186, 18, {
      stroke: CHALK_COLORS.board,
      fill: CHALK_COLORS.board,
      fillStyle: 'solid',
      seed: 607,
    });

    // Régua de giz (1200px de largura original)
    const rulerBox = roughGen.rectangle(10, 20, 1280, 145, {
      stroke: CHALK_COLORS.yellow,
      strokeWidth: 4.5,
      fill: CHALK_COLORS.yellow,
      fillStyle: 'hachure',
      hachureGap: 20,
      fillWeight: 0.7,
      roughness: 1.6,
      seed: 610,
    });
    const ticks = Array.from({ length: 21 }, (_, i) => {
      const x = 45 + i * 60;
      const h = i % 5 === 0 ? 52 : 28;
      return roughGen.line(x, 22, x, 22 + h, {
        stroke: CHALK_COLORS.white,
        strokeWidth: i % 5 === 0 ? 3.5 : 2.2,
        seed: 620 + i,
      });
    });

    return {
      clock: [...roughGen.toPaths(clockFace), ...roughGen.toPaths(hourHand), ...roughGen.toPaths(minHand)],
      lock: [...roughGen.toPaths(lockShackle), ...roughGen.toPaths(lockBody), ...roughGen.toPaths(keyhole)],
      ruler: [...roughGen.toPaths(rulerBox), ...ticks.flatMap((t) => roughGen.toPaths(t))],
    };
  }, []);

  const currentCm = Math.round(100 * shrinkScale);

  return (
    <ChalkClipShell timestamps={ts} chapterTag="06/18 • O TEMPO VS. O DINHEIRO">
      <SfxEvent sfx="chalk_write" from={F_REGUA} />
      <SfxEvent sfx="whoosh" from={F_DIFERENCA + 40} />
      <SfxEvent sfx="alert_drop" from={F_SILENCIO} />
      <ChalkShark pose="pensando" x={1485} y={488} size={225} delay={F_SILENCIO - 10} />
      {/* Bloco superior: Relógio + 1 MINUTO = 60 SEGUNDOS + Cadeado */}
      <div style={{ marginTop: 22 }}>
        <ChalkBox width={1740} height={295} startFrame={F_MINUTO - 40} color={CHALK_COLORS.blue} seed={600} padding="14px 36px">
          <div style={{ position: 'relative', width: '100%', height: '100%' }}>
            <svg width={1660} height={270} viewBox="40 50 1440 240" style={{ overflow: 'visible' }}>
              <RoughPaths paths={geo.clock} progress={clockProg} />
              <RoughPaths paths={geo.lock} progress={lockProg} />
            </svg>
            <div
              style={{
                position: 'absolute',
                left: 340,
                top: 38,
                width: 860,
              }}
            >
              <ChalkText
                text="1 MINUTO = 60 SEGUNDOS"
                startFrame={F_MINUTO}
                durationFrames={34}
                font="caveat"
                size={74}
                color={CHALK_COLORS.white}
                underline
                underlineColor={CHALK_COLORS.blue}
                underlineWidth={690}
                seed={608}
              />
              <div style={{ marginTop: 14 }}>
                <ChalkText
                  text="São Paulo  •  Tóquio  •  Nova York  —  Lei da natureza (ninguém altera)"
                  startFrame={F_MINUTO + 36}
                  durationFrames={36}
                  font="patrick"
                  size={33}
                  color={CHALK_COLORS.green}
                />
              </div>
            </div>
          </div>
        </ChalkBox>
      </div>

      {/* Bloco inferior: Régua DINHEIRO encolhendo visivelmente */}
      <div style={{ marginTop: 48, padding: '0 24px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 14 }}>
          <ChalkText
            text="RÉGUA DO DINHEIRO (Acordo Humano)"
            startFrame={F_REGUA}
            durationFrames={32}
            font="caveat"
            size={62}
            color={CHALK_COLORS.yellow}
          />
          <div
            style={{
              fontFamily: CHALK_FONTS.caveat,
              fontSize: 54,
              fontWeight: 700,
              color: shrinkScale < 0.85 ? '#FF5C5C' : CHALK_COLORS.cream,
              filter: 'url(#chalk-text-texture)',
              opacity: rulerProg,
            }}
          >
            Valor da Régua: {currentCm}%
          </div>
        </div>

        <div style={{ position: 'relative', height: 220 }}>
          {/* Marca fantasma do tamanho original */}
          <div
            style={{
              position: 'absolute',
              left: 0,
              top: 20,
              width: 1300,
              height: 145,
              border: `2px dashed ${CHALK_COLORS.muted}55`,
              borderRadius: 6,
              opacity: shrinkScale < 0.96 ? 0.65 : 0,
            }}
          />

          {/* Régua real que encolhe em scaleX */}
          <div
            style={{
              transformOrigin: 'left center',
              transform: `scaleX(${shrinkScale})`,
              width: 1300,
              height: 185,
            }}
          >
            <svg width={1300} height={185} viewBox="0 0 1300 185" style={{ overflow: 'visible' }}>
              <RoughPaths paths={geo.ruler} progress={rulerProg} />
              <text
                x={650}
                y={135}
                textAnchor="middle"
                fill={CHALK_COLORS.white}
                fontFamily={CHALK_FONTS.caveat}
                fontSize={62}
                fontWeight={700}
                opacity={rulerProg}
                style={{ filter: 'url(#chalk-text-texture)' }}
              >
                D I N H E I R O
              </text>
            </svg>
          </div>

          <div style={{ position: 'absolute', right: 30, top: 34 }}>
            <ChalkStamp
              text="ENCOLHENDO EM SILÊNCIO"
              startFrame={F_SILENCIO}
              color="#FF5C5C"
              rotate={-6}
              size={38}
              width={410}
              height={92}
              seed={645}
            />
          </div>
        </div>
      </div>
    </ChalkClipShell>
  );
};
