import React, { useMemo } from 'react';
import { ChalkText } from '../../components/ChalkText';
import {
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
import rawTs from '../../data/video02-como-ricos-jogam-o-jogo/clipe14_timestamps.json';

const ts = rawTs as ClipAudioTimestamps;
export const VIDEO02_CLIPE14_FRAMES = ts.durationInFrames;

const F_BALDE1 = getWordFrame(ts.words, 'Seguranca', { fallback: 220 });
const F_BALDE2 = getWordFrame(ts.words, 'Protecao', { fallback: 680 });
const F_BALDE3 = getWordFrame(ts.words, 'Multiplicacao', { fallback: 1020 });
const F_PANICO = getWordFrame(ts.words, 'panico', { fallback: 1320 });

export const Clipe14: React.FC = () => {
  const b1Prog = useDrawProgress(F_BALDE1 - 20, 38);
  const b2Prog = useDrawProgress(F_BALDE2 - 20, 38);
  const b3Prog = useDrawProgress(F_BALDE3 - 20, 38);

  const geo = useMemo(() => {
    const makeBucket = (x: number, color: string, seed: number) => {
      const body = roughGen.polygon(
        [
          [x, 150],
          [x + 470, 150],
          [x + 425, 535],
          [x + 45, 535],
        ],
        {
          stroke: color,
          strokeWidth: 5.5,
          fill: color,
          fillStyle: 'hachure',
          hachureGap: 18,
          fillWeight: 0.9,
          seed,
        },
      );
      const rim = roughGen.ellipse(x + 235, 150, 470, 46, {
        stroke: color,
        strokeWidth: 5,
        seed: seed + 1,
      });
      const handle = roughGen.curve(
        [
          [x + 20, 142],
          [x + 235, 38],
          [x + 450, 142],
        ],
        { stroke: CHALK_COLORS.cream, strokeWidth: 4, seed: seed + 2 },
      );
      return [...roughGen.toPaths(body), ...roughGen.toPaths(rim), ...roughGen.toPaths(handle)];
    };

    return {
      b1: makeBucket(55, CHALK_COLORS.blue, 3401),
      b2: makeBucket(635, CHALK_COLORS.yellow, 3410),
      b3: makeBucket(1215, '#39FF9E', 3420),
    };
  }, []);

  return (
    <ChalkClipShell timestamps={ts} chapterTag="PARTE 2 • 14/18 • O MAPA DOS TRÊS BALDES">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 8 }}>
        <ChalkText
          text="Na Prática: O Mapa dos 3 Baldes"
          startFrame={14}
          durationFrames={34}
          font="caveat"
          size={76}
          color={CHALK_COLORS.yellow}
          underline
          underlineWidth={760}
          seed={3400}
        />
        <ChalkStamp text="À PROVA DE PÂNICO!" startFrame={F_PANICO - 25} color="#39FF9E" rotate={-4} size={42} width={390} height={82} seed={3430} />
      </div>

      <svg width={1740} height={600} viewBox="0 20 1740 570" style={{ overflow: 'visible', marginTop: 18 }}>
        {/* Balde 1: SEGURANÇA */}
        <RoughPaths paths={geo.b1} progress={b1Prog} />
        <g opacity={b1Prog} style={{ filter: 'url(#chalk-text-texture)' }}>
          <text x={290} y={248} textAnchor="middle" fill={CHALK_COLORS.blue} fontFamily={CHALK_FONTS.caveat} fontSize={62} fontWeight={700}>
            1. SEGURANÇA
          </text>
          <text x={290} y={310} textAnchor="middle" fill={CHALK_COLORS.white} fontFamily={CHALK_FONTS.patrick} fontSize={30}>
            Reserva de Emergência
          </text>
          <text x={290} y={356} textAnchor="middle" fill={CHALK_COLORS.cream} fontFamily={CHALK_FONTS.patrick} fontSize={28}>
            • 6 a 12 meses de custos
          </text>
          <text x={290} y={400} textAnchor="middle" fill={CHALK_COLORS.cream} fontFamily={CHALK_FONTS.patrick} fontSize={28}>
            • 100% CDI / Liquidez diária
          </text>
          <text x={290} y={462} textAnchor="middle" fill={CHALK_COLORS.yellow} fontFamily={CHALK_FONTS.caveat} fontSize={38} fontWeight={700}>
            Impede vendas no prejuízo
          </text>
        </g>

        {/* Balde 2: PROTEÇÃO */}
        <RoughPaths paths={geo.b2} progress={b2Prog} />
        <g opacity={b2Prog} style={{ filter: 'url(#chalk-text-texture)' }}>
          <text x={870} y={248} textAnchor="middle" fill={CHALK_COLORS.yellow} fontFamily={CHALK_FONTS.caveat} fontSize={62} fontWeight={700}>
            2. PROTEÇÃO
          </text>
          <text x={870} y={310} textAnchor="middle" fill={CHALK_COLORS.white} fontFamily={CHALK_FONTS.patrick} fontSize={30}>
            Poder de Compra Blindado
          </text>
          <text x={870} y={356} textAnchor="middle" fill={CHALK_COLORS.cream} fontFamily={CHALK_FONTS.patrick} fontSize={28}>
            • Tesouro IPCA+
          </text>
          <text x={870} y={400} textAnchor="middle" fill={CHALK_COLORS.cream} fontFamily={CHALK_FONTS.patrick} fontSize={28}>
            • Exposição ao Dólar
          </text>
          <text x={870} y={462} textAnchor="middle" fill={CHALK_COLORS.peach} fontFamily={CHALK_FONTS.caveat} fontSize={38} fontWeight={700}>
            Defesa contra risco local
          </text>
        </g>

        {/* Balde 3: MULTIPLICAÇÃO */}
        <RoughPaths paths={geo.b3} progress={b3Prog} />
        <g opacity={b3Prog} style={{ filter: 'url(#chalk-text-texture)' }}>
          <text x={1450} y={248} textAnchor="middle" fill="#39FF9E" fontFamily={CHALK_FONTS.caveat} fontSize={58} fontWeight={700}>
            3. MULTIPLICAÇÃO
          </text>
          <text x={1450} y={310} textAnchor="middle" fill={CHALK_COLORS.white} fontFamily={CHALK_FONTS.patrick} fontSize={30}>
            Motor de Longo Prazo
          </text>
          <text x={1450} y={356} textAnchor="middle" fill={CHALK_COLORS.cream} fontFamily={CHALK_FONTS.patrick} fontSize={28}>
            • Boas Empresas (Ações)
          </text>
          <text x={1450} y={400} textAnchor="middle" fill={CHALK_COLORS.cream} fontFamily={CHALK_FONTS.patrick} fontSize={28}>
            • Imóveis / FIIs + Escassez
          </text>
          <text x={1450} y={462} textAnchor="middle" fill={CHALK_COLORS.yellow} fontFamily={CHALK_FONTS.caveat} fontSize={38} fontWeight={700}>
            Acelera a bola de neve!
          </text>
        </g>
      </svg>
    </ChalkClipShell>
  );
};
