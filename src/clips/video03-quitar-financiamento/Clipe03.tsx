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
import rawTs from '../../data/video03-quitar-financiamento/clipe03_timestamps.json';

const ts = rawTs as ClipAudioTimestamps;
export const VIDEO03_CLIPE03_FRAMES = ts.durationInFrames;

const F_ACHA = getWordFrame(ts.words, 'parcelada', { fallback: 280 });
const F_NAO = getWordFrame(ts.words, 'funciona', { occurrence: 1, fallback: 500 });
const F_PRICE = getWordFrame(ts.words, 'Price', { fallback: 620 });
const F_MISSAO = getWordFrame(ts.words, 'missao', { fallback: 820 });

export const Clipe03: React.FC = () => {
  const crossProg = useDrawProgress(F_NAO, 22);
  const barsProg = useDrawProgress(F_PRICE + 20, 38);

  const crossPaths = useMemo(() => {
    const l1 = roughGen.line(26, 26, 680, 355, { stroke: '#FF5C5C', strokeWidth: 11, roughness: 1.7, seed: 3301 });
    const l2 = roughGen.line(680, 26, 26, 355, { stroke: '#FF5C5C', strokeWidth: 11, roughness: 1.7, seed: 3302 });
    return [...roughGen.toPaths(l1), ...roughGen.toPaths(l2)];
  }, []);

  return (
    <ChalkClipShell
      timestamps={ts}
      chapterTag="03/16 • A MENTIRA QUE TODO MUNDO ACREDITA"
      background="02_lousa_verde_escolar.jpg"
    >
      <SfxEvent sfx="whoosh" from={F_ACHA} />
      <SfxEvent sfx="crack" from={F_NAO} />
      <SfxEvent sfx="chalk_write" from={F_PRICE} />

      {/* Tubarão: 11_professor_lousa -> 17_duvida_tanto_faz */}
      <SharkSwap
        poseA="professor_lousa"
        poseB="duvida_tanto_faz"
        switchFrame={F_NAO}
        x={1485}
        y={505}
        size={260}
        delay={8}
      />

      <div style={{ marginTop: 22, textAlign: 'center' }}>
        <ChalkText
          text="POR QUE VOCÊ PAGA 20 PARCELAS E AINDA DEVE QUASE TUDO?"
          startFrame={8}
          durationFrames={34}
          font="caveat"
          size={72}
          weight={700}
          color={CHALK_COLORS.yellow}
          align="center"
        />
      </div>

      {/* Comparativo lado a lado */}
      <div
        style={{
          marginTop: 34,
          display: 'flex',
          justifyContent: 'space-between',
          gap: 36,
          paddingRight: 230,
        }}
      >
        {/* Esquerda: O que você acha (riscada com X vermelho gigante) */}
        <div style={{ position: 'relative', width: 710, height: 390 }}>
          <ChalkBox
            width={710}
            height={390}
            startFrame={F_ACHA - 20}
            color={CHALK_COLORS.blue}
            seed={3310}
            padding="26px 32px"
          >
            <div style={{ filter: 'url(#chalk-text-texture)' }}>
              <div style={{ fontFamily: CHALK_FONTS.patrick, fontSize: 26, color: CHALK_COLORS.muted }}>
                ILUSÃO COMUM
              </div>
              <div style={{ fontFamily: CHALK_FONTS.caveat, fontSize: 54, fontWeight: 700, color: CHALK_COLORS.blue }}>
                O QUE VOCÊ ACHA
              </div>
              <div style={{ fontFamily: CHALK_FONTS.caveat, fontSize: 48, color: CHALK_COLORS.white, marginTop: 18 }}>
                R$ 40.000 ÷ 60 meses
              </div>
              <div style={{ fontFamily: CHALK_FONTS.patrick, fontSize: 32, color: CHALK_COLORS.cream, marginTop: 10 }}>
                + um "jurinho" igual todo mês
              </div>
              <div style={{ fontFamily: CHALK_FONTS.patrick, fontSize: 28, color: CHALK_COLORS.muted, marginTop: 22 }}>
                Pagou 20 parcelas → quitou 1/3 do carro? NÃO!
              </div>
            </div>
          </ChalkBox>

          {/* X vermelho gigante riscando a ilusão */}
          <svg
            width={710}
            height={390}
            viewBox="0 0 710 390"
            style={{ position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 10 }}
          >
            <RoughPaths paths={crossPaths} progress={crossProg} />
          </svg>
        </div>

        {/* Direita: O que realmente acontece: TABELA PRICE */}
        <ChalkBox
          width={740}
          height={390}
          startFrame={F_PRICE - 10}
          color="#FF7B7B"
          fillHachure
          seed={3320}
          padding="26px 32px"
        >
          <div style={{ filter: 'url(#chalk-text-texture)' }}>
            <div style={{ fontFamily: CHALK_FONTS.patrick, fontSize: 26, color: CHALK_COLORS.yellow }}>
              REALIDADE DOS BANCOS NO BRASIL
            </div>
            <div style={{ fontFamily: CHALK_FONTS.caveat, fontSize: 60, fontWeight: 700, color: '#FF7B7B', lineHeight: 1 }}>
              TABELA PRICE
            </div>

            {/* Barras ilustrativas de juros na frente */}
            <div style={{ marginTop: 20, display: 'flex', flexDirection: 'column', gap: 14, opacity: barsProg }}>
              {[
                { lbl: 'Início (Mês 1)', jurosW: 70, carroW: 30 },
                { lbl: 'Meio (Mês 30)', jurosW: 48, carroW: 52 },
                { lbl: 'Fim (Mês 60)', jurosW: 6, carroW: 94 },
              ].map((b) => (
                <div key={b.lbl} style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                  <span style={{ width: 170, fontFamily: CHALK_FONTS.patrick, fontSize: 24, color: CHALK_COLORS.white }}>
                    {b.lbl}
                  </span>
                  <div style={{ flex: 1, height: 34, display: 'flex', borderRadius: 8, overflow: 'hidden', border: '1.5px solid #F4F3EE55' }}>
                    <div
                      style={{
                        width: `${b.jurosW * barsProg}%`,
                        backgroundColor: '#FF6B6B',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontFamily: CHALK_FONTS.patrick,
                        fontSize: 20,
                        color: '#1A1111',
                        fontWeight: 700,
                      }}
                    >
                      {b.jurosW >= 20 ? 'JUROS' : ''}
                    </div>
                    <div
                      style={{
                        width: `${b.carroW * barsProg}%`,
                        backgroundColor: CHALK_COLORS.green,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontFamily: CHALK_FONTS.patrick,
                        fontSize: 20,
                        color: '#11221B',
                        fontWeight: 700,
                      }}
                    >
                      CARRO
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </ChalkBox>
      </div>

      {/* Caixa de conclusão */}
      <div style={{ marginTop: 34 }}>
        <ChalkInteractiveBox
          variant="red"
          icon="alert"
          startFrame={F_MISSAO}
          width={1420}
          height={132}
          title="O BANCO COBRA O MÁXIMO DE JUROS LOGO NOS PRIMEIROS MESES"
          subtitle="Enquanto isso, o seu saldo devedor real quase não sai do lugar."
          seed={3330}
        />
      </div>
    </ChalkClipShell>
  );
};
