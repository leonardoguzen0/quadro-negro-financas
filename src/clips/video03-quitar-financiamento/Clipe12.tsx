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
import rawTs from '../../data/video03-quitar-financiamento/clipe12_timestamps.json';

const ts = rawTs as ClipAudioTimestamps;
export const VIDEO03_CLIPE12_FRAMES = ts.durationInFrames;

const F_CACADOR = getWordFrame(ts.words, 'cacador', { fallback: 500 });
const F_DESAPEGO = getWordFrame(ts.words, 'vender', { fallback: 610 });
const F_CORTAR = getWordFrame(ts.words, 'streamings', { fallback: 690 });
const F_EXTRA = getWordFrame(ts.words, 'bico', { fallback: 810 });
const F_13 = getWordFrame(ts.words, 'decimo', { fallback: 910 });

const CHECKLIST = [
  { text: 'Desapego (OLX / Marketplace — coisas paradas em casa)', start: F_DESAPEGO - 15 },
  { text: 'Cortar 2 assinaturas esquecidas + 2 deliverys/mês', start: F_CORTAR - 10 },
  { text: '1 turno de renda extra ou hora extra no fim de semana', start: F_EXTRA - 12 },
  { text: '13º salário, férias, PLR e restituição do IR (golpe de nocaute!)', start: F_13 - 12 },
];

const CheckRow: React.FC<{ text: string; startFrame: number }> = ({ text, startFrame }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const pop = spring({
    frame: Math.max(0, frame - startFrame),
    fps,
    config: { damping: 13, stiffness: 175 },
  });

  if (frame < startFrame) {
    return (
      <div
        style={{
          height: 84,
          borderRadius: 12,
          border: `1.5px dashed ${CHALK_COLORS.muted}33`,
          opacity: 0.2,
        }}
      />
    );
  }

  return (
    <div
      style={{
        height: 84,
        padding: '0 28px',
        borderRadius: 12,
        backgroundColor: 'rgba(16, 40, 30, 0.64)',
        border: `2.5px solid ${CHALK_COLORS.green}`,
        display: 'flex',
        alignItems: 'center',
        gap: 20,
        opacity: interpolate(pop, [0, 0.35, 1], [0, 1, 1]),
        transform: `translateX(${interpolate(pop, [0, 1], [-28, 0])}px)`,
        filter: 'url(#chalk-text-texture)',
      }}
    >
      <span
        style={{
          width: 44,
          height: 44,
          borderRadius: 10,
          backgroundColor: CHALK_COLORS.green,
          color: '#11221B',
          fontSize: 30,
          fontWeight: 700,
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          flexShrink: 0,
        }}
      >
        ✓
      </span>
      <span style={{ fontFamily: CHALK_FONTS.patrick, fontSize: 34, color: CHALK_COLORS.white }}>
        {text}
      </span>
    </div>
  );
};

export const Clipe12: React.FC = () => {
  return (
    <ChalkClipShell
      timestamps={ts}
      chapterTag="12/16 • OBJEÇÃO #3: DINHEIRO INVISÍVEL"
      background="10_lousa_grade_pontilhada.jpg"
    >
      <SfxEvent sfx="whoosh" from={F_CACADOR} />
      <SfxEvent sfx="pop" from={F_DESAPEGO} />
      <SfxEvent sfx="pop" from={F_CORTAR} />
      <SfxEvent sfx="chalk_write" from={F_13} />

      {/* Tubarão: 09_triste -> 13_comemorando */}
      <SharkSwap
        poseA="triste"
        poseB="comemorando"
        switchFrame={F_CACADOR}
        x={1485}
        y={500}
        size={265}
        delay={8}
      />

      <div style={{ marginTop: 14 }}>
        <ChalkText
          text="CHECKLIST DO DINHEIRO INVISÍVEL"
          startFrame={6}
          durationFrames={28}
          font="caveat"
          size={78}
          weight={700}
          color={CHALK_COLORS.yellow}
        />
        <ChalkText
          text="Onde encontrar R$ 350+ extras sem ganhar na loteria:"
          startFrame={36}
          durationFrames={26}
          font="patrick"
          size={32}
          color={CHALK_COLORS.cream}
        />
      </div>

      {/* Checklist animado */}
      <div style={{ marginTop: 26, display: 'flex', flexDirection: 'column', gap: 16, maxWidth: 1410 }}>
        {CHECKLIST.map((item) => (
          <CheckRow key={item.text} text={item.text} startFrame={item.start} />
        ))}
      </div>

      {/* ChalkInteractiveBox amarela: Meta Tangível */}
      <div style={{ marginTop: 30 }}>
        <ChalkInteractiveBox
          variant="yellow"
          icon="target"
          explode
          startFrame={F_CACADOR - 40}
          width={1410}
          height={138}
          badge="SEGREDO PSICOLÓGICO DO MODO CAÇADOR"
          title='META TANGÍVEL: "PRECISO DE R$ 351 PRA MATAR A PARCELA 60"'
          subtitle="Você troca R$ 351 hoje por R$ 1.151 apagados da sua dívida."
          seed={4220}
        />
      </div>
    </ChalkClipShell>
  );
};
