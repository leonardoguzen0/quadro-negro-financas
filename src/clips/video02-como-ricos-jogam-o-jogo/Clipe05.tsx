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
import rawTs from '../../data/video02-como-ricos-jogam-o-jogo/clipe05_timestamps.json';

const ts = rawTs as ClipAudioTimestamps;
export const VIDEO02_CLIPE05_FRAMES = ts.durationInFrames;

const F_DOIS = getWordFrame(ts.words, 'dois', { fallback: 260 });
const F_RUIM = getWordFrame(ts.words, 'ruim', { fallback: 360 });
const F_BOA = getWordFrame(ts.words, 'boa', { fallback: 680 });
const F_POBRE = getWordFrame(ts.words, 'pobre', { fallback: 1180 });

export const Clipe05: React.FC = () => {
  const titleBoxProg = useDrawProgress(F_DOIS - 30, 28);

  const geo = useMemo(() => {
    const topBox = roughGen.rectangle(690, 12, 360, 110, {
      stroke: CHALK_COLORS.yellow,
      strokeWidth: 4.5,
      fill: CHALK_COLORS.yellow,
      fillStyle: 'hachure',
      hachureGap: 16,
      seed: 2501,
    });
    return roughGen.toPaths(topBox);
  }, []);

  return (
    <ChalkClipShell timestamps={ts} chapterTag="PARTE 2 • 05/18 • OS DOIS LADOS DA DÍVIDA">
      {/* Caixa central DÍVIDA + duas setas dividindo o quadro */}
      <div style={{ position: 'relative', height: 210, marginTop: 8 }}>
        <svg width={1740} height={220} viewBox="0 0 1740 220" style={{ overflow: 'visible' }}>
          <RoughPaths paths={geo} progress={titleBoxProg} />
          <text x={870} y={88} textAnchor="middle" fill={CHALK_COLORS.yellow} fontFamily={CHALK_FONTS.caveat} fontSize={80} fontWeight={700} opacity={titleBoxProg} style={{ filter: 'url(#chalk-text-texture)' }}>
            DÍVIDA
          </text>
          <ChalkArrow from={[685, 85]} to={[440, 198]} control={[520, 105]} startFrame={F_RUIM - 15} durationFrames={22} color="#FF5C5C" strokeWidth={6} seed={2505} />
          <ChalkArrow from={[1055, 85]} to={[1300, 198]} control={[1220, 105]} startFrame={F_BOA - 15} durationFrames={22} color="#39FF9E" strokeWidth={6} seed={2506} />
        </svg>
      </div>

      {/* Dois blocos comparativos */}
      <div style={{ display: 'flex', justifyContent: 'space-between', gap: 44, marginTop: 4 }}>
        <ChalkBox width={830} height={375} startFrame={F_RUIM} color="#FF5C5C" fillHachure seed={2510} padding="28px 34px">
          <div style={{ filter: 'url(#chalk-text-texture)' }}>
            <div style={{ fontFamily: CHALK_FONTS.caveat, fontSize: 74, fontWeight: 700, color: '#FF5C5C', lineHeight: 1 }}>
              ✗ DÍVIDA RUIM
            </div>
            <div style={{ fontFamily: CHALK_FONTS.patrick, fontSize: 33, color: CHALK_COLORS.white, marginTop: 18, lineHeight: 1.45 }}>
              • Cartão de crédito rotativo<br />
              • Carro de luxo financiado<br />
              • Viagens e passivos parcelados<br />
              • <span style={{ color: CHALK_COLORS.yellow }}>Juros compostos trabalhando CONTRA você</span>
            </div>
          </div>
        </ChalkBox>

        <ChalkBox width={830} height={375} startFrame={F_BOA} color="#39FF9E" fillHachure seed={2520} padding="28px 34px">
          <div style={{ filter: 'url(#chalk-text-texture)' }}>
            <div style={{ fontFamily: CHALK_FONTS.caveat, fontSize: 74, fontWeight: 700, color: '#39FF9E', lineHeight: 1 }}>
              ✓ DÍVIDA BOA
            </div>
            <div style={{ fontFamily: CHALK_FONTS.patrick, fontSize: 33, color: CHALK_COLORS.white, marginTop: 18, lineHeight: 1.45 }}>
              • Crédito barato para comprar ativo produtivo<br />
              • Renda gerada &gt; parcela paga<br />
              • Inflação corrói o valor real da dívida<br />
              • <span style={{ color: CHALK_COLORS.yellow }}>Ativo e renda sobem ao longo dos anos</span>
            </div>
          </div>
        </ChalkBox>
      </div>

      <div style={{ display: 'flex', justifyContent: 'center', marginTop: 22 }}>
        <ChalkStamp
          text="POBRE PAGA JUROS • RICO USA JUROS PARA COMPRAR ATIVOS"
          startFrame={F_POBRE}
          color={CHALK_COLORS.yellow}
          rotate={-1.5}
          size={38}
          width={980}
          height={82}
          seed={2530}
        />
      </div>
    </ChalkClipShell>
  );
};
