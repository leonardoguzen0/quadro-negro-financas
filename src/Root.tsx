import React from 'react';
import { Composition, Still } from 'remotion';
import {
  CLIPE01_DURATION_IN_FRAMES,
  Clipe01_Teste,
} from './clips/Clipe01_Teste';
import { VIDEO_CONFIG } from './components/chalkTheme';

// Vídeo 01: A Verdade Sobre o Dinheiro (18 clipes + 3 thumbnails)
import { Clipe01 as V1Clipe01, VIDEO01_CLIPE01_FRAMES } from './clips/video01-verdade-sobre-dinheiro/Clipe01';
import { Clipe02 as V1Clipe02, VIDEO01_CLIPE02_FRAMES } from './clips/video01-verdade-sobre-dinheiro/Clipe02';
import { Clipe03 as V1Clipe03, VIDEO01_CLIPE03_FRAMES } from './clips/video01-verdade-sobre-dinheiro/Clipe03';
import { Clipe04 as V1Clipe04, VIDEO01_CLIPE04_FRAMES } from './clips/video01-verdade-sobre-dinheiro/Clipe04';
import { Clipe05 as V1Clipe05, VIDEO01_CLIPE05_FRAMES } from './clips/video01-verdade-sobre-dinheiro/Clipe05';
import { Clipe06 as V1Clipe06, VIDEO01_CLIPE06_FRAMES } from './clips/video01-verdade-sobre-dinheiro/Clipe06';
import { Clipe07 as V1Clipe07, VIDEO01_CLIPE07_FRAMES } from './clips/video01-verdade-sobre-dinheiro/Clipe07';
import { Clipe08 as V1Clipe08, VIDEO01_CLIPE08_FRAMES } from './clips/video01-verdade-sobre-dinheiro/Clipe08';
import { Clipe09 as V1Clipe09, VIDEO01_CLIPE09_FRAMES } from './clips/video01-verdade-sobre-dinheiro/Clipe09';
import { Clipe10 as V1Clipe10, VIDEO01_CLIPE10_FRAMES } from './clips/video01-verdade-sobre-dinheiro/Clipe10';
import { Clipe11 as V1Clipe11, VIDEO01_CLIPE11_FRAMES } from './clips/video01-verdade-sobre-dinheiro/Clipe11';
import { Clipe12 as V1Clipe12, VIDEO01_CLIPE12_FRAMES } from './clips/video01-verdade-sobre-dinheiro/Clipe12';
import { Clipe13 as V1Clipe13, VIDEO01_CLIPE13_FRAMES } from './clips/video01-verdade-sobre-dinheiro/Clipe13';
import { Clipe14 as V1Clipe14, VIDEO01_CLIPE14_FRAMES } from './clips/video01-verdade-sobre-dinheiro/Clipe14';
import { Clipe15 as V1Clipe15, VIDEO01_CLIPE15_FRAMES } from './clips/video01-verdade-sobre-dinheiro/Clipe15';
import { Clipe16 as V1Clipe16, VIDEO01_CLIPE16_FRAMES } from './clips/video01-verdade-sobre-dinheiro/Clipe16';
import { Clipe17 as V1Clipe17, VIDEO01_CLIPE17_FRAMES } from './clips/video01-verdade-sobre-dinheiro/Clipe17';
import { Clipe18 as V1Clipe18, VIDEO01_CLIPE18_FRAMES } from './clips/video01-verdade-sobre-dinheiro/Clipe18';
import {
  Thumb01 as V1Thumb01,
  Thumb02 as V1Thumb02,
  Thumb03 as V1Thumb03,
} from './clips/video01-verdade-sobre-dinheiro/Thumbnails';

// Vídeo 02: Onde os Ricos Colocam o Dinheiro [PARTE 2] (18 clipes + 3 thumbnails)
import { Clipe01 as V2Clipe01, VIDEO02_CLIPE01_FRAMES } from './clips/video02-como-ricos-jogam-o-jogo/Clipe01';
import { Clipe02 as V2Clipe02, VIDEO02_CLIPE02_FRAMES } from './clips/video02-como-ricos-jogam-o-jogo/Clipe02';
import { Clipe03 as V2Clipe03, VIDEO02_CLIPE03_FRAMES } from './clips/video02-como-ricos-jogam-o-jogo/Clipe03';
import { Clipe04 as V2Clipe04, VIDEO02_CLIPE04_FRAMES } from './clips/video02-como-ricos-jogam-o-jogo/Clipe04';
import { Clipe05 as V2Clipe05, VIDEO02_CLIPE05_FRAMES } from './clips/video02-como-ricos-jogam-o-jogo/Clipe05';
import { Clipe06 as V2Clipe06, VIDEO02_CLIPE06_FRAMES } from './clips/video02-como-ricos-jogam-o-jogo/Clipe06';
import { Clipe07 as V2Clipe07, VIDEO02_CLIPE07_FRAMES } from './clips/video02-como-ricos-jogam-o-jogo/Clipe07';
import { Clipe08 as V2Clipe08, VIDEO02_CLIPE08_FRAMES } from './clips/video02-como-ricos-jogam-o-jogo/Clipe08';
import { Clipe09 as V2Clipe09, VIDEO02_CLIPE09_FRAMES } from './clips/video02-como-ricos-jogam-o-jogo/Clipe09';
import { Clipe10 as V2Clipe10, VIDEO02_CLIPE10_FRAMES } from './clips/video02-como-ricos-jogam-o-jogo/Clipe10';
import { Clipe11 as V2Clipe11, VIDEO02_CLIPE11_FRAMES } from './clips/video02-como-ricos-jogam-o-jogo/Clipe11';
import { Clipe12 as V2Clipe12, VIDEO02_CLIPE12_FRAMES } from './clips/video02-como-ricos-jogam-o-jogo/Clipe12';
import { Clipe13 as V2Clipe13, VIDEO02_CLIPE13_FRAMES } from './clips/video02-como-ricos-jogam-o-jogo/Clipe13';
import { Clipe14 as V2Clipe14, VIDEO02_CLIPE14_FRAMES } from './clips/video02-como-ricos-jogam-o-jogo/Clipe14';
import { Clipe15 as V2Clipe15, VIDEO02_CLIPE15_FRAMES } from './clips/video02-como-ricos-jogam-o-jogo/Clipe15';
import { Clipe16 as V2Clipe16, VIDEO02_CLIPE16_FRAMES } from './clips/video02-como-ricos-jogam-o-jogo/Clipe16';
import { Clipe17 as V2Clipe17, VIDEO02_CLIPE17_FRAMES } from './clips/video02-como-ricos-jogam-o-jogo/Clipe17';
import { Clipe18 as V2Clipe18, VIDEO02_CLIPE18_FRAMES } from './clips/video02-como-ricos-jogam-o-jogo/Clipe18';
import {
  Video02Thumb01,
  Video02Thumb02,
  Video02Thumb03,
} from './clips/video02-como-ricos-jogam-o-jogo/Thumbnails';

// Vídeo 03: Como Quitar um Financiamento de 5 Anos em 1 Ano (16 clipes + 3 thumbnails)
import { Clipe01 as V3Clipe01, VIDEO03_CLIPE01_FRAMES } from './clips/video03-quitar-financiamento/Clipe01';
import { Clipe02 as V3Clipe02, VIDEO03_CLIPE02_FRAMES } from './clips/video03-quitar-financiamento/Clipe02';
import { Clipe03 as V3Clipe03, VIDEO03_CLIPE03_FRAMES } from './clips/video03-quitar-financiamento/Clipe03';
import { Clipe04 as V3Clipe04, VIDEO03_CLIPE04_FRAMES } from './clips/video03-quitar-financiamento/Clipe04';
import { Clipe05 as V3Clipe05, VIDEO03_CLIPE05_FRAMES } from './clips/video03-quitar-financiamento/Clipe05';
import { Clipe06 as V3Clipe06, VIDEO03_CLIPE06_FRAMES } from './clips/video03-quitar-financiamento/Clipe06';
import { Clipe07 as V3Clipe07, VIDEO03_CLIPE07_FRAMES } from './clips/video03-quitar-financiamento/Clipe07';
import { Clipe08 as V3Clipe08, VIDEO03_CLIPE08_FRAMES } from './clips/video03-quitar-financiamento/Clipe08';
import { Clipe09 as V3Clipe09, VIDEO03_CLIPE09_FRAMES } from './clips/video03-quitar-financiamento/Clipe09';
import { Clipe10 as V3Clipe10, VIDEO03_CLIPE10_FRAMES } from './clips/video03-quitar-financiamento/Clipe10';
import { Clipe11 as V3Clipe11, VIDEO03_CLIPE11_FRAMES } from './clips/video03-quitar-financiamento/Clipe11';
import { Clipe12 as V3Clipe12, VIDEO03_CLIPE12_FRAMES } from './clips/video03-quitar-financiamento/Clipe12';
import { Clipe13 as V3Clipe13, VIDEO03_CLIPE13_FRAMES } from './clips/video03-quitar-financiamento/Clipe13';
import { Clipe14 as V3Clipe14, VIDEO03_CLIPE14_FRAMES } from './clips/video03-quitar-financiamento/Clipe14';
import { Clipe15 as V3Clipe15, VIDEO03_CLIPE15_FRAMES } from './clips/video03-quitar-financiamento/Clipe15';
import { Clipe16 as V3Clipe16, VIDEO03_CLIPE16_FRAMES } from './clips/video03-quitar-financiamento/Clipe16';
import {
  Video03Thumb01,
  Video03Thumb02,
  Video03Thumb03,
} from './clips/video03-quitar-financiamento/Thumbnails';

const VIDEO01_ID = 'video01-verdade-sobre-dinheiro';
const VIDEO02_ID = 'video02-como-ricos-jogam-o-jogo';
const VIDEO03_ID = 'video03-quitar-financiamento';

export const RemotionRoot: React.FC = () => {
  return (
    <>
      {/* Clipe de teste inicial */}
      <Composition
        id="Clipe01-Teste"
        component={Clipe01_Teste}
        durationInFrames={CLIPE01_DURATION_IN_FRAMES}
        fps={VIDEO_CONFIG.fps}
        width={VIDEO_CONFIG.width}
        height={VIDEO_CONFIG.height}
      />

      {/* Vídeo 01: Clipes 01 a 18 (1920x1080, 30fps) */}
      <Composition id={`${VIDEO01_ID}-Clipe01`} component={V1Clipe01} durationInFrames={VIDEO01_CLIPE01_FRAMES} fps={VIDEO_CONFIG.fps} width={VIDEO_CONFIG.width} height={VIDEO_CONFIG.height} />
      <Composition id={`${VIDEO01_ID}-Clipe02`} component={V1Clipe02} durationInFrames={VIDEO01_CLIPE02_FRAMES} fps={VIDEO_CONFIG.fps} width={VIDEO_CONFIG.width} height={VIDEO_CONFIG.height} />
      <Composition id={`${VIDEO01_ID}-Clipe03`} component={V1Clipe03} durationInFrames={VIDEO01_CLIPE03_FRAMES} fps={VIDEO_CONFIG.fps} width={VIDEO_CONFIG.width} height={VIDEO_CONFIG.height} />
      <Composition id={`${VIDEO01_ID}-Clipe04`} component={V1Clipe04} durationInFrames={VIDEO01_CLIPE04_FRAMES} fps={VIDEO_CONFIG.fps} width={VIDEO_CONFIG.width} height={VIDEO_CONFIG.height} />
      <Composition id={`${VIDEO01_ID}-Clipe05`} component={V1Clipe05} durationInFrames={VIDEO01_CLIPE05_FRAMES} fps={VIDEO_CONFIG.fps} width={VIDEO_CONFIG.width} height={VIDEO_CONFIG.height} />
      <Composition id={`${VIDEO01_ID}-Clipe06`} component={V1Clipe06} durationInFrames={VIDEO01_CLIPE06_FRAMES} fps={VIDEO_CONFIG.fps} width={VIDEO_CONFIG.width} height={VIDEO_CONFIG.height} />
      <Composition id={`${VIDEO01_ID}-Clipe07`} component={V1Clipe07} durationInFrames={VIDEO01_CLIPE07_FRAMES} fps={VIDEO_CONFIG.fps} width={VIDEO_CONFIG.width} height={VIDEO_CONFIG.height} />
      <Composition id={`${VIDEO01_ID}-Clipe08`} component={V1Clipe08} durationInFrames={VIDEO01_CLIPE08_FRAMES} fps={VIDEO_CONFIG.fps} width={VIDEO_CONFIG.width} height={VIDEO_CONFIG.height} />
      <Composition id={`${VIDEO01_ID}-Clipe09`} component={V1Clipe09} durationInFrames={VIDEO01_CLIPE09_FRAMES} fps={VIDEO_CONFIG.fps} width={VIDEO_CONFIG.width} height={VIDEO_CONFIG.height} />
      <Composition id={`${VIDEO01_ID}-Clipe10`} component={V1Clipe10} durationInFrames={VIDEO01_CLIPE10_FRAMES} fps={VIDEO_CONFIG.fps} width={VIDEO_CONFIG.width} height={VIDEO_CONFIG.height} />
      <Composition id={`${VIDEO01_ID}-Clipe11`} component={V1Clipe11} durationInFrames={VIDEO01_CLIPE11_FRAMES} fps={VIDEO_CONFIG.fps} width={VIDEO_CONFIG.width} height={VIDEO_CONFIG.height} />
      <Composition id={`${VIDEO01_ID}-Clipe12`} component={V1Clipe12} durationInFrames={VIDEO01_CLIPE12_FRAMES} fps={VIDEO_CONFIG.fps} width={VIDEO_CONFIG.width} height={VIDEO_CONFIG.height} />
      <Composition id={`${VIDEO01_ID}-Clipe13`} component={V1Clipe13} durationInFrames={VIDEO01_CLIPE13_FRAMES} fps={VIDEO_CONFIG.fps} width={VIDEO_CONFIG.width} height={VIDEO_CONFIG.height} />
      <Composition id={`${VIDEO01_ID}-Clipe14`} component={V1Clipe14} durationInFrames={VIDEO01_CLIPE14_FRAMES} fps={VIDEO_CONFIG.fps} width={VIDEO_CONFIG.width} height={VIDEO_CONFIG.height} />
      <Composition id={`${VIDEO01_ID}-Clipe15`} component={V1Clipe15} durationInFrames={VIDEO01_CLIPE15_FRAMES} fps={VIDEO_CONFIG.fps} width={VIDEO_CONFIG.width} height={VIDEO_CONFIG.height} />
      <Composition id={`${VIDEO01_ID}-Clipe16`} component={V1Clipe16} durationInFrames={VIDEO01_CLIPE16_FRAMES} fps={VIDEO_CONFIG.fps} width={VIDEO_CONFIG.width} height={VIDEO_CONFIG.height} />
      <Composition id={`${VIDEO01_ID}-Clipe17`} component={V1Clipe17} durationInFrames={VIDEO01_CLIPE17_FRAMES} fps={VIDEO_CONFIG.fps} width={VIDEO_CONFIG.width} height={VIDEO_CONFIG.height} />
      <Composition id={`${VIDEO01_ID}-Clipe18`} component={V1Clipe18} durationInFrames={VIDEO01_CLIPE18_FRAMES} fps={VIDEO_CONFIG.fps} width={VIDEO_CONFIG.width} height={VIDEO_CONFIG.height} />

      {/* Vídeo 01: 3 Thumbnails CTR (1280x720) */}
      <Still id={`${VIDEO01_ID}-Thumb01`} component={V1Thumb01} width={1280} height={720} />
      <Still id={`${VIDEO01_ID}-Thumb02`} component={V1Thumb02} width={1280} height={720} />
      <Still id={`${VIDEO01_ID}-Thumb03`} component={V1Thumb03} width={1280} height={720} />

      {/* Vídeo 02: Clipes 01 a 18 (1920x1080, 30fps) */}
      <Composition id={`${VIDEO02_ID}-Clipe01`} component={V2Clipe01} durationInFrames={VIDEO02_CLIPE01_FRAMES} fps={VIDEO_CONFIG.fps} width={VIDEO_CONFIG.width} height={VIDEO_CONFIG.height} />
      <Composition id={`${VIDEO02_ID}-Clipe02`} component={V2Clipe02} durationInFrames={VIDEO02_CLIPE02_FRAMES} fps={VIDEO_CONFIG.fps} width={VIDEO_CONFIG.width} height={VIDEO_CONFIG.height} />
      <Composition id={`${VIDEO02_ID}-Clipe03`} component={V2Clipe03} durationInFrames={VIDEO02_CLIPE03_FRAMES} fps={VIDEO_CONFIG.fps} width={VIDEO_CONFIG.width} height={VIDEO_CONFIG.height} />
      <Composition id={`${VIDEO02_ID}-Clipe04`} component={V2Clipe04} durationInFrames={VIDEO02_CLIPE04_FRAMES} fps={VIDEO_CONFIG.fps} width={VIDEO_CONFIG.width} height={VIDEO_CONFIG.height} />
      <Composition id={`${VIDEO02_ID}-Clipe05`} component={V2Clipe05} durationInFrames={VIDEO02_CLIPE05_FRAMES} fps={VIDEO_CONFIG.fps} width={VIDEO_CONFIG.width} height={VIDEO_CONFIG.height} />
      <Composition id={`${VIDEO02_ID}-Clipe06`} component={V2Clipe06} durationInFrames={VIDEO02_CLIPE06_FRAMES} fps={VIDEO_CONFIG.fps} width={VIDEO_CONFIG.width} height={VIDEO_CONFIG.height} />
      <Composition id={`${VIDEO02_ID}-Clipe07`} component={V2Clipe07} durationInFrames={VIDEO02_CLIPE07_FRAMES} fps={VIDEO_CONFIG.fps} width={VIDEO_CONFIG.width} height={VIDEO_CONFIG.height} />
      <Composition id={`${VIDEO02_ID}-Clipe08`} component={V2Clipe08} durationInFrames={VIDEO02_CLIPE08_FRAMES} fps={VIDEO_CONFIG.fps} width={VIDEO_CONFIG.width} height={VIDEO_CONFIG.height} />
      <Composition id={`${VIDEO02_ID}-Clipe09`} component={V2Clipe09} durationInFrames={VIDEO02_CLIPE09_FRAMES} fps={VIDEO_CONFIG.fps} width={VIDEO_CONFIG.width} height={VIDEO_CONFIG.height} />
      <Composition id={`${VIDEO02_ID}-Clipe10`} component={V2Clipe10} durationInFrames={VIDEO02_CLIPE10_FRAMES} fps={VIDEO_CONFIG.fps} width={VIDEO_CONFIG.width} height={VIDEO_CONFIG.height} />
      <Composition id={`${VIDEO02_ID}-Clipe11`} component={V2Clipe11} durationInFrames={VIDEO02_CLIPE11_FRAMES} fps={VIDEO_CONFIG.fps} width={VIDEO_CONFIG.width} height={VIDEO_CONFIG.height} />
      <Composition id={`${VIDEO02_ID}-Clipe12`} component={V2Clipe12} durationInFrames={VIDEO02_CLIPE12_FRAMES} fps={VIDEO_CONFIG.fps} width={VIDEO_CONFIG.width} height={VIDEO_CONFIG.height} />
      <Composition id={`${VIDEO02_ID}-Clipe13`} component={V2Clipe13} durationInFrames={VIDEO02_CLIPE13_FRAMES} fps={VIDEO_CONFIG.fps} width={VIDEO_CONFIG.width} height={VIDEO_CONFIG.height} />
      <Composition id={`${VIDEO02_ID}-Clipe14`} component={V2Clipe14} durationInFrames={VIDEO02_CLIPE14_FRAMES} fps={VIDEO_CONFIG.fps} width={VIDEO_CONFIG.width} height={VIDEO_CONFIG.height} />
      <Composition id={`${VIDEO02_ID}-Clipe15`} component={V2Clipe15} durationInFrames={VIDEO02_CLIPE15_FRAMES} fps={VIDEO_CONFIG.fps} width={VIDEO_CONFIG.width} height={VIDEO_CONFIG.height} />
      <Composition id={`${VIDEO02_ID}-Clipe16`} component={V2Clipe16} durationInFrames={VIDEO02_CLIPE16_FRAMES} fps={VIDEO_CONFIG.fps} width={VIDEO_CONFIG.width} height={VIDEO_CONFIG.height} />
      <Composition id={`${VIDEO02_ID}-Clipe17`} component={V2Clipe17} durationInFrames={VIDEO02_CLIPE17_FRAMES} fps={VIDEO_CONFIG.fps} width={VIDEO_CONFIG.width} height={VIDEO_CONFIG.height} />
      <Composition id={`${VIDEO02_ID}-Clipe18`} component={V2Clipe18} durationInFrames={VIDEO02_CLIPE18_FRAMES} fps={VIDEO_CONFIG.fps} width={VIDEO_CONFIG.width} height={VIDEO_CONFIG.height} />

      {/* Vídeo 02: 3 Thumbnails CTR (1280x720) */}
      <Still id={`${VIDEO02_ID}-Thumb01`} component={Video02Thumb01} width={1280} height={720} />
      <Still id={`${VIDEO02_ID}-Thumb02`} component={Video02Thumb02} width={1280} height={720} />
      <Still id={`${VIDEO02_ID}-Thumb03`} component={Video02Thumb03} width={1280} height={720} />

      {/* Vídeo 03: Clipes 01 a 16 (1920x1080, 30fps) */}
      <Composition id={`${VIDEO03_ID}-Clipe01`} component={V3Clipe01} durationInFrames={VIDEO03_CLIPE01_FRAMES} fps={VIDEO_CONFIG.fps} width={VIDEO_CONFIG.width} height={VIDEO_CONFIG.height} />
      <Composition id={`${VIDEO03_ID}-Clipe02`} component={V3Clipe02} durationInFrames={VIDEO03_CLIPE02_FRAMES} fps={VIDEO_CONFIG.fps} width={VIDEO_CONFIG.width} height={VIDEO_CONFIG.height} />
      <Composition id={`${VIDEO03_ID}-Clipe03`} component={V3Clipe03} durationInFrames={VIDEO03_CLIPE03_FRAMES} fps={VIDEO_CONFIG.fps} width={VIDEO_CONFIG.width} height={VIDEO_CONFIG.height} />
      <Composition id={`${VIDEO03_ID}-Clipe04`} component={V3Clipe04} durationInFrames={VIDEO03_CLIPE04_FRAMES} fps={VIDEO_CONFIG.fps} width={VIDEO_CONFIG.width} height={VIDEO_CONFIG.height} />
      <Composition id={`${VIDEO03_ID}-Clipe05`} component={V3Clipe05} durationInFrames={VIDEO03_CLIPE05_FRAMES} fps={VIDEO_CONFIG.fps} width={VIDEO_CONFIG.width} height={VIDEO_CONFIG.height} />
      <Composition id={`${VIDEO03_ID}-Clipe06`} component={V3Clipe06} durationInFrames={VIDEO03_CLIPE06_FRAMES} fps={VIDEO_CONFIG.fps} width={VIDEO_CONFIG.width} height={VIDEO_CONFIG.height} />
      <Composition id={`${VIDEO03_ID}-Clipe07`} component={V3Clipe07} durationInFrames={VIDEO03_CLIPE07_FRAMES} fps={VIDEO_CONFIG.fps} width={VIDEO_CONFIG.width} height={VIDEO_CONFIG.height} />
      <Composition id={`${VIDEO03_ID}-Clipe08`} component={V3Clipe08} durationInFrames={VIDEO03_CLIPE08_FRAMES} fps={VIDEO_CONFIG.fps} width={VIDEO_CONFIG.width} height={VIDEO_CONFIG.height} />
      <Composition id={`${VIDEO03_ID}-Clipe09`} component={V3Clipe09} durationInFrames={VIDEO03_CLIPE09_FRAMES} fps={VIDEO_CONFIG.fps} width={VIDEO_CONFIG.width} height={VIDEO_CONFIG.height} />
      <Composition id={`${VIDEO03_ID}-Clipe10`} component={V3Clipe10} durationInFrames={VIDEO03_CLIPE10_FRAMES} fps={VIDEO_CONFIG.fps} width={VIDEO_CONFIG.width} height={VIDEO_CONFIG.height} />
      <Composition id={`${VIDEO03_ID}-Clipe11`} component={V3Clipe11} durationInFrames={VIDEO03_CLIPE11_FRAMES} fps={VIDEO_CONFIG.fps} width={VIDEO_CONFIG.width} height={VIDEO_CONFIG.height} />
      <Composition id={`${VIDEO03_ID}-Clipe12`} component={V3Clipe12} durationInFrames={VIDEO03_CLIPE12_FRAMES} fps={VIDEO_CONFIG.fps} width={VIDEO_CONFIG.width} height={VIDEO_CONFIG.height} />
      <Composition id={`${VIDEO03_ID}-Clipe13`} component={V3Clipe13} durationInFrames={VIDEO03_CLIPE13_FRAMES} fps={VIDEO_CONFIG.fps} width={VIDEO_CONFIG.width} height={VIDEO_CONFIG.height} />
      <Composition id={`${VIDEO03_ID}-Clipe14`} component={V3Clipe14} durationInFrames={VIDEO03_CLIPE14_FRAMES} fps={VIDEO_CONFIG.fps} width={VIDEO_CONFIG.width} height={VIDEO_CONFIG.height} />
      <Composition id={`${VIDEO03_ID}-Clipe15`} component={V3Clipe15} durationInFrames={VIDEO03_CLIPE15_FRAMES} fps={VIDEO_CONFIG.fps} width={VIDEO_CONFIG.width} height={VIDEO_CONFIG.height} />
      <Composition id={`${VIDEO03_ID}-Clipe16`} component={V3Clipe16} durationInFrames={VIDEO03_CLIPE16_FRAMES} fps={VIDEO_CONFIG.fps} width={VIDEO_CONFIG.width} height={VIDEO_CONFIG.height} />

      {/* Vídeo 03: 3 Thumbnails CTR (1280x720) */}
      <Still id={`${VIDEO03_ID}-Thumb01`} component={Video03Thumb01} width={1280} height={720} />
      <Still id={`${VIDEO03_ID}-Thumb02`} component={Video03Thumb02} width={1280} height={720} />
      <Still id={`${VIDEO03_ID}-Thumb03`} component={Video03Thumb03} width={1280} height={720} />
    </>
  );
};
