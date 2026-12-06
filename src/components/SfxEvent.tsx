import React from 'react';
import { Audio, Sequence, staticFile } from 'remotion';

export const SFX_FILES = {
  chalk_write: 'chalk_write.mp3',
  pop: 'pop.mp3',
  whoosh: 'whoosh.mp3',
  alert_drop: 'alert_drop.mp3',
  crack: 'crack.mp3',
  cash_ding: 'cash_ding.mp3',
} as const;

export type SfxName = keyof typeof SFX_FILES;

const DEFAULT_VOLUMES: Record<SfxName, number> = {
  chalk_write: 0.18,
  pop: 0.2,
  whoosh: 0.17,
  alert_drop: 0.22,
  crack: 0.23,
  cash_ding: 0.19,
};

export interface SfxEventProps {
  /** Nome do efeito sonoro em public/sfx/ */
  sfx: SfxName;
  /** Frame exato em que o efeito começa a tocar */
  from: number;
  /** Volume equilibrado (padrão 0.17–0.23 para nunca competir com a narração) */
  volume?: number;
  /** Duração da Sequence em frames (padrão: 30 frames = 1s) */
  durationInFrames?: number;
}

/**
 * Dispara um efeito sonoro sincronizado no frame exato sem competir com a voz.
 */
export const SfxEvent: React.FC<SfxEventProps> = ({
  sfx,
  from,
  volume,
  durationInFrames = 30,
}) => {
  const safeFrom = Math.max(0, Math.round(from));
  const resolvedVolume = Math.max(0.05, Math.min(0.35, volume ?? DEFAULT_VOLUMES[sfx]));

  return (
    <Sequence from={safeFrom} durationInFrames={durationInFrames}>
      <Audio src={staticFile(`sfx/${SFX_FILES[sfx]}`)} volume={resolvedVolume} />
    </Sequence>
  );
};
