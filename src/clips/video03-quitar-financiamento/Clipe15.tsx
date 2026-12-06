import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { ChalkText } from '../../components/ChalkText';
import { SfxEvent } from '../../components/SfxEvent';
import { ChalkClipShell } from '../../components/ChalkPrimitives';
import { ChalkInteractiveBox } from '../../components/interactive';
import {
  CHALK_COLORS,
  CHALK_FONTS,
  ClipAudioTimestamps,
  getWordFrame,
} from '../../components/chalkTheme';
import { SharkSwap } from './shared';
import rawTs from '../../data/video03-quitar-financiamento/clipe15_timestamps.json';

const ts = rawTs as ClipAudioTimestamps;
export const VIDEO03_CLIPE15_FRAMES = ts.durationInFrames;

const F_PASSO1 = getWordFrame(ts.words, '1', { fallback: 140 });
const F_PASSO2 = getWordFrame(ts.words, '2', { fallback: 610 });
const F_PASSO3 = getWordFrame(ts.words, '3', { fallback: 870 });

const PLAN_STEPS = [
  {
    num: 'PASSO 1',
    title: 'Abra o app hoje e veja o valor da última parcela.',
    sub: 'Só simule as 3 últimas parcelas — ver R$ 1.151 cair para R$ 351 muda a sua mente.',
    start: F_PASSO1,
    color: CHALK_COLORS.blue,
  },
  {
    num: 'PASSO 2',
    title: 'Defina sua meta mensal de amortização (nem que seja R$ 150).',
    sub: 'Trate esse valor extra com a mesma prioridade da conta de luz todo mês.',
    start: F_PASSO2,
    color: CHALK_COLORS.yellow,
  },
  {
    num: 'PASSO 3',
    title: 'Sempre escolha REDUZIR PRAZO / ÚLTIMAS PARCELAS.',
    sub: 'Confira duas vezes na tela antes de confirmar o Pix ou boleto.',
    start: F_PASSO3,
    color: CHALK_COLORS.green,
  },
];

const StepItem: React.FC<{ item: (typeof PLAN_STEPS)[number] }> = ({ item }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const lit = frame >= item.start;
  const pop = spring({
    frame: Math.max(0, frame - item.start),
    fps,
    config: { damping: 13, stiffness: 175 },
  });

  return (
    <div
      style={{
        padding: '20px 28px',
        borderRadius: 14,
        backgroundColor: lit ? 'rgba(18, 34, 28, 0.72)' : 'rgba(16, 22, 20, 0.25)',
        border: `2.5px solid ${lit ? item.color : `${CHALK_COLORS.muted}44`}`,
        opacity: lit ? interpolate(pop, [0, 0.35, 1], [0.4, 1, 1]) : 0.28,
        transform: lit ? `scale(${interpolate(pop, [0, 1], [0.95, 1])})` : 'none',
        filter: 'url(#chalk-text-texture)',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'baseline', gap: 18 }}>
        <span style={{ fontFamily: CHALK_FONTS.caveat, fontSize: 48, fontWeight: 700, color: item.color }}>
          {item.num}:
        </span>
        <span style={{ fontFamily: CHALK_FONTS.caveat, fontSize: 48, fontWeight: 700, color: CHALK_COLORS.white }}>
          {item.title}
        </span>
      </div>
      <div style={{ fontFamily: CHALK_FONTS.patrick, fontSize: 28, color: CHALK_COLORS.cream, marginTop: 6 }}>
        {item.sub}
      </div>
    </div>
  );
};

export const Clipe15: React.FC = () => {
  return (
    <ChalkClipShell
      timestamps={ts}
      chapterTag="15/16 • SEU PLANO DE 3 PASSOS HOJE"
      background="05_lousa_moldura_madeira.jpg"
    >
      <SfxEvent sfx="chalk_write" from={F_PASSO1} />
      <SfxEvent sfx="pop" from={F_PASSO2} />
      <SfxEvent sfx="cash_ding" from={F_PASSO3} />

      {/* Tubarão: 11_professor_lousa -> 04_apontando */}
      <SharkSwap
        poseA="professor_lousa"
        poseB="apontando"
        switchFrame={F_PASSO2}
        x={1470}
        y={490}
        size={265}
        delay={8}
      />

      <div style={{ marginTop: 22, textAlign: 'center' }}>
        <ChalkText
          text="PLANO DE ATAQUE EM 3 PASSOS PARA COMEÇAR HOJE"
          startFrame={6}
          durationFrames={28}
          font="caveat"
          size={72}
          weight={700}
          color={CHALK_COLORS.yellow}
          align="center"
        />
      </div>

      {/* ChalkInteractiveBox estilo quadro de resumo contendo os 3 passos */}
      <div style={{ marginTop: 26 }}>
        <ChalkInteractiveBox
          variant="white"
          icon="steps"
          startFrame={20}
          width={1420}
          height={560}
          badge="RESUMO PRÁTICO — TIRE PRINT DESTA TELA"
          seed={4510}
          style={{ alignItems: 'flex-start', padding: '26px 34px' }}
        >
          <div style={{ marginTop: 14, display: 'flex', flexDirection: 'column', gap: 20 }}>
            {PLAN_STEPS.map((st) => (
              <StepItem key={st.num} item={st} />
            ))}
          </div>
        </ChalkInteractiveBox>
      </div>
    </ChalkClipShell>
  );
};
