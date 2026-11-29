/**
 * NOIR JOURNAL — estrutura preparada para a futura revista digital.
 * Ainda não há páginas publicadas: quando a primeira edição existir, basta
 * criar src/pages/journal/index.astro e src/pages/journal/[issue].astro
 * lendo esta lista (ver docs/ARQUITETURA.md).
 */
import type { ImageMetadata } from 'astro';

export type JournalIssue = {
  volume: string; // "VOL. 01"
  issue: string; // "ISSUE 001"
  date: string;
  title: string; // "Beautifully Unconventional."
  concept: string;
  cover?: ImageMetadata;
  /** Slug de um ensaio em data/editorial.ts */
  essay?: string;
  projects?: string[];
};

export const journal: JournalIssue[] = [];
