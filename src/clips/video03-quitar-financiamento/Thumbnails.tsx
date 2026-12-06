import React from 'react';
import {
  BigSharkThumbnail,
  THUMB_CHALK,
  ThumbChalkPill,
  ThumbStrikeText,
  ThumbUnderline,
  thumbLineStyle,
} from '../../components/BigSharkThumbnail';

/**
 * Vídeo 03 — Thumb01 (1280x720)
 * Mascote gigante chocado à esquerda + "5 ANOS → 1 ANO" + "R$ 1.151 (riscado) → R$ 351"
 */
export const Video03Thumb01: React.FC = () => (
  <BigSharkThumbnail
    background="01_lousa_preta_classica.jpg"
    pose="chocado"
    sharkSize={655}
    sharkLeft={-38}
    sharkBottom={-44}
    textLeft={608}
  >
    <div style={thumbLineStyle(142, THUMB_CHALK.white)}>5 ANOS</div>
    <div style={thumbLineStyle(166, THUMB_CHALK.yellow, { marginTop: 2 })}>→ 1 ANO</div>
    <ThumbUnderline width={510} color={THUMB_CHALK.yellow} seed={9301} />
    <div style={{ display: 'flex', alignItems: 'baseline', gap: 10, marginTop: 22 }}>
      <ThumbStrikeText text="R$ 1.151" fontSize={78} color={THUMB_CHALK.cream} seed={9302} />
      <span style={thumbLineStyle(76, THUMB_CHALK.yellow)}>→</span>
      <span style={thumbLineStyle(102, THUMB_CHALK.green)}>R$ 351</span>
    </div>
  </BigSharkThumbnail>
);

/**
 * Vídeo 03 — Thumb02 (1280x720)
 * Mascote gigante em pânico à esquerda + "O BANCO / ESCONDE!" + caixa "ART. 52 CDC"
 */
export const Video03Thumb02: React.FC = () => (
  <BigSharkThumbnail
    background="08_lousa_alerta_vermelho_sutil.jpg"
    pose="panico"
    sharkSize={680}
    sharkLeft={-42}
    sharkBottom={-44}
    textLeft={610}
  >
    <div style={thumbLineStyle(148, THUMB_CHALK.white)}>O BANCO</div>
    <div style={thumbLineStyle(160, THUMB_CHALK.red, { marginTop: 4 })}>ESCONDE!</div>
    <ThumbChalkPill
      text="ART. 52 CDC"
      color={THUMB_CHALK.yellow}
      fontSize={96}
      width={500}
      height={128}
      bg="rgba(54, 42, 10, 0.58)"
      seed={9303}
    />
  </BigSharkThumbnail>
);

/**
 * Vídeo 03 — Thumb03 (1280x720)
 * Mascote gigante olhos de dinheiro à esquerda + "-R$ 22.434 / EM JUROS! / -70% NA LEI"
 */
export const Video03Thumb03: React.FC = () => (
  <BigSharkThumbnail
    background="09_lousa_positivo_verde_sutil.jpg"
    pose="olhos_dinheiro"
    sharkSize={665}
    sharkLeft={-32}
    sharkBottom={-44}
    textLeft={600}
  >
    <div style={thumbLineStyle(156, THUMB_CHALK.green)}>-R$ 22.434</div>
    <div style={thumbLineStyle(146, THUMB_CHALK.yellow, { marginTop: 8 })}>EM JUROS!</div>
    <ThumbUnderline width={540} color={THUMB_CHALK.green} seed={9304} />
    <div style={thumbLineStyle(110, THUMB_CHALK.white, { marginTop: 16 })}>-70% NA LEI</div>
  </BigSharkThumbnail>
);
