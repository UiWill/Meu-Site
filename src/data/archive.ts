/**
 * Archive — projetos independentes, arte e experimentos, tudo no mesmo arquivo.
 * Só entram criações reais. Para adicionar: um objeto novo na lista.
 */
import { photos, type Photo } from './photos';

export type ArchiveEntry = {
  id: string;
  number: string;
  title: string;
  category: string;
  /** Ano ou status (ex.: "Em desenvolvimento"). */
  date: string;
  /** Uma linha, opcional. Sem descrever a imagem. */
  note?: string;
  visual: 'crown' | 'imp' | 'wordmark' | 'palette' | 'photo';
  photo?: Photo;
};

export const archive: ArchiveEntry[] = [
  {
    id: 'hollow-crown',
    number: '001',
    title: 'Hollow Crown.',
    category: 'Projeto independente — Jogo',
    date: 'Em desenvolvimento',
    note: 'Jogo independente feito do zero na Unreal Engine.',
    visual: 'crown',
  },
  {
    id: 'wm-noir',
    number: '002',
    title: 'WM / NOIR.',
    category: 'Projeto independente — Marca',
    date: '2026',
    note: 'Marca, identidade visual e este site.',
    visual: 'wordmark',
  },
  {
    id: 'the-imp',
    number: '003',
    title: 'The Imp.',
    category: 'Ilustração — Mascote',
    date: '2026',
    visual: 'imp',
  },
  {
    id: 'palette',
    number: '004',
    title: 'Six colours, one mood.',
    category: 'Direção de arte',
    date: '2026',
    visual: 'palette',
  },
  {
    id: 'memento',
    number: '005',
    title: 'Memento.',
    category: 'Autorretrato',
    date: '—',
    visual: 'photo',
    photo: photos.skull,
  },
];
