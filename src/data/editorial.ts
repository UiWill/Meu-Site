/**
 * Editorial — ensaios fotográficos.
 *
 * Cada ensaio é uma sequência de "blocos" de diagramação (como páginas de revista).
 * Imagens sem `src` aparecem como placa identificada "Aguardando fotografia", para
 * que a composição já possa ser vista antes do ensaio ser fotografado.
 *
 * Para publicar um ensaio:
 *   1. coloque as fotos em src/assets/editorial/<slug>/
 *   2. importe-as aqui e preencha `src` em cada placa
 *   3. troque `status` para 'published'
 */
import type { ImageMetadata } from 'astro';
import portrait from '@/assets/photos/portrait-bw.png';

export type Plate = {
  src?: ImageMetadata;
  alt: string;
  caption?: string;
  /** Enquadramento (object-position) para preservar rosto e composição. */
  focus?: string;
};

export type Block =
  | { type: 'wide'; plate: Plate }
  | { type: 'pair'; plates: [Plate, Plate] }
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
    slug: 'essay-001',
    number: '001',
    title: 'Beautifully Unconventional.',
    subtitle: 'Ensaio em produção — título provisório.',
    status: 'in-production',
    season: 'Vol. 01',
    credits: [{ role: 'Modelo & direção', name: 'William Martins' }],
    blocks: [
      {
        type: 'wide',
        plate: { src: portrait, alt: 'William Martins em retrato preto e branco, camisa branca aberta', caption: 'Plate I — The Individual', focus: '50% 38%' },
      },
      { type: 'statement', text: 'Fotografias que contam histórias. Moda como linguagem, não como uniforme.' },
      {
        type: 'pair',
        plates: [
          { alt: 'Retrato vertical — aguardando fotografia', caption: 'Plate II' },
          { alt: 'Detalhe de figurino — aguardando fotografia', caption: 'Plate III' },
        ],
      },
      {
        type: 'tall-text',
        side: 'right',
        plate: { alt: 'Fotografia de corpo inteiro — aguardando fotografia', caption: 'Plate IV' },
        title: 'After Hours.',
        text: 'Espaço reservado para o texto editorial do ensaio: conceito, locação, luz e intenção. Será escrito junto com as fotografias.',
      },
      { type: 'wide', plate: { alt: 'Fotografia panorâmica — aguardando fotografia', caption: 'Plate V' } },
    ],
  },
];

/** Todas as placas de um ensaio, na ordem — usado pelo visualizador ampliado. */
export function platesOf(essay: Essay): Plate[] {
  return essay.blocks.flatMap((b) =>
    b.type === 'wide' ? [b.plate] : b.type === 'pair' ? b.plates : b.type === 'tall-text' ? [b.plate] : [],
  );
}
