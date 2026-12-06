import React, { useMemo } from 'react';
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
import rawTs from '../../data/video02-como-ricos-jogam-o-jogo/clipe07_timestamps.json';

const ts = rawTs as ClipAudioTimestamps;
export const VIDEO02_CLIPE07_FRAMES = ts.durationInFrames;

const F_EMPRESAS = getWordFrame(ts.words, 'produtivos', { fallback: 160 });
const F_INFLACAO = getWordFrame(ts.words, 'inflacao', { fallback: 400 });
const F_REPASSAM = getWordFrame(ts.words, 'repassam', { fallback: 720 });
const F_DIVIDENDOS = getWordFrame(ts.words, 'dividendos', { fallback: 1180 });

export const Clipe07: React.FC = () => {
  const factoryProg = useDrawProgress(F_EMPRESAS - 20, 42);
  const inflProg = useDrawProgress(F_INFLACAO, 28);
  const tagOldProg = useDrawProgress(F_REPASSAM - 40, 26);
  const strikeProg = useDrawProgress(F_REPASSAM, 20);
  const tagNewProg = useDrawProgress(F_REPASSAM + 18, 28);

  const geo = useMemo(() => {
    // Fábrica / Loja sólida em giz
    const building = roughGen.rectangle(500, 230, 440, 265, {
      stroke: CHALK_COLORS.blue,
      strokeWidth: 4.5,
      fill: CHALK_COLORS.blue,
      fillStyle: 'hachure',
      hachureGap: 18,
      fillWeight: 0.7,
      seed: 2701,
    });
    const roof = roughGen.polygon(
      [
        [485, 230],
        [595, 160],
        [595, 230],
        [720, 160],
        [720, 230],
        [845, 160],
        [845, 230],
        [955, 230],
      ],
      { stroke: CHALK_COLORS.blue, strokeWidth: 4, seed: 2702 },
    );
    const chimney = roughGen.rectangle(865, 85, 52, 95, {
      stroke: CHALK_COLORS.cream,
      strokeWidth: 4,
      seed: 2703,
    });

    // Etiqueta de preço R$ 10 -> R$ 11
    const tagBox = roughGen.polygon(
      [
        [1135, 220],
        [1560, 220],
        [1635, 345],
        [1560, 470],
        [1135, 470],
      ],
      {
        stroke: CHALK_COLORS.yellow,
        strokeWidth: 4.5,
        fill: CHALK_COLORS.yellow,
        fillStyle: 'hachure',
        hachureGap: 18,
        fillWeight: 0.7,
        seed: 2710,
      },
    );
    const tagHole = roughGen.circle(1572, 345, 26, { stroke: CHALK_COLORS.white, strokeWidth: 3.5, seed: 2711 });
    const strikeOld = roughGen.line(1180, 326, 1345, 290, { stroke: '#FF5C5C', strokeWidth: 8, seed: 2712 });

    return {
      factory: [...roughGen.toPaths(building), ...roughGen.toPaths(roof), ...roughGen.toPaths(chimney)],
      tag: [...roughGen.toPaths(tagBox), ...roughGen.toPaths(tagHole)],
      strike: roughGen.toPaths(strikeOld),
    };
  }, []);

  return (
    <ChalkClipShell timestamps={ts} chapterTag="PARTE 2 • 07/18 • PILAR 1: NEGÓCIOS PRODUTIVOS">
      <div style={{ marginTop: 10 }}>
        <ChalkText
          text="Pilar 1: Empresas Sólidas Repassam a Inflação"
          startFrame={14}
          durationFrames={34}
          font="caveat"
          size={72}
          color={CHALK_COLORS.yellow}
          underline
          underlineWidth={940}
          seed={2700}
        />
      </div>

      <div style={{ position: 'relative', marginTop: 10 }}>
        <svg width={1740} height={520} viewBox="0 50 1740 480" style={{ overflow: 'visible' }}>
          {/* Seta vermelha INFLAÇÃO +10% batendo na fábrica */}
          <ChalkArrow from={[80, 345]} to={[465, 345]} startFrame={F_INFLACAO} durationFrames={26} color="#FF5C5C" strokeWidth={8} seed={2705} />
          <text x={255} y={310} textAnchor="middle" fill="#FF5C5C" fontFamily={CHALK_FONTS.caveat} fontSize={54} fontWeight={700} opacity={inflProg} style={{ filter: 'url(#chalk-text-texture)' }}>
            INFLAÇÃO +10%
          </text>
          <text x={255} y={392} textAnchor="middle" fill={CHALK_COLORS.coral} fontFamily={CHALK_FONTS.patrick} fontSize={28} opacity={inflProg}>
            Energia • Bancos • Mercados
          </text>

          {/* Fábrica EMPRESAS SÓLIDAS */}
          <RoughPaths paths={geo.factory} progress={factoryProg} />
          <text x={720} y={345} textAnchor="middle" fill={CHALK_COLORS.white} fontFamily={CHALK_FONTS.caveat} fontSize={56} fontWeight={700} opacity={factoryProg}>
            EMPRESAS
          </text>
          <text x={720} y={405} textAnchor="middle" fill={CHALK_COLORS.yellow} fontFamily={CHALK_FONTS.caveat} fontSize={56} fontWeight={700} opacity={factoryProg}>
            SÓLIDAS
          </text>

          {/* Seta repasse para etiqueta */}
          <ChalkArrow from={[960, 345]} to={[1110, 345]} startFrame={F_REPASSAM - 15} durationFrames={22} color="#39FF9E" strokeWidth={6} seed={2708} />

          {/* Etiqueta de preço R$ 10 -> R$ 11 */}
          <RoughPaths paths={geo.tag} progress={tagOldProg} />
          <text x={1260} y={335} textAnchor="middle" fill={CHALK_COLORS.cream} fontFamily={CHALK_FONTS.caveat} fontSize={76} fontWeight={700} opacity={tagOldProg}>
            R$ 10
          </text>
          <RoughPaths paths={geo.strike} progress={strikeProg} />
          <text x={1445} y={388} textAnchor="middle" fill="#39FF9E" fontFamily={CHALK_FONTS.caveat} fontSize={92} fontWeight={700} opacity={tagNewProg} style={{ filter: 'url(#chalk-text-texture)' }}>
            R$ 11
          </text>
          <text x={1355} y={515} textAnchor="middle" fill="#39FF9E" fontFamily={CHALK_FONTS.patrick} fontSize={30} opacity={tagNewProg}>
            Lucro real intacto!
          </text>
        </svg>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 14 }}>
          <ChalkBox width={1080} height={114} startFrame={F_DIVIDENDOS - 60} color="#39FF9E" fillHachure seed={2720} padding="14px 28px">
            <div style={{ filter: 'url(#chalk-text-texture)' }}>
              <div style={{ fontFamily: CHALK_FONTS.caveat, fontSize: 48, fontWeight: 700, color: '#39FF9E' }}>
                Deixe de ser só quem paga o aumento → Seja sócio!
              </div>
              <div style={{ fontFamily: CHALK_FONTS.patrick, fontSize: 27, color: CHALK_COLORS.white }}>
                Os dividendos acompanham o crescimento dos lucros e da inflação no longo prazo.
              </div>
            </div>
          </ChalkBox>

          <ChalkStamp text="RECEBA DIVIDENDOS!" startFrame={F_DIVIDENDOS} color={CHALK_COLORS.yellow} rotate={-4} size={40} width={410} height={86} seed={2725} />
        </div>
      </div>
    </ChalkClipShell>
  );
};
