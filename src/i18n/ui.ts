/**
 * Internacionalização.
 * Português é o idioma principal; os nomes editoriais (Editorial, Archive, Projects…)
 * ficam em inglês por decisão de marca. A versão inglesa das páginas só deve ser
 * publicada depois de revisada — ver docs/ARQUITETURA.md, seção "Idiomas".
 */

export const languages = { pt: 'Português', en: 'English' } as const;
export type Lang = keyof typeof languages;
export const defaultLang: Lang = 'pt';

export const ui = {
  pt: {
    'skip': 'Pular para o conteúdo',
    'menu.open': 'Abrir menu',
    'menu.close': 'Fechar menu',
    'menu.label': 'Navegação principal',
    'scroll': 'Role para explorar',
    'back.home': 'Voltar ao início',
    'image.open': 'Ampliar imagem',
    'lightbox.close': 'Fechar',
    'lightbox.prev': 'Imagem anterior',
    'lightbox.next': 'Próxima imagem',
    'placeholder': 'Aguardando fotografia',
    'status.live': 'No ar',
    'status.dev': 'Em desenvolvimento',
    'status.production': 'Em produção',
    'cv.download': 'Baixar currículo (PDF)',
    'footer.rights': 'Todos os direitos reservados.',
  },
  en: {
    'skip': 'Skip to content',
    'menu.open': 'Open menu',
    'menu.close': 'Close menu',
    'menu.label': 'Main navigation',
    'scroll': 'Scroll to explore',
    'back.home': 'Back to index',
    'image.open': 'Enlarge image',
    'lightbox.close': 'Close',
    'lightbox.prev': 'Previous image',
    'lightbox.next': 'Next image',
    'placeholder': 'Awaiting photograph',
    'status.live': 'Live',
    'status.dev': 'In development',
    'status.production': 'In production',
    'cv.download': 'Download résumé (PDF)',
    'footer.rights': 'All rights reserved.',
  },
} as const;

export type UIKey = keyof (typeof ui)['pt'];

export function useTranslations(lang: Lang = defaultLang) {
  return (key: UIKey): string => ui[lang][key] ?? ui[defaultLang][key];
}
