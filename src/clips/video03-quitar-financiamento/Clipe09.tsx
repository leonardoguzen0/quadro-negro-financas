import React, { useMemo } from 'react';
import { ChalkText } from '../../components/ChalkText';
import { SfxEvent } from '../../components/SfxEvent';
import {
  ChalkBox,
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
import rawTs from '../../data/video03-quitar-financiamento/clipe09_timestamps.json';

const ts = rawTs as ClipAudioTimestamps;
export const VIDEO03_CLIPE09_FRAMES = ts.durationInFrames;

const F_BOTOES = getWordFrame(ts.words, 'botoes', { fallback: 220 });
const F_NUNCA = getWordFrame(ts.words, 'nunca', { fallback: 400 });
const F_PRAZO = getWordFrame(ts.words, 'prazo', { occurrence: 1, fallback: 680 });
const F_DIF = getWordFrame(ts.words, 'dez', { fallback: 930 });

export const Clipe09: React.FC = () => {
  const dividerProg = useDrawProgress(F_BOTOES, 24);
  const crossProg = useDrawProgress(F_NUNCA, 20);

  const geo = useMemo(() => {
    const divLine = roughGen.line(740, 20, 740, 490, {
      stroke: CHALK_COLORS.yellow,
      strokeWidth: 4.5,
      roughness: 1.8,
      seed: 3901,
    });
    const x1 = roughGen.line(540, 28, 668, 146, { stroke: '#FF5C5C', strokeWidth: 9, seed: 3902 });
    const x2 = roughGen.line(668, 28, 540, 146, { stroke: '#FF5C5C', strokeWidth: 9, seed: 3903 });
    return {
      divider: roughGen.toPaths(divLine),
      xMark: [...roughGen.toPaths(x1), ...roughGen.toPaths(x2)],
    };
  }, []);

  return (
    <ChalkClipShell
      timestamps={ts}
      chapterTag="09/16 • O ERRO FATAL NO BOTÃO DO APP"
      background="08_lousa_alerta_vermelho_sutil.jpg"
    >
      <SfxEvent sfx="alert_drop" from={F_BOTOES} />
      <SfxEvent sfx="crack" from={F_NUNCA} />
      <SfxEvent sfx="cash_ding" from={F_PRAZO} />

      {/* Tubarão: 05_panico -> 08_desconfiado_oculos */}
      <SharkSwap
        poseA="panico"
        poseB="desconfiado_oculos"
        switchFrame={F_PRAZO - 15}
        x={1495}
        y={505}
        size={255}
        delay={10}
      />

      <div style={{ marginTop: 18, textAlign: 'center' }}>
        <ChalkText
          text="⚠️ O ERRO FATAL NA HORA DE AMORTIZAR"
          startFrame={6}
          durationFrames={28}
          font="caveat"
          size={80}
          weight={700}
          color="#FF7B7B"
          align="center"
        />
      </div>

      {/* Split Screen em giz */}
      <div style={{ position: 'relative', marginTop: 28, display: 'flex', gap: 52, width: 1480 }}>
        <svg
          width={1480}
          height={500}
          viewBox="0 0 1480 500"
          style={{ position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 5 }}
        >
          <RoughPaths paths={geo.divider} progress={dividerProg} />
          <RoughPaths paths={geo.xMark} progress={crossProg} />
        </svg>

        {/* Lado Esquerdo: ❌ ARMADILHA - Vermelho */}
        <ChalkBox
          width={710}
          height={480}
          startFrame={F_BOTOES - 10}
          color="#FF6B6B"
          fillHachure
          seed={3910}
          padding="28px 34px"
        >
          <div style={{ filter: 'url(#chalk-text-texture)' }}>
            <div style={{ fontFamily: CHALK_FONTS.patrick, fontSize: 28, color: '#FF8A8A', letterSpacing: '0.08em' }}>
              ❌ ARMADILHA DO BANCO
            </div>
            <div style={{ fontFamily: CHALK_FONTS.caveat, fontSize: 64, fontWeight: 700, color: '#FF6B6B', lineHeight: 1, marginTop: 8 }}>
              REDUZIR VALOR DA PARCELA
            </div>
            <div style={{ marginTop: 26, display: 'flex', flexDirection: 'column', gap: 16, fontFamily: CHALK_FONTS.patrick, fontSize: 31, color: CHALK_COLORS.white }}>
              <span>• A parcela cai um pouquinho todo mês...</span>
              <span style={{ color: '#FF9E9E' }}>• MAS mantém os 60 MESES vivos!</span>
              <span>• O banco segue cobrando juros por 5 anos inteiros.</span>
            </div>
          </div>
        </ChalkBox>

        {/* Lado Direito: ✅ CERTO - Verde */}
        <ChalkBox
          width={710}
          height={480}
          startFrame={F_PRAZO - 15}
          color={CHALK_COLORS.green}
          fillHachure
          seed={3920}
          padding="28px 34px"
        >
          <div style={{ filter: 'url(#chalk-text-texture)' }}>
            <div style={{ fontFamily: CHALK_FONTS.patrick, fontSize: 28, color: CHALK_COLORS.yellow, letterSpacing: '0.08em' }}>
              ✅ ESCOLHA CERTA (MODO TUBARÃO)
            </div>
            <div style={{ fontFamily: CHALK_FONTS.caveat, fontSize: 62, fontWeight: 700, color: CHALK_COLORS.green, lineHeight: 1, marginTop: 8 }}>
              REDUZIR PRAZO / ÚLTIMAS PARCELAS
            </div>
            <div style={{ marginTop: 26, display: 'flex', flexDirection: 'column', gap: 16, fontFamily: CHALK_FONTS.patrick, fontSize: 31, color: CHALK_COLORS.white }}>
              <span>• Você antecipa de TRÁS PRA FRENTE.</span>
              <span style={{ color: CHALK_COLORS.green }}>• Mata meses inteiros de juros compostos!</span>
              <span>• Encurta o tempo em que a dívida respira.</span>
            </div>
          </div>
        </ChalkBox>
      </div>

      <div style={{ marginTop: 28 }}>
        <ChalkInteractiveBox
          variant="yellow"
          icon="alert"
          startFrame={F_DIF - 15}
          width={1420}
          height={120}
          title="ESSE ÚNICO CLIQUE PODE CUSTAR MAIS DE R$ 10.000 NO SEU BOLSO!"
          subtitle="Confira duas vezes antes de confirmar: sempre REDUZIR PRAZO."
          seed={3930}
        />
      </div>
    </ChalkClipShell>
  );
};
