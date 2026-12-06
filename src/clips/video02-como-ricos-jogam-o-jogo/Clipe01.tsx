import React, { useMemo } from 'react';
import { Easing, interpolate, useCurrentFrame } from 'remotion';
import { ChalkText } from '../../components/ChalkText';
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
import rawTs from '../../data/video02-como-ricos-jogam-o-jogo/clipe01_timestamps.json';

const ts = rawTs as ClipAudioTimestamps;
export const VIDEO02_CLIPE01_FRAMES = ts.durationInFrames;

const F_REGUA = getWordFrame(ts.words, 'regua', { fallback: 220 });
const F_RICOS = getWordFrame(ts.words, 'ricos', { fallback: 430 });
const F_SEGURAR = getWordFrame(ts.words, 'segurar', { fallback: 650 });
const F_PLAYBOOK = getWordFrame(ts.words, 'playbook', { fallback: 960 });

export const Clipe01: React.FC = () => {
  const frame = useCurrentFrame();

  const rulerProg = useDrawProgress(25, 36);
  const handProg = useDrawProgress(F_RICOS, 34);
  const shieldProg = useDrawProgress(F_SEGURAR, 38);

  const shrinkProg = interpolate(
    frame,
    [F_REGUA, Math.max(F_REGUA + 1, F_RICOS)],
    [0, 1],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.inOut(Easing.cubic) },
  );
  const recoverProg = interpolate(
    frame,
    [F_RICOS + 10, Math.max(F_RICOS + 11, F_SEGURAR + 25)],
    [0, 1],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic) },
  );
  const rulerScale = 1 - shrinkProg * 0.42 + recoverProg * 0.42;

  const geo = useMemo(() => {
    const ruler = roughGen.rectangle(20, 42, 680, 96, {
      stroke: CHALK_COLORS.yellow,
      strokeWidth: 4.5,
      fill: CHALK_COLORS.yellow,
      fillStyle: 'hachure',
      hachureGap: 18,
      fillWeight: 0.8,
      seed: 2101,
    });
    const ticks = Array.from({ length: 13 }, (_, i) =>
      roughGen.line(52 + i * 50, 44, 52 + i * 50, i % 4 === 0 ? 84 : 66, {
        stroke: CHALK_COLORS.white,
        strokeWidth: 2.6,
        seed: 2110 + i,
      }),
    );

    // Mão estilizada em giz verde segurando a régua
    const palm = roughGen.rectangle(620, 32, 92, 118, {
      stroke: '#39FF9E',
      strokeWidth: 5,
      fill: '#39FF9E',
      fillStyle: 'hachure',
      hachureGap: 12,
      seed: 2130,
    });
    const thumb = roughGen.ellipse(610, 56, 48, 28, {
      stroke: '#39FF9E',
      strokeWidth: 4.5,
      seed: 2131,
    });

    // Grande escudo envolvendo os 4 pilares
    const shield = roughGen.polygon(
      [
        [870, 22],
        [1675, 70],
        [1630, 390],
        [870, 465],
        [110, 390],
        [65, 70],
      ],
      {
        stroke: '#39FF9E',
        strokeWidth: 5,
        roughness: 1.8,
        seed: 2140,
      },
    );

    return {
      ruler: [...roughGen.toPaths(ruler), ...ticks.flatMap((t) => roughGen.toPaths(t))],
      hand: [...roughGen.toPaths(palm), ...roughGen.toPaths(thumb)],
      shield: roughGen.toPaths(shield),
    };
  }, []);

  const pillars = [
    { icon: '🏛️', label: 'ATIVOS', sub: 'Bens que geram valor', color: CHALK_COLORS.green, start: F_PLAYBOOK - 60 },
    { icon: '💧', label: 'FLUXO', sub: 'Renda recorrente', color: CHALK_COLORS.blue, start: F_PLAYBOOK - 30 },
    { icon: '💎', label: 'ESCASSEZ', sub: 'Impossível imprimir', color: CHALK_COLORS.yellow, start: F_PLAYBOOK },
    { icon: '⏳', label: 'TEMPO', sub: 'Juros compostos', color: CHALK_COLORS.peach, start: F_PLAYBOOK + 30 },
  ];

  return (
    <ChalkClipShell timestamps={ts} chapterTag="PARTE 2 • 01/18 • ONDE OS RICOS COLOCAM O DINHEIRO">
      {/* Cabeçalho + Régua sendo travada pela mão verde */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 14 }}>
        <div>
          <ChalkText
            text="O Playbook de Quem Joga Com a Máquina"
            startFrame={14}
            durationFrames={34}
            font="caveat"
            size={68}
            color={CHALK_COLORS.yellow}
            underline
            underlineWidth={880}
            seed={2100}
          />
          <div style={{ marginTop: 8, position: 'relative', width: 760, height: 155 }}>
            <div style={{ transformOrigin: 'left center', transform: `scaleX(${rulerScale})` }}>
              <svg width={760} height={155} viewBox="0 0 760 155" style={{ overflow: 'visible' }}>
                <RoughPaths paths={geo.ruler} progress={rulerProg} />
                <text x={320} y={118} textAnchor="middle" fill={CHALK_COLORS.white} fontFamily={CHALK_FONTS.caveat} fontSize={44} fontWeight={700} opacity={rulerProg}>
                  RÉGUA DO DINHEIRO
                </text>
              </svg>
            </div>
            <svg width={760} height={155} viewBox="0 0 760 155" style={{ position: 'absolute', inset: 0, overflow: 'visible', pointerEvents: 'none' }}>
              <RoughPaths paths={geo.hand} progress={handProg} />
            </svg>
          </div>
        </div>

        <ChalkStamp
          text="PARTE 2: A SAÍDA!"
          startFrame={F_RICOS}
          color="#39FF9E"
          rotate={-5}
          size={46}
          width={390}
          height={90}
          seed={2135}
        />
      </div>

      {/* Escudo gigante em giz verde ao redor dos 4 ícones */}
      <div style={{ position: 'relative', width: 1740, height: 470, marginTop: 12 }}>
        <svg width={1740} height={470} viewBox="0 0 1740 470" style={{ position: 'absolute', inset: 0, overflow: 'visible' }}>
          <RoughPaths paths={geo.shield} progress={shieldProg} />
        </svg>

        <div
          style={{
            position: 'relative',
            zIndex: 4,
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            gap: 34,
            paddingTop: 118,
          }}
        >
          {pillars.map((p, idx) => (
            <ChalkBox
              key={p.label}
              width={325}
              height={215}
              startFrame={p.start}
              color={p.color}
              fillHachure
              seed={2150 + idx}
              padding="18px 20px"
            >
              <div style={{ textAlign: 'center', filter: 'url(#chalk-text-texture)' }}>
                <div style={{ fontSize: 52, lineHeight: 1.1 }}>{p.icon}</div>
                <div style={{ fontFamily: CHALK_FONTS.caveat, fontSize: 54, fontWeight: 700, color: p.color, marginTop: 6 }}>
                  {p.label}
                </div>
                <div style={{ fontFamily: CHALK_FONTS.patrick, fontSize: 24, color: CHALK_COLORS.cream, marginTop: 4 }}>
                  {p.sub}
                </div>
              </div>
            </ChalkBox>
          ))}
        </div>
      </div>
    </ChalkClipShell>
  );
};
