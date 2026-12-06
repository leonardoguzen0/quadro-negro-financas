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
import rawTs from '../../data/video02-como-ricos-jogam-o-jogo/clipe06_timestamps.json';

const ts = rawTs as ClipAudioTimestamps;
export const VIDEO02_CLIPE06_FRAMES = ts.durationInFrames;

const F_ESTRATEGIA = getWordFrame(ts.words, 'comprar', { fallback: 260 });
const F_GARANTIA = getWordFrame(ts.words, 'garantia', { fallback: 720 });
const F_IMPOSTO = getWordFrame(ts.words, 'imposto', { occurrence: 1, fallback: 860 });
const F_GALINHA = getWordFrame(ts.words, 'galinha', { fallback: 1320 });

export const Clipe06: React.FC = () => {
  const assetProg = useDrawProgress(F_ESTRATEGIA + 45, 34);
  const bankProg = useDrawProgress(F_GARANTIA - 20, 30);
  const bankTxtProg = useDrawProgress(F_GARANTIA - 15, 24);
  const impostoProg = useDrawProgress(F_IMPOSTO, 28);

  const geo = useMemo(() => {
    const circleAsset = roughGen.rectangle(80, 290, 440, 240, {
      stroke: '#39FF9E',
      strokeWidth: 4.5,
      fill: '#39FF9E',
      fillStyle: 'hachure',
      hachureGap: 15,
      seed: 2610,
    });
    const bankBox = roughGen.rectangle(660, 290, 420, 240, {
      stroke: CHALK_COLORS.blue,
      strokeWidth: 4.5,
      seed: 2611,
    });
    const cashBox = roughGen.rectangle(1220, 290, 440, 240, {
      stroke: CHALK_COLORS.yellow,
      strokeWidth: 4.5,
      fill: CHALK_COLORS.yellow,
      fillStyle: 'hachure',
      hachureGap: 15,
      seed: 2612,
    });
    return {
      a: roughGen.toPaths(circleAsset),
      b: roughGen.toPaths(bankBox),
      c: roughGen.toPaths(cashBox),
    };
  }, []);

  const steps = [
    { n: '1. COMPRAR', sub: 'Ativos que crescem 10–12% a.a.', color: '#39FF9E', start: F_ESTRATEGIA - 10 },
    { n: '2. EMPRESTAR', sub: 'Usa ativos como garantia barata', color: CHALK_COLORS.blue, start: F_ESTRATEGIA + 25 },
    { n: '3. NÃO VENDER', sub: 'Sem venda = sem imposto na hora', color: CHALK_COLORS.yellow, start: F_ESTRATEGIA + 60 },
  ];

  return (
    <ChalkClipShell timestamps={ts} chapterTag="PARTE 2 • 06/18 • COMPRAR • EMPRESTAR • NÃO VENDER">
      <div style={{ marginTop: 8 }}>
        <ChalkText
          text="A Estratégia dos Bilionários"
          startFrame={15}
          durationFrames={30}
          font="caveat"
          size={72}
          color={CHALK_COLORS.yellow}
        />
      </div>

      {/* Fluxograma superior 3 passos */}
      <div style={{ position: 'relative', display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 18 }}>
        <svg width={1740} height={150} viewBox="0 0 1740 150" style={{ position: 'absolute', inset: 0, pointerEvents: 'none', overflow: 'visible' }}>
          <ChalkArrow from={[525, 72]} to={[615, 72]} startFrame={F_ESTRATEGIA + 15} durationFrames={18} color={CHALK_COLORS.cream} strokeWidth={5} seed={2601} />
          <ChalkArrow from={[1135, 72]} to={[1225, 72]} startFrame={F_ESTRATEGIA + 50} durationFrames={18} color={CHALK_COLORS.cream} strokeWidth={5} seed={2602} />
        </svg>
        {steps.map((s, idx) => (
          <ChalkBox key={s.n} width={510} height={144} startFrame={s.start} color={s.color} seed={2605 + idx} padding="18px 24px">
            <div style={{ textAlign: 'center', filter: 'url(#chalk-text-texture)' }}>
              <div style={{ fontFamily: CHALK_FONTS.caveat, fontSize: 54, fontWeight: 700, color: s.color }}>{s.n}</div>
              <div style={{ fontFamily: CHALK_FONTS.patrick, fontSize: 26, color: CHALK_COLORS.cream }}>{s.sub}</div>
            </div>
          </ChalkBox>
        ))}
      </div>

      {/* Exemplo visual: R$ 10 milhões em ações -> Garantia no banco -> Caixa livre de IR */}
      <div style={{ position: 'relative', marginTop: 12 }}>
        <svg width={1740} height={330} viewBox="0 265 1740 310" style={{ overflow: 'visible' }}>
          <RoughPaths paths={geo.a} progress={assetProg} />
          <text x={300} y={365} textAnchor="middle" fill="#39FF9E" fontFamily={CHALK_FONTS.caveat} fontSize={58} fontWeight={700} opacity={assetProg}>
            R$ 10 MILHÕES
          </text>
          <text x={300} y={418} textAnchor="middle" fill={CHALK_COLORS.white} fontFamily={CHALK_FONTS.patrick} fontSize={30} opacity={assetProg}>
            em Ações / Imóveis
          </text>
          <text x={300} y={468} textAnchor="middle" fill={CHALK_COLORS.yellow} fontFamily={CHALK_FONTS.patrick} fontSize={28} opacity={assetProg}>
            Continua crescendo +10–12% a.a.
          </text>

          <ChalkArrow from={[535, 410]} to={[645, 410]} startFrame={F_GARANTIA - 20} durationFrames={22} color={CHALK_COLORS.blue} strokeWidth={6} seed={2615} />

          <RoughPaths paths={geo.b} progress={bankProg} />
          <text x={870} y={370} textAnchor="middle" fill={CHALK_COLORS.blue} fontFamily={CHALK_FONTS.caveat} fontSize={54} fontWeight={700} opacity={bankTxtProg}>
            BANCO (GARANTIA)
          </text>
          <text x={870} y={425} textAnchor="middle" fill={CHALK_COLORS.cream} fontFamily={CHALK_FONTS.patrick} fontSize={29} opacity={bankTxtProg}>
            Linha de crédito barata
          </text>
          <text x={870} y={472} textAnchor="middle" fill="#39FF9E" fontFamily={CHALK_FONTS.patrick} fontSize={28} opacity={impostoProg}>
            Empréstimo ≠ Renda (0% IR)
          </text>

          <ChalkArrow from={[1095, 410]} to={[1205, 410]} startFrame={F_IMPOSTO - 10} durationFrames={22} color={CHALK_COLORS.yellow} strokeWidth={6} seed={2616} />

          <RoughPaths paths={geo.c} progress={impostoProg} />
          <text x={1440} y={375} textAnchor="middle" fill={CHALK_COLORS.yellow} fontFamily={CHALK_FONTS.caveat} fontSize={56} fontWeight={700} opacity={impostoProg}>
            CAIXA PARA VIVER
          </text>
          <text x={1440} y={432} textAnchor="middle" fill={CHALK_COLORS.white} fontFamily={CHALK_FONTS.patrick} fontSize={30} opacity={impostoProg}>
            Sem vender um único ativo!
          </text>
        </svg>

        <div style={{ display: 'flex', justifyContent: 'center', marginTop: 6 }}>
          <ChalkStamp
            text="NUNCA VENDA A GALINHA — VIVA DOS OVOS DE OURO!"
            startFrame={F_GALINHA - 20}
            color={CHALK_COLORS.yellow}
            rotate={-2}
            size={40}
            width={920}
            height={82}
            seed={2625}
          />
        </div>
      </div>
    </ChalkClipShell>
  );
};
