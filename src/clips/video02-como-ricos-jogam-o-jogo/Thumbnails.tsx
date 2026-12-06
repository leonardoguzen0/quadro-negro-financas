import React from 'react';
import {
  BigSharkThumbnail,
  THUMB_CHALK,
  ThumbChalkPill,
  ThumbUnderline,
  thumbLineStyle,
} from '../../components/BigSharkThumbnail';

/**
 * Vídeo 02 — Thumb01 (1280x720)
 * Mascote gigante desconfiado (flipX olhando pro texto) + "ONDE OS / RICOS / INVESTEM"
 */
export const Video02Thumb01: React.FC = () => (
  <BigSharkThumbnail
    background="01_lousa_preta_classica.jpg"
    pose="desconfiado_oculos"
    flipX
    sharkSize={685}
    sharkLeft={-36}
    sharkBottom={-38}
    textLeft={610}
  >
    <div style={thumbLineStyle(134, THUMB_CHALK.white)}>ONDE OS</div>
    <div style={thumbLineStyle(186, THUMB_CHALK.green, { marginTop: 2 })}>RICOS</div>
    <div style={thumbLineStyle(140, THUMB_CHALK.yellow, { marginTop: 4 })}>INVESTEM</div>
    <ThumbUnderline width={520} color={THUMB_CHALK.green} seed={9201} />
  </BigSharkThumbnail>
);

/**
 * Vídeo 02 — Thumb02 (1280x720)
 * Mascote gigante olhos de dinheiro à esquerda + "R$ 500/MÊS / → R$ 1,1M / 3 BALDES!"
 */
export const Video02Thumb02: React.FC = () => (
  <BigSharkThumbnail
    background="09_lousa_positivo_verde_sutil.jpg"
    pose="olhos_dinheiro"
    sharkSize={655}
    sharkLeft={-36}
    sharkBottom={-44}
    textLeft={620}
  >
    <div style={thumbLineStyle(118, THUMB_CHALK.white)}>R$ 500/MÊS</div>
    <div style={thumbLineStyle(142, THUMB_CHALK.green, { marginTop: 10 })}>→ R$ 1,1M</div>
    <ThumbUnderline width={510} color={THUMB_CHALK.yellow} seed={9202} />
    <div style={thumbLineStyle(124, THUMB_CHALK.yellow, { marginTop: 14 })}>3 BALDES!</div>
  </BigSharkThumbnail>
);

/**
 * Vídeo 02 — Thumb03 (1280x720)
 * Mascote gigante bravo à esquerda + "SAIA DA / ARMADILHA! / PARTE 2"
 */
export const Video02Thumb03: React.FC = () => (
  <BigSharkThumbnail
    background="08_lousa_alerta_vermelho_sutil.jpg"
    pose="bravo"
    sharkSize={710}
    sharkLeft={-58}
    sharkBottom={-34}
    textLeft={618}
  >
    <div style={thumbLineStyle(144, THUMB_CHALK.yellow)}>SAIA DA</div>
    <div style={thumbLineStyle(122, THUMB_CHALK.white, { marginTop: 8 })}>ARMADILHA!</div>
    <ThumbChalkPill
      text="PARTE 2"
      color={THUMB_CHALK.red}
      fontSize={106}
      width={440}
      height={128}
      bg="rgba(54, 16, 20, 0.62)"
      seed={9203}
    />
  </BigSharkThumbnail>
);
