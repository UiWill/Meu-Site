/**
 * Archive — projetos independentes, arte e experimentos, tudo no mesmo arquivo.
 * Só entram criações reais. Para adicionar: um objeto novo na lista.
 */
import { photos, type Photo } from './photos';
import type { L } from '@/i18n/t';

export type ArchiveEntry = {
  id: string;
  number: string;
  title: string;
  category: L;
  /** Ano ou status (ex.: "Em desenvolvimento"). */
  date: L;
  /** Uma linha, opcional. Sem descrever a imagem. */
  note?: L;
  visual: 'crown' | 'imp' | 'wordmark' | 'palette' | 'photo';
  photo?: Photo;
};

export const archive: ArchiveEntry[] = [
  {
    id: 'hollow-crown',
    number: '001',
    title: 'Hollow Crown.',
    category: { pt: 'Projeto independente — Jogo', en: 'Independent project — Game' },
    date: { pt: 'Em desenvolvimento', en: 'In development' },
    note: { pt: 'Jogo independente feito do zero na Unreal Engine.', en: 'An independent game built from scratch in Unreal Engine.' },
    visual: 'crown',
  },
  {
    id: 'wm-noir',
    number: '002',
    title: 'WM / NOIR.',
    category: { pt: 'Projeto independente — Marca', en: 'Independent project — Brand' },
    date: '2026',
    note: { pt: 'Marca, identidade visual e este site.', en: 'Brand, visual identity and this website.' },
    visual: 'wordmark',
  },
  {
    id: 'the-imp',
    number: '003',
    title: 'The Imp.',
    category: { pt: 'Ilustração — Mascote', en: 'Illustration — Mascot' },
    date: '2026',
    visual: 'imp',
  },
  {
    id: 'palette',
    number: '004',
    title: 'Six colours, one mood.',
    category: { pt: 'Direção de arte', en: 'Art direction' },
    date: '2026',
    visual: 'palette',
  },
  {
    id: 'memento',
    number: '005',
    title: 'Memento.',
    category: { pt: 'Autorretrato', en: 'Self-portrait' },
    date: '—',
    visual: 'photo',
    photo: photos.skull,
  },
];
