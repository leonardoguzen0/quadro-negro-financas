import React, { useMemo } from 'react';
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
import rawTs from '../../data/video01-verdade-sobre-dinheiro/clipe05_timestamps.json';

const ts = rawTs as ClipAudioTimestamps;
export const VIDEO01_CLIPE05_FRAMES = ts.durationInFrames;

const F_EMERGENCIA = getWordFrame(ts.words, 'emergencia', { fallback: 280 });
const F_PROMESSAS = getWordFrame(ts.words, 'promessas', { fallback: 400 });
const F_MESO = getWordFrame(ts.words, 'Mesopotamia', { fallback: 650 });
const F_ARGILA = getWordFrame(ts.words, 'argila', { fallback: 870 });
const F_MOEDAS = getWordFrame(ts.words, 'setecentos', { fallback: 1120 });

export const Clipe05: React.FC = () => {
  const timelineProg = useDrawProgress(F_MESO - 40, 48);
  const tabletProg = useDrawProgress(F_MESO, 40);
  const cuneiformProg = useDrawProgress(F_ARGILA - 20, 42);
  const coinsProg = useDrawProgress(F_MOEDAS - 20, 38);

  const geo = useMemo(() => {
    const line = roughGen.line(120, 470, 1620, 470, {
      stroke: CHALK_COLORS.white,
      strokeWidth: 4.5,
      roughness: 1.5,
      seed: 501,
    });
    const dot1 = roughGen.circle(350, 470, 26, {
      stroke: CHALK_COLORS.yellow,
      fill: CHALK_COLORS.yellow,
      fillStyle: 'solid',
      seed: 502,
    });
    const dot2 = roughGen.circle(1390, 470, 26, {
      stroke: CHALK_COLORS.green,
      fill: CHALK_COLORS.green,
      fillStyle: 'solid',
      seed: 503,
    });

    // Tábua de argila da Mesopotâmia
    const tablet = roughGen.rectangle(190, 145, 320, 250, {
      stroke: CHALK_COLORS.peach,
      strokeWidth: 4.5,
      fill: CHALK_COLORS.peach,
      fillStyle: 'hachure',
      hachureGap: 14,
      roughness: 2.1,
      seed: 510,
    });
    const scratches = [
      roughGen.line(225, 195, 470, 195, { stroke: CHALK_COLORS.white, strokeWidth: 2.8, seed: 511 }),
      roughGen.line(225, 240, 455, 240, { stroke: CHALK_COLORS.white, strokeWidth: 2.8, seed: 512 }),
      roughGen.line(225, 285, 475, 285, { stroke: CHALK_COLORS.white, strokeWidth: 2.8, seed: 513 }),
      roughGen.line(225, 330, 430, 330, { stroke: CHALK_COLORS.white, strokeWidth: 2.8, seed: 514 }),
      roughGen.line(350, 175, 350, 360, { stroke: CHALK_COLORS.yellow, strokeWidth: 2.4, seed: 515 }),
    ];

    // Pilha de moedas 2.700 anos depois
    const coin1 = roughGen.circle(1335, 280, 96, {
      stroke: CHALK_COLORS.green,
      strokeWidth: 4.2,
      fill: CHALK_COLORS.green,
      fillStyle: 'hachure',
      hachureGap: 11,
      seed: 520,
    });
    const coin2 = roughGen.circle(1425, 305, 96, {
      stroke: CHALK_COLORS.yellow,
      strokeWidth: 4.2,
      fill: CHALK_COLORS.yellow,
      fillStyle: 'hachure',
      hachureGap: 11,
      seed: 521,
    });
    const coin3 = roughGen.circle(1380, 215, 86, {
      stroke: CHALK_COLORS.cream,
      strokeWidth: 4,
      seed: 522,
    });

    return {
      timeline: [...roughGen.toPaths(line), ...roughGen.toPaths(dot1), ...roughGen.toPaths(dot2)],
      tablet: roughGen.toPaths(tablet),
      cuneiform: scratches.flatMap((s) => roughGen.toPaths(s)),
      coins: [...roughGen.toPaths(coin1), ...roughGen.toPaths(coin2), ...roughGen.toPaths(coin3)],
    };
  }, []);

  return (
    <ChalkClipShell timestamps={ts} chapterTag="05/18 • A ORIGEM REAL: PROMESSAS">
      <SfxEvent sfx="chalk_write" from={F_MESO} />
      <SfxEvent sfx="pop" from={F_ARGILA - 20} />
      <SfxEvent sfx="whoosh" from={F_MOEDAS - 20} />
      <ChalkShark pose="anotando_estudando" x={760} y={220} size={235} delay={F_ARGILA - 10} />
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 18 }}>
        <ChalkText
          text="O Que Veio Primeiro: Promessas"
          startFrame={F_PROMESSAS - 40}
          durationFrames={36}
          font="caveat"
          size={76}
          color={CHALK_COLORS.yellow}
          underline
          underlineWidth={760}
          seed={500}
        />
        <ChalkBox width={540} height={106} startFrame={45} color={CHALK_COLORS.coral} seed={505} padding="14px 22px">
          <div style={{ filter: 'url(#chalk-text-texture)' }}>
            <div style={{ fontFamily: CHALK_FONTS.caveat, fontSize: 34, fontWeight: 700, color: CHALK_COLORS.coral }}>
              Escambo = Plano de Emergência
            </div>
            <div style={{ fontFamily: CHALK_FONTS.patrick, fontSize: 23, color: CHALK_COLORS.cream }}>
              Rússia (anos 90) • Argentina (2002)
            </div>
          </div>
        </ChalkBox>
      </div>

      {/* Linha do tempo central */}
      <div style={{ position: 'relative', marginTop: 16 }}>
        <svg width={1740} height={630} viewBox="60 110 1640 520" style={{ overflow: 'visible' }}>
          {/* Tábua de argila */}
          <RoughPaths paths={geo.tablet} progress={tabletProg} />
          <RoughPaths paths={geo.cuneiform} progress={cuneiformProg} />
          <text x={350} y={132} textAnchor="middle" fill={CHALK_COLORS.peach} fontFamily={CHALK_FONTS.caveat} fontSize={40} fontWeight={700} opacity={tabletProg}>
            Caderno de Dívidas na Argila
          </text>

          {/* Moedas à direita */}
          <RoughPaths paths={geo.coins} progress={coinsProg} />
          <text x={1385} y={150} textAnchor="middle" fill={CHALK_COLORS.green} fontFamily={CHALK_FONTS.caveat} fontSize={42} fontWeight={700} opacity={coinsProg}>
            Moedas Cunhadas
          </text>

          {/* Eixo da linha do tempo */}
          <RoughPaths paths={geo.timeline} progress={timelineProg} />

          {/* Rótulo do intervalo de 2.700 anos */}
          <text
            x={870}
            y={442}
            textAnchor="middle"
            fill={CHALK_COLORS.yellow}
            fontFamily={CHALK_FONTS.caveat}
            fontSize={52}
            fontWeight={700}
            opacity={coinsProg}
            style={{ filter: 'url(#chalk-text-texture)' }}
          >
            ◀────── 2.700 ANOS SEM MOEDAS ──────▶
          </text>

          {/* Marcos inferiores */}
          <g opacity={tabletProg} style={{ filter: 'url(#chalk-text-texture)' }}>
            <text x={350} y={530} textAnchor="middle" fill={CHALK_COLORS.yellow} fontFamily={CHALK_FONTS.caveat} fontSize={46} fontWeight={700}>
              ESCAVAÇÕES NA MESOPOTÂMIA
            </text>
            <text x={350} y={572} textAnchor="middle" fill={CHALK_COLORS.cream} fontFamily={CHALK_FONTS.patrick} fontSize={32}>
              5.000 ANOS ATRÁS
            </text>
          </g>

          <g opacity={coinsProg} style={{ filter: 'url(#chalk-text-texture)' }}>
            <text x={1390} y={530} textAnchor="middle" fill={CHALK_COLORS.green} fontFamily={CHALK_FONTS.caveat} fontSize={46} fontWeight={700}>
              PRIMEIRAS MOEDAS
            </text>
            <text x={1390} y={572} textAnchor="middle" fill={CHALK_COLORS.cream} fontFamily={CHALK_FONTS.patrick} fontSize={32}>
              2.700 ANOS DEPOIS
            </text>
          </g>
        </svg>

        <div style={{ position: 'absolute', left: 690, top: 155 }}>
          <ChalkStamp
            text="PROMESSAS REGISTRADAS"
            startFrame={F_EMERGENCIA + 140}
            color={CHALK_COLORS.lavender}
            rotate={-3}
            size={40}
            width={430}
            height={88}
            seed={530}
          />
        </div>
      </div>
    </ChalkClipShell>
  );
};
