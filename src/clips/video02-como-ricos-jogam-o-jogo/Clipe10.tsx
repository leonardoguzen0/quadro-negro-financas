import React, { useMemo } from 'react';
import { useCurrentFrame } from 'remotion';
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
import rawTs from '../../data/video02-como-ricos-jogam-o-jogo/clipe10_timestamps.json';

const ts = rawTs as ClipAudioTimestamps;
export const VIDEO02_CLIPE10_FRAMES = ts.durationInFrames;

const F_CANTILLON = getWordFrame(ts.words, 'Cantillon', { fallback: 70 });
const F_PRIMEIRO = getWordFrame(ts.words, 'primeiro', { fallback: 360 });
const F_TRABALHADOR = getWordFrame(ts.words, 'trabalhador', { fallback: 820 });
const F_TORNEIRA = getWordFrame(ts.words, 'torneira', { fallback: 1120 });

export const Clipe10: React.FC = () => {
  const frame = useCurrentFrame();

  const tapProg = useDrawProgress(F_CANTILLON, 34);
  const banksProg = useDrawProgress(F_PRIMEIRO - 15, 34);
  const workerProg = useDrawProgress(F_TRABALHADOR - 20, 34);
  const streamPhase = (frame % 24) / 24;

  const geo = useMemo(() => {
    // Torneira gigante "BANCO CENTRAL"
    const pipe = roughGen.rectangle(60, 145, 290, 68, {
      stroke: CHALK_COLORS.cream,
      strokeWidth: 4.5,
      fill: CHALK_COLORS.cream,
      fillStyle: 'hachure',
      seed: 3001,
    });
    const spout = roughGen.rectangle(290, 210, 62, 65, {
      stroke: CHALK_COLORS.cream,
      strokeWidth: 4.5,
      seed: 3002,
    });
    const valve = roughGen.line(180, 108, 280, 108, { stroke: CHALK_COLORS.yellow, strokeWidth: 8, seed: 3003 });
    const stem = roughGen.line(230, 108, 230, 145, { stroke: CHALK_COLORS.yellow, strokeWidth: 6, seed: 3004 });

    // Baldes grandes na frente da fila (BANCOS E GRANDES FUNDOS)
    const bigBucket = roughGen.polygon(
      [
        [455, 295],
        [815, 295],
        [775, 495],
        [495, 495],
      ],
      {
        stroke: '#39FF9E',
        strokeWidth: 5,
        fill: '#39FF9E',
        fillStyle: 'hachure',
        hachureGap: 14,
        seed: 3010,
      },
    );

    // Copinho no final da fila (TRABALHADOR COMUM)
    const smallCup = roughGen.polygon(
      [
        [1345, 375],
        [1525, 375],
        [1500, 495],
        [1370, 495],
      ],
      {
        stroke: '#FF5C5C',
        strokeWidth: 4.5,
        fill: '#FF5C5C',
        fillStyle: 'hachure',
        hachureGap: 14,
        seed: 3020,
      },
    );

    return {
      tap: [
        ...roughGen.toPaths(pipe),
        ...roughGen.toPaths(spout),
        ...roughGen.toPaths(valve),
        ...roughGen.toPaths(stem),
      ],
      bigBucket: roughGen.toPaths(bigBucket),
      smallCup: roughGen.toPaths(smallCup),
    };
  }, []);

  return (
    <ChalkClipShell timestamps={ts} chapterTag="PARTE 2 • 10/18 • A LEI INVISÍVEL DA DESIGUALDADE">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 8 }}>
        <ChalkText
          text="EFEITO CANTILLON"
          startFrame={F_CANTILLON - 10}
          durationFrames={32}
          font="caveat"
          size={86}
          color={CHALK_COLORS.yellow}
          underline
          underlineWidth={540}
          seed={3000}
        />
        <ChalkStamp text="PERTO DA TORNEIRA = MAIS RICO" startFrame={F_TORNEIRA - 20} color="#39FF9E" rotate={-3} size={36} width={520} height={80} seed={3030} />
      </div>

      <svg width={1740} height={540} viewBox="20 80 1660 470" style={{ overflow: 'visible', marginTop: 12 }}>
        {/* Torneira BANCO CENTRAL */}
        <RoughPaths paths={geo.tap} progress={tapProg} />
        <text x={200} y={190} textAnchor="middle" fill={CHALK_COLORS.yellow} fontFamily={CHALK_FONTS.caveat} fontSize={36} fontWeight={700} opacity={tapProg}>
          BANCO CENTRAL
        </text>

        {/* Fluxo jorrando dinheiro novo */}
        {tapProg > 0.6 && (
          <g fill={CHALK_COLORS.yellow} opacity={0.9}>
            <text x={305} y={310 + streamPhase * 70} fontFamily={CHALK_FONTS.caveat} fontSize={44} fontWeight={700}>$</text>
            <text x={330} y={350 + ((streamPhase + 0.5) % 1) * 70} fontFamily={CHALK_FONTS.caveat} fontSize={44} fontWeight={700}>$</text>
          </g>
        )}

        {/* 1º da fila: BANCOS E GRANDES FUNDOS */}
        <ChalkArrow from={[370, 345]} to={[450, 345]} startFrame={F_PRIMEIRO} durationFrames={20} color="#39FF9E" strokeWidth={6} seed={3008} />
        <RoughPaths paths={geo.bigBucket} progress={banksProg} />
        <text x={635} y={272} textAnchor="middle" fill="#39FF9E" fontFamily={CHALK_FONTS.caveat} fontSize={44} fontWeight={700} opacity={banksProg}>
          1º BANCOS &amp; GRANDES FUNDOS
        </text>
        <text x={635} y={395} textAnchor="middle" fill={CHALK_COLORS.white} fontFamily={CHALK_FONTS.caveat} fontSize={46} fontWeight={700} opacity={banksProg}>
          COMPRAM ATIVOS
        </text>
        <text x={635} y={445} textAnchor="middle" fill={CHALK_COLORS.yellow} fontFamily={CHALK_FONTS.patrick} fontSize={27} opacity={banksProg}>
          Com preços ainda VELHOS!
        </text>

        {/* Seta longa de meses de atraso até o trabalhador */}
        <ChalkArrow from={[840, 415]} to={[1320, 415]} startFrame={F_TRABALHADOR - 25} durationFrames={30} color={CHALK_COLORS.coral} strokeWidth={5.5} seed={3015} />
        <text x={1080} y={390} textAnchor="middle" fill={CHALK_COLORS.coral} fontFamily={CHALK_FONTS.patrick} fontSize={29} opacity={workerProg}>
          Meses depois (preços já subiram!)
        </text>

        {/* Fim da fila: TRABALHADOR COMUM */}
        <RoughPaths paths={geo.smallCup} progress={workerProg} />
        <text x={1435} y={345} textAnchor="middle" fill="#FF5C5C" fontFamily={CHALK_FONTS.caveat} fontSize={44} fontWeight={700} opacity={workerProg}>
          FIM DA FILA
        </text>
        <text x={1435} y={536} textAnchor="middle" fill={CHALK_COLORS.cream} fontFamily={CHALK_FONTS.patrick} fontSize={29} opacity={workerProg}>
          Trabalhador Comum paga a conta
        </text>
      </svg>

      <div style={{ display: 'flex', justifyContent: 'center', marginTop: 4 }}>
        <ChalkBox width={1320} height={96} startFrame={F_TORNEIRA} color={CHALK_COLORS.yellow} seed={3035} padding="14px 28px">
          <div style={{ fontFamily: CHALK_FONTS.patrick, fontSize: 31, color: CHALK_COLORS.white, textAlign: 'center', filter: 'url(#chalk-text-texture)' }}>
            Dinheiro novo não cai igualmente para todos — quem recebe primeiro compra ativos antes da inflação chegar.
          </div>
        </ChalkBox>
      </div>
    </ChalkClipShell>
  );
};
