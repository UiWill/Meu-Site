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
// Fotos com o Imp (montagem autorizada pelo William em 30/11/2026): o gato é colocado
// por cima da foto original, sem alterar a pessoa. Gerador: assets-src/imp/scripts/compose.mjs
import impMotoNight from '@/assets/photos/imp/moto-night-camera.webp';
import impPool from '@/assets/photos/imp/pool-night-point.webp';
import impSpotlight from '@/assets/photos/imp/red-spotlight-popcorn.webp';
import impAquarium from '@/assets/photos/imp/aquarium-startled.webp';
import impStoneWall from '@/assets/photos/imp/stone-wall-wave.webp';
import impStorm from '@/assets/photos/imp/moto-storm-hero.webp';

export type Plate = {
  src?: ImageMetadata;
  alt: string;
  caption?: string;
  focus?: string;
};

const plate = (p: Photo, caption: string): Plate => ({ src: p.src, alt: p.alt, focus: p.focus, caption });

const withImp = {
  motoNight: { src: impMotoNight, alt: 'William deitado na moto à noite; no asfalto, o Imp, gato de desenho animado, fotografa a cena', focus: '50% 52%' },
  pool: { src: impPool, alt: 'William na mesa de sinuca; o Imp, de pé na borda da mesa, aponta para ele', focus: '50% 55%' },
  spotlight: { src: impSpotlight, alt: 'William largado na poltrona sob o feixe de luz; no chão, o Imp assiste com um balde de pipoca', focus: '45% 95%' },
  aquarium: { src: impAquarium, alt: 'William diante do aquário de tubarões; ao lado dele, o Imp pula de susto', focus: '50% 40%' },
  stoneWall: { src: impStoneWall, alt: 'William caminhando pela rua junto ao muro de pedra; o Imp acena para a câmera', focus: '55% 60%' },
  storm: { src: impStorm, alt: 'William sentado na moto sob o céu de tempestade; o Imp monta guarda com o tridente', focus: '40% 88%' },
} satisfies Record<string, Photo>;

export type Block =
  | { type: 'wide'; plate: Plate }
  | { type: 'center'; plate: Plate; /** sem parallax (o zoom do parallax corta as laterais) */ still?: boolean }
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
  {
    slug: 'strange-company',
    number: '003',
    title: 'Strange Company.',
    subtitle: { pt: 'Fotografia e desenho animado na mesma página.', en: 'Photography and cartoon on the same page.' },
    status: 'published',
    season: 'Vol. 01',
    credits: [
      { role: { pt: 'Modelo e direção', en: 'Model & direction' }, name: 'William Martins' },
      { role: { pt: 'Personagem', en: 'Character' }, name: 'The Imp' },
    ],
    blocks: [
      // a moto à noite vai num díptico (3:4, sem parallax) para não cortar ninguém
      { type: 'pair', plates: [plate(withImp.motoNight, 'Plate I'), plate(withImp.pool, 'Plate II')] },
      { type: 'tall-text', side: 'left', plate: plate(withImp.aquarium, 'Plate III'), title: 'Nine lives, no rules.' },
      { type: 'pair', plates: [plate(withImp.spotlight, 'Plate IV'), plate(withImp.storm, 'Plate V')] },
      { type: 'center', plate: plate(withImp.stoneWall, 'Plate VI'), still: true },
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
