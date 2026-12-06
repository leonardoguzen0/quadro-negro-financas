import React from 'react';
import {
  BigSharkThumbnail,
  THUMB_CHALK,
  ThumbStrikeText,
  ThumbUnderline,
  thumbLineStyle,
} from '../../components/BigSharkThumbnail';

/**
 * Vídeo 01 — Thumb01 (1280x720)
 * Mascote gigante chocado à esquerda + "PARE DE / GUARDAR / -88%" à direita
 */
export const Thumb01: React.FC = () => (
  <BigSharkThumbnail
    background="01_lousa_preta_classica.jpg"
    pose="chocado"
    sharkSize={660}
    sharkLeft={-36}
    sharkBottom={-44}
    textLeft={605}
  >
    <div style={thumbLineStyle(132, THUMB_CHALK.white)}>PARE DE</div>
    <div style={thumbLineStyle(152, THUMB_CHALK.yellow, { marginTop: 4 })}>GUARDAR</div>
    <ThumbUnderline width={520} color={THUMB_CHALK.yellow} seed={9101} />
    <div style={thumbLineStyle(204, THUMB_CHALK.red, { marginTop: 8 })}>-88%</div>
  </BigSharkThumbnail>
);

/**
 * Vídeo 01 — Thumb02 (1280x720)
 * Mascote gigante apontando para a direita + "97% / DO NADA!"
 */
export const Thumb02: React.FC = () => (
  <BigSharkThumbnail
    background="01_lousa_preta_classica.jpg"
    pose="apontando"
    flipX
    sharkSize={735}
    sharkLeft={-62}
    sharkBottom={-44}
    textLeft={620}
  >
    <div style={thumbLineStyle(278, THUMB_CHALK.yellow)}>97%</div>
    <div style={thumbLineStyle(148, THUMB_CHALK.white, { marginTop: 10 })}>DO NADA!</div>
    <ThumbUnderline width={520} color={THUMB_CHALK.red} seed={9102} marginTop={2} />
  </BigSharkThumbnail>
);

/**
 * Vídeo 01 — Thumb03 (1280x720)
 * Mascote gigante em pânico à esquerda + "R$ 100 (riscado) / → R$ 12 / DERRETEU!"
 */
export const Thumb03: React.FC = () => (
  <BigSharkThumbnail
    background="08_lousa_alerta_vermelho_sutil.jpg"
    pose="panico"
    sharkSize={680}
    sharkLeft={-42}
    sharkBottom={-44}
    textLeft={610}
  >
    <ThumbStrikeText text="R$ 100" fontSize={138} color={THUMB_CHALK.cream} seed={9103} />
    <div style={thumbLineStyle(178, THUMB_CHALK.yellow, { marginTop: 8 })}>→ R$ 12</div>
    <div style={thumbLineStyle(132, THUMB_CHALK.red, { marginTop: 12 })}>DERRETEU!</div>
  </BigSharkThumbnail>
);
