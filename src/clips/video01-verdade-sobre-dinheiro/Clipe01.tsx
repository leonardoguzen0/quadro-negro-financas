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
import rawTs from '../../data/video01-verdade-sobre-dinheiro/clipe01_timestamps.json';

const ts = rawTs as ClipAudioTimestamps;
export const VIDEO01_CLIPE01_FRAMES = ts.durationInFrames;

// Marcos exatos da narração
const F_INICIO = getWordFrame(ts.words, 'Tudo', { fallback: 3 });
const F_CONSELHO = getWordFrame(ts.words, 'economize', { fallback: 220 });
const F_PROBLEMA = getWordFrame(ts.words, 'problema', { fallback: 390 });
const F_NAO_JOGA = getWordFrame(ts.words, 'joga', { fallback: 480 });
const F_DERRETER = getWordFrame(ts.words, 'derreter', { fallback: 680 });
const F_MAPA = getWordFrame(ts.words, 'mapa', { fallback: 870 });
const F_SEGREDO = getWordFrame(ts.words, 'noventa', { fallback: 1030 });

const DUST_PARTICLES = Array.from({ length: 24 }, (_, i) => ({
  id: i,
  x: 240 + ((i * 37) % 210),
  y: 260 + ((i * 53) % 130),
  r: 2.5 + (i % 4) * 1.4,
  dx: ((i % 7) - 3) * 14,
  dy: 70 + (i % 5) * 32,
  delay: (i % 6) * 5,
}));

export const Clipe01: React.FC = () => {
  const frame = useCurrentFrame();

  const piggyProg = useDrawProgress(F_INICIO + 10, 42);
  const crackProg = useDrawProgress(F_PROBLEMA, 30);
  const dustProg = useDrawProgress(F_DERRETER, 75);
  const crossProg = useDrawProgress(F_NAO_JOGA, 22);

  // Cofrinho em giz branco + rachaduras
  const piggyGeometry = useMemo(() => {
    const body = roughGen.ellipse(340, 315, 290, 200, {
      stroke: CHALK_COLORS.white,
      strokeWidth: 4.5,
      roughness: 1.8,
      bowing: 1.5,
      seed: 101,
    });
    const snout = roughGen.ellipse(188, 320, 56, 74, {
      stroke: CHALK_COLORS.white,
      strokeWidth: 4,
      roughness: 1.6,
      seed: 102,
    });
    const ear = roughGen.polygon(
      [
        [240, 230],
        [268, 175],
        [302, 222],
      ],
      { stroke: CHALK_COLORS.white, strokeWidth: 3.8, roughness: 1.6, seed: 103 },
    );
    const leg1 = roughGen.rectangle(255, 405, 36, 56, {
      stroke: CHALK_COLORS.white,
      strokeWidth: 3.6,
      roughness: 1.5,
      seed: 104,
    });
    const leg2 = roughGen.rectangle(390, 405, 36, 56, {
      stroke: CHALK_COLORS.white,
      strokeWidth: 3.6,
      roughness: 1.5,
      seed: 105,
    });
    const slot = roughGen.line(312, 228, 376, 228, {
      stroke: CHALK_COLORS.yellow,
      strokeWidth: 6,
      roughness: 1.2,
      seed: 106,
    });
    const eye = roughGen.circle(244, 286, 14, {
      stroke: CHALK_COLORS.white,
      fill: CHALK_COLORS.white,
      fillStyle: 'solid',
      seed: 107,
    });
    const tail = roughGen.curve(
      [
        [485, 305],
        [522, 285],
        [516, 318],
        [542, 304],
      ],
      { stroke: CHALK_COLORS.white, strokeWidth: 3.5, roughness: 1.6, seed: 108 },
    );

    const crack1 = roughGen.linearPath(
      [
        [345, 226],
        [330, 274],
        [362, 315],
        [336, 368],
        [356, 412],
      ],
      { stroke: CHALK_COLORS.coral, strokeWidth: 4.5, roughness: 1.7, seed: 109 },
    );
    const crack2 = roughGen.linearPath(
      [
        [362, 315],
        [406, 294],
        [434, 326],
      ],
      { stroke: CHALK_COLORS.coral, strokeWidth: 3.5, roughness: 1.7, seed: 110 },
    );
    const crack3 = roughGen.linearPath(
      [
        [330, 274],
        [292, 302],
        [274, 344],
      ],
      { stroke: CHALK_COLORS.coral, strokeWidth: 3.2, roughness: 1.7, seed: 111 },
    );

    const strikeLine = roughGen.line(0, 56, 620, 44, {
      stroke: '#FF5C5C',
      strokeWidth: 9,
      roughness: 1.9,
      bowing: 1.5,
      seed: 112,
    });
    const strikeLine2 = roughGen.line(18, 72, 608, 30, {
      stroke: '#FF5C5C',
      strokeWidth: 6,
      roughness: 1.7,
      seed: 113,
    });

    return {
      piggy: [
        ...roughGen.toPaths(body),
        ...roughGen.toPaths(snout),
        ...roughGen.toPaths(ear),
        ...roughGen.toPaths(leg1),
        ...roughGen.toPaths(leg2),
        ...roughGen.toPaths(slot),
        ...roughGen.toPaths(eye),
        ...roughGen.toPaths(tail),
      ],
      cracks: [
        ...roughGen.toPaths(crack1),
        ...roughGen.toPaths(crack2),
        ...roughGen.toPaths(crack3),
      ],
      strike: [...roughGen.toPaths(strikeLine), ...roughGen.toPaths(strikeLine2)],
    };
  }, []);

  const piggyShake =
    frame >= F_PROBLEMA && frame < F_DERRETER + 40
      ? Math.sin(frame * 1.1) * 3.5 * (1 - dustProg * 0.6)
      : 0;
  const piggyFade = interpolate(dustProg, [0.25, 1], [1, 0.32], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const milestones = [
    { num: '1', label: 'A ILUSÃO', color: CHALK_COLORS.blue, start: F_MAPA },
    { num: '2', label: 'O GOLPE', color: CHALK_COLORS.coral, start: F_MAPA + 28 },
    { num: '3', label: 'A MÁQUINA', color: CHALK_COLORS.yellow, start: F_MAPA + 56 },
    { num: '4', label: 'A SAÍDA', color: CHALK_COLORS.green, start: F_MAPA + 84 },
  ];

  return (
    <ChalkClipShell timestamps={ts} chapterTag="01/18 • O MAPA DO DINHEIRO">
      <SfxEvent sfx="chalk_write" from={F_INICIO + 10} />
      <SfxEvent sfx="crack" from={F_PROBLEMA} />
      <SfxEvent sfx="alert_drop" from={F_NAO_JOGA} />
      <SfxEvent sfx="whoosh" from={F_MAPA} />
      <SfxEvent sfx="pop" from={F_SEGREDO} />
      <ChalkShark pose="chocado" x={1525} y={18} size={220} delay={F_PROBLEMA} />
      {/* Linha superior: Cofrinho rachando à esquerda + "GUARDE DINHEIRO" riscado à direita */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginTop: 28,
        }}
      >
        {/* Cofrinho em giz branco que racha e vira pó */}
        <div
          style={{
            position: 'relative',
            width: 620,
            height: 490,
            transform: `translateX(${piggyShake}px)`,
          }}
        >
          <svg width={620} height={490} viewBox="80 130 560 390" style={{ overflow: 'visible' }}>
            <g opacity={piggyFade}>
              <RoughPaths paths={piggyGeometry.piggy} progress={piggyProg} />
            </g>
            <RoughPaths paths={piggyGeometry.cracks} progress={crackProg} />

            {/* Partículas de pó de giz caindo quando começa a derreter */}
            {dustProg > 0 &&
              DUST_PARTICLES.map((p) => {
                const localP = interpolate(
                  frame,
                  [F_DERRETER + p.delay, F_DERRETER + p.delay + 60],
                  [0, 1],
                  { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.quad) },
                );
                if (localP <= 0) return null;
                return (
                  <circle
                    key={p.id}
                    cx={p.x + p.dx * localP}
                    cy={p.y + p.dy * localP}
                    r={p.r * (1 - localP * 0.45)}
                    fill={p.id % 3 === 0 ? CHALK_COLORS.yellow : CHALK_COLORS.white}
                    opacity={interpolate(localP, [0, 0.2, 1], [0, 0.85, 0.12])}
                    filter="url(#chalk-texture)"
                  />
                );
              })}
          </svg>
        </div>

        {/* Frase "GUARDE DINHEIRO" riscada em vermelho + selo 97% */}
        <div
          style={{
            width: 1020,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 28,
          }}
        >
          <ChalkText
            text="O conselho que você sempre ouviu:"
            startFrame={F_CONSELHO - 20}
            durationFrames={28}
            font="patrick"
            size={38}
            color={CHALK_COLORS.cream}
            align="center"
          />

          <div style={{ position: 'relative', display: 'inline-block', padding: '8px 24px' }}>
            <ChalkText
              text="GUARDE DINHEIRO"
              startFrame={F_CONSELHO}
              durationFrames={32}
              font="caveat"
              size={106}
              weight={700}
              color={CHALK_COLORS.white}
              align="center"
            />
            <svg
              width={630}
              height={110}
              viewBox="0 0 630 110"
              style={{
                position: 'absolute',
                left: 0,
                top: 12,
                pointerEvents: 'none',
                overflow: 'visible',
              }}
            >
              <RoughPaths paths={piggyGeometry.strike} progress={crossProg} />
            </svg>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 36, minHeight: 110 }}>
            <ChalkText
              text="Feito para derreter na sua mão."
              startFrame={F_DERRETER}
              durationFrames={30}
              font="patrick"
              size={40}
              color={CHALK_COLORS.coral}
            />
            <ChalkStamp
              text="SEGREDO DOS 97%"
              startFrame={F_SEGREDO}
              color={CHALK_COLORS.yellow}
              rotate={-5}
              size={40}
              width={360}
              height={84}
              seed={119}
            />
          </div>
        </div>
      </div>

      {/* Mapa horizontal com 4 marcos: A ILUSÃO -> O GOLPE -> A MÁQUINA -> A SAÍDA */}
      <div
        style={{
          position: 'relative',
          marginTop: 52,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '0 24px',
        }}
      >
        <svg
          width={1720}
          height={150}
          viewBox="0 0 1720 150"
          style={{ position: 'absolute', inset: 0, pointerEvents: 'none', overflow: 'visible' }}
        >
          <ChalkArrow
            from={[350, 74]}
            to={[445, 74]}
            startFrame={F_MAPA + 18}
            durationFrames={16}
            color={CHALK_COLORS.muted}
            seed={121}
          />
          <ChalkArrow
            from={[805, 74]}
            to={[900, 74]}
            startFrame={F_MAPA + 46}
            durationFrames={16}
            color={CHALK_COLORS.muted}
            seed={122}
          />
          <ChalkArrow
            from={[1260, 74]}
            to={[1355, 74]}
            startFrame={F_MAPA + 74}
            durationFrames={16}
            color={CHALK_COLORS.muted}
            seed={123}
          />
        </svg>

        {milestones.map((m, idx) => (
          <ChalkBox
            key={m.num}
            width={340}
            height={148}
            startFrame={m.start}
            durationFrames={22}
            color={m.color}
            fillHachure={idx === 3}
            seed={130 + idx}
            style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center' }}
          >
            <div style={{ textAlign: 'center', filter: 'url(#chalk-text-texture)' }}>
              <div
                style={{
                  fontFamily: CHALK_FONTS.patrick,
                  fontSize: 24,
                  color: CHALK_COLORS.muted,
                  letterSpacing: '0.1em',
                }}
              >
                MARCO 0{m.num}
              </div>
              <div
                style={{
                  fontFamily: CHALK_FONTS.caveat,
                  fontSize: 54,
                  fontWeight: 700,
                  color: m.color,
                  lineHeight: 1.05,
                }}
              >
                {m.label}
              </div>
            </div>
          </ChalkBox>
        ))}
      </div>
    </ChalkClipShell>
  );
};
