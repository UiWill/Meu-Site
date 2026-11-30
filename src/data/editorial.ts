/**
 * Editorial — séries de fotos e vídeos de estilo (não são ensaios contratados).
 *
 * Cada série é uma sequência de "blocos" de diagramação (como páginas de revista).
 * As fotos vêm de src/data/photos.ts. Placas sem `src` aparecem como
 * "Aguardando fotografia".
 *
 * Blocos:
 *   center     uma foto vertical grande, centralizada
 *   pair       díptico (duas fotos, a segunda deslocada)
 *   trio       três fotos lado a lado (ideal para fotos de resolução menor)
 *   tall-text  foto vertical + título e texto
 *   statement  frase em destaque
 *   wide       foto horizontal em tela ampla
 *
 * Legendas são só a numeração das placas; nada de descrever a foto.
 */
import type { L } from '@/i18n/t';
import type { ImageMetadata } from 'astro';
import { photos, type Photo } from './photos';

export type Plate = {
  src?: ImageMetadata;
  alt: string;
  caption?: string;
  focus?: string;
};

const plate = (p: Photo, caption: string): Plate => ({ src: p.src, alt: p.alt, focus: p.focus, caption });

export type Block =
  | { type: 'wide'; plate: Plate }
  | { type: 'center'; plate: Plate }
  | { type: 'pair'; plates: [Plate, Plate] }
  | { type: 'trio'; plates: [Plate, Plate, Plate] }
  | { type: 'tall-text'; plate: Plate; title?: string; text?: L; side?: 'left' | 'right' }
  | { type: 'statement'; text: string };

export type Essay = {
  slug: string;
  number: string;
  title: string;
  subtitle?: L;
  status: 'published' | 'in-production';
  season?: string;
  credits?: { role: L; name: string }[];
  blocks: Block[];
};

export const essays: Essay[] = [
  {
    slug: 'after-hours',
    number: '001',
    title: 'After Hours.',
    status: 'published',
    season: 'Vol. 01',
    credits: [{ role: { pt: 'Modelo e direção', en: 'Model & direction' }, name: 'William Martins' }],
    blocks: [
      { type: 'center', plate: plate(photos.motoNight, 'Plate I') },
      {
        type: 'pair',
        plates: [plate(photos.poolNight, 'Plate II'), plate(photos.redSpotlight, 'Plate III')],
      },
      {
        type: 'tall-text',
        side: 'right',
        plate: plate(photos.redMask, 'Plate IV'),
        title: 'An Exercise in Irreverence.',
      },
      {
        type: 'trio',
        plates: [plate(photos.moon, 'Plate V'), plate(photos.skull, 'Plate VI'), plate(photos.boxing, 'Plate VII')],
      },
    ],
  },
  {
    slug: 'undefined',
    number: '002',
    title: 'The Art of Being Undefined.',
    status: 'published',
    season: 'Vol. 01',
    credits: [{ role: { pt: 'Modelo e direção', en: 'Model & direction' }, name: 'William Martins' }],
    blocks: [
      {
        type: 'pair',
        plates: [plate(photos.motoStorm, 'Plate I'), plate(photos.stoneWall, 'Plate II')],
      },
      { type: 'center', plate: plate(photos.aquarium, 'Plate III') },
      {
        type: 'trio',
        plates: [plate(photos.motoStanding, 'Plate IV'), plate(photos.farmDog, 'Plate V'), plate(photos.boat, 'Plate VI')],
      },
    ],
  },
];

/**
 * Folha de contato ("Roll 001") na página Editorial — grade de 3 colunas × 4 fileiras.
 *   pick  = quadro circulado em vermelho (blusa vermelha na moto: meio da 2ª fileira → 5A)
 *   cross = quadro marcado com X vermelho (maquiagem de caveira: topo da última coluna → 3A)
 */
export const roll = {
  label: 'WM NOIR — ROLL 001',
  frames: [
    photos.motoNight, //   1A
    photos.poolNight, //   2A
    photos.skull, //       3A  ✕
    photos.redMask, //     4A
    photos.redSpotlight, // 5A ◯
    photos.moon, //        6A
    photos.boxing, //      7A
    photos.motoStorm, //   8A
    photos.stoneWall, //   9A
    photos.aquarium, //   10A
    photos.farmDog, //    11A
    photos.boat, //       12A
  ],
  pick: 4,
  cross: 2,
};

/** Todas as placas de uma série, na ordem — usado pelo visualizador ampliado. */
export function platesOf(essay: Essay): Plate[] {
  return essay.blocks.flatMap((b) => {
    switch (b.type) {
      case 'wide':
      case 'center':
      case 'tall-text':
        return [b.plate];
      case 'pair':
      case 'trio':
        return b.plates;
      default:
        return [];
    }
  });
}
