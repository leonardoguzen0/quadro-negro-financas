import React, { useMemo } from 'react';
import { ChalkText } from '../../components/ChalkText';
import { SfxEvent } from '../../components/SfxEvent';
import {
  ChalkBox,
  ChalkClipShell,
  ChalkStamp,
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
import rawTs from '../../data/video03-quitar-financiamento/clipe09_timestamps.json';

const ts = rawTs as ClipAudioTimestamps;
export const VIDEO03_CLIPE09_FRAMES = ts.durationInFrames;

const F_BOTOES = getWordFrame(ts.words, 'botoes', { fallback: 220 });
const F_NUNCA = getWordFrame(ts.words, 'nunca', { fallback: 400 });
const F_PRAZO = getWordFrame(ts.words, 'prazo', { occurrence: 1, fallback: 680 });
const F_DIF = getWordFrame(ts.words, 'dez', { fallback: 930 });

export const Clipe09: React.FC = () => {
  const dividerProg = useDrawProgress(F_BOTOES, 24);

  const geo = useMemo(() => {
    const divLine = roughGen.line(810, 16, 810, 464, {
      stroke: CHALK_COLORS.yellow,
      strokeWidth: 4.5,
      roughness: 1.8,
      seed: 3901,
    });
    return {
      divider: roughGen.toPaths(divLine),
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

      {/* Split Screen simétrico e centralizado */}
      <div
        style={{
          position: 'relative',
          marginTop: 26,
          display: 'flex',
          justifyContent: 'center',
          gap: 60,
          width: 1620,
          marginLeft: 'auto',
          marginRight: 'auto',
        }}
      >
        <svg
          width={1620}
          height={480}
          viewBox="0 0 1620 480"
          style={{ position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 5 }}
        >
          <RoughPaths paths={geo.divider} progress={dividerProg} />
        </svg>

        {/* Lado Esquerdo: ❌ ARMADILHA - Vermelho */}
        <ChalkBox
          width={780}
          height={470}
          startFrame={F_BOTOES - 10}
          color="#FF6B6B"
          fillHachure
          seed={3910}
          padding="28px 36px"
        >
          <div style={{ display: 'flex', flexDirection: 'column', height: '100%', justifyContent: 'space-between', filter: 'url(#chalk-text-texture)' }}>
            <div>
              <div style={{ fontFamily: CHALK_FONTS.patrick, fontSize: 28, color: '#FF8A8A', letterSpacing: '0.08em' }}>
                ❌ ARMADILHA DO BANCO
              </div>
              <div style={{ fontFamily: CHALK_FONTS.caveat, fontSize: 64, fontWeight: 700, color: '#FF6B6B', lineHeight: 1, marginTop: 6 }}>
                REDUZIR VALOR DA PARCELA
              </div>
              <div style={{ marginTop: 22, display: 'flex', flexDirection: 'column', gap: 14, fontFamily: CHALK_FONTS.patrick, fontSize: 30, color: CHALK_COLORS.white }}>
                <span>• A parcela cai um pouquinho todo mês...</span>
                <span style={{ color: '#FF9E9E' }}>• MAS mantém os 60 MESES vivos!</span>
                <span>• O banco segue cobrando juros por 5 anos inteiros.</span>
              </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'center', marginTop: 8 }}>
              <ChalkStamp
                text="❌ NUNCA CLIQUE AQUI"
                startFrame={F_NUNCA}
                color="#FF6B6B"
                rotate={-2}
                size={38}
                width={420}
                height={74}
                seed={3915}
              />
            </div>
          </div>
        </ChalkBox>

        {/* Lado Direito: ✅ CERTO - Verde */}
        <ChalkBox
          width={780}
          height={470}
          startFrame={F_PRAZO - 15}
          color={CHALK_COLORS.green}
          fillHachure
          seed={3920}
          padding="28px 36px"
        >
          <div style={{ display: 'flex', flexDirection: 'column', height: '100%', justifyContent: 'space-between', filter: 'url(#chalk-text-texture)' }}>
            <div>
              <div style={{ fontFamily: CHALK_FONTS.patrick, fontSize: 28, color: CHALK_COLORS.yellow, letterSpacing: '0.08em' }}>
                ✅ ESCOLHA CERTA (MODO TUBARÃO)
              </div>
              <div style={{ fontFamily: CHALK_FONTS.caveat, fontSize: 60, fontWeight: 700, color: CHALK_COLORS.green, lineHeight: 1, marginTop: 6 }}>
                REDUZIR PRAZO / ÚLTIMAS PARCELAS
              </div>
              <div style={{ marginTop: 22, display: 'flex', flexDirection: 'column', gap: 14, fontFamily: CHALK_FONTS.patrick, fontSize: 30, color: CHALK_COLORS.white }}>
                <span>• Você antecipa de TRÁS PRA FRENTE.</span>
                <span style={{ color: CHALK_COLORS.green }}>• Mata meses inteiros de juros compostos!</span>
                <span>• Encurta o tempo em que a dívida respira.</span>
              </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'center', marginTop: 8 }}>
              <ChalkStamp
                text="✅ ESCOLHA SEMPRE ESTA!"
                startFrame={F_PRAZO + 18}
                color={CHALK_COLORS.green}
                rotate={2}
                size={36}
                width={460}
                height={74}
                seed={3925}
              />
            </div>
          </div>
        </ChalkBox>
      </div>

      <div style={{ marginTop: 28, display: 'flex', justifyContent: 'center' }}>
        <ChalkInteractiveBox
          variant="yellow"
          icon="alert"
          startFrame={F_DIF - 15}
          width={1620}
          height={138}
          titleSize={46}
          subtitleSize={27}
          title="ESSE ÚNICO CLIQUE PODE CUSTAR MAIS DE R$ 10.000 NO SEU BOLSO!"
          subtitle="Confira duas vezes antes de confirmar: sempre REDUZIR PRAZO."
          seed={3930}
        />
      </div>
    </ChalkClipShell>
  );
};
