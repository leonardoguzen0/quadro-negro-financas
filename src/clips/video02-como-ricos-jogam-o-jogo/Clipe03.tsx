import React, { useMemo } from 'react';
import { ChalkText } from '../../components/ChalkText';
import {
  ChalkArrow,
  ChalkBox,
  ChalkClipShell,
  ChalkStamp,
  roughGen,
  RoughPaths,
  useDrawProgress,
} from '../../components/ChalkPrimitives';
import {
  CHALK_COLORS,
  CHALK_FONTS,
  ClipAudioTimestamps,
  getWordFrame,
} from '../../components/chalkTheme';
import rawTs from '../../data/video02-como-ricos-jogam-o-jogo/clipe03_timestamps.json';

const ts = rawTs as ClipAudioTimestamps;
export const VIDEO02_CLIPE03_FRAMES = ts.durationInFrames;

const F_ATIVO = getWordFrame(ts.words, 'Ativo', { occurrence: 1, fallback: 280 });
const F_PASSIVO = getWordFrame(ts.words, 'Passivo', { fallback: 580 });
const F_ARMADILHA = getWordFrame(ts.words, 'armadilha', { fallback: 760 });
const F_FLUXO = getWordFrame(ts.words, 'fluxo', { fallback: 1180 });

export const Clipe03: React.FC = () => {
  const walletProg = useDrawProgress(F_ATIVO - 30, 34);
  const plusProg = useDrawProgress(F_ATIVO + 20, 22);
  const minusProg = useDrawProgress(F_PASSIVO + 20, 22);

  const geo = useMemo(() => {
    const wallet = roughGen.rectangle(705, 425, 330, 175, {
      stroke: CHALK_COLORS.yellow,
      strokeWidth: 5,
      fill: CHALK_COLORS.yellow,
      fillStyle: 'hachure',
      hachureGap: 16,
      fillWeight: 0.9,
      seed: 2301,
    });
    const flap = roughGen.rectangle(945, 480, 96, 62, {
      stroke: CHALK_COLORS.white,
      strokeWidth: 3.5,
      seed: 2302,
    });
    return [...roughGen.toPaths(wallet), ...roughGen.toPaths(flap)];
  }, []);

  return (
    <ChalkClipShell timestamps={ts} chapterTag="PARTE 2 • 03/18 • A REGRA SIMPLES DE FLUXO DE CAIXA">
      <div style={{ textAlign: 'center', marginTop: 10 }}>
        <ChalkText
          text="Ativo vs. Passivo na Vida Real"
          startFrame={15}
          durationFrames={34}
          font="caveat"
          size={76}
          color={CHALK_COLORS.yellow}
          underline
          underlineWidth={740}
          align="center"
          seed={2300}
        />
      </div>

      <div style={{ position: 'relative', height: 640, marginTop: 22 }}>
        {/* Quadrado Verde: ATIVO */}
        <div style={{ position: 'absolute', left: 50, top: 20 }}>
          <ChalkBox width={580} height={290} startFrame={F_ATIVO - 15} color="#39FF9E" fillHachure seed={2310} padding="26px 32px">
            <div style={{ filter: 'url(#chalk-text-texture)' }}>
              <div style={{ fontFamily: CHALK_FONTS.caveat, fontSize: 78, fontWeight: 700, color: '#39FF9E', lineHeight: 1 }}>
                ATIVO
              </div>
              <div style={{ fontFamily: CHALK_FONTS.patrick, fontSize: 32, color: CHALK_COLORS.white, marginTop: 12 }}>
                Coloca dinheiro no seu bolso (ou blinda seu poder de compra) enquanto você dorme.
              </div>
              <div style={{ fontFamily: CHALK_FONTS.caveat, fontSize: 42, color: CHALK_COLORS.yellow, marginTop: 10 }}>
                + Empresas • Imóveis • IPCA+ • Dólar
              </div>
            </div>
          </ChalkBox>
        </div>

        {/* Quadrado Vermelho: PASSIVO */}
        <div style={{ position: 'absolute', right: 50, top: 20 }}>
          <ChalkBox width={580} height={290} startFrame={F_PASSIVO - 15} color="#FF5C5C" fillHachure seed={2320} padding="26px 32px">
            <div style={{ filter: 'url(#chalk-text-texture)' }}>
              <div style={{ fontFamily: CHALK_FONTS.caveat, fontSize: 78, fontWeight: 700, color: '#FF5C5C', lineHeight: 1 }}>
                PASSIVO
              </div>
              <div style={{ fontFamily: CHALK_FONTS.patrick, fontSize: 32, color: CHALK_COLORS.white, marginTop: 12 }}>
                Tira dinheiro do seu bolso todos os meses em parcelas e manutenção.
              </div>
              <div style={{ fontFamily: CHALK_FONTS.caveat, fontSize: 42, color: CHALK_COLORS.coral, marginTop: 10 }}>
                − Carro financiado • Celular • Boletos
              </div>
            </div>
          </ChalkBox>
        </div>

        {/* Bolso / Carteira central + setas de fluxo de caixa */}
        <svg width={1740} height={630} viewBox="0 0 1740 630" style={{ position: 'absolute', inset: 0, overflow: 'visible', pointerEvents: 'none' }}>
          <RoughPaths paths={geo} progress={walletProg} />
          <text x={870} y={525} textAnchor="middle" fill={CHALK_COLORS.white} fontFamily={CHALK_FONTS.caveat} fontSize={58} fontWeight={700} opacity={walletProg} style={{ filter: 'url(#chalk-text-texture)' }}>
            SEU BOLSO
          </text>

          {/* Seta verde entrando no bolso (+ DINHEIRO) */}
          <ChalkArrow
            from={[430, 325]}
            to={[688, 495]}
            control={[485, 480]}
            startFrame={F_ATIVO + 15}
            durationFrames={28}
            color="#39FF9E"
            strokeWidth={8}
            seed={2315}
          />
          <text x={455} y={495} textAnchor="middle" fill="#39FF9E" fontFamily={CHALK_FONTS.caveat} fontSize={60} fontWeight={700} opacity={plusProg}>
            + DINHEIRO
          </text>

          {/* Seta vermelha saindo do bolso (- DINHEIRO) */}
          <ChalkArrow
            from={[1052, 495]}
            to={[1310, 325]}
            control={[1255, 480]}
            startFrame={F_PASSIVO + 15}
            durationFrames={28}
            color="#FF5C5C"
            strokeWidth={8}
            seed={2325}
          />
          <text x={1285} y={495} textAnchor="middle" fill="#FF5C5C" fontFamily={CHALK_FONTS.caveat} fontSize={60} fontWeight={700} opacity={minusProg}>
            − DINHEIRO
          </text>
        </svg>

        <div style={{ position: 'absolute', right: 85, bottom: 26 }}>
          <ChalkStamp text="CUIDADO COM A ARMADILHA!" startFrame={F_ARMADILHA} color="#FF5C5C" rotate={-4} size={36} width={450} height={80} seed={2330} />
        </div>

        <div style={{ position: 'absolute', left: 85, bottom: 26 }}>
          <ChalkStamp text="COLECIONE FLUXO DE CAIXA" startFrame={F_FLUXO - 20} color="#39FF9E" rotate={3} size={36} width={450} height={80} seed={2335} />
        </div>
      </div>
    </ChalkClipShell>
  );
};
