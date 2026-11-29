/**
 * Editorial — ensaios fotográficos.
 *
 * Cada ensaio é uma sequência de "blocos" de diagramação (como páginas de revista).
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
 * Títulos e frases são rascunhos de direção de arte — revisar (docs/REVISAR.md).
 */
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
  | { type: 'tall-text'; plate: Plate; title?: string; text: string; side?: 'left' | 'right' }
  | { type: 'statement'; text: string };

export type Essay = {
  slug: string;
  number: string;
  title: string;
  subtitle: string;
  status: 'published' | 'in-production';
  season?: string;
  credits?: { role: string; name: string }[];
  blocks: Block[];
};

export const essays: Essay[] = [
  {
    slug: 'after-hours',
    number: '001',
    title: 'After Hours.',
    subtitle: 'Noite, motores, luz baixa.',
    status: 'published',
    season: 'Vol. 01',
    credits: [{ role: 'Modelo & direção', name: 'William Martins' }],
    blocks: [
      { type: 'center', plate: plate(photos.motoNight, 'Plate I — Night ride') },
      { type: 'statement', text: 'After dark, everything is a little more honest.' },
      {
        type: 'pair',
        plates: [plate(photos.poolNight, 'Plate II — Last game'), plate(photos.redSpotlight, 'Plate III — Spotlight')],
      },
      {
        type: 'tall-text',
        side: 'right',
        plate: plate(photos.redMask, 'Plate IV — Red room'),
        title: 'An Exercise in Irreverence.',
        text: 'Luz vermelha, rosto escondido. Nem tudo precisa ser mostrado para ser reconhecido — às vezes o que fica de fora diz mais do que o retrato inteiro.',
      },
      {
        type: 'trio',
        plates: [plate(photos.moon, 'Plate V — Moon'), plate(photos.skull, 'Plate VI — Memento'), plate(photos.boxing, 'Plate VII — After the round')],
      },
    ],
  },
  {
    slug: 'undefined',
    number: '002',
    title: 'The Art of Being Undefined.',
    subtitle: 'Da estrada ao mar, sem categoria fixa.',
    status: 'published',
    season: 'Vol. 01',
    credits: [{ role: 'Modelo & direção', name: 'William Martins' }],
    blocks: [
      {
        type: 'pair',
        plates: [plate(photos.motoStorm, 'Plate I — Storm'), plate(photos.stoneWall, 'Plate II — Walls')],
      },
      { type: 'statement', text: 'Leather, salt water and red dirt. Same person, different weather.' },
      { type: 'center', plate: plate(photos.aquarium, 'Plate III — Deep blue') },
      {
        type: 'trio',
        plates: [plate(photos.motoStanding, 'Plate IV — Helmet'), plate(photos.farmDog, 'Plate V — Roots'), plate(photos.boat, 'Plate VI — Low tide')],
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

/** Todas as placas de um ensaio, na ordem — usado pelo visualizador ampliado. */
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
