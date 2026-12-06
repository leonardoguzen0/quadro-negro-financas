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
import rawTs from '../../data/video01-verdade-sobre-dinheiro/clipe07_timestamps.json';

const ts = rawTs as ClipAudioTimestamps;
export const VIDEO01_CLIPE07_FRAMES = ts.durationInFrames;

const F_OURO = getWordFrame(ts.words, 'ouro', { fallback: 110 });
const F_ANCORA = getWordFrame(ts.words, 'ancora', { fallback: 280 });
const F_CHINA = getWordFrame(ts.words, 'China', { fallback: 610 });
const F_RECIBO = getWordFrame(ts.words, 'recibo', { fallback: 980 });
const F_LEVE = getWordFrame(ts.words, 'leve', { fallback: 1150 });

export const Clipe07: React.FC = () => {
  const goldProg = useDrawProgress(F_OURO - 15, 38);
  const shieldProg = useDrawProgress(F_ANCORA - 10, 32);
  const ironProg = useDrawProgress(F_CHINA - 10, 42);
  const receiptProg = useDrawProgress(F_RECIBO - 15, 36);

  const geo = useMemo(() => {
    // Barras de ouro e prata
    const bar1 = roughGen.polygon(
      [
        [150, 290],
        [200, 225],
        [340, 225],
        [385, 290],
      ],
      {
        stroke: CHALK_COLORS.yellow,
        strokeWidth: 4,
        fill: CHALK_COLORS.yellow,
        fillStyle: 'hachure',
        hachureGap: 10,
        seed: 701,
      },
    );
    const bar2 = roughGen.polygon(
      [
        [270, 360],
        [320, 295],
        [460, 295],
        [505, 360],
      ],
      {
        stroke: CHALK_COLORS.cream,
        strokeWidth: 4,
        fill: CHALK_COLORS.cream,
        fillStyle: 'hachure',
        hachureGap: 10,
        seed: 702,
      },
    );

    // Escudo ao redor das barras
    const shield = roughGen.polygon(
      [
        [325, 110],
        [545, 165],
        [515, 385],
        [325, 480],
        [135, 385],
        [105, 165],
      ],
      { stroke: CHALK_COLORS.green, strokeWidth: 5, roughness: 1.7, seed: 705 },
    );

    // Pilha enorme de moedas de ferro pesadas (Dinastia Song)
    const ironCoins = Array.from({ length: 14 }, (_, i) => {
      const col = i % 4;
      const row = Math.floor(i / 4);
      const cx = 135 + col * 58 + (row % 2) * 18;
      const cy = 380 - row * 42;
      return roughGen.ellipse(cx, cy, 62, 34, {
        stroke: CHALK_COLORS.muted,
        strokeWidth: 3.4,
        fill: CHALK_COLORS.muted,
        fillStyle: 'hachure',
        hachureGap: 9,
        seed: 710 + i,
      });
    });

    // Papel leve "RECIBO"
    const receipt = roughGen.rectangle(575, 165, 285, 250, {
      stroke: CHALK_COLORS.yellow,
      strokeWidth: 4.2,
      fill: CHALK_COLORS.yellow,
      fillStyle: 'hachure',
      hachureGap: 18,
      fillWeight: 0.8,
      seed: 740,
    });
    const receiptLines = [
      roughGen.line(612, 245, 820, 245, { stroke: CHALK_COLORS.white, strokeWidth: 2.6, seed: 741 }),
      roughGen.line(612, 288, 800, 288, { stroke: CHALK_COLORS.white, strokeWidth: 2.6, seed: 742 }),
      roughGen.line(612, 332, 765, 332, { stroke: CHALK_COLORS.white, strokeWidth: 2.6, seed: 743 }),
    ];

    return {
      gold: [...roughGen.toPaths(bar1), ...roughGen.toPaths(bar2)],
      shield: roughGen.toPaths(shield),
      iron: ironCoins.flatMap((c) => roughGen.toPaths(c)),
      receipt: [...roughGen.toPaths(receipt), ...receiptLines.flatMap((l) => roughGen.toPaths(l))],
    };
  }, []);

  return (
    <ChalkClipShell timestamps={ts} chapterTag="07/18 • DA ÂNCORA DE METAL AO RECIBO">
      <SfxEvent sfx="chalk_write" from={F_OURO - 15} />
      <SfxEvent sfx="pop" from={F_ANCORA} />
      <SfxEvent sfx="whoosh" from={F_RECIBO - 20} />
      <SfxEvent sfx="cash_ding" from={F_LEVE} />
      <ChalkShark pose="professor_lousa" x={1515} y={-8} size={230} delay={F_CHINA - 10} />
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 36, marginTop: 22 }}>
        {/* Esquerda: Ouro e Prata com escudo "ÂNCORA FÍSICA" */}
        <div style={{ width: 640, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <ChalkText
            text="Ouro & Prata"
            startFrame={F_OURO - 15}
            durationFrames={28}
            font="caveat"
            size={68}
            color={CHALK_COLORS.yellow}
            align="center"
          />
          <svg width={620} height={470} viewBox="40 80 580 430" style={{ overflow: 'visible' }}>
            <RoughPaths paths={geo.gold} progress={goldProg} />
            <RoughPaths paths={geo.shield} progress={shieldProg} />
            <text x={270} y={272} textAnchor="middle" fill={CHALK_COLORS.white} fontFamily={CHALK_FONTS.patrick} fontSize={26} opacity={goldProg}>
              OURO
            </text>
            <text x={390} y={342} textAnchor="middle" fill={CHALK_COLORS.white} fontFamily={CHALK_FONTS.patrick} fontSize={26} opacity={goldProg}>
              PRATA
            </text>
          </svg>
          <div style={{ marginTop: -24 }}>
            <ChalkStamp
              text="ÂNCORA FÍSICA"
              startFrame={F_ANCORA}
              color={CHALK_COLORS.green}
              rotate={-4}
              size={44}
              width={340}
              height={84}
              seed={709}
            />
          </div>
          <div style={{ marginTop: 14 }}>
            <ChalkText
              text="Impossível imprimir do nada."
              startFrame={F_ANCORA + 24}
              durationFrames={26}
              font="patrick"
              size={30}
              color={CHALK_COLORS.cream}
              align="center"
            />
          </div>
        </div>

        {/* Direita: China Antiga (Dinastia Song - 1.000 anos atrás) -> Ferro pesado trocado por RECIBO */}
        <div style={{ width: 1040 }}>
          <ChalkText
            text="DINASTIA SONG — 1.000 ANOS ATRÁS"
            startFrame={F_CHINA - 15}
            durationFrames={34}
            font="caveat"
            size={64}
            color={CHALK_COLORS.peach}
            underline
            underlineWidth={820}
            seed={735}
          />
          <svg width={980} height={460} viewBox="40 120 880 350" style={{ overflow: 'visible', marginTop: 12 }}>
            <RoughPaths paths={geo.iron} progress={ironProg} />
            <text x={235} y={445} textAnchor="middle" fill={CHALK_COLORS.muted} fontFamily={CHALK_FONTS.patrick} fontSize={30} opacity={ironProg}>
              Quilos de Moedas de Ferro
            </text>

            <ChalkArrow
              from={[395, 295]}
              to={[550, 295]}
              startFrame={F_RECIBO - 20}
              durationFrames={24}
              color={CHALK_COLORS.yellow}
              strokeWidth={6}
              seed={738}
            />
            <text x={472} y={266} textAnchor="middle" fill={CHALK_COLORS.cream} fontFamily={CHALK_FONTS.patrick} fontSize={26} opacity={receiptProg}>
              depósito
            </text>

            <RoughPaths paths={geo.receipt} progress={receiptProg} />
            <text x={718} y={218} textAnchor="middle" fill={CHALK_COLORS.yellow} fontFamily={CHALK_FONTS.caveat} fontSize={50} fontWeight={700} opacity={receiptProg}>
              RECIBO
            </text>
            <text x={718} y={452} textAnchor="middle" fill={CHALK_COLORS.green} fontFamily={CHALK_FONTS.patrick} fontSize={28} opacity={receiptProg}>
              Papel leve e prático
            </text>
          </svg>

          <ChalkBox width={940} height={106} startFrame={F_LEVE} color={CHALK_COLORS.blue} seed={750} padding="14px 28px">
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-around',
                alignItems: 'center',
                height: '100%',
                fontFamily: CHALK_FONTS.caveat,
                fontSize: 48,
                fontWeight: 700,
                color: CHALK_COLORS.blue,
                filter: 'url(#chalk-text-texture)',
              }}
            >
              <span>✓ Mais leve</span>
              <span>✓ Mais rápido</span>
              <span>✓ Mais seguro</span>
            </div>
          </ChalkBox>
        </div>
      </div>
    </ChalkClipShell>
  );
};
