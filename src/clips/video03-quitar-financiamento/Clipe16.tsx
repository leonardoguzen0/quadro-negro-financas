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

      {/* Topo em flex sem colisão: título à esquerda + selo INSCREVA-SE à direita */}
      <div
        style={{
          marginTop: 18,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          width: 1600,
          marginLeft: 'auto',
          marginRight: 'auto',
        }}
      >
        <ChalkText
          text="DESAFIO DO MÁQUINA DE CASH"
          startFrame={6}
          durationFrames={26}
          font="caveat"
          size={82}
          weight={700}
          color={CHALK_COLORS.yellow}
        />

        <ChalkStamp
          text="INSCREVA-SE!"
          startFrame={F_PROXIMO}
          color={CHALK_COLORS.green}
          rotate={3}
          size={42}
          width={320}
          height={80}
          seed={4640}
        />
      </div>

      {/* ChalkInteractiveBox amarela centralizada com altura confortável */}
      <div style={{ marginTop: 26, display: 'flex', justifyContent: 'center' }}>
        <ChalkInteractiveBox
          variant="yellow"
          icon="comment"
          explode
          startFrame={F_DESAFIO + 8}
          width={1600}
          height={216}
          titleSize={46}
          subtitleSize={29}
          badge="ABRA O APP DO BANCO E CONTE AQUI EMBAIXO"
          title="COMENTE: Qual financiamento você vai destruir e quanto caiu a última parcela no app?"
          subtitle="Valor cheio vs. valor com desconto — o seu comentário vai abrir os olhos de muita gente!"
          seed={4610}
        />
      </div>

      {/* Linha inferior perfeitamente simétrica: WhatsApp + Próximo Vídeo */}
      <div
        style={{
          marginTop: 34,
          display: 'flex',
          justifyContent: 'center',
          gap: 40,
          width: 1600,
          marginLeft: 'auto',
          marginRight: 'auto',
        }}
      >
        <ChalkInteractiveBox
          variant="green"
          icon="spark"
          startFrame={F_WHATS - 10}
          width={760}
          height={272}
          titleSize={48}
          subtitleSize={28}
          badge="AJUDE QUEM TÁ SUFOCADO"
          title="ENVIE NO WHATSAPP"
          subtitle="Você pode devolver R$ 10 mil ou R$ 20 mil para o bolso de um amigo ou familiar hoje."
          seed={4620}
        />

        <ChalkInteractiveBox
          variant="blue"
          icon="target"
          startFrame={F_PROXIMO - 10}
          width={800}
          height={272}
          titleSize={46}
          badge="ASSISTA A SEGUIR NO MÁQUINA DE CASH ➔"
          title="PRÓXIMO VÍDEO RECOMENDADO"
          seed={4630}
        >
          <div style={{ marginTop: 10, filter: 'url(#chalk-text-texture)' }}>
            <div style={{ fontFamily: CHALK_FONTS.caveat, fontSize: 42, fontWeight: 700, color: CHALK_COLORS.yellow, lineHeight: 1.1 }}>
              • Como o Dinheiro Realmente Funciona
            </div>
            <div style={{ fontFamily: CHALK_FONTS.caveat, fontSize: 42, fontWeight: 700, color: CHALK_COLORS.green, lineHeight: 1.1, marginTop: 6 }}>
              • Como os Ricos Jogam o Jogo (Parte 2)
            </div>
          </div>
        </ChalkInteractiveBox>
      </div>
    </ChalkClipShell>
  );
};
