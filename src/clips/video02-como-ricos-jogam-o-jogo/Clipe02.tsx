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
import rawTs from '../../data/video02-como-ricos-jogam-o-jogo/clipe02_timestamps.json';

const ts = rawTs as ClipAudioTimestamps;
export const VIDEO02_CLIPE02_FRAMES = ts.durationInFrames;

const F_DESTINO = getWordFrame(ts.words, 'destino', { fallback: 220 });
const F_BILHETE = getWordFrame(ts.words, 'bilhete', { fallback: 520 });
const F_INFINITO = getWordFrame(ts.words, 'infinito', { fallback: 780 });
const F_ESCASSOS = getWordFrame(ts.words, 'escassos', { fallback: 980 });

export const Clipe02: React.FC = () => {
  const frame = useCurrentFrame();

  const leftProg = useDrawProgress(F_DESTINO - 40, 40);
  const rightProg = useDrawProgress(F_BILHETE - 30, 42);
  const fruitsProg = useDrawProgress(F_ESCASSOS - 30, 42);
  const evapProg = interpolate(
    frame,
    [F_INFINITO, Math.max(F_INFINITO + 1, F_INFINITO + 95)],
    [0, 1],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.quad) },
  );

  const geo = useMemo(() => {
    const divider = roughGen.line(870, 30, 870, 620, {
      stroke: CHALK_COLORS.muted,
      strokeWidth: 3.5,
      roughness: 1.6,
      seed: 2201,
    });

    // Jogador comum (bonequinho + relógio + notas evaporando)
    const p1Head = roughGen.circle(185, 225, 68, { stroke: CHALK_COLORS.coral, strokeWidth: 4, seed: 2202 });
    const p1Body = roughGen.line(185, 260, 185, 385, { stroke: CHALK_COLORS.coral, strokeWidth: 4, seed: 2203 });
    const p1Arms = roughGen.line(130, 305, 240, 305, { stroke: CHALK_COLORS.coral, strokeWidth: 4, seed: 2204 });
    const p1Legs = roughGen.linearPath(
      [
        [145, 450],
        [185, 385],
        [225, 450],
      ],
      { stroke: CHALK_COLORS.coral, strokeWidth: 4, seed: 2205 },
    );
    const bills = [
      roughGen.rectangle(480, 245, 195, 105, { stroke: CHALK_COLORS.coral, strokeWidth: 4, fill: CHALK_COLORS.coral, fillStyle: 'hachure', hachureGap: 14, seed: 2206 }),
      roughGen.rectangle(505, 270, 195, 105, { stroke: CHALK_COLORS.cream, strokeWidth: 3.2, seed: 2207 }),
    ];

    // Dono de ativos (bonequinho + árvore frondosa com frutos)
    const p2Head = roughGen.circle(1035, 225, 68, { stroke: CHALK_COLORS.green, strokeWidth: 4, seed: 2210 });
    const p2Body = roughGen.line(1035, 260, 1035, 385, { stroke: CHALK_COLORS.green, strokeWidth: 4, seed: 2211 });
    const p2Arms = roughGen.line(980, 305, 1090, 305, { stroke: CHALK_COLORS.green, strokeWidth: 4, seed: 2212 });
    const p2Legs = roughGen.linearPath(
      [
        [995, 450],
        [1035, 385],
        [1075, 450],
      ],
      { stroke: CHALK_COLORS.green, strokeWidth: 4, seed: 2213 },
    );

    const trunk = roughGen.rectangle(1420, 305, 58, 160, {
      stroke: CHALK_COLORS.peach,
      strokeWidth: 4.5,
      fill: CHALK_COLORS.peach,
      fillStyle: 'hachure',
      seed: 2220,
    });
    const canopy = roughGen.circle(1450, 215, 230, {
      stroke: '#39FF9E',
      strokeWidth: 5,
      fill: '#39FF9E',
      fillStyle: 'hachure',
      hachureGap: 14,
      seed: 2221,
    });
    const fruits = [
      roughGen.circle(1390, 175, 30, { stroke: CHALK_COLORS.yellow, fill: CHALK_COLORS.yellow, fillStyle: 'solid', seed: 2222 }),
      roughGen.circle(1465, 145, 30, { stroke: CHALK_COLORS.yellow, fill: CHALK_COLORS.yellow, fillStyle: 'solid', seed: 2223 }),
      roughGen.circle(1515, 215, 30, { stroke: CHALK_COLORS.yellow, fill: CHALK_COLORS.yellow, fillStyle: 'solid', seed: 2224 }),
      roughGen.circle(1425, 245, 30, { stroke: CHALK_COLORS.yellow, fill: CHALK_COLORS.yellow, fillStyle: 'solid', seed: 2225 }),
      roughGen.circle(1490, 275, 28, { stroke: CHALK_COLORS.yellow, fill: CHALK_COLORS.yellow, fillStyle: 'solid', seed: 2226 }),
    ];

    return {
      divider: roughGen.toPaths(divider),
      left: [
        ...roughGen.toPaths(p1Head),
        ...roughGen.toPaths(p1Body),
        ...roughGen.toPaths(p1Arms),
        ...roughGen.toPaths(p1Legs),
      ],
      bills: bills.flatMap((b) => roughGen.toPaths(b)),
      right: [
        ...roughGen.toPaths(p2Head),
        ...roughGen.toPaths(p2Body),
        ...roughGen.toPaths(p2Arms),
        ...roughGen.toPaths(p2Legs),
        ...roughGen.toPaths(trunk),
        ...roughGen.toPaths(canopy),
      ],
      fruits: fruits.flatMap((f) => roughGen.toPaths(f)),
    };
  }, []);

  return (
    <ChalkClipShell timestamps={ts} chapterTag="PARTE 2 • 02/18 • DESTINO FINAL VS. BILHETE DE PASSAGEM">
      <div style={{ textAlign: 'center', marginTop: 8 }}>
        <ChalkText
          text="O Que Você Faz Nos 5 Minutos Depois do Salário?"
          startFrame={15}
          durationFrames={34}
          font="caveat"
          size={68}
          color={CHALK_COLORS.yellow}
          align="center"
        />
      </div>

      <div style={{ position: 'relative', marginTop: 12 }}>
        <svg width={1740} height={620} viewBox="0 0 1740 620" style={{ overflow: 'visible' }}>
          <RoughPaths paths={geo.divider} progress={leftProg} />

          {/* Lado Esquerdo: JOGADOR COMUM */}
          <text x={425} y={78} textAnchor="middle" fill="#FF5C5C" fontFamily={CHALK_FONTS.caveat} fontSize={62} fontWeight={700} opacity={leftProg} style={{ filter: 'url(#chalk-text-texture)' }}>
            JOGADOR COMUM
          </text>
          <text x={425} y={118} textAnchor="middle" fill={CHALK_COLORS.cream} fontFamily={CHALK_FONTS.patrick} fontSize={28} opacity={leftProg}>
            Troca horas por papel que evapora
          </text>

          <RoughPaths paths={geo.left} progress={leftProg} />
          <ChalkArrow from={[275, 310]} to={[455, 310]} startFrame={F_DESTINO} durationFrames={22} color={CHALK_COLORS.coral} strokeWidth={5} seed={2208} />
          <text x={365} y={285} textAnchor="middle" fill={CHALK_COLORS.muted} fontFamily={CHALK_FONTS.patrick} fontSize={26} opacity={leftProg}>
            horas
          </text>

          <g opacity={1 - evapProg * 0.65} transform={`translate(0, ${-evapProg * 42})`}>
            <RoughPaths paths={geo.bills} progress={leftProg} />
            <text x={600} y={335} textAnchor="middle" fill={CHALK_COLORS.white} fontFamily={CHALK_FONTS.caveat} fontSize={50} fontWeight={700} opacity={leftProg}>
              R$ PAPEL
            </text>
          </g>

          {/* Lado Direito: DONO DE ATIVOS */}
          <text x={1310} y={78} textAnchor="middle" fill="#39FF9E" fontFamily={CHALK_FONTS.caveat} fontSize={62} fontWeight={700} opacity={rightProg} style={{ filter: 'url(#chalk-text-texture)' }}>
            DONO DE ATIVOS
          </text>
          <text x={1310} y={118} textAnchor="middle" fill={CHALK_COLORS.cream} fontFamily={CHALK_FONTS.patrick} fontSize={28} opacity={rightProg}>
            Usa o dinheiro como bilhete de passagem
          </text>

          <RoughPaths paths={geo.right} progress={rightProg} />
          <RoughPaths paths={geo.fruits} progress={fruitsProg} />
          <ChalkArrow from={[1120, 310]} to={[1315, 310]} startFrame={F_BILHETE} durationFrames={22} color="#39FF9E" strokeWidth={5} seed={2218} />
          <text x={1215} y={282} textAnchor="middle" fill={CHALK_COLORS.yellow} fontFamily={CHALK_FONTS.patrick} fontSize={26} opacity={rightProg}>
            troca rápido
          </text>
          <text x={1450} y={505} textAnchor="middle" fill={CHALK_COLORS.yellow} fontFamily={CHALK_FONTS.caveat} fontSize={44} fontWeight={700} opacity={fruitsProg}>
            Árvore de Frutos ($)
          </text>
        </svg>

        {/* Caixas resumo inferiores */}
        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: -82, padding: '0 36px' }}>
          <ChalkBox width={760} height={106} startFrame={F_INFINITO} color="#FF5C5C" seed={2230} padding="14px 26px">
            <div style={{ fontFamily: CHALK_FONTS.caveat, fontSize: 44, fontWeight: 700, color: '#FF5C5C', textAlign: 'center', filter: 'url(#chalk-text-texture)' }}>
              Papel-moeda é INFINITO → Perde valor
            </div>
          </ChalkBox>
          <ChalkBox width={760} height={106} startFrame={F_ESCASSOS} color="#39FF9E" fillHachure seed={2231} padding="14px 26px">
            <div style={{ fontFamily: CHALK_FONTS.caveat, fontSize: 44, fontWeight: 700, color: '#39FF9E', textAlign: 'center', filter: 'url(#chalk-text-texture)' }}>
              Ativos reais são ESCASSOS → Sobem de valor
            </div>
          </ChalkBox>
        </div>

        <div style={{ position: 'absolute', left: 530, top: 380 }}>
          <ChalkStamp text="EVAPORANDO!" startFrame={F_INFINITO + 15} color="#FF5C5C" rotate={-8} size={36} width={260} height={74} seed={2235} />
        </div>
      </div>
    </ChalkClipShell>
  );
};
