import React, { useMemo } from 'react';
import { useCurrentFrame } from 'remotion';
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
import rawTs from '../../data/video02-como-ricos-jogam-o-jogo/clipe17_timestamps.json';

const ts = rawTs as ClipAudioTimestamps;
export const VIDEO02_CLIPE17_FRAMES = ts.durationInFrames;

const F_GRAFICO = getWordFrame(ts.words, 'grafico', { fallback: 130 });
const F_AUTOMATIZE = getWordFrame(ts.words, 'Automatize', { fallback: 480 });
const F_PAGUE = getWordFrame(ts.words, 'Pague', { fallback: 920 });

export const Clipe17: React.FC = () => {
  const frame = useCurrentFrame();

  const chaosProg = useDrawProgress(F_GRAFICO - 25, 36);
  const crossProg = useDrawProgress(F_GRAFICO + 55, 24);
  const calProg = useDrawProgress(F_AUTOMATIZE - 20, 38);
  const checksProg = useDrawProgress(F_AUTOMATIZE + 18, 85);

  const flicker = frame % 12 < 6 ? 1 : 0.7;

  const geo = useMemo(() => {
    // Tela caótica de day trade
    const screen = roughGen.rectangle(50, 100, 680, 420, {
      stroke: CHALK_COLORS.coral,
      strokeWidth: 4.5,
      seed: 3701,
    });
    const candles = Array.from({ length: 14 }, (_, i) => {
      const h = 45 + ((i * 53) % 165);
      const y = 390 - h - ((i * 29) % 80);
      const isUp = i % 2 === 0;
      return roughGen.rectangle(88 + i * 44, y, 24, h, {
        stroke: isUp ? '#39FF9E' : '#FF5C5C',
        strokeWidth: 3,
        fill: isUp ? '#39FF9E' : '#FF5C5C',
        fillStyle: 'hachure',
        seed: 3710 + i,
      });
    });
    const x1 = roughGen.line(35, 85, 745, 535, { stroke: '#FF5C5C', strokeWidth: 14, roughness: 1.9, seed: 3730 });
    const x2 = roughGen.line(745, 85, 35, 535, { stroke: '#FF5C5C', strokeWidth: 14, roughness: 1.9, seed: 3731 });

    // Calendário mensal automático à direita
    const cal = roughGen.rectangle(940, 100, 720, 420, {
      stroke: '#39FF9E',
      strokeWidth: 5,
      seed: 3740,
    });
    const calHeader = roughGen.rectangle(940, 100, 720, 88, {
      stroke: '#39FF9E',
      strokeWidth: 4,
      fill: '#39FF9E',
      fillStyle: 'hachure',
      hachureGap: 14,
      seed: 3741,
    });
    const months = ['JAN', 'FEV', 'MAR', 'ABR', 'MAI', 'JUN', 'JUL', 'AGO', 'SET', 'OUT', 'NOV', 'DEZ'];
    const checks = months.map((_, i) => {
      const col = i % 4;
      const row = Math.floor(i / 4);
      const cx = 1030 + col * 172;
      const cy = 248 + row * 98;
      return {
        label: months[i],
        cx,
        cy,
        paths: roughGen.toPaths(
          roughGen.linearPath(
            [
              [cx - 22, cy + 4],
              [cx - 4, cy + 22],
              [cx + 28, cy - 16],
            ],
            { stroke: '#39FF9E', strokeWidth: 5.5, seed: 3750 + i },
          ),
        ),
      };
    });

    return {
      screen: roughGen.toPaths(screen),
      candles: candles.flatMap((c) => roughGen.toPaths(c)),
      cross: [...roughGen.toPaths(x1), ...roughGen.toPaths(x2)],
      cal: [...roughGen.toPaths(cal), ...roughGen.toPaths(calHeader)],
      checks,
    };
  }, []);

  return (
    <ChalkClipShell timestamps={ts} chapterTag="PARTE 2 • 17/18 • O BÁSICO BEM FEITO NO PILOTO AUTOMÁTICO">
      <div style={{ textAlign: 'center', marginTop: 8 }}>
        <ChalkText
          text="Esqueça Atalhos — Automatize o Básico Todo Mês"
          startFrame={14}
          durationFrames={34}
          font="caveat"
          size={70}
          color={CHALK_COLORS.yellow}
          align="center"
        />
      </div>

      <div style={{ position: 'relative', marginTop: 10 }}>
        <svg width={1740} height={540} viewBox="0 70 1740 480" style={{ overflow: 'visible' }}>
          {/* Tela caótica riscada */}
          <RoughPaths paths={geo.screen} progress={chaosProg} />
          <g opacity={flicker}>
            <RoughPaths paths={geo.candles} progress={chaosProg} />
          </g>
          <RoughPaths paths={geo.cross} progress={crossProg} />

          {/* Calendário automático */}
          <RoughPaths paths={geo.cal} progress={calProg} />
          <text x={1300} y={160} textAnchor="middle" fill={CHALK_COLORS.white} fontFamily={CHALK_FONTS.caveat} fontSize={50} fontWeight={700} opacity={calProg}>
            APORTE MENSAL AUTOMÁTICO
          </text>

          {geo.checks.map((m, i) => {
            const p = Math.min(1, Math.max(0, checksProg * geo.checks.length - i));
            return (
              <g key={m.label}>
                <text x={m.cx} y={m.cy - 22} textAnchor="middle" fill={CHALK_COLORS.cream} fontFamily={CHALK_FONTS.patrick} fontSize={24} opacity={calProg}>
                  {m.label}
                </text>
                <RoughPaths paths={m.paths} progress={p} />
              </g>
            );
          })}
        </svg>

        <div style={{ position: 'absolute', left: 155, top: 245 }}>
          <ChalkStamp text="DAY TRADE / APOSTAS" startFrame={F_GRAFICO + 65} color="#FF5C5C" rotate={-7} size={42} width={460} height={88} seed={3780} />
        </div>

        <div style={{ display: 'flex', justifyContent: 'center', marginTop: 4 }}>
          <ChalkBox width={1380} height={96} startFrame={F_PAGUE - 15} color="#39FF9E" fillHachure seed={3785} padding="14px 28px">
            <div style={{ fontFamily: CHALK_FONTS.caveat, fontSize: 48, fontWeight: 700, color: '#39FF9E', textAlign: 'center', filter: 'url(#chalk-text-texture)' }}>
              Pague o seu EU DO FUTURO primeiro — no dia em que o dinheiro cai na conta!
            </div>
          </ChalkBox>
        </div>
      </div>
    </ChalkClipShell>
  );
};
