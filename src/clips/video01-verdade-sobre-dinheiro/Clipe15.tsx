import React, { useMemo } from 'react';
import { Easing, interpolate, useCurrentFrame } from 'remotion';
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
import rawTs from '../../data/video01-verdade-sobre-dinheiro/clipe15_timestamps.json';

const ts = rawTs as ClipAudioTimestamps;
export const VIDEO01_CLIPE15_FRAMES = ts.durationInFrames;

const F_97 = getWordFrame(ts.words, 'noventa', { fallback: 480 });
const F_COMPUTADOR = getWordFrame(ts.words, 'computador', { fallback: 680 });
const F_ASSINA = getWordFrame(ts.words, 'assina', { fallback: 830 });
const F_DIGITA = getWordFrame(ts.words, 'digita', { fallback: 1120 });
const F_NADA = getWordFrame(ts.words, 'nada', { fallback: 1320 });

export const Clipe15: React.FC = () => {
  const frame = useCurrentFrame();

  const pieProg = useDrawProgress(F_97 - 20, 48);
  const screenProg = useDrawProgress(F_COMPUTADOR - 30, 38);
  const contractProg = useDrawProgress(F_ASSINA - 20, 34);
  const signProg = useDrawProgress(F_ASSINA + 15, 30);
  const clickPop = interpolate(frame, [F_DIGITA, F_DIGITA + 24], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.back(1.8)),
  });

  const geo = useMemo(() => {
    // Gráfico de pizza gigante (97% vs 3%)
    const outerCircle = roughGen.circle(325, 315, 420, {
      stroke: CHALK_COLORS.green,
      strokeWidth: 5,
      fill: CHALK_COLORS.green,
      fillStyle: 'hachure',
      hachureAngle: -42,
      hachureGap: 14,
      fillWeight: 1.2,
      seed: 1501,
    });
    // Fatia minúscula de 3% (~10.8 graus)
    const slice3 = roughGen.polygon(
      [
        [325, 315],
        [325, 105],
        [365, 109],
      ],
      {
        stroke: CHALK_COLORS.blue,
        strokeWidth: 4.5,
        fill: CHALK_COLORS.blue,
        fillStyle: 'solid',
        seed: 1502,
      },
    );

    // Monitor de computador do banco
    const monitor = roughGen.rectangle(80, 45, 760, 410, {
      stroke: CHALK_COLORS.cream,
      strokeWidth: 4.5,
      seed: 1510,
    });
    const screen = roughGen.rectangle(108, 72, 704, 345, {
      stroke: CHALK_COLORS.muted,
      strokeWidth: 2.5,
      seed: 1511,
    });
    const stand = roughGen.polygon(
      [
        [410, 455],
        [510, 455],
        [550, 515],
        [370, 515],
      ],
      { stroke: CHALK_COLORS.cream, strokeWidth: 4, seed: 1512 },
    );

    // Contrato de empréstimo + assinatura rabiscada
    const contract = roughGen.rectangle(145, 110, 260, 265, {
      stroke: CHALK_COLORS.yellow,
      strokeWidth: 3.5,
      seed: 1520,
    });
    const sig = roughGen.curve(
      [
        [178, 328],
        [210, 305],
        [242, 336],
        [278, 302],
        [318, 330],
        [362, 312],
      ],
      { stroke: CHALK_COLORS.peach, strokeWidth: 4.2, roughness: 1.6, seed: 1521 },
    );

    return {
      pie: [...roughGen.toPaths(outerCircle), ...roughGen.toPaths(slice3)],
      monitor: [...roughGen.toPaths(monitor), ...roughGen.toPaths(screen), ...roughGen.toPaths(stand)],
      contract: roughGen.toPaths(contract),
      signature: roughGen.toPaths(sig),
    };
  }, []);

  return (
    <ChalkClipShell timestamps={ts} chapterTag="15/18 • O SEGREDO DOS 97%">
      <SfxEvent sfx="chalk_write" from={15} />
      <SfxEvent sfx="whoosh" from={F_97} />
      <SfxEvent sfx="cash_ding" from={F_DIGITA} />
      <SfxEvent sfx="alert_drop" from={F_NADA} />
      <ChalkShark pose="espantado_exclamacao" x={1520} y={-8} size={230} delay={F_97} />
      <div style={{ marginTop: 10 }}>
        <ChalkText
          text="O Segredo dos 97%: Como o Dinheiro Nasce Hoje"
          startFrame={15}
          durationFrames={34}
          font="caveat"
          size={72}
          color={CHALK_COLORS.yellow}
          underline
          underlineWidth={1020}
          seed={1500}
        />
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 18 }}>
        {/* Esquerda: Pizza gigante 97% vs 3% */}
        <div style={{ position: 'relative', width: 720, height: 610 }}>
          <svg width={700} height={580} viewBox="40 40 650 540" style={{ overflow: 'visible' }}>
            <RoughPaths paths={geo.pie} progress={pieProg} />

            {/* Rótulo 3% */}
            <ChalkArrow from={[500, 92]} to={[358, 128]} control={[430, 86]} startFrame={F_97 + 20} durationFrames={22} color={CHALK_COLORS.blue} strokeWidth={4} seed={1505} />
            <text x={515} y={96} fill={CHALK_COLORS.blue} fontFamily={CHALK_FONTS.caveat} fontSize={44} fontWeight={700} opacity={pieProg}>
              3% PAPEL / MOEDA
            </text>

            {/* Rótulo gigante 97% */}
            <text x={325} y={322} textAnchor="middle" fill={CHALK_COLORS.white} fontFamily={CHALK_FONTS.caveat} fontSize={122} fontWeight={700} opacity={pieProg} style={{ filter: 'url(#chalk-text-texture)', textShadow: '0 4px 16px rgba(0,0,0,0.65)' }}>
              97%
            </text>
            <text x={325} y={376} textAnchor="middle" fill={CHALK_COLORS.yellow} fontFamily={CHALK_FONTS.patrick} fontSize={30} opacity={pieProg}>
              DINHEIRO DIGITAL
            </text>
            <text x={325} y={565} textAnchor="middle" fill={CHALK_COLORS.green} fontFamily={CHALK_FONTS.caveat} fontSize={44} fontWeight={700} opacity={pieProg}>
              Criado por Bancos Privados na Tela
            </text>
          </svg>
        </div>

        {/* Direita: Tela do computador + Contrato + R$ 10.000 aparecendo com um clique */}
        <div style={{ position: 'relative', width: 920, height: 610 }}>
          <svg width={900} height={560} viewBox="40 20 840 520" style={{ overflow: 'visible' }}>
            <RoughPaths paths={geo.monitor} progress={screenProg} />
            <RoughPaths paths={geo.contract} progress={contractProg} />
            <RoughPaths paths={geo.signature} progress={signProg} />

            <text x={275} y={160} textAnchor="middle" fill={CHALK_COLORS.yellow} fontFamily={CHALK_FONTS.caveat} fontSize={38} fontWeight={700} opacity={contractProg}>
              CONTRATO DE
            </text>
            <text x={275} y={200} textAnchor="middle" fill={CHALK_COLORS.yellow} fontFamily={CHALK_FONTS.caveat} fontSize={38} fontWeight={700} opacity={contractProg}>
              EMPRÉSTIMO
            </text>
            <text x={275} y={258} textAnchor="middle" fill={CHALK_COLORS.cream} fontFamily={CHALK_FONTS.patrick} fontSize={26} opacity={contractProg}>
              Sua promessa
            </text>
            <text x={275} y={362} textAnchor="middle" fill={CHALK_COLORS.peach} fontFamily={CHALK_FONTS.patrick} fontSize={22} opacity={signProg}>
              Assinatura ✓
            </text>

            <ChalkArrow from={[420, 240]} to={[515, 240]} startFrame={F_DIGITA - 15} durationFrames={18} color={CHALK_COLORS.green} strokeWidth={5} seed={1525} />
          </svg>

          {/* Saldo R$ 10.000 aparecendo na tela com um clique */}
          <div
            style={{
              position: 'absolute',
              left: 530,
              top: 135,
              transform: `scale(${clickPop})`,
              opacity: clickPop,
            }}
          >
            <ChalkBox width={295} height={210} startFrame={F_DIGITA} color={CHALK_COLORS.green} fillHachure seed={1530} padding="20px 18px">
              <div style={{ textAlign: 'center', filter: 'url(#chalk-text-texture)' }}>
                <div style={{ fontFamily: CHALK_FONTS.patrick, fontSize: 24, color: CHALK_COLORS.cream }}>
                  [ ENTER / CLIQUE ]
                </div>
                <div style={{ fontFamily: CHALK_FONTS.caveat, fontSize: 70, fontWeight: 700, color: CHALK_COLORS.green, lineHeight: 1.05, marginTop: 6 }}>
                  +R$ 10.000
                </div>
                <div style={{ fontFamily: CHALK_FONTS.patrick, fontSize: 23, color: CHALK_COLORS.yellow, marginTop: 6 }}>
                  Digitado na sua conta!
                </div>
              </div>
            </ChalkBox>
          </div>

          <div style={{ position: 'absolute', left: 320, top: 470 }}>
            <ChalkStamp
              text="CRIADO PELA SUA ASSINATURA!"
              startFrame={F_NADA}
              color="#FF5C5C"
              rotate={-3}
              size={38}
              width={490}
              height={84}
              seed={1535}
            />
          </div>
        </div>
      </div>
    </ChalkClipShell>
  );
};
