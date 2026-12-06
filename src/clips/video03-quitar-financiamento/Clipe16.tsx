import React from 'react';
import { ChalkText } from '../../components/ChalkText';
import { SfxEvent } from '../../components/SfxEvent';
import { ChalkClipShell, ChalkStamp } from '../../components/ChalkPrimitives';
import { ChalkInteractiveBox } from '../../components/interactive';
import {
  CHALK_COLORS,
  CHALK_FONTS,
  ClipAudioTimestamps,
  getWordFrame,
} from '../../components/chalkTheme';
import { SharkSwap } from './shared';
import rawTs from '../../data/video03-quitar-financiamento/clipe16_timestamps.json';

const ts = rawTs as ClipAudioTimestamps;
export const VIDEO03_CLIPE16_FRAMES = ts.durationInFrames;

const F_DESAFIO = getWordFrame(ts.words, 'desafio', { fallback: 35 });
const F_WHATS = getWordFrame(ts.words, 'WhatsApp', { fallback: 560 });
const F_PROXIMO = getWordFrame(ts.words, 'inscreve', { fallback: 850 });

export const Clipe16: React.FC = () => {
  return (
    <ChalkClipShell
      timestamps={ts}
      chapterTag="16/16 • DESAFIO + PRÓXIMO VÍDEO"
      background="01_lousa_preta_classica.jpg"
    >
      <SfxEvent sfx="whoosh" from={F_DESAFIO} />
      <SfxEvent sfx="pop" from={F_WHATS} />
      <SfxEvent sfx="cash_ding" from={F_PROXIMO} />

      {/* Tubarão: 06_positivo_joinha -> 19_olhos_dinheiro */}
      <SharkSwap
        poseA="positivo_joinha"
        poseB="olhos_dinheiro"
        switchFrame={F_PROXIMO - 10}
        x={1480}
        y={495}
        size={270}
        delay={8}
      />

      <div style={{ marginTop: 18 }}>
        <ChalkText
          text="DESAFIO DO MÁQUINA DE CASH"
          startFrame={6}
          durationFrames={26}
          font="caveat"
          size={82}
          weight={700}
          color={CHALK_COLORS.yellow}
        />
      </div>

      {/* ChalkInteractiveBox amarela com ícone de comentário */}
      <div style={{ marginTop: 26 }}>
        <ChalkInteractiveBox
          variant="yellow"
          icon="comment"
          explode
          startFrame={F_DESAFIO + 8}
          width={1420}
          height={212}
          badge="ABRA O APP DO BANCO E CONTE AQUI EMBAIXO"
          title="COMENTE: Qual financiamento você vai destruir e quanto caiu a última parcela no seu app?"
          subtitle="Valor cheio vs. valor com desconto — o seu comentário vai abrir os olhos de muita gente!"
          seed={4610}
        />
      </div>

      {/* Linha inferior: Compartilhe no WhatsApp + Card Próximo Vídeo */}
      <div style={{ marginTop: 34, display: 'flex', gap: 30, maxWidth: 1420 }}>
        <ChalkInteractiveBox
          variant="green"
          icon="spark"
          startFrame={F_WHATS - 10}
          width={640}
          height={265}
          badge="AJUDE QUEM TÁ SUFOCADO"
          title="ENVIE NO WHATSAPP"
          subtitle="Você pode devolver R$ 10 mil ou R$ 20 mil para o bolso de um amigo ou familiar hoje."
          seed={4620}
        />

        <ChalkInteractiveBox
          variant="blue"
          icon="target"
          startFrame={F_PROXIMO - 10}
          width={750}
          height={265}
          badge="ASSISTA A SEGUIR NO MÁQUINA DE CASH ➔"
          title="PRÓXIMO VÍDEO RECOMENDADO"
          seed={4630}
        >
          <div style={{ marginTop: 8, filter: 'url(#chalk-text-texture)' }}>
            <div style={{ fontFamily: CHALK_FONTS.caveat, fontSize: 40, fontWeight: 700, color: CHALK_COLORS.yellow, lineHeight: 1.08 }}>
              • Como o Dinheiro Realmente Funciona
            </div>
            <div style={{ fontFamily: CHALK_FONTS.caveat, fontSize: 40, fontWeight: 700, color: CHALK_COLORS.green, lineHeight: 1.08, marginTop: 4 }}>
              • Como os Ricos Jogam o Jogo (Parte 2)
            </div>
          </div>
        </ChalkInteractiveBox>
      </div>

      {/* Selo de inscrição */}
      <div style={{ position: 'absolute', right: 32, top: 18 }}>
        <ChalkStamp
          text="INSCREVA-SE!"
          startFrame={F_PROXIMO}
          color={CHALK_COLORS.green}
          rotate={4}
          size={44}
          width={310}
          height={82}
          seed={4640}
        />
      </div>
    </ChalkClipShell>
  );
};
