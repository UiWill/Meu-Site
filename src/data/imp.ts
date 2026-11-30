/**
 * THE IMP — biblioteca de poses do mascote da WM NOIR: um gato preto travesso, com
 * chifrinhos, gravata-borboleta vinho, luvas brancas, cauda em pá e tridente, no
 * estilo de desenho animado antigo (corpo alto e magro).
 *
 * Origem: a folha 1 (hero, lost, peek, wave, popcorn) foi enviada pelo William; a
 * folha 2 (camera, laptop, point, shrug, startled, lean) foi gerada no Higgsfield
 * (Seedream 5.5) com a folha 1 como referência. Originais em assets-src/imp/.
 *
 * Tratamento (scripts em assets-src/imp/scripts/): fundo removido (unbg.mjs), poses
 * recortadas (slice.mjs) e contorno vinho de 6 px (outline.mjs) — sem ele o corpo
 * preto some no fundo preto do site. As poses da folha 1 foram ampliadas 1,55× para
 * ficar na mesma escala da folha 2.
 *
 * Para acrescentar uma pose: trate o PNG do mesmo jeito, salve em src/assets/imp/
 * e registre aqui. O componente <ImpPose pose="..."/> já passa a aceitar o nome.
 */
import type { ImageMetadata } from 'astro';
import hero from '@/assets/imp/hero.png';
import lost from '@/assets/imp/lost.png';
import peek from '@/assets/imp/peek.png';
import wave from '@/assets/imp/wave.png';
import popcorn from '@/assets/imp/popcorn.png';
import camera from '@/assets/imp/camera.png';
import laptop from '@/assets/imp/laptop.png';
import point from '@/assets/imp/point.png';
import shrug from '@/assets/imp/shrug.png';
import startled from '@/assets/imp/startled.png';
import lean from '@/assets/imp/lean.png';

export const impPoses = {
  /** em pé, mão na cintura, tridente erguido */
  hero,
  /** perdido, mapa aberto na mão e tridente (404) */
  lost,
  /** espiando por cima de uma borda: só a cabeça e as mãos */
  peek,
  /** acenando e piscando */
  wave,
  /** sentado com o balde de pipoca, assustado (curtas de terror) */
  popcorn,
  /** fotografando com câmera antiga (Editorial) */
  camera,
  /** digitando no notebook (Projects) */
  laptop,
  /** apontando para a direita */
  point,
  /** dando de ombros */
  shrug,
  /** pulo de susto */
  startled,
  /** encostado, braços cruzados */
  lean,
} satisfies Record<string, ImageMetadata>;

export type ImpPoseName = keyof typeof impPoses;
