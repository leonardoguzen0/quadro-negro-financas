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
import rawTs from '../../data/video02-como-ricos-jogam-o-jogo/clipe09_timestamps.json';

const ts = rawTs as ClipAudioTimestamps;
export const VIDEO02_CLIPE09_FRAMES = ts.durationInFrames;

const F_REAL = getWordFrame(ts.words, 'real', { fallback: 250 });
const F_DOLAR = getWordFrame(ts.words, 'dolar', { occurrence: 1, fallback: 580 });
const F_OURO = getWordFrame(ts.words, 'ouro', { fallback: 830 });
const F_BITCOIN = getWordFrame(ts.words, 'Bitcoin', { fallback: 940 });
const F_GOVERNO = getWordFrame(ts.words, 'governo', { occurrence: 1, fallback: 1220 });

export const Clipe09: React.FC = () => {
  const mapProg = useDrawProgress(20, 42);
  const realProg = useDrawProgress(F_REAL, 24);

  const geo = useMemo(() => {
    const globe = roughGen.ellipse(380, 320, 560, 380, {
      stroke: CHALK_COLORS.muted,
      strokeWidth: 2.8,
      roughness: 1.6,
      seed: 2901,
    });
    const brazil = roughGen.polygon(
      [
        [330, 345],
        [435, 330],
        [465, 415],
        [395, 485],
        [345, 430],
      ],
      {
        stroke: '#FF5C5C',
        strokeWidth: 4.5,
        fill: '#FF5C5C',
        fillStyle: 'hachure',
        hachureGap: 10,
        seed: 2902,
      },
    );
    return {
      globe: roughGen.toPaths(globe),
      brazil: roughGen.toPaths(brazil),
    };
  }, []);

  const shields = [
    {
      title: '1. DÓLAR / AÇÕES EUA',
      sub: 'Moeda forte + maiores empresas globais',
      color: CHALK_COLORS.blue,
      start: F_DOLAR - 15,
    },
    {
      title: '2. OURO FÍSICO',
      sub: 'Reserva de valor escassa há milhares de anos',
      color: CHALK_COLORS.yellow,
      start: F_OURO - 15,
    },
    {
      title: '3. BITCOIN (21 MILHÕES)',
      sub: 'Escassez matemática absoluta na era digital',
      color: CHALK_COLORS.peach,
      start: F_BITCOIN - 15,
    },
  ];

  return (
    <ChalkClipShell timestamps={ts} chapterTag="PARTE 2 • 09/18 • PILAR 3: PROTEÇÃO GLOBAL E ESCASSEZ">
      <div style={{ marginTop: 10 }}>
        <ChalkText
          text="Pilar 3: Não Dependa de Uma Única Moeda Fraca"
          startFrame={15}
          durationFrames={34}
          font="caveat"
          size={72}
          color={CHALK_COLORS.yellow}
          underline
          underlineWidth={980}
          seed={2900}
        />
      </div>

      <div style={{ position: 'relative', display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 14 }}>
        {/* Mapa com Brasil (REAL) + Setas apontando para os 3 escudos globais */}
        <svg width={920} height={580} viewBox="60 70 860 490" style={{ overflow: 'visible' }}>
          <RoughPaths paths={geo.globe} progress={mapProg} />
          <RoughPaths paths={geo.brazil} progress={mapProg} />

          <text x={395} y={406} textAnchor="middle" fill={CHALK_COLORS.white} fontFamily={CHALK_FONTS.caveat} fontSize={44} fontWeight={700} opacity={mapProg}>
            REAL (R$)
          </text>
          <text x={395} y={538} textAnchor="middle" fill={CHALK_COLORS.coral} fontFamily={CHALK_FONTS.patrick} fontSize={28} opacity={realProg}>
            100% em uma moeda fraca = Risco concentrado
          </text>

          <ChalkArrow from={[470, 360]} to={[875, 165]} control={[670, 210]} startFrame={F_DOLAR - 15} durationFrames={26} color={CHALK_COLORS.blue} strokeWidth={5.5} seed={2910} />
          <ChalkArrow from={[480, 390]} to={[875, 330]} control={[680, 360]} startFrame={F_OURO - 15} durationFrames={26} color={CHALK_COLORS.yellow} strokeWidth={5.5} seed={2911} />
          <ChalkArrow from={[470, 420]} to={[875, 495]} control={[670, 490]} startFrame={F_BITCOIN - 15} durationFrames={26} color={CHALK_COLORS.peach} strokeWidth={5.5} seed={2912} />
        </svg>

        {/* Três escudos globais à direita */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 26, width: 780 }}>
          {shields.map((s, idx) => (
            <ChalkBox key={s.title} width={760} height={152} startFrame={s.start} color={s.color} fillHachure seed={2920 + idx} padding="20px 28px">
              <div style={{ filter: 'url(#chalk-text-texture)' }}>
                <div style={{ fontFamily: CHALK_FONTS.caveat, fontSize: 54, fontWeight: 700, color: s.color, lineHeight: 1.05 }}>
                  🛡️ {s.title}
                </div>
                <div style={{ fontFamily: CHALK_FONTS.patrick, fontSize: 28, color: CHALK_COLORS.white, marginTop: 8 }}>
                  {s.sub}
                </div>
              </div>
            </ChalkBox>
          ))}
        </div>

        <div style={{ position: 'absolute', left: 100, bottom: 10 }}>
          <ChalkStamp text="ZERO MONOPÓLIO DE GOVERNO!" startFrame={F_GOVERNO - 25} color="#39FF9E" rotate={-3} size={36} width={475} height={78} seed={2930} />
        </div>
      </div>
    </ChalkClipShell>
  );
};
