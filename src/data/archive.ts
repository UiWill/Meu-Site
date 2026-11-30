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
  /** 'dev': em desenvolvimento · 'archive': arquivo */
  group: 'dev' | 'archive';
  visual: 'crown' | 'countdown' | 'imp' | 'wordmark' | 'palette' | 'photo';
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
    group: 'dev',
    visual: 'crown',
  },
  {
    id: 'horror-shorts',
    number: '002',
    title: 'Horror Shorts.',
    category: { pt: 'Projeto independente — Cinema', en: 'Independent project — Film' },
    date: { pt: 'Em desenvolvimento', en: 'In development' },
    note: { pt: 'Curtas-metragens de terror. O primeiro ainda não saiu — o gato está de plantão.', en: 'Horror short films. The first one isn’t out yet — the cat is on watch.' },
    group: 'dev',
    visual: 'countdown',
  },
  {
    id: 'wm-noir',
    number: '003',
    title: 'WM / NOIR.',
    category: { pt: 'Projeto independente — Marca', en: 'Independent project — Brand' },
    date: '2026',
    note: { pt: 'Marca, identidade visual e este site.', en: 'Brand, visual identity and this website.' },
    group: 'archive',
    visual: 'wordmark',
  },
  {
    id: 'the-imp',
    number: '004',
    title: 'The Imp.',
    category: { pt: 'Ilustração — Mascote', en: 'Illustration — Mascot' },
    note: { pt: 'O mascote da casa. Aparece onde menos se espera.', en: 'The house mascot. Shows up where you least expect him.' },
    date: '2026',
    group: 'archive',
    visual: 'imp',
  },
  {
    id: 'palette',
    number: '005',
    title: 'Six colours, one mood.',
    category: { pt: 'Direção de arte', en: 'Art direction' },
    date: '2026',
    group: 'archive',
    visual: 'palette',
  },
  {
    id: 'memento',
    number: '006',
    title: 'Memento.',
    category: { pt: 'Autorretrato', en: 'Self-portrait' },
    date: '—',
    group: 'archive',
    visual: 'photo',
    photo: photos.skull,
  },
];
