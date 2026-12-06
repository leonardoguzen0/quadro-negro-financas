import React from 'react';
import { Composition, Still } from 'remotion';
import {
  CLIPE01_DURATION_IN_FRAMES,
  Clipe01_Teste,
} from './clips/Clipe01_Teste';
import { VIDEO_CONFIG } from './components/chalkTheme';

// Vídeo 01: A Verdade Sobre o Dinheiro (18 clipes + 3 thumbnails)
import { Clipe01, VIDEO01_CLIPE01_FRAMES } from './clips/video01-verdade-sobre-dinheiro/Clipe01';
import { Clipe02, VIDEO01_CLIPE02_FRAMES } from './clips/video01-verdade-sobre-dinheiro/Clipe02';
import { Clipe03, VIDEO01_CLIPE03_FRAMES } from './clips/video01-verdade-sobre-dinheiro/Clipe03';
import { Clipe04, VIDEO01_CLIPE04_FRAMES } from './clips/video01-verdade-sobre-dinheiro/Clipe04';
import { Clipe05, VIDEO01_CLIPE05_FRAMES } from './clips/video01-verdade-sobre-dinheiro/Clipe05';
import { Clipe06, VIDEO01_CLIPE06_FRAMES } from './clips/video01-verdade-sobre-dinheiro/Clipe06';
import { Clipe07, VIDEO01_CLIPE07_FRAMES } from './clips/video01-verdade-sobre-dinheiro/Clipe07';
import { Clipe08, VIDEO01_CLIPE08_FRAMES } from './clips/video01-verdade-sobre-dinheiro/Clipe08';
import { Clipe09, VIDEO01_CLIPE09_FRAMES } from './clips/video01-verdade-sobre-dinheiro/Clipe09';
import { Clipe10, VIDEO01_CLIPE10_FRAMES } from './clips/video01-verdade-sobre-dinheiro/Clipe10';
import { Clipe11, VIDEO01_CLIPE11_FRAMES } from './clips/video01-verdade-sobre-dinheiro/Clipe11';
import { Clipe12, VIDEO01_CLIPE12_FRAMES } from './clips/video01-verdade-sobre-dinheiro/Clipe12';
import { Clipe13, VIDEO01_CLIPE13_FRAMES } from './clips/video01-verdade-sobre-dinheiro/Clipe13';
import { Clipe14, VIDEO01_CLIPE14_FRAMES } from './clips/video01-verdade-sobre-dinheiro/Clipe14';
import { Clipe15, VIDEO01_CLIPE15_FRAMES } from './clips/video01-verdade-sobre-dinheiro/Clipe15';
import { Clipe16, VIDEO01_CLIPE16_FRAMES } from './clips/video01-verdade-sobre-dinheiro/Clipe16';
import { Clipe17, VIDEO01_CLIPE17_FRAMES } from './clips/video01-verdade-sobre-dinheiro/Clipe17';
import { Clipe18, VIDEO01_CLIPE18_FRAMES } from './clips/video01-verdade-sobre-dinheiro/Clipe18';
import {
  Thumb01,
  Thumb02,
  Thumb03,
} from './clips/video01-verdade-sobre-dinheiro/Thumbnails';

const VIDEO01_ID = 'video01-verdade-sobre-dinheiro';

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

      {/* Vídeo 01: Clipes 01 a 18 (1920x1080 base -> 4K via --scale=2) */}
      <Composition id={`${VIDEO01_ID}-Clipe01`} component={Clipe01} durationInFrames={VIDEO01_CLIPE01_FRAMES} fps={VIDEO_CONFIG.fps} width={VIDEO_CONFIG.width} height={VIDEO_CONFIG.height} />
      <Composition id={`${VIDEO01_ID}-Clipe02`} component={Clipe02} durationInFrames={VIDEO01_CLIPE02_FRAMES} fps={VIDEO_CONFIG.fps} width={VIDEO_CONFIG.width} height={VIDEO_CONFIG.height} />
      <Composition id={`${VIDEO01_ID}-Clipe03`} component={Clipe03} durationInFrames={VIDEO01_CLIPE03_FRAMES} fps={VIDEO_CONFIG.fps} width={VIDEO_CONFIG.width} height={VIDEO_CONFIG.height} />
      <Composition id={`${VIDEO01_ID}-Clipe04`} component={Clipe04} durationInFrames={VIDEO01_CLIPE04_FRAMES} fps={VIDEO_CONFIG.fps} width={VIDEO_CONFIG.width} height={VIDEO_CONFIG.height} />
      <Composition id={`${VIDEO01_ID}-Clipe05`} component={Clipe05} durationInFrames={VIDEO01_CLIPE05_FRAMES} fps={VIDEO_CONFIG.fps} width={VIDEO_CONFIG.width} height={VIDEO_CONFIG.height} />
      <Composition id={`${VIDEO01_ID}-Clipe06`} component={Clipe06} durationInFrames={VIDEO01_CLIPE06_FRAMES} fps={VIDEO_CONFIG.fps} width={VIDEO_CONFIG.width} height={VIDEO_CONFIG.height} />
      <Composition id={`${VIDEO01_ID}-Clipe07`} component={Clipe07} durationInFrames={VIDEO01_CLIPE07_FRAMES} fps={VIDEO_CONFIG.fps} width={VIDEO_CONFIG.width} height={VIDEO_CONFIG.height} />
      <Composition id={`${VIDEO01_ID}-Clipe08`} component={Clipe08} durationInFrames={VIDEO01_CLIPE08_FRAMES} fps={VIDEO_CONFIG.fps} width={VIDEO_CONFIG.width} height={VIDEO_CONFIG.height} />
      <Composition id={`${VIDEO01_ID}-Clipe09`} component={Clipe09} durationInFrames={VIDEO01_CLIPE09_FRAMES} fps={VIDEO_CONFIG.fps} width={VIDEO_CONFIG.width} height={VIDEO_CONFIG.height} />
      <Composition id={`${VIDEO01_ID}-Clipe10`} component={Clipe10} durationInFrames={VIDEO01_CLIPE10_FRAMES} fps={VIDEO_CONFIG.fps} width={VIDEO_CONFIG.width} height={VIDEO_CONFIG.height} />
      <Composition id={`${VIDEO01_ID}-Clipe11`} component={Clipe11} durationInFrames={VIDEO01_CLIPE11_FRAMES} fps={VIDEO_CONFIG.fps} width={VIDEO_CONFIG.width} height={VIDEO_CONFIG.height} />
      <Composition id={`${VIDEO01_ID}-Clipe12`} component={Clipe12} durationInFrames={VIDEO01_CLIPE12_FRAMES} fps={VIDEO_CONFIG.fps} width={VIDEO_CONFIG.width} height={VIDEO_CONFIG.height} />
      <Composition id={`${VIDEO01_ID}-Clipe13`} component={Clipe13} durationInFrames={VIDEO01_CLIPE13_FRAMES} fps={VIDEO_CONFIG.fps} width={VIDEO_CONFIG.width} height={VIDEO_CONFIG.height} />
      <Composition id={`${VIDEO01_ID}-Clipe14`} component={Clipe14} durationInFrames={VIDEO01_CLIPE14_FRAMES} fps={VIDEO_CONFIG.fps} width={VIDEO_CONFIG.width} height={VIDEO_CONFIG.height} />
      <Composition id={`${VIDEO01_ID}-Clipe15`} component={Clipe15} durationInFrames={VIDEO01_CLIPE15_FRAMES} fps={VIDEO_CONFIG.fps} width={VIDEO_CONFIG.width} height={VIDEO_CONFIG.height} />
      <Composition id={`${VIDEO01_ID}-Clipe16`} component={Clipe16} durationInFrames={VIDEO01_CLIPE16_FRAMES} fps={VIDEO_CONFIG.fps} width={VIDEO_CONFIG.width} height={VIDEO_CONFIG.height} />
      <Composition id={`${VIDEO01_ID}-Clipe17`} component={Clipe17} durationInFrames={VIDEO01_CLIPE17_FRAMES} fps={VIDEO_CONFIG.fps} width={VIDEO_CONFIG.width} height={VIDEO_CONFIG.height} />
      <Composition id={`${VIDEO01_ID}-Clipe18`} component={Clipe18} durationInFrames={VIDEO01_CLIPE18_FRAMES} fps={VIDEO_CONFIG.fps} width={VIDEO_CONFIG.width} height={VIDEO_CONFIG.height} />

      {/* Vídeo 01: 3 Opções de Thumbnail de Alto CTR (1280x720) */}
      <Still id={`${VIDEO01_ID}-Thumb01`} component={Thumb01} width={1280} height={720} />
      <Still id={`${VIDEO01_ID}-Thumb02`} component={Thumb02} width={1280} height={720} />
      <Still id={`${VIDEO01_ID}-Thumb03`} component={Thumb03} width={1280} height={720} />
    </>
  );
};
