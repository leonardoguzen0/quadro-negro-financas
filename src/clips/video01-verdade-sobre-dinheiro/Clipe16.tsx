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
import rawTs from '../../data/video01-verdade-sobre-dinheiro/clipe16_timestamps.json';

const ts = rawTs as ClipAudioTimestamps;
export const VIDEO01_CLIPE16_FRAMES = ts.durationInFrames;

const F_DEZ = getWordFrame(ts.words, 'dez', { fallback: 110 });
const F_ONZE = getWordFrame(ts.words, 'onze', { fallback: 260 });
const F_ONDE = getWordFrame(ts.words, 'onde', { fallback: 360 });
const F_NAO_EXISTE = getWordFrame(ts.words, 'existe', { fallback: 610 });
const F_OUTRA = getWordFrame(ts.words, 'outra', { fallback: 760 });
const F_TRAVA = getWordFrame(ts.words, 'trava', { fallback: 1150 });

export const Clipe16: React.FC = () => {
  const qProg = useDrawProgress(F_ONDE, 28);
  const naoExisteProg = useDrawProgress(F_NAO_EXISTE, 22);
  const pyr1 = useDrawProgress(F_OUTRA, 24);
  const pyr2 = useDrawProgress(F_OUTRA + 32, 24);
  const pyr3 = useDrawProgress(F_OUTRA + 64, 24);

  const geo = useMemo(() => {
    const row1 = [roughGen.rectangle(1165, 125, 220, 86, { stroke: CHALK_COLORS.yellow, strokeWidth: 3.5, seed: 1610 })];
    const row2 = [
      roughGen.rectangle(1035, 255, 215, 86, { stroke: CHALK_COLORS.peach, strokeWidth: 3.5, seed: 1611 }),
      roughGen.rectangle(1300, 255, 215, 86, { stroke: CHALK_COLORS.peach, strokeWidth: 3.5, seed: 1612 }),
    ];
    const row3 = [
      roughGen.rectangle(940, 385, 195, 86, { stroke: '#FF5C5C', strokeWidth: 3.5, fill: '#FF5C5C', fillStyle: 'hachure', hachureGap: 14, seed: 1613 }),
      roughGen.rectangle(1178, 385, 195, 86, { stroke: '#FF5C5C', strokeWidth: 3.5, fill: '#FF5C5C', fillStyle: 'hachure', hachureGap: 14, seed: 1614 }),
      roughGen.rectangle(1415, 385, 195, 86, { stroke: '#FF5C5C', strokeWidth: 3.5, fill: '#FF5C5C', fillStyle: 'hachure', hachureGap: 14, seed: 1615 }),
    ];

    const qCircle = roughGen.circle(445, 330, 146, {
      stroke: '#FF5C5C',
      strokeWidth: 5,
      roughness: 1.9,
      seed: 1620,
    });

    return {
      row1: row1.flatMap((r) => roughGen.toPaths(r)),
      row2: row2.flatMap((r) => roughGen.toPaths(r)),
      row3: row3.flatMap((r) => roughGen.toPaths(r)),
      qCircle: roughGen.toPaths(qCircle),
    };
  }, []);

  return (
    <ChalkClipShell timestamps={ts} chapterTag="16/18 • DE ONDE VÊM OS JUROS?">
      <SfxEvent sfx="chalk_write" from={15} />
      <SfxEvent sfx="alert_drop" from={F_ONDE} />
      <SfxEvent sfx="whoosh" from={F_OUTRA} />
      <SfxEvent sfx="alert_drop" from={F_TRAVA - 60} />
      <ChalkShark pose="nervoso_timido" x={1520} y={-8} size={225} delay={F_ONDE} />
      <div style={{ marginTop: 10 }}>
        <ChalkText
          text="A Matemática Impossível da Dívida"
          startFrame={15}
          durationFrames={34}
          font="caveat"
          size={74}
          color={CHALK_COLORS.yellow}
          underline
          underlineWidth={820}
          seed={1600}
        />
      </div>

      <div style={{ position: 'relative', marginTop: 18, height: 620 }}>
        {/* Esquerda: Ciclo EMPRÉSTIMO R$ 10.000 -> DEVOLVER R$ 11.000 + "?" vermelho */}
        <div style={{ position: 'absolute', left: 20, top: 20 }}>
          <ChalkBox width={340} height={150} startFrame={F_DEZ - 15} color={CHALK_COLORS.green} fillHachure seed={1601}>
            <div style={{ textAlign: 'center', filter: 'url(#chalk-text-texture)' }}>
              <div style={{ fontFamily: CHALK_FONTS.patrick, fontSize: 26, color: CHALK_COLORS.cream }}>EMPRÉSTIMO CRIADO</div>
              <div style={{ fontFamily: CHALK_FONTS.caveat, fontSize: 66, fontWeight: 700, color: CHALK_COLORS.green }}>R$ 10.000</div>
            </div>
          </ChalkBox>
        </div>

        <div style={{ position: 'absolute', left: 500, top: 20 }}>
          <ChalkBox width={340} height={150} startFrame={F_ONZE - 15} color="#FF5C5C" fillHachure seed={1602}>
            <div style={{ textAlign: 'center', filter: 'url(#chalk-text-texture)' }}>
              <div style={{ fontFamily: CHALK_FONTS.patrick, fontSize: 26, color: CHALK_COLORS.cream }}>VOCÊ PRECISA DEVOLVER</div>
              <div style={{ fontFamily: CHALK_FONTS.caveat, fontSize: 66, fontWeight: 700, color: '#FF5C5C' }}>R$ 11.000</div>
            </div>
          </ChalkBox>
        </div>

        {/* SVG com setas de ciclo, "?" gigante em +R$ 1.000 e pirâmide de novas dívidas à direita */}
        <svg width={1740} height={580} viewBox="0 0 1680 560" style={{ overflow: 'visible' }}>
          <ChalkArrow from={[375, 85]} to={[490, 85]} startFrame={F_ONZE - 20} durationFrames={20} color={CHALK_COLORS.yellow} strokeWidth={5} seed={1605} />
          <ChalkArrow from={[670, 185]} to={[525, 310]} control={[670, 290]} startFrame={F_ONDE - 10} durationFrames={22} color="#FF5C5C" strokeWidth={5} seed={1606} />
          <ChalkArrow from={[360, 310]} to={[190, 185]} control={[205, 290]} startFrame={F_ONDE + 8} durationFrames={22} color="#FF5C5C" strokeWidth={5} seed={1607} />

          {/* Ponto de interrogação gigante em cima do +R$ 1.000 */}
          <RoughPaths paths={geo.qCircle} progress={qProg} />
          <text x={445} y={356} textAnchor="middle" fill="#FF5C5C" fontFamily={CHALK_FONTS.caveat} fontSize={126} fontWeight={700} opacity={qProg} style={{ filter: 'url(#chalk-text-texture)' }}>
            ?
          </text>
          <text x={445} y={450} textAnchor="middle" fill={CHALK_COLORS.yellow} fontFamily={CHALK_FONTS.caveat} fontSize={58} fontWeight={700} opacity={qProg}>
            + R$ 1.000 (JUROS)
          </text>
          <text x={445} y={495} textAnchor="middle" fill={CHALK_COLORS.coral} fontFamily={CHALK_FONTS.patrick} fontSize={30} opacity={naoExisteProg}>
            Esse dinheiro NÃO FOI CRIADO no sistema!
          </text>

          {/* Pirâmide de novos empréstimos à direita */}
          <text x={1275} y={88} textAnchor="middle" fill={CHALK_COLORS.peach} fontFamily={CHALK_FONTS.caveat} fontSize={48} fontWeight={700} opacity={pyr1}>
            CASCATA DE NOVAS DÍVIDAS
          </text>

          <RoughPaths paths={geo.row1} progress={pyr1} />
          <text x={1275} y={178} textAnchor="middle" fill={CHALK_COLORS.yellow} fontFamily={CHALK_FONTS.patrick} fontSize={28} opacity={pyr1}>
            Novo Empréstimo 1
          </text>

          <RoughPaths paths={geo.row2} progress={pyr2} />
          <text x={1142} y={308} textAnchor="middle" fill={CHALK_COLORS.peach} fontFamily={CHALK_FONTS.patrick} fontSize={26} opacity={pyr2}>
            + Empréstimo 2
          </text>
          <text x={1408} y={308} textAnchor="middle" fill={CHALK_COLORS.peach} fontFamily={CHALK_FONTS.patrick} fontSize={26} opacity={pyr2}>
            + Empréstimo 3
          </text>

          <RoughPaths paths={geo.row3} progress={pyr3} />
          <text x={1038} y={438} textAnchor="middle" fill={CHALK_COLORS.white} fontFamily={CHALK_FONTS.patrick} fontSize={24} opacity={pyr3}>
            + Dívida 4
          </text>
          <text x={1275} y={438} textAnchor="middle" fill={CHALK_COLORS.white} fontFamily={CHALK_FONTS.patrick} fontSize={24} opacity={pyr3}>
            + Dívida 5
          </text>
          <text x={1512} y={438} textAnchor="middle" fill={CHALK_COLORS.white} fontFamily={CHALK_FONTS.patrick} fontSize={24} opacity={pyr3}>
            + Dívida ∞
          </text>
        </svg>

        <div style={{ position: 'absolute', right: 85, bottom: 8 }}>
          <ChalkStamp
            text="SE A DÍVIDA PARAR, TUDO TRAVA!"
            startFrame={F_TRAVA - 60}
            color="#FF5C5C"
            rotate={-3}
            size={36}
            width={540}
            height={82}
            seed={1630}
          />
        </div>
      </div>
    </ChalkClipShell>
  );
};
