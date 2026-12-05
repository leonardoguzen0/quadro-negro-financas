import React, { useMemo } from 'react';
import {
  Audio,
  Easing,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import rough from 'roughjs';
import { Chalkboard } from '../components/Chalkboard';
import { ChalkChart } from '../components/ChalkChart';
import { ChalkText } from '../components/ChalkText';
import {
  CHALK_COLORS,
  CHALK_FONTS,
  ClipAudioTimestamps,
  getWordFrame,
} from '../components/chalkTheme';
import rawTimestamps from '../data/clipe01_teste_timestamps.json';

const timestamps = rawTimestamps as ClipAudioTimestamps;
const roughGenerator = rough.generator();

export const CLIPE01_DURATION_IN_FRAMES = timestamps.durationInFrames;

// Marcos exatos derivados do WordBoundary gerado pelo scripts/gerar_audio.py
const F_TITULO = getWordFrame(timestamps.words, 'Se', { fallback: 3 }); // frame 3
const F_SUBTITULO = getWordFrame(timestamps.words, 'quinhentos', { fallback: 33 }); // frame 33
const F_EIXOS = getWordFrame(timestamps.words, 'ao', { fallback: 104 }); // frame 104
const F_APORTES_INICIO = getWordFrame(timestamps.words, 'sai', { fallback: 148 }); // frame 148
const F_CARD_BOLSO = getWordFrame(timestamps.words, 'cento', { occurrence: 1, fallback: 155 }); // frame 155
const F_APORTES_FIM = getWordFrame(timestamps.words, 'bolso', { edge: 'end', fallback: 207 }); // frame 207
const F_JUROS_INICIO = getWordFrame(timestamps.words, 'Mas', { fallback: 232 }); // frame 232
const F_ANOTACAO_ANO10 = getWordFrame(timestamps.words, 'acelera', { fallback: 302 }); // frame 302
const F_CARD_JUROS = getWordFrame(timestamps.words, 'chega', { fallback: 344 }); // frame 344
const F_CARD_TOTAL = getWordFrame(timestamps.words, 'trezentos', { fallback: 353 }); // frame 353
const F_JUROS_FIM = getWordFrame(timestamps.words, 'reais', { occurrence: 1, edge: 'end', fallback: 412 }); // frame 412
const F_FECHAMENTO = getWordFrame(timestamps.words, 'O', { fallback: 438 }); // frame 438

interface StatCardProps {
  title: string;
  value: string;
  subtitle: string;
  color: string;
  startFrame: number;
  seed: number;
  highlight?: boolean;
}

/**
 * Cartão lateral com borda rabiscada via roughjs desenhada progressivamente
 */
const ChalkStatCard: React.FC<StatCardProps> = ({
  title,
  value,
  subtitle,
  color,
  startFrame,
  seed,
  highlight = false,
}) => {
  const frame = useCurrentFrame();

  const width = 460;
  const height = 148;

  const borderProg = interpolate(frame, [startFrame, startFrame + 18], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

  const contentOpacity = interpolate(frame, [startFrame + 3, startFrame + 15], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const boxPaths = useMemo(() => {
    const rect = roughGenerator.rectangle(6, 6, width - 12, height - 12, {
      stroke: color,
      strokeWidth: highlight ? 3.4 : 2.5,
      roughness: 1.7,
      bowing: 1.4,
      fill: highlight ? color : undefined,
      fillStyle: highlight ? 'hachure' : undefined,
      hachureAngle: -42,
      hachureGap: 14,
      fillWeight: 0.9,
      seed,
    });
    return roughGenerator.toPaths(rect);
  }, [color, highlight, seed]);

  return (
    <div
      style={{
        position: 'relative',
        width,
        height,
        padding: '18px 28px',
        boxSizing: 'border-box',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
      }}
    >
      <svg
        width={width}
        height={height}
        viewBox={`0 0 ${width} ${height}`}
        style={{
          position: 'absolute',
          inset: 0,
          overflow: 'visible',
          filter: 'url(#chalk-texture)',
        }}
      >
        {boxPaths.map((p, idx) => {
          const isFillStroke = highlight && idx === 0;
          return (
            <path
              key={idx}
              d={p.d}
              stroke={p.stroke !== 'none' ? p.stroke : color}
              strokeWidth={p.strokeWidth || 2}
              strokeOpacity={isFillStroke ? 0.14 : 0.92}
              fill="none"
              strokeLinecap="round"
              pathLength={1}
              strokeDasharray={1}
              strokeDashoffset={1 - borderProg}
            />
          );
        })}
      </svg>

      <div
        style={{
          position: 'relative',
          zIndex: 2,
          opacity: contentOpacity,
          filter: 'url(#chalk-text-texture)',
        }}
      >
        <div
          style={{
            fontFamily: CHALK_FONTS.patrick,
            fontSize: 25,
            color: CHALK_COLORS.cream,
            letterSpacing: '0.02em',
          }}
        >
          {title}
        </div>
        <div
          style={{
            fontFamily: CHALK_FONTS.caveat,
            fontSize: 54,
            fontWeight: 700,
            color,
            lineHeight: 1.05,
            marginTop: 2,
          }}
        >
          {value}
        </div>
        <div
          style={{
            fontFamily: CHALK_FONTS.patrick,
            fontSize: 22,
            color: CHALK_COLORS.muted,
            marginTop: 2,
          }}
        >
          {subtitle}
        </div>
      </div>
    </div>
  );
};

/**
 * Barra discreta de legendas sincronizadas palavra a palavra com startFrame/endFrame do edge-tts
 */
const SyncedChalkCaption: React.FC = () => {
  const frame = useCurrentFrame();

  const activeSegment = timestamps.segments.find((seg, idx) => {
    const nextSeg = timestamps.segments[idx + 1];
    const segEnd = nextSeg ? Math.min(seg.endFrame + 12, nextSeg.startFrame - 1) : seg.endFrame + 24;
    return frame >= seg.startFrame && frame <= segEnd;
  });

  if (!activeSegment) {
    return null;
  }

  return (
    <div
      style={{
        position: 'absolute',
        left: 88,
        right: 88,
        bottom: 42,
        display: 'flex',
        justifyContent: 'center',
        pointerEvents: 'none',
      }}
    >
      <div
        style={{
          backgroundColor: 'rgba(17, 24, 22, 0.74)',
          border: `1.5px dashed ${CHALK_COLORS.muted}55`,
          borderRadius: 14,
          padding: '10px 26px',
          maxWidth: 1420,
          textAlign: 'center',
          filter: 'url(#chalk-text-texture)',
        }}
      >
        <span
          style={{
            fontFamily: CHALK_FONTS.patrick,
            fontSize: 32,
            lineHeight: 1.3,
          }}
        >
          {activeSegment.words.map((w) => {
            const isSpoken = frame >= w.startFrame;
            const isCurrent = frame >= w.startFrame && frame <= w.endFrame + 1;

            return (
              <span
                key={w.index}
                style={{
                  color: isCurrent
                    ? CHALK_COLORS.yellow
                    : isSpoken
                      ? CHALK_COLORS.white
                      : `${CHALK_COLORS.muted}88`,
                  marginRight: 9,
                  display: 'inline-block',
                }}
              >
                {w.word}
              </span>
            );
          })}
        </span>
      </div>
    </div>
  );
};

/**
 * Clipe01-Teste: Juros Compostos sincronizado nos frames exatos com áudio real
 * gerado pelo scripts/gerar_audio.py (pt-BR-AntonioNeural + WordBoundary).
 */
export const Clipe01_Teste: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Evolução financeira de R$ 500/mês a 10% a.a. (taxa mensal efetiva ~0,7974%)
  const xLabels = ['Ano 0', 'Ano 5', 'Ano 10', 'Ano 15', 'Ano 20'];
  const valoresAportados = [0, 30000, 60000, 90000, 120000];
  const valoresComJuros = [0, 38281, 99932, 199222, 359130];

  const dividerProgress = interpolate(
    frame,
    [F_FECHAMENTO - 10, F_FECHAMENTO + 10],
    [0, 1],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    },
  );

  const dividerPaths = useMemo(() => {
    const line = roughGenerator.line(0, 8, 460, 8, {
      stroke: CHALK_COLORS.muted,
      strokeWidth: 2,
      roughness: 1.6,
      seed: 808,
    });
    return roughGenerator.toPaths(line);
  }, []);

  return (
    <Chalkboard showFrame showChalkDust padding="54px 82px 96px">
      {/* Narração real sincronizada */}
      <Audio src={staticFile(timestamps.audioFile)} />

      {/* Cabeçalho */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-end',
          marginBottom: 24,
        }}
      >
        <div>
          <ChalkText
            text="O Poder dos Juros Compostos"
            startFrame={F_TITULO}
            durationFrames={Math.round(fps * 0.9)}
            font="caveat"
            size={84}
            weight={700}
            color={CHALK_COLORS.yellow}
            underline
            underlineColor={CHALK_COLORS.yellow}
            underlineWidth={760}
            seed={12}
          />
          <div style={{ marginTop: 6 }}>
            <ChalkText
              text="Simulação: R$ 500/mês  •  10% ao ano  •  20 anos"
              startFrame={F_SUBTITULO}
              durationFrames={95}
              font="patrick"
              size={34}
              color={CHALK_COLORS.cream}
            />
          </div>
        </div>

        {/* Fórmula no canto superior direito */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'flex-end',
            paddingBottom: 10,
          }}
        >
          <ChalkText
            text="M = C × (1 + i)ᵗ"
            startFrame={F_JUROS_INICIO}
            durationFrames={26}
            font="caveat"
            size={48}
            color={CHALK_COLORS.lavender}
            align="right"
          />
        </div>
      </div>

      {/* Área principal: Gráfico à esquerda + Cards de resumo à direita */}
      <div
        style={{
          display: 'flex',
          alignItems: 'flex-start',
          justifyContent: 'space-between',
          gap: 36,
          marginTop: 10,
        }}
      >
        {/* Gráfico financeiro em roughjs sincronizado nos frames exatos */}
        <ChalkChart
          width={1220}
          height={640}
          title="Evolução do Patrimônio (20 anos)"
          xLabels={xLabels}
          yMax={400000}
          yTicks={4}
          axesStartFrame={F_EIXOS}
          axesDurationFrames={36}
          seed={42}
          series={[
            {
              id: 'aportes',
              label: 'Seu bolso (aportes)',
              color: CHALK_COLORS.blue,
              values: valoresAportados,
              type: 'line',
              strokeWidth: 4.2,
              startFrame: F_APORTES_INICIO,
              endFrame: F_APORTES_FIM,
              endLabel: 'R$ 120k',
            },
            {
              id: 'juros',
              label: 'Com juros compostos',
              color: CHALK_COLORS.green,
              values: valoresComJuros,
              type: 'area',
              strokeWidth: 5.2,
              startFrame: F_JUROS_INICIO,
              endFrame: F_JUROS_FIM,
              endLabel: 'R$ 359k',
            },
          ]}
          annotations={[
            {
              seriesId: 'juros',
              pointIndex: 2,
              label: 'Ano 10: ~R$ 100k (virada!)',
              startFrame: F_ANOTACAO_ANO10,
              color: CHALK_COLORS.peach,
              offset: [-235, -108],
            },
          ]}
        />

        {/* Coluna lateral direita: Cards de síntese + frase de impacto */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: 20,
            width: 460,
            marginTop: 16,
          }}
        >
          <ChalkStatCard
            title="1. Você tirou do bolso"
            value="R$ 120.000"
            subtitle="240 meses × R$ 500"
            color={CHALK_COLORS.blue}
            startFrame={F_CARD_BOLSO}
            seed={301}
          />

          <ChalkStatCard
            title="2. Só em juros compostos"
            value="+ R$ 239.130"
            subtitle="66,6% do patrimônio final"
            color={CHALK_COLORS.green}
            startFrame={F_CARD_JUROS}
            seed={302}
            highlight
          />

          <ChalkStatCard
            title="3. Total acumulado"
            value="R$ 359.130"
            subtitle="Quase 3× o valor aportado"
            color={CHALK_COLORS.yellow}
            startFrame={F_CARD_TOTAL}
            seed={303}
          />

          {/* Linha divisória rabiscada + conclusão */}
          <div style={{ marginTop: 4 }}>
            <svg
              width={460}
              height={16}
              viewBox="0 0 460 16"
              style={{ filter: 'url(#chalk-texture)' }}
            >
              {dividerPaths.map((p, idx) => (
                <path
                  key={idx}
                  d={p.d}
                  stroke={p.stroke}
                  strokeWidth={p.strokeWidth}
                  fill="none"
                  pathLength={1}
                  strokeDasharray={1}
                  strokeDashoffset={1 - dividerProgress}
                />
              ))}
            </svg>
            <div style={{ marginTop: 6 }}>
              <ChalkText
                text="O tempo trabalha por você."
                startFrame={F_FECHAMENTO}
                durationFrames={42}
                font="caveat"
                size={46}
                color={CHALK_COLORS.peach}
                align="center"
                style={{ width: '100%' }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Legenda sincronizada palavra a palavra com startFrame/endFrame do edge-tts */}
      <SyncedChalkCaption />
    </Chalkboard>
  );
};
