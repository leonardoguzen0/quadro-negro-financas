import React, { useMemo } from 'react';
import { ChalkText } from '../../components/ChalkText';
import { ChalkShark } from '../../components/ChalkShark';
import { SfxEvent } from '../../components/SfxEvent';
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
import rawTs from '../../data/video01-verdade-sobre-dinheiro/clipe10_timestamps.json';

const ts = rawTs as ClipAudioTimestamps;
export const VIDEO01_CLIPE10_FRAMES = ts.durationInFrames;

const F_DEZ = getWordFrame(ts.words, 'dez', { fallback: 220 });
const F_NOVENTA = getWordFrame(ts.words, 'noventa', { fallback: 360 });
const F_JUROS = getWordFrame(ts.words, 'juros', { fallback: 580 });
const F_RISCO = getWordFrame(ts.words, 'risco', { fallback: 960 });
const F_CARRO = getWordFrame(ts.words, 'carro', { fallback: 1120 });

export const Clipe10: React.FC = () => {
  const vaultProg = useDrawProgress(30, 38);
  const out10Prog = useDrawProgress(F_DEZ, 28);
  const loanProg = useDrawProgress(F_JUROS - 20, 34);
  const carProg = useDrawProgress(F_CARRO - 20, 38);

  const geo = useMemo(() => {
    const vault = roughGen.rectangle(70, 120, 440, 360, {
      stroke: CHALK_COLORS.cream,
      strokeWidth: 4.5,
      seed: 1001,
    });
    // Grade 5x4 simbolizando 100 moedas (cada círculo = 5% do ouro)
    const coins = Array.from({ length: 20 }, (_, i) => {
      const col = i % 5;
      const row = Math.floor(i / 5);
      const is10Percent = i < 2;
      return roughGen.circle(130 + col * 80, 185 + row * 74, 46, {
        stroke: is10Percent ? CHALK_COLORS.green : CHALK_COLORS.yellow,
        strokeWidth: 3.4,
        fill: is10Percent ? CHALK_COLORS.green : CHALK_COLORS.yellow,
        fillStyle: 'hachure',
        hachureGap: 8,
        seed: 1010 + i,
      });
    });

    // Comerciante / empréstimo
    const merchant = roughGen.rectangle(690, 145, 290, 130, {
      stroke: CHALK_COLORS.blue,
      strokeWidth: 4,
      seed: 1040,
    });
    const profit = roughGen.rectangle(690, 345, 290, 130, {
      stroke: CHALK_COLORS.coral,
      strokeWidth: 4,
      fill: CHALK_COLORS.coral,
      fillStyle: 'hachure',
      hachureGap: 14,
      seed: 1041,
    });

    // Analogia da garagem + carro alugado escondido
    const garage = roughGen.polygon(
      [
        [1080, 230],
        [1330, 125],
        [1580, 230],
        [1580, 465],
        [1080, 465],
      ],
      { stroke: CHALK_COLORS.muted, strokeWidth: 4, seed: 1050 },
    );
    const carBody = roughGen.rectangle(1165, 330, 330, 74, {
      stroke: CHALK_COLORS.peach,
      strokeWidth: 4,
      fill: CHALK_COLORS.peach,
      fillStyle: 'hachure',
      seed: 1051,
    });
    const carRoof = roughGen.polygon(
      [
        [1220, 330],
        [1265, 275],
        [1395, 275],
        [1440, 330],
      ],
      { stroke: CHALK_COLORS.peach, strokeWidth: 3.8, seed: 1052 },
    );
    const wheel1 = roughGen.circle(1240, 412, 48, { stroke: CHALK_COLORS.white, strokeWidth: 4, seed: 1053 });
    const wheel2 = roughGen.circle(1425, 412, 48, { stroke: CHALK_COLORS.white, strokeWidth: 4, seed: 1054 });

    return {
      vault: [...roughGen.toPaths(vault), ...coins.flatMap((c) => roughGen.toPaths(c))],
      loan: [...roughGen.toPaths(merchant), ...roughGen.toPaths(profit)],
      car: [
        ...roughGen.toPaths(garage),
        ...roughGen.toPaths(carBody),
        ...roughGen.toPaths(carRoof),
        ...roughGen.toPaths(wheel1),
        ...roughGen.toPaths(wheel2),
      ],
    };
  }, []);

  return (
    <ChalkClipShell timestamps={ts} chapterTag="10/18 • O EMPRÉSTIMO COM O SEU OURO">
      <SfxEvent sfx="chalk_write" from={20} />
      <SfxEvent sfx="cash_ding" from={F_JUROS} />
      <SfxEvent sfx="alert_drop" from={F_RISCO} />
      <ChalkShark pose="bravo" x={1515} y={-8} size={225} delay={F_RISCO - 20} />
      <div style={{ marginTop: 14 }}>
        <ChalkText
          text="O Truque dos 90% Parados no Cofre"
          startFrame={20}
          durationFrames={34}
          font="caveat"
          size={72}
          color={CHALK_COLORS.yellow}
          underline
          underlineWidth={820}
          seed={1000}
        />
      </div>

      <div style={{ position: 'relative', marginTop: 8 }}>
        <svg width={1740} height={540} viewBox="40 90 1580 430" style={{ overflow: 'visible' }}>
          {/* Cofre com 100 moedas */}
          <RoughPaths paths={geo.vault} progress={vaultProg} />
          <text x={290} y={108} textAnchor="middle" fill={CHALK_COLORS.yellow} fontFamily={CHALK_FONTS.caveat} fontSize={40} fontWeight={700} opacity={vaultProg}>
            COFRE: 100 MOEDAS DE OURO
          </text>
          <text x={290} y={515} textAnchor="middle" fill={CHALK_COLORS.cream} fontFamily={CHALK_FONTS.patrick} fontSize={28} opacity={out10Prog}>
            Só 10% sacavam • 90% ficava parado
          </text>

          {/* Empréstimo + % JUROS */}
          <ChalkArrow from={[525, 210]} to={[670, 210]} startFrame={F_JUROS - 15} durationFrames={22} color={CHALK_COLORS.blue} strokeWidth={5} seed={1035} />
          <ChalkArrow from={[670, 410]} to={[525, 410]} startFrame={F_JUROS + 18} durationFrames={22} color={CHALK_COLORS.coral} strokeWidth={5} seed={1036} />

          <RoughPaths paths={geo.loan} progress={loanProg} />
          <text x={835} y={205} textAnchor="middle" fill={CHALK_COLORS.blue} fontFamily={CHALK_FONTS.caveat} fontSize={42} fontWeight={700} opacity={loanProg}>
            Comerciante
          </text>
          <text x={835} y={246} textAnchor="middle" fill={CHALK_COLORS.cream} fontFamily={CHALK_FONTS.patrick} fontSize={26} opacity={loanProg}>
            Recebe recibo emprestado
          </text>

          <text x={835} y={405} textAnchor="middle" fill={CHALK_COLORS.coral} fontFamily={CHALK_FONTS.caveat} fontSize={50} fontWeight={700} opacity={loanProg}>
            % JUROS ALTOS
          </text>
          <text x={835} y={448} textAnchor="middle" fill={CHALK_COLORS.cream} fontFamily={CHALK_FONTS.patrick} fontSize={26} opacity={loanProg}>
            Bolso do ourives
          </text>

          {/* Analogia da garagem */}
          <RoughPaths paths={geo.car} progress={carProg} />
          <text x={1330} y={225} textAnchor="middle" fill={CHALK_COLORS.peach} fontFamily={CHALK_FONTS.caveat} fontSize={44} fontWeight={700} opacity={carProg}>
            GARAGEM PAGA
          </text>
          <text x={1330} y={512} textAnchor="middle" fill={CHALK_COLORS.cream} fontFamily={CHALK_FONTS.patrick} fontSize={28} opacity={carProg}>
            Dono aluga seu carro escondido!
          </text>
        </svg>

        {/* Faixa resumo embaixo */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 18 }}>
          <ChalkBox width={830} height={112} startFrame={F_RISCO} color={CHALK_COLORS.coral} seed={1060} padding="14px 30px">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', height: '100%', filter: 'url(#chalk-text-texture)' }}>
              <span style={{ fontFamily: CHALK_FONTS.caveat, fontSize: 48, fontWeight: 700, color: CHALK_COLORS.coral }}>
                Risco: SEU
              </span>
              <span style={{ fontFamily: CHALK_FONTS.patrick, fontSize: 34, color: CHALK_COLORS.muted }}>vs.</span>
              <span style={{ fontFamily: CHALK_FONTS.caveat, fontSize: 48, fontWeight: 700, color: CHALK_COLORS.green }}>
                Lucro: DO OURIVES
              </span>
            </div>
          </ChalkBox>

          <ChalkStamp
            text="ALUGADO ESCONDIDO!"
            startFrame={F_NOVENTA + 720}
            color={CHALK_COLORS.peach}
            rotate={-4}
            size={40}
            width={400}
            height={88}
            seed={1065}
          />
        </div>
      </div>
    </ChalkClipShell>
  );
};
