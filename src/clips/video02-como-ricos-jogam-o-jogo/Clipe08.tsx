import React, { useMemo } from 'react';
import { Easing, interpolate, useCurrentFrame } from 'remotion';
import { ChalkText } from '../../components/ChalkText';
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
import rawTs from '../../data/video02-como-ricos-jogam-o-jogo/clipe08_timestamps.json';

const ts = rawTs as ClipAudioTimestamps;
export const VIDEO02_CLIPE08_FRAMES = ts.durationInFrames;

const F_IMOVEIS = getWordFrame(ts.words, 'imoveis', { fallback: 150 });
const F_TERRA = getWordFrame(ts.words, 'terra', { fallback: 460 });
const F_CORRIGIDOS = getWordFrame(ts.words, 'corrigidos', { fallback: 680 });
const F_NEVE = getWordFrame(ts.words, 'neve', { fallback: 1120 });

export const Clipe08: React.FC = () => {
  const frame = useCurrentFrame();

  const bldgProg = useDrawProgress(F_IMOVEIS - 20, 42);
  const bucketProg = useDrawProgress(F_CORRIGIDOS - 30, 34);
  const fillLevel = interpolate(
    frame,
    [F_CORRIGIDOS, Math.max(F_CORRIGIDOS + 1, F_NEVE + 90)],
    [0.15, 0.92],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic) },
  );
  const dropOffset = ((frame - F_CORRIGIDOS) % 28) / 28;
  const showDrops = frame >= F_CORRIGIDOS;

  const geo = useMemo(() => {
    // Prédio comercial
    const tower = roughGen.rectangle(110, 120, 230, 385, {
      stroke: CHALK_COLORS.blue,
      strokeWidth: 4.5,
      seed: 2801,
    });
    const windows = Array.from({ length: 12 }, (_, i) => {
      const col = i % 3;
      const row = Math.floor(i / 3);
      return roughGen.rectangle(142 + col * 62, 155 + row * 72, 38, 44, {
        stroke: CHALK_COLORS.yellow,
        strokeWidth: 2.5,
        seed: 2810 + i,
      });
    });

    // Galpão logístico ao lado
    const warehouse = roughGen.rectangle(380, 265, 360, 240, {
      stroke: CHALK_COLORS.peach,
      strokeWidth: 4.5,
      fill: CHALK_COLORS.peach,
      fillStyle: 'hachure',
      hachureGap: 18,
      fillWeight: 0.7,
      seed: 2830,
    });
    const whRoof = roughGen.polygon(
      [
        [365, 265],
        [560, 195],
        [755, 265],
      ],
      { stroke: CHALK_COLORS.peach, strokeWidth: 4, seed: 2831 },
    );

    // Balde crescendo com aluguéis mensais
    const bucket = roughGen.polygon(
      [
        [1060, 240],
        [1460, 240],
        [1415, 510],
        [1105, 510],
      ],
      { stroke: '#39FF9E', strokeWidth: 5, seed: 2840 },
    );

    return {
      buildings: [
        ...roughGen.toPaths(tower),
        ...windows.flatMap((w) => roughGen.toPaths(w)),
        ...roughGen.toPaths(warehouse),
        ...roughGen.toPaths(whRoof),
      ],
      bucket: roughGen.toPaths(bucket),
    };
  }, []);

  const fillHeight = Math.round(240 * fillLevel);
  const fillY = 505 - fillHeight;

  return (
    <ChalkClipShell timestamps={ts} chapterTag="PARTE 2 • 08/18 • PILAR 2: IMÓVEIS E FUNDOS IMOBILIÁRIOS">
      <div style={{ marginTop: 10 }}>
        <ChalkText
          text="Pilar 2: Imóveis & Fundos Imobiliários (FIIs)"
          startFrame={14}
          durationFrames={34}
          font="caveat"
          size={72}
          color={CHALK_COLORS.yellow}
          underline
          underlineWidth={920}
          seed={2800}
        />
      </div>

      <div style={{ position: 'relative', marginTop: 8 }}>
        <svg width={1740} height={540} viewBox="40 90 1620 450" style={{ overflow: 'visible' }}>
          <RoughPaths paths={geo.buildings} progress={bldgProg} />
          <text x={560} y={395} textAnchor="middle" fill={CHALK_COLORS.white} fontFamily={CHALK_FONTS.caveat} fontSize={46} fontWeight={700} opacity={bldgProg}>
            GALPÃO LOGÍSTICO
          </text>
          <text x={425} y={542} textAnchor="middle" fill={CHALK_COLORS.cream} fontFamily={CHALK_FONTS.patrick} fontSize={29} opacity={bldgProg}>
            Terra bem localizada NÃO PODE SER IMPRESSA
          </text>

          {/* Seta verde de aluguel pingando no balde */}
          <ChalkArrow from={[770, 320]} to={[1030, 320]} control={[900, 250]} startFrame={F_CORRIGIDOS - 20} durationFrames={26} color="#39FF9E" strokeWidth={6} seed={2835} />
          <text x={900} y={248} textAnchor="middle" fill="#39FF9E" fontFamily={CHALK_FONTS.caveat} fontSize={44} fontWeight={700} opacity={bucketProg}>
            Aluguel todo mês
          </text>

          {/* Gotinhas verdes de aluguel caindo */}
          {showDrops && (
            <g fill="#39FF9E" opacity={0.9}>
              <circle cx={1185} cy={170 + dropOffset * 135} r={10} />
              <circle cx={1260} cy={150 + ((dropOffset + 0.35) % 1) * 145} r={12} />
              <circle cx={1335} cy={175 + ((dropOffset + 0.7) % 1) * 130} r={10} />
            </g>
          )}

          {/* Nível crescente de renda dentro do balde */}
          {bucketProg > 0 && (
            <rect
              x={1112}
              y={fillY}
              width={296}
              height={fillHeight}
              fill="#39FF9E"
              fillOpacity={0.28}
              rx={8}
            />
          )}
          <RoughPaths paths={geo.bucket} progress={bucketProg} />
          <text x={1260} y={405} textAnchor="middle" fill={CHALK_COLORS.white} fontFamily={CHALK_FONTS.caveat} fontSize={54} fontWeight={700} opacity={bucketProg}>
            RENDA MENSAL
          </text>
          <text x={1260} y={456} textAnchor="middle" fill={CHALK_COLORS.yellow} fontFamily={CHALK_FONTS.patrick} fontSize={28} opacity={bucketProg}>
            Reinvestindo em mais cotas
          </text>
        </svg>

        <div style={{ position: 'absolute', right: 80, top: 24 }}>
          <ChalkStamp text="REAJUSTE ANUAL!" startFrame={F_CORRIGIDOS} color={CHALK_COLORS.yellow} rotate={-5} size={42} width={365} height={82} seed={2845} />
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 12, gap: 28 }}>
          <ChalkBox width={820} height={106} startFrame={F_TERRA} color={CHALK_COLORS.blue} seed={2850} padding="14px 26px">
            <div style={{ fontFamily: CHALK_FONTS.caveat, fontSize: 44, fontWeight: 700, color: CHALK_COLORS.blue, filter: 'url(#chalk-text-texture)' }}>
              Comece com pouco dinheiro via Fundos Imobiliários (FIIs)
            </div>
          </ChalkBox>
          <ChalkBox width={840} height={106} startFrame={F_NEVE - 20} color="#39FF9E" fillHachure seed={2855} padding="14px 26px">
            <div style={{ fontFamily: CHALK_FONTS.caveat, fontSize: 44, fontWeight: 700, color: '#39FF9E', filter: 'url(#chalk-text-texture)' }}>
              Aluguéis compram novas cotas → Bola de neve automática!
            </div>
          </ChalkBox>
        </div>
      </div>
    </ChalkClipShell>
  );
};
