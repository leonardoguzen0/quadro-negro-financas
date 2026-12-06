import React from 'react';
import {
  Img,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';

export const SHARK_POSES = {
  neutro: '01_neutro.png',
  pensando: '02_pensando.png',
  chocado: '03_chocado.png',
  apontando: '04_apontando.png',
  panico: '05_panico.png',
  positivo_joinha: '06_positivo_joinha.png',
  feliz_rindo: '07_feliz_rindo.png',
  desconfiado_oculos: '08_desconfiado_oculos.png',
  triste: '09_triste.png',
  bravo: '10_bravo.png',
  professor_lousa: '11_professor_lousa.png',
  gritando_surpreso: '12_gritando_surpreso.png',
  comemorando: '13_comemorando.png',
  entediado_sono: '14_entediado_sono.png',
  nervoso_timido: '15_nervoso_timido.png',
  espantado_exclamacao: '16_espantado_exclamacao.png',
  duvida_tanto_faz: '17_duvida_tanto_faz.png',
  anotando_estudando: '18_anotando_estudando.png',
  olhos_dinheiro: '19_olhos_dinheiro.png',
  envergonhado: '20_envergonhado.png',
} as const;

export type SharkPose = keyof typeof SHARK_POSES;

export interface ChalkSharkProps {
  /** Pose do mascote tubarão (20 poses disponíveis em public/mascote/) */
  pose: SharkPose;
  /** Posição horizontal left em px (quando posicionamento absoluto) */
  x?: number;
  /** Posição vertical top em px (quando posicionamento absoluto) */
  y?: number;
  /** Fator de escala sobre o tamanho base (padrão: 1) */
  scale?: number;
  /** Largura base em px antes do scale (padrão: 260) */
  size?: number;
  /** Espelha o mascote horizontalmente */
  flipX?: boolean;
  /** Frame em que o mascote entra em cena (padrão: 0) */
  delay?: number;
  /** Inclinação fixa em graus (padrão: 0) */
  rotate?: number;
  /** Desativa entrada/flutuação para composições <Still> (thumbnails) */
  staticMode?: boolean;
  /** Posicionamento CSS ('absolute' padrão ou 'relative') */
  position?: 'absolute' | 'relative';
  /** Estilo adicional no container */
  style?: React.CSSProperties;
}

/**
 * Mascote tubarão desenhado em giz (PNG transparente em public/mascote/).
 * Todos os Hooks são declarados no topo absoluto antes de qualquer retorno condicional.
 */
export const ChalkShark: React.FC<ChalkSharkProps> = ({
  pose,
  x = 0,
  y = 0,
  scale = 1,
  size = 260,
  flipX = false,
  delay = 0,
  rotate = 0,
  staticMode = false,
  position = 'absolute',
  style,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const file = SHARK_POSES[pose];
  const elapsed = Math.max(0, frame - delay);

  const entrance = staticMode
    ? 1
    : spring({
        frame: elapsed,
        fps,
        config: { damping: 14, stiffness: 155, mass: 0.85 },
      });

  if (!staticMode && frame < delay) {
    return null;
  }

  const floatY = staticMode ? 0 : Math.sin(elapsed * 0.085) * 5.5;
  const breathScale = staticMode ? 1 : 1 + Math.sin(elapsed * 0.06) * 0.016;
  const entryScale = staticMode ? 1 : interpolate(entrance, [0, 1], [0.76, 1]);
  const entryY = staticMode ? 0 : interpolate(entrance, [0, 1], [22, 0]);
  const opacity = staticMode ? 1 : interpolate(entrance, [0, 0.35, 1], [0, 1, 1]);

  const finalScaleX = (flipX ? -1 : 1) * scale * entryScale * breathScale;
  const finalScaleY = scale * entryScale * breathScale;

  return (
    <div
      style={{
        position,
        left: position === 'absolute' ? x : undefined,
        top: position === 'absolute' ? y : undefined,
        zIndex: 22,
        opacity,
        pointerEvents: 'none',
        transformOrigin: 'center bottom',
        transform: `translateY(${entryY + floatY}px) rotate(${rotate}deg) scale(${finalScaleX}, ${finalScaleY})`,
        ...style,
      }}
    >
      <Img
        src={staticFile(`mascote/${file}`)}
        style={{
          width: size,
          height: 'auto',
          display: 'block',
          filter: 'drop-shadow(0 8px 16px rgba(0, 0, 0, 0.42))',
        }}
      />
    </div>
  );
};
