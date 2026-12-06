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
import rawTs from '../../data/video01-verdade-sobre-dinheiro/clipe04_timestamps.json';

const ts = rawTs as ClipAudioTimestamps;
export const VIDEO01_CLIPE04_FRAMES = ts.durationInFrames;

const F_PEIXE = getWordFrame(ts.words, 'peixe', { fallback: 220 });
const F_FALSA = getWordFrame(ts.words, 'falsa', { fallback: 500 });
const F_ADAM = getWordFrame(ts.words, 'setecentos', { fallback: 580 });
const F_LIVROS = getWordFrame(ts.words, 'professores', { fallback: 850 });
const F_ANTROPO = getWordFrame(ts.words, 'antropologos', { fallback: 1050 });

export const Clipe04: React.FC = () => {
  const barterProg = useDrawProgress(F_PEIXE - 30, 36);
  const crossProg = useDrawProgress(F_FALSA, 24);
  const oldBookProg = useDrawProgress(F_ADAM, 34);
  const newBookProg = useDrawProgress(F_LIVROS, 34);

  const geo = useMemo(() => {
    // Peixe em giz
    const fishBody = roughGen.ellipse(210, 210, 170, 86, {
      stroke: CHALK_COLORS.blue,
      strokeWidth: 4,
      roughness: 1.7,
      seed: 401,
    });
    const fishTail = roughGen.polygon(
      [
        [124, 210],
        [72, 166],
        [72, 254],
      ],
      { stroke: CHALK_COLORS.blue, strokeWidth: 4, roughness: 1.6, seed: 402 },
    );
    const fishEye = roughGen.circle(260, 198, 12, {
      stroke: CHALK_COLORS.white,
      fill: CHALK_COLORS.white,
      fillStyle: 'solid',
      seed: 403,
    });

    // Pão em giz
    const breadTop = roughGen.ellipse(600, 200, 180, 96, {
      stroke: CHALK_COLORS.peach,
      strokeWidth: 4,
      fill: CHALK_COLORS.peach,
      fillStyle: 'hachure',
      hachureGap: 14,
      roughness: 1.8,
      seed: 404,
    });
    const breadSlit1 = roughGen.line(555, 168, 578, 204, {
      stroke: CHALK_COLORS.white,
      strokeWidth: 3.2,
      seed: 405,
    });
    const breadSlit2 = roughGen.line(608, 164, 630, 202, {
      stroke: CHALK_COLORS.white,
      strokeWidth: 3.2,
      seed: 406,
    });

    // Grande X vermelho por cima do escambo
    const x1 = roughGen.line(90, 95, 700, 315, {
      stroke: '#FF5C5C',
      strokeWidth: 11,
      roughness: 1.9,
      seed: 410,
    });
    const x2 = roughGen.line(700, 95, 90, 315, {
      stroke: '#FF5C5C',
      strokeWidth: 11,
      roughness: 1.9,
      seed: 411,
    });

    // Livro antigo (1776)
    const oldBook = roughGen.rectangle(160, 440, 230, 270, {
      stroke: CHALK_COLORS.cream,
      strokeWidth: 4,
      fill: CHALK_COLORS.cream,
      fillStyle: 'hachure',
      hachureGap: 16,
      roughness: 1.8,
      seed: 420,
    });
    const oldSpine = roughGen.line(195, 440, 195, 710, {
      stroke: CHALK_COLORS.yellow,
      strokeWidth: 4,
      seed: 421,
    });

    // Livro escolar moderno
    const newBook = roughGen.rectangle(640, 440, 250, 270, {
      stroke: CHALK_COLORS.blue,
      strokeWidth: 4,
      fill: CHALK_COLORS.blue,
      fillStyle: 'hachure',
      hachureGap: 15,
      roughness: 1.5,
      seed: 422,
    });
    const newSpine = roughGen.line(676, 440, 676, 710, {
      stroke: CHALK_COLORS.white,
      strokeWidth: 3.5,
      seed: 423,
    });

    return {
      barter: [
        ...roughGen.toPaths(fishBody),
        ...roughGen.toPaths(fishTail),
        ...roughGen.toPaths(fishEye),
        ...roughGen.toPaths(breadTop),
        ...roughGen.toPaths(breadSlit1),
        ...roughGen.toPaths(breadSlit2),
      ],
      cross: [...roughGen.toPaths(x1), ...roughGen.toPaths(x2)],
      oldBook: [...roughGen.toPaths(oldBook), ...roughGen.toPaths(oldSpine)],
      newBook: [...roughGen.toPaths(newBook), ...roughGen.toPaths(newSpine)],
    };
  }, []);

  return (
    <ChalkClipShell timestamps={ts} chapterTag="04/18 • A HISTÓRIA DO ESCAMBO">
      <SfxEvent sfx="chalk_write" from={18} />
      <SfxEvent sfx="alert_drop" from={F_FALSA} />
      <SfxEvent sfx="whoosh" from={F_LIVROS - 15} />
      <ChalkShark pose="desconfiado_oculos" x={1515} y={10} size={230} delay={F_FALSA} />
      <div style={{ display: 'flex', justifyContent: 'space-between', gap: 40, marginTop: 24 }}>
        {/* Esquerda: Peixe <-> Pão com grande X vermelho + MITO */}
        <div style={{ position: 'relative', width: 790 }}>
          <ChalkText
            text="A Historinha do Escambo"
            startFrame={18}
            durationFrames={30}
            font="caveat"
            size={72}
            color={CHALK_COLORS.yellow}
          />
          <svg width={780} height={360} viewBox="40 60 720 300" style={{ overflow: 'visible', marginTop: 12 }}>
            <RoughPaths paths={geo.barter} progress={barterProg} />
            <ChalkArrow
              from={[320, 175]}
              to={[480, 175]}
              startFrame={F_PEIXE}
              durationFrames={18}
              color={CHALK_COLORS.cream}
              seed={407}
            />
            <ChalkArrow
              from={[480, 238]}
              to={[320, 238]}
              startFrame={F_PEIXE + 10}
              durationFrames={18}
              color={CHALK_COLORS.cream}
              seed={408}
            />
            <text x={205} y={300} textAnchor="middle" fill={CHALK_COLORS.blue} fontFamily={CHALK_FONTS.patrick} fontSize={32} opacity={barterProg}>
              PEIXE
            </text>
            <text x={600} y={300} textAnchor="middle" fill={CHALK_COLORS.peach} fontFamily={CHALK_FONTS.patrick} fontSize={32} opacity={barterProg}>
              PÃO
            </text>

            {/* Grande X vermelho */}
            <RoughPaths paths={geo.cross} progress={crossProg} />
          </svg>

          <div style={{ position: 'absolute', left: 265, top: 210 }}>
            <ChalkStamp
              text="MITO!"
              startFrame={F_FALSA + 10}
              color="#FF5C5C"
              rotate={-10}
              size={64}
              width={250}
              height={102}
              seed={415}
            />
          </div>

          <ChalkBox
            width={740}
            height={146}
            startFrame={F_ANTROPO}
            color={CHALK_COLORS.coral}
            fillHachure
            seed={440}
            style={{ marginTop: 28 }}
          >
            <div style={{ filter: 'url(#chalk-text-texture)' }}>
              <div style={{ fontFamily: CHALK_FONTS.caveat, fontSize: 48, fontWeight: 700, color: CHALK_COLORS.coral }}>
                0 sociedades encontradas
              </div>
              <div style={{ fontFamily: CHALK_FONTS.patrick, fontSize: 28, color: CHALK_COLORS.cream }}>
                Nenhum povo na história funcionou à base de escambo antes do dinheiro.
              </div>
            </div>
          </ChalkBox>
        </div>

        {/* Direita: 1776 Adam Smith -> Livro antigo virando livro escolar moderno */}
        <div style={{ width: 920, paddingTop: 12 }}>
          <ChalkText
            text="1776 — ADAM SMITH"
            startFrame={F_ADAM}
            durationFrames={28}
            font="caveat"
            size={68}
            color={CHALK_COLORS.lavender}
            underline
            underlineWidth={520}
            seed={418}
          />
          <div style={{ marginTop: 8 }}>
            <ChalkText
              text="Exercício de lógica repetido por 250 anos sem checagem."
              startFrame={F_ADAM + 26}
              durationFrames={34}
              font="patrick"
              size={32}
              color={CHALK_COLORS.cream}
            />
          </div>

          <svg width={900} height={440} viewBox="100 390 860 390" style={{ overflow: 'visible', marginTop: 18 }}>
            <RoughPaths paths={geo.oldBook} progress={oldBookProg} />
            <text x={290} y={535} textAnchor="middle" fill={CHALK_COLORS.yellow} fontFamily={CHALK_FONTS.caveat} fontSize={44} fontWeight={700} opacity={oldBookProg}>
              1776
            </text>
            <text x={290} y={585} textAnchor="middle" fill={CHALK_COLORS.white} fontFamily={CHALK_FONTS.patrick} fontSize={26} opacity={oldBookProg}>
              A Riqueza
            </text>
            <text x={290} y={620} textAnchor="middle" fill={CHALK_COLORS.white} fontFamily={CHALK_FONTS.patrick} fontSize={26} opacity={oldBookProg}>
              das Nações
            </text>

            <ChalkArrow
              from={[415, 575]}
              to={[610, 575]}
              startFrame={F_LIVROS - 15}
              durationFrames={26}
              color={CHALK_COLORS.yellow}
              strokeWidth={5.5}
              seed={425}
            />
            <text x={512} y={548} textAnchor="middle" fill={CHALK_COLORS.yellow} fontFamily={CHALK_FONTS.patrick} fontSize={26} opacity={newBookProg}>
              250 anos
            </text>

            <RoughPaths paths={geo.newBook} progress={newBookProg} />
            <text x={782} y={540} textAnchor="middle" fill={CHALK_COLORS.blue} fontFamily={CHALK_FONTS.caveat} fontSize={42} fontWeight={700} opacity={newBookProg}>
              HOJE
            </text>
            <text x={782} y={590} textAnchor="middle" fill={CHALK_COLORS.white} fontFamily={CHALK_FONTS.patrick} fontSize={27} opacity={newBookProg}>
              Livro Escolar
            </text>
            <text x={782} y={626} textAnchor="middle" fill={CHALK_COLORS.white} fontFamily={CHALK_FONTS.patrick} fontSize={27} opacity={newBookProg}>
              de Economia
            </text>
          </svg>
        </div>
      </div>
    </ChalkClipShell>
  );
};
