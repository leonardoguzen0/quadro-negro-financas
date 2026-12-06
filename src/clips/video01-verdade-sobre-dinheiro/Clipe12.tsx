import React, { useMemo } from 'react';
import { Easing, interpolate, useCurrentFrame } from 'remotion';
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
import rawTs from '../../data/video01-verdade-sobre-dinheiro/clipe12_timestamps.json';

const ts = rawTs as ClipAudioTimestamps;
export const VIDEO01_CLIPE12_FRAMES = ts.durationInFrames;

const F_BANCO = getWordFrame(ts.words, 'Inglaterra', { fallback: 60 });
const F_PROMESSA = getWordFrame(ts.words, 'promessa', { fallback: 360 });
const F_COROA = getWordFrame(ts.words, 'coroa', { occurrence: 1, fallback: 780 });
const F_PLANETA = getWordFrame(ts.words, 'planeta', { fallback: 960 });

export const Clipe12: React.FC = () => {
  const frame = useCurrentFrame();

  const vaultProg = useDrawProgress(20, 34);
  const crownDrop = interpolate(frame, [F_BANCO, F_BANCO + 36], [-95, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.bounce),
  });
  const crownProg = useDrawProgress(F_BANCO - 10, 26);
  const worldProg = useDrawProgress(F_PLANETA - 25, 42);

  const geo = useMemo(() => {
    const vault = roughGen.rectangle(105, 250, 390, 310, {
      stroke: CHALK_COLORS.cream,
      strokeWidth: 4.5,
      fill: CHALK_COLORS.cream,
      fillStyle: 'hachure',
      hachureGap: 18,
      fillWeight: 0.7,
      seed: 1201,
    });
    const crown = roughGen.polygon(
      [
        [185, 232],
        [170, 125],
        [242, 180],
        [300, 105],
        [358, 180],
        [430, 125],
        [415, 232],
      ],
      {
        stroke: CHALK_COLORS.yellow,
        strokeWidth: 5,
        fill: CHALK_COLORS.yellow,
        fillStyle: 'hachure',
        hachureGap: 10,
        seed: 1205,
      },
    );

    // Mapa global estilizado com nós de bancos centrais
    const globe = roughGen.ellipse(1250, 355, 590, 370, {
      stroke: CHALK_COLORS.muted,
      strokeWidth: 2.6,
      roughness: 1.5,
      seed: 1210,
    });
    const hubs = [
      { x: 1060, y: 270, label: 'EUA • FED', color: CHALK_COLORS.blue },
      { x: 1120, y: 450, label: 'BRASIL • BC', color: CHALK_COLORS.green },
      { x: 1265, y: 255, label: 'EUROPA • BCE', color: CHALK_COLORS.yellow },
      { x: 1445, y: 310, label: 'ÁSIA • BOJ/PBOC', color: CHALK_COLORS.peach },
    ];
    const hubCircles = hubs.map((h, i) =>
      roughGen.circle(h.x, h.y, 26, {
        stroke: h.color,
        strokeWidth: 4,
        fill: h.color,
        fillStyle: 'solid',
        seed: 1220 + i,
      }),
    );

    return {
      vault: roughGen.toPaths(vault),
      crown: roughGen.toPaths(crown),
      globe: roughGen.toPaths(globe),
      hubs,
      hubCircles: hubCircles.flatMap((c) => roughGen.toPaths(c)),
    };
  }, []);

  return (
    <ChalkClipShell timestamps={ts} chapterTag="12/18 • A FRAUDE GANHA UMA COROA">
      <SfxEvent sfx="chalk_write" from={F_BANCO} />
      <SfxEvent sfx="alert_drop" from={F_COROA} />
      <SfxEvent sfx="whoosh" from={F_PLANETA} />
      <ChalkShark pose="desconfiado_oculos" x={1520} y={-8} size={225} delay={F_COROA - 15} />
      <div style={{ marginTop: 14 }}>
        <ChalkText
          text="BANCO DA INGLATERRA — 1694"
          startFrame={F_BANCO}
          durationFrames={34}
          font="caveat"
          size={76}
          color={CHALK_COLORS.yellow}
          underline
          underlineWidth={820}
          seed={1200}
        />
      </div>

      <div style={{ position: 'relative', marginTop: 12 }}>
        <svg width={1740} height={580} viewBox="40 70 1580 510" style={{ overflow: 'visible' }}>
          {/* Coroa caindo no cofre */}
          <g transform={`translate(0, ${crownDrop})`}>
            <RoughPaths paths={geo.crown} progress={crownProg} />
          </g>
          <RoughPaths paths={geo.vault} progress={vaultProg} />
          <text x={300} y={375} textAnchor="middle" fill={CHALK_COLORS.yellow} fontFamily={CHALK_FONTS.caveat} fontSize={48} fontWeight={700} opacity={vaultProg}>
            BANCO DA
          </text>
          <text x={300} y={428} textAnchor="middle" fill={CHALK_COLORS.yellow} fontFamily={CHALK_FONTS.caveat} fontSize={48} fontWeight={700} opacity={vaultProg}>
            INGLATERRA
          </text>
          <text x={300} y={482} textAnchor="middle" fill={CHALK_COLORS.cream} fontFamily={CHALK_FONTS.patrick} fontSize={28} opacity={vaultProg}>
            1694 • Licença Real
          </text>

          {/* Setas espalhando o modelo para o globo */}
          <RoughPaths paths={geo.globe} progress={worldProg} />
          <RoughPaths paths={geo.hubCircles} progress={worldProg} />

          <ChalkArrow from={[520, 360]} to={[1030, 272]} control={[760, 250]} startFrame={F_PLANETA} durationFrames={28} color={CHALK_COLORS.blue} strokeWidth={4} seed={1230} />
          <ChalkArrow from={[520, 385]} to={[1090, 448]} control={[780, 465]} startFrame={F_PLANETA + 10} durationFrames={28} color={CHALK_COLORS.green} strokeWidth={4} seed={1231} />
          <ChalkArrow from={[520, 345]} to={[1238, 255]} control={[880, 175]} startFrame={F_PLANETA + 20} durationFrames={28} color={CHALK_COLORS.yellow} strokeWidth={4} seed={1232} />
          <ChalkArrow from={[520, 370]} to={[1418, 312]} control={[970, 345]} startFrame={F_PLANETA + 30} durationFrames={28} color={CHALK_COLORS.peach} strokeWidth={4} seed={1233} />

          {geo.hubs.map((h) => (
            <text
              key={h.label}
              x={h.x}
              y={h.y - 24}
              textAnchor="middle"
              fill={h.color}
              fontFamily={CHALK_FONTS.patrick}
              fontSize={26}
              opacity={worldProg}
              style={{ filter: 'url(#chalk-text-texture)' }}
            >
              {h.label}
            </text>
          ))}
        </svg>

        {/* Faixa de síntese na base */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 10 }}>
          <ChalkBox width={1050} height={110} startFrame={F_PROMESSA} color={CHALK_COLORS.coral} seed={1240} padding="14px 30px">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', height: '100%', filter: 'url(#chalk-text-texture)' }}>
              <span style={{ fontFamily: CHALK_FONTS.patrick, fontSize: 30, color: CHALK_COLORS.cream }}>
                Ourives: <strong style={{ color: CHALK_COLORS.yellow }}>Recibo</strong>
              </span>
              <span style={{ fontFamily: CHALK_FONTS.caveat, fontSize: 50, color: CHALK_COLORS.coral }}>=</span>
              <span style={{ fontFamily: CHALK_FONTS.patrick, fontSize: 30, color: CHALK_COLORS.cream }}>
                Banco: <strong style={{ color: CHALK_COLORS.yellow }}>Cédula Bancária</strong>
              </span>
              <span style={{ fontFamily: CHALK_FONTS.caveat, fontSize: 42, color: CHALK_COLORS.coral }}>
                (Mesmo golpe!)
              </span>
            </div>
          </ChalkBox>

          <ChalkStamp
            text="FRAUDE COM COROA"
            startFrame={F_COROA}
            color={CHALK_COLORS.yellow}
            rotate={-5}
            size={40}
            width={380}
            height={86}
            seed={1245}
          />
        </div>
      </div>
    </ChalkClipShell>
  );
};
