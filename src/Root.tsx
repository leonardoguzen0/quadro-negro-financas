import React from 'react';
import { Composition } from 'remotion';
import {
  CLIPE01_DURATION_IN_FRAMES,
  Clipe01_Teste,
} from './clips/Clipe01_Teste';
import { VIDEO_CONFIG } from './components/chalkTheme';

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="Clipe01-Teste"
        component={Clipe01_Teste}
        durationInFrames={CLIPE01_DURATION_IN_FRAMES}
        fps={VIDEO_CONFIG.fps}
        width={VIDEO_CONFIG.width}
        height={VIDEO_CONFIG.height}
      />
    </>
  );
};
