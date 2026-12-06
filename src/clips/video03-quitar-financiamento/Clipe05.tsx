import React, { useMemo } from 'react';
import { Easing, interpolate, useCurrentFrame } from 'remotion';
import { ChalkText } from '../../components/ChalkText';
import { SfxEvent } from '../../components/SfxEvent';
import {
  ChalkClipShell,
  roughGen,
  RoughPaths,
  useDrawProgress,
} from '../../components/ChalkPrimitives';
import { ChalkInteractiveBox } from '../../components/interactive';
import {
  CHALK_COLORS,
  CHALK_FONTS,
  ClipAudioTimestamps,
  getWordFrame,
} from '../../components/chalkTheme';
import { SharkSwap } from './shared';
import rawTs from '../../data/video03-quitar-financiamento/clipe05_timestamps.json';

const ts = rawTs as ClipAudioTimestamps;
export const VIDEO03_CLIPE05_FRAMES = ts.durationInFrames;

const F_LEI = getWordFrame(ts.words, 'artigo', { fallback: 180 });
const F_ANTECIPAR = getWordFrame(ts.words, 'antecipar', { fallback: 400 });
const F_PARCELA60 = getWordFrame(ts.words, '60', { fallback: 580 });
const F_ARRANCAR = getWordFrame(ts.words, 'obrigado', { fallback: 850 });

export const Clipe05: React.FC = () => {
  const frame = useCurrentFrame();

  const billProg = useDrawProgress(F_PARCELA60 - 15, 28);
  const shrinkProg = interpolate(frame, [F_ARRANCAR - 20, F_ARRANCAR + 32], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

  const billGeo = useMemo(() => {
    const bigBill = roughGen.rectangle(10, 10, 560, 210, {
      stroke: CHALK_COLORS.cream,
      strokeWidth: 4,
      roughness: 1.7,
      seed: 3501,
    });
    const bigInner = roughGen.rectangle(26, 26, 528, 178, {
      stroke: CHALK_COLORS.muted,
      strokeWidth: 2,
      seed: 3502,
    });
    const smallBill = roughGen.rectangle(10, 34, 340, 162, {
      stroke: CHALK_COLORS.green,
      strokeWidth: 4.8,
      fill: CHALK_COLORS.green,
      fillStyle: 'hachure',
      hachureGap: 15,
      roughness: 1.6,
      seed: 3503,
    });
    const arrow = roughGen.line(600, 115, 760, 115, {
      stroke: CHALK_COLORS.yellow,
      strokeWidth: 7,
      seed: 3504,
    });
    const head = roughGen.linearPath(
      [
        [734, 92],
        [764, 115],
        [734, 138],
      ],
      { stroke: CHALK_COLORS.yellow, strokeWidth: 7, seed: 3505 },
    );
    const strike = roughGen.line(48, 152, 520, 74, {
      stroke: '#FF6B6B',
      strokeWidth: 8,
      seed: 3506,
    });
    return {
      big: [...roughGen.toPaths(bigBill), ...roughGen.toPaths(bigInner)],
      small: roughGen.toPaths(smallBill),
      arrow: [...roughGen.toPaths(arrow), ...roughGen.toPaths(head)],
      strike: roughGen.toPaths(strike),
    };
  }, []);

  const currentPrice = Math.round(interpolate(shrinkProg, [0, 1], [1151, 351]));

  return (
    <ChalkClipShell
      timestamps={ts}
      chapterTag="05/16 • A BRECHA LEGAL QUE O BANCO ESCONDE"
      background="09_lousa_positivo_verde_sutil.jpg"
    >
      <SfxEvent sfx="whoosh" from={F_LEI} />
      <SfxEvent sfx="pop" from={F_PARCELA60} />
      <SfxEvent sfx="cash_ding" from={F_ARRANCAR} />

      {/* Tubarão: 16_espantado_exclamacao -> 19_olhos_dinheiro */}
      <SharkSwap
        poseA="espantado_exclamacao"
        poseB="olhos_dinheiro"
        switchFrame={F_ARRANCAR - 10}
        x={1485}
        y={505}
        size={265}
        delay={8}
      />

      <div style={{ marginTop: 22 }}>
        <ChalkText
          text="A LEI FEDERAL QUE OBRIGA O BANCO A CORTAR OS JUROS"
          startFrame={8}
          durationFrames={32}
          font="caveat"
          size={74}
          weight={700}
          color={CHALK_COLORS.yellow}
        />
      </div>

      {/* ChalkInteractiveBox dourada/verde com ícone de balança/lei */}
      <div style={{ marginTop: 30 }}>
        <ChalkInteractiveBox
          variant="yellow"
          icon="law"
          explode
          startFrame={F_LEI - 8}
          width={1440}
          height={186}
          badge="DIREITO GARANTIDO POR LEI FEDERAL NO BRASIL"
          title="ART. 52, §2º DO CÓDIGO DE DEFESA DO CONSUMIDOR"
          subtitle="Liquidação antecipada do débito, total ou parcialmente, mediante redução proporcional dos juros e demais acréscimos."
          seed={3510}
        />
      </div>

      {/* Ilustração da nota de R$ 1.151 encolhendo para R$ 351 */}
      <div
        style={{
          marginTop: 56,
          display: 'flex',
          alignItems: 'center',
          paddingLeft: 46,
          position: 'relative',
          height: 245,
        }}
      >
        {/* Nota Original R$ 1.151 */}
        <div style={{ position: 'relative', width: 580, height: 230, opacity: billProg }}>
          <svg width={580} height={230} viewBox="0 0 580 230" style={{ position: 'absolute', inset: 0, overflow: 'visible' }}>
            <RoughPaths paths={billGeo.big} progress={billProg} />
            <RoughPaths paths={billGeo.strike} progress={shrinkProg} />
          </svg>
          <div
            style={{
              position: 'relative',
              zIndex: 2,
              height: '100%',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              filter: 'url(#chalk-text-texture)',
            }}
          >
            <span style={{ fontFamily: CHALK_FONTS.patrick, fontSize: 28, color: CHALK_COLORS.muted }}>
              PARCELA 60 NO FUTURO (5 ANOS DE JUROS)
            </span>
            <span style={{ fontFamily: CHALK_FONTS.caveat, fontSize: 96, fontWeight: 700, color: CHALK_COLORS.white, lineHeight: 1 }}>
              R$ 1.151
            </span>
          </div>
        </div>

        {/* Seta amarela */}
        <svg width={200} height={230} viewBox="580 0 200 230" style={{ overflow: 'visible' }}>
          <RoughPaths paths={billGeo.arrow} progress={shrinkProg} />
        </svg>

        {/* Nota Encolhida R$ 351 */}
        <div
          style={{
            position: 'relative',
            width: 360,
            height: 230,
            opacity: interpolate(shrinkProg, [0, 0.25, 1], [0, 1, 1]),
            transform: `scale(${interpolate(shrinkProg, [0, 1], [0.86, 1.06])})`,
          }}
        >
          <svg width={360} height={230} viewBox="0 0 360 230" style={{ position: 'absolute', inset: 0, overflow: 'visible' }}>
            <RoughPaths paths={billGeo.small} progress={shrinkProg} fillOpacity={0.22} />
          </svg>
          <div
            style={{
              position: 'relative',
              zIndex: 2,
              height: '100%',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              filter: 'url(#chalk-text-texture)',
            }}
          >
            <span style={{ fontFamily: CHALK_FONTS.patrick, fontSize: 26, color: CHALK_COLORS.yellow }}>
              HOJE (SEM JUROS)
            </span>
            <span style={{ fontFamily: CHALK_FONTS.caveat, fontSize: 96, fontWeight: 700, color: CHALK_COLORS.green, lineHeight: 1 }}>
              R$ {currentPrice.toLocaleString('pt-BR')}
            </span>
          </div>
        </div>
      </div>

      {/* Nota de reforço */}
      <div style={{ marginTop: 18, paddingLeft: 48 }}>
        <ChalkText
          text="5 anos de juros compostos simplesmente deixam de existir quando você antecipa."
          startFrame={F_ANTECIPAR}
          durationFrames={34}
          font="patrick"
          size={34}
          color={CHALK_COLORS.green}
        />
      </div>
    </ChalkClipShell>
  );
};
