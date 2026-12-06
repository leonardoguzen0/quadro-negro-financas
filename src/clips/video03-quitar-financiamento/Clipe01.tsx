import React, { useMemo } from 'react';
import { interpolate, useCurrentFrame } from 'remotion';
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
import { ChalkCarIllustration, SharkSwap } from './shared';
import rawTs from '../../data/video03-quitar-financiamento/clipe01_timestamps.json';

const ts = rawTs as ClipAudioTimestamps;
export const VIDEO03_CLIPE01_FRAMES = ts.durationInFrames;

// Marcos exatos da narração
const F_CARRO = getWordFrame(ts.words, 'concessionaria', { fallback: 45 });
const F_ENTRADA = getWordFrame(ts.words, 'entrada', { fallback: 220 });
const F_CALC = getWordFrame(ts.words, 'calculadora', { fallback: 520 });
const F_TOTAL = getWordFrame(ts.words, '80', { fallback: 780 });
const F_JUROS = getWordFrame(ts.words, '30', { fallback: 870 });
const F_DOIS_CARROS = getWordFrame(ts.words, 'dois', { fallback: 940 });

export const Clipe01: React.FC = () => {
  const frame = useCurrentFrame();

  const carProg = useDrawProgress(F_CARRO, 32);
  const calcBoxProg = useDrawProgress(F_ENTRADA, 24);
  const line1Prog = useDrawProgress(F_ENTRADA + 18, 22);
  const line2Prog = useDrawProgress(F_CALC, 26);
  const totalProg = useDrawProgress(F_TOTAL - 10, 24);
  const jurosProg = useDrawProgress(F_JUROS, 22);

  const calcPaths = useMemo(() => {
    const body = roughGen.rectangle(8, 8, 720, 396, {
      stroke: CHALK_COLORS.white,
      strokeWidth: 4,
      roughness: 1.7,
      seed: 3110,
    });
    const screen = roughGen.rectangle(30, 30, 676, 86, {
      stroke: CHALK_COLORS.yellow,
      strokeWidth: 3,
      roughness: 1.4,
      seed: 3111,
    });
    const divider = roughGen.line(34, 286, 702, 286, {
      stroke: '#FF6B6B',
      strokeWidth: 3.4,
      seed: 3112,
    });
    return [
      ...roughGen.toPaths(body),
      ...roughGen.toPaths(screen),
      ...roughGen.toPaths(divider),
    ];
  }, []);

  const isShock = frame >= F_CALC;
  const shakeX =
    frame >= F_DOIS_CARROS && frame < F_DOIS_CARROS + 22
      ? Math.sin(frame * 2.2) * 6
      : 0;

  return (
    <ChalkClipShell
      timestamps={ts}
      chapterTag="01/16 • O CHOQUE DA CONCESSIONÁRIA"
      background="03_ardosia_carvao_texturizada.jpg"
      switchToBackground="08_lousa_alerta_vermelho_sutil.jpg"
      switchBackgroundAt={F_CALC}
      backgroundTransitionFrames={8}
    >
      {/* SFX sincronizados */}
      <SfxEvent sfx="pop" from={F_CARRO} />
      <SfxEvent sfx="chalk_write" from={F_ENTRADA} />
      <SfxEvent sfx="alert_drop" from={F_CALC} />
      <SfxEvent sfx="crack" from={F_DOIS_CARROS} />

      {/* Tubarão: 07_feliz_rindo -> troca brusca para 03_chocado */}
      <SharkSwap
        poseA="feliz_rindo"
        poseB="chocado"
        switchFrame={F_CALC}
        x={1480}
        y={505}
        size={265}
        delay={8}
      />

      {/* Título superior */}
      <div style={{ marginTop: 26, textAlign: 'center' }}>
        <ChalkText
          text={isShock ? 'A CONTA QUE O VENDEDOR ESCONDE' : 'O CARRO DOS SONHOS NA CONCESSIONÁRIA'}
          startFrame={6}
          durationFrames={28}
          font="caveat"
          size={78}
          weight={700}
          color={isShock ? '#FF7B7B' : CHALK_COLORS.yellow}
          align="center"
        />
      </div>

      {/* Área central: Carro à esquerda + Calculadora à direita */}
      <div
        style={{
          marginTop: 28,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '0 40px',
          gap: 44,
        }}
      >
        {/* Carro em giz + preço anunciado */}
        <div
          style={{
            width: 560,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 14,
          }}
        >
          <ChalkCarIllustration width={470} height={235} color={CHALK_COLORS.white} progress={carProg} seed={3101} />
          <div
            style={{
              opacity: carProg,
              textAlign: 'center',
              filter: 'url(#chalk-text-texture)',
            }}
          >
            <div style={{ fontFamily: CHALK_FONTS.patrick, fontSize: 30, color: CHALK_COLORS.muted }}>
              PREÇO NA VITRINE
            </div>
            <div style={{ fontFamily: CHALK_FONTS.caveat, fontSize: 82, fontWeight: 700, color: CHALK_COLORS.green, lineHeight: 1 }}>
              R$ 50.000
            </div>
            <div style={{ fontFamily: CHALK_FONTS.patrick, fontSize: 28, color: CHALK_COLORS.cream, marginTop: 4 }}>
              Entrada R$ 10.000 + Financia R$ 40.000 (60x)
            </div>
          </div>
        </div>

        {/* Calculadora em giz somando R$ 10.000 + (60 x R$ 1.151) = R$ 79.043 */}
        <div
          style={{
            position: 'relative',
            width: 736,
            height: 412,
            marginRight: 230,
            backgroundColor: 'rgba(14, 20, 18, 0.58)',
            borderRadius: 16,
            padding: '38px 46px',
            boxSizing: 'border-box',
            opacity: calcBoxProg,
          }}
        >
          <svg
            width={736}
            height={412}
            viewBox="0 0 736 412"
            style={{ position: 'absolute', inset: 0, pointerEvents: 'none', overflow: 'visible' }}
          >
            <RoughPaths paths={calcPaths} progress={calcBoxProg} />
          </svg>

          <div style={{ position: 'relative', zIndex: 2, filter: 'url(#chalk-text-texture)' }}>
            {/* Visor superior */}
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                height: 68,
                padding: '0 12px',
              }}
            >
              <span style={{ fontFamily: CHALK_FONTS.patrick, fontSize: 28, color: CHALK_COLORS.muted }}>
                CALCULADORA REAL
              </span>
              <span style={{ fontFamily: CHALK_FONTS.caveat, fontSize: 54, fontWeight: 700, color: CHALK_COLORS.yellow }}>
                {frame >= F_TOTAL ? 'R$ 79.043' : '60x R$ 1.151'}
              </span>
            </div>

            {/* Linhas da conta */}
            <div style={{ marginTop: 26, display: 'flex', flexDirection: 'column', gap: 14 }}>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  opacity: line1Prog,
                  fontFamily: CHALK_FONTS.patrick,
                  fontSize: 34,
                  color: CHALK_COLORS.white,
                }}
              >
                <span>Entrada suada:</span>
                <span style={{ color: CHALK_COLORS.blue }}>R$ 10.000</span>
              </div>

              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  opacity: line2Prog,
                  fontFamily: CHALK_FONTS.patrick,
                  fontSize: 34,
                  color: CHALK_COLORS.white,
                }}
              >
                <span>60 × R$ 1.151:</span>
                <span style={{ color: CHALK_COLORS.yellow }}>R$ 69.043</span>
              </div>

              <div
                style={{
                  marginTop: 24,
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'baseline',
                  opacity: totalProg,
                }}
              >
                <span style={{ fontFamily: CHALK_FONTS.caveat, fontSize: 48, fontWeight: 700, color: '#FF7B7B' }}>
                  TOTAL PAGO:
                </span>
                <span style={{ fontFamily: CHALK_FONTS.caveat, fontSize: 68, fontWeight: 700, color: '#FF6B6B', lineHeight: 0.9 }}>
                  R$ 79.043
                </span>
              </div>

              <div
                style={{
                  textAlign: 'right',
                  fontFamily: CHALK_FONTS.patrick,
                  fontSize: 27,
                  color: '#FF9E9E',
                  opacity: jurosProg,
                  transform: `translateY(${interpolate(jurosProg, [0, 1], [10, 0])}px)`,
                }}
              >
                + R$ 29.043 SÓ DE JUROS PRO BANCO!
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ChalkInteractiveBox vermelha explode na tela */}
      <div
        style={{
          marginTop: 34,
          display: 'flex',
          justifyContent: 'center',
          transform: `translateX(${shakeX}px)`,
        }}
      >
        <ChalkInteractiveBox
          variant="red"
          icon="alert"
          explode
          startFrame={F_DOIS_CARROS}
          width={1180}
          height={138}
          badge="A CONTA REAL DO FINANCIAMENTO"
          title="VOCÊ PAGOU 2 CARROS E LEVOU 1"
          subtitle="Quase R$ 30.000 entregues de presente para o banco só em juros."
          seed={3120}
        />
      </div>
    </ChalkClipShell>
  );
};
