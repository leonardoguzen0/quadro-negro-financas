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
import rawTs from '../../data/video02-como-ricos-jogam-o-jogo/clipe15_timestamps.json';

const ts = rawTs as ClipAudioTimestamps;
export const VIDEO02_CLIPE15_FRAMES = ts.durationInFrames;

const F_VALE = getWordFrame(ts.words, 'Tedio', { fallback: 320 });
const F_ATALHO = getWordFrame(ts.words, 'atalho', { fallback: 780 });
const F_CHATO = getWordFrame(ts.words, 'chato', { fallback: 1050 });

export const Clipe15: React.FC = () => {
  const axesProg = useDrawProgress(30, 34);
  const valleyProg = useDrawProgress(F_VALE - 20, 36);
  const curveProg = useDrawProgress(F_VALE + 15, 130);
  const quitProg = useDrawProgress(F_ATALHO - 20, 30);

  const geo = useMemo(() => {
    const axisY = roughGen.line(130, 495, 130, 85, { stroke: CHALK_COLORS.white, strokeWidth: 4, seed: 3501 });
    const axisX = roughGen.line(130, 495, 1620, 495, { stroke: CHALK_COLORS.white, strokeWidth: 4, seed: 3502 });

    // Zona cinza "VALE DO TÉDIO" (Primeiros 2-3 anos)
    const valley = roughGen.rectangle(136, 95, 480, 396, {
      stroke: CHALK_COLORS.muted,
      strokeWidth: 3,
      fill: CHALK_COLORS.muted,
      fillStyle: 'hachure',
      hachureGap: 15,
      fillWeight: 0.9,
      seed: 3505,
    });

    // Curva lenta no vale e explosiva depois
    const curve = roughGen.curve(
      [
        [135, 488],
        [320, 476],
        [520, 456],
        [720, 415],
        [980, 325],
        [1280, 200],
        [1560, 75],
      ],
      { stroke: '#39FF9E', strokeWidth: 6.5, roughness: 1.5, seed: 3510 },
    );

    // Bonequinho desistindo exatamente na borda do Vale do Tédio
    const pHead = roughGen.circle(555, 360, 38, { stroke: '#FF5C5C', strokeWidth: 4, seed: 3520 });
    const pBody = roughGen.line(555, 380, 555, 435, { stroke: '#FF5C5C', strokeWidth: 4, seed: 3521 });
    const pLegs = roughGen.linearPath(
      [
        [530, 470],
        [555, 435],
        [580, 470],
      ],
      { stroke: '#FF5C5C', strokeWidth: 4, seed: 3522 },
    );

    return {
      axes: [...roughGen.toPaths(axisY), ...roughGen.toPaths(axisX)],
      valley: roughGen.toPaths(valley),
      curve: roughGen.toPaths(curve),
      quitter: [...roughGen.toPaths(pHead), ...roughGen.toPaths(pBody), ...roughGen.toPaths(pLegs)],
    };
  }, []);

  return (
    <ChalkClipShell timestamps={ts} chapterTag="PARTE 2 • 15/18 • POR QUE 90% DESISTEM">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 8 }}>
        <ChalkText
          text="O Perigo Real: O Vale do Tédio"
          startFrame={14}
          durationFrames={34}
          font="caveat"
          size={74}
          color={CHALK_COLORS.yellow}
          underline
          underlineWidth={740}
          seed={3500}
        />
        <ChalkStamp text="90% ABANDONAM AQUI!" startFrame={F_VALE} color="#FF5C5C" rotate={-4} size={40} width={440} height={82} seed={3530} />
      </div>

      <svg width={1740} height={545} viewBox="40 50 1640 495" style={{ overflow: 'visible', marginTop: 10 }}>
        {/* Área cinza do Vale do Tédio */}
        <g opacity={0.5}>
          <RoughPaths paths={geo.valley} progress={valleyProg} />
        </g>
        <text x={375} y={160} textAnchor="middle" fill={CHALK_COLORS.cream} fontFamily={CHALK_FONTS.caveat} fontSize={54} fontWeight={700} opacity={valleyProg}>
          VALE DO TÉDIO
        </text>
        <text x={375} y={204} textAnchor="middle" fill={CHALK_COLORS.muted} fontFamily={CHALK_FONTS.patrick} fontSize={30} opacity={valleyProg}>
          Primeiros 2 a 3 anos (parece lento)
        </text>

        <RoughPaths paths={geo.axes} progress={axesProg} />
        <RoughPaths paths={geo.curve} progress={curveProg} />

        {/* Bonequinho desistindo antes da curva explodir */}
        <RoughPaths paths={geo.quitter} progress={quitProg} />
        <ChalkArrow from={[560, 325]} to={[685, 255]} startFrame={F_ATALHO} durationFrames={22} color="#FF5C5C" strokeWidth={5} seed={3525} />
        <text x={710} y={258} fill="#FF5C5C" fontFamily={CHALK_FONTS.caveat} fontSize={44} fontWeight={700} opacity={quitProg}>
          Desiste atrás de atalho!
        </text>

        {/* Rótulo da explosão depois do Vale */}
        <text x={1350} y={120} textAnchor="middle" fill="#39FF9E" fontFamily={CHALK_FONTS.caveat} fontSize={56} fontWeight={700} opacity={curveProg}>
          A EXPLOSÃO! 🚀
        </text>

        <text x={375} y={534} textAnchor="middle" fill={CHALK_COLORS.muted} fontFamily={CHALK_FONTS.patrick} fontSize={28} opacity={axesProg}>
          Anos 1–3
        </text>
        <text x={1180} y={534} textAnchor="middle" fill="#39FF9E" fontFamily={CHALK_FONTS.patrick} fontSize={28} opacity={axesProg}>
          Longo Prazo (Consistência)
        </text>
      </svg>

      <div style={{ display: 'flex', justifyContent: 'center', marginTop: 6 }}>
        <ChalkBox width={1440} height={92} startFrame={F_CHATO - 15} color={CHALK_COLORS.yellow} fillHachure seed={3535} padding="12px 28px">
          <div style={{ fontFamily: CHALK_FONTS.caveat, fontSize: 44, fontWeight: 700, color: CHALK_COLORS.yellow, textAlign: 'center', filter: 'url(#chalk-text-texture)' }}>
            Ficar rico de verdade é CHATO no começo e EMOCIONANTE no final.
          </div>
        </ChalkBox>
      </div>
    </ChalkClipShell>
  );
};
