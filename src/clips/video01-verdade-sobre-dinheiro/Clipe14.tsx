import React, { useMemo } from 'react';
import { Easing, interpolate, useCurrentFrame } from 'remotion';
import { ChalkText } from '../../components/ChalkText';
import { ChalkShark } from '../../components/ChalkShark';
import { SfxEvent } from '../../components/SfxEvent';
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
import rawTs from '../../data/video01-verdade-sobre-dinheiro/clipe14_timestamps.json';

const ts = rawTs as ClipAudioTimestamps;
export const VIDEO01_CLIPE14_FRAMES = ts.durationInFrames;

const F_DOLAR = getWordFrame(ts.words, 'dolares', { fallback: 180 });
const F_92 = getWordFrame(ts.words, 'noventa', { fallback: 380 });
const F_BRASIL = getWordFrame(ts.words, 'Brasil', { fallback: 580 });
const F_DOZE = getWordFrame(ts.words, 'doze', { fallback: 980 });
const F_CORROIDO = getWordFrame(ts.words, 'corroido', { fallback: 1180 });

export const Clipe14: React.FC = () => {
  const frame = useCurrentFrame();

  const billProg = useDrawProgress(F_BRASIL, 36);
  // Nota de R$ 100 apagando da direita para a esquerda até sobrar apenas uma tirinha (12%)
  const erasePercent = interpolate(frame, [F_DOZE - 30, F_CORROIDO + 75], [0, 88], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.inOut(Easing.cubic),
  });

  const geo = useMemo(() => {
    const bill = roughGen.rectangle(16, 16, 1080, 210, {
      stroke: CHALK_COLORS.blue,
      strokeWidth: 4.5,
      fill: CHALK_COLORS.blue,
      fillStyle: 'hachure',
      hachureGap: 16,
      fillWeight: 0.9,
      seed: 1401,
    });
    const inner = roughGen.rectangle(36, 36, 1040, 170, {
      stroke: CHALK_COLORS.cream,
      strokeWidth: 2.5,
      seed: 1402,
    });
    return [...roughGen.toPaths(bill), ...roughGen.toPaths(inner)];
  }, []);

  const remainingPct = Math.round(100 - erasePercent);

  return (
    <ChalkClipShell timestamps={ts} chapterTag="14/18 • O PODER DE COMPRA DERRETENDO">
      <SfxEvent sfx="chalk_write" from={15} />
      <SfxEvent sfx="alert_drop" from={F_92} />
      <SfxEvent sfx="alert_drop" from={F_DOZE} />
      <SfxEvent sfx="crack" from={F_CORROIDO} />
      <ChalkShark pose="triste" x={28} y={505} size={235} delay={F_DOZE - 15} />
      <div style={{ marginTop: 10, textAlign: 'center' }}>
        <ChalkText
          text="O Que Aconteceu Com Quem Guardou Dinheiro?"
          startFrame={15}
          durationFrames={34}
          font="caveat"
          size={72}
          color={CHALK_COLORS.yellow}
          align="center"
        />
      </div>

      {/* Comparativo gigante lado a lado */}
      <div style={{ display: 'flex', justifyContent: 'space-between', gap: 40, marginTop: 22 }}>
        {/* Esquerda: EUA */}
        <ChalkBox width={840} height={320} startFrame={F_DOLAR - 25} color={CHALK_COLORS.yellow} seed={1410} padding="26px 34px">
          <div style={{ position: 'relative', height: '100%', filter: 'url(#chalk-text-texture)' }}>
            <div style={{ fontFamily: CHALK_FONTS.patrick, fontSize: 30, color: CHALK_COLORS.muted }}>
              ESTADOS UNIDOS (DESDE 1971)
            </div>
            <div style={{ fontFamily: CHALK_FONTS.caveat, fontSize: 78, fontWeight: 700, color: CHALK_COLORS.white, marginTop: 10 }}>
              US$ 100  ➔  <span style={{ color: '#FF5C5C' }}>US$ 8</span>
            </div>
            <div style={{ fontFamily: CHALK_FONTS.patrick, fontSize: 32, color: CHALK_COLORS.cream, marginTop: 6 }}>
              Mesmo número no papel • 92% do valor evaporou
            </div>
            <div style={{ position: 'absolute', right: 8, top: 8 }}>
              <ChalkStamp text="-92%" startFrame={F_92} color="#FF5C5C" rotate={8} size={62} width={190} height={92} seed={1412} />
            </div>
          </div>
        </ChalkBox>

        {/* Direita: Brasil */}
        <ChalkBox width={840} height={320} startFrame={F_BRASIL - 10} color={CHALK_COLORS.blue} fillHachure seed={1420} padding="26px 34px">
          <div style={{ position: 'relative', height: '100%', filter: 'url(#chalk-text-texture)' }}>
            <div style={{ fontFamily: CHALK_FONTS.patrick, fontSize: 30, color: CHALK_COLORS.muted }}>
              BRASIL (PLANO REAL • DESDE 1994)
            </div>
            <div style={{ fontFamily: CHALK_FONTS.caveat, fontSize: 78, fontWeight: 700, color: CHALK_COLORS.white, marginTop: 10 }}>
              R$ 100  ➔  <span style={{ color: '#FF5C5C' }}>R$ 12</span>
            </div>
            <div style={{ fontFamily: CHALK_FONTS.patrick, fontSize: 32, color: CHALK_COLORS.cream, marginTop: 6 }}>
              De um carrinho cheio para poucas compras
            </div>
            <div style={{ position: 'absolute', right: 8, top: 8 }}>
              <ChalkStamp text="-88%" startFrame={F_DOZE} color="#FF5C5C" rotate={-7} size={62} width={190} height={92} seed={1422} />
            </div>
          </div>
        </ChalkBox>
      </div>

      {/* Nota de R$ 100 apagando na lousa até sobrar só uma tirinha */}
      <div
        style={{
          marginTop: 34,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
        }}
      >
        <div
          style={{
            width: 1120,
            display: 'flex',
            justifyContent: 'space-between',
            marginBottom: 8,
            fontFamily: CHALK_FONTS.patrick,
            fontSize: 28,
            color: CHALK_COLORS.cream,
          }}
        >
          <span>Nota de R$ 100 (1994 → Hoje)</span>
          <span style={{ color: remainingPct < 30 ? '#FF5C5C' : CHALK_COLORS.yellow }}>
            Poder de compra restante: {remainingPct}%
          </span>
        </div>

        <div style={{ position: 'relative', width: 1120, height: 242 }}>
          {/* Contorno fantasma do que foi apagado */}
          <div
            style={{
              position: 'absolute',
              left: 16,
              top: 16,
              width: 1080,
              height: 210,
              border: `2px dashed ${CHALK_COLORS.muted}55`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontFamily: CHALK_FONTS.caveat,
              fontSize: 52,
              color: `${CHALK_COLORS.coral}99`,
              opacity: erasePercent > 15 ? 0.85 : 0,
            }}
          >
            APAGADO PELA INFLAÇÃO SEM ENCOSTAR NA SUA CARTEIRA
          </div>

          {/* Nota real sendo apagada via clipPath da direita para a esquerda */}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              clipPath: `inset(0% ${erasePercent}% 0% 0%)`,
            }}
          >
            <svg width={1120} height={242} viewBox="0 0 1120 242">
              <RoughPaths paths={geo} progress={billProg} />
              <text x={85} y={108} fill={CHALK_COLORS.white} fontFamily={CHALK_FONTS.caveat} fontSize={70} fontWeight={700} opacity={billProg}>
                100
              </text>
              <text x={560} y={135} textAnchor="middle" fill={CHALK_COLORS.white} fontFamily={CHALK_FONTS.caveat} fontSize={88} fontWeight={700} opacity={billProg}>
                CEM REAIS — R$ 100,00
              </text>
            </svg>
          </div>
        </div>
      </div>
    </ChalkClipShell>
  );
};
