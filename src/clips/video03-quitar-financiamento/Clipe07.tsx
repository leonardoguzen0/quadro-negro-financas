import React from 'react';
import { useCurrentFrame } from 'remotion';
import { ChalkText } from '../../components/ChalkText';
import { SfxEvent } from '../../components/SfxEvent';
import { ChalkClipShell } from '../../components/ChalkPrimitives';
import { ChalkInteractiveBox, TimelineSlashBar } from '../../components/interactive';
import {
  CHALK_COLORS,
  CHALK_FONTS,
  ClipAudioTimestamps,
  getWordFrame,
} from '../../components/chalkTheme';
import rawTs from '../../data/video03-quitar-financiamento/clipe07_timestamps.json';

const ts = rawTs as ClipAudioTimestamps;
export const VIDEO03_CLIPE07_FRAMES = ts.durationInFrames;

const F_MES1 = getWordFrame(ts.words, '1', { occurrence: 0, fallback: 280 });
const F_MES2 = getWordFrame(ts.words, '2', { occurrence: 0, fallback: 560 });
const F_MES3 = getWordFrame(ts.words, '3', { occurrence: 0, fallback: 780 });
const F_MAGICA = getWordFrame(ts.words, 'magica', { fallback: 930 });

const STEPS = [
  {
    mes: 'MÊS 1',
    desc: 'Paga normal (1ª) + extra R$ 380 → mata a 60ª (R$ 351)',
    badge: 'Sobra R$ 29 • Restam 58',
    start: F_MES1,
  },
  {
    mes: 'MÊS 2',
    desc: 'Paga normal (2ª) + R$ 380 + R$ 29 → mata a 59ª (R$ 358)',
    badge: 'Sobra R$ 51 • Restam 56',
    start: F_MES2,
  },
  {
    mes: 'MÊS 3',
    desc: 'Paga normal (3ª) + R$ 380 + R$ 51 → mata a 58ª (R$ 365)',
    badge: 'Sobra R$ 66 • Restam 54',
    start: F_MES3,
  },
];

export const Clipe07: React.FC = () => {
  const frame = useCurrentFrame();

  const stepLevel = frame >= F_MES3 ? 3 : frame >= F_MES2 ? 2 : frame >= F_MES1 ? 1 : 0;

  return (
    <ChalkClipShell
      timestamps={ts}
      chapterTag="07/16 • O EFEITO DOMINÓ REVERSO"
      background="10_lousa_grade_pontilhada.jpg"
    >
      <SfxEvent sfx="pop" from={F_MES1} />
      <SfxEvent sfx="crack" from={F_MES2} />
      <SfxEvent sfx="crack" from={F_MES3} />
      <SfxEvent sfx="cash_ding" from={F_MAGICA} />

      <div style={{ marginTop: 16, textAlign: 'center' }}>
        <ChalkText
          text="O EFEITO DOMINÓ REVERSO (+R$ 380 EXTRAS/MÊS)"
          startFrame={6}
          durationFrames={28}
          font="caveat"
          size={72}
          weight={700}
          color={CHALK_COLORS.yellow}
          align="center"
        />
      </div>

      {/* Grade de 60 meses compacta e centralizada */}
      <div style={{ marginTop: 14, display: 'flex', justifyContent: 'center' }}>
        <TimelineSlashBar
          startFrame={20}
          totalMonths={60}
          frontPaidCount={stepLevel}
          manualBackSlashedCount={stepLevel}
          width={1600}
          compact
          seed={3710}
        />
      </div>

      {/* Simulação Mês 1, Mês 2, Mês 3 */}
      <div
        style={{
          marginTop: 14,
          display: 'flex',
          flexDirection: 'column',
          gap: 8,
          width: 1600,
          marginLeft: 'auto',
          marginRight: 'auto',
        }}
      >
        {STEPS.map((st) => {
          const visible = frame >= st.start;
          return (
            <div
              key={st.mes}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '9px 26px',
                borderRadius: 10,
                backgroundColor: visible ? 'rgba(18, 36, 30, 0.72)' : 'rgba(20, 26, 24, 0.28)',
                border: `2px solid ${visible ? CHALK_COLORS.green : `${CHALK_COLORS.muted}33`}`,
                opacity: visible ? 1 : 0.26,
                filter: 'url(#chalk-text-texture)',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
                <span style={{ fontFamily: CHALK_FONTS.caveat, fontSize: 40, fontWeight: 700, color: CHALK_COLORS.yellow }}>
                  {st.mes}:
                </span>
                <span style={{ fontFamily: CHALK_FONTS.patrick, fontSize: 28, color: CHALK_COLORS.white }}>
                  {st.desc}
                </span>
              </div>
              <span
                style={{
                  fontFamily: CHALK_FONTS.patrick,
                  fontSize: 25,
                  color: CHALK_COLORS.green,
                  padding: '4px 16px',
                  borderRadius: 8,
                  backgroundColor: 'rgba(140, 224, 176, 0.14)',
                  whiteSpace: 'nowrap',
                }}
              >
                {st.badge}
              </span>
            </div>
          );
        })}
      </div>

      {/* ChalkInteractiveBox verde centralizada com altura confortável */}
      <div style={{ marginTop: 14, display: 'flex', justifyContent: 'center' }}>
        <ChalkInteractiveBox
          variant="green"
          icon="check"
          explode
          startFrame={F_MAGICA}
          width={1600}
          height={132}
          titleSize={46}
          subtitleSize={27}
          title="A CADA 1 MÊS DE VIDA, VOCÊ MATA 2 MESES DE DÍVIDA!"
          subtitle="E ainda acumula um colchão de troco para as parcelas seguintes."
          seed={3720}
        />
      </div>
    </ChalkClipShell>
  );
};
