import { loadFont as loadCaveat } from '@remotion/google-fonts/Caveat';
import { loadFont as loadPatrickHand } from '@remotion/google-fonts/PatrickHand';

// Carrega as fontes manuscritas do Google Fonts com bloqueio automático de render do Remotion
const caveatFont = loadCaveat('normal', {
  weights: ['600', '700'],
  subsets: ['latin'],
});

const patrickHandFont = loadPatrickHand('normal', {
  weights: ['400'],
  subsets: ['latin'],
});

export const CHALK_FONTS = {
  caveat: caveatFont.fontFamily,
  patrick: patrickHandFont.fontFamily,
} as const;

export type ChalkFontKey = keyof typeof CHALK_FONTS;

export const CHALK_COLORS = {
  // Lousa escura
  board: '#1A2421',
  boardCenter: '#22302B',
  boardEdge: '#111816',
  boardFrame: '#4A3728',
  boardFrameHighlight: '#6B503B',

  // Paleta giz pastel
  white: '#F4F3EE',
  cream: '#EAE6D9',
  yellow: '#F7E396',
  green: '#8CE0B0',
  blue: '#95D5F2',
  coral: '#F4A6A6',
  lavender: '#CDB4DB',
  peach: '#F8C291',
  muted: '#9FB0AA',
} as const;

export const VIDEO_CONFIG = {
  width: 1920,
  height: 1080,
  fps: 30,
} as const;

/**
 * Converte segundos exatos para número inteiro de frame.
 * Regra obrigatória do projeto: Math.round(sec * fps).
 */
export const secToFrame = (sec: number, fps: number = VIDEO_CONFIG.fps): number => {
  return Math.round(sec * fps);
};

export const frameToSec = (frame: number, fps: number = VIDEO_CONFIG.fps): number => {
  return frame / fps;
};

/** Formato gerado por scripts/gerar_audio.py (edge-tts WordBoundary) */
export interface WordTimestamp {
  index: number;
  word: string;
  startSec: number;
  endSec: number;
  startFrame: number;
  endFrame: number;
}

export interface SegmentTimestamp {
  id: number;
  startSec: number;
  endSec: number;
  startFrame: number;
  endFrame: number;
  text: string;
  words: WordTimestamp[];
}

export interface ClipAudioTimestamps {
  videoId?: string;
  clipId: string;
  slug: string;
  audioFile: string;
  voice: string;
  fps: number;
  audioDurationSeconds: number;
  durationSeconds: number;
  durationInFrames: number;
  text: string;
  words: WordTimestamp[];
  segments: SegmentTimestamp[];
}

/**
 * Helper para localizar o startFrame (ou endFrame) de uma palavra específica
 * no JSON gerado pelo edge-tts, com busca case-insensitive e ocorrência opcional.
 */
export const getWordFrame = (
  words: WordTimestamp[],
  match: string,
  options?: { occurrence?: number; edge?: 'start' | 'end'; fallback?: number },
): number => {
  const target = match.toLowerCase();
  const occurrence = options?.occurrence ?? 0;
  const edge = options?.edge ?? 'start';

  let foundCount = 0;
  for (const w of words) {
    if (w.word.toLowerCase() === target) {
      if (foundCount === occurrence) {
        return edge === 'end' ? w.endFrame : w.startFrame;
      }
      foundCount += 1;
    }
  }
  return options?.fallback ?? 0;
};
