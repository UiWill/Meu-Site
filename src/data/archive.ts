/**
 * Archive — projetos independentes, arte e experimentos, tudo no mesmo arquivo.
 * Só entram criações reais. Para adicionar: um objeto novo na lista.
 */
import type { ImageMetadata } from 'astro';
import { photos, type Photo } from './photos';
import type { L } from '@/i18n/t';

/** Categorias do Archive (nomes editoriais, ficam em inglês nos dois idiomas). */
export const archiveKinds = {
  game: 'Game Development',
  film: 'Short Films',
  'art-direction': 'Art Direction',
  illustration: 'Illustration',
  experiments: 'Experiments',
  brand: 'Brand Identity',
} as const;
export type ArchiveKind = keyof typeof archiveKinds;

/** Ficha de um curta (Horror Shorts). Só entra quando o filme existir. */
export type Film = {
  title: string;
  status: L;
  poster?: ImageMetadata;
  synopsis?: L;
  /** Link do trailer (YouTube/Vimeo) ou caminho de vídeo em public/. */
  trailer?: string;
  credits?: { role: L; name: string }[];
};

/** Entrada do diário de desenvolvimento (Hollow Crown). */
export type DevlogEntry = { date: string; title: L; text: L };

export type ArchiveEntry = {
  id: string;
  number: string;
  title: string;
  kind: ArchiveKind;
  /** Ano ou status (ex.: "Em desenvolvimento"). */
  date: L;
  /** Uma linha, opcional. Sem descrever a imagem. */
  note?: L;
  /** 'dev': em desenvolvimento · 'archive': arquivo */
  group: 'dev' | 'archive';
  visual: 'crown' | 'countdown' | 'imp' | 'wordmark' | 'palette' | 'photo';
  photo?: Photo;
  /** Curtas desta entrada (estrutura pronta; vazio até o primeiro filme). */
  films?: Film[];
  /** Diário de desenvolvimento (estrutura pronta; vazio até a primeira entrada). */
  devlog?: DevlogEntry[];
};

export const archive: ArchiveEntry[] = [
  {
    id: 'hollow-crown',
    kind: 'game',
    number: '001',
    title: 'Hollow Crown.',
    date: { pt: 'Em desenvolvimento', en: 'In development' },
    note: { pt: 'Jogo independente feito do zero na Unreal Engine.', en: 'An independent game built from scratch in Unreal Engine.' },
    group: 'dev',
    visual: 'crown',
  },
  {
    id: 'horror-shorts',
    kind: 'film',
    number: '002',
    title: 'Horror Shorts.',
    date: { pt: 'Em desenvolvimento', en: 'In development' },
    note: { pt: 'Curtas-metragens de terror. O primeiro ainda não saiu — o gato está de plantão.', en: 'Horror short films. The first one isn’t out yet — the cat is on watch.' },
    group: 'dev',
    visual: 'countdown',
  },
  {
    id: 'wm-noir',
    kind: 'brand',
    number: '003',
    title: 'WM / NOIR.',
    date: '2026',
    note: { pt: 'Marca, identidade visual e este site.', en: 'Brand, visual identity and this website.' },
    group: 'archive',
    visual: 'wordmark',
  },
  {
    id: 'the-imp',
    kind: 'illustration',
    number: '004',
    title: 'The Imp.',
    note: { pt: 'O mascote da casa. Aparece onde menos se espera — até nas fotos do Editorial.', en: 'The house mascot. Shows up where you least expect him — even in the Editorial photos.' },
    date: '2026',
    group: 'archive',
    visual: 'imp',
  },
  {
    id: 'palette',
    kind: 'art-direction',
    number: '005',
    title: 'Six colours, one mood.',
    date: '2026',
    group: 'archive',
    visual: 'palette',
  },
  {
    id: 'memento',
    kind: 'experiments',
    number: '006',
    title: 'Memento.',
    date: '—',
    group: 'archive',
    visual: 'photo',
    photo: photos.skull,
  },
];
