import React from 'react';
import { interpolate, useCurrentFrame } from 'remotion';
import { ChalkText } from '../../components/ChalkText';
import { SfxEvent } from '../../components/SfxEvent';
import { ChalkClipShell } from '../../components/ChalkPrimitives';
import { ChalkBankAppMockup } from '../../components/interactive';
import {
  CHALK_COLORS,
  CHALK_FONTS,
  ClipAudioTimestamps,
  getWordFrame,
} from '../../components/chalkTheme';
import { SharkSwap } from './shared';
import rawTs from '../../data/video03-quitar-financiamento/clipe08_timestamps.json';

const ts = rawTs as ClipAudioTimestamps;
export const VIDEO03_CLIPE08_FRAMES = ts.durationInFrames;

const F_P1 = getWordFrame(ts.words, '1', { fallback: 190 });
const F_P2 = getWordFrame(ts.words, '2', { fallback: 560 });
const F_P3 = getWordFrame(ts.words, '3', { fallback: 720 });
const F_P4 = getWordFrame(ts.words, '4', { fallback: 940 });

const APP_STEPS = [
  {
    num: '01',
    title: 'Meus Contratos / Financiamentos',
    note: 'Não achou no app? Peça o boleto no chat — o banco não pode negar por lei.',
    start: F_P1,
    color: CHALK_COLORS.blue,
  },
  {
    num: '02',
    title: 'Amortizar / Antecipar Parcelas',
    note: 'Clique no contrato ativo e abra a opção de antecipação.',
    start: F_P2,
    color: CHALK_COLORS.yellow,
  },
  {
    num: '03',
    title: 'Selecionar de TRÁS PRA FRENTE (60ª, 59ª...)',
    note: 'Role até o fim da lista onde está o maior desconto de juros.',
    start: F_P3,
    color: CHALK_COLORS.green,
  },
  {
    num: '04',
    title: 'Gerar Pix / Boleto e Quitar',
    note: 'Pague e veja as últimas parcelas sumirem do contrato na hora.',
    start: F_P4,
    color: '#A3F0C3',
  },
];

export const Clipe08: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <ChalkClipShell
      timestamps={ts}
      chapterTag="08/16 • PASSO A PASSO NO APP DO BANCO"
      background="01_lousa_preta_classica.jpg"
    >
      <SfxEvent sfx="whoosh" from={F_P1} />
      <SfxEvent sfx="pop" from={F_P2} />
      <SfxEvent sfx="pop" from={F_P3} />
      <SfxEvent sfx="cash_ding" from={F_P4} />

      {/* Tubarão: 04_apontando -> 02_pensando (à esquerda embaixo sem colidir com o celular) */}
      <SharkSwap
        poseA="apontando"
        poseB="pensando"
        switchFrame={F_P2 + 40}
        x={12}
        y={525}
        size={240}
        flipX
        delay={8}
      />

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 48, marginTop: 18 }}>
        {/* Coluna Esquerda: Título + 4 Etapas destacadas */}
        <div style={{ flex: 1, paddingLeft: 18 }}>
          <ChalkText
            text="COMO FAZER NO APP EM 5 MINUTOS"
            startFrame={6}
            durationFrames={28}
            font="caveat"
            size={76}
            weight={700}
            color={CHALK_COLORS.yellow}
          />
          <ChalkText
            text="O caminho exato que os bancos escondem no menu:"
            startFrame={36}
            durationFrames={26}
            font="patrick"
            size={32}
            color={CHALK_COLORS.cream}
          />

          <div style={{ marginTop: 30, display: 'flex', flexDirection: 'column', gap: 18, paddingLeft: 210 }}>
            {APP_STEPS.map((st) => {
              const active = frame >= st.start;
              const fade = interpolate(frame, [st.start - 6, st.start + 14], [0.22, 1], {
                extrapolateLeft: 'clamp',
                extrapolateRight: 'clamp',
              });
              return (
                <div
                  key={st.num}
                  style={{
                    padding: '14px 22px',
                    borderRadius: 12,
                    backgroundColor: active ? 'rgba(18, 32, 28, 0.72)' : 'rgba(16, 22, 20, 0.3)',
                    border: `2.5px solid ${active ? st.color : `${CHALK_COLORS.muted}44`}`,
                    opacity: fade,
                    filter: 'url(#chalk-text-texture)',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: 14, flexWrap: 'nowrap' }}>
                    <span
                      style={{
                        fontFamily: CHALK_FONTS.caveat,
                        fontSize: 40,
                        fontWeight: 700,
                        color: st.color,
                        lineHeight: 1,
                        whiteSpace: 'nowrap',
                        flexShrink: 0,
                      }}
                    >
                      PASSO {st.num} →
                    </span>
                    <span style={{ fontFamily: CHALK_FONTS.caveat, fontSize: 38, fontWeight: 700, color: CHALK_COLORS.white, lineHeight: 1.05 }}>
                      {st.title}
                    </span>
                  </div>
                  <div style={{ fontFamily: CHALK_FONTS.patrick, fontSize: 24, color: CHALK_COLORS.cream, marginTop: 4 }}>
                    {st.note}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Coluna Direita: ChalkBankAppMockup */}
        <div style={{ flexShrink: 0, marginTop: 8, marginRight: 18 }}>
          <ChalkBankAppMockup
            startFrame={20}
            stepFrames={[F_P1, F_P2, F_P3, F_P4]}
            width={560}
            height={750}
            seed={3810}
          />
        </div>
      </div>
    </ChalkClipShell>
  );
};
